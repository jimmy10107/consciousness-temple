// node bench_node.mjs   熱跑 30 次取中位數；冷跑用 30 個全新的 Worker（新的 V8 isolate）
import fs from 'fs'; import { Worker, isMainThread, parentPort, workerData } from 'worker_threads'; import { setup, hot, cold } from './bench_core.mjs';
const rd = (v) => fs.readFileSync(new URL(`./dist/${v === 'simd' ? 'forms' : 'forms.scalar'}.wasm`, import.meta.url)); const med = (a) => { a = [...a].sort((x, y) => x - y); return a[a.length >> 1]; };
if (!isMainThread) { parentPort.postMessage(await cold(workerData.which === 'js' ? null : rd(workerData.which), workerData.which, workerData.names)); }
else {
  const E = await setup({ scalar: rd('scalar'), simd: rd('simd') }); const h = await hot(E); console.table(Object.fromEntries(Object.entries(h.T).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([a, b]) => [a, b === null ? '' : +b.toFixed(2)]))]))); console.log('copy', h.拷貝回JS_ms, h.幾何送入並建累積表_ms);
  const sets = { '進場（gate court drift）': ['gate', 'court', 'drift'], '進主殿（shaft seat）': ['shaft', 'seat'], '主殿→過渡（temple＋島 6 組）': ['temple', 'stars', 'isles', 'heal', 'memory', 'future', 'together'], '離場（gate court drift gateCloud）': ['gate', 'court', 'drift', 'gateCloud'], '過渡只算 temple': ['temple'], '單獨 heal': ['heal'] }; const c = {};
  const go = (which, names) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { which, names } }); w.once('message', (m) => { ok(m); w.terminate(); }); w.once('error', no); });
  for (const [s, names] of Object.entries(sets)) { c[s] = {}; for (const w of ['js', 'scalar', 'simd']) { const a = [], cc = []; for (let i = 0; i < 30; i++) { const r = await go(w, names); a.push(r.total); cc.push(r.compile || 0); } c[s][w] = +med(a).toFixed(1); if (w !== 'js') c[s][w + '含編譯'] = +med(cc).toFixed(1); } }
  console.table(c); fs.writeFileSync(new URL('./dist/bench_node.json', import.meta.url), JSON.stringify({ node: process.version, hot: h, cold: c }, null, 1));
}
