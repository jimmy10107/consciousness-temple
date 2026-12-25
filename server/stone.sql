-- 大家的鋪路石。只記「哪條路、哪一天、幾塊」。沒有帳號、沒有文字、沒有 IP。
-- 還沒接上網站：接之前要先過資安清單第 1 期（B-01、I-02、P-02、P-03）。
create schema if not exists app;
create table app.road (district text primary key check (district ~ '^[a-z]{1,16}$'), goal int not null default 100 check (goal between 1 and 10000), cap int not null default 40 check (cap between 1 and 1000), open boolean not null default true);
create table app.stone_day (district text not null references app.road, day date not null, n int not null default 0 check (n >= 0), primary key (district, day));
create table app.stone_seen (key bytea not null check (octet_length(key) = 16), day date not null, n int not null default 1, primary key (key, day));   -- 每天換鹽的雜湊，隔天清掉就對不回去

-- 對外只有這一個入口。回傳 ok／again（這個來源今天放滿了）／full（今天這條路放滿了）／closed
create function app.put_stone(p_district text, p_key bytea, p_day date) returns text language plpgsql security definer set search_path = app, pg_temp as $$
declare r app.road; c int;
begin
  if p_key is null or octet_length(p_key) <> 16 or p_day is null then return 'closed'; end if;
  select * into r from app.road where district = p_district and open for update; if not found then return 'closed'; end if;
  insert into app.stone_seen as s (key, day) values (p_key, p_day) on conflict (key, day) do update set n = s.n + 1 where s.n < 5 returning s.n into c; if c is null then return 'again'; end if;
  insert into app.stone_day as s (district, day, n) values (p_district, p_day, 1) on conflict (district, day) do update set n = s.n + 1 where s.n < r.cap returning s.n into c; if c is null then return 'full'; end if;
  return 'ok';
end $$;
-- 清晨結算用：昨天以前的總數。防重複的資料順手清掉
create function app.dawn(p_today date) returns table (district text, stones bigint, goal int) language plpgsql security definer set search_path = app, pg_temp as $$
begin delete from app.stone_seen s where s.day < p_today; return query select r.district, coalesce(sum(d.n), 0)::bigint, r.goal from app.road r left join app.stone_day d on d.district = r.district and d.day < p_today group by r.district, r.goal; end $$;
do $$ begin create role stone_writer nologin; exception when duplicate_object then null; end $$;
do $$ begin create role stone_dawn nologin; exception when duplicate_object then null; end $$;
revoke all on schema app from public; revoke all on all tables in schema app from public; revoke all on all functions in schema app from public;
grant usage on schema app to stone_writer, stone_dawn; grant execute on function app.put_stone(text, bytea, date) to stone_writer; grant execute on function app.dawn(date) to stone_dawn;
