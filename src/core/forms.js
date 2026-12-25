// 光粒隊形的 JS 包裝。主執行緒與 Worker 都能用（沒有碰 DOM）。
//   const forms = await initForms(bytes)                       bytes：ArrayBuffer／Uint8Array／Response／WebAssembly.Module
//   const out = forms.build('temple', 72000, null, hallGeo)    回傳 Float32Array(count*4)，也可以自己傳 out
//   geo：temple → 主殿；gateCloud → 山門；isles → { heal, memory, future, together }；together → 集體島（或同一包）。每份 { pos: Float32Array, idx: Uint32Array, triCount }
//   opt：{ islands: { heal:[x,y,z,s], … } }；word 要 { bitmap, x, y, z, w, h }；ink／sunk 要 { bitmap, w, h, waterY }。bitmap = getImageData() 的結果
export const FORM_IDS = { gate: 0, court: 1, drift: 2, gateCloud: 3, shaft: 4, seat: 5, temple: 6, stars: 7, isles: 8, heal: 9, memory: 10, future: 11, together: 12, word: 13, ink: 14, sunk: 15 };
const SLOT = { hall: 0, precinct: 1, heal: 2, memory: 3, future: 4, together: 5 }, ISLE = ['heal', 'memory', 'future', 'together'];
export const ISLANDS_LAND = { heal: [-9.3, -1, -26, 0.8], memory: [-3.1, -2.7, -23.5, 0.8], future: [3.9, 0.35, -30.5, 0.86], together: [8.9, -1.6, -25, 0.8] };
export const ISLANDS_PORT = { heal: [-2.3, 3.4, -29, 0.66], memory: [-2.35, -1.9, -25, 0.62], future: [2.75, -4.9, -26, 0.64], together: [2.35, 0.5, -26, 0.6] };
export const islandsFor = (wide) => Object.fromEntries(ISLE.map((k) => [k, ISLANDS_LAND[k].map((v, i) => ISLANDS_PORT[k][i] + (v - ISLANDS_PORT[k][i]) * wide)]));
export const formSeed = (n) => n.length * 977 + n.charCodeAt(0);
export async function initForms(src) {
  if (typeof Response !== 'undefined' && src instanceof Response) src = await src.arrayBuffer();
  const m = src instanceof WebAssembly.Module ? src : await WebAssembly.compile(src);
  const x = (await WebAssembly.instantiate(m, {})).exports; x.init();
  const u8 = () => new Uint8Array(x.memory.buffer); const seen = new Map(); let isl = null;
  const setIslands = (t) => { const v = ISLE.flatMap((k) => t[k]); const key = v.join(); if (key === isl) return; isl = key; const k = x.mark(), p = x.alloc(128); new Float64Array(x.memory.buffer, p, 16).set(v); x.set_islands(p); x.release(k); };
  const setGeo = (name, g) => { // 每份幾何只複製與累積一次，之後重複使用
    if (seen.has(name)) return; if (!g) throw new Error(`forms: ${name} 需要幾何`); seen.set(name, true); // 幾何跟著版本走，複製一次就夠，也不留住 JS 那份
    const n = (g.triCount ?? g.idx.length / 3) * 3, p = x.alloc(g.pos.length * 4 + 16), q = x.alloc(n * 4); new Float32Array(x.memory.buffer, p, g.pos.length).set(g.pos); new Uint32Array(x.memory.buffer, q, n).set(n === g.idx.length ? g.idx : g.idx.subarray(0, n)); x.set_geo(SLOT[name], p, q, n / 3);
  };
  setIslands(ISLANDS_LAND);
  return {
    exports: x, setIslands, setGeo, get memoryBytes() { return x.memory.buffer.byteLength; },
    build(name, count, out, geo, opt = {}) {
      const id = FORM_IDS[name]; if (id === undefined) throw new Error('forms: 沒有這組 ' + name);
      if (opt.islands) setIslands(opt.islands);
      if (name === 'temple') setGeo('hall', geo); else if (name === 'gateCloud') setGeo('precinct', geo); else if (name === 'isles') ISLE.forEach((k) => setGeo(k, geo[k])); else if (name === 'together') setGeo('together', geo.together || geo);
      const k = x.mark();
      try {
        if (id >= 13) { const b = opt.bitmap, p = x.alloc(b.data.length), q = x.alloc(((b.width + 1) >> 1) * ((b.height + 1) >> 1) * 4 + 4), r = x.alloc(64); u8().set(b.data, p); if (!x.set_bitmap(p, b.width, b.height, q)) return null; new Float64Array(x.memory.buffer, r, 8).set(id === 13 ? [opt.x, opt.y, opt.z, opt.w, opt.h] : [opt.w, opt.h, opt.waterY ?? 0.22]); x.set_params(r); }
        const ptr = x.alloc((count + 400) * 16); if (!ptr) throw new Error('forms: 記憶體不足'); x.build(id, count, formSeed(name), ptr);
        const v = new Float32Array(x.memory.buffer, ptr, count * 4); if (!out) return v.slice(); out.set(v); return out;
      } finally { x.release(k); }
    },
  };
}
