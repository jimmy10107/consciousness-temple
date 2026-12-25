// 廟外怎麼走：進場、走到哪裡能做什麼、蓋東西、分享、地圖。畫面上只在需要的時候出現字和按鈕。
import { T, PARTS } from './core.js'; import * as store from './store.js'; import * as ai from './ai.js'; import { openMap } from './map.js'; import { createTown } from './town.js';
const near = (c, a, r) => Math.hypot(c.x - a[0], c.z - a[1]) < r, fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
let memo = null, visit = null, backAt = null;           // visit：網址帶進來的那塊地
const readLink = () => { const m = /^#p=([\w-]{4,11000})$/.exec(location.hash); if (!m) return null; history.replaceState(null, '', location.pathname + location.search); return m[1]; };
export const linkOf = (code) => `${location.origin}/#p=${code}`;

async function entry(c) {                                // 原本的山門開場：標題、開不開聲音
  const { Q, X, We } = c, g = We.gate, lines = Q.lines; lines.replaceChildren();
  const put = (cls, s) => { const p = c.el('p', cls, s); lines.append(p); p.getBoundingClientRect(); p.classList.add('in'); };
  put('', g.subtitle); put('small', X.isStatic ? g.duration : We.world.duration); if (X.isStatic && !c.wasText()) We.ui.noWebgl.forEach((l) => put('small in', l.text));
  for (;;) {
    const n = await Q.ask([{ id: 'sound', label: g.enterWithSound }, { id: 'silent', label: g.enterSilent, plain: true }, { id: 'about', label: We.ui.about, plain: true }], { delay: 0.6, note: visit ? We.world.visitNote : g.soundNote });
    if (n === 'about') { await c.about(); if (c.X !== X) return; continue; }
    c.entered = true; c.sound('gate', 5); c.ip(n === 'sound'); return;
  }
}

export async function worldScene(c) {
  const { X, Q, We } = c, t = We.world, B = document.body; c.id('skip').hidden = true; memo ??= store.load(); visit ??= readLink();
  if (X.isStatic) { Q.scene('gate', We.gate.title, We.gate.alt); if (!c.entered) await entry(c); return; }
  const back = c.entered; if (c.kind !== 'world') { await Q.veil(true); Q.clear(); await c.bi('world'); }
  const W = c.W; Q.scene('gate', t.title, t.alt);
  if (!back) { X.place(W.cams.far); c.motes('gate', 4); await Q.veil(false).catch(() => {}); await entry(c); if (c.X !== X) return; } else { X.place(W.cams.far); c.sound('gate', 5); }
  if (!W.ready) { const slow = setTimeout(() => Q.say([{ text: t.waiting, hold: 60 }], { stay: true }).catch(() => {}), 500); try { await c.guard(W.open()); } catch (e) { if (e && 'to' in e) throw e; clearTimeout(slow); console.warn(e); return; } clearTimeout(slow); }
  if (back) await Q.veil(false).catch(() => {});
  c.motes('none', 3); Q.scene('world', t.title, t.alt);
  const ctl = W.control, map = c.id('map'); map.textContent = t.map; map.hidden = false; B.classList.add('roam');
  const game = roam(c, W, ctl); map.onclick = () => game.map();
  try { return await c.guard(game.run(back)); } finally { game.end(); map.hidden = true; map.onclick = null; B.classList.remove('roam', 'building', 'sitting'); ctl.off(); }
}

function roam(c, W, ctl) {
  const { X, Q, We } = c, t = We.world, D = W.data, core = W.core, mine = W.yards.mine, guest = W.yards.guest; let done, timer = 0, here = null, acts = '', mode = 'walk', busy = false, sayId = 0, sitting = null, dead = false, first = true, hush = 0;
  let town = null;
  const keep = () => store.save(memo), stoneToday = () => memo.stones.includes(store.today()), text = (list, o) => { const id = ++sayId; return Q.say(list, { delay: 0.3, ...o }).catch(() => {}).then(() => id === sayId); }, say = (s, hold = 4) => text((Array.isArray(s) ? s : [s]).map((x) => ({ text: x, hold })));
  const buttons = (list) => { const key = list.map((b) => b[0] + b[1]).join('|'); if (key === acts) return; acts = key; const f = document.activeElement, had = Q.acts.contains(f); Q.acts.replaceChildren(...list.map(([id, label, fn, plain]) => { const b = Q.button({ label, plain }); b.dataset.id = id; b.addEventListener('click', () => { if (!dead) fn(); }); return b; })); if (had && Q.acts.firstChild) Q.acts.firstChild.focus({ preventScroll: true }); };
  const plotAt = () => Object.values(W.yards).find((p) => ctl.x > p.ox - 1.5 && ctl.x < p.ox + 25.5 && ctl.z > p.oz - 1.5 && ctl.z < p.oz + 28);
  const gate = () => done('temple');

  // ---------- 每 0.2 秒看一次：走到哪裡了、附近有什麼可以做 ----------
  function look() {
    if (dead || mode !== 'walk' || busy) return; const d = W.district(ctl.x, ctl.z);
    document.body.classList.toggle('near-help', !!d && (d.id === 'night' || (d.id === 'grove' && d.state === 'open')));
    if (d !== here && Date.now() > hush) { here = d; if (d) arrive(d); }
    const list = [];
    for (const q of D.districts) if (q.state === 'open' && q.lamp !== undefined && !W.lampLit[q.lamp]) { const a = W.lampAt(q.lamp); if (a && Math.hypot(ctl.x - a[0], ctl.z - a[2]) < 4.5) list.push(['lamp' + q.lamp, t.light, () => lightUp(q)]); else if (near(ctl, q.at, q.r * 0.75)) lightUp(q); }
    if (Math.abs(ctl.x) < 7 && ctl.z > 5 && ctl.z < 16) list.push(['temple', t.enterTemple, gate]);
    const p = plotAt(); if (p === mine) list.push(['build', mine.core.count ? t.buildMore : t.build, () => build()], ...(mine.core.count ? [['share', t.share, share, true]] : []), ['ai', t.ai, () => askAi(), true]);
    if (p === guest && guest.core.count) list.push(memo.guest ? ['bye', t.guestBye, () => { memo.guest = ''; visit = null; guest.core.clear(); guest.core.nav(); guest.redraw(); keep(); say(t.guestGone); }, true] : ['keep', t.guestKeep, () => { memo.guest = guest.core.save(); keep(); say(t.guestKept); }]);
    if (near(ctl, [0, 60.5], 6) && !c.me.care && !(town.world && town.world.roads.grove.open)) list.push(stoneToday() ? null : ['stone', t.stone, stone]); if (near(ctl, [0, 60.5], 6) && town.on) list.push(['news', We.town.goNews, town.news, true]);
    for (const s of D.spots) if (near(ctl, s.at, s.r)) { const q = D.districts.find((x) => ({ plan: 'council', light: 'grove', work: 'workshop' })[s.id] === x.id); if (!q || q.state === 'open') list.push(...town.at(s.id)); }
    const n = D.districts.find((q) => q.id === 'night'); if (n && near(ctl, [44.5, 7.5], 11)) list.push(['sit', t.sit, sit]);
    if (d && d.state !== 'open' && near(ctl, d.at, d.r)) list.push(['why', t.why, () => why(d)]);
    buttons(list.filter(Boolean));
  }
  function arrive(d) { const m = t.districts[d.id]; if (!m) return; if (d.state !== 'open') { say([m.name, m.closed], 4); return; } if (W.closed(d)) return; const first = !memo.seen.includes(d.id); if (first) { memo.seen.push(d.id); keep(); } if (d.id === 'temple' && !first) return; text([{ text: m.name, hold: first ? 2 : 1.6, big: true, keep: first }, ...(first ? [{ text: m.hint, hold: 5 }] : [])]); if (d.id === 'sound') c.cue('bell'); }
  function lightUp(q) { W.lightLamp(q.lamp); if (!memo.lamps.includes(q.lamp)) memo.lamps.push(q.lamp); keep(); c.cue('light'); here = null; hush = Date.now() + 4600 / Q.speed; say([t.lit], 3); }
  async function stone() { const day = store.today(); if (memo.stones.includes(day)) return; memo.stones.push(day); keep(); const sent = await town.stone(); if (dead) return; c.cue('wood'); const k = { v: 1.1 }; X.tween(0.8, (e) => W.setStones(D.stones | 0, sent ? [day] : memo.stones, k.v * (1 - e) * (1 - e))); say(!sent ? t.stoneAlone : memo.stones.length === 1 ? t.stoneFirst : t.stoneAgain, 5); }
  function why(d) { const m = t.districts[d.id]; Q.open((b, f, close) => { Q.heading(b, m.name); m.about.forEach((s) => b.append(c.el('p', '', s))); const x = Q.button({ label: t.close }); x.addEventListener('click', () => close('ok')); f.append(x); return x; }); }

  // ---------- 守夜亭：坐下來，天慢慢暗，跟著十二秒一次的光呼吸 ----------
  async function sit() {
    if (sitting) return; mode = 'still'; W.nightTo = 1; const q = D.districts.find((d) => d.id === 'night'); if (W.closed(q)) W.lightLamp(q.lamp); for (const d of [q.lamp]) if (!memo.lamps.includes(d)) memo.lamps.push(d); if (!memo.seen.includes('night')) memo.seen.push('night'); keep();
    ctl.sit([44.6, core.stand(43.6, 8.2) + 1.24, 7.9, 1.45, -0.05]); c.sound('silence', 6); document.body.classList.add('sitting'); buttons([['up', t.standUp, rise, true]]); Q.quiet(true);
    const s = (sitting = { on: true }), b = We.islands.heal.breath, L = Q.lines; await text(t.nightLines, { delay: 1.5 }); if (!s.on) return;
    L.replaceChildren(); const w = c.el('p', 'in', ''); w.id = 'breath'; L.append(w); let last = ''; const light = [47.6, 1.0, 5.6];
    const beat = () => { if (!s.on) return; const u = (Date.now() / 1000) % 12, k = u < 4 ? u / 4 : u < 6 ? 1 : 1 - (u - 6) / 6, e = k * k * (3 - 2 * k), word = u < 4 ? b.in : u < 6 ? b.hold : b.out; if (word !== last) { last = word; w.textContent = word; } W.glowAt([[light[0], light[1], light[2], 0.25 + 2.6 * e]]); requestAnimationFrame(beat); }; beat();
  }
  function rise() { if (!sitting) return; sitting.on = false; sitting = null; W.nightTo = 0; W.glowAt([]); Q.quiet(false); Q.clear(); acts = ''; document.body.classList.remove('sitting'); ctl.put(44.6, 11, Math.PI * 0.9); ctl.sit(null); mode = 'walk'; c.sound('gate', 6); here = W.district(ctl.x, ctl.z); say(t.nightAfter); }

  // ---------- 聲音坡：風每十二秒走一圈，經過亮著的石頭就響 ----------
  const NOTES = [86, 83, 81, 78, 76, 74, 71, 69, 66, 64, 62, 57], R = W.ring;
  function wind() { if (!R || dead || Math.hypot(ctl.x - R.center[0], ctl.z - R.center[1]) > 34) return; const u = (Date.now() / 1000) % 12, i = Math.floor(u); if (i !== R.beat) { R.beat = i; const s = R.list[i]; if (s.on) { s.hit = 1; const a = Math.atan2(s.at[0] - ctl.x, -(s.at[2] - ctl.z)) - ctl.yaw, d = Math.hypot(s.at[0] - ctl.x, s.at[2] - ctl.z); c.audio.note(NOTES[i], Math.min(0.9, 6 / (d + 5)), Math.sin(a) * 0.7); } } }
  function ringTap(i) { const s = R.list[i]; s.on = !s.on; s.hit = s.on ? 1 : 0; if (s.on) c.audio.note(NOTES[i], 0.8, 0); memo.ring = R.list.reduce((a, q, k) => a | (q.on ? 1 << k : 0), 0); keep(); }

  // ---------- 蓋東西 ----------
  let part = T.slab, rot = 0, undo = [], tray = null, removing = false;
  function build() {
    const yq = D.districts.find((d) => d.id === 'yard'); if (W.closed(yq)) lightUp(yq); mode = 'build'; ctl.stop(); acts = ''; Q.clear(); document.body.classList.add('building'); ctl.build([mine.ox + 12, 0.6, mine.oz + 12, 0.45]); undo = []; removing = false; if (mine.lod) mine.redraw(0);
    tray = c.id('tray'); tray.replaceChildren(); tray.hidden = false; const row = c.el('div', 'parts'), tools = c.el('div', 'tools'), thumbs = W.thumbs(); row.setAttribute('role', 'radiogroup'); row.setAttribute('aria-label', t.partsLabel);
    PARTS.forEach((name, i) => { const b = c.el('button', 'part'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.part = i; b.append(thumbs[i], c.el('span', '', name)); b.addEventListener('click', () => { part = i; removing = false; mark(); }); row.append(b); });
    const tool = (id, label, fn) => { const b = Q.button({ label, plain: true }); b.dataset.id = id; b.addEventListener('click', fn); tools.append(b); return b; };
    tool('turn', t.turn, () => { rot = (rot + 1) & 3; removing = false; mark(); say2(t.turned); }); const rm = tool('remove', t.remove, () => { removing = !removing; W.ghost(null); mark(); say2(removing ? t.removeOn : t.removeOff); }), un = tool('undo', t.undo, () => { const s = undo.pop(); if (s === undefined) return; if (s) mine.core.load(s); else mine.core.clear(); after(); }), ok = tool('done', t.done, finish); ok.classList.remove('plain');
    const mark = () => { row.querySelectorAll('.part').forEach((b, i) => b.setAttribute('aria-checked', String(!removing && i === part))); rm.setAttribute('aria-pressed', String(removing)); un.disabled = !undo.length; }; tray.mark = mark; tray.append(row, tools); mark(); text([{ text: mine.core.count ? t.buildAgain : t.buildFirst, hold: 6 }]);
    ctl.onHover = (x, y) => { if (removing) return W.ghost(null); const h = pick(x, y); if (!h) return W.ghost(null); const [w, d] = foot(part), px = Math.min(24 - w, Math.max(0, h.x - (w >> 1))), pz = Math.min(24 - d, Math.max(0, h.z - (d >> 1))); W.ghost(part, rot, [mine.ox + px + w / 2, mine.oy + h.y / 4, mine.oz + pz + d / 2]); };
  }
  let quick = 0; const say2 = (s) => { clearTimeout(quick); Q.lines.replaceChildren(); const p = c.el('p', 'small in', s); Q.lines.append(p); quick = setTimeout(() => p.remove(), 2200); };
  const foot = (i) => { const d = core.def(i); return rot & 1 ? [d.d, d.w] : [d.w, d.d]; }, pick = (x, y) => { const d = ctl.dir(x, y), o = X.cam.position; return mine.core.pick([o.x, o.y, o.z], [d.x, d.y, d.z]); };
  function after() { mine.redraw(0); memo.mine = mine.core.count ? mine.core.save() : ''; if (!keep()) say2(t.noStore); tray && tray.mark && tray.mark(); }
  function tapBuild(x, y) { const h = pick(x, y); if (!h) return; const before = mine.core.count ? mine.core.save() : ''; if (removing) { if (h.part < 0) return; mine.core.take(h.part); c.cue('step'); } else { const r = mine.core.put(part, h.x, h.z, h.y, rot); if (r === -2) return say2(t.full); if (r < 0) return say2(t.noRoom); c.cue('wood'); if (part === T.lamp || part === T.lantern) c.cue('light'); } undo.push(before); if (undo.length > 60) undo.shift(); W.ghost(null); after(); }
  function finish() { document.body.classList.remove('building'); tray.hidden = true; tray.replaceChildren(); W.ghost(null); ctl.onHover = null; mine.core.nav(); W.shade.start(); let at = [mine.ox + 12, mine.oz + 25.2]; ctl.put(at[0], at[1], 0); ctl.build(null); mode = 'walk'; acts = ''; Q.clear(); if (mine.core.count) say(t.built, 5); }

  // ---------- 請自己的 AI 幫忙拼：複製說明，貼回清單 ----------
  function askAi(want) {
    Q.open((b, f, close) => {
      Q.heading(b, t.aiTitle); t.aiLines.forEach((s) => b.append(c.el('p', '', s))); const area = (cls, label, rows, max) => { const id = 'ai-' + cls, l = c.el('label', 'lab', label), a = c.el('textarea', 'code ' + cls); l.htmlFor = a.id = id; a.rows = rows; a.maxLength = max; a.autocomplete = 'off'; a.spellcheck = false; b.append(l, a); return a; };
      const wish = area('wish', t.aiWish, 2, 200); wish.placeholder = t.aiExample; if (typeof want === 'string') wish.value = want; const copy = Q.button({ label: t.aiCopy }); b.append(copy); const back = area('back', t.aiBack, 4, 200000), note = c.el('p', 'note', t.aiSafe); note.setAttribute('role', 'status'); b.append(note);
      copy.addEventListener('click', async () => { const s = ai.brief(core, wish.value.trim()); try { await navigator.clipboard.writeText(s); note.textContent = t.aiCopied; } catch { back.value = s; back.focus(); back.select(); note.textContent = t.copyHand; } });
      const go = Q.button({ label: mine.core.count ? t.aiReplace : t.aiGo }); go.addEventListener('click', () => { const r = ai.read(back.value); if (!r || !r.list.length) { note.textContent = t.aiBad; back.focus(); return; } const before = mine.core.count ? mine.core.save() : '', miss = ai.lay(mine.core, r.list) + r.bad; close('ok'); build(); undo.push(before); after(); text([{ text: fill(miss ? t.aiSome : t.aiDone, { n: mine.core.count, m: miss }), hold: 7 }]); }); f.append(go); const x = Q.button({ label: t.close }); x.addEventListener('click', () => close('ok')); f.append(x); return wish;
    });
  }

  // ---------- 分享、送進世界 ----------
  function share() {
    const code = mine.core.save(), url = linkOf(code); Q.open((b, f, close) => {
      Q.heading(b, t.shareTitle); t.shareLines.forEach((s) => b.append(c.el('p', '', s))); const box = c.el('textarea', 'code'); box.readOnly = true; box.rows = 3; box.value = url; box.setAttribute('aria-label', t.linkLabel); b.append(box); const note = c.el('p', 'note', fill(t.linkSize, { n: mine.core.count, k: code.length })); note.setAttribute('role', 'status'); b.append(note, c.el('h3', '', t.giveTitle)); t.giveLines.forEach((s) => b.append(c.el('p', '', s)));
      const copy = Q.button({ label: t.copyLink }); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(url); note.textContent = t.copied; } catch { box.focus(); box.select(); note.textContent = t.copyHand; } }); f.append(copy);
      if (navigator.share) { const s = Q.button({ label: t.sendLink }); s.addEventListener('click', () => navigator.share({ title: t.shareName, url }).catch(() => {})); f.append(s); }
      if (!c.me.care) { const a = Q.button({ label: t.give }); a.addEventListener('click', () => { close('ok'); town.publish(code, mine.core.count); }); f.append(a); } const x = Q.button({ label: t.close }); x.addEventListener('click', () => close('ok')); f.append(x); return copy;
    });
  }

  // ---------- 地圖 ----------
  let moving = false; async function travel(to) { if (moving) return; moving = true; first = false; if (sitting) rise(); if (mode === 'build') finish(); busy = true; ctl.stop(); await Q.veil(true, '#14120e').catch(() => {}); Q.clear(); acts = ''; ctl.put(...to); ctl.sit(null); X.step(0.02); W.update(0, X.time, X); await Q.veil(false).catch(() => {}); moving = busy = false; here = null; }
  const PLACE = { temple: [0, 14, 0], bridge: [0.4, 43, Math.PI], yard: [-31, 16, -1.5], night: [37, 14.5, 1.2], sound: [42, -47, 0], workshop: [-46, -51, 0], council: [0, -77, 0], grove: [0, 84, Math.PI], ferry: [23.5, 47.5, Math.PI] };
  town = createTown(c, W, { travel, say, stones: () => W.setStones(D.stones | 0, []), build: async (want) => { await travel([mine.ox + 12, mine.oz + 25.2, 0]); askAi(want); } });
  async function map() { if (moving) return; const r = await openMap(c, W, { ctl, memo, place: PLACE, t }); if (r === 'wipe') { memo = store.wipe(); mine.core.clear(); mine.core.nav(); mine.redraw(); memo.lamps = []; if (R) R.list.forEach((q) => (q.on = false)); W.setStones(D.stones | 0, []); say(t.wiped); } else if (r === 'self') town.self(); else if (PLACE[r]) travel(PLACE[r]); }

  // ---------- 開始 ----------
  function tap(x, y) {
    if (moving) return; if (mode === 'build') return tapBuild(x, y); if (mode !== 'walk') return;
    const pr = (a) => { const v = X.project(a[0], a[1], a[2]); return v.front ? Math.hypot(v.x - x, v.y - y) : 1e9; };
    if (R && Math.hypot(ctl.x - R.center[0], ctl.z - R.center[1]) < 15) { let b = -1, bd = 46; R.list.forEach((q, i) => { const d = pr(q.at); if (d < bd) { bd = d; b = i; } }); if (b >= 0) return ringTap(b); }
    for (const p of Object.values(W.yards)) for (const h of p.chimes) if (Math.hypot(ctl.x - h[0], ctl.z - h[2]) < 9 && pr(h) < 44) return c.audio.note([74, 78, 81, 83, 86][Math.abs(Math.round(h[0] * 7 + h[2] * 3)) % 5], 0.8, 0);
    for (const q of D.districts) if (q.lamp !== undefined && !W.lampLit[q.lamp] && q.state === 'open') { const a = W.lampAt(q.lamp); if (pr(a) < 44) return ctl.goTo(a[0] + (ctl.x > a[0] ? 1.4 : -1.4), a[2], () => lightUp(q)); }
    let g = ctl.aim(x, y); if (!g || g[2] > 46) { const d = ctl.dir(x, y), l = Math.hypot(d.x, d.z) || 1; g = [ctl.x + d.x / l * 24, ctl.z + d.z / l * 24]; }   // 點到天上或太遠：往那個方向走一段
    if (Math.abs(g[0]) < 3.4 && g[1] < 8.6 && g[1] > -6 && ctl.z > 0) return ctl.goTo(0, 8.2, gate); if (ctl.goTo(g[0], g[1])) W.mark(...(ctl.path.at(-1) || g));
  }
  function meter() { const el = c.el('p', 'fps'), gl = X.r.getContext(), gi = gl.getExtension('WEBGL_debug_renderer_info'), card = gi ? String(gl.getParameter(gi.UNMASKED_RENDERER_WEBGL)).replace(/^ANGLE \([^,]*, ?/, '').slice(0, 48) : ''; let sky = 0; document.body.append(el); const px = new Uint8Array(4), timed = () => { if (!W.shade.ready || W.shade.busy) return setTimeout(timed, 1000); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t0 = performance.now(); W.shadeNow(); const p2 = new Uint16Array(4); X.r.readRenderTargetPixels(W.shade.out, 0, 0, 1, 1, p2); sky = performance.now() - t0; }; setTimeout(timed, 6000); let a = [], last = 0, at = 0; const f = (now) => { if (dead) return el.remove(); if (last) a.push(now - last); last = now; if (now - at > 1000 && a.length > 5) { at = now; const s = [...a].sort((p, q) => p - q), i = X.r.info.render; el.textContent = `每秒 ${(1000 / (a.reduce((p, q) => p + q, 0) / a.length)).toFixed(0)} 格｜最慢的 5% ${s[Math.floor(s.length * 0.95)].toFixed(0)} 毫秒｜解析度 ${X.r.getPixelRatio().toFixed(2)}｜${(i.triangles / 1000).toFixed(0)}k 面 ${i.calls} 次｜${card}｜天光 ${sky ? sky.toFixed(0) + ' 毫秒（' + W.shade.passes + ' 個方向，' + W.shade.size + ' 格見方）' : '算中'}`; a = []; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  return {
    map, end() { dead = true; document.body.classList.remove('near-help'); clearInterval(timer); clearTimeout(quick); if (sitting) sitting.on = false; Q.quiet(false); W.nightTo = 0; W.glowAt([]); W.ghost(null); ctl.onTap = ctl.onHover = ctl.onStep = null; const tr = c.id('tray'); tr.hidden = true; tr.replaceChildren(); },
    run(back) {
      memo.lamps.forEach((i) => W.lightLamp(i, true)); if (memo.mine && mine.core.load(memo.mine) >= 0) { mine.core.nav(); mine.redraw(); } if (R) R.list.forEach((q, i) => (q.on = !!(memo.ring >> i & 1))); W.setStones(D.stones | 0, memo.stones);
      const code = visit || memo.guest, got = code ? guest.core.load(code) : -1; if (got > 0) { guest.core.nav(); guest.redraw(); }
      ctl.put(0, back ? 13 : 27, back ? Math.PI : 0); ctl.pitch = 0.09; ctl.onStep = () => c.cue('step'); ctl.onTap = tap; ctl.start(); town.load(); here = W.district(ctl.x, ctl.z); timer = setInterval(() => { look(); wind(); }, 100);
      const start = [['temple', t.goTemple, () => ctl.goTo(0, 8.2, gate)], ['free', t.goFree, () => { first = false; busy = false; acts = ''; Q.acts.replaceChildren(); text(t.how.map((s) => ({ text: s, hold: 5 }))); }], ['night', t.goNight, async () => { await travel([44, 11, 0]); sit(); }, true]];
      if (visit && got > 0) { visit = null; busy = true; text([{ text: t.visit, hold: 8 }], { stay: true }); buttons([['see', t.visitGo, async () => { const q = D.districts.find((d) => d.id === 'yard'); W.lightLamp(q.lamp, true); if (!memo.lamps.includes(q.lamp)) memo.lamps.push(q.lamp); if (!memo.seen.includes('yard')) memo.seen.push('yard'); keep(); await travel([guest.ox + 12, guest.oz + 27, 0]); here = W.district(ctl.x, ctl.z); say(t.visitHere, 5); }], ['later', t.goFree, () => { busy = false; acts = ''; }, true]]); }
      else if (visit) { visit = null; say(t.visitBad, 5); } else if (!back) { busy = true; text(t.lines, { stay: true }); buttons(start); const stop = setInterval(() => { if (!first || dead) return clearInterval(stop); if (Math.hypot(ctl.x, ctl.z - 27) > 2.5) { clearInterval(stop); first = false; busy = false; } }, 200); } else say(t.back, 5);
      if (__PREVIEW__ && location.hash === '#fps') { globalThis.__w = W; meter(); }
      return new Promise((r) => { done = r; });
    },
  };
}
