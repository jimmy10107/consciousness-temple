// 天光陰影：在每個人自己的顯示卡上算，不用下載。
// 從天空的幾十個方向各看世界一次，地上每一格數「看得到幾個方向的天」。樹下、簷下、牆角就會自己暗下來。
import { AdditiveBlending, Color, DepthTexture, HalfFloatType, LinearFilter, Matrix4, Mesh, NearestFilter, NoBlending, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, UnsignedIntType, Vector3, WebGLRenderTarget } from 'three';
export const SPAN = 236, MID = [0, -4];
export function createShade(stage, scene, { coarse, all, ground }) {
  const r = stage.r, S = coarse ? 768 : 1536, N = coarse ? 28 : 72, cam = new OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, 1, 420), full = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const depth = () => { const d = new DepthTexture(S, S, UnsignedIntType); d.minFilter = d.magFilter = NearestFilter; return new WebGLRenderTarget(S, S, { depthTexture: d, minFilter: NearestFilter, magFilter: NearestFilter, stencilBuffer: false }); };
  const mk = () => new WebGLRenderTarget(S, S, { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  let rtD = null, rtH = null, acc = null, out = null, i = -1, dirty = 0; const top = new Matrix4(), topInv = new Matrix4(), vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  // 一格地：從正上方那張圖知道多高，再到這個方向的圖裡比遠近
  const add = new ShaderMaterial({ uniforms: { uH: { value: null }, uD: { value: null }, uInv: { value: topInv }, uM: { value: new Matrix4() }, uBias: { value: 0 }, uW: { value: 1 / N } }, vertexShader: vs, depthTest: false, depthWrite: false, blending: AdditiveBlending, transparent: true,
    fragmentShader: 'varying vec2 vUv; uniform sampler2D uH, uD; uniform mat4 uInv, uM; uniform float uBias, uW; void main(){ vec4 p = uInv * vec4(vec3(vUv, texture2D(uH, vUv).r) * 2.0 - 1.0, 1.0); p.y += 0.04; vec4 q = uM * vec4(p.xyz, 1.0); vec3 s = q.xyz * 0.5 + 0.5; float v = 1.0; if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0) v = step(s.z - uBias, texture2D(uD, s.xy).r); gl_FragColor = vec4(vec3(v * uW), 1.0); }' });
  // 收尾：四周各取一點抹平，輸出成 0..1
  const soft = new ShaderMaterial({ uniforms: { uA: { value: null }, uT: { value: 1 / S } }, vertexShader: vs, depthTest: false, depthWrite: false, blending: NoBlending, fragmentShader: 'varying vec2 vUv; uniform sampler2D uA; uniform float uT; void main(){ float s = 0.0, w = 0.0; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { float k = exp(-float(x * x + y * y) * 0.35); s += texture2D(uA, vUv + vec2(x, y) * uT).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.0); }' });
  const quad = new Mesh(new PlaneGeometry(2, 2), add), qs = new Scene(); quad.frustumCulled = false; qs.add(quad);
  const aim = (d) => { cam.position.set(MID[0] + d.x * 200, d.y * 200, MID[1] + d.z * 200); cam.up.set(0, d.y > 0.999 ? 0 : 1, d.y > 0.999 ? -1 : 0); cam.lookAt(MID[0], 0, MID[1]); cam.updateMatrixWorld(); return new Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); };
  const pass = (to, mat, clear) => { quad.material = mat; r.setRenderTarget(to); const a = r.autoClear; r.autoClear = false; if (clear) r.clear(); r.render(qs, full); r.autoClear = a; };
  const draw = (to, only) => { const hid = []; scene.traverseVisible((o) => { if ((o.isMesh || o.isPoints || o.isSprite) && (only ? !only(o) : o.material.transparent)) hid.push(o); }); hid.forEach((o) => { o.visible = false; }); r.setRenderTarget(to); r.clear(); r.render(scene, cam); hid.forEach((o) => { o.visible = true; }); };
  const s = { tex: null, ready: false, passes: N, size: S, start() { dirty = 1; }, get busy() { return dirty || i >= 0; }, get out() { return out; },
    step(n = coarse ? 1 : 3) {
      if (i < 0) { if (!dirty) return false; dirty = 0; rtD ??= depth(); rtH ??= depth(); acc ??= mk(); out ??= mk(); i = 0; }
      const old = r.getRenderTarget(), color = r.getClearColor(new Color()), alpha = r.getClearAlpha(); r.setClearColor(0, 0);
      const restore = all();
      if (i === 0) { top.copy(aim(new Vector3(0, 1, 0))); topInv.copy(top).invert(); draw(rtH, ground); r.setRenderTarget(acc); r.clear(); }
      for (let k = 0; k < n && i < N; k++, i++) { const u = (i + 0.5) / N, a = i * 2.399963, c = Math.sqrt(1 - u * 0.94), q = Math.sqrt(1 - c * c); const d = new Vector3(Math.cos(a) * q, c, Math.sin(a) * q), m = aim(d); draw(rtD); add.uniforms.uH.value = rtH.depthTexture; add.uniforms.uD.value = rtD.depthTexture; add.uniforms.uM.value = m; add.uniforms.uBias.value = (0.10 + 0.32 * q / c) / 419; pass(acc, add, false); }
      if (i >= N) { soft.uniforms.uA.value = acc.texture; pass(out, soft, true); s.tex = out.texture; s.ready = true; i = -1; for (const t of [rtD, rtH]) { t.depthTexture.dispose(); t.dispose(); } acc.dispose(); rtD = rtH = acc = null; }
      restore(); r.setRenderTarget(old); r.setClearColor(color, alpha); return true;
    },
    dispose() { for (const t of [rtD, rtH, acc, out]) if (t) { t.depthTexture?.dispose(); t.dispose(); } add.dispose(); soft.dispose(); quad.geometry.dispose(); } };
  return s;
}
