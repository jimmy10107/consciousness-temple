// 把隊形用到、但不在主幾何裡的常數資料（5 個臨時網格、2 組線段、葉尖）量化成一個檔。node bake_const.mjs
import fs from 'fs'; import zlib from 'zlib';
import { R, loadGeo, templeLines } from './ref/ref_forms.mjs';
const { _t, _r, us, Zn, pa, ou, ma, sn, De, ct, ds, oe } = R;
const BITS = +process.env.BITS || 14; const br = (b) => zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 22 } }).length;
export function constMeshes() { // 與 kg()、Bg() 內的建構相同（43690–43900 行）
  const n = new _t(); sn.hallLow.concat(sn.hall).forEach((p, f) => _r(n, p, { pitch: 0.42, tiles: 7, r: 0.12, seed: 31 + f, rafters: !1 }));
  const i = new _t(); us(i, sn.hall[0], { body: 0.75, w: 0.4 });
  const s = new _t(); for (const p of [2.7, 6, 9.2]) for (const f of [-1, 1]) Zn(s, f * p, De.colZ, De.base, 4.2, p < 3 ? 0.3 : 0.25);
  s.box({ y: De.base + 3.85, z: De.colZ, w: 19, h: 0.4, d: 0.3, col: [1, 1, 1] }); s.box({ y: De.base + 4.6, z: De.colZ, w: 19.4, h: 0.3, d: 0.3, col: [1, 1, 1] });
  pa(s, { n: 6, y0: ct.y, y1: De.base, zTop: De.front, tread: 0.34, half: 3.4 });
  const a = new _t(); ou(a); const l = new _t(); ma(l); return [n, i, s, a, l];
}
export function gateLines() { // Fg() 開頭的線段位移
  const z = (a) => a.every((o) => o[1] <= oe.base + 0.01) ? oe.baseFront + 0.05 : [oe.colC, ...oe.colS].some((o) => a.every((c) => Math.abs(Math.abs(c[0]) - o) < 0.3)) ? oe.colZ + 0.3 : 0.3;
  return ds().map((a) => { const o = z(a); return a.map((c) => (c.length > 2 ? [c[0], c[1] + 0.03, c[2] + 0.05] : [c[0], c[1], o])); });
}
export const segW = (n) => Math.min(1, n.w > 1.9 ? n.w - 2 : n.w || 0.9);
const Q = (1 << BITS) - 1;
const zz = (v) => ((v << 1) ^ (v >> 31)) >>> 0;
class W { constructor() { this.b = []; } u8(v) { this.b.push(v & 255); } u16(v) { this.u8(v); this.u8(v >> 8); } u32(v) { this.u16(v); this.u16(v >>> 16); } f32(v) { const t = new Uint8Array(Float32Array.of(v).buffer); this.b.push(...t); } var(v) { v >>>= 0; while (v > 127) { this.u8(v | 128); v >>>= 7; } this.u8(v); } }
export function quant(pts) { const lo = [0, 1, 2].map((k) => Math.min(...pts.map((p) => p[k]))), hi = [0, 1, 2].map((k) => Math.max(...pts.map((p) => p[k]))); const st = lo.map((l, k) => Math.fround((hi[k] - l) / Q || 1e-9)); const L = lo.map(Math.fround); const q = pts.map((p) => p.map((v, k) => Math.min(Q, Math.max(0, Math.round((v - L[k]) / st[k]))))); return { L, st, q, d: q.map((p) => p.map((v, k) => Math.fround(L[k] + Math.fround(v * st[k])))) }; }
export function weld(g) { const map = new Map(), P = [], I = []; const pts = Array.from({ length: g.pos.length / 3 }, (_, i) => [g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]]); const qz = quant(pts); for (const i of g.idx) { const k = qz.q[i].join(); let j = map.get(k); if (j === undefined) { j = P.length; map.set(k, j); P.push(qz.q[i]); } I.push(j); } const T = []; for (let t = 0; t < I.length; t += 3) if (I[t] !== I[t + 1] && I[t] !== I[t + 2] && I[t + 1] !== I[t + 2]) T.push(I[t], I[t + 1], I[t + 2]); return { L: qz.L, st: qz.st, P, I: T }; }
function planes(w, P, pred) { // 位置：與前面第 pred 個頂點的差，低／高位元組分平面
  for (let k = 0; k < 3; k++) { const d = P.map((p, i) => zz(p[k] - (i >= pred ? P[i - pred][k] : i ? P[i - 1][k] : 0)) & 0xffff); d.forEach((v) => w.u8(v)); d.forEach((v) => w.u8(v >> 8)); } }
function bestPred(P) { let b = [1e9, 1]; for (const s of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 20, 21, 24]) { const w = new W(); planes(w, P, s); const n = br(Buffer.from(w.b)); if (n < b[0]) b = [n, s]; } return b[1]; }
export function bake() {
  const w = new W(), rep = {}; const mark = (n, f) => { const a = w.b.length; f(); rep[n] = [w.b.length - a, br(Buffer.from(w.b.slice(a)))]; };
  const M = constMeshes(), names = ['roof', 'ridge', 'column', 'burner', 'seat'];
  M.forEach((g, k) => mark(names[k], () => { const m = weld(g), s = bestPred(m.P); w.u16(m.P.length); w.u16(m.I.length / 3); w.u8(s); m.L.forEach((v) => w.f32(v)); m.st.forEach((v) => w.f32(v)); planes(w, m.P, s); let h = 0; const c = m.I.map((i) => { const d = h - i; if (i === h) h++; return d; }); c.forEach((v) => w.u8(v)); c.forEach((v) => w.u8(v >> 8)); }));
  const lines = (L) => { const pts = L.flat().map((p) => [p[0], p[1], p[2]]); const q = quant(pts); w.u16(L.length); w.u16(pts.length); w.u8(1); q.L.forEach((v) => w.f32(v)); q.st.forEach((v) => w.f32(v)); L.forEach((l) => w.u8(l.length)); L.forEach((l) => w.f32(segW(l))); planes(w, q.q, 1); };
  mark('templeLines', () => lines(templeLines())); mark('gateLines', () => lines(gateLines()));
  const G = loadGeo(); mark('tips', () => { w.u8(G.tips.length); G.tips.forEach((t) => t.forEach((v) => w.f32(v))); });
  return { bytes: Uint8Array.from(w.b), rep, M, G };
}
if (process.argv[1].endsWith('bake_const.mjs')) { const { bytes, rep, M } = bake(); fs.writeFileSync(new URL('./forms_const.bin', import.meta.url), bytes); console.table(rep); console.log('bits', BITS, 'total raw', bytes.length, 'brotli', br(Buffer.from(bytes)), 'columns', M[2].count, M[2].idx.length / 3); let e = 0; for (const g of M) { const m = weld(g); e = Math.max(e, ...m.st.map((s) => s / 2)); } console.log('max position error (m)', e.toExponential(2)); }
