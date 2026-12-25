// 區塊資料檔載入器：抓檔 -> 比對雜湊 -> 解壓 -> C++/WASM 檢查並解開 -> 交給 three.js。
// 沒有 WebAssembly 的瀏覽器會走文字版（見 Y_()），所以這裡不留 JS 備援。
import { initForms } from './forms.js';
import { ASSETS } from './manifest.js';

const REC = 64, cache = new Map();
const core = () => prefetch('yspk.wasm').then(async (b) => (await WebAssembly.instantiate(b, {})).instance.exports);
let coreP, formsP, F = null;
const formsReady = () => (formsP ??= prefetch('forms.wasm').then(initForms).then((f) => (F = f)).catch((e) => { formsP = null; console.warn('forms', e.message); }));

// 光粒隊形：名字 -> 72,000 點的位置與亮度，由 C++ 產生。沒載到就回 null，畫面少了光粒但流程照走
export function buildForm(name, count, geo, opt) {
  if (!F || name === 'none') return null;
  const g = name === 'temple' ? geo.hall : name === 'gateCloud' ? geo.precinct : name === 'isles' || name === 'together' ? geo.isles : null;
  try { return F.build(name, count, null, g, geo.islands ? { ...opt, islands: geo.islands } : opt || {}); } catch (e) { console.warn(name, e.message); return null; }
}

async function hashOk(buf, hex) {             // 檔名就是內容的 SHA-256：鏡像或快取被改過，這裡會擋下
  if (!hex || !globalThis.crypto?.subtle) return true;
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  let s = ''; for (let i = 0; i < hex.length / 2; i++) s += h[i].toString(16).padStart(2, '0');
  return s === hex;
}

// 解壓縮時邊讀邊數，超過清單寫的大小就停：擋「壓縮炸彈」
async function inflate(buf, raw) {
  const out = new Uint8Array(raw), rd = new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  let at = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    if (at + value.length > raw) { rd.cancel(); throw new Error('too big'); }
    out.set(value, at); at += value.length;
  }
  if (at !== raw) throw new Error('short');
  return out;
}

function decode(w, b) {
  w.arena_reset();
  const p = w.arena_alloc(b.length), q = w.arena_alloc(16);
  if (!p || !q) throw new Error('yspk memory');
  new Uint8Array(w.memory.buffer, p, b.length).set(b);
  let e = w.yspk_check(p, b.length, q);
  if (e) throw new Error('yspk ' + e);
  const [n, bytes, metaAt, metaLen] = new Uint32Array(w.memory.buffer, q, 4);
  const o = w.arena_alloc(bytes);
  if (!o) throw new Error('yspk memory');
  e = w.yspk_decode(p, b.length, o, bytes);
  if (e < 0) throw new Error('yspk ' + e);
  const all = w.memory.buffer.slice(o, o + bytes), d = new DataView(b.buffer, b.byteOffset, b.byteLength), meshes = [];
  let at = 0;
  for (let m = 0; m < n; m++) {
    const r = 32 + m * REC, v = d.getUint32(r + 16, true), k = d.getUint32(r + 20, true), wide = v > 65535;
    let name = ''; for (let i = 0; i < 16 && b[r + i]; i++) name += String.fromCharCode(b[r + i]);
    meshes.push({ name, count: v, baked: true, max: [d.getFloat32(r + 48, true), d.getFloat32(r + 52, true)],
      pos: new Float32Array(all, at, v * 3), nor: new Int8Array(all, at + 12 * v, v * 4), tint: new Uint8Array(all, at + 16 * v, v * 4),
      lit: new Uint8Array(all, at + 20 * v, v * 4), idx: wide ? new Uint32Array(all, at + 24 * v, k) : new Uint16Array(all, at + 24 * v, k) });
    at += 24 * v + ((k * (wide ? 4 : 2) + 3) & ~3);
  }
  return { meshes, meta: JSON.parse(new TextDecoder().decode(b.subarray(metaAt, metaAt + metaLen))) };
}

// 只下載、先不解開：走路的那幾秒就把下一塊抓好
export function prefetch(name) {
  if (!cache.has(name)) cache.set(name, (async () => {
    const a = ASSETS[name];
    for (let t = 0; ; t++) {
      try {
        const r = await fetch(a.url, t ? { cache: 'reload' } : undefined);
        if (!r.ok) throw new Error(name + ' ' + r.status);
        const buf = await r.arrayBuffer();
        if (!await hashOk(buf, a.sha)) throw new Error(name + ' hash');
        return await inflate(buf, a.raw);
      } catch (e) { if (t >= 2) { cache.delete(name); throw e; } await new Promise(s => setTimeout(s, 400 * (t + 1))); }
    }
  })());
  return cache.get(name);
}
export async function loadPack(name) {
  const [w, b] = await Promise.all([(coreP ??= core().catch((e) => { coreP = null; throw e; })), prefetch(name + '.yspk'), formsReady()]);
  const r = Object.assign(Object.create(null), decode(w, b));
  r.meshes.forEach((m) => (r[m.name] = m));
  return r;
}
