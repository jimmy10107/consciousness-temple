// 音色合成的 C++ 版。沒載到時回 false，呼叫的地方就走原本的 JS。
import { prefetch } from './packs.js';
let W = null, P = null; const TAU = Math.PI * 2;
export const soundReady = () => (P ??= prefetch('sound.wasm').then(async (b) => { W = (await WebAssembly.instantiate(b, {})).instance.exports; }).catch((e) => { P = null; console.warn('sound', e.message); }));
const seed = (r) => (r.next() * 4294967296) >>> 0;
const take = (o, n) => new Float32Array(W.memory.buffer, o, n);
export function reverbInto(l, n, a, e, sr, rnd, g) {
  if (!W) return false;
  W.arena_reset(); const m = ((n - a) >> 8) + 1, p = W.arena_alloc(m * 4), o = W.arena_alloc(n * 4), t = take(p, m);
  for (let k = 0; k < m; k++) { const M = e.dark + (e.bright - e.dark) * Math.exp((((-k * 256) / sr) * 3.2) / Math.sqrt(e.rt)); t[k] = 1 - Math.exp((-TAU * M) / sr); }
  W.reverb(o, n, a, Math.exp(-Math.log(1e3) / e.rt / sr), Math.exp(-1 / (e.build * sr)), p, seed(rnd), g);
  l.set(take(o, n)); return true;
}
export function noiseInto(u, s, a, brown, rnd) {
  if (!W) return false;
  W.arena_reset(); const o = W.arena_alloc(s * 4), t = W.arena_alloc((s + a) * 4), d = (Math.PI * 0.5) / a;
  W.noise(o, t, s, a, brown ? 1 : 0, seed(rnd), Math.cos(d), Math.sin(d)); u.set(take(o, s)); return true;
}
export function tones(x, n, list) {                       // list: [w, amp, decay]
  if (!W) return false;
  W.arena_reset(); const o = W.arena_alloc(n * 4); W.zero(o, n);
  for (const [w, a, d] of list) W.tone(o, n, 2 * Math.cos(w), Math.sin(-w), Math.sin(-2 * w), a, d);
  x.set(take(o, n)); return true;
}
export function partialInto(r, c, l, w, kE, kA, g) {
  if (!W || l < 256) return false;
  W.arena_reset(); const o = W.arena_alloc(l * 4); W.partial(o, l, Math.cos(w), Math.sin(w), kE, kA, g);
  const t = take(o, l); for (let i = 0; i < l; i++) r[c + i] += t[i]; return true;
}
const coefs = (fs) => { const k = W.arena_alloc(fs.length * 40); fs.forEach((f, j) => new Float64Array(W.memory.buffer, k + j * 40, 5).set(f.k)); return k; };
export function hissInto(r, o, c, sr, rnd, env, fs) {
  if (!W || c < 256 || fs.length > 4) return false;
  W.arena_reset(); const k = coefs(fs), q = W.arena_alloc(c * 4); W.hiss(q, c, seed(rnd), k, fs.length);
  const t = take(q, c); for (let l = 0; l < c; l++) r[o + l] += t[l] * env(l / sr, l / c); return true;
}
export function polished(r, hp, head, tail) {             // 回傳各聲道最大值；null 表示走 JS
  if (!W) return null; let mx = 0;
  for (const s of r) { W.arena_reset(); const k = coefs([hp]), q = W.arena_alloc(s.length * 4), t = take(q, s.length); t.set(s); mx = Math.max(mx, W.polish(q, s.length, k, head, tail)); s.set(take(q, s.length)); }
  return mx;
}
