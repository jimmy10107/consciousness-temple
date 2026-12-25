-- 廟外的資料庫。整份可以重複跑。設計原則：
--   表格誰都不能直接碰，只能呼叫下面的函式；網站用的角色 temple_api 只拿得到這些函式。
--   不存 IP、不存名字、不存聯絡方式。人只是一把公開鑰匙的指紋。
--   寫字的東西一律先 wait，有人看過才 open。
create schema if not exists temple;

create table if not exists temple.cfg (one boolean primary key default true check (one), writing boolean not null default false, building boolean not null default true, meet text check (meet is null or meet ~ '^https://[a-z0-9./_-]{4,120}$'), day date not null default '2000-01-01');
insert into temple.cfg default values on conflict do nothing;
create table if not exists temple.salt (day date primary key, v bytea not null check (octet_length(v) = 32));                    -- 每天換，隔天清掉，昨天的來源就對不回去
create table if not exists temple.hit (key text not null, day date not null, what text not null, n int not null default 1, primary key (key, day, what));
create table if not exists temple.nonce (v text primary key check (length(v) between 16 and 32), day date not null);
create table if not exists temple.person (id text primary key check (id ~ '^[a-z2-7]{16}$'), pub bytea not null unique check (octet_length(pub) = 65), since date not null, keeper boolean not null default false, blocked boolean not null default false);
create table if not exists temple.road (id text primary key check (id ~ '^[a-z]{1,16}$'), goal int not null default 100 check (goal between 1 and 10000), cap int not null default 40 check (cap between 1 and 1000), kept boolean not null default false, opened date);
create table if not exists temple.stone_day (road text not null references temple.road, day date not null, n int not null default 0 check (n >= 0), primary key (road, day));
create table if not exists temple.light_day (day date not null, kind smallint not null check (kind between 0 and 3), n int not null default 0 check (n >= 0), primary key (day, kind));
create table if not exists temple.board (id text primary key check (id ~ '^[a-z][a-z0-9]{1,15}$'), owner text references temple.person on delete set null, def jsonb not null check (length(def::text) < 2000), act text not null check (act in ('wish','swap','vote','me','none')), state text not null default 'wait' check (state in ('wait','open','down')), day date not null, opened date, cleared boolean not null default false);
create table if not exists temple.card (id text primary key check (id ~ '^[a-z2-7]{16}$'), board text not null references temple.board on delete cascade, owner text not null references temple.person on delete cascade, f jsonb not null check (jsonb_typeof(f) = 'array' and length(f::text) < 600), state text not null default 'wait' check (state in ('wait','open','taken','done','down')), taker text references temple.person on delete set null, isle text, result text check (result in ('yes','no','few')), until date, day date not null, opened date, cleared boolean not null default false, body text not null check (length(body) < 2000), sig text not null check (length(sig) < 120));
create index if not exists card_list on temple.card (board, state, opened desc, id);
create index if not exists card_owner on temple.card (owner); create index if not exists card_taker on temple.card (taker);
create table if not exists temple.isle (id text primary key check (id ~ '^[a-z2-7]{16}$'), owner text not null references temple.person on delete cascade, code text not null check (length(code) between 4 and 11000 and code ~ '^[A-Za-z0-9_-]+$'), parts int not null check (parts between 1 and 1200), card text references temple.card on delete set null, state text not null default 'wait' check (state in ('wait','open','held','down')), day date not null, opened date, cleared boolean not null default false, body text not null check (length(body) < 14000), sig text not null check (length(sig) < 120));
create unique index if not exists isle_one on temple.isle (owner, state) where state in ('wait','open');                            -- 每個人一座島：最多一個公開版、一個等著看的版本
create index if not exists isle_list on temple.isle (state, opened desc, id);
create table if not exists temple.mark (card text not null references temple.card on delete cascade, person text not null references temple.person on delete cascade, kind text not null check (kind in ('me','swap','yes','no','rest')), ok boolean not null default false, day date not null, primary key (card, person));
create index if not exists mark_person on temple.mark (person);
create table if not exists temple.report (kind text not null check (kind in ('isle','card','board')), id text not null, person text not null references temple.person on delete cascade, why smallint not null check (why between 0 and 4), day date not null, primary key (kind, id, person));
-- 公開的帳本：開了什麼、撤了什麼。每一筆都包著上一筆的雜湊，改過就看得出來。不寫是誰
create table if not exists temple.ledger (seq bigint primary key, day date not null, what text not null check (what ~ '^[a-z.]{2,16}$'), ref text not null check (length(ref) <= 32), prev text not null, hash text not null);
insert into temple.road (id) values ('grove') on conflict do nothing;
insert into temple.board (id, def, act, state, day, opened) values
 ('wish', '{"title":"許願池","say":"想要一個可以{0}的地方","fields":[{"label":"想要一個可以＿＿的地方","max":16}]}', 'wish', 'open', '2026-12-25', '2026-12-25'),
 ('swap', '{"title":"技能交換","say":"我會{0}，想學{1}","fields":[{"label":"我會","max":12},{"label":"想學","max":12}]}', 'swap', 'open', '2026-12-25', '2026-12-25'),
 ('plan', '{"title":"議事亭","say":"我提議{0}","fields":[{"label":"我提議","max":30}]}', 'vote', 'open', '2026-12-25', '2026-12-25') on conflict do nothing;

create or replace function temple.today() returns date language sql stable set search_path = temple, pg_temp as $$ select coalesce(nullif(current_setting('temple.day', true), '')::date, (now() at time zone 'Asia/Taipei')::date) $$;
create or replace function temple.no(p text) returns jsonb language sql immutable as $$ select jsonb_build_object('ok', false, 'why', p) $$;
create or replace function temple.log(p_what text, p_ref text) returns void language plpgsql set search_path = temple, pg_temp as $$
declare s bigint; h text; d date := temple.today(); begin
  perform pg_advisory_xact_lock(7412); select l.seq, l.hash into s, h from temple.ledger l order by l.seq desc limit 1; s := coalesce(s, 0) + 1; h := coalesce(h, '');
  insert into temple.ledger values (s, d, p_what, p_ref, h, encode(sha256(convert_to(concat_ws('|', h, s, d, p_what, p_ref), 'UTF8')), 'hex')); end $$;
-- 今天第幾次：超過就回 false
create or replace function temple.take(p_key text, p_what text, p_max int) returns boolean language plpgsql set search_path = temple, pg_temp as $$
declare c int; begin insert into temple.hit as h (key, day, what) values (p_key, temple.today(), p_what) on conflict (key, day, what) do update set n = h.n + 1 where h.n < p_max returning h.n into c; return c is not null; end $$;
create or replace function temple.helper(p text) returns boolean language sql stable set search_path = temple, pg_temp as $$                -- 貢獻過：有一座公開的島、圓過一個願，或做過一塊公開的板子
  select exists (select 1 from temple.isle where owner = p and state = 'open') or exists (select 1 from temple.card where taker = p and state = 'done') or exists (select 1 from temple.board where owner = p and state = 'open') $$;
create or replace function temple.helpers() returns int language sql stable set search_path = temple, pg_temp as $$ select count(*)::int from temple.person p where not p.blocked and temple.helper(p.id) $$;

-- 清晨結算：每天第一個人來的時候跑一次
create or replace function temple.tick() returns void language plpgsql security definer set search_path = temple, pg_temp as $$
declare d date := temple.today(); r record; y int; n int; a int; o text; begin
  update temple.cfg set day = d where day < d; if not found then return; end if;
  delete from temple.salt where day < d; delete from temple.hit where day < d; delete from temple.nonce where day < d - 1; delete from temple.light_day where day < d - 49;
  for r in select t.id from temple.road t where t.opened is null and t.kept and (select coalesce(sum(s.n), 0) from temple.stone_day s where s.road = t.id and s.day < d) >= t.goal loop update temple.road set opened = d where id = r.id; perform temple.log('road.open', r.id); end loop;
  for r in select c.id from temple.card c join temple.board b on b.id = c.board where b.act = 'vote' and c.state = 'open' and c.until <= d loop
    select count(*) filter (where kind = 'yes'), count(*) filter (where kind = 'no'), count(*) into y, n, a from temple.mark where card = r.id; o := case when a < 3 then 'few' when y > n then 'yes' else 'no' end;
    update temple.card set state = 'done', result = o where id = r.id; perform temple.log('vote.' || o, r.id); end loop;
end $$;
create or replace function temple.salt_today() returns bytea language plpgsql security definer set search_path = temple, pg_temp as $$
declare d date := temple.today(); s bytea; begin perform temple.tick(); insert into temple.salt values (d, sha256(uuid_send(gen_random_uuid()) || uuid_send(gen_random_uuid()))) on conflict do nothing; select v into s from temple.salt where day = d; return s; end $$;

-- ---------- 不用鑰匙的：看世界、放石頭、點燈 ----------
create or replace function temple.world() returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare d date := temple.today(); c temple.cfg; begin perform temple.tick(); select * into c from temple.cfg;
  return jsonb_build_object('ok', true, 'day', d, 'now', floor(extract(epoch from clock_timestamp()) * 1000), 'writing', c.writing, 'building', c.building, 'meet', c.meet,
    'roads', (select jsonb_object_agg(r.id, jsonb_build_object('open', r.opened is not null, 'part', least(100, (select coalesce(sum(s.n), 0) from temple.stone_day s where s.road = r.id) * 100 / r.goal))) from temple.road r),
    'council', temple.helpers() >= 3,
    'lights', (select coalesce(jsonb_object_agg(kind, n), '{}') from (select kind, least(sum(n), 60) n from temple.light_day group by kind) q),
    'boards', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'def', def, 'act', act) order by opened, id), '[]') from temple.board where state = 'open'),
    'isles', (select coalesce(jsonb_agg(q.o), '[]') from (select jsonb_build_object('id', id, 'owner', owner, 'code', code) o from temple.isle where state = 'open' order by md5(id || d::text) limit 2) q),
    'news', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'what', what, 'ref', ref, 'say', (select jsonb_build_object('b', k.board, 'f', k.f) from temple.card k where k.id = ref and k.state in ('open','taken','done'))) order by seq desc), '[]') from (select * from temple.ledger where what in ('isle.open','board.open','wish.done','road.open','vote.yes') order by seq desc limit 8) q)); end $$;
create or replace function temple.isles(p_after text) returns jsonb language sql stable security definer set search_path = temple, pg_temp as $$
  select jsonb_build_object('ok', true, 'list', coalesce(jsonb_agg(q.o), '[]')) from (select jsonb_build_object('id', i.id, 'owner', i.owner, 'code', i.code, 'parts', i.parts, 'day', i.opened, 'wish', (select c.f from temple.card c where c.id = i.card and c.state = 'done')) o from temple.isle i
    where i.state = 'open' and (p_after = '' or (i.opened, i.id) < (select a.opened, a.id from temple.isle a where a.id = p_after)) order by i.opened desc, i.id desc limit 12) q $$;
create or replace function temple.isle_doc(p_id text) returns jsonb language sql stable security definer set search_path = temple, pg_temp as $$
  select coalesce((select jsonb_build_object('ok', true, 'k', translate(encode(p.pub, 'base64'), E'+/=\n', '-_'), 's', i.sig, 'b', i.body) from temple.isle i join temple.person p on p.id = i.owner where i.id = p_id and i.state = 'open'), temple.no('gone')) $$;
create or replace function temple.cards(p_board text) returns jsonb language sql stable security definer set search_path = temple, pg_temp as $$
  select coalesce((select jsonb_build_object('ok', true, 'id', b.id, 'def', b.def, 'act', b.act, 'list', (select coalesce(jsonb_agg(q.o), '[]') from (select jsonb_build_object('id', c.id, 'owner', c.owner, 'f', c.f, 'state', c.state, 'taker', c.taker, 'isle', c.isle, 'until', c.until, 'result', c.result,
      'warm', least(3, (select count(*) from temple.mark m where m.card = c.id and m.kind = 'me')),
      'tally', case when b.act = 'vote' and c.state = 'done' then (select jsonb_build_array(count(*) filter (where kind = 'yes'), count(*) filter (where kind = 'no'), count(*) filter (where kind = 'rest')) from temple.mark m where m.card = c.id) end) o
    from temple.card c where c.board = b.id and c.state in ('open','taken','done') order by c.opened desc, c.id desc limit 60) q)) from temple.board b where b.id = p_board and b.state = 'open'), temple.no('gone')) $$;
create or replace function temple.ledger_from(p_seq bigint) returns jsonb language sql stable security definer set search_path = temple, pg_temp as $$
  select jsonb_build_object('ok', true, 'list', coalesce(jsonb_agg(jsonb_build_array(seq, day, what, ref, prev, hash) order by seq), '[]')) from (select * from temple.ledger where seq > p_seq order by seq limit 200) q $$;
create or replace function temple.stone(p_road text, p_key text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare r temple.road; c int; d date := temple.today(); begin
  select * into r from temple.road where id = p_road and opened is null for update; if not found then return temple.no('closed'); end if;
  if not temple.take(p_key, 'stone', 5) then return temple.no('again'); end if;
  insert into temple.stone_day as s values (p_road, d, 1) on conflict (road, day) do update set n = s.n + 1 where s.n < r.cap returning s.n into c;
  return jsonb_build_object('ok', true, 'full', c is null); end $$;
create or replace function temple.light(p_kind int, p_key text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin if not exists (select 1 from temple.road where id = 'grove' and opened is not null) then return temple.no('closed'); end if; if p_kind not between 0 and 3 then return temple.no('bad'); end if;
  if not temple.take(p_key, 'light', 5) then return temple.no('again'); end if;
  insert into temple.light_day as l values (temple.today(), p_kind, 1) on conflict (day, kind) do update set n = least(l.n + 1, 500); return jsonb_build_object('ok', true); end $$;

-- ---------- 要鑰匙的 ----------
-- 簽章在 API 那層驗過才會到這裡。這裡擋重送、擋太多次、擋被請出去的人
create or replace function temple.enter(p_id text, p_pub bytea, p_nonce text, p_key text, p_write boolean) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare p temple.person; d date := temple.today(); begin perform temple.tick();
  if not temple.take(p_key, case when p_write then 'write' else 'read' end, case when p_write then 80 else 600 end) then return temple.no('many'); end if;
  insert into temple.nonce values (p_nonce, d) on conflict do nothing; if not found then return temple.no('replay'); end if;
  select * into p from temple.person where id = p_id; if not found then if not p_write then return jsonb_build_object('ok', true, 'new', true); end if; if not temple.take(p_key, 'person', 6) then return temple.no('many'); end if; insert into temple.person (id, pub, since) values (p_id, p_pub, d); return jsonb_build_object('ok', true, 'keeper', false); end if;
  if p.pub <> p_pub then return temple.no('bad'); end if; if p.blocked and p_write then return temple.no('blocked'); end if; return jsonb_build_object('ok', true, 'keeper', p.keeper); end $$;
create or replace function temple.waiting() returns int language sql stable set search_path = temple, pg_temp as $$ select ((select count(*) from temple.isle where state in ('wait','held')) + (select count(*) from temple.card where state = 'wait') + (select count(*) from temple.board where state = 'wait'))::int $$;

create or replace function temple.isle_put(p text, p_id text, p_code text, p_parts int, p_card text, p_body text, p_sig text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin if not (select building from temple.cfg) then return temple.no('closed'); end if; if temple.waiting() >= 300 then return temple.no('full'); end if; if not temple.take(p, 'isle', 10) then return temple.no('many'); end if;
  if p_card is not null and not exists (select 1 from temple.card where id = p_card and taker = p and state = 'taken') then return temple.no('card'); end if;
  delete from temple.isle where owner = p and state = 'wait';
  insert into temple.isle (id, owner, code, parts, card, day, body, sig) values (p_id, p, p_code, p_parts, p_card, temple.today(), p_body, p_sig); return jsonb_build_object('ok', true, 'id', p_id, 'state', 'wait'); end $$;
create or replace function temple.card_put(p text, p_id text, p_board text, p_t text, p_body text, p_sig text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare b temple.board; p_f jsonb := p_t::jsonb; begin if not (select writing from temple.cfg) then return temple.no('closed'); end if; select * into b from temple.board where id = p_board and state = 'open'; if not found then return temple.no('gone'); end if;
  if jsonb_array_length(p_f) <> jsonb_array_length(b.def -> 'fields') or exists (select 1 from jsonb_array_elements_text(p_f) with ordinality v(s, i) where char_length(v.s) not between 1 and (b.def -> 'fields' -> (i::int - 1) ->> 'max')::int or (b.def -> 'fields' -> (i::int - 1) ? 'pick' and not (b.def -> 'fields' -> (i::int - 1) -> 'pick') ? v.s)) then return temple.no('bad'); end if;
  if b.act = 'vote' and (temple.helpers() < 3 or not temple.helper(p)) then return temple.no('helper'); end if;
  if temple.waiting() >= 300 then return temple.no('full'); end if; if not temple.take(p, 'card', 5) then return temple.no('many'); end if;
  if (select count(*) from temple.card where owner = p and board = p_board and state in ('wait','open','taken')) >= 3 then return temple.no('enough'); end if;
  insert into temple.card (id, board, owner, f, day, body, sig) values (p_id, p_board, p, p_f, temple.today(), p_body, p_sig); return jsonb_build_object('ok', true, 'id', p_id, 'state', 'wait'); end $$;
create or replace function temple.board_put(p text, p_id text, p_t text, p_act text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare p_def jsonb := p_t::jsonb; begin if not (select writing from temple.cfg) then return temple.no('closed'); end if; if p_act not in ('swap','me','none') then return temple.no('bad'); end if; if temple.waiting() >= 300 then return temple.no('full'); end if; if not temple.take(p, 'board', 3) then return temple.no('many'); end if;
  if (select count(*) from temple.board where owner = p and state in ('wait','open')) >= 3 then return temple.no('enough'); end if;
  insert into temple.board (id, owner, def, act, day) values (p_id, p, p_def, p_act, temple.today()) on conflict do nothing; if not found then return temple.no('again'); end if; return jsonb_build_object('ok', true, 'id', p_id, 'state', 'wait'); end $$;
create or replace function temple.mark_put(p text, p_card text, p_kind text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare c temple.card; a text; begin select * into c from temple.card where id = p_card for share; if not found then return temple.no('gone'); end if; select act into a from temple.board where id = c.board and state = 'open'; if a is null or c.state not in ('open','taken') then return temple.no('gone'); end if;
  if c.owner = p and a <> 'vote' then return temple.no('own'); end if;
  if not ((p_kind = 'me' and a in ('wish','me')) or (p_kind = 'swap' and a = 'swap') or (p_kind in ('yes','no','rest') and a = 'vote')) then return temple.no('bad'); end if;
  if a = 'vote' and not temple.helper(p) then return temple.no('helper'); end if;
  if a = 'swap' and not exists (select 1 from temple.card where owner = p and board = c.board and state = 'open') then return temple.no('card'); end if;
  if not temple.take(p, 'mark', 60) then return temple.no('many'); end if;
  insert into temple.mark (card, person, kind, day) values (p_card, p, p_kind, temple.today()) on conflict (card, person) do update set kind = excluded.kind; return jsonb_build_object('ok', true); end $$;
create or replace function temple.swap_ok(p text, p_card text, p_with text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin update temple.mark m set ok = true from temple.card c where m.card = p_card and m.person = p_with and m.kind = 'swap' and c.id = m.card and c.owner = p and c.state = 'open'; if not found then return temple.no('gone'); end if; return jsonb_build_object('ok', true); end $$;
create or replace function temple.wish_take(p text, p_card text, p_on boolean) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin if p_on then if (select count(*) from temple.card where taker = p and state = 'taken') >= 2 then return temple.no('enough'); end if;
    update temple.card c set state = 'taken', taker = p from temple.board b where c.id = p_card and c.state = 'open' and b.id = c.board and b.act = 'wish'; else update temple.card set state = 'open', taker = null where id = p_card and state = 'taken' and taker = p; end if;
  if not found then return temple.no('gone'); end if; return jsonb_build_object('ok', true); end $$;
create or replace function temple.drop_mine(p text, p_kind text, p_id text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin if p_kind = 'isle' then delete from temple.isle where id = p_id and owner = p; elsif p_kind = 'card' then delete from temple.card where id = p_id and owner = p; elsif p_kind = 'mark' then delete from temple.mark where card = p_id and person = p; else return temple.no('bad'); end if; if not found then return temple.no('gone'); end if; return jsonb_build_object('ok', true); end $$;
create or replace function temple.report_put(p text, p_kind text, p_id text, p_why int) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare n int; begin if not temple.take(p, 'report', 20) then return temple.no('many'); end if; if not (case p_kind when 'isle' then exists (select 1 from temple.isle where id = p_id and state = 'open') when 'card' then exists (select 1 from temple.card where id = p_id and state in ('open','taken','done')) when 'board' then exists (select 1 from temple.board where id = p_id and state = 'open' and owner is not null) else false end) then return temple.no('gone'); end if;
  insert into temple.report values (p_kind, p_id, p, p_why, temple.today()) on conflict do nothing; select count(*) into n from temple.report where kind = p_kind and id = p_id;
  if n >= 3 then                                                                                                                     -- 三個人說不對勁就先收起來，等人看。看過說沒問題的，不會再被自動收
    if p_kind = 'isle' then update temple.isle set state = 'held' where id = p_id and not cleared; elsif p_kind = 'card' then update temple.card set state = 'wait' where id = p_id and not cleared; else update temple.board set state = 'wait' where id = p_id and not cleared; end if; end if;
  return jsonb_build_object('ok', true); end $$;
create or replace function temple.mine(p text) returns jsonb language sql stable security definer set search_path = temple, pg_temp as $$
  select jsonb_build_object('ok', true, 'keeper', coalesce((select keeper from temple.person where id = p), false), 'helper', temple.helper(p), 'waiting', case when (select keeper from temple.person where id = p) then temple.waiting() end,
    'isles', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'state', state, 'parts', parts, 'card', card) order by day desc), '[]') from temple.isle where owner = p),
    'boards', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'state', state, 'title', def ->> 'title')), '[]') from temple.board where owner = p),
    'taken', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'f', f)), '[]') from temple.card where taker = p and state = 'taken'),
    'marks', (select coalesce(jsonb_object_agg(card, kind), '{}') from temple.mark where person = p),
    'asked', (select coalesce(jsonb_agg(jsonb_build_object('card', c.id, 'f', c.f, 'owner', c.owner)), '[]') from temple.mark m join temple.card c on c.id = m.card where m.person = p and m.kind = 'swap' and m.ok and c.state = 'open'),
    'cards', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'board', c.board, 'f', c.f, 'state', c.state, 'swaps', (select coalesce(jsonb_agg(jsonb_build_object('who', m.person, 'ok', m.ok, 'f', (select k.f from temple.card k where k.owner = m.person and k.board = c.board and k.state = 'open' order by k.opened desc limit 1))), '[]') from temple.mark m where m.card = c.id and m.kind = 'swap')) order by c.day desc, c.id), '[]') from temple.card c where c.owner = p)) $$;
create or replace function temple.forget(p text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$   -- 刪掉自己的全部。被請出去的人只留指紋，免得換個動作就回來
begin update temple.card set state = 'open' where taker = p and state = 'taken'; delete from temple.board where owner = p and state <> 'open'; delete from temple.hit where key = p; if (select blocked from temple.person where id = p) then delete from temple.isle where owner = p; delete from temple.card where owner = p; delete from temple.mark where person = p; else delete from temple.person where id = p; end if; return jsonb_build_object('ok', true); end $$;

-- ---------- 顧廟的人 ----------
create or replace function temple.is_keeper(p text) returns boolean language sql stable set search_path = temple, pg_temp as $$ select coalesce((select keeper and not blocked from temple.person where id = p), false) $$;
create or replace function temple.queue(p text) returns jsonb language plpgsql stable security definer set search_path = temple, pg_temp as $$
begin if not temple.is_keeper(p) then return temple.no('keeper'); end if; return jsonb_build_object('ok', true, 'cfg', (select jsonb_build_object('writing', writing, 'building', building) from temple.cfg), 'roads', (select jsonb_object_agg(id, kept) from temple.road), 'list', (select coalesce(jsonb_agg(q.o), '[]') from (
  select * from (select day, jsonb_build_object('kind', 'isle', 'id', id, 'owner', owner, 'code', code, 'parts', parts, 'wish', (select c.f from temple.card c where c.id = i.card), 'why', (select coalesce(jsonb_agg(r.why), '[]') from temple.report r where r.kind = 'isle' and r.id = i.id)) o from temple.isle i where state in ('wait','held')
  union all select day, jsonb_build_object('kind', 'card', 'id', id, 'owner', owner, 'board', board, 'f', f, 'why', (select coalesce(jsonb_agg(r.why), '[]') from temple.report r where r.kind = 'card' and r.id = c.id)) from temple.card c where state = 'wait'
  union all select day, jsonb_build_object('kind', 'board', 'id', id, 'owner', owner, 'def', def, 'act', act, 'why', (select coalesce(jsonb_agg(r.why), '[]') from temple.report r where r.kind = 'board' and r.id = b.id)) from temple.board b where state = 'wait') u order by day, o ->> 'id' limit 20) q)); end $$;
create or replace function temple.judge(p text, p_kind text, p_id text, p_ok boolean) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
declare i temple.isle; d date := temple.today(); s text := case when p_ok then 'open' else 'down' end; was date; begin
  if not temple.is_keeper(p) then return temple.no('keeper'); end if;
  if p_kind = 'isle' then
    select * into i from temple.isle where id = p_id and state in ('wait','open','held') for update; if not found then return temple.no('gone'); end if; if p_ok and i.state = 'open' then return temple.no('gone'); end if;
    if p_ok then delete from temple.isle where owner = i.owner and id <> p_id and state in ('open','held'); end if; update temple.isle set state = s, opened = coalesce(opened, d), cleared = p_ok and exists (select 1 from temple.report t where t.kind = p_kind and t.id = p_id) where id = p_id; perform temple.log('isle.' || s, p_id);
    if p_ok and i.card is not null then update temple.card set state = 'done', isle = p_id where id = i.card and state = 'taken' and taker = i.owner; if found then perform temple.log('wish.done', i.card); end if; end if;
  elsif p_kind = 'card' then
    select opened into was from temple.card where id = p_id and state in ('wait','open','taken','done'); if not found then return temple.no('gone'); end if;
    update temple.card set state = case when not p_ok then 'down' when result is not null or isle is not null then 'done' when taker is not null then 'taken' else 'open' end, opened = coalesce(opened, d), cleared = p_ok and exists (select 1 from temple.report t where t.kind = p_kind and t.id = p_id), until = case when (select act from temple.board b where b.id = board) = 'vote' then coalesce(until, d + 7) end where id = p_id; if was is null or not p_ok then perform temple.log('card.' || s, p_id); end if;
  elsif p_kind = 'board' then update temple.board set state = s, opened = coalesce(opened, d), cleared = p_ok and exists (select 1 from temple.report t where t.kind = p_kind and t.id = p_id) where id = p_id and state in ('wait','open') and owner is not null; if not found then return temple.no('gone'); end if; perform temple.log('board.' || s, p_id);
  else return temple.no('bad'); end if;
  delete from temple.report where kind = p_kind and id = p_id; return jsonb_build_object('ok', true); end $$;
create or replace function temple.set_flag(p text, p_name text, p_on boolean) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$
begin if not temple.is_keeper(p) then return temple.no('keeper'); end if; if p_name = 'writing' then update temple.cfg set writing = p_on; elsif p_name = 'building' then update temple.cfg set building = p_on; elsif p_name ~ '^road\.[a-z]+$' then update temple.road set kept = p_on where id = substr(p_name, 6); if not found then return temple.no('gone'); end if; else return temple.no('bad'); end if; perform temple.log(case when p_on then 'flag.on' else 'flag.off' end, p_name); return jsonb_build_object('ok', true); end $$;
create or replace function temple.block(p text, p_who text) returns jsonb language plpgsql security definer set search_path = temple, pg_temp as $$   -- 請出去：他送出的全部收起來
begin if not temple.is_keeper(p) then return temple.no('keeper'); end if; update temple.person set blocked = true where id = p_who and not keeper; if not found then return temple.no('gone'); end if;
  update temple.card set state = 'open', taker = null where taker = p_who and state = 'taken'; update temple.card set state = 'down' where owner = p_who; update temple.isle set state = 'down' where owner = p_who; update temple.board set state = 'down' where owner = p_who; delete from temple.mark where person = p_who; delete from temple.report where person = p_who; perform temple.log('person.down', ''); return jsonb_build_object('ok', true); end $$;

-- ---------- 權限：網站的角色只能呼叫，不能看表格 ----------
do $$ declare t text; begin
  begin create role temple_api nologin; exception when duplicate_object then null; end;
  execute format('grant temple_api to %I', current_user);
  revoke all on schema temple from public; revoke all on all tables in schema temple from public; revoke all on all functions in schema temple from public;
  for t in select tablename from pg_tables where schemaname = 'temple' loop execute format('alter table temple.%I enable row level security', t); end loop;
  grant usage on schema temple to temple_api;
  grant execute on function temple.salt_today(), temple.world(), temple.isles(text), temple.isle_doc(text), temple.cards(text), temple.ledger_from(bigint), temple.stone(text, text), temple.light(int, text), temple.enter(text, bytea, text, text, boolean), temple.isle_put(text, text, text, int, text, text, text), temple.card_put(text, text, text, text, text, text), temple.board_put(text, text, text, text), temple.mark_put(text, text, text), temple.swap_ok(text, text, text), temple.wish_take(text, text, boolean), temple.drop_mine(text, text, text), temple.report_put(text, text, text, int), temple.mine(text), temple.forget(text), temple.queue(text), temple.judge(text, text, text, boolean), temple.set_flag(text, text, boolean), temple.block(text, text) to temple_api;
end $$;
alter default privileges in schema temple revoke execute on functions from public;
