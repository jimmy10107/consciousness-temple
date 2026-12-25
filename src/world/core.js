// 世界核心的 JS 包裝。Node 測試和瀏覽器共用，不碰 DOM。
export const PARTS = ['石板', '石階', '石墩', '矮牆', '花窗牆', '木柱', '木樑', '木板', '小亭頂', '大亭頂', '瓦頂', '石燈', '燈籠', '水缸', '長凳', '樹', '竹', '石頭', '草', '風鈴', '水池'];
export const T = { slab: 0, stair: 1, block: 2, wall: 3, lattice: 4, pillar: 5, beam: 6, deck: 7, roof3: 8, roof5: 9, gable: 10, lamp: 11, lantern: 12, jar: 13, bench: 14, tree: 15, bamboo: 16, rock: 17, grass: 18, chime: 19, pool: 20, pier: 21, ringstone: 22, stele: 23 };
export const STAMPS = { hill: 0, pad: 1, path: 2, stream: 3, paddy: 4, pond: 5, disc: 6 };
export const SIZE = 24, MAXP = 1200, CAPV = 300000, CAPI = 1000000, HALF = 128;
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export const toText = (b) => { let s = ''; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); s += B64[n >> 18] + B64[n >> 12 & 63] + (i + 1 < b.length ? B64[n >> 6 & 63] : '') + (i + 2 < b.length ? B64[n & 63] : ''); } return s; };
export const fromText = (s) => { if (typeof s !== 'string' || s.length > 11000 || !/^[\w-]*$/.test(s) || s.length % 4 === 1) return null; const o = new Uint8Array(s.length * 3 >> 2); let v = 0, k = 0, n = 0; for (const c of s) { v = v << 6 | B64.indexOf(c); k += 6; if (k >= 8) { k -= 8; o[n++] = v >> k & 255; } } return o; };

export async function initWorld(bytes) {
  const m = bytes instanceof WebAssembly.Module ? bytes : await WebAssembly.compile(bytes);
  if (WebAssembly.Module.imports(m).length) throw new Error('world imports');      // 這個模組不該能碰到任何外面的東西
  const x = (await WebAssembly.instantiate(m, {})).exports;
  x.arena_reset();
  const P = [CAPV * 12, CAPV * 4, CAPV * 4, CAPV * 4, CAPI * 4].map((n) => x.arena_alloc(n)); if (P.some((p) => !p)) throw new Error('world memory');
  x.mesh_init(...P);
  const io = x.arena_alloc(1 << 17), F = (p, n) => new Float32Array(x.memory.buffer, p, n), U = (p, n) => new Uint8Array(x.memory.buffer, p, n);
  const mesh = () => { const v = x.mesh_nv(), k = x.mesh_ni(), wide = v > 65535, I = new Uint32Array(x.memory.buffer, P[4], k); return { baked: true, count: v, pos: F(P[0], v * 3).slice(), nor: new Int8Array(x.memory.buffer, P[1], v * 4).slice(), tint: U(P[2], v * 4).slice(), lit: U(P[3], v * 4).slice(), idx: wide ? I.slice() : Uint16Array.from(I) }; };
  const tips = () => { const n = x.tip_n(), a = F(x.tip_p(), n * 3), k = F(x.tip_k(), n); return Array.from({ length: n }, (_, i) => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2], k[i]]); };
  const pools = () => { const n = x.wq_n(), a = F(x.wq_p(), n * 4); return Array.from({ length: n }, (_, i) => [...a.subarray(i * 4, i * 4 + 4)]); };
  const plot = (id) => ({
    id,
    put: (t, px, z, y = 0, rot = 0, exact = 0) => x.plot_put(id, t, px, z, y, rot, exact),
    take: (i) => x.plot_take(id, i), pop: () => x.plot_pop(id), clear: () => x.plot_clear(id), nav: () => x.plot_nav(id),
    get count() { return x.plot_count(id); },
    part: (i) => { const v = x.plot_part(id, i); return v < 0 ? null : { x: v & 31, z: v >> 5 & 31, y: v >> 10 & 63, type: v >> 16 & 31, rot: v >> 24 & 3 }; },
    pick: (o, d) => { if (!x.plot_pick(id, ...o, ...d, io)) return null; const r = F(io, 5); return { x: r[0], z: r[1], y: r[2], part: r[3], far: r[4] }; },
    mesh: (lod = 0) => { const n = x.plot_mesh(id, lod); if (n < 0) throw new Error('plot ' + n); return { mesh: mesh(), tips: tips(), pools: pools() }; },
    save: () => { const n = x.plot_encode(id, io, 1 << 16); if (n < 0) throw new Error('encode ' + n); return toText(U(io, n)); },
    load: (text, pub = true) => { const b = fromText(text); if (!b || !b.length || b.length > 8192) return -2; U(io, b.length).set(b); return x.plot_decode(id, io, b.length, pub ? 1 : 0); },
  });
  return {
    x, plot, mesh, tips,
    reset: (seed) => x.world_reset(seed),
    stamp: (kind, v) => { const a = F(io, 8); a.fill(0); a.set(v.slice(0, 8)); return x.stamp(STAMPS[kind] ?? -1, io); },
    bakeNav: () => x.nav_bake(), box: (a, b, hw, hd, on = 1, y = 0) => x.nav_box(a, b, hw, hd, on, y),
    ground: (a, b) => x.ground(a, b), stand: (a, b) => x.stand(a, b), water: (a, b) => x.water_at(a, b), blocked: (a, b) => x.nav_blocked(a, b),
    newPlot: (id, ox, oy, oz, yard = 1) => { if (!x.plot_new(id, ox, oy, oz, yard ? 1 : 0)) throw new Error('plot'); return plot(id); },
    chunk: (cx, cz, step) => (x.chunk(cx, cz, step) > 0 ? mesh() : null), waterMesh: () => (x.water_mesh() > 0 ? mesh() : null),
    scatter: (cx, cz, kind) => { const n = x.scatter(cx, cz, kind, io, 8000); return F(io, n * 4).slice(); },
    path: (a, b, c, d) => { const n = x.path(a, b, c, d, io, 64), r = F(io, n * 2); return Array.from({ length: n }, (_, i) => [r[i * 2], r[i * 2 + 1]]); },
    slide: (a, b, c, d) => { const ok = x.slide(a, b, c, d, io), r = F(io, 2); return [r[0], r[1], ok]; },
    part: (t, rot = 0) => { x.part_mesh(t, rot); return { mesh: mesh(), tips: tips() }; }, flora: (kind, seed, s, lod = 0) => { x.flora(kind, seed, s, lod); return { mesh: mesh(), tips: tips() }; },
    def: (t) => { const v = x.def(t); return v < 0 ? null : { w: v & 15, d: v >> 4 & 15, h: v >> 8 & 255, flags: v >> 16 }; },
  };
}
