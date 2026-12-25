// 走路、看、點、按住。鏡頭就是人的眼睛；蓋東西的時候升到上面看。
import { Vector3 } from 'three';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), EYE = 1.62, wrap = (a) => a - Math.round(a / 6.283185) * 6.283185;
export function createControl(stage, world) {
  const c = { on: false, mode: 'walk', x: 0, z: 27, y: 0, yaw: 0, pitch: 0.02, path: [], v: 0, onStep: null, onTap: null, onArrive: null, onHover: null, moved: 0, dist: 0 }, core = world.core, el = stage.canvas, keys = new Set(), ptr = new Map(), ray = new Vector3();
  const orbit = { x: 0, y: 0, z: 0, yaw: 0.5, pitch: 0.75, d: 22, tyaw: 0.5, tpitch: 0.75, td: 22, k: 0 };
  let press = 0, holding = false, lastDrag = -9, phase = 0, stepN = 0, pinch = 0, fov = 50, still = null, blend = 1, from = null; c.orbit = orbit;
  const eyeY = () => c.y + EYE;
  c.dir = (px, py) => { const r = el.getBoundingClientRect(); ray.set(((px - r.left) / r.width) * 2 - 1, 1 - ((py - r.top) / r.height) * 2, 0.5).unproject(stage.cam).sub(stage.cam.position).normalize(); return ray; };
  c.aim = (px, py) => {                                 // 手指點到地上的哪裡
    const d = c.dir(px, py), o = stage.cam.position; let t = 0.6; for (; t < 90; t += 0.25 + t * 0.012) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (Math.abs(x) > 125 || Math.abs(z) > 125) return null; if (y < core.stand(x, z)) { let a = t - 0.6, b = t; for (let i = 0; i < 7; i++) { const m = (a + b) / 2; if (o.y + d.y * m < core.stand(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; } return [o.x + d.x * a, o.z + d.z * a, a]; } } return null; };
  c.goTo = (x, z, then) => { const p = core.path(c.x, c.z, x, z); c.path = p; c.onArrive = then || null; if (!p.length && then && Math.hypot(x - c.x, z - c.z) < 2.5) { c.onArrive = null; then(); } if (stage.reduced && p.length) { const [a, b] = p[p.length - 1]; c.path = []; el.classList.add('cut'); setTimeout(() => { c.put(a, b, Math.atan2(x - c.x, -(z - c.z))); el.classList.remove('cut'); const f = c.onArrive; c.onArrive = null; f && f(); }, 700); } return p.length > 0; };
  c.put = (x, z, yaw = c.yaw) => { c.x = x; c.z = z; c.y = core.stand(x, z); c.yaw = yaw; c.pitch = 0.02; c.path = []; c.v = 0; blend = 1; };
  c.stop = () => { c.path = []; c.onArrive = null; holding = false; keys.clear(); };
  c.sit = (pose) => { from = { p: stage.cam.position.clone(), yaw: c.yaw, pitch: c.pitch }; still = pose; blend = 0; c.stop(); c.mode = pose ? 'still' : 'walk'; if (!pose) c.pitch = 0.02; };
  c.build = (at) => { if (at) { Object.assign(orbit, { x: at[0], y: at[1], z: at[2], tyaw: at[3] ?? 0.5, yaw: at[3] ?? 0.5, d: 13, td: stage.wide > 0.6 ? 24 : 31, tpitch: 0.82, pitch: 0.35 }); c.mode = 'build'; } else c.mode = 'walk'; c.stop(); from = { p: stage.cam.position.clone() }; blend = 0; };
  const down = (e) => {
    if (!c.on) return; ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), drag: false }); try { el.setPointerCapture(e.pointerId); } catch {}
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); a.drag = b.drag = true; clearTimeout(press); holding = false; return; }
    clearTimeout(press); if (c.mode === 'walk') press = setTimeout(() => { const p = ptr.get(e.pointerId); if (p && !p.drag && c.on) { holding = true; c.path = []; c.onArrive = null; } }, 340);
  };
  const move = (e) => {
    if (!c.on) return; const p = ptr.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse' && c.onHover) c.onHover(e.clientX, e.clientY); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (!p.drag && Math.hypot(p.x - p.sx, p.y - p.sy) > 9) { p.drag = true; if (!holding) clearTimeout(press); }
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], q = Math.hypot(a.x - b.x, a.y - b.y); if (c.mode === 'build' && pinch > 0) orbit.td = clamp(orbit.td * pinch / Math.max(q, 1), 6, 44); pinch = q; return; }
    if (!p.drag) return; lastDrag = stage.time;
    if (c.mode === 'build') { orbit.tyaw -= dx * 0.007; orbit.tpitch = clamp(orbit.tpitch + dy * 0.005, 0.14, 1.45); } else { const k = 0.0045 * (stage.h < stage.w ? 1 : 1.15); c.yaw -= dx * k; c.pitch = clamp(c.pitch + dy * k * 0.8, -0.85, 0.75); }
  };
  const up = (e) => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); clearTimeout(press); pinch = 0; if (holding) { holding = false; return; } if (c.on && e.type === 'pointerup' && !p.drag && performance.now() - p.t < 600 && c.onTap) c.onTap(p.x, p.y); };
  const wheel = (e) => { if (!c.on || c.mode !== 'build') return; e.preventDefault(); orbit.td = clamp(orbit.td * Math.exp(e.deltaY * 0.001), 6, 44); };
  const MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], KeyD: [1, 0], Space: [0, 1] };
  const key = (e) => { if (!c.on || document.querySelector('dialog[open]')) return; const a = document.activeElement, typing = a && /^(INPUT|TEXTAREA)$/.test(a.tagName), btn = a && /^(BUTTON|A)$/.test(a.tagName); if (typing || (e.code === 'Space' && btn) || e.ctrlKey || e.metaKey || e.altKey) return; if (MOVE[e.code] || e.code === 'ArrowLeft' || e.code === 'ArrowRight') { keys.add(e.code); e.preventDefault(); if (MOVE[e.code]) { c.path = []; c.onArrive = null; } } if (e.code.startsWith('Shift')) keys.add('Shift'); };
  const kup = (e) => { keys.delete(e.code); if (e.code.startsWith('Shift')) keys.delete('Shift'); }, blur = () => { keys.clear(); ptr.clear(); holding = false; };
  const L = [[el, 'pointerdown', down], [el, 'pointermove', move], [el, 'pointerup', up], [el, 'pointercancel', up], [el, 'wheel', wheel, { passive: false }], [window, 'keydown', key], [window, 'keyup', kup], [window, 'blur', blur]];
  c.start = () => { if (c.on) return; c.on = true; stage.control = c; stage.keys = null; stage.orbit = null; L.forEach(([t, n, f, o]) => t.addEventListener(n, f, o)); };
  c.off = () => { if (!c.on) return; c.on = false; if (stage.control === c) stage.control = null; clearTimeout(press); blur(); L.forEach(([t, n, f]) => t.removeEventListener(n, f)); };
  c.step = (dt) => {
    const cam = stage.cam, port = 1 - stage.wide; blend = Math.min(1, blend + dt / 1.6); const e = blend * blend * (3 - 2 * blend);
    if (c.mode === 'walk') {
      let fx = 0, fz = 0; for (const k of keys) if (MOVE[k]) { fx += MOVE[k][0]; fz += MOVE[k][1]; } if (keys.has('ArrowLeft')) c.yaw -= dt * 1.5; if (keys.has('ArrowRight')) c.yaw += dt * 1.5; if (holding) fz += 1;
      let sp = 0; if (fx || fz) { sp = keys.has('Shift') ? 5.4 : 3.1; c.v += (sp - c.v) * Math.min(1, dt * 5); const l = Math.hypot(fx, fz), s = Math.sin(c.yaw), q = Math.cos(c.yaw), mx = (q * fx + s * fz) / l, mz = (s * fx - q * fz) / l; const [nx, nz] = core.slide(c.x, c.z, mx * c.v * dt, mz * c.v * dt); c.moved = Math.hypot(nx - c.x, nz - c.z); c.x = nx; c.z = nz; }
      else if (c.path.length) { let left = 0, px = c.x, pz = c.z; for (const [a, b] of c.path) { left += Math.hypot(a - px, b - pz); px = a; pz = b; } sp = clamp(left * 0.9 + 0.7, 0.8, left > 26 ? 5.6 : 3.4); c.v += (sp - c.v) * Math.min(1, dt * 3); let go = c.v * dt; c.moved = go; while (go > 0 && c.path.length) { const [a, b] = c.path[0], d = Math.hypot(a - c.x, b - c.z); if (d <= go + 0.02) { c.x = a; c.z = b; go -= d; c.path.shift(); } else { c.x += (a - c.x) / d * go; c.z += (b - c.z) / d * go; go = 0; } }
        if (stage.time - lastDrag > 1.1 && c.path.length) { const far = c.path[Math.min(1, c.path.length - 1)], [a, b] = Math.hypot(c.path[0][0] - c.x, c.path[0][1] - c.z) < 1.5 ? far : c.path[0]; const w = Math.atan2(a - c.x, -(b - c.z)); c.yaw += wrap(w - c.yaw) * Math.min(1, dt * 1.7); c.pitch += (0.0 - c.pitch) * Math.min(1, dt * 0.8); }
        if (!c.path.length && c.onArrive) { const f = c.onArrive; c.onArrive = null; f(); } }
      else { c.v += (0 - c.v) * Math.min(1, dt * 6); c.moved = 0; }
      const ty = core.stand(c.x, c.z); c.y += (ty - c.y) * Math.min(1, dt * 9); c.dist += c.moved; phase += c.moved * 2.6; const n = Math.floor(c.dist / 0.72); if (n !== stepN && c.moved > 0) { stepN = n; if (n % 2 === 0 && c.onStep) c.onStep(); }
      const calm = stage.reduced ? 0 : 1, bob = calm * Math.min(1, c.v / 2.6) * 0.022, br = calm * Math.sin(stage.time * 0.52) * 0.009, cp = Math.cos(c.pitch);
      let px = c.x, py = eyeY() + Math.sin(phase * 2) * bob + br, pz = c.z; if (e < 1 && from) { px = from.p.x + (px - from.p.x) * e; py = from.p.y + (py - from.p.y) * e; pz = from.p.z + (pz - from.p.z) * e; }
      cam.position.set(px, py, pz); cam.lookAt(px + Math.sin(c.yaw) * cp, py + Math.sin(c.pitch), pz - Math.cos(c.yaw) * cp); fov += ((48 + 16 * port) - fov) * Math.min(1, dt * 3);
    } else if (c.mode === 'still' && still) {
      const [x, y, z, a, b] = still, yw = from.yaw + wrap(a - from.yaw) * e , pt = from.pitch + (b - from.pitch) * e, p = from.p; if (blend < 1) { c.yaw = a; c.pitch = b; } const Y = blend >= 1 ? c.yaw : yw, P = blend >= 1 ? c.pitch : pt; const br = stage.reduced ? 0 : Math.sin(stage.time * 0.52) * 0.006;
      cam.position.set(p.x + (x - p.x) * e, p.y + (y - p.y) * e + br, p.z + (z - p.z) * e); cam.lookAt(cam.position.x + Math.sin(Y) * Math.cos(P), cam.position.y + Math.sin(P), cam.position.z - Math.cos(Y) * Math.cos(P)); fov += ((46 + 16 * port) - fov) * Math.min(1, dt * 2);
    } else {
      let mx = 0, mz = 0; for (const k of keys) if (MOVE[k] && k !== 'Space') { mx += MOVE[k][0]; mz += MOVE[k][1]; } if (keys.has('ArrowLeft')) orbit.tyaw += dt * 1.4; if (keys.has('ArrowRight')) orbit.tyaw -= dt * 1.4; const s = Math.sin(orbit.yaw), q = Math.cos(orbit.yaw); orbit.x += (q * mx - s * mz) * dt * 7; orbit.z += (-s * mx - q * mz) * dt * 7; const k = Math.min(1, dt * 7); orbit.yaw += (orbit.tyaw - orbit.yaw) * k; orbit.pitch += (orbit.tpitch - orbit.pitch) * k; orbit.d += (orbit.td - orbit.d) * Math.min(1, dt * 5);
      const cp = Math.cos(orbit.pitch), tx = orbit.x + s * cp * orbit.d, ty = orbit.y + Math.sin(orbit.pitch) * orbit.d, tz = orbit.z + q * cp * orbit.d, p = from ? from.p : { x: tx, y: ty, z: tz }; cam.position.set(p.x + (tx - p.x) * e, Math.max(p.y + (ty - p.y) * e, core.ground(tx, tz) + 0.6), p.z + (tz - p.z) * e); cam.lookAt(orbit.x, orbit.y - orbit.d * (0.06 + 0.10 * port), orbit.z); fov += ((42 + 10 * port) - fov) * Math.min(1, dt * 3);
    }
    if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld();
  };
  return c;
}
