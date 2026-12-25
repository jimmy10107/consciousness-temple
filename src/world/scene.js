// 廟外的世界：把 C++ 算好的地形、作品、路徑接到 three.js。廟本身沿用原本的場景。
import { BufferAttribute, BufferGeometry, DoubleSide, InstancedBufferAttribute, InstancedMesh, Mesh, Object3D, OrthographicCamera, Vector2, Vector3, WebGLRenderTarget } from 'three';
import DATA from '../../world/world.json';
import { initWorld, T, HALF } from './core.js';
import { createControl } from './control.js'; import { createShade } from './shade.js';

const pause = () => new Promise((r) => setTimeout(r, 0));
const rng = (s) => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) >>> 8) / 16777216;
let coreP = null;
const LAMP_Y = 1.05;

export function createWorld(stage, copy, kit) {
  const pre = kit.precinct, U = pre.U, scene = pre.scene, coarse = stage.coarse;
  // 自己蓋的東西用另一組亮度：燈的暖光寫在 lit.a
  const SKY = { uSky: { value: null }, uSkyK: { value: 0 } };
  const UW = { ...U, ...SKY, uLMax: { value: new Vector2(0.92, 1.5) }, uL1: { value: new Vector3(1.05, 0.66, 0.36) } };
  const w = { ...pre, isWorld: true, ready: false, data: DATA, kit, night: 0, nightTo: 0, core: null, spots: [], lampLit: {}, yards: {}, ring: null, UW };
  let core, matGround, matSolid, matInst, matWater, matGrass, chunks = [], lampMeshes, lampGlow = [], mist = [], stones = null, opening = null, disposed = false, grass, rice, reeds, lastGrass = '', litLamps = [], hot = [];
  let shadeWait = 0; const own = [];                                       // 這個世界加進場景的東西，收掉時一起清
  const add = (m) => { scene.add(m); own.push(m); return m; };

  w.open = () => (opening ??= build().catch((e) => { opening = null; throw e; }));

  async function build() {
    core = w.core = await (coreP ??= kit.prefetch('world.wasm').then(initWorld).catch((e) => { coreP = null; throw e; }));
    const D = DATA; core.reset(D.seed);
    for (const [k, ...v] of D.stamps) if (!core.stamp(k, v)) console.warn('stamp', k, v);
    await pause(); core.bakeNav();
    // 廟的牆、樹：不能穿過去
    core.box(0, 0, 19.4, 0.9); core.box(0, 0.6, 10.6, 5.6); core.box(0, -24.5, 14, 20.5);
    const tr = pre.tree || [], n = tr.length || 1; const tx = tr.reduce((a, p) => a + p[0], 0) / n, tz = tr.reduce((a, p) => a + p[2], 0) / n; core.box(tx, tz, 0.9, 0.9);
    await pause();
    matGround = kit.pr(UW, { defines: { WORLD: 1, GROUND: 1 } }); matSolid = kit.pr(UW, { defines: { WORLD: 1, BUILT: 1 } }); matInst = kit.pr(UW, { defines: { WORLD: 1, BUILT: 1, FLORA: 1 } });
    matWater = waterMat(); matGrass = grassMat();
    w.control = createControl(stage, w);
    // 官方建物、院子
    let id = 0;
    for (const y of D.yards) w.yards[y.id] = makePlot(id++, y.at[0], y.level || 0, y.at[1], 1, y.id);
    for (const d of D.districts) if (d.build) { const p = makePlot(id++, d.plot[0], d.level || 0, d.plot[1], 0, d.id); p.core.load(D.builds[d.build], false); }
    for (const c of D.plots || []) { const y = w.yards[c.yard], code = c.build ? D.builds[c.build] : c.code; if (y && y.core.load(code, !c.build) < 0) console.warn('plot', c.yard); }
    for (const p of Object.values(w.yards)) p.core.nav(); for (const p of w.builds || []) p.core.nav();
    add(new Mesh(kit.roofs(), matSolid)); await groves(D.groves); woods(); await pause();
    lamps(); await pause();
    const wm = core.waterMesh(); if (wm) { const m = add(new Mesh(kit.geo(wm), matWater)); m.renderOrder = 4; }
    ringStones(); pavingStones(); await pause();
    for (let i = 0; i < 64; i++) chunks.push({ cx: i % 8, cz: i >> 3, step: 0, mesh: null });
    tufts();
    mist = D.districts.map((d, i) => ({ d, k: closed(d) ? 3.6 : 0, to: closed(d) ? 3.6 : 0, i }));
    // 附近的地先長好，再把石埕收邊、讓世界接上來
    stream(0, 27, 99); await pause();
    for (const p of [...Object.values(w.yards), ...(w.builds || [])]) { p.redraw(); await pause(); if (disposed) return; }
    U.uCourt.value.set(25, 37);
    w.shade = createShade(stage, scene, { coarse, ground: (o) => o.material === matGround, all: () => { const cut = U.uCut.value; U.uCut.value = -1; allTrees(); return () => { U.uCut.value = cut; lastTrees = ''; cullTrees(stage.cam.position, w.control.yaw); }; } }); w.shade.start(); w.shadeNow = () => { w.shade.start(); while (w.shade.busy) w.shade.step(8); SKY.uSky.value = w.shade.tex; SKY.uSkyK.value = 1; }; w.ready = true; w.update(0, stage.time, stage);
  }
  const closed = (d) => d.state !== 'open' || (d.lamp !== undefined && !w.lampLit[d.lamp]);
  w.closed = closed;
  w.district = (x, z) => DATA.districts.find((d) => Math.hypot(x - d.at[0], z - d.at[1]) < d.r) || null;

  // ---------- 一塊地 ----------
  function makePlot(id, ox, oy, oz, yard, name) {
    const p = { name, ox, oy, oz, yard, core: core.newPlot(id, ox, oy, oz, yard), group: null, chimes: [], lamps: [], lod: -1, dirty: true };
    p.redraw = (lod = p.lod < 0 ? 0 : p.lod) => {
      p.lod = lod; p.dirty = false; const r = p.core.mesh(lod); drop(p.group); const g = (p.group = new Object3D());
      if (r.mesh.count) g.add(new Mesh(kit.geo(r.mesh), matSolid));
      const leaves = r.tips.filter((t) => t[3] > 0.7), thin = r.tips.filter((t) => t[3] <= 0.7);
      if (leaves.length) g.add(leaf(leaves, coarse ? 9 : 14, 0.55, 0.46, 5857356)); if (thin.length) g.add(leaf(thin, coarse ? 4 : 6, 0.42, 0.34, 7636314));
      if (r.pools.length) g.add(pools(r.pools));
      p.lamps = []; p.chimes = []; for (let i = 0; i < p.core.count; i++) { const q = p.core.part(i); if (q.type === T.lamp) p.lamps.push([ox + q.x + 0.5, oy + q.y / 4 + 1.05, oz + q.z + 0.5]); if (q.type === T.lantern) p.lamps.push([ox + q.x + 0.5, oy + q.y / 4 + 1.58, oz + q.z + 0.5]); if (q.type === T.chime) p.chimes.push([ox + q.x + 0.5, oy + q.y / 4 + 1.5, oz + q.z + 0.5]); }
      add(g); return r.mesh.count;
    };
    if (!yard) (w.builds ??= []).push(p); return p;
  }
  function drop(g) { if (!g) return; scene.remove(g); own.splice(own.indexOf(g), 1); g.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.isInstancedMesh) { m.dispose(); m.material.uniforms.uTex?.value.dispose(); m.material.dispose(); } }); }
  const worldDef = (m) => { m.material.defines = { ...m.material.defines, WORLD: 1 }; return m; };
  const leaf = (pts, per, size, radius, color) => worldDef(kit.Ro(U, pts, { per, size, radius, seed: 5, color, squash: 0.7, dark: 1.05 }));
  function pools(list) {
    const pos = [], nor = [], tint = [], idx = []; for (const [x, y, z, s] of list) { const b = pos.length / 3, round = s < 0.9, n = round ? 10 : 4; for (let i = 0; i < n; i++) { const a = (i + (round ? 0 : 0.5)) / n * 6.2832, r = round ? s / 2 : 0.7071 * s; pos.push(x + Math.cos(a) * r, y, z - Math.sin(a) * r); nor.push(0, 127, 0, 0); tint.push(200, 200, 200, 255); if (i > 1) idx.push(b, b + i - 1, b + i); } }
    const m = new Mesh(kit.geo({ pos: new Float32Array(pos), nor: new Int8Array(nor), tint: new Uint8Array(tint), lit: new Uint8Array(tint.length).fill(255), idx: new Uint16Array(idx) }), matWater); m.renderOrder = 4; return m;
  }

  // ---------- 水、草 ----------
  function waterMat() {
    const m = kit.Gt(U, {}, 'attribute vec4 aTint; varying vec3 vW; varying float vD; void main(){ vD = aTint.r; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      `varying vec3 vW; varying float vD; uniform vec4 uLamps[8]; uniform vec3 uL0;
      void main(){ float dist = length(vW - cameraPosition), calm = 1.0 / (1.0 + dist * 0.05);
        vec2 a = texture2D(uNoise, vW.xz * 0.22 + uTime * vec2(0.011, 0.007)).rg, b = texture2D(uNoise, vW.xz * 0.71 - uTime * vec2(0.013, 0.017)).rg;
        vec3 N = normalize(vec3((a.x + b.x - 1.0) * 0.10 * calm, 1.0, (a.y + b.y - 1.0) * 0.10 * calm)), V = normalize(cameraPosition - vW), R = reflect(-V, N); R.y = abs(R.y) + 0.01;
        float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 4.0); vec3 deep = vec3(0.045, 0.048, 0.042) * uL0; vec3 c = mix(deep, skyBase(R) * 0.94, clamp(fr * 1.15 + 0.12, 0.0, 1.0));
        for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 L = normalize(l.xyz - vW); c += vec3(1.0, 0.6, 0.3) * l.w * pow(max(dot(R, L), 0.0), 90.0) * 0.9; }
        gl_FragColor = vec4(airOf(c, vW), smoothstep(0.02, 0.22, vD) * 0.96); ${kit.At} }`, { transparent: true, depthWrite: false });
    m.defines = { WORLD: 1 }; return m;
  }
  function grassMat() {
    const m = kit.Gt(U, { ...SKY, uEye: { value: new Vector3() }, uFar: { value: 30 } }, `attribute vec4 aAt; attribute vec3 aCol; varying vec3 vW, vC; varying float vK; uniform float uTime2, uFar; uniform vec3 uEye;
      void main(){ float a = fract(aAt.w * 57.3) * 6.2832, c = cos(a), s = sin(a); vec3 p = position; p.xz = mat2(c, s, -s, c) * p.xz; float d = distance(aAt.xz, uEye.xz); p *= aAt.w * smoothstep(uFar, uFar * 0.72, d);
      float sway = sin(uTime2 * 1.1 + aAt.x * 0.7 + aAt.z * 0.5) * 0.06 + sin(uTime2 * 2.3 + aAt.x * 2.1) * 0.02; p.x += sway * position.y * position.y * 4.0; vec3 w = aAt.xyz + p; vW = w; vC = aCol; vK = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      `varying vec3 vW, vC; varying float vK; uniform vec3 uL0; uniform vec4 uLamps[8]; uniform sampler2D uSky; uniform float uSkyK; void main(){ float n = texture2D(uNoise, vW.xz * 0.05).r; vec3 al = vC * (0.8 + 0.5 * n), c = al * uL0 * 0.62 * mix(1.0, smoothstep(-0.12, 0.92, texture2D(uSky, vec2(vW.x, -(vW.z + 4.0)) / 236.0 + 0.5).r), uSkyK * 0.8); vec3 rd = normalize(vW - cameraPosition); c += al * uSunCol * pow(max(dot(rd, uSunDir), 0.0), 3.0) * 0.30 * vK * 2.0;
      for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 v = l.xyz - vW; c += al * vec3(1.0, 0.62, 0.34) * l.w * 0.6 / (1.0 + 0.9 * dot(v, v)); } gl_FragColor = vec4(airOf(c, vW), 1.0); ${kit.At} }`, { side: DoubleSide });
    m.uniforms.uTime2 = U.uTime; m.defines = { WORLD: 1 }; return m;
  }
  function blades(kind) {                               // 0 草 1 稻 2 蘆葦
    const pos = [], col = [], idx = [], r = rng(31 + kind), n = [6, 6, 8][kind], hgt = [0.2, 0.42, 1.25][kind], base = [[0.085, 0.1, 0.055], [0.05, 0.07, 0.03], [0.07, 0.07, 0.045]][kind], tip = [[0.27, 0.29, 0.17], [0.27, 0.32, 0.14], [0.36, 0.33, 0.24]][kind];
    for (let i = 0; i < n; i++) { const a = r() * 6.28, d = [0.16, 0.05, 0.14][kind] * r(), h = hgt * (0.6 + 0.6 * r()), le = h * [0.55, 0.35, 0.22][kind], x = Math.cos(a), z = Math.sin(a), wd = [0.013, 0.009, 0.012][kind], bx = x * d, bz = z * d, b = pos.length / 3; for (const [t, k] of [[0, 1], [0.55, 0.8], [1, 0]]) for (const s of k ? [-1, 1] : [0]) { pos.push(bx + x * le * t * t - z * wd * k * s, h * t * (1 - 0.12 * t), bz + z * le * t * t + x * wd * k * s); for (let c = 0; c < 3; c++) col.push(base[c] + (tip[c] - base[c]) * t); } idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b + 2, b + 3, b + 4); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('aCol', new BufferAttribute(new Float32Array(col), 3)); g.setIndex(idx); return g;
  }
  function tufts() {
    const mk = (kind, cap, far) => { const g = blades(kind), at = new InstancedBufferAttribute(new Float32Array(cap * 4), 4); g.setAttribute('aAt', at); const mat = kind ? grassMat() : matGrass; mat.uniforms.uFar.value = far; const m = new InstancedMesh(g, mat, cap); m.frustumCulled = false; m.count = 0; add(m); return { m, at, cap, far, kind }; };
    grass = mk(0, coarse ? 3200 : 9000, coarse ? 17 : 27); rice = mk(1, coarse ? 3600 : 11000, coarse ? 26 : 44); reeds = mk(2, 500, 60);
  }
  const seeds = new Map();
  function growTufts(x, z) {
    const key = `${Math.round(x / 4)},${Math.round(z / 4)}`; if (key === lastGrass) return; lastGrass = key;
    for (const s of [grass, rice, reeds]) { let n = 0; const a = s.at.array, R = s.far + 4; const c0 = Math.floor((x - R + HALF) / 32), c1 = Math.floor((x + R + HALF) / 32), d0 = Math.floor((z - R + HALF) / 32), d1 = Math.floor((z + R + HALF) / 32);
      for (let cz = Math.max(0, d0); cz <= Math.min(7, d1); cz++) for (let cx = Math.max(0, c0); cx <= Math.min(7, c1); cx++) { const k = `${s.kind}:${cx}:${cz}`; if (!seeds.has(k)) seeds.set(k, core.scatter(cx, cz, s.kind)); const v = seeds.get(k); for (let i = 0; i < v.length && n < s.cap; i += 4) { const dx = v[i] - x, dz = v[i + 2] - z; if (dx * dx + dz * dz < R * R && !(s.kind === 0 && bare(v[i], v[i + 1], v[i + 2]))) { a[n * 4] = v[i]; a[n * 4 + 1] = v[i + 1]; a[n * 4 + 2] = v[i + 2]; a[n * 4 + 3] = v[i + 3]; n++; } } }
      s.m.count = n; s.m.visible = n > 0; s.at.needsUpdate = true; s.m.material.uniforms.uEye.value.set(x, 0, z); }
  }
  const bare = (x, y, z) => DATA.yards.some((q) => x > q.at[0] - 0.4 && x < q.at[0] + 24.4 && z > q.at[1] - 0.4 && z < q.at[1] + 24.4) || core.stand(x, z) > y + 0.1 || (Math.abs(x) < 23 && z > -5 && z < 34);
  w.regrow = () => { seeds.clear(); lastGrass = ''; };

  // ---------- 樹、竹、燈、石頭 ----------
  async function groves(list) {
    const kinds = [[0, 11, 2.1], [0, 23, 2.5], [0, 37, 1.9], [1, 3, 1], [1, 9, 1.12]].map(([k, s, z]) => ({ k, ...core.flora(k, s, z, coarse ? 1 : 0), at: [] })), r = rng(4242), o = new Object3D();
    for (const [kind, x, z, R, n, s] of list) for (let i = 0, t = 0; i < n && t < n * 14; t++) {
      const a = r() * 6.2832, d = R * Math.sqrt(r()), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (core.blocked(px, pz) || Math.abs(px) < 3.2 && pz > 30 || DATA.stamps.some((q) => q[0] === 'path' && near(px, pz, q) < 2.4)) continue;
      const v = kind === 'tree' ? kinds[Math.floor(r() * 3)] : kinds[3 + Math.floor(r() * 2)]; v.at.push([px, core.ground(px, pz) - 0.05, pz, r() * 6.2832, s * (0.85 + 0.3 * r())]); core.box(px, pz, kind === 'tree' ? 0.35 : 0.9, kind === 'tree' ? 0.35 : 0.9); i++;
    }
    for (const v of kinds) { if (!v.at.length) continue; await pause(); if (disposed) return; const m = new InstancedMesh(kit.geo(v.mesh), matInst, v.at.length), tips = []; v.m = m; forest.push(v); v.at.forEach(([x, y, z, ry, s], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const c = Math.cos(ry), q = Math.sin(ry); for (const t of v.tips) tips.push([x + (t[0] * c + t[2] * q) * s, y + t[1] * s, z + (-t[0] * q + t[2] * c) * s]); }); m.frustumCulled = false; add(m);
      add(v.k ? leaf(tips, coarse ? 3 : 5, 0.62, 0.55, 7241046) : leaf(tips, coarse ? 7 : 13, 1.15, 1.0, 5857356)); }

  }
  function woods() {                                    // 四周山坡上的林子：遠遠的一叢一叢，走不到，所以只用葉片
    const r = rng(77), low = [], high = []; for (let i = 0; i < 9000 && low.length + high.length < (coarse ? 420 : 760); i++) { const a = r() * 6.2832, d = 101 + 26 * Math.sqrt(r()), x = Math.cos(a) * d, z = Math.sin(a) * d - 6; if (Math.abs(x) > 126 || Math.abs(z) > 126) continue; const y = core.ground(x, z), gx = Math.sin(x * 0.083 + 1.7) * Math.sin(z * 0.071) + 0.5 * Math.sin(x * 0.19 + z * 0.13); if (y < 2.6 || gx < 0.05 || core.water(x, z) > -50) continue; (r() < 0.5 ? low : high).push([x, y + 0.1, z]); }
    add(leaf(low, 3, 3.3, 1.7, 4937789)); add(leaf(high, 3, 4.4, 2.1, 4344882));
  }
  const forest = []; let lastTrees = ''; const allTrees = () => { const o = new Object3D(); for (const v of forest) { v.at.forEach(([x, y, z, ry, s], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); v.m.setMatrixAt(i, o.matrix); }); v.m.count = v.at.length; v.m.visible = true; v.m.instanceMatrix.needsUpdate = true; } };
  function cullTrees(cam, yaw) {                        // 背後和太遠的樹幹不送給顯示卡
    const key = `${Math.round(cam.x / 6)},${Math.round(cam.z / 6)},${Math.round(yaw * 3)}`; if (key === lastTrees) return; lastTrees = key; const o = new Object3D(), fx = Math.sin(yaw), fz = -Math.cos(yaw);
    for (const v of forest) { let n = 0; for (const [x, y, z, ry, s] of v.at) { const dx = x - cam.x, dz = z - cam.z, d = Math.hypot(dx, dz); if (d > 105 || (d > 14 && (dx * fx + dz * fz) / d < -0.05)) continue; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); v.m.setMatrixAt(n++, o.matrix); } v.m.count = n; v.m.visible = n > 0; v.m.instanceMatrix.needsUpdate = true; }
  }
  const near = (x, z, [, a, b, c, d]) => { const dx = c - a, dz = d - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a - dx * t, z - b - dz * t); };
  function lamps() {
    const g = kit.geo(core.part(T.lamp).mesh), o = new Object3D(); lampMeshes = add(new InstancedMesh(g, matInst, DATA.lamps.length)); lampMeshes.frustumCulled = false;
    DATA.lamps.forEach(([x, z], i) => { const y = core.stand(x, z); o.position.set(x, y, z); o.rotation.set(0, (i * 0.7) % 1.57, 0); o.scale.setScalar(1.05); o.updateMatrix(); lampMeshes.setMatrixAt(i, o.matrix); core.box(x, z, 0.3, 0.3); const s = worldDef(kit.si(U, { color: 16760410, size: 1.5, k: 0, power: 2.6 })); s.position.set(x, y + LAMP_Y, z); s.visible = false; add(s); lampGlow.push({ s, k: 0, to: 0, at: [x, y + LAMP_Y, z] }); });
    // 路標燈以外的燈一直亮著
    DATA.lamps.forEach((_, i) => { const gate = DATA.districts.some((d) => d.lamp === i); if (!gate || w.lampLit[i]) lampGlow[i].k = lampGlow[i].to = 1; });
  }
  w.lightLamp = (i, now = false) => { w.lampLit[i] = true; const l = lampGlow[i]; if (l) { l.to = 1; if (now) l.k = 1; } for (const m of mist) if (m.d.lamp === i && m.d.state === 'open') { m.to = 0; if (now) m.k = 0; } };
  w.lampAt = (i) => lampGlow[i]?.at;
  w.openUp = (id) => { const d = DATA.districts.find((q) => q.id === id); if (!d) return; d.state = 'open'; for (const m of mist) if (m.d === d && !closed(d)) m.to = 0; };
  // 思念林的燈：浮在池上和池邊，四種暖色。最多六十盞，畫面不寫數字
  let votive = []; w.lightKinds = []; const HUE = [0xffb15a, 0xffcf8a, 0xff9a66, 0xffe2b8];
  w.setLights = (kinds) => { for (const s of votive) { scene.remove(s); own.splice(own.indexOf(s), 1); s.geometry?.dispose(); s.material?.dispose(); } votive = []; w.lightKinds = kinds.slice(-60); const g = DATA.districts.find((q) => q.id === 'grove'); if (!g || !core) return; w.lightKinds.forEach((k, i) => { const r = rng(300 + i), a = i * 2.39996, d = 0.5 + 0.42 * Math.sqrt(i) + 0.15 * r(), x = g.at[0] - 0.5 + Math.cos(a) * d, z = g.at[1] + 0.5 + Math.sin(a) * d, y = Math.max(core.ground(x, z), g.level || 0) + 0.3; const s = worldDef(kit.si(U, { color: HUE[k & 3], size: 0.62, k: 0.55, power: 2.4 })); s.position.set(x, y, z); add(s); votive.push(s); }); };
  function ringStones() {
    const d = DATA.districts.find((q) => q.ring); if (!d) return; const [cx, cz, R, n] = d.ring, g = kit.geo(core.part(T.ringstone).mesh), m = add(new InstancedMesh(g, matInst, n)), o = new Object3D(); m.frustumCulled = false; const list = [];
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832 - Math.PI / 2, x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R, y = core.ground(x, z); o.position.set(x, y, z); o.rotation.set(0, -a, 0); o.scale.setScalar(0.62 + 0.38 * (1 - i / n)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); core.box(x, z, 0.35, 0.35); const s = worldDef(kit.si(U, { color: 16763274, size: 1.15, k: 0, power: 2.2 })); s.position.set(x, y + 2.35 * o.scale.y, z); add(s); list.push({ s, on: false, hit: 0, at: [x, y + 1.3 * o.scale.y, z] }); }
    w.ring = { list, center: [cx, cz], beat: -1, d };
  }
  // 鋪路石：一百個位置，從橋頭往南。別人放的（清單裡的數字）加上你自己放的
  w.stoneSpots = Array.from({ length: 100 }, (_, i) => { const row = Math.floor(i / 3), r = rng(900 + i); r(); const t = row / 33, z = 59.5 + t * 25, bend = Math.sin(t * 3.0) * 1.1; return [bend + (i % 3 - 1) * 0.78 + (r() - 0.5) * 0.16, z + (i % 3) * 0.12 + (r() - 0.5) * 0.2, r() * 6.28, 0.5 + r() * 0.16]; });
  function pavingStones() { const g = kit.geo(core.part(T.slab).mesh); stones = add(new InstancedMesh(g, matInst, 100)); stones.frustumCulled = false; stones.count = 0; w.setStones(DATA.stones | 0, []); }
  w.setStones = (count, mine, drop = 0) => { if (!stones) return; const o = new Object3D(), N = Math.min(100, count + mine.length); for (let i = 0; i < N; i++) { const [x, z, a, s] = w.stoneSpots[i]; o.position.set(x, core.ground(x, z) - 0.13 + (i === N - 1 ? drop : 0), z); o.rotation.set(0, a, 0); o.scale.set(s * 1.25, 0.8, s * 1.25); o.updateMatrix(); stones.setMatrixAt(i, o.matrix); } stones.count = N; stones.instanceMatrix.needsUpdate = true; w.stoneCount = N; };

  // ---------- 地形跟著人走 ----------
  function stream(x, z, budget = 2) {
    for (const c of chunks) { c.d = Math.hypot(c.cx * 32 + 16 - HALF - x, c.cz * 32 + 16 - HALF - z); const near = coarse ? 34 : 44; c.want = c.d < near ? 1 : c.d < near * 2 ? 2 : 4; }
    for (const c of [...chunks].sort((a, b) => a.d - b.d)) { if (!budget) break; if (c.step === c.want || (c.mesh && Math.abs(c.d - (c.want === 1 ? 44 : 88)) < 3)) continue; const r = core.chunk(c.cx, c.cz, c.want); c.step = c.want; if (!r) continue; if (c.mesh) { c.mesh.geometry.dispose(); c.mesh.geometry = kit.geo(r); } else c.mesh = add(new Mesh(kit.geo(r), matGround)); budget--; }
  }

  // ---------- 每一格畫面 ----------
  const layout0 = pre.layout, update0 = pre.update;
  w.layout = (s) => layout0(s);
  w.update = (dt, t, s) => {
    update0(dt, t); if (!w.ready) return;
    if (w.control && w.control.on) w.control.step(dt, t);
    const cam = s.cam.position, up = (w.above = (w.above || 0) + ((w.control.mode === 'build' ? 1 : 0) - (w.above || 0)) * Math.min(1, dt * 1.6)); U.uCut.value = up * 17; w.night += (w.nightTo - w.night) * Math.min(1, dt * 0.55); const n = w.night;
    if (n > 0.002) { kit.dg(U, 'dawn', 'night', n * 0.93); U.uL0.value.multiply(new Vector3(1 - 0.84 * n, 1 - 0.80 * n, 1 - 0.70 * n)); } U.uNight.value = n * n;
    U.uFogD.value = 0.0098 * (1 - 0.3 * n) * (1 - 0.8 * up); U.uFogH.value = 0.30; U.uFogC.value = 0.0034 * (1 - 0.6 * up); U.uFogY.value = Math.max(0, core.ground(cam.x, cam.z) - 1);
    if (w.shade && !stage.noRender && w.shade.busy && ++shadeWait > (coarse ? 90 : 20)) { if (w.shade.step() && w.shade.ready) SKY.uSky.value = w.shade.tex; } if (SKY.uSky.value && SKY.uSkyK.value < 1) SKY.uSkyK.value = Math.min(1, SKY.uSkyK.value + dt * 0.7);
    for (const m of mist) { m.k += (m.to - m.k) * Math.min(1, dt * 0.42); if (m.k < 0.01) m.k = m.to ? m.k : 0; }
    const ms = [...mist].filter((m) => m.k > 0).sort((a, b) => Math.hypot(a.d.at[0] - cam.x, a.d.at[1] - cam.z) - Math.hypot(b.d.at[0] - cam.x, b.d.at[1] - cam.z)); for (let i = 0; i < 4; i++) { const m = ms[i]; U.uMist.value[i].set(m ? m.d.at[0] : 0, m ? m.d.at[1] : 0, m ? m.d.r * 1.12 : 1, m ? m.k : 0); }
    for (const l of lampGlow) { l.k += (l.to - l.k) * Math.min(1, dt * 0.9); l.s.visible = l.k > 0.01 && Math.hypot(l.at[0] - cam.x, l.at[2] - cam.z) < 75; l.s.material.uniforms.uK.value = l.k * (0.34 + 0.5 * n) * (0.94 + 0.06 * Math.sin(t * 2.3 + l.at[0])); }
    litLamps = lampGlow.filter((l) => l.k > 0.02).map((l) => [...l.at, 0.75 * l.k * (1 + n)]); for (const p of [...Object.values(w.yards), ...(w.builds || [])]) if (Math.hypot(p.ox + 12 - cam.x, p.oz + 12 - cam.z) < 45) for (const l of p.lamps) litLamps.push([...l, 0.5 * (1 + 1.2 * n)]);
    for (const h of hot) litLamps.push(h);
    litLamps.sort((a, b) => Math.hypot(a[0] - cam.x, a[2] - cam.z) - Math.hypot(b[0] - cam.x, b[2] - cam.z)); for (let i = 0; i < 8; i++) { const l = litLamps[i]; U.uLamps.value[i].set(l ? l[0] : 0, l ? l[1] : 0, l ? l[2] : 0, l ? l[3] : 0); }
    if (w.ring) for (const q of w.ring.list) { q.s.visible = Math.hypot(w.ring.center[0] - cam.x, w.ring.center[1] - cam.z) < 60; q.hit = Math.max(0, q.hit - dt * 0.7); q.k = (q.k || 0) + ((q.on ? 0.42 : 0.05) - (q.k || 0)) * Math.min(1, dt * 3); q.s.material.uniforms.uK.value = q.k + q.hit * 0.9; }
    stream(cam.x, cam.z, 1); growTufts(cam.x, cam.z); { const e = s.cam.matrixWorld.elements; cullTrees(cam, Math.atan2(-e[8], e[10])); }
    for (const p of [...Object.values(w.yards), ...(w.builds || [])]) { const far = Math.hypot(p.ox + 12 - cam.x, p.oz + 12 - cam.z), want = far < 48 ? 0 : 1; if (p.group) p.group.visible = far < 130; if (want !== p.lod && Math.abs(far - 48) > 5) { p.redraw(want); break; } }
  };
  w.glowAt = (list) => { hot = list; };
  let dot = null; w.mark = (x, z) => { if (!dot) { dot = worldDef(kit.si(U, { color: 16769216, size: 0.9, k: 0, power: 2 })); add(dot); } dot.position.set(x, core.stand(x, z) + 0.12, z); stage.tween(1.3, (e, l) => { dot.material.uniforms.uK.value = 0.55 * Math.sin(Math.PI * Math.min(1, l)); }); };

  // 零件縮圖：畫一次就留著
  w.thumbs = () => {
    if (w._thumbs) return w._thumbs; const S = 96, rt = new WebGLRenderTarget(S, S, { samples: 4 }), cam = new OrthographicCamera(-1, 1, 1, -1, 0.1, 60), r = stage.r, px = new Uint8Array(S * S * 4), out = [], keep = [U.uFogD.value, U.uFogC.value, U.uNight.value], ms = U.uMist.value.map((m) => m.w), old = r.getRenderTarget(), alpha = r.getClearAlpha(); U.uFogD.value = U.uFogC.value = 0; U.uMist.value.forEach((m) => (m.w = 0)); r.setClearColor(0, 0);
    for (let t = 0; t < 21; t++) { const p = core.part(t), g = new Object3D(), sc = new Object3D(); g.add(new Mesh(kit.geo(p.mesh), matSolid)); if (p.tips.length) g.add(leaf(p.tips, 7, 0.5, 0.42, t === T.bamboo ? 7636314 : 5857356)); sc.add(g); const b = g.children[0].geometry.boundingBox, c = b.getCenter(new Vector3()), z = b.getSize(new Vector3()).length() / 2 * (p.tips.length ? 1.12 : 0.98) + 0.05; cam.left = cam.bottom = -z; cam.right = cam.top = z; cam.updateProjectionMatrix(); cam.position.set(c.x + 18, c.y + 13, c.z + 24); cam.lookAt(c); cam.updateMatrixWorld(); r.setRenderTarget(rt); r.clear(); r.render(sc, cam); r.readRenderTargetPixels(rt, 0, 0, S, S, px); const cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'), im = x.createImageData(S, S); for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) { const a = (y * S + i) * 4, d = ((S - 1 - y) * S + i) * 4, k = px[a + 3]; for (let q = 0; q < 3; q++) im.data[d + q] = 255 * Math.min(1, Math.pow(px[a + q] / 255, 1 / 2.2) * 1.55); im.data[d + 3] = k; } x.putImageData(im, 0, 0); out.push(cv); g.traverse((m) => { m.geometry && m.geometry.dispose(); }); }
    r.setRenderTarget(old); r.setClearColor(657936, alpha); [U.uFogD.value, U.uFogC.value, U.uNight.value] = keep; U.uMist.value.forEach((m, i) => (m.w = ms[i])); rt.dispose(); return (w._thumbs = out);
  };
  // 放下去之前的影子
  const ghostMat = kit.Gt(U, { uCol: { value: new Vector3(1, 0.86, 0.6) } }, 'varying vec3 vN; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }', `varying vec3 vN, vW; uniform vec3 uCol; void main(){ float f = 0.35 + 0.65 * pow(1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 1.5); gl_FragColor = vec4(uCol * f, 0.42); ${kit.At} }`, { transparent: true, depthWrite: false });
  let ghost = null, ghostKey = '';
  w.ghost = (t, rot, at) => { if (ghost) ghost.visible = false; if (t === null || !at) return; const key = t + ':' + rot; if (key !== ghostKey) { if (ghost) { scene.remove(ghost); own.splice(own.indexOf(ghost), 1); ghost.geometry.dispose(); } ghost = add(new Mesh(kit.geo(core.part(t, rot).mesh), ghostMat)); ghost.renderOrder = 6; ghostKey = key; } ghost.position.set(...at); ghost.visible = true; };
  w.dispose = () => { disposed = true; if (w.control) w.control.off(); if (w.shade) w.shade.dispose(); for (const m of own) scene.remove(m); own.forEach((o) => o.traverse((m) => { m.geometry && m.geometry.dispose(); m.isInstancedMesh && m.dispose(); })); for (const m of [matGround, matSolid, matInst, matWater, matGrass, ghostMat]) m && m.dispose(); pre.dispose(); };
 
  return w;
}
