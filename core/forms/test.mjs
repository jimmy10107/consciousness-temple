// 等價測試：原站 JS（ref/，未改演算法）與 C++ 吃同一份輸入，逐點比對。node test.mjs [scalar|simd]
import fs from 'fs'; import { initForms, FORM_IDS, ISLANDS_LAND, islandsFor } from './forms.mjs'; import { R, loadGeo, refForms, runForm, fakeCanvas, GPOS, templeLines } from './ref/ref_forms.mjs'; import { constMeshes, weld, quant, segW } from './bake_const.mjs';
const N = 72000, TOL = 1e-3, G = loadGeo(), cv = fakeCanvas(), text = { canvas: cv, word: { x: GPOS.x, y: GPOS.y + 0.34, z: GPOS.z + 0.31 }, w: 0.66, h: 0.34, ww: 4.3, wh: 2.2 };
G.tips = G.tips.map((t) => t.map(Math.fround)); // 葉尖在檔裡存 float32
// 量化後的常數幾何：與 C++ 解碼結果同值，交給 JS 參考版使用
const deq = (g) => { const w = weld(g), p = new Float32Array(w.P.length * 3); w.P.forEach((q, i) => q.forEach((v, k) => (p[i * 3 + k] = Math.fround(w.L[k] + Math.fround(v * w.st[k]))))); return { pos: p, idx: w.I }; };
const cache = new Map(constMeshes().map((g) => [g.pos.length + ':' + g.idx.length, deq(g)]));
const dl = (L) => { const q = quant(L.flat().map((p) => [p[0], p[1], p[2]])).d; let k = 0; return L.map((l) => { const o = l.map(() => q[k++]); o.w = segW(l) === 0.9 ? undefined : Math.fround(segW(l)); if (segW(l) === 0.9) o.w = Math.fround(0.9); return o; }); };
const hooks = (on) => { globalThis.__MI = on ? (r) => r.map((g) => cache.get(g.pos.length + ':' + g.idx.length) || g) : null; globalThis.__ZG = on ? dl : null; };
export function refAll(on = true, wide = 1) { hooks(on); const o = {}; const g = refForms(G, text, wide); for (const f of Object.values(g)) for (const [n, { f: fn }] of f()) o[n] = runForm(fn, n, N); hooks(false); return o; }
export const args = (n) => [{ temple: G.hall, gateCloud: G.precinct, isles: G.islands, together: G.islands.together }[n], n === 'word' ? { bitmap: cv, ...text.word, w: text.w, h: text.h } : n === 'ink' || n === 'sunk' ? { bitmap: cv, w: text.ww, h: text.wh, waterY: 0.22 } : {}];
export function compare(a, b) { let mx = 0, bad = 0, sum = 0, exact = 0; for (let i = 0; i < a.length; i += 4) { let e = 0; for (let k = 0; k < 4; k++) e = Math.max(e, Math.abs(a[i + k] - b[i + k])); if (!(e <= TOL)) bad++; if (e === 0) exact++; if (e > mx || e !== e) mx = e; sum += e; } return { 最大誤差: mx, 平均誤差: sum / (a.length / 4), 超過1mm點數: bad, 完全相同: exact / (a.length / 4) }; }
if (process.argv[1].endsWith('test.mjs')) {
  let fail = 0; const report = {};
  { // 反向驗證：測試本身抓得到錯。亂數種子差 1、或字幕寬度不同，都必須不相等
    const f = await initForms(fs.readFileSync(new URL('./dist/forms.scalar.wasm', import.meta.url))), x = f.exports, p = x.alloc(N * 16 + 6400), ref = refAll(); x.build(FORM_IDS.stars, N, R.kt ? 'stars'.length * 977 + 115 + 1 : 0, p); const c = compare(ref.stars, new Float32Array(x.memory.buffer, p, N * 4)); const live = Object.entries(ref).map(([k, v]) => { let z = 0; for (let i = 3; i < v.length; i += 4) z += v[i] !== 0; return `${k}:${z}`; });
    console.log('反向驗證（種子 +1）超過 1mm 的點：', c.超過1mm點數, '｜參考版亮度非零點數：', live.join(' ')); if (c.超過1mm點數 < N / 2) { console.log('測試無效'); process.exit(1); }
  }
  for (const v of process.argv[2] ? [process.argv[2]] : ['scalar', 'simd']) for (const wide of [1, 0.35]) {
    const forms = await initForms(fs.readFileSync(new URL(`./dist/${v === 'simd' ? 'forms' : 'forms.scalar'}.wasm`, import.meta.url))); const ref = refAll(true, wide), T = {};
    for (const n of Object.keys(FORM_IDS)) { const [geo, opt] = args(n); const out = forms.build(n, N, null, geo, { ...opt, islands: islandsFor(wide) }); const c = compare(ref[n], out); T[n] = c; fail += c.超過1mm點數; if (wide === 1) report[v] = T; }
    console.log(`\n${v}（wide=${wide}）`); console.table(Object.fromEntries(Object.entries(T).map(([k, c]) => [k, { ...c, 最大誤差: c.最大誤差.toExponential(2), 平均誤差: c.平均誤差.toExponential(2), 完全相同: (c.完全相同 * 100).toFixed(1) + '%' }])));
    const s = forms.build('stars', 22000), full = forms.build('stars', N); for (let i = 0; i < s.length; i++) if (s[i] !== full[i]) { fail++; break; } // 降階時前綴一致
  }
  fs.writeFileSync(new URL('./dist/equivalence.json', import.meta.url), JSON.stringify(report, null, 1)); console.log(fail ? `失敗 ${fail}` : '通過'); process.exit(fail ? 1 : 0);
}
