// 產生 consts.h：場景常數直接由原站 JS 讀出來，不手抄；常數資料 forms_const.bin 也轉成標頭檔
import fs from 'fs'; import { R, loadGeo, beam, GPOS } from './ref/ref_forms.mjs'; import { bake } from './bake_const.mjs';
const { at, oe, ct, Qt, De, qi, Io } = R; const G = loadGeo(), B = beam(G.hole); const L = [];
const c = (n, v) => L.push(`constexpr double ${n} = ${Number(v).toPrecision(17)};`);
c('OE_BASE', oe.base); c('OE_DOORHALF', oe.doorHalf); c('OE_DOORH', oe.doorH); c('CT_Y', ct.y); c('QT_Y', Qt.y); c('AT_BACK', at.back); c('AT_SILL', at.sill); c('IO', Io); at.seat.forEach((v, k) => c('SEAT' + k, v)); c('GX', GPOS.x); c('GY', GPOS.y); c('GZ', GPOS.z);
for (const [n, v] of [['BH', B.h], ['BB', B.b], ['BW', B.w], ['BO', B.o]]) { c(n + 'X', v.x); c(n + 'Y', v.y); c(n + 'Z', v.z); } c('BM', B.M); c('STX', qi.stone[0]); c('STZ', qi.stone[2]);
// floor(6·u^0.8) 的跳階點：找出每一階最小的 32 位元亂數，浮點誤差就不會讓點跳到隔壁那一圈
const thr = []; for (let k = 1; k < 6; k++) { let lo = 0, hi = 4294967295; while (lo < hi) { const m = Math.floor((lo + hi) / 2); if (Math.floor(6 * Math.pow(m / 4294967296, 0.8)) >= k) hi = m; else lo = m + 1; } thr.push(lo); } L.push(`constexpr u32 RINGT[5] = {${thr.map((t) => t + 'u').join(', ')}};`);
fs.writeFileSync(new URL('./consts.h', import.meta.url), '// 由 gen_consts.mjs 產生，勿手改\n#pragma once\n' + L.join('\n') + '\n');
const { bytes } = bake(); fs.writeFileSync(new URL('./forms_const.bin', import.meta.url), bytes); const a = Array.from(bytes); let s = `// 由 gen_consts.mjs 產生（forms_const.bin）\nstatic const unsigned char CONST_BIN[${a.length}] = {`; for (let i = 0; i < a.length; i++) s += a[i] + ','; fs.writeFileSync(new URL('./const_bin.h', import.meta.url), s + '};\n');
