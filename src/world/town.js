// 廟外大家共用的部分：許願、換技能、議事、別人的島、點燈、最近多了什麼、自己的鑰匙、顧廟的人。
// 字都用 textContent 放進畫面；別人的作品只經過 C++ 的檢查，讀不出來就不顯示。
import { heavy } from '../core/words.js'; import { tidy, readDef, line, nameOf, secret } from './say.js'; import { createNet } from './net.js'; import * as ai from './ai.js';
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
export function createTown(c, W, h) {
  const { Q, We } = c, t = We.town, D = W.data, net = createNet({ demo: D.builds.demo_garden }), isle = W.yards.isle, T = { net, on: false, world: null, visiting: null }; let mine = null, marks = {};
  const el = c.el, words = (r) => t.why[r.why] || t.why.off, P = (b, s, cls = '') => { const p = el('p', cls, s); b.append(p); return p; };
  const btn = (label, fn, plain) => { const b = Q.button({ label, plain }); b.addEventListener('click', async () => { if (b.disabled) return; b.disabled = true; try { await fn(b); } finally { b.disabled = false; } }); return b; };
  const shut = (f, close) => { const x = Q.button({ label: We.world.close }); x.addEventListener('click', () => close(null)); f.append(x); return x; };
  // 開一個視窗。draw 可以是 async；回傳按下去的結果
  const panel = (title, draw) => { let got = null; return Q.open((b, f0, shutIt) => { const close = (v) => { got = v; shutIt('ok'); }, f = el('div', 'foot'); f0.append(f); Q.heading(b, title); const note = el('p', 'note'); note.setAttribute('role', 'status'); const box = el('div', 'town'); if (__PREVIEW__) P(b, t.trial, 'note'); b.append(box, note); const x = shut(f, close); const say = (s) => { note.textContent = s; }; Promise.resolve(draw(box, f, close, say)).catch((e) => { console.warn(e); say(t.why.off); }); return x; }).then(() => got); };

  // ---------- 進來的時候問一次：今天的世界長什麼樣 ----------
  T.load = async () => {
    const r = await net.get('/world'); T.on = r.ok; if (!r.ok) return false; T.world = r;
    const state = (id, open) => { const d = D.districts.find((q) => q.id === id); if (d && open && d.state !== 'open') W.openUp(id); }; state('council', r.council); state('grove', !!r.roads?.grove?.open);
    if (r.roads?.grove) { D.stones = r.roads.grove.open ? 100 : Math.min(100, r.roads.grove.part | 0); h.stones(); }
    if (r.lights) W.setLights(Object.entries(r.lights).flatMap(([k, n]) => Array(Math.min(60, n | 0)).fill(k & 3)).slice(0, 60));
    ['w1', 'w2'].forEach((y, i) => { const s = r.isles?.[i], p = W.yards[y]; if (s && typeof s.code === 'string' && p) put(p, s.code) || put(p, D.builds[D.plots.find((q) => q.yard === y).build], false); });
    if (await net.key()) T.me(); return true;
  };
  const fresh = async () => { const r = await net.get('/world'); if (r.ok) { T.world = r; T.on = true; } return r.ok; };
  const put = (p, code, pub = true) => { const ok = p.core.load(code, pub) > 0; if (!ok) p.core.clear(); p.core.nav(); p.redraw(p.lod < 0 ? 1 : p.lod); W.shade.start(); return ok; };
  T.me = async () => { const r = await net.do('me'); if (r.ok) { mine = r; marks = r.marks || {}; } return r.ok ? r : null; };
  const board = (id) => T.world?.boards?.find((b) => b.id === id);
  T.closed = () => c.me.care;

  // ---------- 一塊板子 ----------
  T.board = async (id) => {
    for (;;) {
      const go = await panel(board(id)?.def.title || t.board, async (b, f, close, say) => {
        (t.intro[id] || t.intro.other).forEach((s) => P(b, s)); say(t.loading); const [r] = await Promise.all([net.get('/board/' + id), net.id ? T.me() : null]); if (!r.ok) { say(words(r)); return; } say('');
        if (!r.list.length) P(b, t.empty); const list = el('div', 'cards'); b.append(list); for (const k of r.list) list.append(card(r, k, close, say));
        if (!T.closed() && !(id === 'plan' && !(mine && mine.helper))) f.prepend(btn(t.write, () => close({ write: r })));
      });
      if (!go) return; if (go.write) { if (await T.write(go.write) === 'care') return; continue; } if (go.isle) return T.visit(go.isle); if (go.again) continue; return;
    }
  };
  function card(bd, k, close, say) {
    const own = net.id === k.owner, a = el('article', 'card warm' + (k.warm | 0)); a.append(el('p', 'say', line(bd.def, k.f)), el('p', 'by', fill(t.by, { n: own ? t.you : nameOf(k.owner) }))); const row = el('div', 'row'); a.append(row);
    const act = (label, name, v, done) => row.append(btn(label, async (b) => { const r = await net.do(name, v); if (!r.ok) return say(words(r)); say(done); b.remove(); }, true)), did = marks[k.id];
    if (k.state === 'taken') row.append(el('span', 'state', k.taker === net.id ? t.youTake : fill(t.taking, { n: nameOf(k.taker || '') }))); if (k.state === 'done' && k.isle) row.append(btn(t.goSee, () => close({ isle: k.isle }), true));
    if (k.state === 'done' && k.result) a.append(el('p', 'state', t.result[k.result] + (k.tally ? fill(t.tally, { y: k.tally[0], n: k.tally[1], r: k.tally[2] }) : '')));
    if (!own && !T.closed() && k.state === 'open') {
      if (bd.act === 'wish') { if (!did) act(t.meToo, 'mark', { card: k.id, kind: 'me' }, t.meTooDone); act(t.take, 'take', { card: k.id, on: true }, t.takeDone); } else if (bd.act === 'me' && !did) act(t.me, 'mark', { card: k.id, kind: 'me' }, t.meTooDone); else if (bd.act === 'swap') { if (did) row.append(el('span', 'state', t.asked)); else act(t.swap, 'mark', { card: k.id, kind: 'swap' }, t.swapDone); }
    }
    if (bd.act === 'vote' && k.state === 'open' && mine && mine.helper) for (const v of ['yes', 'no', 'rest']) { const b = btn(t.vote[v], async () => { const r = await net.do('mark', { card: k.id, kind: v }); if (!r.ok) return say(words(r)); marks[k.id] = v; row.querySelectorAll('button[data-v]').forEach((q) => q.setAttribute('aria-pressed', String(q.dataset.v === v))); say(t.voted); }, true); b.dataset.v = v; b.setAttribute('aria-pressed', String(did === v)); row.append(b); }
    if (own) row.append(btn(t.takeBack, async () => { const r = await net.do('drop', { kind: 'card', id: k.id }); if (!r.ok) return say(words(r)); a.remove(); say(t.takenBack); }, true)); else row.append(report('card', k.id, a, say)); return a;
  }
  const report = (kind, id, box, say) => btn(t.report, (b) => { const w = el('div', 'row why'); t.reasons.forEach((s, i) => w.append(btn(s, async () => { const r = await net.do('report', { kind, id, why: i }); say(r.ok ? t.reported : words(r)); if (r.ok) w.remove(); }, true))); box.append(w); b.remove(); w.firstChild.focus(); }, true);

  // ---------- 寫一張：先看字重不重，再看能不能送 ----------
  T.write = async (bd) => {
    let sent = false; const got = await panel(fill(t.writeTitle, { n: bd.def.title }), (b, f, close, say) => {
      t.writeLines.forEach((s) => P(b, s)); const get = bd.def.fields.map((d, i) => { const id = 'say' + i, l = el('label', 'lab', d.label); l.htmlFor = id; if (d.pick) { const s = el('select'); s.id = id; d.pick.forEach((x) => { const o = el('option', '', x); o.value = x; s.append(o); }); b.append(l, s); return () => s.value; } const n = el('input', 'field'); n.id = id; n.type = 'text'; n.autocomplete = 'off'; n.maxLength = 80; b.append(l, n); return () => n.value; });
      f.prepend(btn(t.send, async () => { const raw = get.map((g) => g()); if (raw.some(heavy) || heavy(raw.join('，'))) { b.querySelectorAll('input').forEach((n) => { n.value = ''; }); return close('care'); } const f2 = []; for (let i = 0; i < raw.length; i++) { const v = tidy(raw[i], bd.def.fields[i].max); if (!v.s) return say(fill(t.why[v.why] || t.why.bad, { n: v.over })); f2.push(v.s); } const r = await net.do('card', { board: bd.id, f: f2 }); if (r.why === 'care') return close('care'); if (!r.ok) return say(words(r)); sent = true; close('sent'); }));
    });
    if (got === 'care') { if (await c.care()) h.say(We.safety.after, 5); return 'care'; } if (sent) { await panel(t.sentTitle, (b) => { t.sentLines.forEach((s) => P(b, s)); if (!net.saved) P(b, t.keyLost); }); }
  };

  // ---------- 島 ----------
  T.publish = async (code, parts) => {
    if (net.id || await net.key()) await T.me(); const taken = (mine && mine.taken) || []; let pick = null;
    return panel(t.isleTitle, (b, f, close, say) => { t.isleLines.forEach((s) => P(b, s)); if (taken.length) { const s = el('select'); s.id = 'forwish'; const l = el('label', 'lab', t.forWish); l.htmlFor = 'forwish'; for (const [v, x] of [['', t.forNone], ...taken.map((k) => [k.id, line(board('wish')?.def || { say: '{0}' }, k.f)])]) { const o = el('option', '', x); o.value = v; s.append(o); } s.value = taken[0].id; pick = s; b.append(l, s); }
      f.prepend(btn(t.sendIsle, async (x) => { const r = await net.do('isle', { code, parts, card: (pick && pick.value) || null }); if (!r.ok) return say(words(r)); x.remove(); b.replaceChildren(); t.sentIsle.forEach((s) => P(b, s)); if (!net.saved) P(b, t.keyLost); say(''); })); });
  };
  T.ferry = async () => {
    const go = await panel(t.ferryTitle, async (b, f, close, say) => { t.ferryLines.forEach((s) => P(b, s)); const list = el('div', 'cards'); b.append(list); let last = ''; const more = async () => { say(t.loading); const r = await net.get('/isles' + (last ? '?after=' + last : '')); if (!r.ok) return say(words(r)); say(''); if (!r.list.length && !last) P(b, t.noIsles); for (const k of r.list) { const a = el('article', 'card'); a.append(el('p', 'say', fill(t.isleOf, { n: k.owner === net.id ? t.you : nameOf(k.owner) }))); if (k.wish) a.append(el('p', 'by', fill(t.isleWish, { s: line(board('wish')?.def || { say: '{0}' }, k.wish) }))); const row = el('div', 'row'); row.append(btn(t.go, () => close(k), true)); a.append(row); list.append(a); last = k.id; } m.hidden = r.list.length < 12; }; const m = btn(t.more, more, true); b.append(m); m.hidden = true; await more(); });
    if (go) return T.land(go);
  };
  T.visit = async (id) => { const r = await net.get('/isle/' + id); let v = null; try { v = JSON.parse(r.b).v; } catch {} if (!r.ok || !v) return h.say([words(r)]); return T.land({ id, owner: null, code: v.code }); };
  T.land = async (k) => { if (typeof k.code !== 'string' || isle.core.load(k.code) < 1) { isle.core.clear(); return h.say(t.badIsle); } T.visiting = k; isle.core.nav(); isle.redraw(0); W.shade.start(); await h.travel([50, 66.5, Math.PI]); h.say(k.look ? [t.lookAt] : [k.owner ? fill(t.hereIs, { n: k.owner === net.id ? t.you : nameOf(k.owner) }) : t.hereAny], 4); };
  T.back = () => { T.visiting = null; return h.travel([23.5, 47.5, Math.PI]); };
  T.reportIsle = () => { const k = T.visiting; return k && panel(t.report, (b, f, close, say) => { P(b, t.reportLine); b.append(report('isle', k.id, b, say)); }); };

  // ---------- 工坊 ----------
  T.work = async () => {
    const go = await panel(t.workTitle, async (b, f, close, say) => {
      t.workLines.forEach((s) => P(b, s)); say(t.loading); const [r] = await Promise.all([net.get('/board/wish'), net.id || await net.key() ? T.me() : null, fresh()]); say(r.ok ? '' : words(r));
      const def = r.def || { say: '{0}' }, sec = (title, list, empty, draw) => { b.append(el('h3', '', title)); if (!list.length) return P(b, empty); const g = el('div', 'cards'); b.append(g); list.forEach((k) => { const a = el('article', 'card'); a.append(el('p', 'say', line(def, k.f))); const row = el('div', 'row'); draw(row, k, a); a.append(row); g.append(a); }); };
      sec(t.yours, (mine && mine.taken) || [], t.noYours, (row, k, a) => { row.append(btn(t.buildIt, () => close({ build: line(def, k.f) }), true), btn(t.letGo, async () => { const x = await net.do('take', { card: k.id, on: false }); if (!x.ok) return say(words(x)); a.remove(); say(t.letGone); }, true)); });
      const open = (r.list || []).filter((k) => k.state === 'open' && k.owner !== net.id).slice(0, 6); if (r.ok) sec(t.needHands, open, t.noWish, (row, k) => { if (!T.closed()) row.append(btn(t.take, async (x) => { const q = await net.do('take', { card: k.id, on: true }); if (!q.ok) return say(words(q)); x.remove(); say(t.takeDone); }, true)); });
      const extra = (T.world?.boards || []).filter((q) => !['wish', 'swap', 'plan'].includes(q.id)); b.append(el('h3', '', t.boards)); if (!extra.length) P(b, t.noBoards); const g = el('div', 'places'); extra.forEach((q) => g.append(btn(q.def.title, () => close({ board: q.id })))); b.append(g); if (!T.closed()) f.prepend(btn(t.newBoard, () => close({ make: true })));
    });
    if (!go) return; if (go.build) return h.build(go.build); if (go.board) return T.board(go.board); return T.make();
  };
  T.make = () => panel(t.makeTitle, (b, f, close, say) => {                                                                         // 用自己的 AI 拼一塊新板子
    t.makeLines.forEach((s) => P(b, s)); const area = (id, label, rows, max, ph) => { const l = el('label', 'lab', label), a = el('textarea', 'code ' + (id === 'mk1' ? 'wish' : '')); l.htmlFor = a.id = id; a.rows = rows; a.maxLength = max; a.spellcheck = false; a.placeholder = ph || ''; b.append(l, a); return a; }; const want = area('mk1', t.makeWant, 2, 200, t.makeExample), back = (b.append(btn(t.copyBrief, async () => { const s = ai.boardBrief(want.value.trim()); try { await navigator.clipboard.writeText(s); say(We.world.aiCopied); } catch { back.value = s; back.focus(); back.select(); say(We.world.copyHand); } })), area('mk2', We.world.aiBack, 4, 4000)), view = el('div', 'cards'); b.append(view); let def = null;
    const look = () => { view.replaceChildren(); def = readDef(ai.cut(back.value)); if (!def) return; const a = el('article', 'card'); a.append(el('p', 'by', def.title), el('p', 'say', line(def, def.fields.map((q) => (q.pick ? q.pick[0] : '＿＿'))))); view.append(a); }; back.addEventListener('input', look);
    f.prepend(btn(t.sendBoard, async (x) => { look(); if (!def) return say(t.badBoard); if (heavy(back.value)) { close(null); if (await c.care()) h.say(We.safety.after, 5); return; } const r = await net.do('board', { def }); if (!r.ok) return say(words(r)); x.remove(); say(t.sentBoard); }));
  });

  // ---------- 思念林：點一盞燈，不用寫字 ----------
  T.light = () => panel(t.lightTitle, (b, f, close, say) => { t.lightLines.forEach((s) => P(b, s)); const g = el('div', 'places'); t.lightFor.forEach((s, k) => g.append(btn(s, async () => { const r = await net.post('/light', { k }); if (!r.ok) return say(words(r)); W.setLights([...W.lightKinds, k]); c.cue('light'); close(null); h.say(t.lightDone, 5); }))); b.append(g); P(b, t.lightCare, 'note'); });
  T.stone = async () => { const r = await net.post('/stone', { d: 'grove' }); return r.ok; };
  T.news = () => panel(t.newsTitle, async (b, f, close, say) => { await fresh(); const L = T.world?.news || []; if (!L.length) P(b, T.on ? t.noNews : t.why.off); const wish = board('wish'); for (const n of L) { const a = el('article', 'card'), d = n.say && board(n.say.b); a.append(el('p', 'say', t.news[n.what] || ''), ...(d ? [el('p', 'by', line(d.def, n.say.f))] : []), el('p', 'by', n.day)); const row = el('div', 'row'); if (n.what === 'isle.open') row.append(btn(t.go, () => close({ isle: n.ref }), true)); a.append(row); b.append(a); } P(b, t.ledger, 'note'); }).then((r) => r && r.isle && T.visit(r.isle));

  // ---------- 這台裝置送出去的東西 ----------
  T.self = async () => {
    const has = await net.key(); const go = await panel(t.selfTitle, async (b, f, close, say) => {
      if (!has) { t.noKey.forEach((s) => P(b, s)); } else { P(b, fill(t.name, { n: nameOf(net.id) })); say(t.loading); const r = await T.me(); say(r ? '' : t.why.off); if (r) {
        if (r.keeper) b.append(btn(fill(t.queueN, { n: r.waiting }), () => close('queue')));
        for (const k of r.cards) { const bd = board(k.board), a = el('article', 'card'); a.append(el('p', 'say', bd ? line(bd.def, k.f) : k.f.join('、')), el('p', 'by', t.state[k.state]));
          for (const s of k.swaps) { const row = el('div', 'row'); row.append(el('span', '', fill(t.wants, { n: nameOf(s.who), s: s.f && bd ? line(bd.def, s.f) : '' }))); if (s.ok) row.append(el('strong', '', fill(t.secret, { s: secret(k.id, s.who) }))); else row.append(btn(t.accept, async (x) => { const q = await net.do('swap', { card: k.id, who: s.who }); if (!q.ok) return say(words(q)); x.replaceWith(el('strong', '', fill(t.secret, { s: secret(k.id, s.who) }))); }, true)); a.append(row); }
          const row = el('div', 'row'); row.append(btn(t.takeBack, async () => { const q = await net.do('drop', { kind: 'card', id: k.id }); if (!q.ok) return say(words(q)); a.remove(); }, true)); a.append(row); b.append(a); }
        for (const k of r.asked) { const a = el('article', 'card'), bd = board('swap'); a.append(el('p', 'say', bd ? line(bd.def, k.f) : ''), el('p', 'state', fill(t.agreed, { s: secret(k.card, net.id) }))); b.append(a); }
        if (r.asked.length || r.cards.some((k) => k.swaps.some((s) => s.ok))) { P(b, T.world?.meet ? t.meet : t.noMeet, 'note'); if (T.world?.meet) { const l = el('a', 'act link', t.meetGo); l.href = T.world.meet; l.target = '_blank'; l.rel = 'noopener noreferrer'; b.append(l); } }
        for (const k of r.isles) { const a = el('article', 'card'); a.append(el('p', 'say', t.yourIsle), el('p', 'by', t.state[k.state])); const row = el('div', 'row'); row.append(btn(t.takeBack, async () => { const q = await net.do('drop', { kind: 'isle', id: k.id }); if (!q.ok) return say(words(q)); a.remove(); }, true)); a.append(row); b.append(a); }
        if (!r.cards.length && !r.isles.length) P(b, t.nothing); } }
      b.append(el('h3', '', t.keyTitle)); t.keyLines.forEach((s) => P(b, s)); const box = el('textarea', 'code'); box.rows = 3; box.spellcheck = false; box.autocomplete = 'off'; box.setAttribute('aria-label', t.keyLabel);
      if (has) b.append(btn(t.keyShow, (x) => { box.value = net.backup(); box.readOnly = true; x.replaceWith(box); box.focus(); box.select(); say(t.keyShown); }, true)); b.append(btn(t.keyUse, (x) => { const i = el('textarea', 'code'); i.rows = 3; i.spellcheck = false; i.setAttribute('aria-label', t.keyLabel); x.replaceWith(i, btn(t.keyUseGo, async () => { if (await net.restore(i.value)) { mine = null; close('again'); } else say(t.keyBad); }, true)); i.focus(); }, true));
      if (has) { let sure = false; b.append(btn(t.forget, async (x) => { if (!sure) { sure = true; x.textContent = t.forgetSure; return; } const r = await net.do('forget'); if (!r.ok) return say(words(r)); net.lose(); mine = null; marks = {}; close('gone'); }, true)); }
    });
    if (go === 'queue') return T.queue(); if (go === 'again') return T.self(); if (go === 'gone') h.say(t.forgotten);
  };

  // ---------- 顧廟的人：一件一件看 ----------
  T.queue = async () => {
    const go = await panel(t.queueTitle, async (b, f, close, say) => {
      say(t.loading); const r = await net.do('queue'); if (!r.ok) return say(words(r)); say(''); if (!r.list.length) P(b, t.queueEmpty);
      for (const k of r.list) { const a = el('article', 'card'), bd = k.board && board(k.board); a.append(el('p', 'by', fill(t.queueBy, { k: k.kind === 'isle' ? t.kindIsle : k.kind === 'board' ? t.kindBoard : bd?.def.title || '', n: nameOf(k.owner) }))); if (k.kind === 'card') a.append(el('p', 'say', bd ? line(bd.def, k.f) : k.f.join('、'))); if (k.kind === 'board') a.append(el('p', 'say', `${k.def.title}：${line(k.def, k.def.fields.map((q) => (q.pick ? `〔${q.pick.join('／')}〕` : `〔${q.label}〕`)))}`)); if (k.wish) a.append(el('p', 'by', line(board('wish')?.def || { say: '{0}' }, k.wish))); if (k.why.length) a.append(el('p', 'state', fill(t.reasonsWere, { s: k.why.map((i) => t.reasons[i]).join('、') }))); const row = el('div', 'row'), judge = (ok, msg) => async () => { const q = await net.do('judge', { kind: k.kind, id: k.id, ok }); if (!q.ok) return say(words(q)); a.remove(); say(msg); };
        if (k.kind === 'isle') row.append(btn(t.look, () => close(k), true)); row.append(btn(t.pass, judge(true, t.passed), true), btn(t.reject, judge(false, t.rejected), true)); let sure = false; row.append(btn(t.block, async (x) => { if (!sure) { sure = true; x.textContent = t.blockSure; return; } const q = await net.do('block', { who: k.owner }); if (!q.ok) return say(words(q)); close('again'); }, true)); a.append(row); b.append(a); }
      b.append(el('h3', '', t.switches)); const sw = (name, label, on) => { const x = btn('', async () => { const q = await net.do('flag', { name, on: !on }); if (!q.ok) return say(words(q)); on = !on; mark(); }, true), mark = () => { x.textContent = `${label}：${on ? t.isOn : t.isOff}`; x.setAttribute('aria-pressed', String(on)); }; mark(); return x; }; const g = el('div', 'places'); g.append(sw('writing', t.swWriting, r.cfg.writing), sw('building', t.swBuilding, r.cfg.building), sw('road.grove', t.swGrove, r.roads.grove)); b.append(g);
    });
    if (go === 'again') return T.queue(); if (go && go.code) { T.pending = go; return T.land({ ...go, look: true }); }
  };
  // 走到哪裡，能做什麼
  T.at = (id) => ({ wish: [['wish', t.goWish, () => T.board('wish')]], swap: [['swap', t.goSwap, () => T.board('swap')]], ferry: [['ferry', t.goFerry, T.ferry]], back: [['back', t.goBack, T.back], ...(T.visiting && !T.visiting.look ? [['rep', t.report, T.reportIsle, true]] : []), ...(T.visiting?.look ? [['q', t.queueTitle, T.queue, true]] : [])], work: [['work', t.goWork, T.work]], plan: [['plan', t.goPlan, () => T.board('plan')]], light: T.closed() ? [] : [['light', t.goLight, T.light]] }[id] || []);
  return T;
}
