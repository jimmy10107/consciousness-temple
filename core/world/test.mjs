// node core/world/test.mjs：世界核心的規則、來回一致、壞檔、速度
import fs from 'fs'; import { initWorld, T, PARTS, fromText, toText, MAXP } from '../../src/world/core.js';
const w = await initWorld(fs.readFileSync(new URL('../out/world.wasm', import.meta.url))); let bad = 0; const ok = (c, s) => { if (!c) { bad++; console.log('✗', s); } else console.log('✓', s); };
let rs = 1; const rnd = () => (rs = (Math.imul(rs, 1103515245) + 12345) >>> 0, (rs >>> 8) / 16777216), ri = (n) => Math.floor(rnd() * n), ms = (f, n = 1) => { const t = performance.now(); for (let i = 0; i < n; i++) f(); return +((performance.now() - t) / n).toFixed(2); };
w.reset(7); ok(w.stamp('pad', [0, 0, 20, 20, 0, 0, 4, 2]) === 1 && Math.abs(w.ground(0, 0)) < 1e-3, '整平'); ok(w.stamp('pad', [NaN, 0, 1, 1, 0, 0, 0, 0]) === 0 && w.stamp('nope', [0]) === 0, '不合理的印章整筆不蓋');
w.stamp('stream', [-128, 50, 128, 54, 5, 1.1, -0.35]); w.bakeNav(); ok(w.blocked(0, 52) === 1 && w.blocked(0, 0) === 0, '水裡不能走');
const p = w.newPlot(0, -12, 0, -12); const text = (q) => q.save();
ok(p.put(T.block, 5, 5) === 0 && p.put(T.block, 5, 5) === 4 && p.put(T.block, 5, 5, 0, 0, 1) < 0, '往上疊；指定高度重疊就不放');
ok(p.put(T.roof5, 0, 0, 0, 0, 1) >= 0 && p.put(T.roof5, 22, 22, 0, 0, 1) < 0 && p.put(99, 1, 1) < 0 && p.put(0, -1, 0) < 0 && p.put(0, 0, 0, 99) < 0, '超出邊界、沒有的零件都不放');
p.clear(); for (let i = 0; i < 4; i++) p.put(T.block, 3, 3 + i, 0); p.clear();
for (const [x, h] of [[8, 1], [9, 2], [10, 3]]) for (let i = 0; i < h; i++) p.put(T.stair, x, 8); p.put(T.block, 11, 8); p.put(T.stair, 11, 8); p.nav();
const up = w.path(-12 + 6.5, -3.5, -12 + 10.5, -3.5), end = up.at(-1); ok(end && w.stand(...end) > 1.4, '自己蓋的樓梯走得上去 ' + (end && w.stand(...end)));
p.clear(); for (let i = 0; i < 24; i++) if (i !== 20) { p.put(T.wall, i, 12); } p.nav(); const round = w.path(-10, -8, -10, 8); ok(round.length > 1 && round.some(([a]) => a > 7 || a < -11.9), '會繞過牆 ' + JSON.stringify(round.map((q) => q.map((v) => +v.toFixed(1)))));
// 一座像樣的亭子
p.clear(); for (const [x, z] of [[8, 8], [12, 8], [8, 12], [12, 12]]) p.put(T.pillar, x, z); for (let x = 7; x < 14; x++) for (let z = 7; z < 14; z++) if (!([8, 12].includes(x) && [8, 12].includes(z))) p.put(T.slab, x, z); p.put(T.roof5, 10, 10, 8); p.put(T.bench, 10, 10, 1); p.put(T.lamp, 5, 14); p.put(T.lamp, 15, 14); p.put(T.tree, 4, 4); p.put(T.pool, 18, 18); p.put(T.pool, 19, 18);
let s = text(p), n = p.count; const q = w.newPlot(1, 0, 0, 0); ok(q.load(s) === n && text(q) === s, `亭子 ${n} 件 → ${s.length} 個字，讀回來一樣`); p.nav(); ok(w.blocked(-12 + 10.5, -12 + 11.5) === 0, '屋頂下面走得進去');
let m; console.log('  亭子重長', ms(() => { m = p.mesh(); }, 10), 'ms', m.mesh.count, '點', m.mesh.idx.length / 3, '面', m.tips.length, '葉叢', m.pools.length, '水');
// 塞滿、亂塞
p.clear(); while (p.count < MAXP) p.put(ri(21), ri(24), ri(24), 0, ri(4)); s = text(p); ok(q.load(s) === MAXP && text(q) === s && p.put(0, 0, 0) < 0, `亂塞滿 ${MAXP} 件 → ${s.length} 個字（最壞情況）`); console.log('  滿的地重長', ms(() => { try { m = p.mesh(); } catch (e) { m = null; console.log(e.message); } }, 3), 'ms', m && m.mesh.count);
p.clear(); for (let k = 0; k < 300; k++) p.put([0, 0, 0, 2, 3, 7, 18][ri(7)], 4 + ri(10), 4 + ri(10), 0, 0); s = text(p); console.log('  300 件隨手蓋 →', s.length, '個字');
for (let t = 0; t < 400; t++) { p.clear(); const k = ri(80); for (let i = 0; i < k; i++) p.put(ri(21), ri(24), ri(24), ri(20), ri(4)); s = text(p); if (q.load(s) !== p.count || text(q) !== s) { ok(false, 'round ' + t); break; } } ok(true, '400 塊隨機的地來回一致');
let acc = 0, crash = 0; const base = fromText(s); q.clear(); q.put(T.lamp, 1, 1); const before = text(q);
for (let t = 0; t < 60000; t++) { const b = Uint8Array.from(base); const k = 1 + ri(4); for (let i = 0; i < k; i++) b[ri(b.length)] = ri(256); const c = ri(3) ? b : b.subarray(0, 1 + ri(b.length)); try { if (q.load(toText(c)) >= 0) { acc++; q.load(before); } else if (t % 500 === 0 && text(q) !== before) crash++; } catch { crash++; } } ok(!crash && acc < 60, `6 萬個改壞的檔：${acc} 個剛好合法，其餘拒絕，原本的地不受影響`);
p.clear(); p.put(T.pier, 1, 1); ok(q.load(text(p)) < 0 && q.load(text(p), false) === 1, '官方專用零件，外面來的檔不能用'); ok(q.load('<script>') < 0 && q.load('') < 0 && q.load('A'.repeat(20000)) < 0 && q.load(null) < 0, '不是作品碼就不讀');
console.log('  整張地圖', ms(() => { w.reset(7); }), '一塊地形', ms(() => w.chunk(3, 3, 1), 20), '最遠的路', ms(() => w.path(-90, -90, 90, 30), 5), 'ms；零件', PARTS.length); console.log(bad ? `${bad} failed` : 'world passed'); process.exit(bad ? 1 : 0);
