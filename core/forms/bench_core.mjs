// 同一套量法給 Node 與瀏覽器用
import { initForms, FORM_IDS } from './forms.mjs'; import { loadGeo, refForms, runForm, fakeCanvas, GPOS } from './ref/ref_forms.mjs'; import { optForms } from './ref/opt_js.mjs';
export const GROUP = { gate: 'precinct', court: 'precinct', drift: 'precinct', gateCloud: 'morning', shaft: 'hall', seat: 'hall', temple: 'temple', stars: 'islands', isles: 'islands', heal: 'islands', memory: 'islands', future: 'islands', together: 'islands', word: 'word', ink: 'water', sunk: 'water' };
const med = (a) => { a = [...a].sort((x, y) => x - y); return a[a.length >> 1]; };
export async function setup(bytes) { const G = loadGeo(), cv = fakeCanvas(); return { G, cv, text: { canvas: cv, word: { x: GPOS.x, y: GPOS.y + 0.34, z: GPOS.z + 0.31 }, w: 0.66, h: 0.34, ww: 4.3, wh: 2.2 }, mod: Object.fromEntries(await Promise.all(Object.entries(bytes).map(async ([k, b]) => [k, await WebAssembly.compile(b)]))) }; }
export const wargs = (E, n) => [{ temple: E.G.hall, gateCloud: E.G.precinct, isles: E.G.islands, together: E.G.islands.together }[n], n === 'word' ? { bitmap: E.cv, ...E.text.word, w: E.text.w, h: E.text.h } : n === 'ink' || n === 'sunk' ? { bitmap: E.cv, w: E.text.ww, h: E.text.wh } : {}];
export async function hot(E, N = 72000, reps = 30, only = Object.keys(FORM_IDS)) {
  const T = {}, J = refForms(E.G, E.text), O = optForms(E.G); const out = new Float32Array(N * 4); const F = {}; for (const k of Object.keys(E.mod)) F[k] = await initForms(E.mod[k]);
  for (const n of only) { // JS 的時間含取樣器建表（Mi／zg／臨時幾何）；同一批共用的準備時間另列
    const pre = [], js = [], op = [], w = {}; for (let i = 0; i < reps; i++) { let t = performance.now(); const f = J[GROUP[n]]().get(n).f; pre.push(performance.now() - t); t = performance.now(); runForm(f, n, N); js.push(performance.now() - t); if (O[n]) { t = performance.now(); O[n](out, N); op.push(performance.now() - t); } }
    for (const k in F) { const a = [], [g, o] = wargs(E, n); for (let i = 0; i < reps + 3; i++) { const t = performance.now(); F[k].build(n, N, out, g, o); if (i >= 3) a.push(performance.now() - t); } w[k] = med(a); }
    T[n] = { js準備: med(pre), js產生: med(js), js改寫: op.length ? med(op) : null, ...w };
  }
  const x = F[Object.keys(F)[0]].exports, p = x.alloc(N * 16), copy = []; for (let i = 0; i < reps; i++) { const t = performance.now(); for (let k = 0; k < 20; k++) out.set(new Float32Array(x.memory.buffer, p, N * 4)); copy.push((performance.now() - t) / 20); }
  const tab = {}; for (const k in F) for (const [s, g] of [['hall', E.G.hall], ['precinct', E.G.precinct]]) { const a = []; for (let i = 0; i < reps; i++) { const m = F[k].exports.mark(); const c = { pos: g.pos, idx: g.idx, triCount: g.triCount }; const t = performance.now(); F[k].setGeo(s, c); a.push(performance.now() - t); F[k].exports.release(m); } tab[k + ' ' + s] = med(a); }
  return { N, reps, T, 拷貝回JS_ms: med(copy), 幾何送入並建累積表_ms: tab };
}
// 冷跑：新的執行環境裡第一次呼叫（換場時使用者遇到的情況）
export async function cold(bytes, which, names, N = 72000) {
  const G = loadGeo(), cv = fakeCanvas(), E = { G, cv, text: { canvas: cv, word: GPOS, w: 0.66, h: 0.34, ww: 4.3, wh: 2.2 } }; const out = {}; const t0 = performance.now();
  if (which === 'js') { const J = refForms(G, E.text), c = {}; for (const n of names) { const t = performance.now(); const m = (c[GROUP[n]] ||= J[GROUP[n]]()); runForm(m.get(n).f, n, N); out[n] = performance.now() - t; } return { total: performance.now() - t0, out }; }
  const F = await initForms(bytes), t1 = performance.now(); for (const n of names) { const t = performance.now(); F.build(n, N, null, ...wargs(E, n)); out[n] = performance.now() - t; } return { compile: t1 - t0, total: performance.now() - t0, out };
}
