// 由線上版還原後修改。修改內容見 ../CHANGES.md
import COPY from "./copy.json";
const os_debugShaders = () => new URLSearchParams(location.search).has("shaders");
import { soundReady, reverbInto, noiseInto, tones, partialInto, hissInto, polished } from "./core/sound.js";
import { loadPack, prefetch, buildForm } from "./core/packs.js";
import { createWorld } from "./world/scene.js";
import { worldScene } from "./world/flow.js";
import {
  ACESFilmicToneMapping as w0,
  AddEquation as ui,
  AdditiveBlending as ii,
  AmbientLight as hh,
  AttachedBindMode as nd,
  BackSide as hr,
  Box2 as r0,
  BoxGeometry as ti,
  BufferAttribute as He,
  BufferGeometry as Re,
  CanvasTexture as ki,
  CircleGeometry as Kr,
  ClampToEdgeWrapping as fi,
  Color as ge,
  ColorManagement as tt,
  ConeGeometry as Ys,
  CubeRefractionMapping as sr,
  CubicBezierCurve as lo,
  CustomBlending as b0,
  CylinderGeometry as lr,
  DataTexture as bn,
  DepthTexture as jr,
  DoubleSide as ur,
  Float32BufferAttribute as xe,
  FrontSide as Zs,
  GLSL3 as id,
  Group as Bn,
  ImageLoader as is,
  InstancedBufferAttribute as gi,
  InstancedMesh as Xs,
  Int8BufferAttribute as od,
  LineBasicMaterial as nn,
  LineSegments as Sn,
  LinearFilter as Nt,
  LinearMipmapLinearFilter as Ln,
  Matrix4 as Te,
  MaxEquation as z1,
  Mesh as Le,
  MeshBasicMaterial as wn,
  MeshDepthMaterial as no,
  MeshDistanceMaterial as io,
  MirroredRepeatWrapping as qa,
  NearestFilter as jt,
  Object3D as nt,
  OneFactor as Mh,
  OneMinusSrcAlphaFactor as Os,
  OrthographicCamera as mi,
  PMREMGenerator as to,
  PerspectiveCamera as Lt,
  Plane as hi,
  PlaneGeometry as Hn,
  Points as or,
  QuaternionLinearInterpolant as sh,
  RGBA_ASTC_10x6_Format as rc,
  RGBA_ASTC_10x8_Format as sc,
  RGBIntegerFormat as $1,
  RGB_BPTC_UNSIGNED_Format as hc,
  RepeatWrapping as Hr,
  ReplaceStencilOp as dv,
  Scene as Un,
  ShaderMaterial as zt,
  ShapePath as y0,
  SphereGeometry as Hi,
  Spherical as t0,
  SpotLightHelper as a0,
  TrianglesDrawMode as nv,
  UVMapping as bh,
  Uint8BufferAttribute as ld,
  UnsignedIntType as ei,
  UnsignedShortType as zs,
  Vector2 as le,
  Vector3 as T,
  Vector4 as je,
  WebGLRenderTarget as tn,
  WebGLRenderer as ro,
  ZeroCurvatureEnding as zr,
  ZeroStencilOp as uv,
  Vector2 as _V2, Vector3 as _V3, Vector4 as _V4
} from "three";
const Vi = { Vector2: _V2, Vector3: _V3, Vector4: _V4 };
const hg = () => {}, Xo = () => {};
  var f1 = Object.defineProperty;
  var Dt = (r, e) => () => (r && (e = r((r = 0))), e);
  var hs = (r, e) => {
    for (var t in e) f1(r, t, { get: e[t], enumerable: !0 });
  };
  function vt(r) {
    return [(r >> 16) & 255, (r >> 8) & 255, r & 255].map((t) => {
      let n = t / 255;
      return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    });
  }
  function kt(r) {
    let e = r >>> 0;
    return () => {
      e = (e + 1831565813) >>> 0;
      let t = e;
      return (
        (t = Math.imul(t ^ (t >>> 15), t | 1)),
        (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function bp({
    x: r = 0,
    y: e = 0,
    z: t = 0,
    ry: n = 0,
    rx: i = 0,
    rz: s = 0,
    s: a = 1,
    sx: o,
    sy: c,
    sz: l,
  } = {}) {
    let h = Math.cos(n),
      u = Math.sin(n),
      d = Math.cos(i),
      p = Math.sin(i),
      f = Math.cos(s),
      g = Math.sin(s),
      m = o ?? a,
      v = c ?? a,
      x = l ?? a,
      y = h * f + u * p * g,
      _ = -h * g + u * p * f,
      M = u * d,
      b = d * g,
      w = d * f,
      C = -p,
      P = -u * f + h * p * g,
      N = u * g + h * p * f,
      F = h * d;
    return [
      y * m,
      b * m,
      P * m,
      _ * v,
      w * v,
      N * v,
      M * x,
      C * x,
      F * x,
      r,
      e,
      t,
    ];
  }
  function g1(r, e) {
    let t = new Array(12);
    for (let n = 0; n < 4; n++) {
      let i = e[n * 3],
        s = e[n * 3 + 1],
        a = e[n * 3 + 2];
      for (let o = 0; o < 3; o++)
        t[n * 3 + o] =
          r[o] * i + r[3 + o] * s + r[6 + o] * a + (n === 3 ? r[9 + o] : 0);
    }
    return t;
  }
  var J,
    st,
    _t,
    An = Dt(() => {
      ((J = (r, e, t) => r + (e - r) * t),
        (st = (r, e, t) => Math.max(e, Math.min(t, r))));
      _t = class {
        constructor() {
          ((this.pos = []),
            (this.nor = []),
            (this.tint = []),
            (this.idx = []),
            (this.stack = [bp()]),
            (this.m = this.stack[0]),
            (this.gloss = 0));
        }
        get count() {
          return this.pos.length / 3;
        }
        at(e, t) {
          let n = this.m;
          return (
            (this.m = g1(n, Array.isArray(e) ? e : bp(e))),
            t(this),
            (this.m = n),
            this
          );
        }
        v(e, t, n, i, s, a, o, c = this.gloss) {
          let l = this.m;
          this.pos.push(
            l[0] * e + l[3] * t + l[6] * n + l[9],
            l[1] * e + l[4] * t + l[7] * n + l[10],
            l[2] * e + l[5] * t + l[8] * n + l[11],
          );
          let h = l[4] * l[8] - l[7] * l[5],
            u = l[5] * l[6] - l[3] * l[8],
            d = l[3] * l[7] - l[4] * l[6],
            p = l[7] * l[2] - l[1] * l[8],
            f = l[0] * l[8] - l[6] * l[2],
            g = l[6] * l[1] - l[0] * l[7],
            m = l[1] * l[5] - l[4] * l[2],
            v = l[3] * l[2] - l[0] * l[5],
            x = l[0] * l[4] - l[3] * l[1],
            y = h * i + p * s + m * a,
            _ = u * i + f * s + v * a,
            M = d * i + g * s + x * a,
            b = Math.hypot(y, _, M) || 1;
          return (
            this.nor.push(y / b, _ / b, M / b),
            this.tint.push(o[0], o[1], o[2], c),
            this.pos.length / 3 - 1
          );
        }
        tri(e, t, n) {
          let i = this.m;
          i[0] * (i[4] * i[8] - i[7] * i[5]) -
            i[3] * (i[1] * i[8] - i[7] * i[2]) +
            i[6] * (i[1] * i[5] - i[4] * i[2]) <
          0
            ? this.idx.push(e, n, t)
            : this.idx.push(e, t, n);
        }
        quad(e, t, n, i, s, a = 1e9, o) {
          let c = (b, w) => Math.hypot(b[0] - w[0], b[1] - w[1], b[2] - w[2]),
            l = Math.max(1, Math.ceil(Math.max(c(e, t), c(i, n)) / a)),
            h = Math.max(1, Math.ceil(Math.max(c(e, i), c(t, n)) / a)),
            u = n[0] - e[0],
            d = n[1] - e[1],
            p = n[2] - e[2],
            f = i[0] - t[0],
            g = i[1] - t[1],
            m = i[2] - t[2],
            v = d * m - p * g,
            x = p * f - u * m,
            y = u * g - d * f,
            _ = Math.hypot(v, x, y) || 1;
          ((v /= _), (x /= _), (y /= _));
          let M = this.count;
          for (let b = 0; b <= h; b++)
            for (let w = 0; w <= l; w++) {
              let C = w / l,
                P = b / h,
                N = [0, 1, 2].map((F) =>
                  J(J(e[F], t[F], C), J(i[F], n[F], C), P),
                );
              this.v(N[0], N[1], N[2], v, x, y, s, o);
            }
          for (let b = 0; b < h; b++)
            for (let w = 0; w < l; w++) {
              let C = M + b * (l + 1) + w;
              (this.tri(C, C + 1, C + l + 2),
                this.tri(C, C + l + 2, C + l + 1));
            }
          return this;
        }
        box({
          x: e = 0,
          y: t = 0,
          z: n = 0,
          w: i = 1,
          h: s = 1,
          d: a = 1,
          col: o,
          seg: c = 1e9,
          c: l = 0,
          skip: h = "",
          gloss: u,
        }) {
          let d = e - i / 2,
            p = e + i / 2,
            f = t,
            g = t + s,
            m = n - a / 2,
            v = n + a / 2,
            x = (C, P, N, F) => this.quad(C, P, N, F, o, c, u);
          if (!l)
            return (
              h.includes("f") || x([d, f, v], [p, f, v], [p, g, v], [d, g, v]),
              h.includes("b") || x([p, f, m], [d, f, m], [d, g, m], [p, g, m]),
              h.includes("r") || x([p, f, v], [p, f, m], [p, g, m], [p, g, v]),
              h.includes("l") || x([d, f, m], [d, f, v], [d, g, v], [d, g, m]),
              h.includes("t") || x([d, g, v], [p, g, v], [p, g, m], [d, g, m]),
              h.includes("d") || x([d, f, m], [p, f, m], [p, f, v], [d, f, v]),
              this
            );
          let y = [d, p],
            _ = [f, g],
            M = [m, v],
            b = [-1, 1];
          (x(
            [d + l, f + l, v],
            [p - l, f + l, v],
            [p - l, g - l, v],
            [d + l, g - l, v],
          ),
            h.includes("b") ||
              x(
                [p - l, f + l, m],
                [d + l, f + l, m],
                [d + l, g - l, m],
                [p - l, g - l, m],
              ),
            x(
              [p, f + l, v - l],
              [p, f + l, m + l],
              [p, g - l, m + l],
              [p, g - l, v - l],
            ),
            x(
              [d, f + l, m + l],
              [d, f + l, v - l],
              [d, g - l, v - l],
              [d, g - l, m + l],
            ),
            x(
              [d + l, g, v - l],
              [p - l, g, v - l],
              [p - l, g, m + l],
              [d + l, g, m + l],
            ),
            h.includes("d") ||
              x(
                [d + l, f, m + l],
                [p - l, f, m + l],
                [p - l, f, v - l],
                [d + l, f, v - l],
              ));
          let w = (C, P, N, F, H) => {
            let j = N[0] - C[0],
              W = N[1] - C[1],
              z = N[2] - C[2],
              B = F[0] - P[0],
              Y = F[1] - P[1],
              G = F[2] - P[2];
            (W * G - z * Y) * H[0] +
              (z * B - j * G) * H[1] +
              (j * Y - W * B) * H[2] >=
            0
              ? x(C, P, N, F)
              : x(C, F, N, P);
          };
          for (let C = 0; C < 2; C++)
            for (let P = 0; P < 2; P++) {
              let N = b[C],
                F = b[P];
              ((h.includes("d") && P === 0) ||
                w(
                  [d + l, _[P], M[C] - N * l],
                  [p - l, _[P], M[C] - N * l],
                  [p - l, _[P] - F * l, M[C]],
                  [d + l, _[P] - F * l, M[C]],
                  [0, F, N],
                ),
                (h.includes("d") && P === 0) ||
                  w(
                    [y[C] - N * l, _[P], m + l],
                    [y[C] - N * l, _[P], v - l],
                    [y[C], _[P] - F * l, v - l],
                    [y[C], _[P] - F * l, m + l],
                    [N, F, 0],
                  ),
                w(
                  [y[C], f + l, M[P] - F * l],
                  [y[C], g - l, M[P] - F * l],
                  [y[C] - N * l, g - l, M[P]],
                  [y[C] - N * l, f + l, M[P]],
                  [N, 0, F],
                ));
            }
          return this;
        }
        grid(e, t, n, i, { flip: s = !1, closeU: a = !1, gloss: o } = {}) {
          let c = [];
          for (let u = 0; u <= t; u++)
            for (let d = 0; d <= e; d++) c.push(n(d / e, u / t));
          let l = (u, d) => c[d * (e + 1) + u],
            h = this.count;
          for (let u = 0; u <= t; u++)
            for (let d = 0; d <= e; d++) {
              let p = l(a ? (d - 1 + e) % e : Math.max(0, d - 1), u),
                f = l(a ? (d + 1) % e : Math.min(e, d + 1), u),
                g = l(d, Math.max(0, u - 1)),
                m = l(d, Math.min(t, u + 1)),
                v = f[0] - p[0],
                x = f[1] - p[1],
                y = f[2] - p[2],
                _ = m[0] - g[0],
                M = m[1] - g[1],
                b = m[2] - g[2],
                w = x * b - y * M,
                C = y * _ - v * b,
                P = v * M - x * _,
                N = Math.hypot(w, C, P);
              if (N < 1e-9) {
                let j = u === 0 ? 1 : t - 1,
                  W = l(a ? (d - 1 + e) % e : Math.max(0, d - 1), j),
                  z = l(a ? (d + 1) % e : Math.min(e, d + 1), j),
                  B = z[0] - W[0],
                  Y = z[1] - W[1],
                  G = z[2] - W[2];
                ((w = Y * b - G * M),
                  (C = G * _ - B * b),
                  (P = B * M - Y * _),
                  (N = Math.hypot(w, C, P) || 1));
              }
              let F = (s ? -1 : 1) / N,
                H = l(d, u);
              this.v(
                H[0],
                H[1],
                H[2],
                w * F,
                C * F,
                P * F,
                typeof i == "function" ? i(d / e, u / t, H) : i,
                o,
              );
            }
          for (let u = 0; u < t; u++)
            for (let d = 0; d < e; d++) {
              let p = h + u * (e + 1) + d;
              s
                ? (this.tri(p, p + e + 2, p + 1),
                  this.tri(p, p + e + 1, p + e + 2))
                : (this.tri(p, p + 1, p + e + 2),
                  this.tri(p, p + e + 2, p + e + 1));
            }
          return this;
        }
        lathe({
          x: e = 0,
          y: t = 0,
          z: n = 0,
          prof: i,
          n: s = 16,
          col: a,
          gloss: o,
          hard: c = !1,
          phase: l = 0,
        }) {
          let h = (d, p) =>
            this.grid(
              s,
              1,
              (f, g) => {
                let m = -f * Math.PI * 2 + l,
                  v = J(d[0], p[0], g);
                return [
                  e + Math.cos(m) * v,
                  t + J(d[1], p[1], g),
                  n + Math.sin(m) * v,
                ];
              },
              a,
              { closeU: !0, gloss: o },
            );
          if (c) {
            for (let d = 0; d < i.length - 1; d++) h(i[d], i[d + 1]);
            return this;
          }
          let u = i.length - 1;
          return this.grid(
            s,
            u,
            (d, p) => {
              let f = Math.min(u, Math.round(p * u)),
                g = -d * Math.PI * 2 + l;
              return [
                e + Math.cos(g) * i[f][0],
                t + i[f][1],
                n + Math.sin(g) * i[f][0],
              ];
            },
            a,
            { closeU: !0, gloss: o },
          );
        }
        prism({
          x: e = 0,
          y: t = 0,
          z: n = 0,
          r0: i,
          r1: s = i,
          h: a,
          n: o = 8,
          col: c,
          seg: l = 1e9,
          gloss: h,
          cap: u = !0,
          phase: d = Math.PI / 8,
        }) {
          for (let p = 0; p < o; p++) {
            let f = -(p / o) * Math.PI * 2 + d,
              g = -((p + 1) / o) * Math.PI * 2 + d;
            (this.quad(
              [e + Math.cos(f) * i, t, n + Math.sin(f) * i],
              [e + Math.cos(g) * i, t, n + Math.sin(g) * i],
              [e + Math.cos(g) * s, t + a, n + Math.sin(g) * s],
              [e + Math.cos(f) * s, t + a, n + Math.sin(f) * s],
              c,
              l,
              h,
            ),
              u &&
                this.quad(
                  [e, t + a, n],
                  [e + Math.cos(f) * s, t + a, n + Math.sin(f) * s],
                  [
                    e + Math.cos((f + g) / 2) * s * Math.cos(Math.PI / o),
                    t + a,
                    n + Math.sin((f + g) / 2) * s * Math.cos(Math.PI / o),
                  ],
                  [e + Math.cos(g) * s, t + a, n + Math.sin(g) * s],
                  c,
                  1e9,
                  h,
                ));
          }
          return this;
        }
        ball({
          x: e = 0,
          y: t = 0,
          z: n = 0,
          r: i = 1,
          sx: s = 1,
          sy: a = 1,
          sz: o = 1,
          nu: c = 12,
          nv: l = 8,
          col: h,
          gloss: u,
          bump: d,
        }) {
          return this.grid(
            c,
            l,
            (p, f) => {
              let g = -p * Math.PI * 2,
                m = (f - 0.5) * Math.PI,
                v = d ? 1 + d(p, f) : 1;
              return [
                e + Math.cos(g) * Math.cos(m) * i * s * v,
                t + Math.sin(m) * i * a * v,
                n + Math.sin(g) * Math.cos(m) * i * o * v,
              ];
            },
            h,
            { closeU: !0, gloss: u },
          );
        }
        sweep(e, t, n, { side: i = [0, 0, 1], cap: s = !0, gloss: a } = {}) {
          let o = [];
          for (let h = 0; h <= e; h++) o.push(t(h / e));
          let c = (h, u, d) =>
              [
                h.p[0] + i[0] * h.w * u,
                h.p[1] + i[1] * h.w * u + (h.up ? h.up[1] : 1) * h.h * d,
                h.p[2] + i[2] * h.w * u + (h.up ? h.up[2] : 0) * h.h * d,
              ].map((p, f) => p + (h.up && f === 0 ? h.up[0] * h.h * d : 0)),
            l = (h, u, d, p) =>
              this.grid(
                e,
                1,
                (f, g) => {
                  let m = o[Math.round(f * e)];
                  return c(m, g ? d : h, g ? p : u);
                },
                n,
                { gloss: a },
              );
          if (
            (l(0.5, 0, 0.5, 1),
            l(0.5, 1, -0.5, 1),
            l(-0.5, 1, -0.5, 0),
            l(-0.5, 0, 0.5, 0),
            s)
          ) {
            let h = (u, d) => {
              let p = [
                c(u, 0.5, 0),
                c(u, -0.5, 0),
                c(u, -0.5, 1),
                c(u, 0.5, 1),
              ];
              (d && p.reverse(), this.quad(...p, n, 1e9, a));
            };
            (h(o[0], !0), h(o[e], !1));
          }
          return this;
        }
        tube(e, t, n, i, s, a) {
          let o = [];
          for (let p = 0; p <= e; p++) o.push(n(p / e));
          let c = o.map((p, f) => {
              let g = o[Math.max(0, f - 1)],
                m = o[Math.min(e, f + 1)],
                v = [m[0] - g[0], m[1] - g[1], m[2] - g[2]],
                x = Math.hypot(...v) || 1;
              return v.map((y) => y / x);
            }),
            l = (p, f) => [
              p[1] * f[2] - p[2] * f[1],
              p[2] * f[0] - p[0] * f[2],
              p[0] * f[1] - p[1] * f[0],
            ],
            h = (p) => {
              let f = Math.hypot(...p) || 1;
              return p.map((g) => g / f);
            },
            u = h(l(c[0], Math.abs(c[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])),
            d = c.map((p) => {
              let f = u[0] * p[0] + u[1] * p[1] + u[2] * p[2];
              return ((u = h(u.map((g, m) => g - f * p[m]))), [u, l(p, u)]);
            });
          return this.grid(
            t,
            e,
            (p, f) => {
              let g = Math.round(f * e),
                m = p * Math.PI * 2,
                v = i(f, p),
                [x, y] = d[g];
              return [0, 1, 2].map(
                (_) => o[g][_] + (x[_] * Math.cos(m) + y[_] * Math.sin(m)) * v,
              );
            },
            s,
            { closeU: !0, gloss: a },
          );
        }
        slab({
          pts: e,
          z0: t,
          z1: n,
          col: i,
          seg: s = 1e9,
          center: a,
          gloss: o,
        }) {
          let c = e.length,
            l = a || [
              e.reduce((h, u) => h + u[0], 0) / c,
              e.reduce((h, u) => h + u[1], 0) / c,
            ];
          for (let h = 0; h < c; h++) {
            let u = e[h],
              d = e[(h + 1) % c],
              p = [(u[0] + d[0]) / 2, (u[1] + d[1]) / 2];
            (this.quad(
              [l[0], l[1], n],
              [u[0], u[1], n],
              [p[0], p[1], n],
              [d[0], d[1], n],
              i,
              1e9,
              o,
            ),
              this.quad(
                [l[0], l[1], t],
                [d[0], d[1], t],
                [p[0], p[1], t],
                [u[0], u[1], t],
                i,
                1e9,
                o,
              ),
              this.quad(
                [u[0], u[1], n],
                [u[0], u[1], t],
                [d[0], d[1], t],
                [d[0], d[1], n],
                i,
                s,
                o,
              ));
          }
          return this;
        }
      };
    });
  function ua(r, e, t = 0) {
    let n = (e - r.cx) / r.w,
      i = Math.pow(Math.min(1.2, Math.abs(n)), 2.5);
    return (
      r.only && Math.sign(n) !== r.only && (i *= 0.35),
      r.lift * i * J(1, 0.38, t)
    );
  }
  function Mt(r, e, t) {
    let n = 1.38 * t - 0.38 * t * t;
    return r.ridgeY + (r.eaveY - r.ridgeY) * n + ua(r, e, t);
  }
  function da(r, e, t) {
    let n = r.cx + e * (r.w + r.tail * t),
      i = r.ridgeY + r.lift,
      s = (2.5 * r.lift) / r.w;
    return {
      x: n,
      y: i + s * r.tail * t + 0.62 * r.tail * t * t,
      h: J(0.5, 0.035, Math.pow(t, 0.8)),
      split: 0.17 * Math.pow(t, 1.6),
    };
  }
  var Z,
    oe,
    sn,
    $t,
    Qt,
    ct,
    De,
    Ki = Dt(() => {
      An();
      ((Z = {
        granite: vt(12169380),
        graniteDark: vt(9800832),
        wall: vt(11314071),
        pave: vt(9406332),
        paveDark: vt(8222059),
        tile: vt(7300444),
        tileWarm: vt(8218198),
        tileUnder: vt(4932669),
        ridge: vt(11576984),
        ridgeTrim: vt(9273717),
        wood: vt(7034182),
        woodDark: vt(4404524),
        red: vt(7615274),
        redDark: vt(5514527),
        gold: vt(12031578),
        plaque: vt(3024417),
        bronze: vt(8220510),
        ash: vt(12104102),
        paper: vt(13220256),
        brick: vt(9730410),
      }),
        (oe = {
          base: 0.9,
          baseFront: 4.4,
          baseBack: -4.2,
          baseHalf: 9.4,
          steps: 6,
          tread: 0.36,
          stepHalf: 3,
          colZ: 3.2,
          colC: 2.35,
          colS: [5.7, 8.5],
          colH: 4.35,
          colHs: 3.6,
          doorHalf: 1.35,
          doorH: 3.35,
          wallZ: 0,
        }),
        (sn = {
          gate: [
            {
              id: "c",
              cx: 0,
              w: 3.45,
              ridgeY: 8.35,
              eaveY: 6,
              zr: -0.2,
              ze: 5,
              zb: -5.4,
              lift: 0.95,
              tail: 1.35,
            },
            {
              id: "l",
              cx: -6.35,
              w: 3.35,
              ridgeY: 7.25,
              eaveY: 5.1,
              zr: -0.2,
              ze: 4.7,
              zb: -5.1,
              lift: 0.75,
              tail: 1.2,
              only: -1,
            },
            {
              id: "r",
              cx: 6.35,
              w: 3.35,
              ridgeY: 7.25,
              eaveY: 5.1,
              zr: -0.2,
              ze: 4.7,
              zb: -5.1,
              lift: 0.75,
              tail: 1.2,
              only: 1,
            },
          ],
          hallLow: [
            {
              id: "hl",
              cx: 0,
              w: 10.2,
              ridgeY: 9.4,
              eaveY: 6.3,
              zr: -34.5,
              ze: -26.4,
              zb: -44,
              lift: 0.9,
              tail: 0,
              noRidge: !0,
            },
          ],
          hall: [
            {
              id: "h",
              cx: 0,
              w: 7.6,
              ridgeY: 12.6,
              eaveY: 9.6,
              zr: -34.5,
              ze: -28.6,
              zb: -41,
              lift: 1.35,
              tail: 1.7,
            },
          ],
        }));
      $t = (r, e, t = !1) => J(r.zr, t ? r.zb : r.ze, e);
      ((Qt = { x: 0, y: 0.35, z: -13.5 }),
        (ct = { y: 0.35, x: 9.6 }),
        (De = { base: 1.35, front: -25.6, colZ: -27.6, half: 10.4 }));
    });
  function _r(
    r,
    e,
    {
      pitch: t = 0.27,
      tiles: n = 15,
      r: i = 0.088,
      rows: s = !0,
      back: a = !0,
      rafters: o = !0,
      seed: c = 7,
    } = {},
  ) {
    let l = kt(c),
      h = e.cx - e.w,
      u = e.cx + e.w,
      d = u - h,
      p = Math.max(8, Math.round(d / 0.55));
    (r.grid(
      p,
      9,
      (g, m) => {
        let v = J(h, u, g),
          x = 1 - m;
        return [v, Mt(e, v, x), $t(e, x)];
      },
      Z.tileUnder,
      { flip: !0 },
    ),
      r.grid(
        p,
        9,
        (g, m) => {
          let v = J(h, u, g),
            x = m;
          return [v, Mt(e, v, x) - 0.16, $t(e, x)];
        },
        Z.wood,
        { flip: !0 },
      ),
      a &&
        (r.grid(
          p,
          6,
          (g, m) => {
            let v = J(h, u, g),
              x = m;
            return [v, Mt(e, v, x), $t(e, x, !0)];
          },
          Z.tile,
          { flip: !0 },
        ),
        r.grid(
          p,
          6,
          (g, m) => {
            let v = J(h, u, g),
              x = 1 - m;
            return [v, Mt(e, v, x) - 0.16, $t(e, x, !0)];
          },
          Z.wood,
          { flip: !0 },
        )));
    let f = (g, m) =>
      r.grid(
        p,
        1,
        (v, x) => {
          let y = J(h, u, v);
          return [y, Mt(e, y, 1) - 0.27 + x * 0.27, g];
        },
        Z.redDark,
        { flip: m < 0 },
      );
    if ((f(e.ze + 0.005, 1), a && f(e.zb - 0.005, -1), s)) {
      let g = Math.round(d / t),
        m = 5;
      for (let v = 0; v <= g; v++) {
        let x = st(h + (v / g) * d, h + 0.05, u - 0.05),
          y = ci(Z.tile, Z.tileWarm, l() * 0.7),
          _ = r.count,
          M = n;
        for (let N = 0; N < M; N++) {
          let F = Oe(y, 0.9 + l() * 0.2);
          for (let H = 0; H < 2; H++) {
            let j = J(N / M, (N + 1) / M, H),
              W = i * (H ? 1.06 : 0.9),
              z = Mt(e, x, j),
              B = $t(e, j),
              Y = Mt(e, x, Math.min(1, j + 0.01)),
              G = Mt(e, x, Math.max(0, j - 0.01)),
              se = $t(e, Math.min(1, j + 0.01)) - $t(e, Math.max(0, j - 0.01)),
              ue = Y - G,
              te = Math.hypot(ue, se) || 1,
              ae = Math.abs(se) / te,
              de = (-ue / te) * Math.sign(se || 1);
            for (let ye = 0; ye < m; ye++) {
              let fe = Math.PI * (1 - ye / (m - 1)),
                R = Math.cos(fe),
                A = Math.sin(fe);
              r.v(
                x + R * W,
                z + A * W * ae + 0.005,
                B + A * W * de,
                R,
                A * ae,
                A * de,
                F,
              );
            }
          }
        }
        for (let N = 0; N < M * 2 - 1; N++)
          for (let F = 0; F < m - 1; F++) {
            let H = _ + N * m + F;
            (r.tri(H, H + m, H + m + 1), r.tri(H, H + m + 1, H + 1));
          }
        let b = Mt(e, x, 1) + 0.012,
          w = e.ze + 0.03,
          C = Oe(ci(Z.tileWarm, Z.ridge, 0.25), 0.95 + l() * 0.1),
          P = r.v(x, b, w, 0, 0, 1, C);
        for (let N = 0; N <= 8; N++) {
          let F = (N / 8) * Math.PI * 2;
          r.v(
            x + Math.cos(F) * i * 1.02,
            b + Math.sin(F) * i * 1.02,
            w,
            0,
            0,
            1,
            Oe(C, 0.8),
          );
        }
        for (let N = 0; N < 8; N++) r.tri(P, P + 1 + N, P + 2 + N);
        if (v < g) {
          let N = x + d / g / 2,
            F = d / g / 2 - 0.05,
            H = Mt(e, N, 1) + 0.02,
            j = r.v(N - F, H, w - 0.01, 0, 0, 1, Z.tileWarm),
            W = r.v(N, H - 0.15, w - 0.01, 0, 0, 1, Z.tileWarm),
            z = r.v(N + F, H, w - 0.01, 0, 0, 1, Z.tileWarm);
          r.tri(j, W, z);
        }
      }
    }
    if (o) {
      let g = Math.round(d / 0.42);
      for (let m = 0; m <= g; m++) {
        let v = st(h + (m / g) * d, h + 0.06, u - 0.06);
        r.sweep(
          5,
          (x) => {
            let y = J(0.42, 0.985, x);
            return { p: [v, Mt(e, v, y) - 0.27, $t(e, y)], w: 0.09, h: 0.12 };
          },
          Z.wood,
          { side: [-1, 0, 0] },
        );
      }
    }
  }
  function us(r, e, { body: t = 0.52, w: n = 0.3 } = {}) {
    let i = e.cx - e.w,
      s = e.cx + e.w,
      a = (h) => e.ridgeY + ua(e, h, 0) - 0.05,
      o = e.only ? [e.only] : [-1, 1],
      c = 26;
    (r.sweep(
      c,
      (h) => {
        let u = J(i, s, h);
        return { p: [u, a(u), e.zr], w: n + 0.12, h: 0.12 };
      },
      Z.ridgeTrim,
    ),
      r.sweep(
        c,
        (h) => {
          let u = J(i, s, h);
          return { p: [u, a(u) + 0.12, e.zr], w: n, h: t - 0.2 };
        },
        Z.ridge,
      ),
      r.sweep(
        c,
        (h) => {
          let u = J(i, s, h);
          return { p: [u, a(u) + t - 0.09, e.zr], w: n + 0.14, h: 0.1 };
        },
        Z.ridgeTrim,
      ));
    let l = Math.max(5, Math.round(e.w * 1.6));
    for (let h = 0; h < l; h++) {
      let u = J(i + 0.25, s - 0.25, (h + 0.12) / l),
        d = J(i + 0.25, s - 0.25, (h + 0.88) / l);
      r.sweep(
        3,
        (p) => {
          let f = J(u, d, p);
          return { p: [f, a(f) + 0.19, e.zr + n / 2], w: 0.05, h: t - 0.36 };
        },
        Oe(Z.graniteDark, 0.86),
      );
    }
    for (let h of o)
      for (let u of [-1, 1]) {
        let d = (f) => {
          let g = h > 0 ? f : 1 - f,
            m = da(e, h, g);
          return {
            p: [
              m.x,
              m.y - 0.05 + (t - m.h) * (1 - g) * 0,
              e.zr + u * (0.07 + m.split),
            ],
            w: J(n * 0.5, 0.035, g),
            h: J(t, 0.05, Math.pow(g, 0.75)),
          };
        };
        r.sweep(14, d, Z.ridge);
        let p = (f) => {
          let g = h > 0 ? f : 1 - f,
            m = da(e, h, g),
            v = J(t, 0.05, Math.pow(g, 0.75));
          return {
            p: [m.x, m.y - 0.05 + v, e.zr + u * (0.07 + m.split)],
            w: J(n * 0.6, 0.05, g),
            h: J(0.08, 0.03, g),
          };
        };
        r.sweep(14, p, Z.ridgeTrim);
      }
    for (let h of e.only ? [e.only] : [-1, 1]) {
      let u = e.cx + h * (e.w - 0.12);
      (r.sweep(
        14,
        (g) => {
          let m = J(0, 0.72, g);
          return { p: [u, Mt(e, u, m) + 0.02, $t(e, m)], w: 0.26, h: 0.3 };
        },
        Z.ridge,
        { side: [-1, 0, 0] },
      ),
        r.sweep(
          14,
          (g) => {
            let m = J(0, 0.74, g);
            return { p: [u, Mt(e, u, m) + 0.32, $t(e, m)], w: 0.34, h: 0.07 };
          },
          Z.ridgeTrim,
          { side: [-1, 0, 0] },
        ));
      let d = 0.74,
        p = Mt(e, u, d),
        f = $t(e, d);
      (r.box({
        x: u,
        y: p + 0.02,
        z: f + 0.16,
        w: 0.5,
        h: 0.42,
        d: 0.34,
        c: 0.04,
        col: Z.ridge,
      }),
        r.box({
          x: u,
          y: p + 0.44,
          z: f + 0.16,
          w: 0.6,
          h: 0.07,
          d: 0.44,
          col: Z.ridgeTrim,
        }),
        r.sweep(
          8,
          (g) => {
            let m = J(0.9, 0, g);
            return {
              p: [u, Mt(e, u, m) + 0.02, $t(e, m, !0)],
              w: 0.26,
              h: 0.32,
            };
          },
          Z.ridge,
          { side: [-1, 0, 0] },
        ));
    }
  }
  function wp(r, e, t, n, i, s, a, o = 0.3) {
    let l = (u) => {
        let d =
          u > e.zr ? (u - e.zr) / (e.ze - e.zr) : (e.zr - u) / (e.zr - e.zb);
        return Mt(e, st(t, e.cx - e.w, e.cx + e.w), d) - 0.14;
      },
      h = (u, d) =>
        r.grid(
          12,
          8,
          (p, f) => {
            let g = J(a, s, p);
            return [u, J(i, l(g), f), g];
          },
          Z.wall,
          { flip: d < 0 },
        );
    (h(t + o / 2, 1),
      h(t - o / 2, -1),
      r.quad(
        [t - o / 2, i, a],
        [t + o / 2, i, a],
        [t + o / 2, l(a), a],
        [t - o / 2, l(a), a],
        Z.wall,
        0.8,
      ),
      r.quad(
        [t + o / 2, i, s],
        [t - o / 2, i, s],
        [t - o / 2, l(s), s],
        [t + o / 2, l(s), s],
        Z.wall,
        0.8,
      ));
  }
  function Ho(r, e, t, n, i, s, { opening: a } = {}) {
    let o = t - e,
      c = (e + t) / 2,
      l = s - i;
    r.box({
      x: c,
      y: i,
      z: n - 0.2,
      w: o,
      h: l,
      d: 0.36,
      col: Z.wall,
      seg: 0.6,
      skip: "d",
    });
    let h = [0, 0.09, 0.25, 0.36, 0.84, 1].map((d) => i + d * l);
    r.box({
      x: c,
      y: h[0],
      z: n + 0.05,
      w: o - 0.02,
      h: h[1] - h[0],
      d: 0.22,
      c: 0.03,
      col: Z.graniteDark,
    });
    let u = 0.09;
    for (let d = 1; d < h.length - 1; d++) {
      let p = h[d],
        f = h[d + 1];
      if (
        (r.box({
          x: c,
          y: f - u / 2,
          z: n + 0.02,
          w: o - 0.04,
          h: u,
          d: 0.09,
          c: 0.02,
          col: Z.granite,
        }),
        d === 3 && a)
      ) {
        let g = Math.min(1.35, o - 0.7),
          m = p + 0.28,
          v = f - 0.28;
        r.box({
          x: c,
          y: m,
          z: n - 0.005,
          w: g,
          h: v - m,
          d: 0.05,
          col: [0.012, 0.011, 0.01],
        });
        for (let x of [-1, 1])
          r.box({
            x: c + x * (g / 2 + 0.05),
            y: m - 0.1,
            z: n + 0.05,
            w: 0.1,
            h: v - m + 0.2,
            d: 0.12,
            c: 0.02,
            col: Z.granite,
          });
        for (let x of [m - 0.1, v])
          r.box({
            x: c,
            y: x,
            z: n + 0.05,
            w: g,
            h: 0.1,
            d: 0.12,
            c: 0.02,
            col: Z.granite,
          });
        for (let x = 0; x < 5; x++) {
          let y = c + J(-g / 2, g / 2, (x + 0.5) / 5),
            _ = v - m;
          r.lathe({
            x: y,
            y: m,
            z: n + 0.055,
            n: 8,
            col: Z.granite,
            prof: [0, 0.23, 0.25, 0.27, 0.5, 0.73, 0.75, 0.77, 1].map(
              (M, b) => [[1, 1, 1.35, 1, 1, 1, 1.35, 1, 1][b] * 0.052, M * _],
            ),
          });
        }
      } else {
        let g = o - 0.34,
          m = f - p - u - 0.16;
        m > 0.05 &&
          (r.box({
            x: c,
            y: p + u / 2 + 0.08,
            z: n + 0,
            w: g,
            h: m,
            d: 0.05,
            c: 0.02,
            col: Oe(Z.wall, 1.06),
          }),
          m > 0.6 &&
            r.box({
              x: c,
              y: p + u / 2 + 0.2,
              z: n + 0.015,
              w: g - 0.24,
              h: m - 0.24,
              d: 0.05,
              c: 0.015,
              col: Oe(Z.wall, 0.94),
            }));
      }
    }
    for (let d of [-1, 1])
      r.box({
        x: c + d * (o / 2 - 0.06),
        y: h[1],
        z: n + 0.03,
        w: 0.12,
        h: s - h[1],
        d: 0.12,
        c: 0.02,
        col: Z.granite,
      });
  }
  function Vo(r, e, t, n, i = 1, s = !0, a = !1) {
    let o = Z.wood,
      c = Oe(Z.wood, 0.82);
    r.at({ x: e, y: t, z: n, s: i }, () => {
      (r.box({ y: 0, w: 0.34, h: 0.17, d: 0.34, c: 0.03, col: o }),
        a ||
          r.box({
            y: 0.17,
            w: 0.13,
            h: 0.15,
            d: 1.1,
            z: 0.28,
            c: 0.02,
            col: c,
          }),
        r.box({ y: 0.17, w: 1.05, h: 0.15, d: 0.12, c: 0.02, col: c }));
      for (let l of [-1, 1])
        r.box({
          x: l * 0.45,
          y: 0.32,
          w: 0.2,
          h: 0.12,
          d: 0.2,
          c: 0.02,
          col: o,
        });
      (r.box({ y: 0.44, w: 1.5, h: 0.15, d: 0.12, c: 0.02, col: c }),
        !a &&
          (r.box({
            y: 0.32,
            z: 0.72,
            w: 0.2,
            h: 0.12,
            d: 0.2,
            c: 0.02,
            col: o,
          }),
          r.box({ y: 0.44, w: 0.13, h: 0.15, d: 1.7, z: 0.5, c: 0.02, col: c }),
          r.box({ y: 0.44, z: 0.72, w: 1, h: 0.13, d: 0.12, c: 0.02, col: c }),
          s &&
            (r.lathe({
              y: -0.42,
              z: 1.12,
              n: 10,
              col: Oe(Z.wood, 1.12),
              prof: [
                [0.01, 0],
                [0.09, 0.05],
                [0.13, 0.14],
                [0.1, 0.24],
                [0.07, 0.27],
                [0.085, 0.32],
                [0.075, 0.9],
              ],
            }),
            r.box({ y: 0.42, z: 1.12, w: 0.22, h: 0.1, d: 0.22, col: o }))));
    });
  }
  function v1(r, e, t, n, i, s) {
    (r.box({
      x: e,
      y: n,
      z: t,
      w: s + 0.26,
      h: 0.14,
      d: s + 0.26,
      c: 0.03,
      col: Z.graniteDark,
    }),
      r.lathe({
        x: e,
        y: n + 0.14,
        z: t,
        n: 16,
        col: Z.granite,
        prof: [
          [s * 0.62, 0],
          [s * 0.76, 0.1],
          [s * 0.76, 0.2],
          [s * 0.62, 0.3],
        ],
      }),
      r.box({
        x: e,
        y: n + 0.42,
        z: t,
        w: s,
        h: i - 0.42,
        d: s,
        c: 0.05,
        col: Z.granite,
        seg: 0.55,
      }));
  }
  function Zn(r, e, t, n, i, s, a = Z.granite) {
    (r.box({
      x: e,
      y: n,
      z: t,
      w: s * 2 + 0.28,
      h: 0.12,
      d: s * 2 + 0.28,
      c: 0.03,
      col: Z.graniteDark,
    }),
      r.lathe({
        x: e,
        y: n + 0.12,
        z: t,
        n: 14,
        col: Z.granite,
        prof: [
          [s * 1.2, 0],
          [s * 1.5, 0.1],
          [s * 1.5, 0.19],
          [s * 1.15, 0.28],
        ],
      }),
      r.grid(
        14,
        8,
        (c, l) => {
          let h = -c * Math.PI * 2;
          return [
            e + Math.cos(h) * s,
            n + 0.4 + l * (i - 0.4),
            t + Math.sin(h) * s,
          ];
        },
        a,
        { closeU: !0 },
      ));
  }
  function Sp(r, e, t, n, i, s = !1) {
    let a = Z.granite,
      o = Oe(Z.granite, 0.86);
    r.at({ x: e, z: t, ry: n }, () => {
      (r.box({ w: 1, h: 0.18, d: 1.3, c: 0.04, col: Z.graniteDark, skip: "d" }),
        r.box({
          y: 0.18,
          w: 0.8,
          h: 0.62,
          d: 1.1,
          c: 0.05,
          col: a,
          seg: 0.4,
          skip: "d",
        }),
        r.box({ y: 0.32, z: 0.53, w: 0.56, h: 0.34, d: 0.06, c: 0.02, col: o }),
        r.box({
          y: 0.8,
          w: 0.94,
          h: 0.12,
          d: 1.22,
          c: 0.03,
          col: Z.graniteDark,
        }));
      let c = 0.92;
      r.tube(
        9,
        14,
        (h) => [0, c + J(0.12, 1.02, h), J(-0.34, 0.13, Math.pow(h, 0.8))],
        (h, u) => {
          let d = Math.sin(u * Math.PI * 2);
          return (
            J(0.33, 0.2, h) *
            (1 + 0.1 * Math.sin(h * 5)) *
            (h < 0.12 ? 0.75 + 2 * h : 1) *
            (1 + 0.05 * d)
          );
        },
        a,
      );
      for (let h of [-1, 1]) {
        let u = h === i ? 0.16 : 0;
        (r.tube(
          6,
          9,
          (d) => [
            h * J(0.17, 0.21, d),
            c + J(0.74, 0.07 + u, d),
            J(0.16, 0.38, Math.pow(d, 0.7)),
          ],
          (d) => J(0.13, 0.085, d),
          a,
        ),
          r.box({
            x: h * 0.21,
            y: c + u,
            z: 0.44,
            w: 0.2,
            h: 0.12,
            d: 0.28,
            c: 0.045,
            col: a,
          }),
          r.ball({
            x: h * 0.27,
            y: c + 0.24,
            z: -0.2,
            r: 0.25,
            sx: 0.55,
            sy: 1,
            sz: 1.15,
            nu: 10,
            nv: 7,
            col: a,
          }),
          r.box({
            x: h * 0.29,
            y: c,
            z: 0.04,
            w: 0.17,
            h: 0.11,
            d: 0.42,
            c: 0.04,
            col: a,
          }),
          r.box({
            x: h * 0.19,
            y: c + 1.28,
            z: 0.1,
            w: 0.07,
            h: 0.13,
            d: 0.13,
            c: 0.03,
            col: o,
          }),
          r.ball({
            x: h * 0.085,
            y: c + 1.235,
            z: 0.37,
            r: 0.055,
            nu: 7,
            nv: 5,
            col: a,
          }));
      }
      let l = i * 0.21;
      if (!s)
        r.ball({ x: l, y: c + 0.08, z: 0.46, r: 0.13, nu: 12, nv: 8, col: o });
      else {
        (r.ball({
          x: l,
          y: c + 0.075,
          z: 0.42,
          r: 0.1,
          sx: 0.95,
          sy: 0.85,
          sz: 1.5,
          nu: 10,
          nv: 7,
          col: o,
        }),
          r.ball({
            x: l,
            y: c + 0.13,
            z: 0.6,
            r: 0.088,
            nu: 10,
            nv: 7,
            col: a,
          }),
          r.box({
            x: l,
            y: c + 0.085,
            z: 0.685,
            w: 0.085,
            h: 0.06,
            d: 0.05,
            c: 0.015,
            col: a,
          }));
        for (let h of [-1, 1])
          (r.ball({
            x: l + h * 0.065,
            y: c + 0.21,
            z: 0.58,
            r: 0.034,
            nu: 6,
            nv: 5,
            col: o,
          }),
            r.ball({
              x: l + h * 0.085,
              y: c + 0.045,
              z: 0.6,
              r: 0.04,
              sz: 1.6,
              nu: 7,
              nv: 5,
              col: a,
            }));
      }
      (r.ball({
        y: c + 1.13,
        z: 0.17,
        r: 0.225,
        sx: 1.05,
        sy: 0.98,
        sz: 1,
        nu: 14,
        nv: 9,
        col: a,
      }),
        r.box({
          y: c + 1.05,
          z: 0.4,
          w: 0.27,
          h: 0.12,
          d: 0.2,
          c: 0.045,
          col: a,
        }),
        r.box({
          y: c + 0.94,
          z: 0.36,
          w: 0.23,
          h: 0.075,
          d: 0.2,
          c: 0.03,
          col: a,
        }),
        r.ball({
          y: c + 1.17,
          z: 0.49,
          r: 0.05,
          sx: 1.4,
          nu: 7,
          nv: 5,
          col: a,
        }));
      for (let [h, u, d, p, f] of [
        [9, 0.245, 0.1, 0.075, 1.1],
        [8, 0.265, -0.02, 0.085, 1.02],
        [6, 0.24, -0.13, 0.08, 0.88],
      ])
        for (let g = 0; g < h; g++) {
          let m = J(-0.55, Math.PI + 0.55, g / (h - 1));
          r.ball({
            x: Math.cos(m) * u,
            y: c + f + Math.sin(m) * u * 0.86,
            z: d,
            r: p,
            nu: 7,
            nv: 5,
            col: o,
          });
        }
    });
  }
  function Tp(r, e, t) {
    (r.box({
      x: e,
      y: oe.base,
      z: t,
      w: 0.36,
      h: 0.34,
      d: 1.05,
      c: 0.03,
      col: Z.graniteDark,
    }),
      r.box({
        x: e,
        y: oe.base + 0.34,
        z: t,
        w: 0.3,
        h: 0.14,
        d: 0.92,
        c: 0.03,
        col: Z.granite,
      }),
      r.at(
        { x: e, y: oe.base + 0.48 + 0.46, z: t + 0.06, rz: Math.PI / 2 },
        () => {
          r.lathe({
            y: -0.13,
            n: 24,
            col: Z.granite,
            hard: !0,
            prof: [
              [0, 0],
              [0.3, 0],
              [0.34, -0.02],
              [0.42, 0],
              [0.47, 0.07],
              [0.47, 0.19],
              [0.42, 0.26],
              [0.34, 0.28],
              [0.3, 0.26],
              [0, 0.26],
            ],
          });
        },
      ));
  }
  function Ep(r) {
    let e = new _t(),
      t = oe.doorHalf - 0.02,
      n = oe.doorH - 0.065,
      i = (l) => -r * l * t;
    e.box({
      x: i(0.5),
      y: 0.05,
      z: 0,
      w: t,
      h: n,
      d: 0.09,
      col: Z.red,
      seg: 0.5,
    });
    let s = kt(r > 0 ? 5 : 9);
    for (let l = 0; l < 5; l++) {
      let h = (l + 0.5) / 5;
      e.box({
        x: i(h),
        y: 0.07,
        z: 0.05,
        w: t / 5 - 0.014,
        h: n - 0.04,
        d: 0.012,
        col: Oe(ci(Z.red, Z.wood, 0.1 + s() * 0.25), 0.88 + s() * 0.2),
        seg: 0.5,
        skip: "bd",
      });
    }
    for (let l of [0.22, n - 0.2])
      e.box({
        x: i(0.5),
        y: l,
        z: 0.06,
        w: t - 0.05,
        h: 0.13,
        d: 0.03,
        col: Z.redDark,
      });
    let a = i(0.8),
      o = 1.42;
    e.at({ x: a, y: o, z: 0.07, rx: Math.PI / 2 }, () => {
      e.lathe({
        n: 20,
        col: Z.gold,
        gloss: 0.75,
        prof: [
          [0.15, 0],
          [0.155, 0.015],
          [0.12, 0.03],
          [0.1, 0.05],
          [0.055, 0.085],
          [0.001, 0.095],
        ],
      });
    });
    let c = (l) => {
      let h = l * Math.PI * 2;
      return [
        a + Math.cos(h) * 0.115,
        o - 0.1 + Math.sin(h) * 0.125,
        0.15 - 0.03 * (1 - Math.sin(h)) * 0.5,
      ];
    };
    return (e.tube(24, 7, c, () => 0.014, Z.gold, 0.8), e);
  }
  function pa(
    r,
    { n: e, y0: t, y1: n, zTop: i, tread: s, half: a, dir: o = 1 },
  ) {
    let c = (n - t) / e;
    for (let l = 0; l < e; l++) {
      let h = n - c * l - t;
      r.box({
        y: t,
        z: i + o * (s * (l + 0.5)),
        w: a * 2,
        h: h - (l ? 0 : 0.001),
        d: s + 0.03,
        c: 0.022,
        col: Oe(Z.pave, 1.02 + 0.03 * (l % 2)),
        seg: 0.7,
        skip: "bd",
      });
    }
    for (let l of [-1, 1]) {
      let h = l * (a + 0.2),
        u = s * e,
        d = [
          [0, n + 0.03],
          [s, n + 0.03],
          [u + 0.12, t + c * 0.75],
          [u + 0.12, t],
          [0, t],
        ].map(([p, f]) => [p * o, f]);
      r.at({ x: h, z: i, ry: -Math.PI / 2 }, () =>
        r.slab({
          pts: o > 0 ? d.slice().reverse() : d,
          z0: -0.19,
          z1: 0.19,
          col: Z.granite,
          seg: 0.6,
        }),
      );
    }
  }
  function x1() {
    let r = new _t(),
      e = [0.215, 0.04, 0.026];
    for (let [t, n, i] of Go) {
      r.grid(
        20,
        10,
        (s, a) => {
          let o = -s * Math.PI * 2,
            c =
              0.31 *
              Math.pow(Math.sin(J(0.17, 0.83, a) * Math.PI), 0.55) *
              (1 + 0.018 * Math.cos(s * Math.PI * 40));
          return [
            t + Math.cos(o) * c,
            n + (a - 0.5) * 0.74,
            i + Math.sin(o) * c,
          ];
        },
        (s, a) => (a < 0.12 || a > 0.88 ? Oe(e, 0.4) : e),
        { closeU: !0 },
      );
      for (let s of [-1, 1])
        r.lathe({
          x: t,
          y: n + s * 0.37 - 0.03,
          z: i,
          n: 14,
          col: Z.woodDark,
          hard: !0,
          prof: [
            [0.001, 0],
            [0.16, 0],
            [0.16, 0.06],
            [0.001, 0.06],
          ],
        });
      (r.tube(
        3,
        5,
        (s) => [t, n + 0.4 + s * 0.5, i],
        () => 0.012,
        Z.woodDark,
      ),
        r.tube(
          3,
          6,
          (s) => [t, n - 0.4 - s * 0.34, i],
          (s) => 0.02 + 0.02 * s,
          Z.redDark,
        ));
    }
    return r;
  }
  function au(
    r,
    {
      x: e = 0,
      y: t = 0,
      z: n = 0,
      s: i = 1,
      seed: s = 3,
      col: a = Z.wood,
      spread: o = 1,
    } = {},
  ) {
    let c = kt(s),
      l = [],
      h = (u, d, p, f, g) => {
        let m = [(c() - 0.5) * 0.9, 0.25 + c() * 0.3, (c() - 0.5) * 0.9],
          v = (M) => [
            u[0] + (d[0] * M + m[0] * M * M * 0.5) * p,
            u[1] + (d[1] * M + m[1] * M * M * 0.35) * p,
            u[2] + (d[2] * M + m[2] * M * M * 0.5) * p,
          ];
        r.tube(
          g > 1 ? 7 : 4,
          g > 1 ? 9 : 5,
          v,
          (M) =>
            f *
            (M > 0.99 ? 0.05 : J(1, g ? 0.5 : 0.22, M)) *
            (1 + 0.08 * Math.sin(M * 9 + f * 40)),
          a,
        );
        let x = v(1);
        if (g === 0) {
          l.push(x);
          return;
        }
        g === 1 && l.push(v(0.55));
        let y = g > 2 ? 4 : 3,
          _ = c() * 6.28;
        for (let M = 0; M < y; M++) {
          let b = _ + (M / y) * 6.28 + c() * 0.7,
            w = 0.25 + c() * 0.55;
          h(
            v(0.72 + 0.28 * (M / y)),
            [Math.cos(b) * 0.95 * o, w, Math.sin(b) * 0.95 * o],
            p * (0.62 + c() * 0.16),
            f * 0.56,
            g - 1,
          );
        }
      };
    return (
      r.at({ x: e, y: t, z: n, s: i }, () => {
        for (let u = 0; u < 7; u++) {
          let d = (u / 7) * 6.28 + c();
          r.tube(
            5,
            7,
            (p) => [
              Math.cos(d) * (0.22 + 0.85 * p * p),
              0.7 * (1 - p) * (1 - p) + 0.02,
              Math.sin(d) * (0.22 + 0.85 * p * p),
            ],
            (p) => J(0.2, 0.05, p),
            a,
          );
        }
        r.tube(
          8,
          14,
          (u) => [0.16 * Math.sin(u * 2.4), u * 1.9, 0.1 * Math.sin(u * 3)],
          (u, d) =>
            J(0.46, 0.33, u) * (1 + 0.14 * Math.sin(d * 6.283 * 5 + u * 2)),
          a,
        );
        for (let u = 0; u < 4; u++) {
          let d = u * 1.571 + 0.5 + c() * 0.5;
          h(
            [0.12, 1.7, 0],
            [Math.cos(d) * 0.8 * o, 0.62 + c() * 0.25, Math.sin(d) * 0.8 * o],
            1.75,
            0.2,
            2,
          );
        }
        for (let u = 0; u < 9; u++) {
          let d = l[Math.floor(c() * l.length)],
            p = 0.55 + c() * 0.3,
            f = 0.5 + c() * 1.1;
          r.tube(
            3,
            4,
            (g) => [
              d[0] * p + 0.05 * Math.sin(g * 5 + u),
              d[1] * p + 0.55 - g * f,
              d[2] * p,
            ],
            (g) => 0.018 * (1 - 0.6 * g),
            a,
          );
        }
      }),
      l.map(([u, d, p]) => [e + u * i, t + d * i, n + p * i])
    );
  }
  function Ap() {
    let r = new _t(),
      e = (h, u, d, p, f) => {
        let g = [h],
          m = h;
        for (; m < u - 1e-6;) {
          let v = f;
          for (let [x, y] of d) {
            let _ = Math.max(0, Math.abs(m - x) - y);
            v = Math.min(v, p + _ * 0.35);
          }
          ((m = Math.min(u, m + v)), g.push(m));
        }
        return g;
      },
      t = (h, u, d, p) => {
        let f = r.count,
          g = h.length;
        for (let m of u) for (let v of h) r.v(v, d, m, 0, 1, 0, p, 1);
        for (let m = 0; m < u.length - 1; m++)
          for (let v = 0; v < g - 1; v++) {
            let x = f + m * g + v;
            (r.tri(x, x + g, x + g + 1), r.tri(x, x + g + 1, x + 1));
          }
      };
    t(
      e(
        -46,
        46,
        [
          [0, 4],
          [-9, 1],
          [9, 1],
        ],
        0.55,
        6,
      ),
      e(4, 62, [[5.5, 3]], 0.4, 6),
      0,
      Z.pave,
    );
    for (let h of [
      [-46, -9.4],
      [9.4, 46],
    ])
      t(
        e(h[0], h[1], [[h[0] < 0 ? -9.4 : 9.4, 1]], 0.8, 6),
        [-8, -4, -1.5, 0.5, 2, 3, 4],
        0,
        Z.pave,
      );
    (t(
      e(
        -9.7,
        9.7,
        [
          [0, 2.4],
          [-9.5, 1],
          [9.5, 1],
        ],
        0.4,
        1,
      ),
      e(
        -26.5,
        -4.2,
        [
          [-13.5, 2.5],
          [-25.5, 1],
          [-4.5, 1],
        ],
        0.4,
        1,
      ),
      ct.y,
      Z.pave,
    ),
      r.box({
        y: 0,
        z: (oe.baseFront + oe.baseBack) / 2,
        w: oe.baseHalf * 2,
        h: oe.base - 0.12,
        d: oe.baseFront - oe.baseBack - 0.1,
        col: Z.wall,
        seg: 0.8,
        skip: "td",
      }),
      r.box({
        y: oe.base - 0.14,
        z: (oe.baseFront + oe.baseBack) / 2,
        w: oe.baseHalf * 2 + 0.1,
        h: 0.14,
        d: oe.baseFront - oe.baseBack,
        c: 0.03,
        col: Z.granite,
        seg: 0.45,
        skip: "d",
      }),
      pa(r, {
        n: oe.steps,
        y0: 0,
        y1: oe.base,
        zTop: oe.baseFront,
        tread: oe.tread,
        half: oe.stepHalf,
      }),
      pa(r, {
        n: 4,
        y0: ct.y,
        y1: oe.base,
        zTop: oe.baseBack,
        tread: 0.36,
        half: 2.6,
        dir: -1,
      }));
    let n = oe.base,
      i = oe.doorH,
      s = oe.doorHalf;
    for (let h of [-1, 1])
      r.box({
        x: h * (s + 0.15),
        y: n,
        z: 0.02,
        w: 0.3,
        h: i + 0.3,
        d: 0.42,
        c: 0.035,
        col: Z.granite,
        seg: 0.5,
      });
    r.box({
      y: n + i,
      z: 0.02,
      w: s * 2,
      h: 0.3,
      d: 0.42,
      c: 0.035,
      col: Z.granite,
      seg: 0.5,
    });
    for (let h of [-1, 1])
      r.at({ x: h * 0.62, y: n + i + 0.15, z: 0.22, rx: Math.PI / 2 }, () => {
        (r.lathe({
          n: 12,
          col: Z.redDark,
          hard: !0,
          prof: [
            [0.13, 0],
            [0.13, 0.15],
            [0.1, 0.19],
            [0.001, 0.19],
          ],
        }),
          r.lathe({
            y: 0.19,
            n: 12,
            col: Z.gold,
            gloss: 0.5,
            hard: !0,
            prof: [
              [0.075, 0],
              [0.06, 0.02],
              [0.001, 0.02],
            ],
          }));
      });
    (r.box({
      y: n,
      z: 0.02,
      w: s * 2,
      h: 0.26,
      d: 0.2,
      c: 0.025,
      col: Z.graniteDark,
      seg: 0.45,
    }),
      Tp(r, -(s + 0.3), 0.72),
      Tp(r, s + 0.3, 0.72),
      r.box({
        y: n + i + 0.3,
        z: -0.12,
        w: 5.2,
        h: 2.6,
        d: 0.3,
        col: Z.wall,
        seg: 0.6,
      }));
    for (let h of [-1, 1])
      Ho(
        r,
        Math.min(h * (s + 0.3), h * 2.35),
        Math.max(h * (s + 0.3), h * 2.35),
        0,
        n,
        n + 3.65,
      );
    for (let h of [-1, 1]) {
      let u = (p, f) => [Math.min(h * p, h * f), Math.max(h * p, h * f)],
        d = h * 4.05;
      for (let p of [-1, 1])
        r.box({
          x: d + p * 0.88,
          y: n,
          z: 0.22,
          w: 0.22,
          h: 2.75,
          d: 0.36,
          c: 0.03,
          col: Z.granite,
          seg: 0.6,
        });
      r.box({
        x: d,
        y: n + 2.6,
        z: 0.22,
        w: 1.98,
        h: 0.24,
        d: 0.36,
        c: 0.03,
        col: Z.granite,
        seg: 0.6,
      });
      for (let p of [-1, 1])
        r.box({
          x: d + p * 0.385,
          y: n + 0.02,
          z: 0.14,
          w: 0.755,
          h: 2.58,
          d: 0.08,
          col: Oe(Z.red, 0.82),
          seg: 0.6,
        });
      (r.box({
        x: d,
        y: n + 2.84,
        z: 0,
        w: 3.3,
        h: 1.75,
        d: 0.36,
        col: Z.wall,
        seg: 0.6,
      }),
        Ho(r, ...u(2.35, 3.06), 0.2, n, n + 2.84),
        Ho(r, ...u(5.04, 5.7), 0.2, n, n + 2.84),
        Ho(r, ...u(5.7, 9.15), 0.2, n, n + 3.6, { opening: !0 }),
        r.box({
          x: h * 7.4,
          y: n + 3.6,
          z: 0,
          w: 3.5,
          h: 1,
          d: 0.36,
          col: Z.wall,
          seg: 0.7,
        }),
        wp(r, sn.gate[h < 0 ? 1 : 2], h * 9.2, h, oe.base, -4.1, 3.5, 0.32),
        wp(r, sn.gate[0], h * 3.15, h, 6.2, -3.6, 3.6, 0.2));
    }
    for (let h of [-1, 1])
      (v1(r, h * oe.colC, oe.colZ, n, oe.colH, 0.5),
        Zn(r, h * oe.colS[0], oe.colZ, n, oe.colHs, 0.23),
        Zn(r, h * oe.colS[1], oe.colZ, n, oe.colHs, 0.21),
        Zn(r, h * oe.colC, -3.2, n, oe.colH, 0.22),
        Zn(r, h * oe.colS[0], -3.2, n, oe.colHs, 0.2));
    let a = n + oe.colH,
      o = n + oe.colHs;
    (r.box({
      y: a - 0.42,
      z: oe.colZ,
      w: oe.colC * 2 - 0.4,
      h: 0.34,
      d: 0.26,
      c: 0.03,
      col: Z.wood,
      seg: 0.7,
    }),
      r.box({
        y: a - 0.78,
        z: oe.colZ,
        w: oe.colC * 2 - 0.4,
        h: 0.2,
        d: 0.16,
        c: 0.03,
        col: Z.redDark,
        seg: 0.7,
      }),
      r.box({
        y: a + 0.62,
        z: oe.colZ,
        w: oe.colC * 2 + 1.5,
        h: 0.24,
        d: 0.26,
        c: 0.04,
        col: Z.wood,
        seg: 0.7,
      }),
      r.box({
        y: a - 0.62,
        z: -3.2,
        w: oe.colC * 2,
        h: 1.7,
        d: 0.2,
        col: Z.wood,
        seg: 0.7,
      }));
    for (let h of [-oe.colC, -0.8, 0.8, oe.colC])
      Vo(r, h, a, oe.colZ, 1, !0, Math.abs(h) < 1);
    for (let h of [-1, 1]) {
      (r.box({
        x: h * 5.5,
        y: o - 0.36,
        z: oe.colZ,
        w: 6,
        h: 0.3,
        d: 0.24,
        c: 0.03,
        col: Z.wood,
        seg: 0.8,
      }),
        r.box({
          x: h * 5.8,
          y: o + 0.62,
          z: oe.colZ,
          w: 6.6,
          h: 0.22,
          d: 0.24,
          c: 0.03,
          col: Z.wood,
          seg: 0.8,
        }));
      for (let u of [4.05, oe.colS[0], 7.1, oe.colS[1]])
        Vo(r, h * u, o, oe.colZ, 0.95, u === oe.colS[0] || u === oe.colS[1]);
      (r.box({
        x: h * oe.colC,
        y: a - 0.75,
        z: 1.6,
        w: 0.26,
        h: 0.36,
        d: 3,
        c: 0.05,
        col: Z.wood,
        seg: 0.8,
      }),
        r.box({
          x: h * oe.colS[0],
          y: o - 0.6,
          z: 1.7,
          w: 0.24,
          h: 0.34,
          d: 2.8,
          c: 0.05,
          col: Z.wood,
          seg: 0.8,
        }));
    }
    r.at({ y: a - 0.5, z: oe.colZ + 0.42, rx: 0.13 }, () => {
      r.box({ y: 0, w: 2.9, h: 1.04, d: 0.1, c: 0.02, col: Z.plaque });
      let h = Z.gold;
      (r.box({
        y: -0.04,
        z: 0.04,
        w: 3,
        h: 0.07,
        d: 0.09,
        c: 0.015,
        col: h,
        gloss: 0.45,
      }),
        r.box({
          y: 1.01,
          z: 0.04,
          w: 3,
          h: 0.07,
          d: 0.09,
          c: 0.015,
          col: h,
          gloss: 0.45,
        }));
      for (let u of [-1, 1])
        r.box({
          x: u * 1.465,
          y: 0,
          z: 0.04,
          w: 0.07,
          h: 1.04,
          d: 0.09,
          c: 0.015,
          col: h,
          gloss: 0.45,
        });
    });
    for (let h of [-1, 1])
      r.box({
        x: h * oe.colC,
        y: n + 0.98,
        z: oe.colZ + 0.27,
        w: 0.44,
        h: 2.62,
        d: 0.05,
        c: 0.012,
        col: Z.plaque,
        seg: 0.8,
      });
    (Sp(r, -3.95, 5.7, 0.3, 1, !0),
      Sp(r, 3.95, 5.7, -0.3, -1),
      sn.gate.forEach((h, u) => {
        (_r(r, h, { seed: 11 + u, tiles: 15 }), us(r, h));
      }));
    for (let h of [-1, 1])
      (r.box({
        x: h * 16.5,
        y: 0,
        z: -0.5,
        w: 14,
        h: 2.5,
        d: 0.4,
        col: Z.wall,
        seg: 1.4,
        skip: "d",
      }),
        r.sweep(
          10,
          (u) => ({ p: [h * 16.5 - 7 + 14 * u, 2.5, -0.5], w: 0.9, h: 0.14 }),
          Z.tile,
        ),
        r.sweep(
          10,
          (u) => ({ p: [h * 16.5 - 7 + 14 * u, 2.64, -0.5], w: 0.34, h: 0.2 }),
          Z.ridge,
        ));
    for (let h of [-1, 1]) {
      let u = h * 11.3;
      (r.box({
        x: h * 9.75,
        y: 0,
        z: -15.4,
        w: 0.5,
        h: ct.y + 0.3,
        d: 22,
        c: 0.03,
        col: Z.granite,
        seg: 0.9,
      }),
        r.box({
          x: h * 12.6,
          y: 0,
          z: -23.5,
          w: 0.3,
          h: 4.4,
          d: 38,
          col: Z.wall,
          seg: 1.4,
        }),
        r.quad(
          [h * 9.7, ct.y + 0.3, h > 0 ? -4.4 : -26.4],
          [h * 12.6, ct.y + 0.3, h > 0 ? -4.4 : -26.4],
          [h * 12.6, ct.y + 0.3, h > 0 ? -26.4 : -4.4],
          [h * 9.7, ct.y + 0.3, h > 0 ? -26.4 : -4.4],
          Z.pave,
          1,
        ));
      for (let g = 0; g < 6; g++)
        Zn(r, h * 9.95, -6.2 - g * 3.7, ct.y + 0.3, 2.9, 0.16);
      r.box({
        x: h * 9.95,
        y: ct.y + 3.1,
        z: -15.4,
        w: 0.2,
        h: 0.26,
        d: 21.4,
        col: Z.wood,
        seg: 1.2,
      });
      let d = (g) => J(5.1, 3.55, 1.25 * g - 0.25 * g * g),
        p = (g) => h * J(12.7, 8.9, g),
        f = 54;
      (r.grid(
        26,
        5,
        (g, m) => {
          let v = m;
          return [p(v), d(v), J(-26.4, -4.4, g)];
        },
        Z.tileUnder,
        { flip: h > 0 },
      ),
        r.grid(
          20,
          4,
          (g, m) => {
            let v = m;
            return [p(v), d(v) - 0.14, J(-26.4, -4.4, g)];
          },
          Z.wood,
          { flip: h < 0 },
        ));
      for (let g = 0; g <= f; g++)
        r.sweep(
          4,
          (m) => ({
            p: [
              p(h > 0 ? 1 - m : m),
              d(h > 0 ? 1 - m : m),
              J(-26.2, -4.6, g / f),
            ],
            w: 0.16,
            h: 0.09,
          }),
          g % 3 ? Z.tile : Z.tileWarm,
          { cap: !0 },
        );
      r.sweep(
        16,
        (g) => ({ p: [h * 12.7, 5.06, J(-26.5, -4.3, g)], w: 0.32, h: 0.34 }),
        Z.ridge,
        { side: [-1, 0, 0] },
      );
    }
    ou(r);
    let c = De.front;
    (r.box({
      y: 0,
      z: c - 5.5,
      w: De.half * 2,
      h: De.base,
      d: 11,
      c: 0.04,
      col: Z.granite,
      seg: 0.9,
      skip: "bd",
    }),
      pa(r, { n: 6, y0: ct.y, y1: De.base, zTop: c, tread: 0.34, half: 3.4 }));
    for (let h of [2.7, 6, 9.2])
      for (let u of [-1, 1])
        Zn(r, u * h, De.colZ, De.base, 4.2, h < 3 ? 0.3 : 0.25);
    (r.box({
      y: De.base + 3.85,
      z: De.colZ,
      w: 19,
      h: 0.4,
      d: 0.3,
      col: Z.wood,
      seg: 1,
    }),
      r.box({
        y: De.base + 4.6,
        z: De.colZ,
        w: 19.4,
        h: 0.3,
        d: 0.3,
        col: Z.wood,
        seg: 1,
      }));
    for (let h of [0, 1.35, 2.7, 4.35, 6, 7.6, 9.2])
      for (let u of h ? [-1, 1] : [1])
        Vo(
          r,
          u * h,
          De.base + 4.2,
          De.colZ,
          1,
          h === 2.7 || h === 6 || h === 9.2,
        );
    for (let h of [-1, 1])
      (r.box({
        x: h * 8,
        y: De.base,
        z: -30.4,
        w: 4.8,
        h: 6.5,
        d: 0.3,
        col: Z.wall,
        seg: 1,
      }),
        r.box({
          x: h * 10.2,
          y: De.base,
          z: -35.5,
          w: 0.3,
          h: 5.9,
          d: 14.6,
          col: Z.wall,
          seg: 1.2,
        }));
    for (let h of [-1, 1])
      r.box({
        x: h * 4.9,
        y: De.base,
        z: -30.4,
        w: 1.7,
        h: 4,
        d: 0.12,
        col: Z.redDark,
        seg: 1,
      });
    (r.box({
      y: De.base + 4,
      z: -30.4,
      w: 11.6,
      h: 1.4,
      d: 0.25,
      col: Z.woodDark,
      seg: 1,
    }),
      r.box({
        y: De.base,
        z: -42.8,
        w: 20.4,
        h: 7,
        d: 0.3,
        col: Z.wall,
        seg: 1.5,
      }),
      cu(r),
      ma(r),
      lu(r));
    for (let h of [-1, 1])
      for (let u of [-33.6, -37.5]) Zn(r, h * 3.55, u, De.base, 5.5, 0.33);
    (_r(r, sn.hallLow[0], {
      pitch: 0.42,
      tiles: 7,
      r: 0.12,
      seed: 31,
      rafters: !1,
    }),
      r.box({
        y: De.base + 4.7,
        z: -28.5,
        w: 20,
        h: 1.9,
        d: 0.16,
        col: Z.woodDark,
        seg: 1,
      }),
      r.box({
        y: 7.6,
        z: -34.5,
        w: 13.4,
        h: 2.5,
        d: 9,
        col: Z.woodDark,
        seg: 1,
      }));
    for (let h = 0; h <= 8; h++)
      r.box({
        x: J(-6.6, 6.6, h / 8),
        y: 8,
        z: -29.96,
        w: 0.2,
        h: 1.9,
        d: 0.16,
        c: 0.03,
        col: Z.wood,
      });
    for (let h = 0; h < 8; h++)
      for (let u = 0; u < 5; u++)
        r.box({
          x: J(-6.6, 6.6, (h + 0.5) / 8) + (u - 2) * 0.27,
          y: 8.62,
          z: -29.97,
          w: 0.05,
          h: 0.78,
          d: 0.06,
          col: Z.wood,
          skip: "bd",
        });
    for (let [h, u] of [
      [8.5, 0.12],
      [9.4, 0.16],
    ])
      r.box({
        y: h,
        z: -29.93,
        w: 13.4,
        h: u,
        d: 0.14,
        c: 0.02,
        col: Z.wood,
        seg: 1.2,
      });
    for (let h = 0; h <= 8; h += 2)
      Vo(r, J(-6.6, 6.6, h / 8), 9.35, -29.8, 0.8, !1);
    (_r(r, sn.hall[0], {
      pitch: 0.42,
      tiles: 6,
      r: 0.12,
      seed: 32,
      rafters: !1,
    }),
      us(r, sn.hall[0], { body: 0.75, w: 0.4 }));
    for (let h of [-1, 1])
      r.sweep(
        12,
        (u) => {
          let d = sn.hallLow[0],
            p = J(0.35, 1, u),
            f = h * (d.w - 0.15);
          return {
            p: [f, Mt(d, f, p) + 0.02, $t(d, p)],
            w: 0.34,
            h: 0.36 + 0.25 * Math.max(0, u - 0.8) * 5,
          };
        },
        Z.ridge,
        { side: [-1, 0, 0] },
      );
    r.at({ y: De.base + 3.75, z: De.colZ + 0.45, rx: 0.13 }, () =>
      r.box({ w: 2.8, h: 0.95, d: 0.1, c: 0.02, col: Z.plaque }),
    );
    let l = au(r, {
      x: -14.2,
      y: 0,
      z: 8.2,
      s: 2.05,
      seed: 8,
      col: Oe(Z.wood, 0.8),
    });
    return { main: r, doorL: Ep(-1), doorR: Ep(1), lamp: x1(), leaves: l };
  }
  function ou(r) {
    let e = Qt;
    r.at({ x: e.x, y: e.y, z: e.z }, () => {
      (r.prism({ r0: 1.5, r1: 1.46, h: 0.16, col: Z.graniteDark, seg: 0.4 }),
        r.prism({
          y: 0.16,
          r0: 1.3,
          r1: 1.22,
          h: 0.14,
          col: Z.granite,
          seg: 0.4,
        }),
        r.prism({
          y: 0.3,
          r0: 1.05,
          r1: 1.05,
          h: 0.22,
          col: Z.granite,
          seg: 0.3,
        }),
        r.prism({
          y: 0.52,
          r0: 1.18,
          r1: 1.24,
          h: 0.13,
          col: Z.graniteDark,
          seg: 0.3,
        }));
      let t = 0.65;
      for (let n = 0; n < 3; n++) {
        let i = Math.PI / 2 + (n * Math.PI * 2) / 3,
          s = Math.cos(i),
          a = Math.sin(i);
        r.tube(
          8,
          10,
          (o) => {
            let c =
              J(0.46, 0.6, Math.sin(o * Math.PI * 0.5)) +
              0.06 * Math.max(0, o - 0.8) * 5;
            return [s * c, t + J(0.5, 0.03, o), a * c];
          },
          (o) =>
            J(0.16, 0.085, Math.sin(Math.min(1, o * 1.15) * Math.PI * 0.55)) +
            0.05 * Math.max(0, o - 0.82) * 5,
          Z.bronze,
          0.5,
        );
      }
      (r.lathe({
        y: t + 0.3,
        n: 40,
        col: Z.bronze,
        gloss: 0.5,
        prof: [
          [0.02, 0],
          [0.3, 0.02],
          [0.52, 0.1],
          [0.66, 0.24],
          [0.7, 0.4],
          [0.665, 0.53],
          [0.6, 0.6],
          [0.585, 0.68],
        ],
      }),
        r.lathe({
          y: t + 0.98,
          n: 40,
          col: Z.gold,
          gloss: 0.7,
          prof: [
            [0.585, 0],
            [0.62, 0.03],
            [0.7, 0.05],
            [0.715, 0.085],
            [0.7, 0.11],
            [0.6, 0.115],
            [0.575, 0.09],
          ],
        }),
        r.lathe({
          y: t + 0.9,
          n: 32,
          col: Oe(Z.bronze, 0.6),
          gloss: 0.1,
          prof: [
            [0.57, 0.19],
            [0.56, 0.05],
          ]
            .reverse()
            .map((n) => n),
        }),
        r.grid(
          32,
          5,
          (n, i) => {
            let s = -n * Math.PI * 2,
              a = (1 - i) * 0.572;
            return [
              Math.cos(s) * a,
              t +
                0.985 +
                0.045 * Math.cos(a * 2.6) +
                0.006 * Math.sin(s * 5 + a * 20),
              Math.sin(s) * a,
            ];
          },
          Z.ash,
          { closeU: !0 },
        ));
      for (let n of [-1, 1])
        r.tube(
          18,
          8,
          (i) => {
            let s = J(-0.25, Math.PI + 0.25, i);
            return [
              n * (0.62 + 0.19 * Math.sin(s) * 0.9 + 0.02),
              t + 0.98 + 0.42 * Math.sin(s) * 0.95 + 0.02,
              Math.cos(s) * 0.17,
            ];
          },
          () => 0.038,
          Z.bronze,
          0.55,
        );
      for (let n of [0.62, 0.8])
        r.lathe({
          y: t + n,
          n: 40,
          col: Z.bronze,
          gloss: 0.6,
          prof:
            n < 0.7
              ? [
                  [0.69, 0],
                  [0.715, 0.012],
                  [0.69, 0.024],
                ]
              : [
                  [0.668, 0],
                  [0.69, 0.012],
                  [0.66, 0.024],
                ],
        });
    });
  }
  var Oe,
    ci,
    Go,
    fa = Dt(() => {
      An();
      ga();
      Ki();
      ((Oe = (r, e) => [r[0] * e, r[1] * e, r[2] * e]),
        (ci = (r, e, t) => [
          J(r[0], e[0], t),
          J(r[1], e[1], t),
          J(r[2], e[2], t),
        ]));
      Go = [
        [-4.02, 3.5, 2.75],
        [4.02, 3.5, 2.75],
      ];
    });
  function y1(r) {
    let e = Math.hypot(...r);
    return r.map((t) => t / e);
  }
  function Rp(r, e, t, n, i, s) {
    let a = at.F;
    (r.prism({
      x: e,
      y: a,
      z: t,
      r0: i * 1.75,
      r1: i * 1.7,
      h: 0.14,
      col: be.graniteDark,
      seg: 0.4,
    }),
      r.lathe({
        x: e,
        y: a + 0.14,
        z: t,
        n: 20,
        col: be.granite,
        prof: [
          [i * 1.18, 0],
          [i * 1.52, 0.08],
          [i * 1.56, 0.2],
          [i * 1.4, 0.3],
          [i * 1.08, 0.36],
        ],
      }),
      r.grid(
        20,
        Math.round(n / 0.4),
        (o, c) => {
          let l = -o * Math.PI * 2;
          return [
            e + Math.cos(l) * i,
            a + 0.48 + c * (n - 0.48),
            t + Math.sin(l) * i,
          ];
        },
        s,
        { closeU: !0 },
      ));
  }
  function hu(r, e, t, n, i = 1, s = "x") {
    r.at({ x: e, y: t, z: n, ry: s === "x" ? 0 : Math.PI / 2 }, () => {
      (r.grid(
        20,
        8,
        (a, o) => {
          let c = -a * Math.PI * 2,
            l = o * Math.PI,
            h =
              Math.pow(Math.sin(J(0.12, 0.88, o) * Math.PI), 0.7) *
              (1 + 0.07 * Math.cos(a * Math.PI * 16));
          return [
            Math.cos(c) * 0.36 * i * h,
            (o - 0.35) * 0.72 * i,
            Math.sin(c) * 0.27 * i * h,
          ];
        },
        be.wood,
        { closeU: !0 },
      ),
        r.box({
          y: 0.42 * i,
          w: 0.44 * i,
          h: 0.13 * i,
          d: 0.36 * i,
          c: 0.02,
          col: Oe(be.wood, 0.85),
        }));
    });
  }
  function ma(r) {
    let [e, t, n] = at.seat,
      i = be.wood,
      s = Oe(be.wood, 1.25),
      a = Oe(be.wood, 0.8),
      o = t - 0.52;
    r.at({ x: e, z: n }, () => {
      for (let c of [-1, 1])
        for (let l of [-1, 1])
          r.box({
            x: c * 0.46,
            y: o,
            z: l * 0.32,
            w: 0.085,
            h: 0.46,
            d: 0.085,
            c: 0.014,
            col: i,
          });
      for (let c of [-1, 1])
        r.box({
          y: o + 0.08,
          z: c * 0.32,
          w: 0.86,
          h: 0.055,
          d: 0.05,
          c: 0.01,
          col: a,
        });
      for (let c of [-1, 1])
        r.box({
          x: c * 0.46,
          y: o + 0.08,
          w: 0.05,
          h: 0.055,
          d: 0.6,
          c: 0.01,
          col: a,
        });
      (r.box({
        y: t - 0.075,
        w: 1.1,
        h: 0.075,
        d: 0.84,
        c: 0.022,
        col: s,
        seg: 0.12,
      }),
        r.grid(
          14,
          12,
          (c, l) => {
            let h = c * 2 - 1,
              u = l * 2 - 1,
              d =
                Math.min(
                  1,
                  Math.pow(Math.max(0, 1 - Math.pow(Math.abs(h), 7)), 0.5),
                ) *
                Math.min(
                  1,
                  Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 7)), 0.5),
                );
            return [
              h * 0.44,
              t + 0.075 * d - 0.026 * Math.exp(-(h * h + u * u) * 3),
              -u * 0.33,
            ];
          },
          ci(be.red, be.wood, 0.25),
        ));
      for (let c of [-1, 1]) {
        (r.box({
          x: c * 0.5,
          y: t,
          z: 0.3,
          w: 0.07,
          h: 0.3,
          d: 0.07,
          c: 0.014,
          col: i,
        }),
          r.box({
            x: c * 0.5,
            y: t,
            z: -0.34,
            w: 0.08,
            h: 0.98,
            d: 0.08,
            c: 0.016,
            col: i,
          }),
          r.sweep(
            10,
            (l) => ({
              p: [
                c * (0.5 + 0.015 * Math.sin(l * 3.1)),
                t +
                  0.3 +
                  0.045 * Math.pow(1 - l, 2) -
                  0.02 * Math.sin(l * Math.PI),
                J(0.42, -0.34, l),
              ],
              w: 0.085,
              h: 0.055,
            }),
            s,
            { side: [1, 0, 0] },
          ));
        for (let l = 0; l < 3; l++)
          r.box({
            x: c * 0.5,
            y: t,
            z: J(0.14, -0.18, l / 2),
            w: 0.028,
            h: 0.3,
            d: 0.028,
            col: a,
          });
      }
      r.box({
        y: t + 0.03,
        z: -0.35,
        w: 0.36,
        h: 0.86,
        d: 0.035,
        c: 0.01,
        col: s,
        seg: 0.2,
      });
      for (let c of [-1, 1])
        r.box({
          x: c * 0.33,
          y: t + 0.03,
          z: -0.35,
          w: 0.03,
          h: 0.86,
          d: 0.03,
          col: a,
        });
      (r.sweep(
        16,
        (c) => {
          let l = c * 2 - 1;
          return {
            p: [l * 0.68, t + 0.9 + 0.12 * Math.pow(Math.abs(l), 2.4), -0.35],
            w: J(0.075, 0.05, Math.abs(l)),
            h: J(0.105, 0.05, Math.pow(Math.abs(l), 2)),
          };
        },
        s,
      ),
        r.box({ y: o, z: 0.72, w: 0.8, h: 0.13, d: 0.32, c: 0.02, col: i }));
    });
  }
  function lu(r) {
    let { F: e } = at,
      t = -38.5,
      n = e + 1.04;
    (r.sweep(
      20,
      (i) => {
        let s = i * 2 - 1,
          a = Math.pow(Math.max(0, Math.abs(s) - 0.82) / 0.18, 1.7);
        return {
          p: [s * 2.45, n - 0.085 + 0.2 * a, t],
          w: 0.62,
          h: 0.085 - 0.03 * a,
        };
      },
      Oe(be.wood, 1.1),
    ),
      r.box({
        y: n - 0.29,
        z: t + 0.25,
        w: 4,
        h: 0.2,
        d: 0.045,
        c: 0.012,
        col: be.wood,
        seg: 0.4,
      }),
      r.box({
        y: n - 0.29,
        z: t - 0.25,
        w: 4,
        h: 0.2,
        d: 0.045,
        col: be.wood,
      }));
    for (let i of [-1, 1]) {
      for (let s of [-1, 1])
        r.box({
          x: i * 1.9,
          y: e,
          z: t + s * 0.23,
          w: 0.12,
          h: 0.96,
          d: 0.1,
          c: 0.016,
          col: be.wood,
          seg: 0.4,
        });
      (r.box({
        x: i * 1.9,
        y: e + 0.2,
        z: t,
        w: 0.06,
        h: 0.5,
        d: 0.4,
        col: Oe(be.wood, 0.8),
      }),
        r.box({
          x: i * 1.9,
          y: e,
          z: t,
          w: 0.16,
          h: 0.08,
          d: 0.68,
          c: 0.015,
          col: be.wood,
        }),
        r.box({
          x: i * 1.3,
          y: n - 0.38,
          z: t + 0.25,
          w: 1.1,
          h: 0.1,
          d: 0.04,
          c: 0.012,
          col: Oe(be.wood, 0.85),
        }));
    }
    (r.lathe({
      y: n,
      z: t,
      x: -0.52,
      n: 20,
      col: be.bronze,
      gloss: 0.5,
      prof: [
        [0.05, 0],
        [0.09, 0.01],
        [0.115, 0.05],
        [0.12, 0.09],
        [0.1, 0.12],
        [0.115, 0.14],
        [0.1, 0.142],
        [0.09, 0.12],
      ],
    }),
      r.lathe({
        y: n,
        z: t + 0.06,
        x: 0.5,
        n: 18,
        col: Oe(be.granite, 1.15),
        gloss: 0.25,
        prof: [
          [0.03, 0],
          [0.036, 0.012],
          [0.05, 0.04],
          [0.056, 0.09],
          [0.053, 0.09],
          [0.047, 0.05],
        ],
      }));
    for (let [i, s, a] of at.lamps)
      r.lathe({
        x: i,
        y: n,
        z: a,
        n: 16,
        col: be.bronze,
        gloss: 0.45,
        prof: [
          [0.085, 0],
          [0.09, 0.015],
          [0.04, 0.035],
          [0.022, 0.08],
          [0.022, 0.17],
          [0.04, 0.2],
          [0.095, 0.24],
          [0.1, 0.262],
          [0.09, 0.26],
          [0.03, 0.235],
        ],
      });
  }
  function cu(r) {
    let { F: e, back: t } = at,
      n = -41.55;
    (r.box({
      y: e,
      z: -41,
      w: 6.4,
      h: 0.4,
      d: 2.9,
      c: 0.035,
      col: be.granite,
      seg: 0.35,
      skip: "d",
    }),
      r.box({
        y: e + 0.4,
        z: -41.05,
        w: 4.9,
        h: 0.36,
        d: 2.55,
        c: 0.035,
        col: Oe(be.granite, 0.93),
        seg: 0.3,
        skip: "d",
      }));
    let i = e + 0.76;
    for (let d = 0; d < 3; d++) {
      let p = 4.3 - d * 0.52,
        f = 4.35 - d * 0.3,
        g = -41 - d * 0.42,
        m = 0.17 - d * 0.02,
        v = Oe(be.wood, 1.05 - d * 0.14);
      for (let x of [-1, 1])
        r.box({
          x: x * (p / 2 - m / 2),
          y: i,
          z: g,
          w: m,
          h: f,
          d: 0.15,
          c: 0.02,
          col: v,
          seg: 0.35,
        });
      if (
        (r.box({
          y: i + f - 0.06,
          z: g,
          w: p + (d ? 0 : 0.1),
          h: 0.2,
          d: 0.17,
          c: 0.025,
          col: v,
          seg: 0.35,
        }),
        d)
      )
        for (let x of [-1, 1])
          r.at({ x: x * (p / 2 - m), y: i + f - 0.06, z: g }, () => {
            let y = [[0, 0]];
            for (let _ = 0; _ <= 7; _++) {
              let M = ((_ / 7) * Math.PI) / 2;
              y.push([
                -x * 0.62 * (1 - Math.sin(M)),
                -0.55 * (1 - Math.cos(M)),
              ]);
            }
            r.slab({
              pts: x > 0 ? y : y.slice().reverse(),
              z0: -0.03,
              z1: 0.03,
              col: Oe(v, 0.9),
              center: [-x * 0.1, -0.08],
            });
          });
    }
    let s = -41,
      a = i + 4.29,
      o = 2.15,
      c = Oe(be.wood, 1.12),
      l = Oe(be.wood, 0.82);
    for (let d = -4; d <= 4; d++) {
      let p = d * 0.5;
      (r.box({
        x: p,
        y: a + 0.2,
        z: s + 0.05,
        w: 0.15,
        h: 0.08,
        d: 0.18,
        c: 0.015,
        col: c,
      }),
        r.box({
          x: p,
          y: a + 0.28,
          z: s + 0.09,
          w: 0.32,
          h: 0.07,
          d: 0.22,
          c: 0.015,
          col: l,
        }));
    }
    (r.box({
      y: a + 0.35,
      z: s + 0.08,
      w: 4.55,
      h: 0.1,
      d: 0.32,
      c: 0.02,
      col: c,
      seg: 0.4,
    }),
      r.box({
        y: a + 0.45,
        z: s + 0.1,
        w: 4.68,
        h: 0.035,
        d: 0.36,
        col: be.gold,
        gloss: 0.4,
        seg: 0.5,
      }));
    let h = uu,
      u = 60;
    for (let [d, p] of [
      [0.028, !1],
      [-0.028, !0],
    ])
      r.grid(
        u,
        3,
        (f, g) => {
          let m = J(-o + 0.16, o - 0.16, f);
          return [m, a - h(m) * (1 - g), s + 0.02 + d];
        },
        (f, g) => Oe(c, 0.82 + 0.22 * g),
        { flip: p },
      );
    r.sweep(
      u,
      (d) => {
        let p = J(-o + 0.16, o - 0.16, d);
        return { p: [p, a - h(p) - 0.02, s + 0.02], w: 0.085, h: 0.035 };
      },
      be.gold,
      { gloss: 0.35 },
    );
    for (let d = 0; d < 11; d++) {
      let p = J(-1.75, 1.75, d / 10),
        f = h(p) - 0.16;
      f > 0.1 &&
        r.box({
          x: p,
          y: a - f - 0.05,
          z: s + 0.055,
          w: 0.2,
          h: f - 0.03,
          d: 0.02,
          c: 0.006,
          col: l,
        });
    }
    for (let d of [-1.2, -0.42, 0.42, 1.2]) {
      let p = Math.abs(d) > 1 ? 0.62 : 0.42;
      (r.box({
        x: d,
        y: a - p,
        z: s + 0.1,
        w: 0.09,
        h: p,
        d: 0.09,
        c: 0.015,
        col: c,
      }),
        r.lathe({
          x: d,
          y: a - p - 0.2,
          z: s + 0.1,
          n: 12,
          col: c,
          prof: [
            [0.008, 0],
            [0.05, 0.03],
            [0.078, 0.08],
            [0.062, 0.13],
            [0.04, 0.15],
            [0.058, 0.175],
            [0.05, 0.21],
          ],
        }));
    }
    (r.box({
      y: i,
      z: t + 0.12,
      w: 4,
      h: 4.5,
      d: 0.08,
      col: Oe(ci(be.wood, be.granite, 0.45), 0.95),
      seg: 0.3,
    }),
      r.at({ y: i + 2.45, z: t + 0.17, rx: Math.PI / 2 }, () =>
        r.lathe({
          n: 56,
          col: be.gold,
          prof: [
            [1, 0],
            [1, 0.03],
            [1.04, 0.036],
            [1.09, 0.03],
            [1.09, 0],
          ].reverse(),
        }),
      ));
    for (let d of [-1, 1])
      (r.box({
        x: d * 3.05,
        y: e,
        z: t + 0.15,
        w: 1.9,
        h: 5.4,
        d: 0.1,
        col: be.wall,
        seg: 0.6,
      }),
        r.box({
          x: d * 3.05,
          y: e + 1.1,
          z: t + 0.22,
          w: 1.5,
          h: 3.2,
          d: 0.05,
          c: 0.02,
          col: Oe(be.wall, 0.93),
          seg: 0.6,
        }));
  }
  function Lp() {
    let r = new _t(),
      { F: e, half: t, back: n, sill: i, front: s } = at,
      a = [],
      o = [];
    for (let _ = -t; _ <= t + 0.01; _ += Math.abs(_) < 4 ? 0.36 : 0.8)
      a.push(Math.min(_, t));
    a[a.length - 1] < t && a.push(t);
    for (let _ = -26; _ > n; _ -= _ < -33 ? 0.34 : 0.6) o.push(_);
    o.push(n);
    let c = r.count;
    for (let _ of o)
      for (let M of a) r.v(M, e, _, 0, 1, 0, ci(be.pave, be.brick, 0.35), 1);
    for (let _ = 0; _ < o.length - 1; _++)
      for (let M = 0; M < a.length - 1; M++) {
        let b = c + _ * a.length + M;
        (r.tri(b, b + 1, b + a.length + 1),
          r.tri(b, b + a.length + 1, b + a.length));
      }
    for (let _ of [-1, 1]) {
      r.box({
        x: _ * (t + 0.15),
        y: e,
        z: (i + n) / 2,
        w: 0.3,
        h: 8.2,
        d: i - n,
        col: be.wall,
        seg: 0.7,
        skip: "bd",
      });
      for (let M = 0; M < 3; M++) {
        let b = -32.6 - M * 3.6;
        (r.box({
          x: _ * (t - 0.02),
          y: e + 0.5,
          z: b,
          w: 0.08,
          h: 2.5,
          d: 2.5,
          c: 0.025,
          col: Oe(be.wall, 0.94),
          seg: 0.7,
        }),
          r.box({
            x: _ * (t - 0.02),
            y: e + 3.3,
            z: b,
            w: 0.1,
            h: 1.7,
            d: 2.5,
            c: 0.025,
            col: Oe(be.wall, 1.05),
            seg: 0.7,
          }));
      }
      (r.box({
        x: _ * 7,
        y: e,
        z: i,
        w: 5.8,
        h: 7,
        d: 0.25,
        col: be.wall,
        seg: 0.7,
      }),
        r.box({
          x: _ * 4,
          y: e,
          z: i,
          w: 0.24,
          h: 4.2,
          d: 0.3,
          c: 0.03,
          col: be.wood,
          seg: 0.6,
        }));
    }
    (r.box({
      y: e,
      z: n - 0.1,
      w: t * 2,
      h: 8.4,
      d: 0.2,
      col: be.wall,
      seg: 0.7,
      skip: "bd",
    }),
      r.box({
        y: e + 4.2,
        z: i,
        w: 8.2,
        h: 3.6,
        d: 0.25,
        col: be.woodDark,
        seg: 0.8,
      }),
      r.box({
        y: e,
        z: i,
        w: 7.8,
        h: 0.24,
        d: 0.18,
        c: 0.025,
        col: be.graniteDark,
        seg: 0.4,
      }));
    let l = [-33.6, -37.5];
    for (let _ of [-1, 1]) {
      for (let M of l)
        Rp(
          r,
          _ * 3.55,
          M,
          pn(M) - e - 0.7,
          0.33,
          Oe(ci(be.granite, be.wood, 0.45), 0.74),
        );
      for (let M of [...l, -41.6])
        Rp(
          r,
          _ * 7.1,
          M,
          pn(M) - e - 0.7,
          0.27,
          Oe(ci(be.granite, be.wood, 0.45), 0.7),
        );
    }
    for (let _ of l) {
      let M = e + 5;
      r.sweep(
        14,
        (b) => {
          let w = b * 2 - 1;
          return { p: [w * 3.4, M + 0.1 * (1 - w * w), _], w: 0.36, h: 0.48 };
        },
        be.wood,
      );
      for (let b of [-1, 1])
        (hu(r, b * 1.75, M + 0.86, _, 1.05),
          r.box({
            x: b * 5.3,
            y: M - 0.2,
            z: _,
            w: 3,
            h: 0.4,
            d: 0.3,
            c: 0.05,
            col: be.wood,
            seg: 0.7,
          }),
          hu(r, b * 5.3, M + 0.46, _, 0.8));
      (r.sweep(
        10,
        (b) => {
          let w = b * 2 - 1;
          return {
            p: [w * 2.3, M + 1.34 + 0.06 * (1 - w * w), _],
            w: 0.3,
            h: 0.36,
          };
        },
        be.wood,
      ),
        hu(r, 0, M + 2.06, _, 0.9),
        r.box({
          y: M + 2.5,
          z: _,
          w: 1.9,
          h: 0.26,
          d: 0.24,
          c: 0.04,
          col: be.wood,
        }));
    }
    for (let _ of [-1, 1])
      (r.box({
        x: _ * 3.55,
        y: e + 4.55,
        z: -36.2,
        w: 0.28,
        h: 0.4,
        d: 12.4,
        c: 0.05,
        col: be.wood,
        seg: 0.8,
      }),
        r.box({
          x: _ * 7.1,
          y: e + 4.5,
          z: -36.2,
          w: 0.24,
          h: 0.34,
          d: 12.4,
          col: be.wood,
          seg: 0.9,
        }));
    let h = at.seat,
      u = at.beam,
      d = (at.hole.y - h[1]) / u[1],
      p = h[0] + u[0] * d,
      f = h[2] + u[2] * d,
      g = (_, M) =>
        _ > p - 0.62 && _ < p + 0.62 && M > f - 0.62 && M < f + 0.62,
      m = [],
      v = [],
      x = (_, M, b, w) => {
        for (let C = 0; C < b; C++) w.push(J(_, M, C / b));
      };
    (x(-t - 0.2, p - 0.62, 16, m),
      x(p - 0.62, p + 0.62, 4, m),
      x(p + 0.62, t + 0.2, 7, m),
      m.push(t + 0.2),
      x(n - 0.2, f - 0.62, 5, v),
      x(f - 0.62, f + 0.62, 4, v),
      x(f + 0.62, -36, 4, v),
      x(-36, i + 0.4, 9, v),
      v.push(i + 0.4));
    for (let [_, M] of [
      [0, 1],
      [0.25, -1],
    ])
      for (let b = 0; b < v.length - 1; b++)
        for (let w = 0; w < m.length - 1; w++) {
          if (g((m[w] + m[w + 1]) / 2, (v[b] + v[b + 1]) / 2)) continue;
          let C = [
            [m[w], pn(v[b]) + _, v[b]],
            [m[w + 1], pn(v[b]) + _, v[b]],
            [m[w + 1], pn(v[b + 1]) + _, v[b + 1]],
            [m[w], pn(v[b + 1]) + _, v[b + 1]],
          ];
          (M < 0 && C.reverse(), r.quad(...C, be.wood));
        }
    for (let [_, M, b, w] of [
      [p - 0.66, f, 0.1, 1.4],
      [p + 0.66, f, 0.1, 1.4],
      [p, f - 0.66, 1.4, 0.1],
      [p, f + 0.66, 1.4, 0.1],
    ])
      r.box({ x: _, y: pn(M) - 0.16, z: M, w: b, h: 0.55, d: w, col: be.wood });
    for (let _ = 0; _ <= 34; _++) {
      let M = J(-t, t, _ / 34);
      Math.abs(M - p) < 0.7 ||
        r.sweep(
          6,
          (b) => {
            let w = J(i, n, b);
            return { p: [M, pn(w) - 0.12, w], w: 0.1, h: 0.12 };
          },
          Oe(be.wood, 0.9),
          { side: [1, 0, 0] },
        );
    }
    for (let _ of [-32, -34, -36, -38, -40])
      r.box({
        y: pn(_) - 0.42,
        z: _,
        w: t * 2,
        h: 0.28,
        d: 0.26,
        col: be.wood,
        seg: 0.9,
        skip: "lr",
      });
    (r.at({ y: e + 5.35, z: -40.4, rx: 0.16 }, () => {
      r.box({ w: 2.7, h: 0.92, d: 0.09, c: 0.018, col: be.plaque });
      for (let _ of [0, 1])
        r.box({
          y: _ * 0.92 - 0.03,
          z: 0.03,
          w: 2.78,
          h: 0.06,
          d: 0.08,
          c: 0.012,
          col: be.gold,
          gloss: 0.4,
        });
      for (let _ of [-1, 1])
        r.box({
          x: _ * 1.36,
          z: 0.03,
          w: 0.06,
          h: 0.92,
          d: 0.08,
          c: 0.012,
          col: be.gold,
          gloss: 0.4,
        });
    }),
      cu(r),
      ma(r),
      lu(r),
      r.at({ y: e, z: -35.3 }, () =>
        r.lathe({
          n: 34,
          col: Oe(ci(be.red, be.paper, 0.22), 0.8),
          prof: [
            [0.4, 0],
            [0.46, 0.03],
            [0.475, 0.09],
            [0.45, 0.14],
            [0.38, 0.165],
            [0.2, 0.15],
            [0.001, 0.145],
          ],
        }),
      ));
    let y = new _t();
    return (
      y.quad(
        [-30, 0.35, 4],
        [30, 0.35, 4],
        [30, 0.35, -26],
        [-30, 0.35, -26],
        be.pave,
      ),
      y.box({ y: 0.35, z: -4, w: 20, h: 7, d: 1, col: be.wall }),
      y.box({ y: 5.4, z: -28.3, w: 21, h: 0.3, d: 4.4, col: be.wood }),
      {
        occluders: [r, y],
        targets: [r],
        main: r,
        hole: { x: p, y: pn(f), z: f },
      }
    );
  }
  var be,
    at,
    Cp,
    _1,
    pn,
    uu,
    ga = Dt(() => {
      An();
      Ki();
      fa();
      ((be = {
        ...Z,
        wood: Z.wood.map((r) => r * 1.45),
        woodDark: Z.woodDark.map((r) => r * 1.7),
      }),
        (at = {
          F: 1.35,
          front: -29,
          sill: -30.4,
          back: -42.6,
          half: 9.9,
          seat: [0, 2.63, -40.35],
          beam: y1([0.6, 1, 0.3]),
          hole: { y: 9.35 },
          lamps: [
            [-1.72, 2.72, -38.5],
            [1.72, 2.72, -38.5],
          ],
        }));
      ((Cp = { z: -36, y: 11.2 }),
        (_1 = { y: 7.3 }),
        (pn = (r) => {
          let e = st(Math.abs(r - Cp.z) / 7.2, 0, 1);
          return J(Cp.y, _1.y, 1.2 * e - 0.2 * e * e);
        }));
      uu = (r) => {
        let e = Math.abs(r);
        return (
          0.24 +
          0.075 * Math.abs(Math.cos(e * 4.03)) +
          1.25 * Math.pow(Math.max(0, e - 1.2) / 0.79, 1.5)
        );
      };
    });
  function du(r, e, { ridge: t = !0, body: n = 0.5 } = {}) {
    let i = [],
      s = r.cx - r.w,
      a = r.cx + r.w,
      o = r.only ? [r.only] : [-1, 1];
    (i.push(
      qe(40, (c) => {
        let l = J(s, a, c);
        return [l, Mt(r, l, 1), r.ze];
      }),
    ),
      i.push(
        qe(40, (c) => {
          let l = J(s, a, c);
          return [l, Mt(r, l, 1) - 0.27, r.ze];
        }),
      ));
    for (let c = 0; c <= e; c++) {
      let l = J(s, a, c / e);
      i.push(qe(10, (h) => [l, Mt(r, l, h) + 0.08, $t(r, h)]));
    }
    if (t) {
      for (let c of [0, n])
        i.push(
          qe(44, (l) => {
            let h = J(s, a, l);
            return [h, r.ridgeY + ua(r, h, 0) + c, r.zr];
          }),
        );
      for (let c of o)
        for (let l of [-1, 1])
          for (let h of [0, 1])
            i.push(
              qe(16, (u) => {
                let d = da(r, c, u);
                return [
                  d.x,
                  d.y + h * d.h * (n / 0.5),
                  r.zr + l * (0.07 + d.split),
                ];
              }),
            );
    }
    for (let c of o) {
      let l = r.cx + c * (r.w - 0.1);
      i.push(qe(12, (h) => [l, Mt(r, l, h * 0.76) + 0.36, $t(r, h * 0.76)]));
    }
    return i;
  }
  function Wo() {
    let r = [];
    r.push(
      ...du(sn.hall[0], 26, { body: 0.75 }),
      ...du(sn.hallLow[0], 34, { ridge: !1 }),
    );
    for (let t of [2.7, 6, 9.2])
      for (let n of [-1, 1]) {
        for (let i of [-1, 1])
          r.push(
            qe(10, (s) => [
              n * t + i * 0.27,
              J(De.base + 0.35, De.base + 4.2, s),
              De.colZ,
            ]),
          );
        r.push(
          Si(n * t, De.base + 0.3, De.colZ, 0.42, 14),
          Si(n * t, De.base + 0.05, De.colZ, 0.46, 14),
        );
      }
    for (let t of [3.85, 4.25, 4.6, 4.9])
      r.push(qe(24, (n) => [J(-9.5, 9.5, n), De.base + t, De.colZ]));
    for (let t = 0; t <= 8; t++) {
      let n = J(-6.6, 6.6, t / 8);
      r.push(qe(5, (i) => [n, J(8, 9.7, i), -29.9]));
    }
    for (let t of [8.5, 9.4])
      r.push(qe(20, (n) => [J(-6.7, 6.7, n), t, -29.9]));
    r.push(...Ji(0, 0, De.front - 5.5, De.half * 2, De.base, 11));
    for (let t = 0; t < 6; t++) {
      let n = De.base - (t * (De.base - ct.y)) / 6,
        i = De.front + 0.34 * t;
      r.push(qe(8, (s) => [J(-3.4, 3.4, s), n, i]));
    }
    for (let t = 0; t < 3; t++) {
      let n = 4.3 - t * 0.52,
        i = 4.35 - t * 0.3,
        s = -41 - t * 0.42,
        a = at.F + 0.76;
      r.push(
        qe(12, (o) => [-n / 2, a + i * o, s]),
        qe(12, (o) => [J(-n / 2, n / 2, o), a + i, s]),
        qe(12, (o) => [n / 2, a + i * o, s]),
      );
    }
    {
      let t = at.F + 0.76 + 4.29,
        n = -40.98;
      r.push(
        qe(48, (i) => {
          let s = J(-1.99, 1.99, i);
          return [s, t - uu(s), n];
        }),
        ...Ji(0, t + 0.35, n + 0.06, 4.6, 0.13, 0.34),
      );
      for (let i of [-1.2, -0.42, 0.42, 1.2]) {
        let s = Math.abs(i) > 1 ? 0.62 : 0.42;
        r.push(
          [
            [i, t, n + 0.08],
            [i, t - s, n + 0.08],
          ],
          qe(12, (a) => [
            i + Math.sin(a * 6.2832) * 0.07,
            t - s - 0.1 - Math.cos(a * 6.2832) * 0.1,
            n + 0.08,
          ]),
        );
      }
    }
    r.push(...M1());
    let e = Qt.y + 0.65;
    for (let [t, n] of [
      [1.08, 0.715],
      [0.98, 0.6],
      [0.7, 0.7],
      [0.45, 0.6],
      [0.3, 0.3],
    ])
      r.push(Si(Qt.x, e + t, Qt.z, n));
    for (let t of [-1, 1])
      r.push(
        qe(14, (n) => {
          let i = J(-0.25, Math.PI + 0.25, n);
          return [
            t * (0.64 + 0.17 * Math.sin(i)),
            e + 1 + 0.4 * Math.sin(i),
            Qt.z + Math.cos(i) * 0.17,
          ];
        }),
      );
    for (let t = 0; t < 3; t++) {
      let n = Math.PI / 2 + t * 2.0944;
      r.push(
        qe(6, (i) => [
          Math.cos(n) * J(0.5, 0.64, i),
          e + J(0.5, 0, i),
          Qt.z + Math.sin(n) * J(0.5, 0.64, i),
        ]),
      );
    }
    for (let [t, n] of [
      [0, 1.5],
      [0.3, 1.2],
      [0.6, 1.2],
    ])
      r.push(Si(Qt.x, Qt.y + t, Qt.z, n, 8));
    return (
      r.forEach((t) => {
        t.w = t.w || 0.9;
      }),
      r
    );
  }
  function Pp() {
    let r = [],
      { F: e, sill: t, back: n, half: i } = at,
      s = (l, ...h) => {
        for (let u of h) ((u.w = l), r.push(u));
      };
    for (let l of [-1, 1])
      for (let [h, u, d] of [
        [3.55, 0.33, [-33.6, -37.5]],
        [7.1, 0.27, [-33.6, -37.5, -41.6]],
      ])
        for (let p of d) {
          let f = pn(p) - e - 0.7;
          for (let g of [-1, 1])
            s(
              1,
              qe(12, (m) => [l * h + g * u, e + 0.45 + m * (f - 0.45), p]),
            );
          s(
            0.8,
            Si(l * h, e + 0.02, p, u * 1.7, 8),
            Si(l * h, e + 0.3, p, u * 1.5, 18),
            Si(l * h, e + f, p, u, 18),
          );
        }
    for (let l of [-33.6, -37.5]) {
      let h = e + 5;
      for (let u of [0.18, -0.18]) {
        for (let d of [0, 0.48])
          s(
            1,
            qe(18, (p) => {
              let f = p * 2 - 1;
              return [f * 3.4, h + d + 0.1 * (1 - f * f), l + u];
            }),
          );
        for (let d of [0, 0.36])
          s(
            0.9,
            qe(12, (p) => {
              let f = p * 2 - 1;
              return [f * 2.3, h + 1.34 + d + 0.06 * (1 - f * f), l + u * 0.85];
            }),
          );
      }
      for (let [u, d, p] of [
        [-1.75, 0.86, 1.05],
        [1.75, 0.86, 1.05],
        [0, 2.06, 0.9],
        [-5.3, 0.46, 0.8],
        [5.3, 0.46, 0.8],
      ])
        for (let f of [1, 0.5])
          s(
            f * 0.8,
            qe(20, (g) => [
              u + Math.cos(g * 6.2832) * 0.36 * p * f,
              h + d + 0.05 + Math.sin(g * 6.2832) * 0.32 * p,
              l,
            ]),
          );
      s(0.8, ...Ji(0, h + 2.5, l, 1.9, 0.26, 0.24));
      for (let u of [-1, 1]) s(0.8, ...Ji(u * 5.3, h - 0.2, l, 3, 0.4, 0.3));
    }
    for (let l of [-1, 1])
      for (let h of [0, 0.4])
        s(
          0.8,
          qe(14, (u) => [l * 3.55, e + 4.55 + h, J(t, n, u)]),
          qe(14, (u) => [l * 7.1, e + 4.5 + h * 0.85, J(t, n, u)]),
        );
    for (let l = 0; l <= 12; l++) {
      let h = J(-i, i, l / 12);
      s(
        0.5,
        qe(18, (u) => {
          let d = J(t, n, u);
          return [h, pn(d) - 0.12, d];
        }),
      );
    }
    for (let l of [-32, -34, -36, -38, -40])
      s(
        l === -36 ? 1 : 0.6,
        qe(20, (h) => [J(-i, i, h), pn(l) - 0.42, l]),
      );
    for (let l of [-1, 1]) {
      for (let h of [t, n])
        s(
          0.9,
          qe(10, (u) => [l * i, J(e, pn(h), u), h]),
        );
      s(
        0.9,
        qe(12, (h) => [l * i, e, J(t, n, h)]),
        qe(10, (h) => [l * 3.88, J(e, e + 4.2, h), t]),
        qe(10, (h) => [l * 4.12, J(e, e + 4.2, h), t]),
      );
    }
    s(
      0.9,
      qe(20, (l) => [J(-i, i, l), e, n]),
    );
    for (let l of [4.2, 4.45])
      s(
        0.9,
        qe(14, (h) => [J(-4.12, 4.12, h), e + l, t]),
      );
    (s(0.9, ...Ji(0, e, t, 7.8, 0.24, 0.18)),
      s(
        1.25,
        qe(72, (l) => [
          Math.cos(l * 6.2832) * 1.045,
          e + 0.76 + 2.45 + Math.sin(l * 6.2832) * 1.045,
          n + 0.21,
        ]),
      ),
      s(0.9, [
        [-1.35, e + 5.35, -40.33],
        [1.35, e + 5.35, -40.33],
        [1.35, e + 6.26, -40.18],
        [-1.35, e + 6.26, -40.18],
        [-1.35, e + 5.35, -40.33],
      ]),
      s(
        0.8,
        ...Ji(0, e, -41, 6.4, 0.4, 2.9),
        ...Ji(0, e + 0.4, -41.05, 4.9, 0.36, 2.55),
      ));
    let a = -38.5,
      o = e + 1.04,
      c = (l) => 0.2 * Math.pow(Math.max(0, Math.abs(l) - 0.82) / 0.18, 1.7);
    for (let l of [0.31, -0.31])
      for (let h of [0, -0.085])
        s(
          1,
          qe(28, (u) => {
            let d = u * 2 - 1;
            return [d * 2.45, o + h + c(d), a + l];
          }),
        );
    s(
      0.8,
      qe(8, (l) => [J(-2, 2, l), o - 0.29, a + 0.27]),
    );
    for (let l of [-1, 1])
      for (let h of [0.28, -0.28])
        for (let u of [-0.06, 0.06])
          s(0.8, [
            [l * 1.9 + u, e, a + h],
            [l * 1.9 + u, o - 0.1, a + h],
          ]);
    for (let [l, h, u] of at.lamps)
      s(0.8, Si(l, h - 0.14, u, 0.1, 14), [
        [l, o, u],
        [l, h - 0.16, u],
      ]);
    s(0.9, Si(0, e + 0.12, -35.3, 0.47, 36));
    for (let l = -4; l <= 4; l++)
      s(
        0.3,
        qe(10, (h) => [l * 2.2, e + 0.01, J(-26, n, h)]),
      );
    for (let l = 0; l <= 8; l++)
      s(
        0.3,
        qe(16, (h) => [J(-i, i, h), e + 0.01, -27 - l * 1.86]),
      );
    return r;
  }
  function M1() {
    let [r, e, t] = at.seat,
      n = [];
    n.push(...Ji(r, e - 0.07, t, 1.1, 0.07, 0.84));
    for (let i of [-1, 1]) {
      for (let s of [-1, 1])
        n.push([
          [r + i * 0.46, e - 0.52, t + s * 0.32],
          [r + i * 0.46, e - 0.07, t + s * 0.32],
        ]);
      n.push(
        [
          [r + i * 0.5, e, t - 0.34],
          [r + i * 0.5, e + 0.95, t - 0.34],
        ],
        qe(8, (s) => [r + i * 0.5, e + 0.33, t + J(0.42, -0.34, s)]),
        [
          [r + i * 0.5, e, t + 0.3],
          [r + i * 0.5, e + 0.33, t + 0.3],
        ],
        [
          [r + i * 0.18, e, t - 0.35],
          [r + i * 0.18, e + 0.92, t - 0.35],
        ],
      );
    }
    for (let i of [0, 0.1])
      n.push(
        qe(16, (s) => {
          let a = s * 2 - 1;
          return [
            r + a * 0.68,
            e + 0.9 + i + 0.12 * Math.pow(Math.abs(a), 2.4),
            t - 0.35,
          ];
        }),
      );
    return n;
  }
  function ds() {
    let r = [];
    for (let n of sn.gate) r.push(...du(n, n.id === "c" ? 22 : 20));
    let e = oe.base,
      t = (n, i, s, a) => [
        [n - s / 2, i],
        [n + s / 2, i],
        [n + s / 2, i + a],
        [n - s / 2, i + a],
        [n - s / 2, i],
      ];
    r.push(
      t(0, 0, oe.baseHalf * 2, oe.base),
      t(0, e, oe.doorHalf * 2, oe.doorH),
      t(0, e, oe.doorHalf * 2 + 0.6, oe.doorH + 0.3),
      [
        [0, e],
        [0, e + oe.doorH],
      ],
      t(0, e + oe.colH - 0.5, 2.9, 1.04),
    );
    for (let n of [-1, 1]) {
      for (let [i, s, a] of [
        [oe.colC, 0.5, oe.colH],
        [oe.colS[0], 0.46, oe.colHs],
        [oe.colS[1], 0.42, oe.colHs],
      ])
        r.push(t(n * i, e, s, a));
      r.push(t(n * 4.05, e, 1.54, 2.6), t(n * 7.1, e + 1.5, 1.35, 1.3));
      for (let i = 1; i < 5; i++) {
        let s = n * 7.1 + J(-0.67, 0.67, i / 5);
        r.push([
          [s, e + 1.5],
          [s, e + 2.8],
        ]);
      }
      r.push([
        [n * 9.2, e],
        [n * 9.2, e + 4.3],
      ]);
    }
    for (let n = 1; n < 6; n++)
      r.push([
        [-3, n * 0.15],
        [3, n * 0.15],
      ]);
    return r;
  }
  var qe,
    Ji,
    Si,
    va = Dt(() => {
      An();
      Ki();
      ga();
      ((qe = (r, e) => Array.from({ length: r + 1 }, (t, n) => e(n / r))),
        (Ji = (r, e, t, n, i, s) => {
          let a = r - n / 2,
            o = r + n / 2,
            c = t - s / 2,
            l = t + s / 2;
          return [
            [
              [a, e, l],
              [o, e, l],
              [o, e + i, l],
              [a, e + i, l],
              [a, e, l],
            ],
            [
              [a, e + i, l],
              [a, e + i, c],
              [o, e + i, c],
              [o, e + i, l],
            ],
          ];
        }),
        (Si = (r, e, t, n, i = 40) =>
          qe(i, (s) => [
            r + Math.cos(s * 6.2832) * n,
            e,
            t + Math.sin(s * 6.2832) * n,
          ])));
    });
  function ps(r) {
    let e = ((r % 12) + 12) % 12,
      t = (n) => n * n * (3 - 2 * n);
    return e < 4
      ? { k: t(e / 4), phase: "in", t: e }
      : e < 6
        ? { k: 1, phase: "hold", t: e - 4 }
        : { k: 1 - t((e - 6) / 6), phase: "out", t: e - 6 };
  }
  var dr = Dt(() => {
    hg();
  });
  var B0,
    Ph,
    ug = Dt(() => {
      ((B0 = (r) => {
        let e = Math.hypot(...r);
        return r.map((t) => t / e);
      }),
        (Ph = {
          dawn: {
            zen: [0.215, 0.262, 0.325],
            hor: [0.52, 0.505, 0.485],
            sunCol: [1.34, 0.98, 0.66],
            sunDir: B0([0.34, 0.17, -1]),
          },
          morning: {
            zen: [0.235, 0.385, 0.6],
            hor: [0.76, 0.745, 0.72],
            sunCol: [2.35, 1.66, 1.02],
            sunDir: B0([0.34, 0.24, -1]),
          },
          night: {
            zen: [0.003, 0.0045, 0.014],
            hor: [0.0085, 0.012, 0.033],
            sunCol: [0.02, 0.03, 0.07],
            sunDir: B0([-0.5, 0.35, -1]),
          },
        }));
    });
  function r_() {
    if (ri) return ri;
    let r = 128,
      e = new Uint8Array(r * r * 4),
      t = s_(42),
      n = [4, 8, 16].map((s) => ({
        n: s,
        a: Array.from({ length: s * s }, () => t()),
        b: Array.from({ length: s * s }, () => t()),
      })),
      i = (s, a, o, c) => {
        let l = (o / r) * a,
          h = (c / r) * a,
          u = Math.floor(l),
          d = Math.floor(h),
          p = l - u,
          f = h - d,
          g = p * p * (3 - 2 * p),
          m = f * f * (3 - 2 * f),
          v = (x, y) => s[(y % a) * a + (x % a)];
        return (
          (v(u, d) * (1 - g) + v(u + 1, d) * g) * (1 - m) +
          (v(u, d + 1) * (1 - g) + v(u + 1, d + 1) * g) * m
        );
      };
    for (let s = 0; s < r; s++)
      for (let a = 0; a < r; a++) {
        let o = 0,
          c = 0,
          l = 0.55;
        for (let d of n)
          ((o += l * i(d.a, d.n, a, s)),
            (c += l * i(d.b, d.n, a, s)),
            (l *= 0.55));
        let h = (s * r + a) * 4,
          u = 0.55 + 0.3025 + 0.166;
        ((e[h] = (255 * o) / u),
          (e[h + 1] = (255 * c) / u),
          (e[h + 2] = 128),
          (e[h + 3] = 255));
      }
    return (
      (ri = new bn(e, r, r)),
      (ri.wrapS = ri.wrapT = Hr),
      (ri.magFilter = Nt),
      (ri.minFilter = Ln),
      (ri.generateMipmaps = !0),
      (ri.needsUpdate = !0),
      (ri.userData = { shared: !0 }),
      ri
    );
  }
  function s_(r) {
    return () => {
      ((r |= 0), (r = (r + 1831565813) | 0));
      let e = Math.imul(r ^ (r >>> 15), 1 | r);
      return (
        (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
        ((e ^ (e >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function Qs(r) {
    let e = Ph[r];
    return {
      uTime: { value: 0 },
      uNoise: { value: r_() },
      uZen: { value: Ih(e.zen) },
      uHor: { value: Ih(e.hor) },
      uSunCol: { value: Ih(e.sunCol) },
      uSunDir: { value: Ih(e.sunDir).normalize() },
      uFogD: { value: 0.03 },
      uFogH: { value: 0.22 },
      uFogY: { value: 0 },
      uFogC: { value: 0.006 },
      uFogK: { value: 1 },
      uL0: { value: new T(1, 1, 1) },
      uL1: { value: new T(0, 0, 0) },
      uLMax: { value: new le(1, 1) },
      uReflK: { value: 1 },
      uMist: { value: Array.from({ length: 4 }, () => new je(0, 0, 1, 0)) },
      uLamps: { value: Array.from({ length: 8 }, () => new je(0, 0, 0, 0)) },
      uCourt: { value: new le(999, 999) },
      uNight: { value: 0 },
      uCut: { value: 0 },
    };
  }
  function dg(r, e, t, n) {
    let i = Ph[e],
      s = Ph[t],
      a = (o, c) => c.value.set(...i[o].map((l, h) => l + (s[o][h] - l) * n));
    (a("zen", r.uZen),
      a("hor", r.uHor),
      a("sunCol", r.uSunCol),
      a("sunDir", r.uSunDir),
      r.uSunDir.value.normalize());
  }
  function pr(r, { defines: e = {}, uniforms: t = {}, side: n = Zs } = {}) {
    let i = new zt({
      vertexShader: a_,
      fragmentShader: o_,
      uniforms: { ...r, ...t },
      defines: e,
      side: n,
    });
    return ((i.dithering = !0), i);
  }
  function Uh(r, { hills: e = !0, stars: t = !1 } = {}) {
    let n = new zt({
      side: hr,
      depthWrite: !1,
      uniforms: { ...r, uHillK: { value: e ? 1 : 0 } },
      vertexShader:
        "varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",
      fragmentShader: `precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec3 vD; uniform float uHillK;
#ifdef WORLD
uniform float uNight;
#endif
${Dh}
float ridge(float a, float s, float o){ return texture2D(uNoise, vec2(a * s + o, o)).r * 0.62 + texture2D(uNoise, vec2(a * s * 3.0 + o, o * 1.7 + 0.31)).g * 0.27 + texture2D(uNoise, vec2(a * s * 9.0, o + 0.63)).r * 0.11; }
void main(){
  vec3 d = normalize(vD);
  vec3 c = skyBase(d);
  float az = atan(d.x, -d.z);
  // 薄雲：橫向拉長
  #ifdef WORLD
  const float KA = 0.3183099, KB = 0.9549297; // 轉一圈剛好接回來，往南看才沒有接縫
  #else
  const float KA = 0.32, KB = 0.9;
  #endif
  float cl = texture2D(uNoise, vec2(az * KA + uTime * 0.0006, d.y * 1.9)).r * 0.6 + texture2D(uNoise, vec2(az * KB - uTime * 0.0004, d.y * 5.2 + 0.4)).g * 0.4;
  float band = smoothstep(0.03, 0.2, d.y) * smoothstep(0.75, 0.25, d.y);
  c = mix(c, c * 1.13 + uSunCol * 0.05, smoothstep(0.46, 0.74, cl) * band * 0.75);
  if (uHillK > 0.0) {
    vec3 hz = fogTint(d);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      #ifdef WORLD
      float RS = 0.1591549 * (fi + 1.0);
      #else
      float RS = 0.21 + fi * 0.13;
      #endif
      float h = mix(0.125, 0.045, fi / 2.0) * (0.35 + 1.15 * ridge(az, RS, 0.17 + fi * 0.29));
      float k = smoothstep(h + 0.0022, h - 0.0022, d.y);
      vec3 hc = mix(hz, uZen * 0.62, mix(0.20, 0.40, fi / 2.0));
      hc = mix(hc, hz, smoothstep(h * 0.95, 0.0, d.y) * 0.8);
      c = mix(c, hc, k * uHillK);
    }
  }
  #ifdef WORLD
  if (uNight > 0.01) { vec2 g = vec2(az * 38.0 * max(0.25, length(d.xz)), d.y * 52.0), id = floor(g), f = fract(g) - 0.5; float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(h * 91.7); c += vec3(0.75, 0.82, 1.0) * uNight * step(0.86, h) * (0.25 + 0.75 * h2) * smoothstep(0.13, 0.0, length(f - 0.6 * (vec2(h2, fract(h * 37.3)) - 0.5))) * smoothstep(0.10, 0.34, d.y) * (0.8 + 0.2 * sin(uTime * (0.6 + h2) + h * 40.0)); }
  c = mix(c, fogTint(d), 1.0 - exp(-mistOd(cameraPosition, d, 150.0)));
  #endif
  gl_FragColor = vec4(c, 1.0);
  ${At}
}`,
    });
    n.dithering = !0;
    let i = new Le(new Hi(100, 32, 24), n);
    return ((i.frustumCulled = !1), (i.renderOrder = -10), i);
  }
  function yi(r, e) {
    if (r.baked) return bakedGeo(r);
    let t = new Re(),
      n = r.count;
    t.setAttribute("position", new He(Float32Array.from(r.pos), 3));
    let i = new Int8Array(n * 4);
    for (let a = 0; a < n; a++)
      for (let o = 0; o < 3; o++)
        i[a * 4 + o] = Math.round(r.nor[a * 3 + o] * 127);
    t.setAttribute("normal", new He(i, 4, !0));
    let s = new Uint8Array(n * 4);
    for (let a = 0; a < n * 4; a++)
      s[a] = Math.round(Math.min(1, r.tint[a]) * 255);
    return (
      t.setAttribute("aTint", new He(s, 4, !0)),
      t.setAttribute(
        "aLit",
        new He(e || new Uint8Array(n * 4).fill(150), 4, !0),
      ),
      t.setIndex(
        new He(
          n > 65535 ? Uint32Array.from(r.idx) : Uint16Array.from(r.idx),
          1,
        ),
      ),
      t.computeBoundingSphere(),
      t.computeBoundingBox(),
      t
    );
  }
  function bakedGeo(r) {
    let t = new Re();
    t.setAttribute("position", new He(r.pos, 3));
    t.setAttribute("normal", new He(r.nor, 4, !0));
    t.setAttribute("aTint", new He(r.tint, 4, !0));
    t.setAttribute("aLit", new He(r.lit, 4, !0));
    t.setIndex(new He(r.idx, 1));
    t.computeBoundingSphere(); t.computeBoundingBox();
    return t;
  }
  async function ea(r, e) {
    try {
      let t = globalThis.__TEMPLE_DATA && globalThis.__TEMPLE_DATA.light[r];
      if (!t) {
        let f = await fetch(new URL(`../../assets/${r}.light.json`, l_.url));
        if (!f.ok) throw new Error(String(f.status));
        t = await f.json();
      }
      let n = e.reduce((f, g) => f + g, 0);
      if (t.n !== n) throw new Error(`count ${t.n}≠${n}`);
      let i = atob(t.z),
        s = new Uint8Array(i.length);
      for (let f = 0; f < s.length; f++) s[f] = i.charCodeAt(f);
      let a = new Uint8Array(
          await new Response(
            new Blob([s])
              .stream()
              .pipeThrough(new DecompressionStream("deflate")),
          ).arrayBuffer(),
        ),
        o = t.n,
        c = new Uint8Array(o * 4),
        l = 0,
        h = 0,
        u = (f) => (f > 127 ? f - 256 : f),
        d = (f) => (f < 0 ? 0 : f > 255 ? 255 : f);
      for (let f = 0; f < o; f++)
        ((l = (l + a[f]) & 255),
          (h = (h + a[3 * o + f]) & 255),
          (c[f * 4] = d(l + u(a[o + f]))),
          (c[f * 4 + 1] = l),
          (c[f * 4 + 2] = d(l + u(a[2 * o + f]))),
          (c[f * 4 + 3] = h));
      let p = 0;
      return {
        max: t.max,
        parts: e.map((f) => {
          let g = c.subarray(p, p + f * 4);
          return ((p += f * 4), g.slice());
        }),
      };
    } catch (t) {
      return (
        console.warn("light", r, t.message),
        { max: [0.7, 0.3], parts: e.map(() => null) }
      );
    }
  }
  function Gi(r) {
    r.traverse((e) => {
      e.geometry && e.geometry.dispose();
      let t = Array.isArray(e.material)
        ? e.material
        : e.material
          ? [e.material]
          : [];
      for (let n of t) {
        for (let i of Object.values(n.uniforms || {}))
          i.value &&
            i.value.isTexture &&
            !(i.value.userData && i.value.userData.shared) &&
            i.value.dispose();
        n.dispose();
      }
      e.isInstancedMesh && e.dispose();
    });
  }
  var l_,
    Ih,
    ri,
    Dh,
    At,
    a_,
    o_,
    ta = Dt(() => {
      dr();
      ug();
      ((l_ = {}), (Ih = (r) => new T(...r)), (ri = null));
      ((Dh = `
uniform vec3 uZen, uHor, uSunCol, uSunDir;
uniform float uTime, uFogD, uFogH, uFogY, uFogC, uFogK;
uniform sampler2D uNoise;
#ifdef WORLD
uniform vec4 uMist[4];
float mistOd(vec3 ro, vec3 rd, float L){ float s = 0.0;
  for (int i = 0; i < 4; i++) { vec4 m = uMist[i]; if (m.w <= 0.0) break; vec2 d = m.xy - ro.xz; float t = clamp(dot(d, rd.xz) / max(dot(rd.xz, rd.xz), 1e-4), 0.0, L); vec3 p = ro + rd * t; vec2 e = p.xz - m.xy;
    s += m.w * exp(-dot(e, e) / (m.z * m.z) * 2.4) * exp(-max(p.y - 7.0, 0.0) * 0.11) * clamp((L - t) / m.z + 0.45, 0.0, 1.0); }
  return s; }
#endif
vec3 skyBase(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uZen, 1.0 - exp(-h * 3.0));
  float s = max(dot(d, uSunDir), 0.0);
  c += uSunCol * (0.30 * pow(s, 5.0) + 0.55 * pow(s, 36.0)) * exp(-h * 1.6);
  return c;
}
vec3 fogTint(vec3 rd){ return skyBase(normalize(vec3(rd.x, max(rd.y, 0.0) * 0.7 + 0.03, rd.z))) * uFogK; }
float fogOf(vec3 wp){
  vec3 rd = wp - cameraPosition; float L = length(rd); rd /= max(L, 1e-4);
  float k = rd.y * uFogH;
  float f = abs(k * L) < 1e-3 ? L : (1.0 - exp(-k * L)) / k;
  float od = uFogD * exp(-uFogH * max(cameraPosition.y - uFogY, 0.0)) * f;
  float n = texture2D(uNoise, wp.xz * 0.021 + vec2(uTime * 0.004, uTime * 0.0016)).r;
  od = od * (0.55 + 0.9 * n) + uFogC * L;
  #ifdef WORLD
  od += mistOd(cameraPosition, rd, L) * (0.8 + 0.4 * n);
  #endif
  return 1.0 - exp(-od);
}
vec3 airOf(vec3 col, vec3 wp){ return mix(col, fogTint(normalize(wp - cameraPosition)), fogOf(wp)); }
`),
        (At = `
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <dithering_fragment>
`),
        (a_ = `
attribute vec4 aTint;
attribute vec4 aLit;
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec2 uLMax;
#ifdef USE_INSTANCING_TINT
attribute vec3 aInst;
#endif
void main(){
  vec4 p = vec4(position, 1.0); vec3 n = normal;
  #ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p;
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
  vTint = aTint;
  vLit = vec4(aLit.rgb * aLit.rgb * uLMax.x, aLit.a * aLit.a * uLMax.y);
  gl_Position = projectionMatrix * viewMatrix * w;
}`),
        (o_ = `
precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec3 uL0, uL1; uniform float uReflK;
${Dh}
#ifdef WORLD
uniform vec4 uLamps[8]; uniform vec2 uCourt; uniform float uCut;
#endif
#ifdef MIRROR
uniform sampler2D uMirror; uniform vec4 uMirrorBox; uniform float uMirrorOn;
#endif
#ifdef DOOR
uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;
float doorMask(vec3 p, float soft){
  float t = -p.z / uDoorDir.z;
  vec3 h = p + uDoorDir * t; float s = soft + 0.012 * t;
  float g = uDoorGap;
  return step(0.02, p.z) * smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y) * smoothstep(0.0, 0.05, g);
}
#endif
#ifdef SUNMAP
uniform sampler2D uSunMap; uniform mat4 uSunMat; uniform vec3 uBeamDir, uBeamCol; uniform float uSunTexel;
float sunShadow(vec3 p, vec3 n){
  vec4 q = uSunMat * vec4(p + n * 0.03 + uBeamDir * 0.02, 1.0); vec3 c = q.xyz * 0.5 + 0.5;
  if (c.x < 0.0 || c.y < 0.0 || c.x > 1.0 || c.y > 1.0) return 0.0;
  float s = 0.0;
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) s += step(c.z - 0.0012, texture2D(uSunMap, c.xy + vec2(float(i), float(j)) * uSunTexel * 1.6).r);
  return s / 25.0;
}
#endif
#ifdef DISSOLVE
uniform float uDissolve; uniform vec2 uDissolveY;
#endif
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  #ifdef COURT
  if (vW.z > -4.6 && vW.y < 0.05 && vN.y > 0.5) { float cn = texture2D(uNoise, vW.xz * 0.11).r * 3.2 + texture2D(uNoise, vW.xz * 0.47).g * 1.3; if (abs(vW.x) > uCourt.x - cn || vW.z > uCourt.y - cn) discard; }
  #endif
  #ifdef FLORA
  if (length(vW - cameraPosition) < uCut) discard;
  #endif
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  #ifdef DISSOLVE
  float dn = texture2D(uNoise, vW.xz * 0.09 + vW.y * 0.05).g;
  // 由上往下慢慢變薄，過渡帶很寬，不留邊；太靠近鏡頭的面也讓開
  float dl = mix(uDissolveY.y + 2.2, uDissolveY.x - 3.0, uDissolve);
  float da = uDissolve > 0.0 ? smoothstep(dl + 1.8, dl - 1.8, vW.y + 0.9 * (dn - 0.5)) * smoothstep(0.4, 2.2, length(vW - cameraPosition)) : 1.0;
  if (da < 0.012) discard;
  #endif
  vec3 alb = vTint.rgb; float gloss = vTint.a;
  vec3 w = abs(N);
  vec2 uv = w.y > 0.6 ? vW.xz : (w.x > w.z ? vW.zy : vW.xy);
  float n = texture2D(uNoise, uv * 0.13).r * 0.6 + texture2D(uNoise, uv * 0.61 + 0.37).g * 0.4;
  alb *= 0.87 + 0.26 * n;
  #ifdef GROUND
  { // 土和草：近看有細碎的顆粒，遠看有一塊一塊的深淺。幾層各轉一個角度，看不出重複
    vec2 q = vW.xz; mat2 r1 = mat2(0.80, 0.60, -0.60, 0.80), r2 = mat2(0.36, 0.93, -0.93, 0.36);
    float g1 = texture2D(uNoise, q * 0.031).g, g2 = texture2D(uNoise, r1 * q * 0.137 + 0.7).r, g3 = texture2D(uNoise, r2 * q * 0.53).g * 0.5 + texture2D(uNoise, r1 * q * 0.91 + 0.3).r * 0.5, g4 = texture2D(uNoise, r2 * q * 2.3).r * 0.5 + texture2D(uNoise, q * 3.1).g * 0.5;
    float cl = exp(-length(vW - cameraPosition) * 0.06), green = smoothstep(0.0, 0.03, alb.g - alb.r);
    alb *= (0.60 + 0.80 * g1) * (0.70 + 0.60 * g2) * (0.62 + 0.76 * g3) * mix(1.0, 0.45 + 1.1 * g4, 0.6 * cl); alb = mix(alb, alb * vec3(1.18, 1.07, 0.72), green * smoothstep(0.42, 0.66, g2 * 0.5 + g3 * 0.5) * 0.75);
    alb *= mix(1.0, 0.40 + 0.95 * texture2D(uNoise, r1 * q * 0.071).r, smoothstep(3.0, 10.0, vW.y));
  }
  #endif
  #ifdef BUILT
  { mat2 r1 = mat2(0.80, 0.60, -0.60, 0.80), r2 = mat2(0.36, 0.93, -0.93, 0.36); float b1 = texture2D(uNoise, r1 * uv * 0.47 + 0.2).r * 0.6 + texture2D(uNoise, r2 * uv * 1.13).g * 0.4, b2 = texture2D(uNoise, r2 * uv * 2.9).g * 0.5 + texture2D(uNoise, uv * 3.7).r * 0.5, drip = texture2D(uNoise, vec2(uv.x * 0.7, uv.y * 0.09)).g; alb *= (0.66 + 0.64 * b1) * (0.84 + 0.32 * b2) * mix(1.0, 0.80 + 0.36 * drip, step(w.y, 0.6)); }
  #endif
  float wet = 0.0;
  if (gloss > 0.95 && w.y > 0.6) {
    // 石板：錯縫鋪，每塊明度差一點點
    vec2 g = vec2(vW.x / 1.24, vW.z / 0.62); float row = floor(g.y); g.x += 0.5 * mod(row, 2.0) + 0.13 * sin(row * 2.3);
    vec2 id = floor(g), f = fract(g); vec2 e = min(f, 1.0 - f) * vec2(1.24, 0.62);
    vec2 aa = fwidth(vW.xz) * 0.8 + 0.006; float jn = smoothstep(0.0, 1.0, e.x / (aa.x + 0.004)) * smoothstep(0.0, 1.0, e.y / (aa.y + 0.004));
    float fade = exp(-length(vW - cameraPosition) * 0.035);
    alb *= mix(1.0, 0.90 + 0.2 * hash(id), 0.8) * mix(1.0, 0.45 + 0.55 * jn, fade);
    wet = smoothstep(0.34, 0.66, texture2D(uNoise, vW.xz * 0.045 + 0.2).g * 0.7 + 0.3 * hash(id + 3.0)) * jn;
    alb *= 1.0 - 0.34 * wet;
  }
  vec3 col = alb * (vLit.rgb * uL0 + vLit.a * uL1);
  #ifdef WORLD
  for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 v = l.xyz - vW; float d2 = dot(v, v); col += alb * vec3(1.0, 0.62, 0.34) * l.w * (0.3 + 0.7 * max(dot(N, v) / sqrt(d2 + 1e-4), 0.0)) / (1.0 + 0.9 * d2); }
  #endif
  #ifdef DOOR
  float dm = doorMask(vW, 0.02);
  col += alb * uDoorCol * dm * (max(dot(N, uDoorDir), 0.0) + 0.05);
  #endif
  #ifdef SUNMAP
  float nd = dot(N, uBeamDir);
  if (nd > 0.0) col += alb * uBeamCol * nd * sunShadow(vW, N);
  #endif
  // 反光：濕石板與銅器共用，照的是同一片天
  float nv = max(dot(N, V), 0.0);
  float fr = 0.035 + 0.965 * pow(1.0 - nv, 5.0);
  if (wet > 0.0 || gloss > 0.95) {
    vec3 R = reflect(-V, N); R.x += (n - 0.5) * 0.05; R.y = max(R.y, 0.015);
    vec3 rc = skyBase(R) * 0.9 * uReflK;
    #ifdef SUNMAP
    { float t = (-40.4 - vW.z) / min(R.z, -0.01); vec3 h = vW + R * t; rc += uBeamCol * 0.16 * exp(-h.x * h.x * 3.2) * smoothstep(2.0, 2.7, h.y) * smoothstep(4.6, 3.0, h.y) * step(0.0, t); rc += vec3(0.9, 0.5, 0.2) * 0.5 * exp(-pow(abs(h.x) - 1.72, 2.0) * 60.0) * exp(-pow(h.y - 2.7, 2.0) * 16.0); }
    #endif
    #ifdef MIRROR
    if (R.z < -0.001 && uMirrorOn > 0.0) {
      float t = (uMirrorBox.w - vW.z) / R.z; vec3 h = vW + R * t;
      vec2 mu = vec2(h.x / uMirrorBox.x * 0.5 + 0.5, (h.y - uMirrorBox.y) / uMirrorBox.z);
      if (t > 0.0 && mu.y < 1.0) { mu.x = clamp(mu.x, 0.01, 0.99);
        vec4 m = texture2D(uMirror, mu, 1.5 + (1.0 - wet) * 2.5);
        rc = mix(rc, m.rgb, m.a);
        #ifdef DOOR
        float gx = uDoorGap; rc += uDoorCol * 0.55 * smoothstep(gx + 0.1, gx - 0.06, abs(h.x)) * step(uDoorBox.x, h.y) * smoothstep(uDoorBox.y + 0.1, uDoorBox.y - 0.1, h.y) * smoothstep(0.0, 0.05, gx);
        #endif
      }
      rc = mix(rc, fogTint(R), 1.0 - exp(-uFogD * 0.6 * t));
    }
    #endif
    col = mix(col, rc, fr * (0.12 + 0.60 * wet));
  } else if (gloss > 0.0) {
    vec3 R = reflect(-V, N);
    vec3 rc = skyBase(vec3(R.x, abs(R.y), R.z)) * (0.35 + 0.65 * smoothstep(-0.3, 0.5, R.y)) * min(1.0, dot(vLit.rgb * uL0, vec3(1.1)) + 0.06);
    rc += uL1 * 0.5 * vLit.a;
    #ifdef SUNMAP
    rc += uBeamCol * 0.25 * pow(max(dot(R, uBeamDir), 0.0), 18.0);
    #endif
    col = mix(col, rc * mix(vec3(1.0), alb * 2.2, 0.75), gloss * (0.30 + 0.55 * fr));
  }
  #ifndef NOFOG
  col = airOf(col, vW);
  #endif
  float outA = 1.0;
  #ifdef DISSOLVE
  outA = da;
  #endif
  gl_FragColor = vec4(col, outA);
  ${At}
}`));
    });
  var pg,
    fg = Dt(() => {
      pg = {
        意: "M427 699 263 687V846C263 931 290 950 408 950H531C726 950 777 930 777 875C777 851 767 836 730 823L727 719H717C694 772 678 805 665 820C657 830 650 833 634 834C618 835 582 835 547 835H432C399 835 396 831 396 819V724C416 721 425 713 427 699ZM759 685 751 691C795 740 832 816 836 885C954 977 1066 738 759 685ZM446 658 438 663C467 696 495 749 501 798C609 874 712 669 446 658ZM184 683H172C172 735 128 777 89 792C53 807 27 837 37 879C49 923 99 939 139 921C195 896 234 812 188 694H208C265 694 328 664 328 652V642H669V681H694C741 681 810 653 811 645V441C832 436 845 427 851 419L729 328H939C954 328 965 323 968 312C920 272 842 215 842 215L773 300H599C647 274 697 242 731 218C753 219 765 210 769 198L645 165H881C895 165 906 160 909 149C861 109 783 52 783 52L714 137H550C596 92 574 -9 381 21L375 27C406 51 440 94 454 137H104L112 165H590C584 206 575 259 565 300H397C462 275 477 166 279 165L272 170C292 197 313 243 314 285C323 292 333 297 342 300H41L49 328H716L659 390H335L188 334V693ZM669 418V502H328V418ZM328 614V530H669V614Z",
        識: "M429 38 421 43C438 69 453 113 451 153C545 235 671 61 429 38ZM89 53 82 58C110 88 137 138 143 186C263 265 375 42 89 53ZM284 165 238 227H30L38 255H343C357 255 366 250 369 239C337 208 284 165 284 165ZM263 426 219 484H58L66 512H316C330 512 339 507 342 496C312 467 263 426 263 426ZM263 296 219 354H58L66 382H316C330 382 339 377 342 366C312 337 263 296 263 296ZM825 103 816 107C834 150 852 209 851 264C944 353 1072 174 825 103ZM224 839H185V637H224ZM185 932V867H224V925H244C283 925 339 899 339 891V650C355 647 366 640 371 634L267 555L215 609H188L65 560V970H82C133 970 185 944 185 932ZM880 306 819 390H797C797 295 799 189 802 72C828 68 837 56 838 43L678 25V171C650 143 618 114 618 114L572 183H345L353 211H675H678V253L549 218C549 269 543 338 533 390H483C533 369 548 275 397 218L386 222C401 263 415 320 412 371C421 380 430 387 440 390H330L338 418H681L685 508L586 433L534 487H494L376 440V889H393C442 889 491 863 491 852V802H543V853H563C603 853 658 827 659 818V529C671 526 681 521 686 516C692 601 703 678 722 743C669 822 600 893 513 947L521 958C613 925 688 877 751 822C769 861 792 895 821 922C859 954 923 989 964 939C979 921 972 890 945 838L961 674L951 673C937 714 916 768 902 795C894 811 889 813 879 801C862 782 848 759 838 730C890 664 928 593 956 523C981 524 990 516 995 505L845 454C836 495 823 538 806 580C801 532 799 477 798 418H962C976 418 986 413 989 402C949 363 880 306 880 306ZM678 273 680 390H562C602 353 636 311 658 276C666 276 673 275 678 273ZM543 774H491V655H543ZM543 627H491V515H543Z",
        廟: "M616 257V621C616 676 614 725 605 769C571 739 527 704 527 704L477 769H470V686H485C534 686 571 661 572 655V469C588 467 601 459 608 452L517 374L470 423V338H590C604 338 614 333 616 322C582 288 524 240 524 240L472 310H470V234C491 230 497 222 498 211L345 198V310H227L235 338H345V420L248 381V700H263C296 700 332 686 345 676V769H213L221 797H345V952H368C432 952 470 929 470 924V797H592L599 796C581 861 545 915 473 960L482 969C585 935 647 894 684 845C718 853 734 866 747 882C761 900 766 931 768 971C905 959 923 912 923 827V316C944 312 957 303 964 295L844 202L787 267H757L616 218ZM465 452V530H352V452ZM465 636H352V558H465ZM695 829C728 776 736 715 738 646H797V813C797 826 793 833 778 833ZM738 618V464H797V618ZM738 436V295H797V436ZM857 58 791 149H597C643 108 628 11 441 24L434 30C462 57 493 104 503 149H233L88 99V550C88 710 90 855 26 963L36 970C210 859 214 712 214 550V177H947C962 177 972 172 975 161C932 120 857 58 857 58Z",
        有: "M404 403H671V519H404ZM819 104 739 204H475C493 167 509 130 522 95C548 93 556 84 560 73L366 21C354 78 337 140 315 204H45L53 232H304C248 382 160 536 36 646L45 655C126 615 196 565 256 509V585C256 717 252 861 180 972L186 979C332 905 381 798 397 695H671V797C671 810 667 817 651 817C628 817 520 811 520 811V824C574 834 595 850 612 872C629 894 634 928 638 976C796 962 818 908 818 815V429C841 425 855 415 862 405L726 300L660 375H426L383 361C413 319 439 275 461 232H934C949 232 961 227 964 216C909 170 819 104 819 104ZM400 667C403 639 404 611 404 585V547H671V667Z",
        念: "M578 217 522 296H319L327 324H651C665 324 675 319 678 308C641 271 578 217 578 217ZM527 112C603 242 724 334 886 381C894 325 915 258 973 234V218C803 213 636 171 539 101C577 97 588 90 592 76L393 16C343 147 206 304 39 391L43 400C265 350 448 218 527 112ZM435 625 258 612V839C258 929 289 950 413 950H532C728 950 784 934 784 875C784 850 774 835 734 820L730 701H721C695 761 677 799 663 816C654 827 647 830 631 831C614 832 581 832 550 832H439C408 832 403 828 403 814V651C424 647 433 639 435 625ZM184 629 172 630C177 688 140 739 106 759C70 776 46 807 58 848C73 891 123 904 161 882C215 851 246 758 184 629ZM734 615 726 621C776 674 818 757 825 833C954 932 1070 669 734 615ZM436 555 428 561C467 608 506 679 515 745C634 832 743 597 436 555ZM634 410H196L205 438H637C625 490 601 551 577 593L584 604C670 568 753 509 796 447C816 445 825 442 830 432L705 348Z",
        則: "M331 708 323 713C369 771 413 854 426 931C557 1028 671 767 331 708ZM592 106V743H616C667 743 724 717 724 706V150C751 146 759 135 761 121ZM788 38V797C788 809 783 814 767 814C743 814 632 807 632 807V820C687 831 709 846 726 868C744 890 749 923 753 970C910 956 932 904 932 807V83C957 79 967 70 969 55ZM224 136H374V282H224ZM87 108V731H112C136 731 157 727 174 722C131 820 71 911 15 967L23 976C125 939 226 879 305 786C328 791 343 783 349 772L215 702C221 697 224 693 224 691V658H374V709H397C445 709 513 682 514 673V158C534 154 547 145 554 137L427 38L364 108H237L87 47ZM224 310H374V456H224ZM224 484H374V630H224Z",
        起: "M30 371 38 399H522C532 399 541 396 545 389V648C545 739 571 763 675 763H762C914 763 964 734 964 681C964 658 955 642 921 627L917 504H907C889 558 871 606 859 622C852 631 843 634 832 635C820 635 799 636 776 636H708C682 636 675 630 675 612V398H780V459H804C850 459 920 436 922 428V167C944 162 958 152 965 144L832 44L769 114H689L545 60V378C503 339 437 284 437 284L374 371H354V218H507C521 218 532 213 535 202C493 163 423 107 423 107L362 190H354V63C377 59 383 51 384 39L217 25V190H65L73 218H217V371ZM780 370H675V142H780ZM245 406V493L81 463C94 617 84 826 15 966L25 976C105 911 149 824 174 732C228 901 330 945 519 945C606 945 827 945 913 945C914 893 937 844 987 832V820C880 823 623 823 520 823C464 823 416 821 375 815V619H515C529 619 540 614 542 603C503 561 433 497 433 497L375 585V451C402 447 410 436 412 423ZM185 686C197 630 203 573 207 519C230 518 241 509 245 495V764C222 744 203 719 185 686Z",
        不: "M596 382 589 389C679 454 785 560 838 654C994 722 1053 421 596 382ZM31 140 39 168H463C399 342 222 545 25 674L30 682C175 628 310 548 423 454V975H451C504 975 569 952 571 944V352C591 349 599 342 602 333L561 318C602 270 637 220 665 168H941C956 168 968 163 971 152C915 105 822 35 822 35L739 140Z",
        在: "M818 133 737 236H468C491 189 511 141 527 96C553 94 562 85 565 73L363 22C350 88 331 161 304 236H43L51 264H294C235 418 146 575 19 688L27 697C83 669 134 637 180 601V972H208C265 972 325 944 327 934V500C346 496 355 490 359 480L320 466C374 402 418 333 454 264H935C950 264 961 259 964 248C909 202 818 133 818 133ZM784 454 713 544H686V348C710 344 717 335 718 322L539 307V544H360L368 572H539V879H335L343 907H944C959 907 971 902 974 891C921 847 835 782 835 782L758 879H686V572H884C898 572 910 567 912 556C864 514 784 454 784 454Z",
        形: "M810 35C743 156 666 262 570 338L576 350C703 306 828 236 932 147C955 151 965 148 973 137ZM805 292C733 432 646 543 534 622L539 634C687 588 821 514 934 403C958 407 968 403 976 392ZM812 552C735 744 631 870 486 959L490 971C682 917 830 824 951 655C975 658 987 653 993 641ZM356 147V435H275V428V147ZM22 435 30 463H138C137 640 122 822 21 968L29 975C248 843 273 641 275 463H356V962H382C454 962 495 933 496 924V463H632C646 463 657 458 660 447C619 405 547 340 547 340L496 416V147H607C622 147 633 142 636 131C590 90 513 29 513 29L445 119H41L49 147H138V429V435Z",
        萬: "M415 43 355 129H348V58C366 55 370 48 372 39L200 25V129H39L47 157H200V213L174 203V571L109 547V604H32L41 632H109V974H135C207 974 250 944 250 934V632H428V727C357 729 298 729 262 729L314 874C326 872 338 864 345 851C473 812 568 779 639 753C643 770 645 788 645 805C743 888 855 691 599 649L590 655C605 673 618 696 628 720L563 723V632H763V826C763 838 759 845 744 845C719 845 622 838 622 838V850C674 859 693 873 709 890C725 908 729 936 732 974C881 963 903 917 903 839V655C924 651 937 641 943 633L813 536L753 604H563V518H682V565H707C755 565 821 535 822 525V305C840 301 852 293 857 286L758 212C769 208 775 204 775 202V157H948C962 157 973 152 975 141C936 102 867 43 867 43L807 129H775V59C793 56 797 49 799 40L627 26V129H529L537 157H627V230H654C670 230 686 228 702 226L672 258H319L270 239C311 233 348 220 348 215V157H495C509 157 520 152 523 141C483 102 415 43 415 43ZM311 544V518H428V604H264L214 586C264 580 311 555 311 544ZM428 286V373H311V286ZM563 286H682V373H563ZM428 490H311V401H428ZM563 490V401H682V490Z",
        法: "M95 663C84 663 48 663 48 663V681C70 683 88 688 103 698C128 715 132 817 111 923C121 964 151 976 177 976C233 976 273 939 274 885C277 792 230 761 228 702C227 675 235 635 244 598C258 537 326 294 367 162L352 158C152 601 152 601 128 642C116 663 111 663 95 663ZM30 267 23 272C54 310 90 370 101 425C221 504 325 278 30 267ZM117 38 110 43C140 85 175 147 187 206C312 291 426 57 117 38ZM814 141 742 236H693V70C721 66 728 56 730 42L548 27V236H366L374 264H548V480H295L303 508H529C499 600 412 744 354 782C341 791 314 798 314 798L381 960C391 956 400 948 408 937C572 892 704 850 795 817C810 856 822 895 828 934C977 1051 1099 746 706 630L697 635C728 679 758 731 782 786C647 792 521 797 430 799C526 746 635 661 696 591C715 592 726 585 730 575L578 508H963C978 508 989 503 992 492C941 446 855 379 855 379L779 480H693V264H914C929 264 940 259 943 248C895 205 814 141 814 141Z",
        歸: "M436 208 444 236H752V319H488L497 347H752V385H774C814 385 876 364 877 357V236H973C987 236 996 231 999 220C972 187 922 138 922 138L877 208V145C896 141 908 133 913 126L798 39L742 99H495L504 127H752V208ZM175 25 171 138 75 102V567H96C154 567 190 541 190 533V524H194V808L160 812V635C178 632 183 625 185 615L60 604V825L20 829L81 973C93 970 104 961 109 948C269 877 377 823 447 783L445 772L309 792V696H409C423 696 433 691 435 680C406 645 352 591 352 591L309 660V524H313V545H333C356 545 387 536 406 528L408 538C416 565 441 579 466 578V908H488C548 908 585 882 585 874V618H626V975H649C699 975 756 953 756 943V787C774 793 781 804 786 819C792 838 793 867 793 906C905 896 919 852 919 769V633C935 629 946 622 951 616L866 553C899 531 937 500 961 476C981 475 991 473 999 465L897 367L839 426H534C530 412 526 398 519 383H505C508 416 479 450 453 463C444 467 435 472 428 478V410C444 406 455 399 460 393L356 316C390 310 424 294 425 287V192C441 189 452 181 457 175L352 97L301 150H222C246 128 276 100 295 79C318 78 331 70 334 53ZM354 317 304 368H190V301H310V319H330C337 319 345 318 354 317ZM310 178V273H190V178ZM313 396V496H190V396ZM626 472V590H598L512 558C533 537 545 501 539 454H848L840 534L789 590H756V515C784 511 791 501 793 487ZM756 618H798V757C798 766 796 772 785 772L756 771Z",
        心: "M436 42 428 48C487 124 543 230 560 328C705 439 823 141 436 42ZM451 225 271 208V795C271 906 315 928 445 928H565C775 928 832 896 832 830C832 802 820 785 778 768L774 613H764C738 687 717 740 701 762C692 774 681 778 664 779C645 780 614 781 580 781H467C429 781 416 774 416 750V252C441 249 450 238 451 225ZM741 349 733 356C810 471 831 627 832 730C941 882 1157 580 741 349ZM162 324 151 325C154 458 102 575 53 619C22 650 14 693 43 728C78 767 144 767 180 711C233 637 253 509 162 324Z",
      };
    });
  function Gt(r, e, t, n, i = {}) {
    let s = new zt({
      uniforms: { ...r, ...e },
      vertexShader: t,
      fragmentShader: `precision highp float;
#include <common>
#include <dithering_pars_fragment>
${Dh}
${n}`,
      ...i,
    });
    return ((s.dithering = !0), s);
  }
  function na(r, e, t, n, i) {
    let s = pg[e];
    s
      ? (r.save(),
        r.translate(t - i / 2, n - i / 2),
        r.scale(i / 1e3, i / 1e3),
        r.fill(new Path2D(s)),
        r.restore())
      : ((r.font = `900 ${i}px ${ss}`),
        (r.textAlign = "center"),
        (r.textBaseline = "middle"),
        r.fillText(e, t, n));
  }
  function Nh(r, e) {
    let t = document.createElement("canvas");
    t.width = t.height = 1024;
    let n = t.getContext("2d");
    ((n.fillStyle = "#000"),
      n.fillRect(0, 0, 1024, 1024),
      (n.fillStyle = "#fff"));
    let i = [],
      s = [],
      a = [],
      o = [],
      c = 0,
      l = e.filter((v) => v.vertical),
      h = e.filter((v) => !v.vertical),
      u = (v, x, y, _, M) => {
        let b = i.length / 3,
          { m: w } = v,
          C = v.w / 2,
          P = v.h / 2;
        for (let [N, F, H, j] of [
          [-1, -1, x, M],
          [1, -1, _, M],
          [1, 1, _, y],
          [-1, 1, x, y],
        ]) {
          let W = new T(N * C, F * P, 0).applyMatrix4(w),
            z = new T(0, 0, 1).transformDirection(w);
          (i.push(W.x, W.y, W.z),
            a.push(z.x, z.y, z.z),
            s.push(H / 1024, 1 - j / 1024));
        }
        o.push(b, b + 1, b + 2, b, b + 2, b + 3);
      };
    for (let v of h) {
      let x = [...v.text],
        y = 1024,
        _ = Math.round((y * v.h) / v.w),
        M = Math.min(_ * 0.78, y / (x.length + 0.5));
      (x.forEach((b, w) =>
        na(
          n,
          b,
          (y * (w + 0.5 + 0.12 * (1 - (2 * (w + 0.5)) / x.length))) / x.length,
          c + _ / 2,
          M,
        ),
      ),
        u(v, 0, c, y, c + _),
        (c += _ + 6));
    }
    let d = 0,
      p = 1024 - c;
    for (let v of l) {
      let x = [...v.text],
        y = Math.floor((p * v.w) / v.h),
        _ = Math.min(y * 0.86, (p / (x.length + 0.3)) * 0.9);
      (x.forEach((M, b) =>
        na(n, M, d + y / 2, c + (p * (b + 0.5)) / x.length, _),
      ),
        u(v, d, c, d + y, c + p),
        (d += y + 8));
    }
    let f = new ki(t);
    f.anisotropy = 4;
    let g = new Re();
    (g.setAttribute("position", new xe(i, 3)),
      g.setAttribute("normal", new xe(a, 3)),
      g.setAttribute("uv", new xe(s, 2)),
      g.setIndex(o));
    let m = Gt(
      r,
      {
        uTex: { value: f },
        uGold: { value: new ge(12755044) },
        uGlow: { value: 0 },
        uA: { value: 1 },
      },
      "varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
      `varying vec2 vUv; varying vec3 vW, vN; uniform sampler2D uTex; uniform vec3 uGold, uL0; uniform float uGlow, uA;
    void main(){ float a = texture2D(uTex, vUv).r; if (a < 0.02) discard;
      vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, normalize(vN));
      float n = texture2D(uNoise, vW.xy * 0.7).r;
      vec3 c = uGold * (0.42 + 0.2 * n) * uL0.x + uGold * skyBase(vec3(R.x, abs(R.y), R.z)) * 0.16 + uGold * uGlow;
      gl_FragColor = vec4(airOf(c, vW), a * uA);
      ${At} }`,
      {
        ...Co,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      },
    );
    return new Le(g, m);
  }
  function si(
    r,
    { color: e = 16763274, size: t = 1, k: n = 1, power: i = 2.4 } = {},
  ) {
    let s = Gt(
        r,
        {
          uCol: { value: new ge(e) },
          uK: { value: n },
          uP: { value: i },
          uSize: { value: new le(t, t) },
        },
        c_,
        `varying vec2 vUv; varying vec3 vW; uniform vec3 uCol; uniform float uK, uP; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), uP); gl_FragColor = vec4(uCol * a * uK * (1.0 - fogOf(vW) * 0.8), 1.0); ${At} }`,
        { ...Co, blending: ii },
      ),
      a = new Le(h_(), s);
    return ((a.renderOrder = 20), (a.frustumCulled = !1), a);
  }
  function Oh(r, { w: e = 1.5, h: t = 4.2 } = {}) {
    let n = new Hn(1, 1);
    n.translate(0, 0.5, 0);
    let i = Gt(
        r,
        {
          uK: { value: 0 },
          uAge: { value: 0 },
          uSize: { value: new le(e, t) },
        },
        "varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0,0.0,0.0,1.0); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), cameraPosition - c.xyz)); vec3 p = c.xyz + r * position.x * uSize.x + vec3(0.0, position.y * uSize.y, 0.0); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",
        `varying vec2 vUv; varying vec3 vW; uniform float uK, uAge; uniform vec2 uSize;
    float nz(float x, float y){ return texture2D(uNoise, vec2(x, y)).r - 0.5; }
    float wisp(float u, float v, float o){
      float s = v * 0.62 - uTime * 0.030;
      float k = smoothstep(0.0, 0.75, v); k = k * sqrt(k) + 0.05 * smoothstep(0.02, 0.12, v);
      float c = k * (nz(s * 1.15 + o, o * 1.7) * 1.25 + nz(s * 3.1 + o, 0.3 + o) * 0.55) + smoothstep(0.02, 0.3, v) * nz(s * 4.6, 0.77 + o * 0.12) * 0.05;
      float w = mix(0.0042, 0.060, pow(v, 1.6)) * (0.55 + 1.5 * (nz(s * 2.3, o + 0.6) + 0.5));
      float d = (u - c) / w;
      float side = 0.45 + 0.55 * smoothstep(-1.6, 0.4, d * (nz(s * 0.8, 0.9 + o) > 0.0 ? 1.0 : -1.0));
      return exp(-d * d) * side * mix(0.50, 0.15, smoothstep(0.0, 0.5, v));
    }
    void main(){ float u = vUv.x - 0.5, v = vUv.y;
      float a = wisp(u, v, 0.11) + 0.75 * wisp(u, v, 0.47) + 0.5 * wisp(u, v, 0.83);
      a *= smoothstep(uAge, uAge - 0.18, v) * smoothstep(1.0, 0.55, v) * smoothstep(0.5, 0.38, abs(u)) * smoothstep(0.0, 0.012, v);
      vec3 c = mix(fogTint(normalize(vW - cameraPosition)), vec3(0.95, 0.90, 0.84), 0.42) * 1.12;
      gl_FragColor = vec4(c, clamp(a * uK, 0.0, 0.85)); ${At} }`,
        Co,
      ),
      s = new Le(n, i);
    return ((s.frustumCulled = !1), (s.renderOrder = 12), s);
  }
  function mg(r, e) {
    let t = [],
      n = [],
      i = [],
      s = [];
    e.forEach(([l, h, u, d, p, f], g) => {
      let m = t.length / 3;
      for (let [v, x] of [
        [-0.5, 0],
        [0.5, 0],
        [0.5, 1],
        [-0.5, 1],
      ])
        (t.push(l + v * d, h + x * p, u),
          n.push(v + 0.5, x),
          i.push(g * 0.37, f));
      s.push(m, m + 1, m + 2, m, m + 2, m + 3);
    });
    let a = new Re();
    (a.setAttribute("position", new xe(t, 3)),
      a.setAttribute("uv", new xe(n, 2)),
      a.setAttribute("aS", new xe(i, 2)),
      a.setIndex(s));
    let o = Gt(
        r,
        { uK: { value: 1 } },
        "attribute vec2 aS; varying vec2 vUv, vS; varying vec3 vW; void main(){ vUv = uv; vS = aS; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        `varying vec2 vUv, vS; varying vec3 vW; uniform float uK; void main(){
      vec2 p = vec2(vUv.x * 0.42 + vS.x + uTime * 0.0032 * (0.6 + vS.x), vUv.y * 0.16 + vS.x * 1.7);
      float n = texture2D(uNoise, p).r * 0.65 + texture2D(uNoise, p * vec2(2.3, 2.9) - uTime * 0.002).g * 0.35;
      float a = smoothstep(0.36, 0.80, n) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
      float near = smoothstep(1.0, 5.0, length(vW - cameraPosition));
      gl_FragColor = vec4(fogTint(normalize(vW - cameraPosition)) * 1.03, a * vS.y * near * uK); ${At} }`,
        { ...Co, side: ur },
      ),
      c = new Le(a, o);
    return ((c.renderOrder = 10), (c.frustumCulled = !1), c);
  }
  function u_(r) {
    let t = document.createElement("canvas");
    t.width = t.height = 128;
    let n = t.getContext("2d"),
      i = kt(r ? 5 : 2);
    r && (n.filter = "blur(3px)");
    for (let a = 0; a < (r ? 9 : 30); a++) {
      let o = i() * 6.28,
        c = 6 + i() * 44,
        l = 128 / 2 + Math.cos(o) * c,
        h = 128 / 2 + Math.sin(o) * c,
        u = (r ? 11 : 7.5) + i() * (r ? 8 : 5),
        d = u * 0.42;
      (n.save(), n.translate(l, h), n.rotate(o + (i() - 0.5) * 1.6));
      let p = (120 + i() * 110) | 0;
      ((n.fillStyle = `rgb(${p},${p},${p})`),
        n.beginPath(),
        n.moveTo(-u, 0),
        n.quadraticCurveTo(-u * 0.1, -d * 1.3, u, 0),
        n.quadraticCurveTo(-u * 0.1, d * 1.3, -u, 0),
        n.fill(),
        n.restore());
    }
    let s = new ki(t);
    return ((s.anisotropy = 2), s);
  }
  function Ro(
    r,
    e,
    {
      per: t = 14,
      size: n = 0.95,
      radius: i = 1,
      seed: s = 4,
      soft: a = !1,
      color: o = 5857356,
      squash: c = 0.62,
      dark: l = 1,
    } = {},
  ) {
    let h = e.length * t,
      u = Gt(
        r,
        {
          uTex: { value: u_(a) },
          uCol: { value: new ge(o) },
          uDark: { value: l },
        },
        `attribute vec2 aR; varying vec2 vUv; varying vec3 vW; varying float vR; void main(){ vUv = uv; vR = aR.x; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
      w.x += sin(uTimeV * 0.7 + aR.y * 6.3 + w.y * 0.6) * 0.022; w.y += sin(uTimeV * 0.9 + aR.y * 9.0) * 0.012; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`.replace(
          "attribute vec2 aR;",
          "attribute vec2 aR; uniform float uTimeV;",
        ),
        `varying vec2 vUv; varying vec3 vW; varying float vR; uniform sampler2D uTex; uniform vec3 uCol, uL0; uniform float uDark;\n#ifdef WORLD\nuniform float uCut;\n#endif\nvoid main(){\n#ifdef WORLD\nif (length(vW - cameraPosition) < uCut) discard;\n#endif\nvec4 t = texture2D(uTex, vUv); if (t.a < ${a ? "0.02" : "0.42"}) discard;
      vec3 rd = normalize(vW - cameraPosition); float back = pow(max(dot(rd, uSunDir), 0.0), 3.0);
      vec3 c = uCol * (0.35 + 0.8 * t.r) * (0.5 + 0.6 * vR) * uL0 * 0.42 * uDark + uCol * uSunCol * back * 0.30 * t.r * uDark;
      gl_FragColor = vec4(airOf(c, vW), ${a ? "min(1.0, t.a * 1.3)" : "1.0"}); ${At} }`,
        { side: ur, ...(a ? Co : {}) },
      );
    u.uniforms.uTimeV = r.uTime;
    let d = new Xs(new Hn(1, 1), u, h),
      p = kt(s),
      f = new nt(),
      g = new Float32Array(h * 2),
      m = 0;
    for (let [v, x, y] of e)
      for (let _ = 0; _ < t; _++) {
        let M = p() * 6.28,
          b = Math.acos(2 * p() - 1),
          w = i * Math.cbrt(p());
        (f.position.set(
          v + Math.sin(b) * Math.cos(M) * w,
          x + Math.cos(b) * w * c + 0.1,
          y + Math.sin(b) * Math.sin(M) * w,
        ),
          f.rotation.set(p() * 3.1, p() * 6.28, p() * 3.1),
          f.scale.setScalar(n * J(0.7, 1.25, p())),
          f.updateMatrix(),
          d.setMatrixAt(m, f.matrix),
          (g[m * 2] = p()),
          (g[m * 2 + 1] = p()),
          m++);
      }
    return (
      d.geometry.setAttribute("aR", new gi(g, 2)),
      (d.frustumCulled = !1),
      a && (d.renderOrder = 15),
      d
    );
  }
  function zh(
    r,
    {
      size: e = 120,
      weight: t = 500,
      maxChars: n = 10,
      color: i = "#fff",
      vertical: s = !1,
    } = {},
  ) {
    let a = [...r],
      o = [],
      c = Math.ceil(a.length / Math.ceil(a.length / n));
    for (let g = 0; g < a.length; g += c) o.push(a.slice(g, g + c).join(""));
    let l = Math.max(...o.map((g) => [...g].length), 1),
      h = e * 1.12,
      u = e * 1.45,
      d = document.createElement("canvas");
    ((d.width = Math.min(2048, Math.ceil((s ? o.length * u : l * h) + e))),
      (d.height = Math.min(
        2048,
        Math.ceil((s ? l * h : o.length * u) + e * 0.6),
      )));
    let p = d.getContext("2d");
    ((p.font = `${t} ${e}px ${ss}`),
      (p.fillStyle = i),
      (p.textAlign = "center"),
      (p.textBaseline = "middle"),
      o.forEach((g, m) => {
        if (s)
          [...g].forEach((v, x) =>
            p.fillText(
              v,
              d.width - e * 0.5 - (m + 0.5) * u,
              e * 0.3 + (x + 0.5) * h,
            ),
          );
        else {
          let v = [...g];
          v.forEach((x, y) =>
            p.fillText(
              x,
              d.width / 2 + (y + 0.5 - v.length / 2) * h,
              e * 0.3 + (m + 0.5) * u,
            ),
          );
        }
      }));
    let f = new ki(d);
    return (
      (f.anisotropy = 4),
      { tex: f, canvas: d, aspect: d.width / d.height }
    );
  }
  var ss,
    Co,
    c_,
    h_,
    Lo = Dt(() => {
      dr();
      ta();
      fg();
      An();
      ((ss =
        '"Yishi Serif", "Noto Serif TC", "Noto Serif CJK TC", "Source Han Serif TC", "Songti TC", "PMingLiU", serif'),
        (Co = { transparent: !0, depthWrite: !1 }));
      ((c_ =
        "varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); vec4 v = viewMatrix * c; v.xy += position.xy * uSize; vW = c.xyz; gl_Position = projectionMatrix * v; }"),
        (h_ = () => new Hn(1, 1)));
    }); /* 配樂：D 大調，每個和弦十二秒，跟「吸四、停二、吐六」同一個長度。旋律吸氣時往上，吐氣時往下。 */
  var yishiChords = [
      [50, 57, 64, 66, 69],
      [47, 57, 62, 66, 69],
      [55, 59, 62, 66, 69],
      [45, 57, 59, 64, 69],
      [54, 57, 62, 66, 69],
      [55, 59, 62, 67, 71],
      [52, 59, 62, 67, 69],
      [50, 57, 62, 66, 69],
    ],
    yishiTunes = [
      [
        [0, 69, 0.7],
        [1.35, 74, 0.75],
        [2.7, 76, 0.8],
        [4.1, 78, 1],
        [7, 76, 0.7],
        [8.9, 74, 0.6],
      ],
      [
        [0, 66, 0.6],
        [1.5, 71, 0.7],
        [3, 74, 0.8],
        [4.3, 78, 0.9],
        [7.2, 76, 0.65],
        [9.2, 71, 0.55],
      ],
      [
        [0, 71, 0.7],
        [1.4, 74, 0.7],
        [2.8, 78, 0.8],
        [4.2, 81, 1],
        [7, 78, 0.7],
        [8.8, 74, 0.6],
      ],
      [
        [0, 69, 0.6],
        [2, 76, 0.75],
        [4.2, 81, 0.85],
        [7.2, 76, 0.65],
        [9.4, 71, 0.5],
      ],
      [
        [0, 74, 0.7],
        [1.35, 78, 0.75],
        [2.7, 81, 0.8],
        [4.2, 86, 0.8],
        [6.9, 83, 0.65],
        [8.7, 81, 0.6],
      ],
      [
        [0, 71, 0.65],
        [1.6, 74, 0.7],
        [4, 83, 0.85],
        [6.8, 81, 0.7],
        [8.8, 78, 0.6],
      ],
      [
        [0, 67, 0.6],
        [1.5, 71, 0.7],
        [3, 76, 0.75],
        [4.4, 79, 0.85],
        [7.1, 78, 0.65],
        [9, 76, 0.55],
      ],
      [
        [0, 69, 0.65],
        [2, 74, 0.7],
        [4.2, 78, 0.8],
        [7.4, 74, 0.6],
      ],
    ],
    /* pad 長音、note 琴聲、wet 殘響、keep 每顆音留下的機會、amb 環境聲 */
    yishiMix = {
      gate: { pad: 0.95, note: 0.85, wet: 0.5, keep: 0.7, amb: 0.85 },
      incense: { pad: 1, note: 1, wet: 0.5, keep: 0.9, amb: 1.05 },
      hall: { pad: 0.9, note: 0.8, wet: 0.8, keep: 0.72, amb: 0.95 },
      threshold: { pad: 0.78, note: 0.55, wet: 0.95, keep: 0.45, amb: 1.2 },
      islands: { pad: 0.78, note: 0.82, wet: 0.85, keep: 0.88, amb: 1.6 },
      silence: { pad: 0, note: 0, wet: 0.5, keep: 0, amb: 1.9 },
      leave: { pad: 0.88, note: 1, wet: 0.5, keep: 0.95, amb: 0.8 },
    },
    yishiHz = (n) => 440 * Math.pow(2, (n - 69) / 12),
    YishiMusic = class {
      constructor(e, out) {
        let c = e.ctx;
        ((this.engine = e),
          (this.ctx = c),
          (this.rnd = e.rnd),
          (this.next = 1 / 0),
          (this.last = -1 / 0),
          (this.step = 0),
          (this.mix = null),
          (this.notes = new Map()));
        let g = (v) => {
          let n = c.createGain();
          n.gain.value = v;
          return n;
        };
        ((this.out = g(1)),
          (this.pad = g(0)),
          (this.note = g(0)),
          (this.wet = g(0)),
          (this.sum = g(1)));
        let lp = c.createBiquadFilter();
        ((lp.type = "lowpass"),
          (lp.frequency.value = 2600),
          (lp.Q.value = 0.3));
        let eq = c.createBiquadFilter();
        ((eq.type = "peaking"),
          (eq.frequency.value = 190),
          (eq.Q.value = 0.7),
          (eq.gain.value = -2.5));
        (this.pad.connect(lp).connect(eq).connect(this.sum),
          this.note.connect(this.sum),
          this.sum.connect(this.out));
        ((this.lp = lp), this.sum.connect(this.wet), this.out.connect(out));
      }
      room() {
        if (this.conv) return;
        let c = this.ctx;
        ((this.conv = c.createConvolver()),
          (this.conv.normalize = !1),
setTimeout(() => {
            this.conv.buffer = Eg(
            c,
            {
              seconds: 5,
              rt: 4.6,
              pre: 0.03,
              bright: 4200,
              dark: 900,
              build: 0.09,
              taps: [],
            },
            this.rnd,
          );
          }, 700),
          this.wet.connect(this.conv).connect(this.out));
      }
      wave() {
        if (!this.w) {
          let h = [0, 1, 0.42, 0.2, 0.1, 0.05, 0.025],
            z = new Float32Array(h.length);
          this.w = this.ctx.createPeriodicWave(z, new Float32Array(h), {
            disableNormalization: !0,
          });
        }
        return this.w;
      }
      /* 軟琴槌的琴聲：起音慢一點點，高次泛音先退 */
      buffer(k) {
        let b = this.notes.get(k);
        if (b) return b;
        let sr = this.ctx.sampleRate,
          f = yishiHz(k),
          T = 1.75 * Math.pow(440 / f, 0.45),
          N = Math.ceil(sr * Math.min(6.5, T * 4.2));
        b = this.ctx.createBuffer(1, N, sr);
        let x = b.getChannelData(0);
        let parts = [
          [0.9988, 0.55, 1],
          [1.0012, 0.5, 0.93],
          [2.001, 0.34, 0.62],
          [3.003, 0.13, 0.42],
          [4.008, 0.055, 0.3],
          [5.02, 0.02, 0.2],
        ];
        if (!tones(x, N, parts.map(([m, a, t]) => [(as * f * m) / sr, a, Math.exp(-1 / (T * t * sr))]))) for (let [m, a, t] of parts) {
          let w = (as * f * m) / sr,
            q = 2 * Math.cos(w),
            s1 = Math.sin(-w),
            s2 = Math.sin(-2 * w),
            d = Math.exp(-1 / (T * t * sr)),
            env = a;
          for (let n = 0; n < N; n++) {
            let s = q * s1 - s2;
            ((s2 = s1), (s1 = s), (x[n] += s * env), (env *= d));
          }
        }
        let A = Math.floor(sr * 0.014),
          R = Math.floor(sr * 0.4);
        for (let n = 0; n < A; n++)
          x[n] *= 0.5 - 0.5 * Math.cos((Math.PI * n) / A);
        for (let n = 0; n < R; n++) x[N - 1 - n] *= n / R;
        this.notes.set(k, b);
        return b;
      }
      warm() {
        return [57, 64, 71, 78, 84].map((k) => () => this.buffer(k));
      }
      play(n, t, v, pan) {
        let keys = [57, 64, 71, 78, 84],
          k = keys.reduce((a, b) =>
            Math.abs(b - n) < Math.abs(a - n) ? b : a,
          ),
          c = this.ctx,
          s = c.createBufferSource(),
          g = c.createGain(),
          p = this.engine.pan(pan);
        ((s.buffer = this.buffer(k)),
          (s.playbackRate.value = Math.pow(2, (n - k) / 12)),
          (g.gain.value = v * 0.2),
          s.connect(g).connect(p).connect(this.note),
          this.engine.once(
            s,
            [g, p],
            t,
            t + s.buffer.duration / s.playbackRate.value + 0.02,
          ));
      }
      chord(t) {
        let c = this.ctx,
          r = this.rnd,
          i = this.step % 8,
          first = this.mix.fresh;
        this.mix.fresh = !1;
        let up = first ? 3 : 4.4,
          end = t + 17.5;
        yishiChords[i].forEach((n, j) => {
          for (let q of [-1, 1]) {
            let o = c.createOscillator(),
              g = c.createGain(),
              p = this.engine.pan(q * (0.18 + 0.13 * j)),
              f = yishiHz(n);
            (o.setPeriodicWave(this.wave()),
              (o.frequency.value = f),
              (o.detune.value = q * r.range(2.2, 4)));
            let v = [0.036, 0.034, 0.03, 0.026, 0.02][j];
            (g.gain.setValueAtTime(0, t),
              g.gain.linearRampToValueAtTime(v * 0.55, t + up * 0.5),
              g.gain.linearRampToValueAtTime(v, t + up),
              g.gain.setValueAtTime(v, t + 7),
              g.gain.setTargetAtTime(0, t + 7, 3.1),
              g.gain.linearRampToValueAtTime(0, end),
              o.connect(g).connect(p).connect(this.pad),
              this.engine.once(o, [g, p], t, end + 0.02));
          }
        });
        let k = this.mix.keep;
        if (k > 0) {
          (this.play(
            yishiChords[i][0] + (yishiChords[i][0] < 50 ? 12 : 0),
            t + 0.02,
            0.5,
            -0.15,
          ),
            this.play(yishiChords[i][1], t + 0.4, 0.34, 0.12));
          for (let [at, n, v] of yishiTunes[i]) {
            if (at !== 0 && at !== 4.2 && r.next() > k) continue;
            this.play(
              n,
              t + at + r.range(0, 0.05),
              v * r.range(0.85, 1),
              r.range(-0.35, 0.35),
            );
          }
          if (r.next() < k * 0.45)
            this.play(
              yishiTunes[i][3][1] + (yishiTunes[i][3][1] > 81 ? 0 : 12),
              t + r.range(5.3, 5.8),
              0.2,
              r.sign() * 0.5,
            );
        }
        ((this.last = t), this.step++);
      }
      scene(name, t, sec) {
        let m = yishiMix[name],
          s = Math.max(0.6, sec / 3);
        if (!m) return void this.stop(t, s);
        this.room();
        let was = this.mix;
        this.mix = { ...m, fresh: !was || !was.pad };
        for (let [n, v] of [
          [this.pad, m.pad],
          [this.note, m.note],
          [this.wet, m.wet],
        ])
          (n.gain.cancelScheduledValues(t), n.gain.setTargetAtTime(v, t, s));
        (this.engine.amb.gain.cancelScheduledValues(t),
          this.engine.amb.gain.setTargetAtTime(m.amb, t, s));
        m.pad
          ? this.next === 1 / 0 && (this.next = t + 0.3)
          : (this.next = 1 / 0);
      }
      stop(t, s = 1) {
        for (let n of [this.pad, this.note])
          (n.gain.cancelScheduledValues(t), n.gain.setTargetAtTime(0, t, s));
        ((this.next = 1 / 0), (this.mix = null));
      }
      /* 療癒島的呼吸開始時，和弦跟著一起換 */
      breath(t) {
        this.next !== 1 / 0 &&
          ((this.next = t - this.last >= 4 ? t : t + 12),
          this.pump(t + 0.5, t));
      }
      pump(e, now) {
        this.next < now && (this.next = now + 0.05);
        for (; this.next < e;) {
          let t = this.next;
          ((this.next = t + 12), this.chord(t));
        }
      }
    },
    /* 手機側邊靜音時，瀏覽器會把合成的聲音一起關掉；選了開聲音才改用播放音樂的模式 */
    yishiSession = (() => {
      let a = null;
      return (on) => {
        try {
          navigator.audioSession &&
            (navigator.audioSession.type = on ? "playback" : "auto");
        } catch {}
        try {
          if (on) {
            if (!a) {
              let n = 4e3,
                v = new DataView(new ArrayBuffer(44 + n)),
                w = (o, s) =>
                  [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
              (w(0, "RIFF"),
                v.setUint32(4, 36 + n, !0),
                w(8, "WAVEfmt "),
                v.setUint32(16, 16, !0),
                v.setUint16(20, 1, !0),
                v.setUint16(22, 1, !0),
                v.setUint32(24, 8e3, !0),
                v.setUint32(28, 8e3, !0),
                v.setUint16(32, 1, !0),
                v.setUint16(34, 8, !0),
                w(36, "data"),
                v.setUint32(40, n, !0));
              for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
              let s = "";
              for (let i = 0; i < 44 + n; i++)
                s += String.fromCharCode(v.getUint8(i));
              ((a = new Audio("data:audio/wav;base64," + btoa(s))),
                (a.loop = !0),
                a.setAttribute("playsinline", ""));
            }
            let p = a.play();
            p && p.catch(() => {});
          } else a && a.pause();
        } catch {}
      };
    })();
  var Cg = {};
  hs(Cg, {
    CUE_INFO: () => En,
    SCENES: () => Ag,
    createAudio: () => P_,
    renderOffline: () => I_,
  });
  function __(r) {
    let e = r >>> 0,
      t = () => {
        e = (e + 1831565813) >>> 0;
        let n = e;
        return (
          (n = Math.imul(n ^ (n >>> 15), n | 1)),
          (n ^= n + Math.imul(n ^ (n >>> 7), n | 61)),
          ((n ^ (n >>> 14)) >>> 0) / 4294967296
        );
      };
    return {
      next: t,
      range: (n, i) => n + (i - n) * t(),
      sign: () => (t() < 0.5 ? -1 : 1),
      pick: (n) => n[Math.floor(t() * n.length) % n.length],
    };
  }
  function it(r, e, t, n) {
    let i = (as * Math.min(e, n * 0.45)) / n,
      s = Math.cos(i),
      a = Math.sin(i) / (2 * t),
      o,
      c,
      l;
    r === "lp"
      ? ((c = 1 - s), (o = c / 2), (l = o))
      : r === "hp"
        ? ((c = -(1 + s)), (o = -c / 2), (l = o))
        : ((o = a), (c = 0), (l = -a));
    let h = 1 + a,
      u = (-2 * s) / h,
      d = (1 - a) / h;
    ((o /= h), (c /= h), (l /= h));
    let p = 0,
      f = 0,
      g = 0,
      m = 0;
    return Object.assign((v) => {
      let x = o * v + c * p + l * f - u * g - d * m;
      return ((f = p), (p = v), (m = g), (g = x), x);
    }, { k: [o, c, l, u, d] });
  }
  function rn(r, e, t, n, i, s, { attack: a = 0.0012, bend: o = 1 } = {}) {
    let c = Math.floor(t * e),
      l = Math.min(r.length - c, Math.floor(i * 7.5 * e)),
      h = 0;
    if (o === 1 && partialInto(r, c, l, (as * n) / e, Math.exp(-1 / (i * e)), Math.exp(-1 / (a * e)), s)) return;
    for (let u = 0; u < l; u++) {
      let d = u / e,
        p = o === 1 ? n : n * (1 + (o - 1) * Math.min(1, d / (i * 3)));
      ((h += (as * p) / e),
        (r[c + u] +=
          s * Math.sin(h) * Math.exp(-d / i) * (1 - Math.exp(-d / a))));
    }
  }
  function Pt(r, e, t, n, i, s, a) {
    let o = Math.floor(n * e),
      c = Math.min(r.length - o, Math.floor(i * e));
    if (hissInto(r, o, c, e, t, s, a)) return;
    for (let l = 0; l < c; l++) {
      let h = t.next() * 2 - 1;
      for (let u of a) h = u(h);
      r[o + l] += h * s(l / e, l / c);
    }
  }
  function Vn(r, e, t) {
    let n = polished(r, it("hp", 32, 0.7, e), Math.floor(e * 0.002), Math.floor(e * 0.04)) ?? 0;
    if (!n) for (let s of r) {
      let a = it("hp", 32, 0.7, e),
        o = Math.floor(e * 0.002),
        c = Math.floor(e * 0.04);
      for (let l = 0; l < s.length; l++) {
        let h = a(s[l]);
        l < o && (h *= l / o);
        let u = s.length - 1 - l;
        (u < c && (h *= u / c),
          (s[l] = h),
          Math.abs(h) > n && (n = Math.abs(h)));
      }
    }
    let i = n > 0 ? t / n : 0;
    for (let s of r) for (let a = 0; a < s.length; a++) s[a] *= i;
    return r;
  }
  function Eg(r, e, t) {
    let n = r.sampleRate,
      i = Math.ceil(e.seconds * n),
      s = r.createBuffer(2, i, n),
      a = Math.floor(e.pre * n),
      o = Math.log(1e3) / e.rt;
    for (let c = 0; c < 2; c++) {
      let l = s.getChannelData(c),
        h = 0,
        u = 0,
        d = 0,
        p = 0,
        g = e.taps.length ? 0.72 : 1;
      if (!reverbInto(l, i, a, e, n, t, g)) {
      for (let v = a; v < i; v++) {
        let x = (v - a) / n;
        if (!((v - a) & 255)) {
          let M =
            e.dark +
            (e.bright - e.dark) * Math.exp((-x * 3.2) / Math.sqrt(e.rt));
          p = 1 - Math.exp((-as * M) / n);
        }
        let y = t.next() * 2 - 1;
        ((h += p * (y - h)), (u += p * (h - u)), (d += 0.012 * (u - d)));
        let _ = (i - v) / i;
        l[v] =
          (u - d) *
          Math.exp(-o * x) *
          (1 - Math.exp(-x / e.build)) *
          Math.min(1, _ * 6);
      }
      let f = 0;
      for (let v = 0; v < i; v++) f += l[v] * l[v];
      let m = Math.sqrt(g / Math.max(f, 1e-12));
      for (let v = 0; v < i; v++) l[v] *= m;
      }
      if (e.taps.length) {
        let v = e.taps.reduce((x, [, y]) => x + y * y, 0);
        for (let [x, y] of e.taps) {
          let _ = Math.floor(x * t.range(0.94, 1.06) * n),
            M = Math.floor(n * 0.0011),
            b = y * Math.sqrt((1 - g) / v) * t.sign(),
            w = Math.sqrt(M * 0.375);
          for (let C = 0; C < M && _ + C < i; C++)
            l[_ + C] += (b / w) * 0.5 * (1 - Math.cos((as * C) / M));
        }
      }
    }
    return s;
  }
  function w_(r, e, t) {
    let { ctx: n, engine: i, rnd: s } = r,
      a = s.pick(b_[e.kind]),
      o = n.createOscillator();
    o.setPeriodicWave(e.kind === "dove" ? i.waves().coo : i.waves().whistle);
    let c = n.createGain();
    c.gain.value = 0;
    let l = n.createBiquadFilter();
    ((l.type = "lowpass"), (l.frequency.value = e.air), (l.Q.value = 0.4));
    let h = i.pan(e.pan + s.range(-0.06, 0.06)),
      u = n.createGain();
    u.gain.value = e.near;
    let d = n.createGain();
    ((d.gain.value = e.far),
      o.connect(c).connect(l).connect(h),
      h.connect(u).connect(r.dry),
      h.connect(d).connect(r.wet));
    let p = n.createOscillator();
    p.frequency.value = e.kind === "dove" ? s.range(17, 24) : s.range(26, 44);
    let f = n.createGain();
    ((f.gain.value = e.pitch * (e.kind === "dove" ? 0.006 : 0.011)),
      p.connect(f).connect(o.frequency));
    let g = e.pitch * s.range(0.97, 1.03),
      m = s.range(0.55, 1),
      v = s.range(0.92, 1.14),
      x = t;
    for (let [y, _, M, b, w, C] of a) {
      let P = b * v * s.range(0.93, 1.07),
        N = C * m * s.range(0.8, 1);
      (o.frequency.setValueAtTime(g * y, x),
        o.frequency.exponentialRampToValueAtTime(
          g * _ * s.range(0.99, 1.01),
          x + P * 0.42,
        ),
        o.frequency.exponentialRampToValueAtTime(g * M, x + P),
        c.gain.setValueAtTime(0, x),
        c.gain.linearRampToValueAtTime(N * 0.75, x + P * 0.18),
        c.gain.linearRampToValueAtTime(N, x + P * 0.45),
        c.gain.linearRampToValueAtTime(N * 0.4, x + P * 0.8),
        c.gain.linearRampToValueAtTime(0, x + P),
        (x += P + w * v + 0.004));
    }
    return (
      p.start(t),
      p.stop(x + 0.03),
      i.once(o, [c, l, h, u, d, p, f], t, x + 0.03),
      x
    );
  }
  function T_(r, e, t, n) {
    let { ctx: i, rnd: s } = r,
      a = 146.83,
      o = i.createGain();
    o.gain.value = 0.054 * n;
    let c = i.createGain();
    ((c.gain.value = 0.55), o.connect(r.input), o.connect(c).connect(t.input));
    let l = null;
    for (let [f, g, m, v] of S_)
      for (let x of v ? [-0.5, 0.5] : [0]) {
        let y = i.createOscillator(),
          _ = i.createGain();
        y.frequency.value = a * f + x * v;
        let M = g * (v ? (x < 0 ? 0.74 : 0.34) : 1);
        (_.gain.setValueAtTime(0, e),
          _.gain.linearRampToValueAtTime(M, e + 0.006 + 0.01 / f),
          _.gain.setTargetAtTime(M * 0.62, e + 0.03, 0.12),
          _.gain.setTargetAtTime(0, e + 0.45, m * 0.55));
        let b = e + Math.min(En.bell.length, 0.45 + m * 4.2);
        (_.gain.setTargetAtTime(0, b - m * 0.45, m * 0.07),
          y.connect(_).connect(o),
          r.once(y, [_], e, b),
          (!l || b > l.stop) && (l = { o: y, stop: b }));
      }
    let h = i.createBufferSource();
    ((h.buffer = r.noise("brown")), (h.loop = !0));
    let u = i.createBiquadFilter();
    ((u.type = "lowpass"), (u.frequency.value = 520), (u.Q.value = 0.6));
    let d = i.createGain();
    (d.gain.setValueAtTime(0, e),
      d.gain.linearRampToValueAtTime(3.2, e + 0.006),
      d.gain.setTargetAtTime(0, e + 0.012, 0.022),
      h.connect(u).connect(d).connect(o),
      r.once(h, [u, d], e, e + 0.35));
    let p = l.o.onended;
    ((r.live += 2),
      (l.o.onended = () => {
        (p(), o.disconnect(), c.disconnect(), (r.live -= 2));
      }));
  }
  function E_(r, e, t, n) {
    let { ctx: i, rnd: s } = r,
      a = 293.66,
      o = i.createGain();
    o.gain.value = 0.027 * n;
    let c = i.createGain();
    ((c.gain.value = 0.9), o.connect(r.input), o.connect(c).connect(t.input));
    let l = e + En.light.length,
      h;
    [
      [1, 0.8, 1.9, 0.24],
      [1.5, 1, 2.3, 0.31],
      [2, 0.55, 2.8, 0.43],
      [3, 0.24, 3.3, 0],
      [4, 0.1, 3.6, 0],
    ].forEach(([g, m, v, x]) => {
      for (let y of x ? [-0.5, 0.5] : [0]) {
        let _ = i.createOscillator(),
          M = i.createGain();
        _.frequency.value = a * g + y * x;
        let b = m * (x ? (y < 0 ? 0.76 : 0.3) : 1);
        (M.gain.setValueAtTime(0, e),
          M.gain.setTargetAtTime(b, e + 0.02, v * 0.45),
          M.gain.setTargetAtTime(0, e + v + 1.2, 1.15),
          M.gain.setTargetAtTime(0, l - 0.5, 0.09),
          _.connect(M).connect(o),
          r.once(_, [M], e, l),
          (h = _));
      }
    });
    let u = i.createBufferSource();
    ((u.buffer = r.noise("pink")), (u.loop = !0));
    let d = i.createBiquadFilter();
    ((d.type = "bandpass"), (d.frequency.value = a * 2), (d.Q.value = 5));
    let p = i.createGain();
    (p.gain.setValueAtTime(0, e),
      p.gain.setTargetAtTime(1.3, e + 0.02, 1),
      p.gain.setTargetAtTime(0, e + 3, 0.9),
      u.connect(d).connect(p).connect(o),
      r.once(u, [d, p], e, l - 1));
    let f = h.onended;
    ((r.live += 2),
      (h.onended = () => {
        (f(), o.disconnect(), c.disconnect(), (r.live -= 2));
      }));
  }
  function A_(r, e, t, n, i) {
    let { ctx: s } = r,
      a = i ? Tn.in : Tn.out,
      o = s.createBufferSource();
    ((o.buffer = r.noise("pink")), (o.loop = !0));
    let c = s.createBiquadFilter();
    ((c.type = "bandpass"), (c.Q.value = i ? 1.5 : 1.1));
    let l = s.createBiquadFilter();
    ((l.type = "lowpass"),
      (l.Q.value = 0.5),
      (l.frequency.value = i ? 1900 : 1200));
    let h = s.createGain(),
      u = s.createGain();
    ((u.gain.value = 0.35),
      c.frequency.setValueAtTime(i ? 420 : 760, e),
      c.frequency.linearRampToValueAtTime(i ? 980 : 300, e + a));
    let d = new Float32Array(65),
      p = 0.24 * n;
    for (let f = 0; f < 65; f++) {
      let g = f / 64;
      d[f] =
        p *
        (i
          ? Math.pow(Math.sin(Math.PI * Math.pow(g, 1.25)), 1.4)
          : Math.pow(Math.sin(Math.PI * Math.pow(g, 0.6)), 1.5));
    }
    ((d[0] = 0),
      (d[64] = 0),
      h.gain.setValueAtTime(0, 0),
      h.gain.setValueCurveAtTime(d, e, a),
      o.connect(c).connect(l).connect(h),
      h.connect(r.input),
      h.connect(u).connect(t.input),
      r.once(o, [c, l, h, u], e, e + a + 0.02));
  }
  function V0(r, { level: e, slits: t, slow: n = 5 }) {
    let i = r.noise("pink");
    t.forEach(([s, a, o, c]) => {
      let l = r.filter("bp", s, a),
        h = r.gain(e * o * 0.08),
        u = r.pan(c);
      (r.sway(l.detune, 420, n * 0.8),
        r.sway(h.gain, e * o * 1.05, n, "gust"),
        i.connect(l).connect(h).connect(u),
        r.send(u, 0.86, 0));
    });
  }
  function G0(r, e, t) {
    let n = r.noise("brown", 0.93),
      i = r.filter("lp", t, 0.5),
      s = r.gain(e);
    (r.sway(s.gain, e * 0.25, 7), n.connect(i).connect(s), r.send(s, 1, 0));
  }
  function Bh(r, e) {
    for (let { first: t, gap: n, ...i } of e)
      r.every(t, (s) => w_(r, i, s) + r.rnd.range(n[0], n[1]));
  }
  function P_() {
    let r = null,
      e = null,
      t = null,
      n = 0,
      i = { name: null, seconds: 4 },
      s = !1,
      a = !1,
      o = !1,
      c = null,
      l = new Map(),
      h = (_) => {
        try {
          return _();
        } catch {
          return;
        }
      },
      u = () => s || a;
    function d() {
      !e ||
        r.state !== "running" ||
        h(() => e.pump(r.currentTime + 1.4, r.currentTime));
    }
    function p(_) {
      (_ && !n && (n = setInterval(d, 400)),
        !_ && n && (clearInterval(n), (n = 0)));
    }
    let f = 0;
    function g(_) {
      if (!o) return;
      (clearTimeout(f), yishiSession(!u()));
      let M = r.currentTime;
      h(() => {
        if (u())
          (t.gain.cancelScheduledValues(M),
            t.gain.setTargetAtTime(0, M, _ / 4),
            (f = setTimeout(
              () => {
                u() && (p(!1), h(() => r.suspend().catch(() => {})));
              },
              _ * 1e3 + 400,
            )));
        else {
          let b = () => {
            let w = r.currentTime;
            (t.gain.cancelScheduledValues(w),
              t.gain.setTargetAtTime(1, w + 0.02, _ / 3));
            for (let C of e.scenes) C.wake && !C.out && C.wake(w);
            (p(!0), d());
          };
          r.state === "running"
            ? b()
            : r.resume().then(
                () => {
                  u() || b();
                },
                () => {},
              );
        }
      });
    }
    function m() {
      let { name: _, seconds: M } = i,
        b = r.currentTime + 0.05,
        w = e.current;
      if (!(w && w.name === _)) {
        if (_ === null) {
          (w && w.release(b, W0(M, 0.08, 30)),
            e.music.stop(b, Math.max(0.3, M / 4)));
          return;
        }
        (e.startScene(_, M, b), d());
      }
    }
    async function v() {
      return o
        ? (!u() && r.state !== "running" && h(() => r.resume().catch(() => {})),
          !0)
        : c ||
            ((c = (async () => {
              try {
                let _ = window.AudioContext || window.webkitAudioContext;
                if (!_) return !1;
                (yishiSession(!0), (r ??= new _({ latencyHint: "playback" })));
                let M = r.resume(),
                  b = r.createBufferSource();
                if (
                  ((b.buffer = r.createBuffer(1, 1, r.sampleRate)),
                  b.connect(r.destination),
                  b.start(0),
                  (b.onended = () => b.disconnect()),
                  await Promise.race([
                    M,
                    new Promise((F) => {
                      setTimeout(F, 5000);
                    }),
                  ]),
                  r.state !== "running")
                )
                  return !1;
                await Promise.race([soundReady(), new Promise((F) => setTimeout(F, 1500))]);
                ((e = new kh(r)),
                  (t = r.createGain()),
                  (t.gain.value = 0),
                  e.output.connect(t).connect(r.destination),
                  (o = !0),
                  (a = document.hidden),
                  document.addEventListener("visibilitychange", () => {
                    ((a = document.hidden), g(a ? 0.5 : 1.6));
                  }));
                let w = () => {
                  !u() &&
                    r.state !== "running" &&
                    h(() =>
                      r.resume().then(
                        () => p(!0),
                        () => {},
                      ),
                    );
                };
                (window.addEventListener("pointerdown", w, { passive: !0 }),
                  window.addEventListener("keydown", w, { passive: !0 }),
                  g(4),
                  i.name && m());
                let C = ["court", "hall", "void", "open"]
                    .map((F) => () => e.warmUp(F))
                    .concat(
                      [
                        "door",
                        "step",
                        "match",
                        "incense",
                        "wood",
                        "dissolve",
                        "water",
                        "lamp",
                        "paper",
                      ].map((F) => () => {
                        e.objects.get(F)?.length || e.object(F);
                      }),
                    )
                    .concat(e.music.warm()),
                  P = window.requestIdleCallback
                    ? (F) => window.requestIdleCallback(F, { timeout: 3e3 })
                    : (F) => setTimeout(F, 250),
                  N = () => {
                    let F = C.shift();
                    F && (h(F), P(N));
                  };
                return (P(N), !0);
              } catch {
                return !1;
              } finally {
                c = null;
              }
            })()),
            c);
    }
    function x(_, M = 4) {
      let b = _ == null || _ === "none" ? null : _;
      (b !== null && !Ag.includes(b)) ||
        ((i = { name: b, seconds: Number.isFinite(M) ? M : 4 }), o && h(m));
    }
    function y(_, M = {}) {
      if (!o || u() || r.state !== "running" || !Object.hasOwn(En, _)) return 0;
      let b = r.currentTime;
      return b - (l.get(_) ?? -1) < 0.08
        ? 0
        : (l.set(_, b),
          h(() => e.playCue(_, b + 0.02 + (M.delay || 0), M)) ?? 0);
    }
    return {
      unlock: v,
      setScene: x,
      cue: y,
      setMuted(_) {
        let M = !!_;
        M !== s && ((s = M), g(M ? 0.5 : 1.2));
      },
      note(_, M = 0.5, b = 0) {
        !o || u() || r.state !== "running" || h(() => e.music.play(_, r.currentTime + 0.03, M, b));
      },
      get muted() {
        return s;
      },
      get ready() {
        return o;
      },
      get stats() {
        return o
          ? {
              nodes: e.live,
              scenes: e.scenes.length,
              spaces: e.spaces.size,
              state: r.state,
            }
          : null;
      },
    };
  }
  async function I_({
    timeline: r,
    seconds: e,
    sampleRate: t = 48e3,
    seed: n = 7,
    wallStart: i = 0,
  }) {
    let s = window.OfflineAudioContext || window.webkitOfflineAudioContext,
      a = new s(2, Math.ceil(e * t), t),
      o = new kh(a, { seed: n, wallClock: () => i });
    o.output.connect(a.destination);
    for (let c of [...r].sort((l, h) => l.at - h.at))
      (o.pump(c.at, 0),
        c.scene && o.startScene(c.scene, c.fade ?? 0.5, c.at),
        c.cue && o.playCue(c.cue, c.at, c.options));
    return (o.pump(e, 0), a.startRendering());
  }
  var Ag,
    En,
    as,
    Xi,
    W0,
    Tn,
    _i,
    Gn,
    M_,
    Tg,
    Fh,
    kh,
    X0,
    b_,
    S_,
    C_,
    R_,
    L_,
    Rg = Dt(() => {
      ((Ag = [
        "gate",
        "incense",
        "hall",
        "threshold",
        "islands",
        "silence",
        "leave",
      ]),
        (En = {
          door: { length: 5.4, marks: { knock: 0, open: 1.3, stop: 4.05 } },
          step: { length: 0.5, marks: {} },
          match: { length: 2.4, marks: { strike: 0, flame: 0.24 } },
          incense: { length: 2.4, marks: { ash: 0, rim: 0.66 } },
          bell: { length: 16, marks: { strike: 0 } },
          wood: { length: 0.6, marks: {} },
          light: { length: 9, marks: { peak: 3.2 } },
          dissolve: { length: 4.6, marks: {} },
          water: { length: 2.4, marks: { touch: 0.05 } },
          lamp: { length: 3.4, marks: { place: 0, flame: 0.8 } },
          breathIn: { length: 4, marks: {} },
          breathOut: { length: 6, marks: {} },
          paper: { length: 1.4, marks: {} },
        }),
        (as = Math.PI * 2),
        (Xi = (r) => Math.pow(10, r / 20)),
        (W0 = (r, e, t) => Math.min(t, Math.max(e, r))),
        (Tn = { period: 12, in: 4, hold: 2, out: 6 }));
      _i = (r, e) => (t, n) =>
        (1 - Math.exp(-t / r)) * Math.exp(-t / e) * Math.min(1, (1 - n) * 8);
      ((Gn = (r, e, t = 1) =>
        Array.from({ length: t }, () => new Float32Array(Math.ceil(r * e)))),
        (M_ = {
          door(r, e, { knock: t = !0 } = {}) {
            let n = t ? 0 : -1.25,
              i = Gn(r, En.door.length + n),
              s = i[0];
            if (t)
              for (let [d, p] of [
                [0.01, 1],
                [0.47, 0.72],
              ])
                ([
                  [92, 0.085, 0.6],
                  [167, 0.06, 0.5],
                  [251, 0.04, 0.3],
                ].forEach(([f, g, m]) => rn(s, r, d, f, g, m * p)),
                  [
                    [418, 0.11, 0.2],
                    [887, 0.13, 0.15],
                    [1327, 0.08, 0.1],
                    [1961, 0.06, 0.06],
                    [2790, 0.035, 0.03],
                  ].forEach(([f, g, m]) =>
                    rn(s, r, d + 0.001, f * e.range(0.995, 1.005), g, m * p),
                  ),
                  Pt(s, r, e, d, 0.06, _i(0.001, 0.008), [
                    it("lp", 1400, 0.7, r),
                  ]));
            let a = 1.3 + n,
              o = 3.95 + n,
              c = new Float32Array(s.length),
              l = a;
            for (; l < o;) {
              let d = (l - a) / (o - a),
                p =
                  13 +
                  30 * Math.sin(Math.PI * Math.pow(d, 0.8)) +
                  6 * Math.sin(d * 17),
                f = Math.pow(Math.sin(Math.PI * d), 0.8) * e.range(0.35, 1),
                g = Math.floor(r * e.range(8e-4, 0.0016)),
                m = Math.floor(l * r);
              for (let v = 0; v < g && m + v < c.length; v++)
                c[m + v] += f * 0.5 * (1 - Math.cos((as * v) / g));
              l += (1 / p) * e.range(0.72, 1.3);
            }
            let h = [
              [178, 7, 1.1],
              [326, 10, 1],
              [548, 12, 0.7],
              [905, 12, 0.36],
              [1420, 9, 0.14],
            ].map(([d, p, f]) => [it("bp", d, p, r), f]);
            for (let d = 0; d < s.length; d++) {
              let p = 0;
              for (let [f, g] of h) p += f(c[d]) * g;
              s[d] += p * 2.4;
            }
            Pt(
              s,
              r,
              e,
              a - 0.1,
              o - a + 0.4,
              (d, p) => 2.6 * Math.pow(Math.sin(Math.PI * p), 1.4),
              [it("lp", 130, 0.7, r), it("lp", 130, 0.7, r)],
            );
            let u = 4.05 + n;
            return (
              [
                [61, 0.15, 0.42],
                [104, 0.1, 0.32],
                [149, 0.07, 0.2],
                [233, 0.04, 0.09],
              ].forEach(([d, p, f]) => rn(s, r, u, d, p, f, { attack: 0.004 })),
              Vn(i, r, Xi(-10))
            );
          },
          step(r, e) {
            let t = Gn(r, En.step.length),
              n = t[0],
              i = e.range(0.92, 1.08);
            (rn(n, r, 0.004, 88 * i, 0.026, 0.42, { attack: 0.003 }),
              rn(n, r, 0.004, 171 * i, 0.02, 0.4, { attack: 0.002 }),
              rn(n, r, 0.005, 366 * i, 0.012, 0.3, { attack: 0.0015 }),
              Pt(
                n,
                r,
                e,
                0.004,
                0.09,
                (a, o) => 1.6 * _i(0.0015, 0.013)(a, o),
                [it("lp", 950 * i, 0.7, r)],
              ));
            let s = e.range(0.028, 0.045);
            return (
              Pt(n, r, e, s, 0.24, (a, o) => 0.6 * _i(0.012, 0.045)(a, o), [
                it("bp", 1700 * i, 0.6, r),
                it("lp", 3800, 0.7, r),
              ]),
              rn(n, r, s + 0.075, 118 * i, 0.02, 0.24, { attack: 0.004 }),
              Vn(t, r, Xi(-15))
            );
          },
          match(r, e) {
            let t = Gn(r, En.match.length),
              n = t[0],
              i = 1,
              s = 0;
            (Pt(
              n,
              r,
              e,
              0.005,
              0.27,
              (c, l) => (
                --s < 0 &&
                  ((s = Math.floor(r * e.range(0.002, 0.008))),
                  (i = e.range(0.25, 1))),
                0.8 * i * Math.sin(Math.PI * Math.pow(l, 0.7))
              ),
              [
                it("hp", 1500, 0.7, r),
                it("bp", 3400, 0.5, r),
                it("lp", 6500, 0.7, r),
              ],
            ),
              Pt(n, r, e, 0.22, 1.1, (c, l) => 1.5 * _i(0.05, 0.2)(c, l), [
                it("lp", 1300, 0.6, r),
                it("hp", 160, 0.7, r),
              ]));
            let a = 0.5,
              o = 0.5;
            return (
              Pt(
                n,
                r,
                e,
                0.4,
                1.95,
                (c, l) => (
                  e.next() < 14 / r && (o = e.range(0.25, 1)),
                  (a += (o - a) * 9e-4),
                  0.5 * a * Math.min(1, c / 0.25) * Math.pow(1 - l, 1.5)
                ),
                [it("bp", 420, 0.7, r)],
              ),
              Vn(t, r, Xi(-17))
            );
          },
          incense(r, e) {
            let t = Gn(r, En.incense.length),
              n = t[0];
            for (let i = 0; i < 46; i++) {
              let s = i / 46;
              Pt(
                n,
                r,
                e,
                0.01 + 0.42 * Math.pow(s, 0.9) + e.range(0, 0.01),
                e.range(0.006, 0.018),
                (
                  (a) => (o, c) =>
                    a * Math.sin(Math.PI * c)
                )(e.range(0.2, 0.8) * (1 - s * 0.7)),
                [it("bp", e.range(800, 2400), 1.1, r)],
              );
            }
            return (
              rn(n, r, 0.4, 151, 0.035, 0.16, { attack: 0.006 }),
              [
                [1187, 0.34, 0.1],
                [2263, 0.2, 0.05],
                [3391, 0.11, 0.025],
                [742, 0.26, 0.05],
              ].forEach(([i, s, a]) =>
                rn(n, r, 0.66, i, s, a, { attack: 0.002 }),
              ),
              Pt(n, r, e, 0.9, 1.4, (i, s) => 0.05 * Math.sin(Math.PI * s), [
                it("bp", 1500, 0.6, r),
              ]),
              Vn(t, r, Xi(-19))
            );
          },
          wood(r, e) {
            let t = Gn(r, En.wood.length),
              n = t[0],
              i = e.range(0.84, 1.16),
              s = e.next() < 0.45;
            for (let [a, o] of s
              ? [
                  [0.004, 0.55],
                  [e.range(0.07, 0.16), 1],
                ]
              : [[0.004, 1]])
              ([
                [146, 0.05, 0.55],
                [331, 0.055, 0.7],
                [774, 0.032, 0.4],
                [1306, 0.02, 0.2],
                [2170, 0.011, 0.09],
              ].forEach(([c, l, h]) =>
                rn(n, r, a, c * i * e.range(0.985, 1.015), l, h * o),
              ),
                Pt(
                  n,
                  r,
                  e,
                  a,
                  0.03,
                  (c, l) => 0.3 * o * _i(8e-4, 0.004)(c, l),
                  [it("bp", 1300 * i, 0.8, r)],
                ));
            return Vn(t, r, Xi(-17));
          },
          dissolve(r, e) {
            let t = En.dissolve.length,
              n = Gn(r, t, 2),
              i = 0.03;
            for (; i < t - 0.4;) {
              let s = i / t,
                a = e.range(420, 1500) * (1 + s * 1.7),
                o = e.range(0.004, 0.02) * (1 + s),
                c =
                  Math.pow(e.next(), 2.2) *
                  Math.pow(1 - s, 1.5) *
                  Math.min(1, i / 0.35) *
                  0.6,
                l = e.range(-1, 1) * (0.25 + 0.75 * s);
              (rn(n[0], r, i, a, o, c * Math.sqrt((1 - l) / 2)),
                rn(n[1], r, i, a, o, c * Math.sqrt((1 + l) / 2)),
                (i += e.range(0.3, 1.7) / (85 * Math.pow(1 - s, 2.4) + 3)));
            }
            for (let s of n)
              (Pt(
                s,
                r,
                e,
                0,
                t,
                (a, o) =>
                  0.13 * Math.pow(Math.sin(Math.PI * Math.pow(o, 0.42)), 2),
                [it("bp", 1900, 0.5, r)],
              ),
                Pt(
                  s,
                  r,
                  e,
                  0,
                  2.6,
                  (a, o) =>
                    0.7 * Math.pow(Math.sin(Math.PI * Math.pow(o, 0.6)), 2),
                  [it("lp", 260, 0.7, r)],
                ));
            return Vn(n, r, Xi(-17));
          },
          water(r, e) {
            let t = Gn(r, En.water.length),
              n = t[0],
              i = e.range(0.9, 1.12);
            return (
              Pt(n, r, e, 0.045, 0.05, (s, a) => 0.2 * _i(0.002, 0.01)(s, a), [
                it("bp", 1900, 0.8, r),
              ]),
              [
                [0.055, 412, 0.055, 0.8, 1.5],
                [0.175, 655, 0.032, 0.36, 1.4],
                [0.31, 530, 0.04, 0.22, 1.45],
                [0.56, 790, 0.022, 0.1, 1.35],
                [0.83, 610, 0.03, 0.06, 1.4],
              ].forEach(([s, a, o, c, l]) =>
                rn(n, r, s * e.range(0.94, 1.08), a * i, o, c, {
                  attack: 0.004,
                  bend: l,
                }),
              ),
              Pt(
                n,
                r,
                e,
                0.05,
                2.2,
                (s, a) =>
                  0.5 *
                  (0.6 + 0.4 * Math.sin(as * 1.7 * s)) *
                  Math.min(1, s / 0.12) *
                  Math.pow(1 - a, 2.4),
                [it("lp", 540, 0.8, r), it("hp", 140, 0.7, r)],
              ),
              Vn(t, r, Xi(-16))
            );
          },
          lamp(r, e) {
            let t = Gn(r, En.lamp.length),
              n = t[0];
            for (let [a, o] of [
              [0.006, 1],
              [0.105, 0.38],
              [0.165, 0.16],
            ])
              [
                [208, 0.03, 0.4],
                [1136, 0.05, 0.34],
                [2417, 0.034, 0.16],
                [3560, 0.02, 0.07],
              ].forEach(([c, l, h]) =>
                rn(n, r, a, c * e.range(0.99, 1.01), l, h * o, {
                  attack: 0.002,
                }),
              );
            Pt(n, r, e, 0.78, 0.8, (a, o) => 1.5 * _i(0.045, 0.13)(a, o), [
              it("lp", 760, 0.7, r),
              it("hp", 120, 0.7, r),
            ]);
            let i = 0.5,
              s = 0.5;
            return (
              Pt(
                n,
                r,
                e,
                0.9,
                2.45,
                (a, o) => (
                  e.next() < 11 / r && (s = e.range(0.2, 1)),
                  (i += (s - i) * 8e-4),
                  0.8 * i * Math.min(1, a / 0.3) * Math.pow(1 - o, 1.3)
                ),
                [it("bp", 360, 0.8, r)],
              ),
              Vn(t, r, Xi(-16))
            );
          },
          paper(r, e) {
            let t = Gn(r, En.paper.length, 2),
              n = [
                [0.02, 0.46, 1],
                [0.56, 0.36, 0.7],
              ];
            return (
              t.forEach((i, s) => {
                for (let [a, o, c] of n) {
                  let l = Math.floor(o * 150);
                  for (let h = 0; h < l; h++) {
                    let u = e.next(),
                      d =
                        c *
                        Math.pow(e.next(), 2.6) *
                        Math.pow(Math.sin(Math.PI * u), 1.2) *
                        (s ? 0.8 : 1);
                    Pt(
                      i,
                      r,
                      e,
                      a + u * o,
                      e.range(0.002, 0.007),
                      (p, f) => d * Math.sin(Math.PI * f),
                      [it("bp", e.range(1300, 4600), 1, r)],
                    );
                  }
                  Pt(
                    i,
                    r,
                    e,
                    a,
                    o,
                    (h, u) => 0.16 * c * Math.pow(Math.sin(Math.PI * u), 1.5),
                    [it("bp", 2500, 0.5, r), it("lp", 5200, 0.7, r)],
                  );
                }
                Pt(i, r, e, 0.99, 0.2, (a, o) => 0.6 * _i(0.01, 0.035)(a, o), [
                  it("lp", 420, 0.7, r),
                ]);
              }),
              Vn(t, r, Xi(-17))
            );
          },
          ember(r, e) {
            let t = Gn(r, 0.16),
              n = t[0],
              i = e.next() < 0.4 ? 2 : 1;
            for (let s = 0; s < i; s++) {
              let a = 0.003 + s * e.range(0.02, 0.07),
                o = e.range(620, 2300);
              (rn(n, r, a, o, e.range(0.004, 0.012), 0.8 / (s + 1), {
                attack: 9e-4,
              }),
                rn(n, r, a, o * 0.37, e.range(0.008, 0.018), 0.5 / (s + 1), {
                  attack: 0.0014,
                }),
                Pt(n, r, e, a, 0.03, (c, l) => 0.5 * _i(9e-4, 0.005)(c, l), [
                  it("bp", o * 1.4, 0.8, r),
                ]));
            }
            return Vn(t, r, 0.5);
          },
          tile(r, e) {
            let t = Gn(r, 0.3),
              n = t[0],
              i = e.range(0.85, 1.2);
            for (let [s, a] of e.next() < 0.5
              ? [
                  [0.004, 1],
                  [e.range(0.05, 0.12), 0.45],
                ]
              : [[0.004, 1]])
              ([
                [312, 0.014, 0.6],
                [547, 0.01, 0.55],
                [861, 0.007, 0.4],
                [1390, 0.004, 0.25],
              ].forEach(([o, c, l]) =>
                rn(n, r, s, o * i * e.range(0.96, 1.04), c, l * a, {
                  attack: 0.0014,
                }),
              ),
                Pt(
                  n,
                  r,
                  e,
                  s,
                  0.12,
                  (o, c) => 1.1 * a * _i(0.0015, 0.018)(o, c),
                  [it("bp", 980 * i, 0.5, r)],
                ));
            return Vn(t, r, 0.5);
          },
          creak(r, e) {
            let t = e.range(0.7, 1.3),
              n = Gn(r, t + 0.35),
              i = n[0],
              s = new Float32Array(i.length),
              a = e.range(16, 26),
              o = e.range(-6, 16),
              c = 0.02;
            for (; c < t;) {
              let u = c / t,
                d = Math.pow(Math.sin(Math.PI * u), 1.1) * e.range(0.3, 1),
                p = Math.floor(r * e.range(9e-4, 0.0018)),
                f = Math.floor(c * r);
              for (let g = 0; g < p && f + g < s.length; g++)
                s[f + g] += d * 0.5 * (1 - Math.cos((as * g) / p));
              c += e.range(0.7, 1.35) / (a + o * u);
            }
            let l = e.range(0.8, 1.2),
              h = [
                [212, 9, 1],
                [407, 12, 1],
                [689, 14, 0.55],
                [1130, 12, 0.22],
              ].map(([u, d, p]) => [it("bp", u * l, d, r), p]);
            for (let u = 0; u < i.length; u++) {
              let d = 0;
              for (let [p, f] of h) d += p(s[u]) * f;
              i[u] = d;
            }
            return Vn(n, r, 0.5);
          },
        }),
        (Tg = { step: 4, wood: 3, water: 2, ember: 8, creak: 3, tile: 5 }),
        (Fh = {
          open: {
            seconds: 2.6,
            rt: 2,
            pre: 0.045,
            bright: 5200,
            dark: 1500,
            build: 0.05,
            taps: [
              [0.061, 0.5],
              [0.097, 0.42],
              [0.148, 0.36],
              [0.211, 0.25],
            ],
          },
          court: {
            seconds: 1.9,
            rt: 1.4,
            pre: 0.012,
            bright: 4600,
            dark: 1300,
            build: 0.012,
            taps: [
              [0.019, 0.6],
              [0.031, 0.5],
              [0.047, 0.42],
              [0.073, 0.3],
            ],
          },
          hall: {
            seconds: 6,
            rt: 5.8,
            pre: 0.026,
            bright: 3600,
            dark: 620,
            build: 0.04,
            taps: [
              [0.028, 0.5],
              [0.043, 0.46],
              [0.067, 0.36],
              [0.094, 0.3],
            ],
          },
          void: {
            seconds: 5.5,
            rt: 6.2,
            pre: 0.05,
            bright: 2600,
            dark: 480,
            build: 0.55,
            taps: [],
          },
        }));
      ((kh = class r {
        constructor(e, { seed: t, wallClock: n } = {}) {
          ((this.ctx = e),
            (this.rnd = __(t ?? Math.floor(Math.random() * 4294967295))),
            (this.wallClock = n || (() => Date.now() / 1e3 - e.currentTime)),
            (this.spaces = new Map()),
            (this.objects = new Map()),
            (this.scenes = []),
            (this.live = 0),
            (this.input = e.createGain()));
          let i = e.createBiquadFilter();
          ((i.type = "highpass"), (i.frequency.value = 30), (i.Q.value = 0.6));
          let s = e.createWaveShaper();
          ((s.curve = r.ceilingCurve()),
            (this.output = e.createGain()),
            (this.amb = e.createGain()),
            (this.amb.gain.value = 1.3));
          let a = e.createWaveShaper(),
            o = e.createGain();
          ((a.curve = r.ceilingCurve(0.62, 0.3)),
            (o.gain.value = 1.5),
            this.input.connect(i).connect(s).connect(this.amb).connect(o),
            o.connect(a).connect(this.output),
            (this.music = new YishiMusic(this, o)));
        }
        static ceilingCurve(n = 0.34, i = 0.15) {
          let t = new Float32Array(8193);
          for (let s = 0; s < 8193; s++) {
            let a = (s / 8192) * 2 - 1,
              o = Math.abs(a),
              c = o <= n ? o : n + i * Math.tanh((o - n) / i);
            t[s] = Math.sign(a) * c;
          }
          return t;
        }
        noise(e) {
          if (((this.noises ??= {}), this.noises[e])) return this.noises[e];
          let { ctx: t, rnd: n } = this,
            i = t.sampleRate,
            s = Math.floor(i * (e === "brown" ? 8.7 : 7.1)),
            a = Math.floor(i * 0.5),
            o = t.createBuffer(2, s, i);
          for (let c = 0; c < 2; c++) {
            if (noiseInto(o.getChannelData(c), s, a, e === "brown", n)) continue;
            let l = new Float32Array(s + a),
              h = 0;
            if (e === "brown") {
              let p = 0;
              for (let f = 0; f < l.length; f++)
                ((p = p * 0.9965 + (n.next() * 2 - 1) * 0.09), (l[f] = p));
            } else {
              let p = 0,
                f = 0,
                g = 0;
              for (let m = 0; m < l.length; m++) {
                let v = n.next() * 2 - 1;
                ((p = 0.99765 * p + v * 0.099046),
                  (f = 0.963 * f + v * 0.2965164),
                  (g = 0.57 * g + v * 1.0526913),
                  (l[m] = p + f + g + v * 0.1848));
              }
            }
            let u = o.getChannelData(c);
            for (let p = 0; p < s; p++) {
              let f = l[p];
              if (p < a) {
                let g = (p / a) * Math.PI * 0.5;
                f = f * Math.sin(g) + l[s + p] * Math.cos(g);
              }
              ((u[p] = f), (h += f * f));
            }
            let d = 0.2 / Math.sqrt(h / s);
            for (let p = 0; p < s; p++) u[p] *= d;
          }
          return ((this.noises[e] = o), o);
        }
        drift(e = "even") {
          if (((this.drifts ??= {}), this.drifts[e])) return this.drifts[e];
          let t = 64,
            n = 64,
            i = Array.from({ length: t }, (o, c) =>
              e === "gust"
                ? c % 4 === 1
                  ? this.rnd.range(0.55, 1)
                  : Math.pow(this.rnd.next(), 2) * 0.35
                : this.rnd.range(-1, 1),
            ),
            s = this.ctx.createBuffer(1, t * n, 8e3),
            a = s.getChannelData(0);
          for (let o = 0; o < a.length; o++) {
            let c = Math.floor(o / n),
              l = 0.5 - 0.5 * Math.cos(((o % n) / n) * Math.PI);
            a[o] = i[c] * (1 - l) + i[(c + 1) % t] * l;
          }
          return ((this.drifts[e] = s), s);
        }
        waves() {
          if (!this.waveCache) {
            let e = (t) => {
              let n = new Float32Array(t.length + 1);
              return (
                t.forEach((i, s) => {
                  n[s + 1] = i;
                }),
                this.ctx.createPeriodicWave(new Float32Array(n.length), n, {
                  disableNormalization: !0,
                })
              );
            };
            this.waveCache = {
              whistle: e([1, 0.09, 0.035]),
              coo: e([1, 0.22, 0.06, 0.02]),
            };
          }
          return this.waveCache;
        }
        object(e, t) {
          let n = t && t.knock === !1 ? `${e}:quiet` : e,
            i = this.objects.get(n) || [];
          if ((this.objects.set(n, i), i.length < (Tg[e] || 1))) {
            let s = M_[e](this.ctx.sampleRate, this.rnd, t),
              a = this.ctx.createBuffer(
                s.length,
                s[0].length,
                this.ctx.sampleRate,
              );
            return (
              s.forEach((o, c) => a.getChannelData(c).set(o)),
              i.push(a),
              a
            );
          }
          return this.rnd.pick(i);
        }
        space(e, t) {
          let n = this.spaces.get(e);
          if (!n) {
            ((this.impulses ??= {}),
              (this.impulses[e] ??= Eg(this.ctx, Fh[e], this.rnd)));
            let i = this.ctx.createGain(),
              s = this.ctx.createConvolver();
            ((s.normalize = !1),
              (s.buffer = this.impulses[e]),
              i.connect(s).connect(this.input),
              (n = { input: i, conv: s, until: 0 }),
              this.spaces.set(e, n),
              (this.live += 2));
          }
          return ((n.until = Math.max(n.until, t)), n);
        }
        warmUp(e) {
          ((this.impulses ??= {}),
            Fh[e] && (this.impulses[e] ??= Eg(this.ctx, Fh[e], this.rnd)));
        }
        pan(e) {
          if (!this.ctx.createStereoPanner) return this.ctx.createGain();
          let t = this.ctx.createStereoPanner();
          return ((t.pan.value = W0(e, -1, 1)), t);
        }
        once(e, t, n, i) {
          ((this.live += 1 + t.length),
            (e.onended = () => {
              this.live -= 1 + t.length;
              try {
                e.disconnect();
              } catch {}
              for (let s of t)
                try {
                  s.disconnect();
                } catch {}
            }),
            e.start(n),
            e.stop(i));
        }
        startScene(e, t, n) {
          this.music.scene(e, n, W0(t, 0.08, 30));
          let i = this.scenes[this.scenes.length - 1],
            s = W0(t, 0.08, 30);
          i && i.end === 1 / 0 && i.release(n, s);
          let a = this.scenes.filter((l) => l.out && n < l.end);
          a.length > 2 && a.slice(0, a.length - 2).forEach((l) => l.cut(n));
          let o = L_[e];
          if (!o) return null;
          let c = new X0(this, e, n, s);
          return (o(c, this.rnd), this.scenes.push(c), c);
        }
        get current() {
          let e = this.scenes[this.scenes.length - 1];
          return e && e.end === 1 / 0 ? e : null;
        }
        pump(e, t = 0) {
          this.music.pump(e, t);
          for (let n of this.scenes) n.pump(e, t);
          this.scenes = this.scenes.filter((n) =>
            t > n.end + 0.4 ? (n.dispose(), !1) : !0,
          );
          for (let [n, i] of this.spaces)
            !this.scenes.some((a) => a.spaceName === n && a.end === 1 / 0) &&
              t > i.until + Fh[n].seconds + 0.5 &&
              (i.input.disconnect(),
              i.conv.disconnect(),
              this.spaces.delete(n),
              (this.live -= 2));
        }
        playCue(e, t, n = {}) {
          let i = this.current,
            s = i ? i.spaceName : "open",
            a = En[e];
          if (!a) return 0;
          let o = this.space(s, t + a.length + 1),
            { ctx: c, rnd: l } = this,
            h = (n.gain ?? 1) * (s === "void" ? 0.75 : 1),
            u = { open: 0.35, court: 0.4, hall: 0.55, void: 0.6 }[s];
          if (e === "bell" || e === "light")
            return ((e === "bell" ? T_ : E_)(this, t, o, h), a.length);
          if (e === "breathIn" || e === "breathOut")
            return (
              A_(this, t, o, h, e === "breathIn"),
              e === "breathIn" && this.music.breath(t),
              e === "breathIn" && i && i.syncBreath && i.syncBreath(t),
              a.length
            );
          let d = c.createBufferSource();
          ((d.buffer = this.object(e, n)),
            (d.playbackRate.value = Tg[e]
              ? l.range(0.96, 1.04)
              : l.range(0.99, 1.01)));
          let p = c.createGain();
          p.gain.value = h;
          let f = c.createGain();
          f.gain.value = h * u;
          let g = this.pan(n.pan ?? 0);
          return (
            d.connect(g),
            g.connect(p).connect(this.input),
            g.connect(f).connect(o.input),
            this.once(
              d,
              [g, p, f],
              t,
              t + d.buffer.duration / d.playbackRate.value + 0.02,
            ),
            a.length
          );
        }
      }),
        (X0 = class r {
          constructor(e, t, n, i) {
            ((this.engine = e),
              (this.ctx = e.ctx),
              (this.rnd = e.rnd),
              (this.name = t),
              (this.at = n),
              (this.end = 1 / 0),
              (this.out = !1),
              (this.nodes = []),
              (this.sources = []),
              (this.voices = []),
              (this.spaceName = C_[t]));
            let s = e.space(this.spaceName, n + i),
              a = (l) => {
                let h = this.gain(R_[t]),
                  u = this.gain(0),
                  d = this.gain(1),
                  p = this.gain(1);
                return (
                  h.connect(u).connect(d).connect(p).connect(l),
                  u.gain.setValueCurveAtTime(r.curve(!0), n, i),
                  { input: h, fadeOut: d, cut: p }
                );
              },
              o = a(e.input),
              c = a(s.input);
            ((this.buses = [o, c]), (this.dry = o.input), (this.wet = c.input));
          }
          static curve(e) {
            let n = new Float32Array(65);
            for (let i = 0; i < 65; i++) {
              let s = (i / 64) * Math.PI * 0.5;
              n[i] = e ? Math.sin(s) : Math.cos(s);
            }
            return (e || (n[64] = 0), n);
          }
          release(e, t) {
            ((this.out = !0), (this.end = e + t));
            for (let n of this.buses)
              n.fadeOut.gain.setValueCurveAtTime(r.curve(!1), e, t);
            for (let n of this.sources)
              try {
                n.stop(this.end + 0.05);
              } catch {}
            this.engine.space(this.spaceName, this.end);
          }
          cut(e) {
            if (!this.wasCut) {
              this.wasCut = !0;
              for (let t of this.buses)
                (t.cut.gain.setValueAtTime(1, e),
                  t.cut.gain.linearRampToValueAtTime(0, e + 0.25));
              this.end = Math.min(this.end, e + 0.25);
              for (let t of this.sources)
                try {
                  t.stop(e + 0.3);
                } catch {}
            }
          }
          dispose() {
            for (let e of this.nodes)
              try {
                e.disconnect();
              } catch {}
            ((this.engine.live -= this.nodes.length),
              (this.nodes = []),
              (this.sources = []),
              (this.voices = []));
          }
          keep(e) {
            return (this.nodes.push(e), (this.engine.live += 1), e);
          }
          gain(e) {
            let t = this.keep(this.ctx.createGain());
            return ((t.gain.value = e), t);
          }
          pan(e) {
            return this.keep(this.engine.pan(e));
          }
          filter(e, t, n) {
            let i = this.keep(this.ctx.createBiquadFilter());
            return (
              (i.type = { lp: "lowpass", hp: "highpass", bp: "bandpass" }[e]),
              (i.frequency.value = t),
              (i.Q.value = n),
              i
            );
          }
          noise(e, t = 1) {
            let n = this.keep(this.ctx.createBufferSource());
            return (
              (n.buffer = this.engine.noise(e)),
              (n.loop = !0),
              (n.playbackRate.value = t),
              n.start(this.at, this.rnd.range(0, n.buffer.duration)),
              this.sources.push(n),
              n
            );
          }
          tone(e, { wave: t } = {}) {
            let n = this.keep(this.ctx.createOscillator());
            return (
              t && n.setPeriodicWave(t),
              (n.frequency.value = e),
              n.start(this.at),
              this.sources.push(n),
              n
            );
          }
          sway(e, t, n, i) {
            let s = this.keep(this.ctx.createBufferSource());
            ((s.buffer = this.engine.drift(i)),
              (s.loop = !0),
              (s.playbackRate.value = s.buffer.duration / (64 * n)));
            let a = this.gain(t);
            if (
              (s.connect(a).connect(e),
              s.start(this.at, this.rnd.range(0, s.buffer.duration)),
              this.sources.push(s),
              t > 100)
            )
              try {
                e.automationRate = "k-rate";
              } catch {}
          }
          send(e, t, n) {
            return (
              t > 0 && e.connect(this.gain(t)).connect(this.dry),
              n > 0 && e.connect(this.gain(n)).connect(this.wet),
              e
            );
          }
          every(e, t) {
            this.voices.push({ next: this.at + e, fire: t });
          }
          pump(e, t) {
            for (let n of this.voices)
              for (
                n.next < t && (n.next = n.realign ? n.realign(t) : t + 0.05);
                n.next < e && n.next < this.end;
              )
                n.next = Math.max(n.next + 0.05, n.fire(n.next));
          }
          object(
            e,
            t,
            {
              gain: n,
              rate: i = 1,
              pan: s = 0,
              dry: a = 0.3,
              wet: o = 0.8,
              soften: c = 0,
            },
          ) {
            let { ctx: l, engine: h } = this,
              u = l.createBufferSource();
            ((u.buffer = h.object(e)), (u.playbackRate.value = i));
            let d = h.pan(s),
              p = l.createGain(),
              f = l.createGain();
            ((p.gain.value = n * a), (f.gain.value = n * o));
            let g = [d, p, f];
            if (c) {
              let m = l.createBiquadFilter();
              ((m.type = "lowpass"),
                (m.frequency.value = c),
                (m.Q.value = 0.5),
                u.connect(m).connect(d),
                g.push(m));
            } else u.connect(d);
            (d.connect(p).connect(this.dry),
              d.connect(f).connect(this.wet),
              h.once(u, g, t, t + u.buffer.duration / i + 0.02));
          }
        }),
        (b_ = {
          bulbul: [
            [
              [0.86, 1, 0.92, 0.11, 0.06, 0.7],
              [1.1, 1.22, 1.04, 0.13, 0.05, 1],
              [0.94, 0.9, 0.78, 0.2, 0, 0.8],
            ],
            [
              [1, 1.16, 1.08, 0.09, 0.07, 0.6],
              [0.88, 0.84, 0.86, 0.1, 0.05, 0.8],
              [1.12, 1.24, 1, 0.17, 0.06, 1],
              [0.86, 0.82, 0.76, 0.12, 0, 0.5],
            ],
            [
              [1.05, 1.18, 0.96, 0.18, 0.1, 0.9],
              [0.98, 1.04, 0.84, 0.2, 0, 0.7],
            ],
            [
              [0.9, 0.94, 0.88, 0.08, 0.05, 0.5],
              [0.9, 0.95, 0.88, 0.08, 0.06, 0.6],
              [1.14, 1.26, 0.92, 0.24, 0, 1],
            ],
          ],
          dove: [
            [
              [0.97, 1, 0.98, 0.2, 0.12, 0.6],
              [0.98, 1.03, 0.99, 0.24, 0.2, 0.75],
              [1, 1.05, 0.96, 0.46, 0, 1],
            ],
            [
              [0.98, 1.02, 0.99, 0.22, 0.14, 0.7],
              [1, 1.05, 0.97, 0.44, 0.24, 1],
              [0.97, 0.99, 0.95, 0.2, 0, 0.5],
            ],
          ],
          whiteEye: [
            [
              [1, 1.06, 0.88, 0.09, 0.09, 0.8],
              [0.98, 1.02, 0.86, 0.08, 0, 0.6],
            ],
            [
              [1.04, 1.08, 0.9, 0.08, 0.07, 0.7],
              [1, 1.05, 0.87, 0.08, 0.1, 0.9],
              [0.96, 0.99, 0.84, 0.1, 0, 0.5],
            ],
          ],
        }));
      S_ = [
        [1, 1, 11, 0.42],
        [2, 0.8, 8.6, 0.55],
        [3, 0.62, 7, 0.7],
        [4, 0.3, 5, 0],
        [5, 0.2, 3.6, 0.9],
        [6, 0.13, 2.4, 0],
        [8, 0.07, 1.4, 0],
      ];
      ((C_ = {
        gate: "open",
        incense: "court",
        hall: "hall",
        threshold: "void",
        islands: "void",
        silence: "open",
        leave: "open",
      }),
        (R_ = {
          gate: 1.3,
          incense: 1.55,
          hall: 1.75,
          threshold: 0.95,
          islands: 2.5,
          silence: 0.9,
          leave: 1.45,
        }));
      L_ = {
        gate(r) {
          (G0(r, 0.11, 420),
            V0(r, {
              level: 0.95,
              slits: [
                [360, 3.4, 1, -0.45],
                [610, 5.5, 0.75, 0.4],
                [1180, 9, 0.22, 0.1],
              ],
              slow: 2.6,
            }),
            Bh(r, [
              {
                kind: "bulbul",
                pitch: 2350,
                pan: -0.55,
                near: 0.019,
                far: 0.1,
                air: 3600,
                first: 3.2,
                gap: [6, 12],
              },
              {
                kind: "dove",
                pitch: 505,
                pan: 0.6,
                near: 0.014,
                far: 0.075,
                air: 1500,
                first: 8.5,
                gap: [11, 19],
              },
              {
                kind: "bulbul",
                pitch: 2620,
                pan: 0.3,
                near: 0.008,
                far: 0.062,
                air: 3e3,
                first: 12.5,
                gap: [13, 24],
              },
            ]));
        },
        incense(r, e) {
          let t = r.noise("brown");
          ([
            [64, 14, 0.52],
            [97, 16, 0.44],
            [181, 18, 0.54],
            [263, 20, 0.38],
          ].forEach(([l, h, u]) => {
            let d = r.filter("bp", l, h),
              p = r.gain(u);
            (r.sway(p.gain, u * 0.35, 5.5),
              t.connect(d).connect(p),
              r.send(p, 0.69, 0));
          }),
            G0(r, 0.045, 500));
          let n = r.noise("pink", 0.8),
            i = r.filter("bp", 260, 0.7),
            s = r.gain(0.3),
            a = r.gain(0.75);
          (r.sway(s.gain, 0.2, 0.085),
            r.sway(a.gain, 0.25, 3.1),
            n.connect(i).connect(s).connect(a),
            r.send(a, 0.84, 0));
          let o = r.filter("bp", 900, 0.8),
            c = r.gain(0.04);
          (r.sway(c.gain, 0.035, 0.13),
            n.connect(o).connect(c),
            r.send(c, 0.85, 0),
            r.every(0.8, (l) => {
              let h = Math.pow(e.next(), 2.4);
              return (
                r.object("ember", l, {
                  gain: 0.04 + 0.3 * h,
                  rate: e.range(0.7, 1.25),
                  pan: e.range(-0.3, 0.3),
                  dry: 0.7,
                  wet: 0.35,
                  soften: 4200,
                }),
                l + (e.next() < 0.35 ? e.range(0.05, 0.3) : e.range(0.7, 3.4))
              );
            }),
            Bh(r, [
              {
                kind: "dove",
                pitch: 488,
                pan: -0.7,
                near: 0.003,
                far: 0.028,
                air: 1100,
                first: 14,
                gap: [18, 30],
              },
            ]));
        },
        hall(r, e) {
          let t = r.noise("brown", 0.8),
            n = r.filter("lp", 210, 0.6),
            i = r.gain(0.13);
          (r.sway(i.gain, 0.03, 8),
            t.connect(n).connect(i),
            r.send(i, 1, 0),
            [
              [104, 12, 0.34],
              [156, 15, 0.32],
              [233, 17, 0.26],
            ].forEach(([s, a, o]) => {
              let c = r.filter("bp", s, a),
                l = r.gain(o);
              (r.sway(l.gain, o * 0.4, 7),
                t.connect(c).connect(l),
                r.send(l, 0.61, 0));
            }),
            V0(r, {
              level: 0.37,
              slits: [
                [290, 3, 1, -0.2],
                [470, 5, 0.6, 0.25],
              ],
              slow: 3.6,
            }),
            r.every(4.2, (s) => {
              let a = e.next() < 0.38;
              return (
                r.object(a ? "creak" : "wood", s, {
                  gain: a ? e.range(0.06, 0.12) : e.range(0.2, 0.5),
                  rate: e.range(0.72, 1.02),
                  pan: e.range(-0.7, 0.7),
                  dry: 0.3,
                  wet: 0.85,
                  soften: 2400,
                }),
                s + e.range(5, 13)
              );
            }));
        },
        threshold(r, e) {
          let t = r.noise("brown", 0.7),
            n = r.filter("lp", 240, 0.5),
            i = r.gain(0.12);
          (i.gain.setValueAtTime(0.12, r.at),
            i.gain.linearRampToValueAtTime(0.03, r.at + 24),
            t.connect(n).connect(i),
            r.send(i, 1, 0));
          let s = 146.83;
          ([
            [1, 1, 0.62, 0],
            [2, 1.5, 0.62, -0.35],
            [3, 2, 0.5, 0.45],
            [4, 3, 0.28, -0.7],
            [5, 4, 0.2, 0.8],
            [6, 5, 0.14, -0.95],
            [8, 6, 0.09, 1],
          ].forEach(([a, o, c, l], h) => {
            let u = r.tone(s * a),
              d = r.gain(c * 0.024),
              p = r.pan(0);
            (u.frequency.setValueAtTime(s * a, r.at),
              u.frequency.exponentialRampToValueAtTime(
                s * o * e.range(0.997, 1.003),
                r.at + 20 + h,
              ),
              p.pan &&
                (p.pan.setValueAtTime(0, r.at),
                p.pan.linearRampToValueAtTime(l, r.at + 22)),
              r.sway(d.gain, c * 0.015, 2.4 + h * 0.45),
              u.connect(d).connect(p),
              r.send(p, 0.42, 0.8));
          }),
            r.every(
              2.5,
              (a) => (
                r.object("tile", a, {
                  gain: e.range(0.05, 0.13),
                  rate: e.range(0.8, 1.25),
                  pan: e.range(-0.9, 0.9),
                  dry: 0.2,
                  wet: 0.9,
                  soften: 2200,
                }),
                a + e.range(2.2, 6)
              ),
            ));
        },
        islands(r, e) {
          let t = r.gain(0.03),
            n = r.gain(0);
          ([
            [146.8, 0.72, t],
            [146.9, 0.12, t],
            [220.1, 0.5, t],
            [293.8, 0.18, n],
            [440.1, 0.07, n],
          ].forEach(([p, f, g]) => {
            let m = r.tone(p),
              v = r.gain(f * 0.0085);
            m.connect(v).connect(g);
          }),
            r.send(t, 0.9, 0),
            r.send(n, 0.94, 0));
          let i = r.noise("pink", 0.6),
            s = r.filter("bp", 340, 0.8),
            a = r.gain(0);
          (i.connect(s).connect(a), r.send(a, 0.7, 0));
          let o = (p) => {
              for (let [f, g, m, v] of [
                [t.gain, 1, 1.35, 1.75],
                [n.gain, 1, 1.9, 1.2],
                [a.gain, 0.016, 1.6, 1.3],
              ])
                (f.setTargetAtTime(g, p, m),
                  f.setTargetAtTime(
                    f === t.gain ? 0.02 : 0,
                    p + Tn.in + Tn.hold,
                    v,
                  ));
            },
            c = (p) => r.engine.wallClock() + p,
            l = (p) => {
              let f = c(p) % Tn.period;
              return p + (f < 0.05 ? 0 : Tn.period - f);
            },
            h = { next: l(r.at), fire: (p) => (o(p), l(p + 1)), realign: l };
          r.voices.push(h);
          let u = c(r.at) % Tn.period;
          u < Tn.in + Tn.hold - 0.5 &&
            (t.gain.setTargetAtTime(1, r.at, 1.35),
            t.gain.setTargetAtTime(0.02, r.at + Tn.in + Tn.hold - u, 1.75));
          let d = (p) => {
            for (let f of [t.gain, n.gain, a.gain]) f.cancelScheduledValues(p);
          };
          ((r.wake = (p) => {
            (d(p), t.gain.setTargetAtTime(0.02, p, 1), (h.next = l(p + 0.1)));
          }),
            (r.syncBreath = (p) => {
              (d(p),
                o(p),
                (h.next = l(p + Tn.period - 0.6)),
                h.next < p + Tn.period - 0.5 && (h.next += Tn.period));
            }),
            r.every(
              17,
              (p) => (
                r.object("water", p, {
                  gain: e.range(0.05, 0.1),
                  rate: e.range(1.1, 1.5),
                  pan: e.range(-0.7, 0.7),
                  dry: 0.05,
                  wet: 0.9,
                  soften: 1800,
                }),
                p + e.range(24, 46)
              ),
            ));
        },
        silence(r) {
          let e = (c, l, h, u) => {
              (c.setValueAtTime(0, r.at),
                c.setValueAtTime(0, r.at + h),
                c.linearRampToValueAtTime(l, r.at + u));
            },
            t = r.noise("brown", 0.93),
            n = r.filter("lp", 420, 0.5),
            i = r.gain(0);
          (e(i.gain, 0.05, 12, 27), t.connect(n).connect(i), r.send(i, 1, 0));
          let s = r.noise("pink"),
            a = r.filter("bp", 380, 3),
            o = r.gain(0);
          (e(o.gain, 0.1, 15, 30),
            r.sway(a.detune, 380, 5),
            s.connect(a).connect(o),
            r.send(o, 0.78, 0),
            Bh(r, [
              {
                kind: "dove",
                pitch: 500,
                pan: 0.5,
                near: 0.004,
                far: 0.036,
                air: 1200,
                first: 21,
                gap: [14, 22],
              },
            ]));
        },
        leave(r) {
          (G0(r, 0.085, 700),
            V0(r, {
              level: 0.6,
              slits: [
                [420, 3, 1, -0.35],
                [760, 4.6, 0.7, 0.4],
              ],
              slow: 3,
            }));
          let e = r.noise("pink", 1.12),
            t = r.filter("hp", 1700, 0.6),
            n = r.filter("lp", 6200, 0.5),
            i = r.gain(0.03),
            s = r.pan(0.25);
          (r.sway(i.gain, 0.17, 1.8, "gust"),
            r.sway(s.pan, 0.35, 6),
            e.connect(t).connect(n).connect(i).connect(s),
            r.send(s, 0.85, 0),
            Bh(r, [
              {
                kind: "bulbul",
                pitch: 2420,
                pan: -0.4,
                near: 0.04,
                far: 0.085,
                air: 5600,
                first: 2.2,
                gap: [4, 8.5],
              },
              {
                kind: "bulbul",
                pitch: 2700,
                pan: 0.5,
                near: 0.02,
                far: 0.07,
                air: 4800,
                first: 5.1,
                gap: [6, 12],
              },
              {
                kind: "whiteEye",
                pitch: 4300,
                pan: 0.15,
                near: 0.012,
                far: 0.03,
                air: 6500,
                first: 8.3,
                gap: [7, 14],
              },
              {
                kind: "dove",
                pitch: 512,
                pan: 0.7,
                near: 0.014,
                far: 0.06,
                air: 1700,
                first: 11.5,
                gap: [13, 22],
              },
            ]));
        },
      };
    });
  function Mi(r, e = () => 1) {
    let t = [],
      n = [],
      i = 0;
    for (let s of r)
      for (let a = 0; a < s.idx.length; a += 3) {
        let o = s.idx[a] * 3,
          c = s.idx[a + 1] * 3,
          l = s.idx[a + 2] * 3,
          h = s.pos,
          u = [h[c] - h[o], h[c + 1] - h[o + 1], h[c + 2] - h[o + 2]],
          d = [h[l] - h[o], h[l + 1] - h[o + 1], h[l + 2] - h[o + 2]],
          p = [
            u[1] * d[2] - u[2] * d[1],
            u[2] * d[0] - u[0] * d[2],
            u[0] * d[1] - u[1] * d[0],
          ],
          f = Math.hypot(...p);
        if (f < 1e-9) continue;
        ((p[0] /= f), (p[1] /= f), (p[2] /= f));
        let g =
          f *
          e(
            [
              (h[o] + h[c] + h[l]) / 3,
              (h[o + 1] + h[c + 1] + h[l + 1]) / 3,
              (h[o + 2] + h[c + 2] + h[l + 2]) / 3,
            ],
            p,
          );
        g > 0 &&
          ((i += g),
          n.push(i),
          t.push([
            h[o] + p[0] * 0.035,
            h[o + 1] + p[1] * 0.035,
            h[o + 2] + p[2] * 0.035,
            u,
            d,
            0.3 + 0.7 * Math.max(0, p[0] * q0[0] + p[1] * q0[1] + p[2] * q0[2]),
          ]));
      }
    return (s) => {
      let a = s() * i,
        o = 0,
        c = n.length - 1;
      for (; o < c;) {
        let d = (o + c) >> 1;
        n[d] < a ? (o = d + 1) : (c = d);
      }
      let l = s(),
        h = s();
      l + h > 1 && ((l = 1 - l), (h = 1 - h));
      let u = t[o];
      return [
        u[0] + u[3][0] * l + u[4][0] * h,
        u[1] + u[3][1] * l + u[4][1] * h,
        u[2] + u[3][2] * l + u[4][2] * h,
        u[5],
      ];
    };
  }
  function j0(r) {
    let e = r.width,
      t = r.height,
      n = r.getContext("2d").getImageData(0, 0, e, t).data,
      i = [];
    for (let s = 0; s < t; s += 2)
      for (let a = 0; a < e; a += 2)
        n[(s * e + a) * 4 + 3] > 120 && i.push(a, s);
    return i.length
      ? (s) => {
          let a = Math.floor((s() * i.length) / 2) * 2;
          return [(i[a] + s() * 2) / e, (i[a + 1] + s() * 2) / t];
        }
      : null;
  }
  var Hh,
    D_,
    U_,
    N_,
    Vh,
    q0,
    mt,
    Y0 = Dt(() => {
      dr();
      An();
      ((Hh = [72e3, 22e3, 9e3]),
        (D_ = {
          stream: [0, 0, 0, 0],
          spread: 0,
          center: [0, 0, 0],
          scale: [1, 1, 1],
          amp: 0.12,
          size: 1,
          k: 1,
          focus: 12,
          blur: 1,
          moon: 0,
          occ: 0,
          ring: [0, 0, 0, 0],
          ringK: 0,
          streamK: 1,
          lead: 0.1,
          tick: null,
        }),
        (U_ = `
attribute vec4 aA, aB, aR;
uniform float uT, uE, uByY, uArc, uAmpA, uAmpB, uSpA, uSpB, uSkA, uSkB, uLdA, uLdB, uSize, uPx, uFocus, uBlur, uK, uBreath, uPush, uStill, uRingK;
uniform vec2 uYr, uText; uniform vec3 uCA, uCB, uGA, uGB, uRay; uniform vec4 uSA, uSB, uRing, uWater;
varying float vA, vSoft, vHue, vTone;
vec3 abc(vec3 p){ return vec3(sin(p.z) + cos(p.y), sin(p.x) + cos(p.z), sin(p.y) + cos(p.x)); }
// 無散度的緩慢流場：兩層 ABC 流，互相彎折
vec3 curl(vec3 p){ vec3 q = p + 0.7 * abc(p * 0.53 + uT * 0.045); return abc(q + uT * 0.07) * 0.6 + abc(q * 2.17 - uT * 0.05) * 0.28; }
vec3 place(vec4 q, vec4 s, float sp, vec3 c, vec3 g, float amp, float sk, float ld, out float a){
  vec3 p = c + (q.xyz - c) * (q.w < 0.0 || g.z > 0.0 ? g : vec3(1.0)); a = q.w; // 縮放的 z 是 0：只縮放流動的那些
  if (q.w < 0.0) {
    float l = fract(aR.x * 7.13 + aR.y + uT * s.w * (0.7 + 0.6 * aR.z));
    p += s.xyz * l + (aR.wxy - 0.5) * 2.0 * sp * pow(l, 1.7); amp *= 0.10 + 1.3 * l;
    a = -q.w * sk * smoothstep(ld * 0.3, ld, l) * smoothstep(1.0, 0.55, l);
  }
  return p + curl(p * 0.42 + aR.xyz * 0.6) * amp;
}
void main(){
  float d = mix(aR.w, clamp((uYr.x - aB.y) / (uYr.x - uYr.y), 0.0, 1.0) * 0.86 + 0.14 * aR.w, uByY);
  float t = clamp(uE * 1.9 - d * 0.9, 0.0, 1.0), e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float a0, a1; vec3 pa = place(aA, uSA, uSpA, uCA, uGA, uAmpA, uSkA, uLdA, a0), pb = place(aB, uSB, uSpB, uCB, uGB, uAmpB, uSkB, uLdB, a1);
  float w = 4.0 * e * (1.0 - e); if (uStill > 0.5) w = 0.0;
  vec3 p = mix(pa, pb, e); p += w * uArc * (curl(p * 0.16 + aR.yzx * 1.7) * 0.9 + vec3(0.0, 0.35 + 0.5 * aR.z, 0.0));
  float a = mix(a0, a1, e);
  // 鐘聲、呼吸的環
  float rr = length(p.xz - uRing.xz), wave = exp(-pow((rr - uRing.w) / 0.42, 2.0)) * uRingK; p.y += wave * 0.16; a *= 1.0 + wave * 1.6;
  // 手指經過，輕輕讓開
  vec3 v = p - cameraPosition; float s = max(dot(v, uRay), 0.01); vec3 o = v - uRay * s; float od = length(o) / s; p += normalize(o + 1e-5) * exp(-od * od * 130.0) * uPush * s * 0.055;
  #ifdef WATER
  // 水面這一份：水上的畫倒影，水下的隔著水看
  float up = p.y - uWater.y; if (up > 0.0) { p.y = uWater.y - up; a *= 0.42 * exp(-up * 0.35); } else a *= exp(up * 0.75);
  p.x += 0.025 * sin(p.z * 9.0 + uT * 1.2); vec3 dv = p - cameraPosition; float q = (uWater.y - cameraPosition.y) / min(dv.y, -1e-3); vec2 h = cameraPosition.xz + dv.xz * q - uWater.xz; a *= smoothstep(uWater.w, uWater.w * 0.93, length(h));
  #endif
  vec4 m = viewMatrix * vec4(p, 1.0); float z = max(-m.z, 0.02); gl_Position = projectionMatrix * m;
  float big = pow(aR.z, 9.0), px = uPx * uSize * (15.0 + 13.0 * aR.y + 52.0 * big) / z, coc = uPx * uBlur * 46.0 * abs(1.0 / z - 1.0 / uFocus) * (0.5 + big);
  float full = sqrt(px * px + coc * coc), cap = 34.0 * uPx; vSoft = clamp(coc / max(full, 1e-3), 0.0, 1.0); full = min(full, cap);
  a *= pow(min(1.0, px / full), 1.25) * min(1.0, full / (1.15 * uPx)); gl_PointSize = max(full, 1.15 * uPx);
  a *= (0.42 + 0.58 * aR.x) * (0.86 + 0.14 * sin(uT * (0.35 + aR.y) + aR.w * 40.0)) * (0.90 + 0.10 * uBreath) * (1.0 + big);
  a *= smoothstep(0.22, 1.3, z) * exp(-z * 0.014); vec2 n = gl_Position.xy / gl_Position.w; // 字的位置讓暗
  a *= 1.0 - 0.80 * uText.x * smoothstep(-0.12, -0.42, n.y) * smoothstep(1.0, 0.62, abs(n.x)) - 0.72 * uText.y * smoothstep(0.46, 0.62, n.y);
  vA = a * uK; vHue = aR.y; vTone = aR.w; if (vA < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`),
        (N_ = `
precision highp float; varying float vA, vSoft, vHue, vTone; uniform float uMoon, uOcc;
void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float core = exp(-d * d * 4.2) - 0.015, disc = smoothstep(1.0, 0.70, d) * (0.55 + 0.45 * d * d);
  float a = clamp(mix(core, disc * 0.55, smoothstep(0.55, 0.98, vSoft)) * vA, 0.0, 1.0);
  vec3 warm = mix(vec3(1.0, 0.925, 0.80), vec3(0.90, 0.68, 0.38), smoothstep(0.45, 0.95, vHue)), moon = mix(vec3(0.74, 0.82, 1.0), vec3(1.0, 0.94, 0.84), smoothstep(0.62, 0.9, vTone));
  gl_FragColor = vec4(mix(warm, moon, uMoon) * a, a * uOcc); }`),
        (Vh = class {
          constructor(e) {
            ((this.tier = e),
              (this.max = Hh[e]),
              (this.scene = new Un()),
              (this.forms = {}),
              (this.time = 0),
              (this.E = 1),
              (this.fade = 1),
              (this.pending = null),
              (this.queue = null),
              (this.calm = 0),
              (this._calm = 0),
              (this.k = 1),
              (this.text = [0, 0]),
              (this._text = [0, 0]),
              (this.mouse = [0, 0]),
              (this._mouse = [0, 0]),
              (this.stir = 0),
              (this.push = 0),
              (this.idle = 9),
              (this.still = !1),
              (this.water = null));
            let t = this.max,
              n = kt(20261225),
              i = new Uint16Array(t * 4);
            for (let c = 0; c < t * 4; c++) i[c] = n() * 65535;
            let s = (...c) => ({
              value: c.length > 1 ? new Vi[`Vector${c.length}`](...c) : c[0],
            });
            this.U = {
              uT: s(0),
              uE: s(1),
              uByY: s(0),
              uArc: s(1),
              uAmpA: s(0.1),
              uAmpB: s(0.1),
              uSpA: s(0),
              uSpB: s(0),
              uSkA: s(1),
              uSkB: s(1),
              uLdA: s(0.1),
              uLdB: s(0.1),
              uSize: s(1),
              uPx: s(1),
              uFocus: s(12),
              uBlur: s(1),
              uK: s(1),
              uBreath: s(0),
              uPush: s(0),
              uStill: s(0),
              uRingK: s(0),
              uMoon: s(0),
              uOcc: s(0),
              uYr: s(10, 0),
              uText: s(0, 0),
              uCA: s(0, 0, 0),
              uCB: s(0, 0, 0),
              uGA: s(1, 1, 1),
              uGB: s(1, 1, 1),
              uRay: s(0, 0, -1),
              uSA: s(0, 0, 0, 0),
              uSB: s(0, 0, 0, 0),
              uRing: s(0, 0, 0, 0),
              uWater: s(0, 0, 0, 1),
            };
            let a = (this.geo = new Re());
            (a.setAttribute("aR", new He(i, 4, !0)), a.setDrawRange(0, t));
            let o = (c, l) => {
              let h = new or(
                a,
                new zt({
                  uniforms: this.U,
                  vertexShader: U_,
                  fragmentShader: N_,
                  defines: c,
                  transparent: !0,
                  depthWrite: !1,
                  depthTest: l,
                  blending: b0,
                  blendSrc: Mh,
                  blendDst: Os,
                  blendEquation: ui,
                  toneMapped: !1,
                }),
              );
              return ((h.frustumCulled = !1), this.scene.add(h), h);
            };
            ((this.main = o({}, !0)),
              (this.refl = o({ WATER: 1 }, !1)),
              (this.refl.visible = !1),
              (this.geo_ = {}), this.add("none"),
              this.set("none"));
          }
          get count() {
            return this.geo.drawRange.count;
          }
          add(e, n = {}, opt) {
            let attr = null, make = () => new He(buildForm(e, this.max, this.geo_, opt) || new Float32Array(this.max * 4), 4);
            let o = this.forms[e],
              c = (this.forms[e] = {
                ...D_,
                ...n,
                name: e,
                get attr() { return (attr ??= make()); },
              });
            return (
              o &&
                (this.A === o &&
                  ((this.A = c), this.geo.setAttribute("aA", c.attr)),
                this.B === o &&
                  ((this.B = c), this.geo.setAttribute("aB", c.attr))),
              c
            );
          }
          has(e) {
            return !!this.forms[e];
          }
          set(e) {
            let t = this.forms[e];
            t &&
              ((this.A = this.B = t),
              (this.E = 1),
              (this.run = null),
              (this.pending = null),
              this.geo.setAttribute("aA", t.attr),
              this.geo.setAttribute("aB", t.attr));
          }
          to(e, t = 6, { byY: n = null, arc: i = 1 } = {}) {
            let s = this.forms[e];
            if (!(!s || (this.B === s && !this.pending))) {
              if (this.still || this.E < 0.97) {
                this.pending = s;
                return;
              }
              ((this.A = this.B),
                (this.B = s),
                this.geo.setAttribute("aA", this.A.attr),
                this.geo.setAttribute("aB", s.attr),
                (this.E = 0),
                (this.run = { dur: t }),
                (this.pending = null),
                (this.U.uArc.value = i),
                (this.U.uByY.value = n ? 1 : 0),
                n && this.U.uYr.value.set(...n));
            }
          }
          lower() {
            return this.tier >= 2 || this.count <= Hh[2]
              ? !1
              : (this.tier++,
                this.geo.setDrawRange(0, Math.min(this.max, Hh[this.tier])),
                !0);
          }
          point(e, t) {
            ((this.mouse = [e, t]), (this.stir = 1), (this.idle = 0));
          }
          settle(e) {
            ((this.time = e),
              (this._text = [...this.text]),
              (this._calm = this.calm),
              (this.fade = this.pending ? 0 : 1));
          }
          update(e, t) {
            let n = this.U,
              i = (d) => 1 - Math.exp(-e * d);
            this._calm += (this.calm - this._calm) * i(1.2);
            let s = 1 - 0.58 * this._calm;
            if (
              (this.still || (this.time += e * s),
              this.run &&
                this.E < 1 &&
                (this.E = Math.min(
                  1,
                  this.E + (e / this.run.dur) * (1 - 0.3 * this._calm),
                )),
              this.pending)
            ) {
              if (
                ((this.fade = Math.max(0, this.fade - e * 1.8)), this.fade <= 0)
              ) {
                let d = this.pending;
                this.set(d.name);
              }
            } else this.fade = Math.min(1, this.fade + e * 0.7);
            for (let d = 0; d < 2; d++)
              ((this._text[d] += (this.text[d] - this._text[d]) * i(1.6)),
                (this._mouse[d] += (this.mouse[d] - this._mouse[d]) * i(5)));
            ((this.idle += e),
              this.idle > 0.35 && (this.stir = 0),
              (this.push += (this.stir - this.push) * i(this.stir ? 3 : 0.8)));
            let a = this.A,
              o = this.B,
              c = this.E;
            for (let d of a === o ? [o] : [a, o])
              d.tick && d.tick(d, this.time, t);
            let l = (d) => J(a[d], o[d], c);
            ((n.uT.value = this.time),
              (n.uE.value = c),
              (n.uAmpA.value = a.amp),
              (n.uAmpB.value = o.amp),
              (n.uSpA.value = a.spread),
              (n.uSpB.value = o.spread),
              (n.uSkA.value = a.streamK),
              (n.uSkB.value = o.streamK),
              (n.uLdA.value = a.lead),
              (n.uLdB.value = o.lead),
              n.uSA.value.set(...a.stream),
              n.uSB.value.set(...o.stream),
              n.uCA.value.set(...a.center),
              n.uCB.value.set(...o.center),
              n.uGA.value.set(...a.scale),
              n.uGB.value.set(...o.scale),
              (n.uSize.value = l("size")),
              (n.uFocus.value = l("focus")),
              (n.uBlur.value = l("blur")),
              (n.uMoon.value = l("moon")),
              (n.uOcc.value = l("occ")));
            let h = o.ringK ? o : a;
            (n.uRing.value.set(...h.ring),
              (n.uRingK.value = l("ringK")),
              (n.uK.value =
                l("k") *
                this.k *
                this.fade *
                (1 - 0.5 * this._calm) *
                Math.pow(Hh[0] / this.count, 0.22)),
              (n.uPx.value = t.r.getPixelRatio() * st(t.h / 760, 0.85, 1.5)),
              n.uText.value.set(...this._text),
              (n.uStill.value = this.still ? 1 : 0));
            let u = (t.time % 12) / 12;
            ((n.uBreath.value = this.still
              ? 0
              : (0.5 - 0.5 * Math.cos(u * 6.2832)) *
                Math.min(1, this.idle / 4)),
              (n.uPush.value = this.still
                ? 0
                : this.push * (1 - 0.6 * this._calm)),
              this.push > 0.01 &&
                n.uRay.value
                  .set(this._mouse[0], this._mouse[1], 0.5)
                  .unproject(t.cam)
                  .sub(t.cam.position)
                  .normalize(),
              (this.refl.visible = !!this.water),
              this.water && n.uWater.value.set(...this.water),
              (this.main.visible = n.uK.value > 0.003));
          }
          render(e, t) {
            if (!this.main.visible) return;
            let n = e.autoClear;
            ((e.autoClear = !1), e.render(this.scene, t), (e.autoClear = n));
          }
        }),
        (q0 = [0.42, 0.78, 0.46]));
      mt = (r) =>
        Math.sqrt(-2 * Math.log(1 - r() * 0.9999)) * Math.cos(6.28319 * r());
    });
  var Lg = {};
  hs(Lg, { Stage: () => Z0, ease: () => Po });
  var Po,
    O_,
    z_,
    Z0,
    Pg = Dt(() => {
      dr();
      An();
      ta();
      Y0();
      ((Po = {
        io: (r) => r * r * (3 - 2 * r),
        io2: (r) => r * r * r * (r * (r * 6 - 15) + 10),
        out: (r) => 1 - Math.pow(1 - r, 3),
        in: (r) => r * r,
        lin: (r) => r,
      }),
        (O_ = (r, e) => {
          let t = r.land || r,
            n = r.port || t;
          return {
            p: t.p.map((i, s) => J(n.p[s], i, e)),
            t: t.t.map((i, s) => J(n.t[s], i, e)),
            fov: J(n.fov, t.fov, e),
          };
        }),
        (z_ = (r, e, t, n, i) =>
          0.5 *
          (2 * e +
            (t - r) * i +
            (2 * r - 5 * e + 4 * t - n) * i * i +
            (3 * e - r - 3 * t + n) * i * i * i)),
        (Z0 = class {
          constructor(e, { reduced: t = !1, coarse: n = !1, onLost: i } = {}) {
            ((this.canvas = e),
              (this.reduced = t),
              (this.coarse = n),
              (this.r = new ro({
                canvas: e,
                antialias: !0,
                powerPreference: "default",
                alpha: !1,
              })),
              (this.r.debug.checkShaderErrors = __DEBUG__ && os_debugShaders()),
              (this.r.toneMapping = w0),
              (this.r.toneMappingExposure = 0.84),
              this.r.setClearColor(657936, 1),
              (this.r.info.autoReset = !1),
              (this.maxDpr = n ? 1.5 : 2),
              (this.quality = 1),
              (this.cam = new Lt(40, 1, 0.08, 260)),
              (this.time = 0),
              (this.speed = 1),
              (this.frozen = !1),
              (this.noRender = !1),
              (this.tweens = new Set()),
              (this.look = { yaw: 0, pitch: 0, ty: 0, tp: 0 }),
              (this.walkState = null),
              (this.keys = null),
              (this.s = 0),
              (this.bob = 0),
              (this.sway = 1),
              (this.held = !1),
              (this.world = null),
              (this.slow = 0),
              (this.count = 0));
            let s = navigator.hardwareConcurrency || 4,
              a = navigator.deviceMemory || 8;
            ((this.motes = new Vh(
              n ? (s <= 4 && a <= 3 ? 2 : 1) : s <= 2 && a <= 4 ? 1 : 0,
            )),
              (this.motes.still = t),
              (this.orbit = null),
              (this._loop = this._loop.bind(this)),
              addEventListener("resize", () => this.resize()),
              e.addEventListener("webglcontextlost", (o) => {
                (o.preventDefault(), (this.lost = !0), i && i());
              }),
              e.addEventListener("webglcontextrestored", () => {
                this.lost = !1;
              }),
              document.addEventListener("visibilitychange", () => {
                ((this.last = 0), this._kick());
              }),
              this.resize(),
              this._kick());
          }
          get aspect() {
            return this.w / this.h;
          }
          get wide() {
            return st((this.aspect - 0.5) / 1.1, 0, 1);
          }
          resize() {
            ((this.w = this.canvas.clientWidth || innerWidth),
              (this.h = this.canvas.clientHeight || innerHeight),
              this.r.setPixelRatio(
                Math.min(devicePixelRatio || 1, this.maxDpr) * this.quality,
              ),
              this.r.setSize(this.w, this.h, !1),
              (this.cam.aspect = this.w / this.h),
              this.cam.updateProjectionMatrix(),
              this.world && this.world.layout && this.world.layout(this),
              this.frozen && this.render());
          }
          _kick() {
            !this.raf &&
              !this.frozen &&
              document.visibilityState !== "hidden" &&
              (this.raf = requestAnimationFrame(this._loop));
          }
          _loop(e) {
            if (
              ((this.raf = 0),
              document.visibilityState === "hidden" || this.frozen)
            )
              return;
            let t = this.last ? (e - this.last) / 1e3 : 0.016;
            ((this.last = e),
              this.step(Math.min(t, 0.1) * this.speed),
              !this.lost && !this.noRender && (this.render(), this._adapt(t)),
              this._kick());
          }
          _adapt(e) {
            if (
              !(this.speed !== 1 || ++this.count < 40) &&
              ((this.slow = this.slow * 0.94 + e * 0.06),
              this.slow > 0.042 && this.quality > 0.5)
            ) {
              if (this.motes.lower()) {
                ((this.slow = 0.03), (this.count = 0));
                return;
              }
              ((this.quality = Math.max(0.5, this.quality * 0.82)),
                (this.slow = 0.03),
                (this.count = 0),
                this.resize());
            }
          }
          step(e) {
            this.time += e;
            for (let t of [...this.tweens]) {
              t.t += e;
              let n = st(t.t / t.d, 0, 1);
              (t.fn(t.e(n), n), n >= 1 && (this.tweens.delete(t), t.ok()));
            }
            (this._walk(e),
              this._camera(e),
              this.world && this.world.update(e, this.time, this),
              this.motes.update(e, this));
          }
          render() {
            this.world &&
              (this.r.info.reset(),
              this.r.render(this.world.scene, this.cam),
              this.motes.render(this.r, this.cam));
          }
          tween(e, t, n = Po.io) {
            return new Promise((i) => {
              this.tweens.add({
                t: 0,
                d: Math.max(0.001, e),
                fn: t,
                e: n,
                ok: i,
              });
            });
          }
          wait(e) {
            return this.tween(e, () => {}, Po.lin);
          }
          finishTweens() {
            for (let e of [...this.tweens])
              (this.tweens.delete(e), e.fn(1, 1), e.ok());
          }
          setWorld(e) {
            if (this.world && this.world !== e) {
              let t = this.world;
              ((this.world = null), t.dispose ? t.dispose() : Gi(t.scene));
            }
            ((this.world = e), e && e.layout && e.layout(this));
          }
          place(e) {
            ((this.keys = [e, e]),
              (this.s = 0),
              (this.walkState = null),
              this._camera(0));
          }
          walk(e, t, { bob: n = 1, onStep: i } = {}) {
            if (this.walkState) {
              let a = this.walkState;
              ((this.walkState = null), a.ok());
            }
            let s = this.keys ? this.keys[this.keys.length - 1] : e[0];
            return this.reduced
              ? this.cut(() => this.place(e[e.length - 1]))
              : ((this.keys = [s, ...e]),
                (this.s = 0),
                (this.look.ty *= 0.2),
                (this.look.tp *= 0.2),
                new Promise((a) => {
                  this.walkState = {
                    dur: t,
                    auto: !0,
                    v: 0,
                    ok: a,
                    bob: n,
                    onStep: i,
                    d: 0,
                  };
                }));
          }
          hold(e) {
            let t = this.walkState;
            ((this.held = e), t && (t.auto = e ? !1 : t.auto));
          }
          resume() {
            this.walkState && (this.walkState.auto = !0);
          }
          get walking() {
            return !!this.walkState;
          }
          async cut(e) {
            let t = this.canvas;
            (t.classList.add("cut"),
              await this.wait(0.7),
              e(),
              this.world && this.world.update(0, this.time, this),
              t.classList.remove("cut"),
              await this.wait(0.7));
          }
          _walk(e) {
            let t = this.walkState;
            if (!t) return;
            let n = t.auto || this.held ? 1 : 0;
            ((t.v += (n - t.v) * Math.min(1, e * 2.2)),
              (this.s = Math.min(1, this.s + (e / t.dur) * t.v)));
            let i = Po.io(this.s),
              s = Math.min(1, 6 * this.s * (1 - this.s) * 1.2) * t.v;
            ((t.d += e * s),
              (this.bob = this.reduced ? 0 : t.bob * s),
              (this.phase = t.d * Math.PI * 2 * 0.92));
            let a = Math.floor(t.d * 1.84);
            (a !== t.n && t.d > 0.2 && ((t.n = a), t.onStep && t.onStep(a)),
              (this.e = i),
              this.s >= 1 &&
                ((this.walkState = null),
                (this.bob = 0),
                (this.keys = [
                  this.keys[this.keys.length - 1],
                  this.keys[this.keys.length - 1],
                ]),
                (this.s = 0),
                t.ok()));
          }
          pose() {
            let e = this.keys.map((u) => O_(u, this.wide)),
              t = e.length - 1,
              n = Po.io(this.s) * t,
              i = Math.min(t - 1, Math.floor(n)),
              s = n - i,
              a = e[Math.max(0, i - 1)],
              o = e[i],
              c = e[i + 1],
              l = e[Math.min(t, i + 2)],
              h = (u) =>
                [0, 1, 2].map((d) => z_(u(a)[d], u(o)[d], u(c)[d], u(l)[d], s));
            return {
              p: t > 1 ? h((u) => u.p) : o.p.map((u, d) => J(u, c.p[d], s)),
              t: t > 1 ? h((u) => u.t) : o.t.map((u, d) => J(u, c.t[d], s)),
              fov: J(o.fov, c.fov, s),
            };
          }
          circle(e) {
            ((this.orbit = e ? { c: e, y: 0, p: 0, ty: 0, tp: 0, t: 0 } : null),
              (this.look.ty = this.look.tp = 0));
          }
          uncircle(e = 4) {
            let t = this.orbit;
            if (!t) return Promise.resolve();
            let n = t.y,
              i = t.p;
            return (
              (t.end = !0),
              this.tween(this.reduced ? 0.01 : e, (s) => {
                ((t.y = n * (1 - s)), (t.p = i * (1 - s)));
              }).then(() => {
                this.orbit === t && (this.orbit = null);
              })
            );
          }
          turn(e, t) {
            let n = this.orbit;
            if (n && !n.end) {
              ((n.ty = st(n.ty - e * 1.5, -1.45, 1.45)),
                (n.tp = st(n.tp - t * 0.8, -0.03, 0.55)),
                (n.t = 0));
              return;
            }
            let i = (this.world && this.world.lookLimit) || [0.61, 0.26];
            ((this.look.ty = st(this.look.ty + e, -i[0], i[0])),
              (this.look.tp = st(this.look.tp + t, -i[1], i[1])));
          }
          _camera(e) {
            if (!this.keys) return;
            let t = this.pose(),
              n = this.look,
              i = this.orbit;
            i && this._orbit(t, i, e);
            let s = this.cam,
              a = Math.min(1, e * 5);
            (this.walkState &&
              ((n.ty *= 1 - Math.min(1, e * 0.5)),
              (n.tp *= 1 - Math.min(1, e * 0.5))),
              (n.yaw += (n.ty - n.yaw) * (e ? a : 1)),
              (n.pitch += (n.tp - n.pitch) * (e ? a : 1)));
            let o = this.time,
              c = this.reduced ? 0 : this.sway,
              l = Math.sin(o * 0.31) * 0.012 * c,
              h = Math.sin(o * 0.52) * 0.01 * c,
              u = this.bob || 0;
            s.position.set(
              t.p[0] + l + Math.sin((this.phase || 0) * 0.5) * 0.018 * u,
              t.p[1] +
                h +
                (Math.abs(Math.sin((this.phase || 0) * 0.5)) - 0.5) *
                  0.045 *
                  u +
                (this.lift || 0),
              t.p[2],
            );
            let d = t.t[0] - t.p[0],
              p = t.t[1] - t.p[1],
              f = t.t[2] - t.p[2],
              g = Math.atan2(d, -f) + n.yaw + Math.sin(o * 0.17) * 0.0025 * c,
              m = Math.atan2(p, Math.hypot(d, f)) + n.pitch,
              v = Math.cos(m);
            (s.lookAt(
              s.position.x + Math.sin(g) * v,
              s.position.y + Math.sin(m),
              s.position.z - Math.cos(g) * v,
            ),
              Math.abs(s.fov - t.fov) > 0.001 &&
                ((s.fov = t.fov), s.updateProjectionMatrix()),
              s.updateMatrixWorld());
          }
          _orbit(e, t, n) {
            if (!t.end) {
              let d = 1 - Math.exp(-n * 2.4);
              ((t.t += n),
                t.t > 3 &&
                  !this.reduced &&
                  (t.ty = st(
                    t.ty + n * 0.022 * Math.sign(t.dir || (t.dir = 1)),
                    -1.45,
                    1.45,
                  )),
                Math.abs(t.ty) > 0.95 && t.t > 3 && (t.dir = -Math.sign(t.ty)),
                (t.y += (t.ty - t.y) * d),
                (t.p += (t.tp - t.p) * d));
            }
            let i = e.p[0] - t.c[0],
              s = e.p[2] - t.c[2],
              a = Math.cos(t.y),
              o = Math.sin(t.y),
              c = Math.hypot(i, s),
              l = Math.cos(t.p);
            e.p = [
              t.c[0] + (i * a + s * o) * l,
              e.p[1] + c * Math.sin(t.p),
              t.c[2] + (s * a - i * o) * l,
            ];
            let h = e.t[0] - t.c[0],
              u = e.t[2] - t.c[2];
            e.t = [t.c[0] + h * a + u * o, e.t[1], t.c[2] + u * a - h * o];
          }
          project(e, t, n) {
            let i = new T(e, t, n).project(this.cam);
            return {
              x: (i.x * 0.5 + 0.5) * this.w,
              y: (0.5 - i.y * 0.5) * this.h,
              front: i.z < 1,
            };
          }
        }));
    });
  function Gh(
    r,
    { r: e = 4, depth: t = 5, seed: n = 1, sx: i = 1, sz: s = 1 },
  ) {
    let a = kt(n),
      o = Array.from({ length: 6 }, () => [a() * 6.28, 0.5 + a()]),
      c = (l) =>
        1 +
        0.055 * Math.sin(l * 2 + o[0][0]) +
        0.045 * Math.sin(l * 3 + o[1][0]) +
        0.03 * Math.sin(l * 5 + o[2][0]) +
        0.02 * Math.sin(l * 9 + o[3][0]);
    (r.grid(
      44,
      9,
      (l, h) => {
        let u = -l * 6.28319,
          d = e * (1 - h) * c(u);
        return [
          Math.cos(u) * d * i,
          0.05 * Math.sin(u * 3 + h * 7) * (1 - h) - 0.09 * Math.pow(1 - h, 8),
          Math.sin(u) * d * s,
        ];
      },
      Ig,
      { closeU: !0 },
    ),
      r.grid(
        44,
        12,
        (l, h) => {
          let u = -l * 6.28319,
            d = 1 - h,
            p = Math.pow(1 - Math.pow(d, 1.25), 0.72),
            f =
              1 +
              0.09 * Math.sin(d * 17 + 2.2 * Math.sin(u * 2 + o[4][0])) +
              0.08 * Math.sin(u * 6 + d * 5 + o[5][0]),
            g =
              e * c(u) * p * J(1, f, Math.min(1, d * 6)) + (d === 1 ? 0.02 : 0);
          return [
            Math.cos(u) * g * i + d * d * 0.5,
            -0.09 - t * d,
            Math.sin(u) * g * s,
          ];
        },
        (l, h) => Oe(Dg, J(0.6, 1.25, h)),
        { closeU: !0 },
      ));
  }
  function F_() {
    let r = new _t();
    Gh(r, { r: 4.3, depth: 5.2, seed: 5 });
    let e = 10;
    for (let n = 0; n < e; n++) {
      let i = (n / e) * 6.28319;
      r.at(
        { x: Math.cos(i) * 1.75, z: Math.sin(i) * 1.75, ry: -i + Math.PI / 2 },
        () => {
          r.box({
            w: 1.06,
            h: 0.42,
            d: 0.42,
            c: 0.05,
            col: Z.granite,
            seg: 0.4,
          });
        },
      );
    }
    let t = au(r, { s: 1.22, seed: 12, col: Oe(Z.wood, 1.25), spread: 1.05 });
    return {
      id: "heal",
      geo: r,
      tips: t,
      lights: [
        { type: 2, p: [0, 5, 0.6], a: [2.2, 0, 0], col: [3, 2.6, 1.95] },
        { type: 2, p: [0, 3, 3], a: [1.1, 0, 0], col: [1.3, 1.1, 0.84] },
      ],
      soft: 0.26,
    };
  }
  function B_() {
    let r = new _t();
    Gh(r, { r: 4.4, depth: 4.6, seed: 9, sx: 1.05, sz: 0.98 });
    let e = 26,
      t = 2.95;
    for (let s = 0; s < e; s++) {
      let a = (s / e) * 6.28319;
      r.at(
        { x: Math.cos(a) * t, z: Math.sin(a) * t, ry: -a + Math.PI / 2 },
        () =>
          r.box({
            w: ((t * 6.28) / e) * 1.02,
            h: 0.34,
            d: 0.46,
            c: 0.035,
            col: Oe(Z.granite, s % 2 ? 1 : 0.93),
            seg: 0.4,
          }),
      );
    }
    let n = 9,
      i = null;
    for (let s = 0; s < n; s++) {
      let a = Math.PI * (1.02 + 0.96 * (s / (n - 1))),
        o = Math.cos(a) * 3.55,
        c = Math.sin(a) * 3.55;
      if (
        (r.at({ x: o, z: c, ry: -a + Math.PI / 2 }, () => {
          (r.box({
            w: 0.24,
            h: 1.02,
            d: 0.24,
            c: 0.03,
            col: Z.granite,
            seg: 0.4,
          }),
            r.lathe({
              y: 1.02,
              n: 12,
              col: Z.granite,
              prof: [
                [0.07, 0],
                [0.1, 0.05],
                [0.13, 0.12],
                [0.11, 0.2],
                [0.04, 0.28],
                [0.001, 0.3],
              ],
            }));
        }),
        i)
      )
        for (let [l, h, u] of [
          [0.72, 0.12, 0.14],
          [0.24, 0.36, 0.09],
        ]) {
          let d = o - i[0],
            p = c - i[1],
            f = Math.hypot(d, p);
          r.at(
            { x: (o + i[0]) / 2, z: (c + i[1]) / 2, ry: -Math.atan2(p, d) },
            () =>
              r.box({
                y: l,
                w: f - 0.2,
                h,
                d: u,
                c: 0.025,
                col: Oe(Z.granite, 0.95),
                seg: 0.5,
              }),
          );
        }
      i = [o, c];
    }
    return {
      id: "memory",
      geo: r,
      water: { r: 2.76, y: 0.22 },
      lights: [
        {
          type: 1,
          p: [0, 0.3, 0],
          a: [0, 0, 1.9],
          b: [1.9, 0, 0],
          col: [0.75, 1, 1.5],
        },
      ],
    };
  }
  function k_() {
    let r = new _t();
    Gh(r, { r: 2.9, depth: 4.4, seed: 14 });
    let [e, , t] = qi.stone;
    r.at({ x: e, z: t }, () => {
      (r.grid(
        18,
        8,
        (i, s) => {
          let a = -i * 6.28319,
            o =
              0.56 *
              Math.pow(Math.sin(J(0.5, 0.86, s) * Math.PI), 0.35) *
              (1 + 0.06 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7));
          return [Math.cos(a) * o * 1.1, s * 0.86, Math.sin(a) * o * 0.9];
        },
        Z.granite,
        { closeU: !0 },
      ),
        r.grid(
          18,
          2,
          (i, s) => {
            let a = -i * 6.28319,
              o =
                0.56 *
                Math.pow(Math.sin(0.86 * Math.PI), 0.35) *
                (1 + 0.06 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7)) *
                (1 - s);
            return [
              Math.cos(a) * o * 1.1,
              0.86 + 0.012 * s,
              Math.sin(a) * o * 0.9,
            ];
          },
          Oe(Z.granite, 1.08),
          { closeU: !0 },
        ));
    });
    let n = kt(4);
    for (let i = 0; i < qi.path; i++) {
      let [s, a] = qi.at(i),
        o = 0.46 + n() * 0.08;
      r.at({ x: s, y: -0.12, z: a, ry: n() * 3 }, () => {
        (r.prism({ r0: o * 0.78, r1: o, h: 0.16, n: 7, col: Ig, seg: 0.3 }),
          r.at({ rx: Math.PI }, () =>
            r.prism({
              r0: o * 0.78,
              r1: 0.02,
              h: 0.35,
              n: 7,
              col: Dg,
              seg: 0.5,
              cap: !1,
            }),
          ));
      });
    }
    return {
      id: "future",
      geo: r,
      lights: [
        {
          type: 2,
          p: [e, qi.lampY, t],
          a: [0.13, 0, 0],
          col: [1.5, 1.05, 0.62],
        },
        { type: 2, p: [0, 1, 3.2], a: [0.2, 0, 0], col: [0.16, 0.11, 0.065] },
      ],
    };
  }
  function H_() {
    let r = new _t();
    (Gh(r, { r: 4.2, depth: 5, seed: 23 }),
      r.prism({
        r0: 2.5,
        r1: 2.42,
        h: 0.2,
        n: 8,
        col: Z.graniteDark,
        seg: 0.4,
      }),
      r.prism({
        y: 0.2,
        r0: 2.2,
        r1: 2.14,
        h: 0.18,
        n: 8,
        col: Z.granite,
        seg: 0.35,
      }),
      r.at({ s: 0.44 }, () => {
        let e = {
          cx: 0,
          w: 3.7,
          ridgeY: 8.6,
          eaveY: 6.7,
          zr: 0,
          ze: 3.6,
          zb: -3.6,
          lift: 1.05,
          tail: 1.5,
        };
        (_r(r, e, { tiles: 8, pitch: 0.34, r: 0.11, seed: 3, rafters: !1 }),
          us(r, e),
          r.box({
            y: 6.35,
            z: 2.3,
            w: 6,
            h: 0.32,
            d: 0.26,
            c: 0.04,
            col: Z.wood,
            seg: 0.9,
          }),
          r.box({
            y: 6.35,
            z: -2.3,
            w: 6,
            h: 0.32,
            d: 0.26,
            col: Z.wood,
            seg: 0.9,
          }));
        for (let t of [-1, 1]) {
          r.box({
            x: t * 2.6,
            y: 6.4,
            z: 0,
            w: 0.26,
            h: 0.32,
            d: 5,
            c: 0.04,
            col: Z.wood,
            seg: 0.9,
          });
          for (let n of [-1, 1])
            Zn(r, t * 2.6, n * 2.3, 0.86, 5.5, 0.2, Oe(Z.granite, 0.9));
        }
        r.box({
          y: 6.5,
          z: 0,
          w: 5.6,
          h: 0.36,
          d: 0.3,
          c: 0.04,
          col: Z.wood,
          seg: 0.9,
        });
      }),
      r.lathe({
        y: 1.12,
        n: 32,
        col: Z.bronze,
        gloss: 0.5,
        prof: [
          [0.5, 0],
          [0.62, 0],
          [0.625, 0.05],
          [0.585, 0.12],
          [0.555, 0.35],
          [0.53, 0.7],
          [0.5, 0.98],
          [0.42, 1.16],
          [0.24, 1.27],
          [0.001, 1.3],
        ],
      }),
      r.lathe({
        y: 1.12,
        n: 32,
        col: Oe(Z.bronze, 0.55),
        prof: [
          [0.001, 1.2],
          [0.4, 1.08],
          [0.5, 0.4],
          [0.52, 0],
        ],
      }));
    for (let e of [0.3, 0.62, 0.92])
      r.lathe({
        y: 1.12 + e,
        n: 32,
        col: Z.bronze,
        gloss: 0.6,
        prof: [
          [J(0.56, 0.5, e), 0],
          [J(0.585, 0.525, e), 0.012],
          [J(0.557, 0.497, e), 0.024],
        ],
      });
    return (
      r.tube(
        10,
        6,
        (e) => {
          let t = e * Math.PI;
          return [Math.cos(t) * 0.12, 2.4 + Math.sin(t) * 0.2, 0];
        },
        () => 0.032,
        Z.bronze,
        0.5,
      ),
      {
        id: "together",
        geo: r,
        lights: [
          { type: 2, p: [0, 0.98, 0], a: [0.35, 0, 0], col: [1.5, 1.3, 1] },
          { type: 2, p: [0, 1, 2.6], a: [0.5, 0, 0], col: [0.35, 0.3, 0.23] },
        ],
      }
    );
  }
  var Ig,
    Dg,
    qi,
    Ug,
    K0 = Dt(() => {
      An();
      Ki();
      fa();
      ((Ig = vt(9078673)), (Dg = vt(5591903)));
      qi = {
        stone: [0, 0, -1.3],
        lampY: 1.16,
        path: 12,
        at: (r) => [-0.032 * r * r, 3.35 + r * 1.08],
      };
      Ug = () => [F_(), B_(), k_(), H_()];
    });
  function Ng(r, e, t, n) {
    r.add("gate", {
        amp: 0.16,
        stream: [0.25, -0.35, 8.8, 0.05],
        spread: 2.3,
        center: [0, 0, 0],
        focus: 7,
        size: 0.95,
        occ: 0.42,
        blur: 0.85,
        k: 0.74,
        tick: (i) => {
          let s = 1 - Math.cos(n.door * 1.5);
          ((i.scale = [Math.max(0.01, s), 1, 0]),
            (i.streamK = st(n.door * 3, 0, 1) * (0.55 + 0.45 * n.bloom)));
        },
      });
    r.add("court", {
          amp: 0.16,
          stream: [0.1, 2.5, -0.7, 0.045],
          spread: 1.15,
          lead: 0.42,
          focus: 3.2,
          size: 0.46,
          occ: 0.3,
          blur: 0.9,
          k: 0.85,
          tick: (i) => {
            i.streamK = st(n.smoke, 0, 1);
          },
        });
    r.add("drift", { amp: 0.32, focus: 9, size: 0.75, occ: 0.3, k: 0.95 });
  }
  function Og(r, e, t, n, i) {
    let b = inkOf(e);
    return b ? (r.add("word", { amp: 0.006, focus: 2.9, size: 0.14, blur: 0.35, occ: 0.25, k: 0.9 }, { bitmap: b, x: t.x, y: t.y, z: t.z, w: n, h: i }), !0) : !1;
  }
  function inkOf(r) {
    let d = r.getContext("2d").getImageData(0, 0, r.width, r.height);
    for (let i = 3; i < d.data.length; i += 8) if (d.data[i] > 120) return d;
    return null;
  }
  function Fg(r, e, t) {
    r.add("gateCloud", {
        tick: (a) => {
          ((a.k = J(0.55, 2.4, t.haze)), (a.occ = J(0.5, 0.05, t.haze)));
        },
        amp: 0.02,
        focus: 17,
        size: 1.7,
        blur: 0.9,
        occ: 0.12,
        k: 2.4,
        moon: 0.25,
      });
  }
  function Bg(r, e, t, n, i, s, a) {
    r.add("shaft", {
        amp: 0.1,
        stream: [-s.x * t * 0.42, -s.y * t * 0.42, -s.z * t * 0.42, 0.02],
        spread: 0.14,
        focus: 5.4,
        size: 0.62,
        blur: 2.4,
        k: 0.5,
        tick: (d) => {
          ((d.k = 0.22 + 0.7 * a.light), (d.streamK = a.light));
        },
      });
    r.add("seat", { amp: 0.018, focus: 5.6, size: 0.33, blur: 0.9, k: 0.8 });
  }
  function kg(r) {
    r.add("temple", { amp: 0.03, focus: 24, size: 1.9, blur: 0.4, k: 2.1, moon: 0.12 });
  }
  function Hg(r, e, t, n) {
    r.geo_.islands = t;
    let a = (u, d) => [t[u][0] + d[0] * t[u][3], t[u][1] + d[1] * t[u][3], t[u][2] + d[2] * t[u][3]], o = { heal: "heal", memory: "memory", future: "future", together: "together" }, s = t;
    r.add("stars", {
      amp: 0.5,
      focus: 26,
      size: 1.6,
      blur: 1.7,
      k: 1.5,
      moon: 0.62,
    });
    r.add("isles", {
        amp: 0.045,
        focus: 21,
        size: 1.25,
        blur: 1.3,
        k: 1,
        moon: 0.45,
        tick: (u) => {
          u.k = J(1.7, 1, n.islands);
        },
      });
    { let u = a("heal", [0, 3.9, 0]), d = t.heal[3]; r.add("heal", {
          amp: 0.055,
          stream: [0.45 * d, -4.3 * d, 0.35 * d, 0.026],
          spread: 0.9,
          center: u,
          focus: 10.2,
          size: 1.05,
          blur: 1.2,
          moon: 0.1,
          tick: (p, f) => {
            let g = n.breathOn ? n.breath : 0.32 + 0.12 * Math.sin(f * 0.52),
              m = 0.95 + 0.11 * g;
            ((p.scale = [m, m, m]), (p.k = 0.7 + 1.05 * g));
          },
        }); }
    r.add("memory", { amp: 0.16, focus: 6, size: 0.55, blur: 1.2, k: 0.9, moon: 0.7 });
    { let [u, , d] = qi.stone, p = [u, 0.875, d]; r.add("future", {
          amp: 0.02,
          stream: [0.15, 1.3, 0.1, 0.03],
          spread: 0.75,
          lead: 0.35,
          focus: 4.5,
          size: 0.33,
          blur: 0.9,
          k: 0.8,
          moon: 0.08,
          tick: (f, g, m) => {
            let v = a(o.future, p),
              x = m
                ? Math.hypot(
                    m.cam.position.x - v[0],
                    m.cam.position.y - v[1],
                    m.cam.position.z - v[2],
                  )
                : 4;
            ((f.focus = st(x, 2, 20)),
              (f.size = J(0.3, 0.95, st((x - 3) / 11, 0, 1))));
          },
        }); }
    { let d = a("together", [0, 0.4, 0]), p = t.together[3]; r.add("together", {
          amp: 0.045,
          focus: 7.4,
          size: 0.66,
          blur: 1.1,
          moon: 0.22,
          ringK: 1,
          ring: [d[0], d[1], d[2], 0],
          tick: (f) => {
            let g = n.bt || { k: 0, phase: "in", t: 0 },
              m =
                g.phase === "in" ? g.t : g.phase === "hold" ? 4 + g.t : 6 + g.t;
            ((f.ring[3] = p * (0.4 + m * 0.56)),
              (f.ringK = 1.25 * (1 - m / 13)),
              (f.k = 0.85 + 0.75 * g.k));
          },
        }); }
  }
  function Vg(r, e, t, n, i, s) {
    let b = inkOf(e);
    if (!b) return !1;
    let q = { bitmap: b, w: i, h: s, waterY: n };
    r.add("ink", { amp: 0.008, focus: 6, size: 0.27, blur: 0.5, k: 0.95, moon: 0.55 }, q);
    r.add("sunk", { amp: 0.13, focus: 7.5, size: 0.42, blur: 1, k: 0.9, moon: 0.85 }, q);
    return !0;
  }
  var Ft,
    Wt,
    On,
    Io,
    fr,
    Wh = Dt(() => {
      Y0();
      An();
      Ki();
      ga();
      fa();
      K0();
      va();
      ((Ft = (r, e, t) => e + (t - e) * r()),
        (Wt = (r, e, t) => e + (t - e) * Math.pow(r(), 3)),
        (On = 6.28319),
        (Io = at.F));
      fr = (r, e = 1) => {
        let t = r() * On,
          n = 9 + 34 * Math.sqrt(r());
        return [
          Math.cos(t) * n,
          -9 + 30 * r(),
          -22 + Math.sin(t) * n,
          Wt(r, 0.06, 0.75) * e,
        ];
      };
    });
  var Wg = {};
  hs(Wg, { CAMS: () => Gg, createPrecinct: () => G_ });
  async function G_(r, e, { mood: t = "dawn", world: outside = !1 } = {}) {
    let n = Qs("dawn"),
      i = new Un(),
      s = await loadPack("precinct"),
      a = { max: s.front.max, parts: [] };
    r.motes.geo_.precinct = s.front; s.leaves = s.meta.leaves;
    n.uLMax.value.set(...a.max);
    let o = {
        door: 0,
        bloom: 0,
        smoke: 0,
        light: 0,
        morning: 0,
        settle: 0,
        haze: 0,
      },
      c = {
        uDoorDir: { value: new T(0.05, 0.27, -1).normalize() },
        uDoorCol: { value: new T(1.5, 1.12, 0.76) },
        uDoorBox: { value: new je(oe.base + 0.26, oe.base + oe.doorH, 0, 0) },
        uDoorGap: { value: 0 },
      },
      l = {
        uMirror: { value: null },
        uMirrorBox: { value: new je(24, 0, 12, 3.4) },
        uMirrorOn: { value: 1 },
      },
      h = {
        uMirror: { value: null },
        uMirrorBox: { value: new je(13, ct.y, 14, -26.5) },
        uMirrorOn: { value: 1 },
      },
      u = { front: yi(s.front), back: yi(s.back) },
      d = pr(n, { defines: { MIRROR: 1, DOOR: 1 }, uniforms: { ...l, ...c } }),
      p = pr(n, { defines: { MIRROR: 1 }, uniforms: { ...h } }),
      f = new Le(u.front, d),
      g = new Le(u.back, p);
    i.add(Uh(n), f, g);
    let m = (I, U, L) => {
        let D = new Le(yi(I, U), d);
        return (D.position.set(L, oe.base, 0), i.add(D), D);
      },
      v = m(s.doorL, a.parts[1], -oe.doorHalf),
      x = m(s.doorR, a.parts[2], oe.doorHalf),
      y = Gt(
        n,
        { uK: { value: 1 } },
        "attribute vec4 aTint; varying vec3 vT, vW, vN; void main(){ vT = aTint.rgb; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",
        `varying vec3 vT, vW, vN; uniform float uK; uniform vec3 uL0; void main(){ vec3 V = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), V), 0.0); vec3 c = vT * uL0 * (0.16 + 0.16 * f) + vT * vec3(2.1, 2.3, 1.9) * (0.18 + 0.58 * f) * uK * step(0.09, vT.r); gl_FragColor = vec4(airOf(c, vW), 1.0); ${At} }`,
      ),
      _ = new Le(yi(s.lamp), y);
    i.add(_);
    {
      let I = document.createElement("canvas");
      ((I.width = 128), (I.height = 384));
      let U = I.getContext("2d");
      ((U.fillStyle = "#fff"),
        [...(e.gate.plaque || "意識廟")].forEach((re, k) =>
          na(U, re, 64, 64 + k * 128, 116),
        ));
      let L = new _t(),
        D = [];
      for (let [re, k, ee] of Go)
        L.grid(
          6,
          12,
          (ie, ce) => {
            D.push(ie, ce);
            let _e = (ie - 0.5) * 0.74,
              me = 0.21 + ce * 0.58,
              we =
                0.315 * Math.pow(Math.sin((0.17 + me * 0.66) * Math.PI), 0.55);
            return [
              re + Math.sin(_e) * we,
              k + (me - 0.5) * 0.74,
              ee + Math.cos(_e) * we,
            ];
          },
          [1, 1, 1],
        );
      let S = yi(L);
      S.setAttribute("uv", new xe(D, 2));
      let O = new ki(I);
      O.anisotropy = 4;
      let V = Gt(
        n,
        { uTex: { value: O }, uK: y.uniforms.uK },
        "varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        `varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK; uniform vec3 uL0; void main(){ float a = texture2D(uTex, vUv).a; if (a < 0.03) discard; vec3 c = vec3(0.80, 0.62, 0.36) * (uL0 * 0.30 + uK * 0.55); gl_FragColor = vec4(airOf(c, vW), a); ${At} }`,
        {
          transparent: !0,
          depthWrite: !1,
          polygonOffset: !0,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        },
      );
      i.add(new Le(S, V));
    }
    let M = Go.map(([I, U, L]) => {
        let D = si(n, { color: 13208142, size: 2.1, k: 0.16, power: 2.2 });
        return (D.position.set(I, U, L + 0.4), i.add(D), D);
      }),
      b = (I, U, L, D = 0) => new Te().makeRotationX(D).setPosition(I, U, L),
      w = oe.base + oe.colH,
      C = e.gate,
      { right: P, left: N } = C.couplet,
      F = Nh(n, [
        {
          text: C.plaque || "意識廟",
          w: 2.55,
          h: 0.86,
          m: new Te()
            .makeTranslation(0, w - 0.5, oe.colZ + 0.42)
            .multiply(new Te().makeRotationX(0.13))
            .multiply(new Te().makeTranslation(0, 0.52, 0.056)),
        },
        {
          text: P,
          w: 0.4,
          h: 2.44,
          vertical: !0,
          m: b(oe.colC, oe.base + 2.29, oe.colZ + 0.3),
        },
        {
          text: N,
          w: 0.4,
          h: 2.44,
          vertical: !0,
          m: b(-oe.colC, oe.base + 2.29, oe.colZ + 0.3),
        },
      ]);
    i.add(F);
    let H = Ro(n, s.leaves, { per: 30, size: 1.05, radius: 1.45, seed: 6 });
    i.add(H);
    let j = kt(21),
      W = [];
    for (let I = 0; I < 9; I++)
      W.push([
        4.3 - I * 0.24 + j() * 0.2,
        3.75 - 0.05 * I + j() * 0.35 + I * 0.03,
        20.6 + j() * 0.7,
      ]);
    let z = Ro(n, W, {
      per: 7,
      size: 0.5,
      radius: 0.34,
      seed: 9,
      soft: !0,
      dark: 0.62,
    });
    i.add(z);
    let B = mg(n, [
      [-8, -0.3, 11, 34, 2.6, 0.42],
      [9, -0.3, 7.6, 34, 2.4, 0.42],
      [0, 0.1, -6.8, 24, 2.6, 0.25],
      [2, 0.2, -18.5, 26, 3.2, 0.5],
      [-3, 0.4, -23, 28, 4.2, 0.55],
    ]);
    i.add(B);
    let Y = new Le(
      new ti(6.4, 4.4, 9.5),
      Gt(
        n,
        { ...c, uK: { value: 0.5 } },
        "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        `varying vec3 vW; ${V_} uniform float uK;
    float m(vec3 p){ float t = -p.z / uDoorDir.z; vec3 h = p + uDoorDir * t; float s = 0.03 + 0.022 * t, g = uDoorGap; return smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y); }
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 lo = vec3(-3.2, 0.0, 0.03), hi = vec3(3.2, 4.4, 9.5);
      vec3 a = (lo - ro) / rd, b = (hi - ro) / rd; vec3 mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (rd.y < -1e-4) { float tf = (${oe.base.toFixed(2)} - ro.y) / rd.y; vec3 f = ro + rd * tf; if (tf > 0.0 && f.z < ${oe.baseFront.toFixed(2)} && f.z > 0.0) t1 = min(t1, tf); }
      if (t1 <= t0 || uDoorGap < 0.002) discard; float dt = (t1 - t0) / 18.0, s = 0.0;
      for (int i = 0; i < 18; i++) { vec3 p = ro + rd * (t0 + (float(i) + 0.5) * dt); float n = texture2D(uNoise, vec2(p.x * 0.10 + uTime * 0.004, p.y * 0.12 - p.z * 0.05 - uTime * 0.003)).r; s += m(p) * exp(-p.z * 0.30) * (0.35 + 1.3 * n) * dt; }
      gl_FragColor = vec4(uDoorCol * s * uK, 1.0); ${At} }`,
        {
          transparent: !0,
          depthWrite: !1,
          depthTest: !1,
          side: hr,
          blending: ii,
        },
      ),
    );
    (Y.position.set(0, 2.2, 4.78), (Y.renderOrder = 18), i.add(Y));
    let G = new T(Qt.x, Qt.y + 0.65 + 1.02 + 0.5, Qt.z),
      se = new _t();
    (se.lathe({
      n: 6,
      col: Z.redDark,
      prof: [
        [0.007, 0],
        [0.007, 0.16],
      ],
    }),
      se.lathe({
        y: 0.16,
        n: 6,
        col: Z.tileWarm,
        prof: [
          [0.0085, 0],
          [0.0085, 0.35],
          [0.001, 0.352],
        ],
      }));
    let ue = new Le(yi(se), p);
    (ue.position.set(G.x, G.y - 0.512, G.z), (ue.visible = !1), i.add(ue));
    let te = si(n, { color: 16742965, size: 0.075, k: 0, power: 1.5 });
    (te.position.copy(G), i.add(te));
    let ae = Oh(n, { w: 1.25, h: 2.7 });
    (ae.position.copy(G), (ae.visible = !1), i.add(ae));
    let de = null;
    (Ng(r.motes, s, G, o), t === "morning" && Fg(r.motes, s, o));
    let ye = () => {
        let I = (D, S, O, V, re) => {
            let k = new tn(512, 256, { generateMipmaps: !0, minFilter: Ln }),
              ee = new mi(-D.x, D.x, D.y + D.z, D.y, O, V);
            (ee.position.set(0, 0, S), ee.updateMatrixWorld());
            let ie = i.children.map((Be) => Be.visible);
            i.children.forEach((Be) => {
              Be.visible = re.includes(Be) && Be.visible;
            });
            let ce = [n.uFogD.value, n.uFogC.value];
            ((n.uFogD.value = 0), (n.uFogC.value = 0));
            let _e = [l.uMirrorOn.value, h.uMirrorOn.value];
            l.uMirrorOn.value = h.uMirrorOn.value = 0;
            let me = r.r,
              we = me.getClearColor(new ge()),
              Ue = me.getClearAlpha();
            return (
              me.setClearColor(0, 0),
              me.setRenderTarget(k),
              me.clear(),
              me.render(i, ee),
              me.setRenderTarget(null),
              me.setClearColor(we, Ue),
              (n.uFogD.value = ce[0]),
              (n.uFogC.value = ce[1]),
              (l.uMirrorOn.value = _e[0]),
              (h.uMirrorOn.value = _e[1]),
              i.children.forEach((Be, Ye) => {
                Be.visible = ie[Ye];
              }),
              k
            );
          },
          U = I(l.uMirrorBox.value, 40, 30, 47, [f, v, x, F, _]),
          L = I(h.uMirrorBox.value, -10, 14, 45, [g]);
        return (
          (l.uMirror.value = U.texture),
          (h.uMirror.value = L.texture),
          [U, L]
        );
      },
      fe = {
        scene: i,
        U: n,
        S: o,
        cams: Gg,
        tree: s.leaves,
        lookLimit: [0.61, 0.26],
        setMood(I) {
          ((o.morning = I), R());
        },
        layout(I) {
          let U = I.wide;
          ((o.thin = 1 - U), R());
        },
        update(I, U) {
          ((n.uTime.value = U),
            R(),
            (te.material.uniforms.uK.value =
              o.smoke * (0.85 + 0.15 * Math.sin(U * 2.1) * Math.sin(U * 0.7))),
            (ae.material.uniforms.uK.value = 0.9 * Math.min(1, o.smoke * 1.5)),
            de &&
              ((de.age += I),
              (de.mesh.material.uniforms.uAge.value = de.age),
              (de.mesh.position.y = G.y + 0.3 + de.age * 0.03)));
        },
        lightIncense(I) {
          return (
            (ue.visible = ae.visible = !0),
            (ae.material.uniforms.uAge.value = 0),
            I.tween(3, (U) => {
              o.smoke = U;
            }),
            I.tween(9, (U) => {
              ae.material.uniforms.uAge.value = U * 1.25;
            })
          );
        },
        showWord(I, U) {
          de && (i.remove(de.mesh), Gi(de.mesh));
          let L = zh(I, { size: 120, weight: 600, maxChars: 8 }),
            D = Math.min(0.34, (2 / L.aspect) * 1),
            S = Gt(
              n,
              { uTex: { value: L.tex }, uK: { value: 0 }, uAge: { value: 0 } },
              "varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
              `varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK, uAge; void main(){ float g = smoothstep(2.4, 5.2, uAge); vec2 n = vec2(texture2D(uNoise, vUv * vec2(0.7, 0.3) + vec2(0.0, -uAge * 0.012)).r, texture2D(uNoise, vUv * 0.5 + vec2(0.4, -uAge * 0.02)).g) - 0.5; vec2 p = vUv + n * vec2(0.10, 0.5) * (0.05 + g); float a = 0.0; for (int i = -2; i <= 2; i++) a += texture2D(uTex, p + vec2(float(i) * 0.004, 0.0) * (0.2 + g * 4.0)).a; a *= 0.2; gl_FragColor = vec4(vec3(0.97, 0.94, 0.89), a * uK * (1.0 - g)); ${At} }`,
              { transparent: !0, depthWrite: !1, depthTest: !1 },
            ),
            O = new Le(new Hn(D * L.aspect, D), S);
          (O.position.set(G.x, G.y + 0.3, G.z + 0.3),
            (O.renderOrder = 22),
            i.add(O),
            (de = { mesh: O, age: 0 }));
          let V = U.cam.position,
            re = Math.hypot(V.x - G.x, V.z - G.z),
            k = U.motes,
            ee = Og(
              k,
              L.canvas,
              { x: G.x, y: G.y + 0.34, z: G.z + 0.31 },
              D * L.aspect,
              D,
            );
          return (
            k.forms.word && (k.forms.word.focus = Math.max(1.5, re - 0.3)),
            ee &&
              (k.to("word", 2.6, { arc: 0.35 }),
              U.wait(5.2).then(() => {
                (k.B === k.forms.word || k.pending === k.forms.word) &&
                  k.to("drift", 7.5, { arc: 0.8 });
              })),
            U.tween(1.6, (ie) => {
              S.uniforms.uK.value = ie;
            })
          );
        },
        openDoor(I) {
          return (
            I.wait(1.3).then(() =>
              I.tween(
                2.75,
                (U) => {
                  o.door = U;
                },
                (U) => U * U * U * (U * (U * 6 - 15) + 10),
              ),
            ),
            I.wait(2.2).then(() =>
              I.tween(5.5, (U) => {
                o.bloom = U;
              }),
            ),
            I.wait(4.4).then(
              () => (
                I.tween(7, (U) => {
                  o.settle = U;
                }),
                I.wait(2.2)
              ),
            )
          );
        },
        dispose() {
          (A.forEach((I) => I.dispose()), Gi(i));
        },
      };
    function R() {
      let I = o.morning,
        U = o.door * 1.5,
        L = oe.doorHalf * (1 - Math.cos(U));
      dg(n, "dawn", "morning", I);
      let D = o.haze;
      for (let ee of [n.uZen, n.uHor, n.uSunCol])
        ee.value.multiply(new T(1 - 0.945 * D, 1 - 0.93 * D, 1 - 0.875 * D));
      ((v.rotation.y = U), (x.rotation.y = -U), (c.uDoorGap.value = L));
      let S = st(L / oe.doorHalf, 0, 1),
        O = Math.pow(S, 0.6) * (0.45 + 0.55 * o.bloom) * (1 - 0.12 * o.settle),
        V = 1 + 0.55 * I + 0.1 * o.bloom * (1 - I);
      (n.uL0.value.set(V * 0.97, V, V * (1.05 + 0.04 * I)),
        n.uL1.value.set(0.9 * O, 0.73 * O, 0.55 * O),
        c.uDoorCol.value
          .set(1.12, 0.93, 0.71)
          .multiplyScalar(
            (0.9 + 0.5 * (1 - S)) * (1 - 0.2 * o.settle) * (1 - D),
          ),
        (Y.visible = o.door > 0.001 && r.cam.position.z > 0.4),
        (Y.material.uniforms.uK.value =
          0.095 * (0.6 + 0.5 * o.bloom) * (1 - 0.38 * o.settle) * (1 - D)));
      let re = o.thin || 0;
      ((n.uFogD.value = (0.0125 - 0.0052 * re) * (1 - 0.42 * I)),
        (n.uFogH.value = 0.36),
        (n.uFogC.value = 0.0026 * (1 - 0.35 * I) * (1 - 0.4 * re)),
        (n.uFogK.value = 1),
        (n.uFogD.value += 0.32 * D * D),
        (n.uFogC.value += 0.1 * D * D),
        (y.uniforms.uK.value = (1 - I) * (1 - D)));
      for (let ee of M)
        ee.material.uniforms.uK.value = 0.15 * (1 - I) * (1 - D);
      B.material.uniforms.uK.value = 1 - 0.6 * I;
      let k = r.cam.position.z;
      ((z.visible = k > 21.5),
        (f.visible = k > -6 || !0),
        M.forEach((ee) => {
          ee.visible = k > 2.5;
        }));
    }
    R();
    outside && (d.defines.COURT = 1, i.traverse((m) => { m.material && (m.material.defines = { ...m.material.defines, WORLD: 1 }); }));
    let A = ye();
    return (
      t === "morning" &&
        ((o.morning = 1), (o.door = 1), (o.bloom = 1), (o.settle = 1), R()),
      fe
    );
  }
  function W_(r, e) {
    let n = r.count,
      i = new Uint8Array(r.idx.length / 3),
      s = [];
    for (let a = 0; a < i.length; a++)
      i[a] =
        (r.pos[r.idx[a * 3] * 3 + 2] +
          r.pos[r.idx[a * 3 + 1] * 3 + 2] +
          r.pos[r.idx[a * 3 + 2] * 3 + 2]) /
          3 <
        -4.21
          ? 1
          : 0;
    for (let a of [0, 1]) {
      let o = new Int32Array(n).fill(-1),
        c = { pos: [], nor: [], tint: [], idx: [] },
        l = [],
        h = 0;
      for (let u = 0; u < i.length; u++)
        if (i[u] === a)
          for (let d = 0; d < 3; d++) {
            let p = r.idx[u * 3 + d];
            if (o[p] < 0) {
              o[p] = h++;
              for (let f = 0; f < 3; f++)
                (c.pos.push(r.pos[p * 3 + f]), c.nor.push(r.nor[p * 3 + f]));
              for (let f = 0; f < 4; f++)
                (c.tint.push(r.tint[p * 4 + f]),
                  l.push(e ? e[p * 4 + f] : 150));
            }
            c.idx.push(o[p]);
          }
      ((c.count = h), s.push(yi(c, Uint8Array.from(l))));
    }
    return { front: s[0], back: s[1] };
  }
  var xt,
    Gg,
    V_,
    Xg = Dt(() => {
      dr();
      ta();
      Lo();
      fa();
      Ki();
      An();
      Wh();
      ((xt = 1.62),
        (Gg = {
          far: {
            land: { p: [0, xt, 27], t: [0, 4, 0], fov: 35 },
            port: { p: [0, xt, 35], t: [0, 5.4, 0], fov: 46 },
          },
          mid: {
            land: { p: [0, xt, 13], t: [0, 3.4, 0], fov: 42 },
            port: { p: [0, xt, 16], t: [0, 3.9, 0], fov: 52 },
          },
          door: {
            land: { p: [0, oe.base + xt, 5.2], t: [0, 2.4, 0], fov: 47 },
            port: {
              p: [0, oe.base + xt - 0.15, 6.3],
              t: [0, 2.35, 0],
              fov: 60,
            },
          },
          open: {
            land: { p: [0, oe.base + xt - 0.06, 6], t: [0, 2.22, 0], fov: 47 },
            port: {
              p: [0, oe.base + xt - 0.35, 7.3],
              t: [0, 2.15, 0],
              fov: 60,
            },
          },
          inside: {
            land: { p: [0, oe.base + xt, -2.6], t: [0, 2.4, -14], fov: 44 },
            port: { p: [0, oe.base + xt, -2.6], t: [0, 2.6, -14], fov: 56 },
          },
          burner: {
            land: { p: [0, ct.y + xt, -7.9], t: [0, 1.72, -14], fov: 45 },
            port: { p: [0, ct.y + xt, -6.9], t: [0, 1.75, -14], fov: 56 },
          },
          close: {
            land: {
              p: [0.25, ct.y + xt + 0.05, -10.6],
              t: [0, 2.22, -13.5],
              fov: 44,
            },
            port: {
              p: [0.15, ct.y + xt + 0.05, -9.7],
              t: [0, 1.95, -13.5],
              fov: 54,
            },
          },
          around: {
            land: { p: [2.7, ct.y + xt, -14.4], t: [0.8, 3, -26], fov: 44 },
            port: { p: [2.6, ct.y + xt, -14.4], t: [0.9, 3, -26], fov: 56 },
          },
          steps: {
            land: { p: [0, ct.y + xt, -21.2], t: [0, 3.9, -32], fov: 46 },
            port: { p: [0, ct.y + xt, -20.6], t: [0, 4.2, -32], fov: 58 },
          },
          leaveMid: {
            land: { p: [0, xt, 18.5], t: [0, 4.1, 0], fov: 42 },
            port: { p: [0, xt, 25], t: [0, 5.6, 0], fov: 52 },
          },
          leaveNear: {
            land: { p: [0, xt, 10.5], t: [0, 3.5, 0], fov: 42 },
            port: { p: [0, xt, 13], t: [0, 3.9, 0], fov: 54 },
          },
          leaveFar: {
            land: { p: [0, xt, 25.5], t: [0, 4.3, 0], fov: 35 },
            port: { p: [0, xt, 34], t: [0, 6.2, 0], fov: 46 },
          },
        }),
        (V_ =
          "uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;"));
    });
  var qg = {};
  hs(qg, { CAMS: () => Xh, createHall: () => X_ });
  async function X_(r, e) {
    let t = Qs("dawn"),
      n = new Un();
    (t.uZen.value.set(0.55, 0.6, 0.68),
      t.uHor.value.set(0.95, 0.9, 0.84),
      t.uSunCol.value.set(0.7, 0.45, 0.25),
      (t.uFogD.value = 0.004),
      (t.uFogH.value = 0.1),
      (t.uFogC.value = 0),
      (t.uFogK.value = 0.2),
      (t.uFogY.value = at.F),
      (t.uReflK.value = 0.34));
    let i = await loadPack("hall"),
      s = { max: i.main.max, parts: [] };
    i.hole = i.meta.hole; r.motes.geo_.hall = i.main;
    t.uLMax.value.set(...s.max);
    let a = { light: 0, dissolve: 0, dim: 1 },
      o = new T(...at.beam),
      c = new mi(-3.2, 3.2, 3.2, -3.2, 0.5, 26),
      l = new T(...at.seat);
    (c.position.copy(l).addScaledVector(o, 14),
      c.lookAt(l),
      c.updateMatrixWorld(),
      c.updateProjectionMatrix());
    let h = new tn(1024, 1024, {
        depthTexture: new jr(1024, 1024, ei),
        minFilter: jt,
        magFilter: jt,
      }),
      u = {
        uSunMap: { value: h.depthTexture },
        uSunMat: {
          value: new Te().multiplyMatrices(
            c.projectionMatrix,
            c.matrixWorldInverse,
          ),
        },
        uBeamDir: { value: o },
        uBeamCol: { value: new T() },
        uSunTexel: { value: 1 / 1024 },
      },
      d = {
        uDissolve: { value: 0 },
        uDissolveY: { value: new le(at.F, 11.6) },
      },
      p = pr(t, {
        defines: { SUNMAP: 1, DISSOLVE: 1 },
        uniforms: { ...u, ...d },
      }),
      f = new Le(yi(i.main, s.parts[0]), p),
      g = pr(t, {
        defines: { SUNMAP: 1, DISSOLVE: 1 },
        uniforms: { ...u, ...d },
      });
    ((g.colorWrite = !1),
      (g.polygonOffset = p.polygonOffset = !0),
      (g.polygonOffsetFactor = p.polygonOffsetFactor = 1),
      (g.polygonOffsetUnits = p.polygonOffsetUnits = 1));
    let m = new Le(f.geometry, g);
    ((m.visible = !1), (m.renderOrder = -6), (f.renderOrder = -5));
    let v = Uh(t, { hills: !1 });
    n.add(v, f, m);
    {
      let z = new Un(),
        B = new Le(f.geometry, new wn({ side: ur }));
      (z.add(B),
        r.r.setRenderTarget(h),
        r.r.clear(),
        r.r.render(z, c),
        r.r.setRenderTarget(null),
        B.material.dispose());
    }
    let x = Nh(t, [
      {
        text: e.hall.plaque || "萬法歸心",
        w: 2.4,
        h: 0.78,
        m: new Te()
          .makeTranslation(0, at.F + 5.35, -40.4)
          .multiply(new Te().makeRotationX(0.16))
          .multiply(new Te().makeTranslation(0, 0.46, 0.055)),
      },
    ]);
    n.add(x);
    let y = i.hole,
      _ = new T(y.x, y.y, y.z),
      M = _.distanceTo(l) + 1.2,
      b = new T().crossVectors(o, new T(0, 0, 1)).normalize(),
      w = new T().crossVectors(b, o).normalize(),
      C = Gt(
        t,
        {
          uK: { value: 0 },
          uO: { value: _ },
          uD: { value: o },
          uX: { value: b },
          uY: { value: w },
          uDis: d.uDissolve,
        },
        "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        `varying vec3 vW; uniform float uK, uDis; uniform vec3 uO, uD, uX, uY;
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 o = ro - uO; vec3 lo = vec3(dot(o, uX), dot(o, uY), -dot(o, uD)), ld = vec3(dot(rd, uX), dot(rd, uY), -dot(rd, uD));
      vec3 bl = vec3(-0.75, -0.75, 0.0), bh = vec3(0.75, 0.75, ${M.toFixed(2)});
      vec3 a = (bl - lo) / ld, b = (bh - lo) / ld, mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (t1 <= t0) discard; float dt = (t1 - t0) / 14.0, s = 0.0;
      for (int i = 0; i < 14; i++) { vec3 p = lo + ld * (t0 + (float(i) + 0.5) * dt); vec2 e = smoothstep(vec2(0.62), vec2(0.26), abs(p.xy)); float n = texture2D(uNoise, vec2(p.x * 0.22 + p.y * 0.1 + uTime * 0.003, p.z * 0.035 + uTime * 0.006)).r; s += e.x * e.y * (0.35 + 1.3 * n) * mix(1.0, 0.5, p.z / bh.z) * smoothstep(bh.z, bh.z - 1.7, p.z) * dt; }
      gl_FragColor = vec4(vec3(1.0, 0.90, 0.75) * s * uK, 1.0); ${At} }`,
        {
          transparent: !0,
          depthWrite: !1,
          depthTest: !0,
          side: ur,
          blending: ii,
        },
      );
    C.side = Zs;
    let P = new Le(new ti(1.5, 1.5, M), C),
      N = new Te().makeBasis(b, w, o.clone());
    (P.applyMatrix4(N.setPosition(_.clone().addScaledVector(o, -M / 2))),
      (P.renderOrder = 18),
      n.add(P),
      Bg(r.motes, _, M, b, w, o, a));
    let F = at.lamps.map(([z, B, Y]) => {
        let G = si(t, { color: 16756838, size: 0.42, k: 0.5, power: 2.6 }),
          se = si(t, { color: 16767392, size: 0.07, k: 1.4, power: 1.1 });
        return (
          se.material.uniforms.uSize.value.set(0.045, 0.1),
          G.position.set(z, B - 0.04, Y + 0.02),
          se.position.set(z, B - 0.045, Y + 0.03),
          n.add(G, se),
          [G, se]
        );
      }),
      H = Oh(t, { w: 0.62, h: 1.35 });
    (H.position.set(-0.52, at.F + 1.18, -38.5),
      (H.material.uniforms.uAge.value = 1.3),
      (H.material.uniforms.uK.value = 0.22),
      n.add(H));
    let j = {
      scene: n,
      U: t,
      S: a,
      cams: Xh,
      body: f,
      geo: i.main,
      lookLimit: [0.61, 0.3],
      light(z, B = 1, Y = 9) {
        let G = a.light;
        return z.tween(Y, (se) => {
          a.light = G + (B - G) * se;
        });
      },
      update(z, B) {
        ((t.uTime.value = B), W(B));
      },
      dispose() {
        (h.dispose(), h.depthTexture.dispose(), Gi(n));
      },
    };
    function W(z) {
      let B = a.light,
        Y = 1 - a.dissolve,
        G = 0.92 + 0.05 * Math.sin(z * 5.1) + 0.03 * Math.sin(z * 8.7);
      (t.uL0.value.set(0.98, 1, 1.06).multiplyScalar((1.5 - 0.04 * B) * a.dim),
        t.uL1.value.set(1.18, 1, 0.8).multiplyScalar(B * 2.5),
        u.uBeamCol.value.set(2.45, 2.22, 1.88).multiplyScalar(B),
        (C.uniforms.uK.value = B * 0.3 * Math.max(0, 1 - a.dissolve * 1.6)),
        (P.visible = B > 0.001 && a.dissolve < 0.7),
        (d.uDissolve.value = a.dissolve));
      let se = a.dissolve > 0;
      ((m.visible = se),
        (p.transparent = se),
        (p.depthWrite = !se),
        F.forEach(([ue, te]) => {
          ((ue.material.uniforms.uK.value = 0.34 * G * Math.min(1, Y * 2)),
            (te.material.uniforms.uK.value = 1.5 * G * Math.min(1, Y * 2)));
        }),
        (H.material.uniforms.uK.value = 0.22 * Math.max(0, 1 - a.dissolve * 3)),
        (x.material.uniforms.uA.value = Math.max(0, 1 - a.dissolve * 2.4)),
        (x.visible = a.dissolve < 0.42));
    }
    return (W(0), j);
  }
  var ia,
    Xh,
    J0 = Dt(() => {
      dr();
      ta();
      Lo();
      ga();
      Wh();
      ((ia = at.F + 1.62),
        (Xh = {
          outside: {
            land: { p: [0, ia, -28.4], t: [0, 3.55, -40], fov: 48 },
            port: { p: [0, ia, -28], t: [0, 3.9, -40], fov: 60 },
          },
          seat: {
            land: { p: [0, ia, -31.9], t: [0, 4.02, -40.4], fov: 49 },
            port: { p: [0, ia, -31], t: [0, 4.05, -40.4], fov: 58 },
          },
          near: {
            land: { p: [0, ia, -34.6], t: [0, 3.5, -40.4], fov: 44 },
            port: { p: [0, ia, -33.3], t: [0, 3.75, -40.4], fov: 54 },
          },
        }));
    });
  var Kg = {};
  hs(Kg, { CAMS: () => Zg, ISLANDS: () => qh, createSpace: () => q_ });
  async function q_(r, e, { hall: t = null } = {}) {
    let n = Qs("night"),
      i = new Un();
    ((n.uFogD.value = 0), (n.uFogC.value = 0.0045), (n.uFogH.value = 0.01));
    let s = {
        dissolve: t ? 0 : 1,
        morph: t ? 0 : 1,
        islands: t ? 0 : 1,
        breath: 0.25,
        breathOn: 0,
        lamp: 0,
        ring: 1,
        focus: null,
        cloud: 0,
      },
      a = {},
      pk = await loadPack("islands"),
      o = pk.meta.isles.map((z) => ({ ...z, geo: pk[z.id] })),
      c = o.map((z) => ({ max: z.geo.max, parts: [] }));
    r.motes.geo_.isles = pk;
    t && i.add(t.scene);
    let l = Gt(
        n,
        {
          uMix: { value: t ? 0 : 1 },
          uFrom: { value: new ge(0.1, 0.092, 0.085) },
        },
        "varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",
        `varying vec3 vD; uniform float uMix; uniform vec3 uFrom; void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z);
      vec3 c = mix(vec3(0.0075, 0.0105, 0.030), vec3(0.0020, 0.0028, 0.0100), smoothstep(-0.30, 0.60, d.y));
      float b = d.y - 0.24 - 0.34 * d.x; float n = texture2D(uNoise, vec2(az * 0.4, d.y * 0.7)).r * 0.6 + texture2D(uNoise, vec2(az * 1.3, d.y * 2.2) + 0.3).g * 0.4;
      c += vec3(0.013, 0.018, 0.048) * exp(-b * b * 7.0) * (0.25 + 0.75 * smoothstep(0.2, 0.9, n));
      c += vec3(0.014, 0.017, 0.040) * exp(-pow((d.y + 0.03) * 4.0, 2.0)) * 0.6;
      c = mix(uFrom * (0.6 + 0.5 * n), c, uMix); gl_FragColor = vec4(c, 1.0); ${At} }`,
        { side: hr, depthWrite: !1 },
      ),
      h = new Le(new Hi(100, 24, 16), l);
    ((h.frustumCulled = !1), (h.renderOrder = -10), i.add(h));
    let u = kt(77),
      d = { value: 1 },
      p = 2600,
      f = new Float32Array(p * 3),
      g = new Float32Array(p * 2);
    for (let z = 0; z < p; z++) {
      let B = u() * 6.28319,
        Y = J(-0.55, 1, u()),
        G = Math.sqrt(Math.max(0, 1 - Y * Y));
      (f.set([Math.cos(B) * G * 90, Y * 90, Math.sin(B) * G * 90], z * 3),
        (g[z * 2] = Math.pow(u(), 5)),
        (g[z * 2 + 1] = u()));
    }
    let m = new Re();
    (m.setAttribute("position", new He(f, 3)),
      m.setAttribute("aS", new He(g, 2)));
    let v = Gt(
      n,
      { uK: { value: t ? 0 : 1 }, uPx: d },
      "attribute vec2 aS; uniform float uPx, uT; varying float vA; varying float vH; void main(){ vH = aS.y; vA = (0.16 + 0.84 * aS.x) * (0.8 + 0.2 * sin(uT * (0.3 + aS.y) + aS.y * 40.0)); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; gl_PointSize = uPx * (1.5 + 2.4 * aS.x); }",
      `uniform float uK; varying float vA, vH; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.62,0.72,1.0), vec3(1.0,0.90,0.76), vH * vH) * smoothstep(1.0, 0.1, d) * vA * uK * 1.25, 1.0); ${At} }`,
      { transparent: !0, depthWrite: !1, blending: ii },
    );
    v.uniforms.uT = n.uTime;
    let x = new or(m, v);
    ((x.frustumCulled = !1), (x.renderOrder = -9), i.add(x));
    let y = Pp();
    y.forEach((z) => {
      z.w += 2;
    });
    let _ = [...Wo(), ...y],
      M = [],
      b = [];
    for (let z of _)
      for (let B = 0; B < z.length - 1; B++)
        (M.push(...z[B], ...z[B + 1]), b.push(z.w || 0.9, z.w || 0.9));
    let w = new Re();
    (w.setAttribute("position", new xe(M, 3)),
      w.setAttribute("aW", new xe(b, 1)));
    let C = (z) =>
        Gt(
          n,
          {
            uY: { value: 20 },
            uK: { value: 0 },
            uWarm: { value: 1 },
            uIn: { value: 1 },
          },
          "attribute float aW; uniform float uIn; varying vec3 vW; varying float vL; void main(){ vW = position; vL = aW > 1.9 ? (aW - 2.0) * uIn : aW; gl_Position = projectionMatrix * viewMatrix * vec4(position,1.0); }",
          `varying vec3 vW; varying float vL; uniform float uY, uK, uWarm; void main(){ float n = texture2D(uNoise, vW.xy * 0.07 + uTime * 0.004).r; float e = vW.y - uY; float z = length(vW - cameraPosition);
      float a = smoothstep(-1.2, 0.8, e) * (0.55 + 0.5 * n + 0.5 * exp(-abs(e - 0.6) * 1.2)) * vL * smoothstep(0.5, 2.6, z) * mix(1.0, 0.62, smoothstep(14.0, 40.0, z));
      gl_FragColor = vec4(mix(vec3(0.72, 0.80, 1.0), vec3(1.0, 0.82, 0.56), uWarm) * a * uK, 1.0); ${At} }`,
          { transparent: !0, depthWrite: !1, depthTest: z, blending: ii },
        ),
      P = C(!0),
      N = C(!1),
      F = new Bn();
    for (let z of [P, N]) {
      let B = new Sn(w, z);
      ((B.frustumCulled = !1), (B.renderOrder = 14), F.add(B));
    }
    (i.add(F),
      o.forEach((z, B) => {
        let Y = {
            ...n,
            uL0: { value: new T(1, 1, 1) },
            uL1: { value: new T() },
            uLMax: { value: new le(...c[B].max) },
            uReflK: { value: 1 },
          },
          G = pr(Y, {}),
          se = new Bn(),
          ue = new Le(yi(z.geo, c[B].parts[0]), G);
        (se.add(ue),
          i.add(se),
          (a[z.id] = { ...z, grp: se, mesh: ue, uu: Y, i: B, glow: 0 }));
      }));
    {
      let z = a.heal,
        B = z.tips,
        Y = Ro(z.uu, B, {
          per: 4,
          size: 0.5,
          radius: 0.7,
          seed: 3,
          color: 5858906,
        });
      (z.grp.add(Y), (z.lv = Y));
      let G = si(n, { color: 16767396, size: 11, k: 0, power: 2 });
      (G.position.set(0, 3.9, 0.2), z.grp.add(G), (z.halo = G));
    }
    {
      let z = a.memory,
        B = z.water,
        Y = Gt(
          z.uu,
          {
            uDrop: { value: new je(0, 0, -99, 0) },
            uK: { value: 0.4 },
            uTex: { value: null },
            uText: { value: new je(1, 1, 0, 0) },
            uAge: { value: -1 },
          },
          "varying vec3 vW; varying vec2 vP; void main(){ vP = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
          `varying vec3 vW; varying vec2 vP; uniform vec4 uDrop, uText; uniform float uK, uAge; uniform sampler2D uTex;
      float wave(vec2 p){ float a = texture2D(uNoise, p * 0.13 + vec2(uTime * 0.007, uTime * 0.004)).r + 0.5 * texture2D(uNoise, p * 0.31 - vec2(uTime * 0.008, 0.0)).g; float t = uTime - uDrop.z; float d = length(p - uDrop.xy); a += 0.34 * sin(d * 9.0 - t * 4.2) * exp(-d * 0.55) * smoothstep(0.0, 0.5, t * 0.75 - d * 0.5) * exp(-t * 0.32) * step(0.0, t); return a; }
      void main(){ float r = length(vP) / ${B.r.toFixed(2)}; vec2 e = vec2(0.05, 0.0); float h = wave(vP); vec2 g = vec2(wave(vP + e.xy) - h, wave(vP + e.yx) - h) / 0.05;
        vec3 N = normalize(vec3(-g.x * 0.055, 1.0, -g.y * 0.055)), V = normalize(cameraPosition - vW), R = reflect(-V, N); float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 deep = mix(vec3(0.004, 0.010, 0.030), vec3(0.016, 0.040, 0.098), smoothstep(1.0, 0.0, r)) * (0.6 + uK * 0.9);
        float band = exp(-pow(R.y - 0.42 + R.x * 0.25, 2.0) * 16.0); vec3 sky = vec3(0.022, 0.030, 0.075) + vec3(0.07, 0.10, 0.22) * band * (0.4 + texture2D(uNoise, R.xz * 0.9).r);
        vec3 c = deep + sky * (fr * 1.5 + 0.22) * (0.7 + uK);
        // 石欄的倒影：反射線打到後半圈欄杆的哪個高度，直接算出來
        float qa = dot(R.xz, R.xz) + 1e-4, qb = dot(vP, R.xz), tt = (-qb + sqrt(max(0.0, qb * qb - qa * (dot(vP, vP) - 12.6)))) / qa; vec2 hp = vP + R.xz * tt; float hh = tt * R.y, an = (atan(-hp.y, hp.x) - 0.0628) / 0.377;
        float post = smoothstep(0.17, 0.12, abs(fract(an + 0.5) - 0.5) * 1.34) * smoothstep(1.30, 1.16, hh), rail = max(smoothstep(0.03, 0.0, abs(hh - 0.58) - 0.06), smoothstep(0.42, 0.38, hh)); float refl = max(post, rail) * step(hp.y, -0.2);
        c = mix(c, vec3(0.040, 0.056, 0.115) * (0.8 + uK * 0.4), refl * 0.72);
        // 星光倒影：拉長一點，跟著水晃
        vec3 Rs = reflect(-V, normalize(vec3(-g.x * 0.014, 1.0, -g.y * 0.014)));
        for (int k = 0; k < 2; k++) { float sz = k == 0 ? 11.0 : 19.0; vec2 sp = Rs.xz / max(Rs.y, 0.16) * vec2(sz, sz * 0.42); vec2 sc = floor(sp), sf = fract(sp) - 0.5; float sh = fract(sin(dot(sc + float(k) * 7.0, vec2(12.98, 78.23))) * 43758.5); sf += (vec2(sh, fract(sh * 57.0)) - 0.5) * 0.5; c += mix(vec3(0.62, 0.74, 1.0), vec3(1.0, 0.86, 0.66), step(0.965, sh)) * step(0.86, sh) * smoothstep(0.10, 0.0, length(sf * vec2(1.0, 0.55))) * (0.42 + 0.30 * sin(uTime * 0.9 + sh * 90.0)) * (1.0 - refl); }
        if (uAge >= 0.0) {
          float sink = smoothstep(2.4, 7.0, uAge); vec2 q = vP; q += g * 0.055 * (1.0 + sink * 2.0) + 0.018 * vec2(sin(vP.y * 7.0 + uTime * 1.1), 0.7 * sin(vP.x * 5.0 - uTime * 0.9));
          vec2 nn = vec2(texture2D(uNoise, vP * 0.16 + 0.1).r, texture2D(uNoise, vP * 0.16 + 0.6).g) - 0.5; vec2 n2 = vec2(texture2D(uNoise, vP * 0.55 + 0.3).g, texture2D(uNoise, vP * 0.55 + 0.8).r) - 0.5; q += nn * sink * sink * 2.6 + n2 * sink * 0.75;
          vec2 uv = q * mix(1.0, 1.14, sink) / uText.xy + 0.5; uv.y = 1.0 - uv.y; float bl = 0.002 + sink * 0.03, a = 0.0;
          for (int i = 0; i < 8; i++) { float an = float(i) * 0.785; vec2 o = uv + vec2(cos(an), sin(an)) * bl * (0.5 + 0.5 * mod(float(i), 2.0)); a += (o.x > 0.0 && o.x < 1.0 && o.y > 0.0 && o.y < 1.0) ? texture2D(uTex, o).a : 0.0; } a /= 8.0;
          float inn = smoothstep(0.0, 1.6, uAge); c += mix(vec3(0.95, 0.97, 1.0), vec3(0.16, 0.28, 0.62), smoothstep(0.0, 0.75, sink)) * a * inn * (1.0 - smoothstep(0.35, 1.0, sink)) * (0.62 + 0.9 * clamp(0.5 - g.y * 0.9, 0.0, 1.0));
        }
        c *= smoothstep(1.02, 0.93, r) * 0.5 + 0.5; gl_FragColor = vec4(airOf(c, vW), 1.0); ${At} }`,
        ),
        G = new Kr(B.r, 48);
      G.rotateX(-Math.PI / 2);
      let se = new Le(G, Y);
      ((se.position.y = B.y), z.grp.add(se), (z.waterM = Y));
    }
    {
      let z = a.future,
        B = new Bn(),
        [Y, , G] = qi.stone,
        se = new lr(0.115, 0.135, 0.34, 6, 1, !0),
        ue = Gt(
          z.uu,
          { uK: { value: 0 } },
          "varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vN = normal; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
          `varying vec2 vUv; varying vec3 vW, vN; uniform float uK; void main(){ float f = abs(fract(vUv.x * 6.0) - 0.5) * 2.0; float fr = max(step(0.86, f), max(step(0.955, vUv.y), step(vUv.y, 0.045))); float g = exp(-pow((vUv.y - 0.36) * 2.4, 2.0)); vec3 c = mix(vec3(0.045, 0.045, 0.06) + vec3(1.25, 0.86, 0.50) * (0.30 + 1.1 * g) * uK, vec3(0.02, 0.016, 0.014) + vec3(0.12, 0.07, 0.03) * uK, fr); gl_FragColor = vec4(airOf(c, vW), 1.0); ${At} }`,
        ),
        te = new Le(se, ue),
        ae = new Le(new Ys(0.175, 0.075, 6), new wn({ color: 1840916 }));
      ((te.position.y = 0.17), (ae.position.y = 0.375), B.add(te, ae));
      let de = si(n, { color: 16758896, size: 1.5, k: 0, power: 2.4 }),
        ye = si(n, { color: 16763276, size: 0.5, k: 0, power: 1.6 });
      ((de.position.y = ye.position.y = 0.16),
        B.add(de, ye),
        B.position.set(Y, 0.875, G),
        (B.visible = !1),
        z.grp.add(B),
        Object.assign(z, { lamp: B, lampM: ue, h1: de, h2: ye }));
    }
    {
      let z = a.together,
        B = new Kr(7, 64);
      B.rotateX(-Math.PI / 2);
      let Y = Gt(
          n,
          { uK: { value: 0.3 }, uPh: { value: 0 } },
          "varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
          `varying vec2 vP; uniform float uK, uPh; void main(){ float d = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float q = uPh / 12.0 + float(i), R = 0.75 + q * 3.1; float w = 0.05 + 0.07 * q; s += exp(-pow((d - R) / w, 2.0)) * smoothstep(0.0, 0.05, q) * exp(-q * 1.0) * smoothstep(7.0, 5.0, d); } s += 0.55 * exp(-pow(d / 1.0, 2.0)) * (0.35 + 0.65 * smoothstep(12.0, 0.0, uPh)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * s * uK, 1.0); ${At} }`,
          { transparent: !0, depthWrite: !1, blending: ii },
        ),
        G = new Le(B, Y);
      ((G.position.y = 0.41),
        (G.renderOrder = 15),
        z.grp.add(G),
        (z.ringM = Y));
      let se = si(n, { color: 16767396, size: 6.5, k: 0, power: 2.2 });
      (se.position.set(0, 1.35, 0.8), z.grp.add(se), (z.halo = se));
    }
    t && kg(r.motes);
    let H = -1,
      j = {
        scene: i,
        U: n,
        S: s,
        cams: Zg,
        isl: a,
        lookLimit: [0.61, 0.3],
        layout(z) {
          if (
            ((d.value = z.r.getPixelRatio() * st(z.h / 760, 0.85, 1.6)),
            qh.forEach((B, Y) => {
              let G = Yg[B],
                se = z.wide,
                ue = G.land.map((te, ae) => J(G.port[ae], te, se));
              (a[B].grp.position.set(ue[0], ue[1], ue[2]),
                a[B].grp.scale.setScalar(ue[3]));
            }),
            Math.abs(H - z.wide) > 0.03)
          ) {
            H = z.wide;
            let B = {};
            (qh.forEach((Y) => {
              let G = a[Y].grp;
              B[Y] = [G.position.x, G.position.y, G.position.z, G.scale.x];
            }),
              Hg(z.motes, a, B, s));
          }
          t && t.layout && t.layout(z);
        },
        anchor(z) {
          let B = a[z].grp,
            Y = B.scale.x;
          return z === "future"
            ? [B.position.x, B.position.y - 4.9 * Y, B.position.z]
            : [B.position.x, B.position.y - 1.1 * Y, B.position.z + 3.4 * Y];
        },
        writeWater(z, B) {
          let Y = a.memory.waterM.uniforms,
            G = zh(z, {
              size: 110,
              weight: 500,
              maxChars:
                B.wide < 0.4 ? (z.length > 20 ? 8 : 6) : z.length > 24 ? 10 : 8,
            });
          (Y.uTex.value && Y.uTex.value.dispose(), (Y.uTex.value = G.tex));
          let se = J(3.3, 4.3, B.wide),
            ue = se / G.aspect;
          (ue > 3 && ((ue = 3), (se = ue * G.aspect)),
            Y.uText.value.set(se, ue, 0, 0),
            (s.age = 0),
            Y.uDrop.value.set(0, 0.2, B.time + 0.4, 0));
          let te = a.memory.grp,
            ae = [te.position.x, te.position.y, te.position.z, te.scale.x],
            de = a.memory.water.y;
          return (
            Vg(B.motes, G.canvas, ae, de, se, ue) &&
              (B.motes.to("ink", 3.4, { arc: 0.5 }),
              B.wait(5.4).then(() => {
                B.motes.B === B.motes.forms.ink &&
                  B.motes.to("sunk", 7.5, { arc: 0.1 });
              })),
            B.tween(12.5, (ye, fe) => {
              s.age = fe * 12.5;
            }).then(() => {
              ((s.age = -1),
                Y.uTex.value && Y.uTex.value.dispose(),
                (Y.uTex.value = null));
            })
          );
        },
        drop(z) {
          a.memory.waterM.uniforms.uDrop.value.set(
            (Math.random() - 0.5) * 2,
            (Math.random() - 0.5) * 2,
            z.time,
            0,
          );
        },
        update(z, B, Y) {
          let G = a.memory.grp,
            se = a.memory.water;
          (Y &&
            (Y.motes.water =
              s.focus === "memory"
                ? [
                    G.position.x,
                    G.position.y + se.y * G.scale.x,
                    G.position.z,
                    se.r * G.scale.x,
                  ]
                : null),
            (n.uTime.value = B),
            (n.uFogC.value = J(
              0.5,
              0.0045,
              Math.pow(st(s.islands, 0, 1), 0.35),
            )),
            t && t.update(z, B),
            W(B));
        },
        dispose() {
          ((r.motes.water = null), t && t.dispose(), (t = null), Gi(i));
        },
      };
    s.age = -1;
    function W(z) {
      let B = s.dissolve,
        Y = s.morph,
        G = (ee, ie) => st((B - ee) / (ie - ee), 0, 1),
        se =
          B <= 0.14
            ? 0
            : B < 0.52
              ? 0.8 * G(0.14, 0.52)
              : 0.8 + 0.2 * G(0.52, 0.78),
        ue = J(15.5, -2.5, G(0, 0.24));
      if (
        t &&
        ((t.S.dissolve = se),
        (t.S.dim = 1 - 0.62 * G(0.06, 0.5)),
        (t.scene.children[0].visible = !1),
        B >= 0.8)
      ) {
        let ee = t;
        ((t = null), i.remove(ee.scene), ee.dispose());
      }
      ((l.uniforms.uMix.value = G(0.1, 0.55)),
        (v.uniforms.uK.value = G(0.3, 0.8)));
      let te = st(1 - Y * 4, 0, 1) * (1 - 0.86 * s.cloud),
        ae = t ? G(0.2, 0.5) : 1;
      for (let ee of [P, N])
        ((ee.uniforms.uY.value = ue),
          (ee.uniforms.uIn.value = J(1, 0.22, G(0.72, 1))),
          (ee.uniforms.uWarm.value = 1 - 0.75 * st(Y * 6, 0, 1)));
      ((P.uniforms.uK.value = te * (1 - ae) * 0.95),
        (N.uniforms.uK.value = te * ae * 0.95),
        (F.children[0].visible = ae < 1),
        (F.children[1].visible = ae > 0),
        (F.visible = te > 0 && B > 0));
      let de = s.islands,
        ye = de > 0.001,
        fe = ps(Date.now() / 1e3),
        R = (ee) => (s.focus === ee ? 1 : s.focus ? 0.55 : 0.85);
      for (let ee of qh) {
        let ie = a[ee];
        ((ie.grp.visible = ye),
          ie.uu.uL0.value.setScalar(de * 1.4).multiply(new T(0.95, 1, 1.12)));
      }
      let A = a.heal,
        I = s.breathOn ? s.breath : 0.32 + 0.12 * Math.sin(z * 0.52),
        U = de * R("heal");
      (A.uu.uL1.value.set(1.25, 0.98, 0.68).multiplyScalar((0.3 + 2.1 * I) * U),
        (A.halo.material.uniforms.uK.value = (0.05 + 0.24 * I) * U));
      let L = a.memory;
      (L.uu.uL1.value
        .set(0.62, 0.92, 1.5)
        .multiplyScalar(2.4 * de * R("memory")),
        (L.waterM.uniforms.uK.value = de * (s.focus === "memory" ? 1 : 0.8)),
        (L.waterM.uniforms.uAge.value = s.age));
      let D = a.future,
        S = s.lamp * (0.96 + 0.04 * Math.sin(z * 3.3) * Math.sin(z * 1.9)),
        O = (s.focus === "future" || s.lamp, 0);
      ((D.lamp.visible = s.lampOn || s.lamp > 0),
        D.uu.uL1.value.set(1.35, 0.92, 0.55).multiplyScalar(S * de * 0.3),
        (D.lampM.uniforms.uK.value = S),
        (D.h1.material.uniforms.uK.value = S * 0.34),
        (D.h2.material.uniforms.uK.value = S * 0.55));
      let V = a.together,
        re = de * R("together"),
        k =
          fe.phase === "in" ? fe.t : fe.phase === "hold" ? 4 + fe.t : 6 + fe.t;
      ((s.bt = fe),
        V.uu.uL1.value
          .set(1.2, 0.98, 0.72)
          .multiplyScalar((0.12 + 0.62 * fe.k) * re),
        (V.ringM.uniforms.uPh.value = k),
        (V.ringM.uniforms.uK.value = (0.1 + 0.14 * fe.k) * re),
        (V.halo.material.uniforms.uK.value = (0.03 + 0.15 * fe.k) * re));
    }
    return (W(0), j);
  }
  var $0,
    jg,
    Yg,
    qh,
    ji,
    Zg,
    Jg = Dt(() => {
      dr();
      ta();
      Lo();
      K0();
      va();
      Wh();
      J0();
      Ki();
      An();
      Xo();
      (($0 = ct.y + 1.62),
        (jg = [0, $0, -6]),
        (Yg = {
          heal: { land: [-9.3, -1, -26, 0.8], port: [-2.3, 3.4, -29, 0.66] },
          memory: {
            land: [-3.1, -2.7, -23.5, 0.8],
            port: [-2.35, -1.9, -25, 0.62],
          },
          future: {
            land: [3.9, 0.35, -30.5, 0.86],
            port: [2.75, -4.9, -26, 0.64],
          },
          together: {
            land: [8.9, -1.6, -25, 0.8],
            port: [2.35, 0.5, -26, 0.6],
          },
        }),
        (qh = ["heal", "memory", "future", "together"]),
        (ji = (r, e, t, n, i = e, s = t, a = n + 12) => {
          let o = (c, l) => {
            let h = Yg[r][c];
            return l.map((u, d) => h[d] + u * h[3]);
          };
          return {
            land: { p: o("land", e), t: o("land", t), fov: n },
            port: { p: o("port", i), t: o("port", s), fov: a },
          };
        }),
        (Zg = {
          hallNear: Xh.near,
          back1: {
            land: { p: [0, 2.6, -24], t: [0, 4.2, -40], fov: 48 },
            port: { p: [0, 2.6, -22], t: [0, 4.6, -40], fov: 60 },
          },
          back: {
            land: { p: jg, t: [0, 5.4, -30], fov: 46 },
            port: { p: [0, $0, 0.5], t: [0, 5.6, -30], fov: 64 },
          },
          over: {
            land: { p: jg, t: [0, 1.1, -26], fov: 42 },
            port: { p: [0, $0, -5], t: [0, 0.4, -26], fov: 56 },
          },
          heal: ji(
            "heal",
            [0, 1.75, 12.6],
            [0, 3.35, 0],
            44,
            [0, 1.75, 14.4],
            [0, 2.9, 0],
          ),
          memory: ji(
            "memory",
            [0, 2.55, 6.2],
            [0, 0.1, -0.5],
            44,
            [0, 3.1, 7.4],
            [0, -0.35, 0],
          ),
          future: ji(
            "future",
            [0.15, 1.62, 2.3],
            [0, 1.02, -1.3],
            42,
            [0.1, 1.62, 2.7],
            [0, 0.75, -1.3],
          ),
          futureTurn: ji("future", [0.35, 1.62, 3.4], [3.6, 1.3, 6.4], 46),
          futureWalk: ji("future", [-0.35, 1.62, 7], [-1.8, 1.1, 14], 46),
          futureEnd: ji("future", [-2.7, 1.62, 13.2], [-7, 1.4, 21], 46),
          futureEnd2: ji("future", [-3.1, 1.62, 13.9], [-9.5, 1.4, 12.5], 46),
          futureBack: ji(
            "future",
            [-3.3, 1.7, 14.4],
            [0, 1.25, -1.3],
            36,
            [-3.3, 1.7, 14.4],
            [0, 0.6, -1.3],
          ),
          together: ji(
            "together",
            [0, 1.7, 8],
            [0, 1.95, 0],
            42,
            [0, 1.75, 9.6],
            [0, 1.5, 0],
          ),
        }));
    });
  var m1 = {};
  async function Mp() {
    return COPY;
  }
  var ha = (r, e) =>
    String(r).replace(/\{(\w+)\}/g, (t, n) => (n in e ? String(e[n]) : t));
  var Ne = (r) => document.getElementById(r),
    et = (r, e, t) => {
      let n = document.createElement(r);
      return (e && (n.className = e), t !== void 0 && (n.textContent = t), n);
    },
    dn = class {
      constructor(e) {
        ((this.copy = e),
          (this.speed = 1),
          (this.signal = null),
          (this.primary = null),
          (this.advance = null),
          (this.reduced = !1),
          (this.keyboard = !1),
          addEventListener(
            "keydown",
            (n) => {
              (n.key === "Tab" || n.key === "Enter") && (this.keyboard = !0);
            },
            !0,
          ),
          addEventListener(
            "pointerdown",
            () => {
              this.keyboard = !1;
            },
            !0,
          ),
          (this.lines = Ne("lines")),
          (this.acts = Ne("acts")),
          (this.pins = Ne("pins")),
          (this.panel = Ne("panel")));
        let t = () =>
          document.body.classList.toggle(
            "bare",
            !this.lines.childElementCount && !this.acts.childElementCount,
          );
        (new MutationObserver(t).observe(Ne("talk"), {
          childList: !0,
          subtree: !0,
        }),
          t(),
          this.panel.addEventListener("cancel", (n) => {
            this.firm && n.preventDefault();
          }),
          this.panel.addEventListener("click", (n) => {
            n.target === this.panel &&
              !this.firm &&
              this.panel.close("dismiss");
          }));
      }
      static el = et;
      wait(e) {
        let t = this.signal;
        return new Promise((n, i) => {
          if (t && t.aborted) return i(t.reason);
          let s = setTimeout(
              () => {
                (t && t.removeEventListener("abort", a), n());
              },
              (e * 1e3) / this.speed,
            ),
            a = () => {
              (clearTimeout(s), i(t.reason));
            };
          t && t.addEventListener("abort", a, { once: !0 });
        });
      }
      guard(e) {
        let t = this.signal;
        return t
          ? new Promise((n, i) => {
              if (t.aborted) return i(t.reason);
              (t.addEventListener("abort", () => i(t.reason), { once: !0 }),
                e.then(n, i));
            })
          : e;
      }
      scene(e, t, n) {
        ((document.body.dataset.scene = e),
          (Ne("heading").textContent = t || this.copy.meta.title),
          (Ne("alt").textContent = n || ""));
      }
      clear() {
        ((this.token = {}),
          this.lines.replaceChildren(),
          this.acts.replaceChildren(),
          this.pins.replaceChildren(),
          (this.primary = null),
          (this.advance = null));
      }
      clearActs() {
        (this.acts.replaceChildren(),
          this.pins.replaceChildren(),
          (this.primary = null));
      }
      async say(
        e,
        { delay: t = 1.2, vars: n = {}, stay: i = !1, big: s = !1 } = {},
      ) {
        let a = (this.token = {}),
          o = () => this.token === a,
          c = this.lines,
          l = [...c.children];
        l.forEach((d) => {
          d.className = "out";
        });
        let h = (d) =>
          Promise.race([
            this.wait(d),
            new Promise((p) => {
              this.advance = p;
            }),
          ]);
        if ((await this.wait(Math.max(l.length ? 0.8 : 0, t)), !o())) return;
        l.forEach((d) => d.remove());
        let u = null;
        for (let d = 0; d < e.length; d++) {
          let p = e[d],
            f = et("p", s || p.big ? "big" : "", ha(p.text, n));
          if (
            (c.append(f),
            f.getBoundingClientRect(),
            f.classList.add("in"),
            await h(1.3 + p.hold * 0.86),
            !o())
          )
            return;
          if (p.keep && d < e.length - 1) {
            u = f;
            continue;
          }
          if (i && d === e.length - 1) return;
          for (let g of [u, f]) g && g.classList.replace("in", "out");
          if (((u = null), await this.wait(0.85), !o())) return;
          [...c.children].forEach(
            (g) => g.classList.contains("out") && g.remove(),
          );
        }
        this.advance = null;
      }
      busy() {
        let e = document.activeElement;
        return !!(e && e.closest && e.closest("#bar, dialog"));
      }
      button({ label: e, plain: t, cls: n }) {
        let i = et("button", n || (t ? "act plain" : "act"), e);
        return ((i.type = "button"), i);
      }
      ask(e, { delay: t = 0, tap: n = !1, wrap: i, note: s } = {}) {
        return this.guard(
          (async () => (
            t && (await this.wait(t)),
            this.acts.replaceChildren(),
            new Promise((a) => {
              let o = i ? et("div", i) : this.acts;
              i && this.acts.append(o);
              let c = (l) => {
                (this.clearActs(), a(l));
              };
              if (
                (e.forEach((l, h) => {
                  let u;
                  (l.hint
                    ? ((u = et("button", "path")),
                      (u.type = "button"),
                      u.append(et("b", "", l.label), et("span", "", l.hint)))
                    : (u = this.button(l)),
                    (u.dataset.id = l.id),
                    u.addEventListener("click", () => c(l.id)),
                    (l.outside ? this.acts : o).append(u),
                    h === 0 && n && (this.primary = () => c(l.id)));
                }),
                s)
              ) {
                let l = et("p", "note hints");
                for (let h of [].concat(s)) l.append(et("span", "", h));
                this.acts.append(l);
              }
              if (this.keyboard && !this.busy()) {
                let l = o.querySelector("button");
                l && l.focus({ preventScroll: !0 });
              }
            })
          ))(),
        );
      }
      write({
        label: e,
        placeholder: t,
        limit: n,
        submit: i,
        back: s,
        privacy: a,
      }) {
        return (
          this.clearActs(),
          this.guard(
            new Promise((o) => {
              let c = et("form", "field"),
                l = "own-text",
                h = et("label", "", e),
                u = document.createElement("textarea"),
                d = et("p", "note"),
                p = et("span", "", ""),
                f = et("div", "row"),
                g = et("button", "", i),
                m = n > 40;
              ((h.htmlFor = u.id = l),
                (u.placeholder = t),
                (u.autocomplete = "off"),
                (u.spellcheck = !1),
                u.setAttribute("autocorrect", "off"),
                (u.rows = m ? 2 : 1),
                (u.enterKeyHint = m ? "enter" : "done"));
              let v = () => [...u.value].length,
                x = () => {
                  ((p.textContent = v() > n ? ha(this.copy.ui.charsOver, { n: v() - n }) : ha(this.copy.ui.charsLeft, {
                    n: n - v(),
                  })),
                    (u.style.height = "auto"),
                    (u.style.height =
                      Math.min(u.scrollHeight, innerHeight * 0.3) + "px"));
                },
                y = () => {
                  if (v() > 200) {
                    let M = u.selectionStart;
                    ((u.value = [...u.value].slice(0, 200).join("")),
                      u.setSelectionRange(M, M));
                  }
                  x();
                },
                _ = !1;
              if (
                (u.addEventListener("compositionstart", () => {
                  _ = !0;
                }),
                u.addEventListener("compositionend", () => {
                  ((_ = !1), y());
                }),
                u.addEventListener("beforeinput", (M) => {
                  !_ &&
                    !M.isComposing &&
                    M.data &&
                    M.inputType === "insertText" &&
                    u.selectionStart === u.selectionEnd &&
                    v() >= 200 &&
                    M.preventDefault();
                }),
                u.addEventListener("input", () => {
                  _ ? x() : y();
                }),
                u.addEventListener("keydown", (M) => {
                  M.key === "Enter" &&
                    !m &&
                    !_ &&
                    !M.isComposing &&
                    (M.preventDefault(), c.requestSubmit());
                }),
                d.append(et("span", "", a || ""), p),
                f.append(g),
                s)
              ) {
                let M = this.button({ label: s, plain: !0 });
                (M.addEventListener("click", () => {
                  ((u.value = ""), this.clearActs(), o(null));
                }),
                  f.append(M));
              }
              (c.append(
                h,
                u,
                d,
                et("p", "note steady", this.copy.ui.fieldHelp),
                f,
              ),
                (c.noValidate = !0),
                c.addEventListener("submit", (M) => {
                  if ((M.preventDefault(), _)) return;
                  let b = u.value.trim();
                  if (!b) {
                    ((d.firstChild.textContent = this.copy.ui.empty),
                      u.focus());
                    return;
                  }
                  if ([...b].length > n && !Sg(b)) {
                    ((d.firstChild.textContent = ha(this.copy.ui.tooLong, { n })),
                      u.focus());
                    return;
                  }
                  ((u.value = ""), this.clearActs(), o(b));
                }),
                this.acts.append(c),
                x(),
                this.busy() || u.focus({ preventScroll: !0 }));
            }),
          )
        );
      }
      put(e) {
        return (this.acts.append(e), e);
      }
      veil(e, t) {
        return (
          t && document.documentElement.style.setProperty("--veil", t),
          document.body.classList.toggle("veiled", e),
          this.wait(1.45)
        );
      }
      quiet(e) {
        document.body.classList.toggle("quiet", e);
      }
      open(e, { firm: t = !1 } = {}) {
        let n = this.panel,
          i = Ne("panel-body"),
          s = Ne("panel-foot");
        (i.replaceChildren(),
          s.replaceChildren(),
          (n.returnValue = ""),
          (this.firm = t));
        let a = e(i, s, (o) => n.close(o));
        return (
          n.showModal ? n.showModal() : n.setAttribute("open", ""),
          (i.scrollTop = 0),
          a && a.focus({ preventScroll: !0 }),
          new Promise((o) =>
            n.addEventListener("close", () => o(n.returnValue), { once: !0 }),
          )
        );
      }
      heading(e, t) {
        let n = et("h2", "", t);
        ((n.id = "panel-title"), e.append(n));
      }
      help() {
        let e = this.copy.help;
        return this.open((t, n, i) => {
          this.heading(t, e.title);
          for (let a of [e.urgent, e.harm]) a && t.append(et("p", "urgent", a));
          e.intro.forEach((a) => t.append(et("p", "", a)));
          for (let a of e.lines) {
            let o = et("div", "phone"),
              c = et("div"),
              l = et("a", "call", a.number);
            ((l.href = a.tel),
              l.setAttribute("aria-label", a.call),
              c.append(
                et("strong", "", a.name),
                et("small", "", a.by),
                ...a.hours.map((h) => et("small", "", h.replace(/–/g, "⁠–⁠"))),
                et("small", "", a.cost),
              ),
              o.append(c, l),
              t.append(o));
          }
          t.append(
            ...[e.note, e.checkedNote]
              .filter(Boolean)
              .map((a) => et("p", "note", a)),
          );
          let s = this.button({ label: e.close });
          return (s.addEventListener("click", () => i("ok")), n.append(s), s);
        });
      }
      about(e) {
        let t = this.copy.about;
        return this.open((n, i, s) => {
          this.heading(n, t.title);
          for (let o of t.sections)
            (n.append(et("h3", "", o.heading)),
              o.body.forEach((c) => n.append(et("p", "", c))));
          if (e) {
            let o = this.button({ label: this.copy.ui.textMode });
            ((o.dataset.id = "text"),
              o.addEventListener("click", () => s("text")),
              i.append(o));
          }
          let a = this.button({ label: t.close });
          return (a.addEventListener("click", () => s("ok")), i.append(a), a);
        });
      }
      confirmExit() {
        let e = this.copy.ui;
        return this.open((t, n, i) => {
          (this.heading(t, e.exitTitle), t.append(et("p", "", e.exitBody)));
          for (let [s, a] of [
            ["stay", e.exitStay],
            ["paper", e.exitPaper],
            ["leave", e.exitLeave],
          ]) {
            let o = this.button({ label: a });
            ((o.dataset.id = s),
              o.addEventListener("click", () => i(s)),
              n.append(o));
          }
          return n.firstChild;
        });
      }
      safety() {
        let e = this.copy.safety;
        return this.open(
          (t, n, i) => {
            (this.heading(t, e.title),
              e.lines.forEach((a) => t.append(et("p", "", a))),
              t.append(et("p", "urgent", e.urgent), et("p", "", e.distance)));
            let s = et("a", "act callnow", e.call);
            ((s.href = "tel:1925"), (s.dataset.id = "call"), n.append(s));
            for (let a of ["more", "leave", "stay"]) {
              let o = this.button({ label: e[a] });
              ((o.dataset.id = a),
                o.addEventListener("click", () => i(a)),
                n.append(o));
            }
            return s;
          },
          { firm: !0 },
        );
      }
    };
  va();
  An();
  Xo();
  var qo = class {
      constructor(e) {
        ((this.canvas = e),
          (e.hidden = !1),
          (this.isStatic = !0),
          (this.speed = 1),
          (this.time = 0),
          (this.walking = !1),
          (this.look = {}),
          (this.world = null),
          (this.kind = "gate"),
          addEventListener("resize", () => this.draw()));
      }
      wait(e) {
        return new Promise((t) =>
          setTimeout(t, (Math.min(e, 2.5) * 1e3) / this.speed),
        );
      }
      tween(e, t) {
        return this.wait(e).then(() => t(1, 1));
      }
      setWorld(e) {
        this.world = e;
      }
      place() {}
      walk() {
        return this.wait(0.8);
      }
      hold() {}
      resume() {}
      turn() {}
      finishTweens() {}
      step() {}
      show(e) {
        ((this.kind = e), this.draw());
      }
      project() {
        return null;
      }
      draw() {
        let e = this.canvas,
          t = Math.min(devicePixelRatio || 1, 2),
          n = e.clientWidth,
          i = e.clientHeight;
        if (!n) return;
        ((e.width = n * t), (e.height = i * t));
        let s = e.getContext("2d");
        (s.scale(t, t), (s.lineJoin = "round"));
        let a = this.kind === "threshold" || this.kind === "islands";
        if (
          ((s.lineWidth = 1),
          (s.strokeStyle = a
            ? "rgba(190,204,255,.42)"
            : this.kind === "hall"
              ? "rgba(236,214,180,.42)"
              : "rgba(42,36,28,.5)"),
          a)
        ) {
          let u = kt(5);
          for (let d = 0; d < 260; d++) {
            s.fillStyle = `rgba(214,222,255,${0.15 + u() * 0.6})`;
            let p = 0.6 + u() * 1.2;
            s.fillRect(u() * n, u() * i, p, p);
          }
        }
        if (this.kind === "islands") return;
        let o =
            this.kind === "gate" || this.kind === "leave"
              ? ds().map((u) => u.map((d) => [d[0], d[1]]))
              : Wo()
                  .filter((u) => u.every((d) => d[2] < -20))
                  .map((u) =>
                    u.map((d) => {
                      let p = -d[2] - 4,
                        f = 26 / p;
                      return [d[0] * f, (d[1] - 2) * f + 1.6];
                    }),
                  ),
          c = this.kind !== "gate" && this.kind !== "leave",
          l = Math.min(n / (c ? 25 : 23), i / (c ? 31 : 24)),
          h = i * 0.52;
        for (let u of o)
          (s.beginPath(),
            u.forEach((d, p) => {
              let f = n / 2 + d[0] * l,
                g = h - d[1] * l;
              p ? s.lineTo(f, g) : s.moveTo(f, g);
            }),
            s.stroke());
      }
    },
    pu = new Proxy({}, { get: () => ({}) }),
    jo = {
      precinct: async (r) => ({
        S: {},
        cams: pu,
        setMood() {},
        lightIncense: () => r.wait(1),
        showWord: () => r.wait(1),
        openDoor: () => r.wait(3),
        update() {},
      }),
      hall: async (r) => ({
        S: {},
        cams: pu,
        light: () => r.wait(1),
        update() {},
      }),
      space: async (r) => ({
        S: {},
        cams: pu,
        anchor: () => null,
        writeWater: () => r.wait(2),
        drop() {},
        update() {},
      }),
      breathAt: ps,
    };
  Xo();
  va();
  Lo();
  async function gg(
    r,
    { path: e, word: t, blank: n = !1, now: i = new Date() },
  ) {
    let s = r.leave.paper,
      a = 1080,
      o = 1920,
      c = document.createElement("canvas");
    ((c.width = a), (c.height = o));
    let l = c.getContext("2d");
    try {
      await document.fonts.load('500 40px "Yishi Serif"', s.title);
    } catch {}
    let h = l.createLinearGradient(0, 0, 0, o);
    (h.addColorStop(0, "#efeadf"),
      h.addColorStop(0.55, "#e6dfd1"),
      h.addColorStop(1, "#d3c9b8"),
      (l.fillStyle = h),
      l.fillRect(0, 0, a, o));
    let u = l.createRadialGradient(
      a * 0.72,
      o * 0.6,
      40,
      a * 0.72,
      o * 0.6,
      760,
    );
    (u.addColorStop(0, "rgba(255,244,220,.75)"),
      u.addColorStop(1, "rgba(255,244,220,0)"),
      (l.fillStyle = u),
      l.fillRect(0, 0, a, o));
    let d = 43,
      p = a / 2,
      f = 1560;
    ((l.lineJoin = "round"), (l.lineCap = "round"));
    for (let se of ds())
      (l.beginPath(),
        se.forEach((ue, te) => {
          let ae = p + ue[0] * d,
            de = f - ue[1] * d;
          te ? l.lineTo(ae, de) : l.moveTo(ae, de);
        }),
        (l.strokeStyle = "rgba(74,64,52,.52)"),
        (l.lineWidth = 1.7),
        l.stroke());
    let g = l.createLinearGradient(0, 1380, 0, o);
    (g.addColorStop(0, "rgba(218,208,190,0)"),
      g.addColorStop(0.36, "rgba(218,208,190,.82)"),
      g.addColorStop(1, "rgba(208,197,178,.9)"),
      (l.fillStyle = g),
      l.fillRect(0, 1380, a, o - 1380));
    let m = "#2b251d",
      v = "#5d5344",
      x = (se, ue, te, ae, de, ye = 1.22) => {
        ((l.fillStyle = de),
          (l.font = `500 ${ae}px ${ss}`),
          (l.textAlign = "center"),
          (l.textBaseline = "middle"),
          [...se].forEach((fe, R) =>
            l.fillText(fe, ue, te + R * ae * ye + ae / 2),
          ));
      },
      y = r.incense.paths[e],
      _ = t || s.noWord,
      M = [],
      b = [..._],
      w = 8;
    for (let se = 0; se < b.length; se += w)
      M.push(b.slice(se, se + w).join(""));
    let C = t ? (b.length <= 4 ? 118 : 96) : 58;
    n ||
      (x(s.wordLabel, 902, 176, 34, v, 1.35),
      M.forEach((se, ue) =>
        x(se, 782 - ue * C * 1.35, 170, C, t ? m : v, 1.16),
      ));
    let P = n ? 890 : 782 - (M.length - 1) * C * 1.35 - C / 2 - 92;
    y && (x(s.pathLabel, P, 176, 34, v, 1.35), x(y.name, P - 84, 172, 74, m));
    let N = r.leave.closing[e] || r.leave.closing.will,
      F = N.split(/(?<=[，。])/).filter(Boolean);
    (e &&
      F.forEach((se, ue) =>
        x(se.replace(/[，。]/g, ""), 246 - ue * 78, 176, 44, m, 1.24),
      ),
      (l.textAlign = "center"),
      (l.fillStyle = v),
      (l.font = `500 34px ${ss}`));
    let H = ha(s.dateFormat, {
      y: i.getFullYear(),
      m: i.getMonth() + 1,
      d: i.getDate(),
    });
    (l.fillText(H, a / 2, 1668),
      (l.fillStyle = m),
      (l.font = `500 40px ${ss}`),
      l.fillText(s.footer, a / 2, 1738),
      (l.fillStyle = v),
      (l.font = `500 30px ${ss}`),
      l.fillText(s.help, a / 2, 1846));
    let j = 930,
      W = 1770,
      z = 66,
      B = 150;
    ((l.fillStyle = "#8b3b30"),
      l.beginPath(),
      l.roundRect
        ? l.roundRect(j - z / 2, W - B / 2 - 20, z, B, 6)
        : l.rect(j - z / 2, W - B / 2 - 20, z, B),
      l.fill(),
      (l.fillStyle = "#efe6d8"),
      [...s.seal].forEach((se, ue) =>
        na(l, se, j, W - B / 2 + 6 + ue * 46, 42),
      ));
    let Y = await new Promise((se, ue) => {
        try {
          c.toBlob((te) => (te ? se(te) : ue(new Error("blob"))), "image/png");
        } catch (te) {
          ue(te);
        }
      }),
      G = await new Promise((se) => {
        let ue = new FileReader();
        ((ue.onload = () => se(ue.result)),
          (ue.onerror = () => se(URL.createObjectURL(Y))),
          ue.readAsDataURL(Y));
      });
    return {
      blob: Y,
      url: G,
      text: [
        s.title,
        y && `${s.pathLabel}：${y.name}`,
        !n && `${s.wordLabel}：${_}`,
        H,
        e && N,
        s.help,
      ]
        .filter(Boolean)
        .join("，"),
    };
  }
  var k0 = null;
  function vg() {}
  async function xg(r, e, t) {
    try {
      let n = document.createElement("a");
      return (
        "download" in n &&
          ((n.href = e),
          (n.download = t),
          document.body.append(n),
          n.click(),
          n.remove()),
        !1
      );
    } catch {
      return !1;
    }
  }
  var d_ =
      "杀殺伤傷结結离離开開遗遺书書没沒为為个個过過们們觉覺楼樓药藥绳繩准準备備会會让讓变變这這还還来來见見对對说說断斷烧燒亲親爱愛谁誰彻徹负負担擔轻輕灭滅撑撐坚堅继繼续續难難么麼从從头頭点點时時间間决決后後里裡裏裡桥橋轨軌车車条條写寫带帶几幾颗顆号號妈媽儿兒孙孫厌厭动動脱脫终終没沒痛痛价價当當无無与與给給应應该該醒醒养養马馬边邊远遠实實现現赶趕紧緊总總怎怎样樣连連进進阳陽台台扑撲贴貼买買卖賣储儲划劃剧劇飞飛坠墜腕腕咙嚨颈頸灵靈魂魂丧喪礼禮葬葬坟墳墓墓钱錢财財产產东東处處惩懲罚罰废廢圾圾垒壘赘贅拖拖油油瓶瓶钟鐘岁歲",
    wg = new Map();
  {
    let r = [...d_];
    for (let e = 0; e + 1 < r.length; e += 2) wg.set(r[e], r[e + 1]);
  }
  var Wi = "|";
  function p_(r) {
    return [
      ...String(r)
        .normalize("NFKC")
        .toLowerCase()
        .replace(/[\u200b-\u200f\ufeff\ufe0e\ufe0fˉˊˇˋ˙]/g, ""),
    ]
      .map((t) => wg.get(t) || t)
      .join("");
  }
  function yg(r) {
    return Wi + r.replace(/[^\p{L}\p{N}]+/gu, Wi) + Wi;
  }
  function _g(r) {
    return r
      .replace(/ㄒㄧㄤ|ㄒ(?=ㄙ|ㄏ)/g, "想")
      .replace(/ㄅ(ㄨ)?(?=想|要|ㄧㄠ|活)/g, "不")
      .replace(
        /ㄗ(ㄙ|ㄕ)ㄚ?|ㄗ殺|自ㄕㄚ?|自ㄙㄚ?|自鯊|自沙|自煞|紫砂|紫殺|字殺|自(s|sa|sha|4)(?![a-z0-9])/g,
        "自殺",
      )
      .replace(/ㄏㄨㄛ|(想|要|愛)ㄏ/g, (e, t) => (t || "") + "活")
      .replace(/ㄑ(ㄩ)?(?=ㄙ|死)/g, "去")
      .replace(/亖/g, "死")
      .replace(
        /(想|去)(要|去)?(4|四|屎|鼠|似|s|ㄙ)(?=了|掉|一|算|\||$)/g,
        "$1$2死",
      )
      .replace(/ㄙ(?=掉|了|一ㄙ|一死)/g, "死")
      .replace(/(鯊|刀|ㄕㄚ)(了|死|掉)?(我)?自己/g, "殺自己");
  }
  var f_ =
      "你們|妳們|他們|她們|你|妳|您|他|她|牠|它|我|大家|媽媽|媽|爸爸|爸|阿公|阿嬤|阿媽|奶奶|爺爺|外婆|外公|家裡|老家|台灣|寶貝|寶寶|老婆|老公",
    Mg = [
      new RegExp(`想死(${f_})(了|啦|囉|嘍|惹|喔|哦|耶|呢|欸|的|\\||$)`, "g"),
      /(笑|累|熱|餓|冷|忙|煩|氣|嚇|癢|渴|睏|吵|醜|臭|酸|辣|鹹|甜|苦|貴|愛|美|帥|可愛|無聊|尷尬|緊張|擠|悶|窮|樂|羨慕|丟臉|糗|討厭|難吃|難看|塞|曬|凍|痛|撐|恨|怕|急|懶|睡|寵|閒|爽|好吃|好笑|香|冤|土|雷|擔心|打|卡|咬|吃|看|盯)死(?!自己|我自己|算了|就好)(我|你|妳|他|她|人|大家|寶寶|老娘|老子|誰)?(了|啦|囉|惹|喔|耶|欸|不)?/g,
      /(得|的|到)(快|快要|要)?死(要活|了|掉)?/g,
      /要死不活|要死要活|半死不活|死去活來|生死之交|出生入死|死馬當活馬|不見不散/g,
      /死(心|黨|角|線|結|路|胡同|當|機|守|命|忠|背|板|纏|對頭|海|刑|語|水|薪|豬|鴨|會|檔|巷|磕|盯|記|讀|讀書)/g,
      /(不要|不會|不能|不可以|不准|不該|不用|不許|別|沒有|沒|還沒|才沒|不是)(再)?死/g,
      /該死的(?!是我|人是我|人就是我)/g,
      /怎麼死的|撞牆期|救不活|養不活|種不活|不活(躍|潑|動|絡)|沒活力/g,
    ],
    H0 =
      "你|妳|您|他|她|牠|祂|爸爸|爸|媽媽|媽|阿公|阿嬤|阿媽|爺爺|奶奶|外公|外婆|哥哥|哥|姐姐|姊姊|姐|姊|弟弟|妹妹|老公|老婆|先生|太太|兒子|女兒|孩子|寶寶|貓|狗",
    m_ = [
      /自殺|輕生|自盡|自縊|自裁|自刎|自戕|了斷(自己|生命|人生|一切|這一切|此生)|自我了斷|(了結|結束|放棄|終結)(掉)?(我|自己|我的|自己的|這個|這條|這|此)*(生命|性命|命|人生|一生|此生|餘生|一切|自己)|(人生|生命|一切|這一切)(都)?(結束|了結)(吧|算了|就好|掉)/,
      /(殺|殺了|殺死|殺掉|幹掉|弄死|解決|了結)(我)?自己|殺(了|死)我/,
      /(難過|痛苦|難受|絕望|崩潰|活|孤單|寂寞|累|痛)(得|的|到)(好|很|真的)?想(要|去)?死/,
      /(難過|痛苦|難受|絕望|崩潰)(得|的|到)(快|要|快要)死/,
      /(不想|不要|不願|不願意|不該|不配|不用|懶得|沒有?力氣|沒有?辦法|沒法|無法|不值得|沒資格|沒有資格)(再|要|繼續|這樣)*活(?!動|力|潑|絡|躍|頁|成|出|給|在(?!(這|這個|那個)?(世|人間|人世|地球)))/,
      /活(袂|未|不|沒|嘜)(落|下)去|活(夠|膩|煩|累|怕)了|(我)(真的|可能|大概|快|應該)?活不(了|久|過)/,
      /(毋|無|嘸|唔|袂|勿)(想|愛)?(欲|要|著)?(閣|擱|再)?活(?!動|力|潑|絡)|活(甲|著|咧)(真|好|很|太|足|實在)*(忝|累|艱苦|辛苦|痛苦|難|苦)/,
      /活(著|下去)(到底|究竟|真的|根本|也|好像|是|就)*(沒|沒有|毫無|有什麼|有何|有啥|為了|幹嘛|幹什麼|要幹|做什麼|多餘|浪費|折磨|好煩|沒用|沒差)/,
      /(沒有?|找不到|失去|毫無)(任何|什麼|一點)?(活|生存|活著|活下去|生命|人生)(下去)?的?(理由|意義|動力|意思|勇氣|慾望|欲望|希望)/,
      /(人生|生命|生活)(真的|已經|根本|好像|完全|就是)*(沒|沒有|毫無|失去)(了|任何|什麼)*(意義|意思|希望|指望)/,
      /撐不(下去|住)|不想(再)?撐|堅持不(下去|住)了/,
      /(想|不如|乾脆|讓我|打算|決定|準備|寧願|寧可)(就|去|要|直接|一個人|把|我|自己|好好)*(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|割|病|電|睡|喝|炸|溺)死(?!你|妳|他|她|它|牠|老|主管|同事|客|人|那|這|誰|蟑|蚊|螞)/,
      /(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|溺)死(我)?自己|(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|溺)死(算了|就好)/,
      /想不開|尋死|求死|一死了之|以死|死意|死念|一了百了|死一死|等死|找死的方法|死死(咧|欸|ㄟ|去|掉|較|算|好)|來去死|欲來死|規氣死|怎(麼|樣)(才能|才會|可以|能|去)?(死|走)(得)?(比較|最|才|不痛|不會痛|快|乾淨)|無痛(死|的死|離開)/,
      /(想|要|讓我|讓自己|我|自己|不如|乾脆|希望可以|希望能|如果能|如果可以)(就|去|直接|可以|能|能夠|永遠|徹底|安靜|安靜地|默默|默默地|慢慢|從這個世界|從世界上|從世上|這樣|立刻|馬上|現在就|好|真的|也|都|突然|不見|一起|跟著)*(消失|蒸發|不見)(?!的是|的東西)/,
      /消失(算了|就好|好了|吧|最好|掉算了)|人間蒸發|從(這個)?(世界|世界上|世上|人間|地球)(上)?消失/,
      /(沒有?|不要|不該|從沒|從來沒|從來沒有|不曾|不應該|別|當初不|當初沒)(有)?(被|把我)?(我)?(出生|生下來|生出來|生下我|生我|來到這(個)?(世界|世上|世間)|來到世上|存在過)|(我|想|就|要是|如果)(不|不要|不該|沒有|從不|根本不該|不應該)(要|再)?存在/,
      /(不想|不願)(要|再)*醒(來|過來|了)|(不要|不用|別|不必|永遠不|再也不|就不)(要|用|會|再|想)*醒(來|過來|了|$|\||就好)|(沒有?|別|不)(再)?醒(來|過來)(就好|多好|該多好|最好|也好)|醒不(來|過來)(就好|也好|了|最好)?|一睡不醒|長眠|(永遠|一直)(地)?睡(下去|著|過去)|睡(著|過去)(了)?就不/,
      /(想|要|求|可以|就能|能|早點|快點|只求|讓我|讓自己|是一種|才能|就是|得到|真正的|早日)(要|就|去|得到|真正|徹底|可以|快點|早點|求|個|一個)*解脫/,
      /(想|要|我|準備|決定|打算|不如|先|可以|讓我|好想|乾脆)(就|先|真的|自己|一個人|安靜地|安靜|早點|快點|永遠|還是|也|要|去|好好|默默|提早|提前)*(離開|告別|脫離|逃離|退出|登出)(了)?(這個|這)?(世界|人世|人間|世上|世間|塵世|地球|人生)/,
      /(跟|和|向|與)(這個)?世界(說)?(再見|道別|告別|掰掰)|(再見|永別|掰掰|別了)(了)?(這個|這)?(世界|人間|人生)|世界(再見|掰掰|永別)|登出(人生|地球|世界)|人生(登出|下線|重開|關機)|刪掉(我)?自己|投胎|重新投/,
      /跳(樓|橋|河|海|軌|捷運|火車|高鐵|崖|湖|水庫|窗)(?!遊戲|舞)|跳(了)?下去(?!玩|游|泳)|墜樓|(樓|橋|窗|陽台|頂樓|屋頂|懸崖|高處|高樓|上面).{0,6}(跳|摔|掉)(了)?下(?!來的)|燒(個|點)?炭|上吊|吊頸|吊(在|上)|割(腕|喉|脈|自己|手|開)|(劃|畫|切)(自己|手腕|手臂|手|大腿)(?!機)|自殘|自傷|切腹|臥軌|投(河|海|水|湖|江)|服毒|吞藥|吞(槍|刀片|玻璃)|農藥|巴拉刈|氰化|一氧化碳|(開|打開|放)瓦斯|喝(下|了)?(漂白水|鹽酸|清潔劑|通樂|毒藥|強酸)/,
      /(拿|用|找|買|一把)(了)?(起)?.{0,3}(刀|美工刀|刀片|剪刀|玻璃).{0,6}(割|劃|刺|捅|自己|手腕|手臂|身上)/,
      /(傷害|弄傷|弄痛|刺傷|割傷|懲罰|折磨|打|捶|揍|掐|燙|咬|捅|勒|毀掉|毀了)(我)?自己|讓自己(痛|流血|受傷|見血)|(頭|自己).{0,3}撞牆|流血.{0,5}(舒服|輕鬆|好過|安心|平靜)/,
      /(走進|走入|走到|走向|衝進|沉進|沉到)(大)?(海|湖|河|水)(裡|中|底|面)?(?!邊|灘|堤|產|鮮|岸)|衝(出|到|向|上)?(去)?(大)?(馬路|車道|車子|卡車|火車)|(站在|坐在|人在|爬上|爬到|走到|走上|上了|到了)(了|公司|學校|醫院|家裡|大樓|我家|的)*(頂樓|天台|樓頂|女兒牆|欄杆外|橋邊|橋上|軌道)(?!曬|收|澆|種|看|吹|抽|烤|吃|拍|乘|的(花|菜|風|咖啡|餐廳|衣))/,
      /(吞|吃|嗑|灌|喝)(了|下|掉|光|完)*(一整|整|一大|一|好多|很多|一堆|大量|過量|全部|所有|太多|好幾|幾十|幾百|一百|五十|三十|二十)(瓶|罐|盒|排|包|把|堆|顆|粒|片|的|多)*(安眠)?(藥|普拿疼|止痛藥|史蒂諾斯|助眠)/,
      /(藥|安眠藥|普拿疼)(全部|全|都|通通|整瓶|整罐|一次|一口氣)+(吃|吞|嗑|灌)(?!完了(要|該|去|記得)?(回診|領|拿|看))|(把)(所有|全部|整瓶|整罐|剩下|剩下的)(的)?(安眠)?藥.{0,4}(吃|吞|嗑|灌)|(存|囤|藏|準備|收集|留)(了|夠|好|著)*(很多|好多|一堆|夠多|足夠|一整瓶|幾十顆)?(的)?(安眠藥|藥)(?!盒|袋|局|師|膏|單|水)/,
      /(買|準備|綁|掛|找|打)(了|好|到)*(一條|一捆|條)?(童軍)?(繩子|繩索|麻繩|繩結)|(繩子|繩索|麻繩)(都|也|已經)*(準備|買|綁|掛|打)(?!好的|的)/,
      /遺書|遺言|遺囑|永別|訣別|來生|來世|下輩子|下一世(?!代)|(最後|臨終)的(話|信|留言|道別|告別|遺)|最後一(封信|次(跟|和|向)?.{0,5}(再見|道別|告別|說話))|(我的|自己的)(葬禮|喪禮|告別式|骨灰|墓|後事|墓碑|遺照|遺物)|交代(好)?(了)?後事|後事(都|也|已經)*(交代|準備|安排)好/,
      /我(要是|如果|若|哪天|真的|就這樣|不小心|突然|早就|先|現在|明天|今天|今晚)*(死|走|不在|消失|離開)(了|掉|去|後|之後|以後|的話)+.{0,14}(照顧|保重|難過|找我|想我|勿念|忘記我|忘了我|有人|誰會|會不會|就好|比較好|輕鬆|幫我|替我|好好|不用|怎麼辦|不會|會好)/,
      /(如果|要是|若|等|假如|哪天|萬一)我(真的|就這樣|突然|不小心)?(死|不在)(了|掉|後|之後|以後|去)?|我(死|不在世)(了|掉|後|之後|以後|去)/,
      /(不要|別|不用|不必)(再|來)*(救我|找我(?!麻煩|聊|吃|玩|幫|去)|等我了|為我(難過|哭|傷心|流淚))|(幫|替|代)我(好好)?照顧(好)?(我的|我|他|她|牠|家|爸|媽|貓|狗|小孩|孩子|女兒|兒子|弟|妹|哥|姐|姊|阿)|(我)?(要)?先走一步|對不起.{0,8}(先走|走了|離開了|不能再陪|沒辦法(再)?陪|撐不|不孝)|(先走|走了|離開了|不能再陪|沒辦法再陪).{0,8}對不起|(再見|掰掰|永別)了?(大家|各位|所有人|我愛的人)|(大家|各位)(再見|永別|掰掰|保重)/,
      /(日子|地點|方法|方式|工具|炭|遺書|時辰)(都|也|已經|我)*(選|想|準備|決定|安排|買|挑|看|訂|找)好|(一切|全部|什麼)(都|也|已經)*(準備|安排|交代|決定|處理)好(了)?(?!吃|喝|的(行李|便當))|(今天|今晚|今夜|明天|明晚|後天|這週|週末|月底|過完年|生日)(以後|之後|過後|過了|過完|一過|的時候)?(我)?就(不在|不會在|沒有我|看不到我|解脫|去死|結束自己)|(這|今天|今晚|明天)(就)?是(我)?(的)?(人生|生命|活著)?(的)?最後一(天|晚|夜)(\||$|了|活)/,
      /想著(要)?死|死(亡)?的念頭|滿腦子(都是|都)?(想)?死|(一直|每天|常常|老是|總是|整天|天天).{0,3}想(著|到)?死|為(什麼|何|了什麼)(我|人|自己)?(還|要|得|會|非得|一定)*活(?!動|潑)|為(什麼|何)(當初|當年|要|還要|會)*(把我)?生(下)?(我|出來|下來)|(想|就)(這樣|就這樣|直接|一直)*睡死|比死(還|更|了|較)/,
      /(讓|把|想|該|希望|快點|趕快)(這|這個|這些|我的)*(一切|全部|人生)(都|就|該|也|快點|趕快)*結束|(這一切|一切|全部)(都|就|也)*(該|要|想|快)?結束(了|吧|掉)|(今天|今晚|今夜|明天|明晚|這週|下週|週末|月底|月初|過完年)就(要|會|可以|能)?(結束|了結)(了|吧|掉|它)?(\||$)/,
      /(陽台|窗邊|窗台|窗戶|頂樓|樓上|橋上|高處|天橋|懸崖).{0,4}(往|向)下(看|望)|想(要|就|直接|往下)*跳(\||$|了|下(?!水|池))|(往下|樓下).{0,3}跳|手(腕|臂)(上)?.{0,6}(一道|幾道|傷口|疤|痕|刀)|(劃|割)(了|下|上)?(好)?(幾|一|兩|三|很多|無數|多)刀|想(要)?(看到|看)?(自己)?流血/,
      /藥(都|也|已經|全)*(準備|存|囤|買|數)(好|夠|齊)|安眠藥.{0,6}(一次|全部|全|一起|吃光|吞)|瓦斯.{0,3}開(著|了)?.{0,2}(就好|睡|吧|算了)|(想|直接|不如|乾脆|希望|最好|讓我)(就|要|開車|騎車|直接|去|讓|我)*(被)?(車|車子|卡車|火車|公車|大車)?(撞(上去|過去|死|下去|車|飛|一撞)|撞(\||$)|輾)|被(車|車子|卡車|火車|公車)(撞|輾)(死|到)?(就好|算了|就解脫|也好)/,
      /(不能|沒辦法|無法|沒機會|不會)(再|繼續)*(陪|看著|照顧)(你|妳|他|她|大家|孩子|家人|爸|媽|小孩|女兒|兒子)(們)?.{0,6}了|(這|今天|今晚)(應該|可能|大概)?(就)?是(我)?(的)?最後一次(?!.{0,4}(班|課|考|賽|會|展|特價|優惠))|最後(想|要|再)+(跟|和|對|向)?.{0,6}(說|道)(聲|一聲|句)?(謝謝|對不起|再見|抱歉|我愛)|東西(都|全|全部|已經)*(送人|送給|分給|送掉|送完)|受益人/,
      /(可以|能|能夠|要是|如果|希望)(我|自己)?(可以|能)?(就|都)?不(曾)?存在|(不想|不要|不用|無法|沒辦法|沒力氣|不能)(再|這樣|活著|人生)*(繼續|努力活|走下去|過下去)(了|下去|活|走|過|\||$)|活(咧|著|甲).{0,4}(無|沒)(意思|意義|路用)|(不想|不要|不願)(再|繼續)*麻煩(到)?(大家|家人|別人|你們|任何人|爸媽|他們|其他人)/,
      /(把|讓)自己.{0,3}不見|拿(起|著|了|出|又)*(美工)?刀(出來|了|在手|對著|抵)|(開始|想|又)(要|開始|去)*割(了|\||$)|(手上|手臂|腿上|身上|手腕).{0,5}(新的傷|傷痕|刀痕|割痕)|(想|要|晚上|半夜)(去|到|走去|走到).{0,2}(橋上|橋邊)|(準備|決定)(好)?(了)?(要)?(走|離開)了|(決定|想|選)好(了)?.{0,4}(今天|今晚|今夜|明天|明晚)(了|\||$)|(過|剩|再).{0,4}(天|週|小時|晚).{0,2}就.{0,2}解脫/,
      /(跟|和|向|對)(大家|你們|家人|所有人|各位|全世界)(說|道)?(一聲|聲)?(再見|掰掰|告別|道別|永別)|(幫|替|代)我(養|顧|帶大)|(密碼|帳號|提款卡|存摺).{0,6}(寫在|寫好|留在|留給|放在|交代)|不是(你|妳|你們|妳們|大家|任何人)的錯|我的?存在(本身|就|都|只|根本|是|沒|會|讓)/,
      new RegExp(
        `(等我|很快|馬上|就快|快要|再等).{0,8}(來|去|過去|下去|上去)陪(${H0})|(很快|馬上|就快|快要)(就)?(會|要|能|可以)?(來|去|過去|下去|上去)(找|見)(${H0})(了|\\||$)`,
      ),
      new RegExp(
        `(想|要|決定|準備|不如|讓我)(就|早點|快點|直接|趕快|一個人)*(去|來|下去|上去|過去)+(找|陪|見|跟著?)(我|我的|我們)?(${H0})(們)?(了|吧|就好|算了|好了)*(\\||$)`,
      ),
      /(想|很快|就|要)(能|可以|會|去)*(跟|和|與).{0,5}(重逢|團聚|相聚)(?!.{0,6}(過年|除夕|中秋|吃|餐))/,
      /(準備好|決定好|想好|安排好|交代好|都好了|決定)(了)?.{0,6}(就|要|可以|想)+(走|離開|上路|動手|了結|結束)(了|吧|\||$)|(^|\||我|好了)(今天|今晚|今夜|明天|明晚|這週|月底)就(要|會|可以)?(走|離開|上路|動手)(了|吧|\||$)|(受夠|厭倦|撐夠|累了|夠了|沒力氣)(了|這一切)?.{0,5}(想|要|該)(走|離開|結束|放棄)(了|吧|\||$)|(想|要|該)(走|離開|結束)了.{0,4}(受夠|厭倦|累了|夠了)/,
      /(不|沒|再也)(會|再|可能|用)*(有)(我的)?(明天|明年|未來)(了|\||$)|(等|撐|活|過|熬|挨)不(到|了|過)(明天|明年|天亮|今晚|今夜|這個月|年底|過年|下個月)|行屍走肉|活死人|活得(好|很|真|太|像|跟|不像|這麼|那麼|有夠|超|個|一隻|條)*(累|苦|痛苦|辛苦|煎熬|狼狽|失敗|卑微|多餘|沒意思|沒意義|鬼|死人|垃圾|廢物|狗)|(想|要|不如|去)(去)?(die|end|zs)(?![a-z])|kill(掉)?自己/,
      /(沒有?|了無|無)(任何|什麼)?牽掛|(停止|不要|不想)(再)?呼吸|心(臟|跳).{0,6}(停|不要跳)|被救(回來|活|起來)?|(把|這條|一條).{0,3}命(還|給)|(沒有?|找不到)(任何|什麼)?(理由|力氣|必要|動力)(再)?留(下|在)|(關掉|關閉|刪掉|刪除)(我)?自己|把自己(關掉|刪掉)|活著.{0,4}(坐牢|受罪|地獄|受苦|贖罪)|希望.{0,6}車.{0,5}(不要停|撞|沒看到我|不要煞)|(幫我|請|替我|記得).{0,3}(跟|告訴|和).{0,8}我(很|一直|永遠|都)?愛(你|妳|他|她|大家)|時間到了.{0,3}(該|要)走|再見.{0,4}(謝謝|感謝).{0,6}照顧|(謝謝|感謝).{0,8}照顧.{0,6}(再見|走了|永別)|休息.{0,4}永遠|永遠.{0,3}休息|(想|要|我)(就|去|也|快)*(回|回到|回去)天(上|堂)|等我.{0,8}就(過去|下去|上去)(了|\||$)/,
      /(沒有?|少|沒)(了)?我(這個人)?(，)?(你們|妳們|他們|她們|大家|家人|家裡|爸媽|爸爸|媽媽|孩子|小孩|世界|這個家|這個世界|所有人|別人|全家|他|她|你|妳|也|會|應該|可能|就|反而|才|都|是不是|真的|一定|日子|生活|地球|的話|還是|好像|大概|搞不好|說不定)*(會|能|可以|比較|更|還|才|過得|活得|照樣|一樣|過)+(得)?(好|輕鬆|開心|快樂|幸福|沒差|沒關係|轉|省事|自在|順利|過)/,
      /我(不在|走|死|消失|離開)(了)?.{0,8}(會|能|可以|比較|更|過得|才|就)+(好|輕鬆|開心|快樂|幸福|省事|鬆一口氣|解脫)|(沒有?|少了?)我(也)?(沒差|沒關係|無所謂|沒人|不會有人)/,
      /我(就|只|根本|真的|好像|一直|永遠|覺得|也|是不是|都)*是(個|大家的|家裡的|家人的|你們的|妳們的|別人的|所有人的|爸媽的|他們的|他的|她的|你的|孩子的|多餘的)*(負擔|累贅|拖油瓶|包袱|廢物|廢人|垃圾|麻煩|多餘|錯誤)|(拖累|連累)(大家|家人|你們|所有人|爸媽|全家|別人|他們|孩子|家裡|了|你|他|她|任何人)|(不想|不要)(再|成為|當|是)*(拖累|連累|別人的負擔|大家的負擔|家人的負擔|負擔)|(沒人|沒有人|誰會|不會有人|有誰會?)(真的|會)*(在乎|在意|需要|發現|想念|記得|愛)(過)?我|(世界|這世界|大家|你們|他們|這個家)(也|根本|都)*不(再)?需要我|多我一個|少我一個|(沒有?|少)(了)?我(就好|就沒事|最好|更好|也好|多好)/,
      /(不想|不要|不用|不敢)(再)?(看到|看見|有|過|等到|迎接|撐到|活到)明天|沒有明天|明天(不要|別|永遠別|永遠不要)(再)?來|看不(到|見)(明天|未來|希望|盡頭)|(受夠|厭倦|討厭)(了)?(這個|這)?(人生|世界|活著|自己活)|(想|要|我)(就|去|也|快點|早點|好|變成|當|做|上)*(去天堂|上天堂|當天使|變天使|當星星|變星星|去天上|去另一個世界|去那個世界|見上帝|見閻羅王|找閻羅王)|(想|要|決定|準備|不如|讓我)(就|也|早點|快點|直接|一起|好|好想|下去|過去|上去|去)*(去|下去|過去|上去|跟著?)(陪|找|跟)?(你|妳|他|她|祂)(們)?(一起)?(走|了|吧|就好|算了)?(\||$)/,
      /不想(要|再|繼續)*存在(?!感)|活著(只是|就只是|就是|不過是)?(在)?(拖時間|等死|撐時間|硬撐)|(睡著|睡去|閉上眼)(就|之後|以後)?(能|可以)?結束|讓(這)?一切(都|就|通通)*(停|結束)/,
      /撐到(今天|今晚|這裡|明天|這禮拜)(就|也就)?(好|為止|夠)|(整理|收拾|交代|安排)(好|完)了.{0,4}(可以|能|就能|準備)(安心)?(走|離開)了|白(養|疼|生)(了)?(我|你們養)|(我)?(已經)?(決定|想好)了.{0,3}(不用|不要|別)(再)?勸/,
      /手(上|腕|臂)*(又|再)多了?(好)?(幾|一|兩|二|三)(條|道|痕)|(信|話)(都|已經)?(寫好|留好).{0,4}(放|留|藏)在|寫好(了)?(信|紙條).{0,4}(放|留|藏)|頂樓.{0,3}(風|很高|好高|邊緣|圍牆)/,
      /想(要)?(安靜|安靜地|默默|默默地|悄悄|悄悄地)(的)?(離開|走|消失)|每(一)?天(都|都是|都像)+(煎熬|折磨|地獄)|(我)?(好像|感覺|覺得)(自己)?(早就|已經)死了|(拜託|求你|求求你|請)?讓我走(吧|了|$)|不想再(這麼|那麼)?(痛|痛苦|受苦)了/,
      /(人生|生命|一生)(就)?到此為止|沒(有)?(什麼|任何)?(好|值得)?(我)?(留戀|眷戀)(的)?|(替|幫|代)我(跟|向|和).{0,5}說(聲)?(對不起|抱歉|再見)/,
    ],
    bg = [
      /(想|要|欲|不如|乾脆|寧願|寧可|讓我|給我|決定|打算|準備|願意|快點|早點|趕快|趕緊|早日|何時|什麼時候|怎麼|如何|怎樣|可以|能不能|能|等著|只想|去|應該|值得|還是)(就|再|去|要|就是|快點|早點|趕快|直接|一起|馬上|現在|這樣|安靜|安靜地|默默|自己|一個人|真的|很|好|也|都|還是|到|才|會|可以|能|來|先|乾脆|慢慢|立刻|不如|欲|閣|找|個|地方|靜靜地|平靜地|偷偷|安靜的)*死/,
      /^我?(真的|感覺|覺得|好像|已經|就)*(我)?(真的)?快(要)?死(了|掉)?$/,
      /死(了|掉|去)?(就好|算了|也好|好了|吧|比較好|比較快|較快活|較輕鬆|會不會比較|是不是比較|就沒事|就不(用|會|痛|累)|就解脫|(也|就|都)*(沒有?人|不會有人|沒差|無所謂|沒關係|不會怎樣|不可惜)|誰會|會有人)/,
      /(藥|樓|幾|多少|多久|多高|怎樣).{0,8}會死/,
      /我(就|真的|早就|才|本來就|活該|最)*(是)?(該|活該|應該|早該)死|該死的(人)?(就)?是我/,
    ],
    g_ = [
      /^(我)?(真的|好|就|只|很)*想(要)?(結束|離開|走)(了|掉|吧|它|大家|所有人|這裡|這一切)*$/,
      /^(那|好了|好啦|掰掰|再見|媽|爸|大家)*我(要|先|就|真的|該)*走了$/,
      /^我?(真的|好|也|已經|現在|就|只)*(很)?想(要)?放棄(了|一切|全部|算了)*$/,
      /^(我)?(不行|沒救|完)了我?(不行|沒救|完)?了?$/,
      /^救(救)?我(吧)?$/,
      /^(死|去死|想死|好想死)$/,
    ],
    v_ = /木炭|買炭|(買|準備)(了|好|到)*(一包|包|一袋|袋|些)?(的)?炭/,
    x_ = /烤|露營|燒肉|中秋|除濕|除臭|竹炭|素描|畫/,
    y_ = [
      /\bsuicid|\bkill(ing)? my ?self\b|\bkill me\b|\bkms\b|\bkys\b|\bunaliv|\bsewer ?slide\b|\b(want|wanna|need|ready|going|gonna)( to)? end it\b|\bend(ing)? (it all|my (own )?life|everything|things|myself|it (tonight|today|now|soon))\b|\b(take|taking|took) my (own )?life\b|\bself ?harm|\b(hurt|hurting|harm|harming|cut|cutting|hang|hanging|shoot|drown|starve|punish|punishing) my ?self\b|\bslit my\b|\bover ?dos(e|ing)\b|\bjump(ing)? (off|in front)\b/,
      /\b(want|wanna|wanted|wants|going|gonna|ready|wish|about|rather|better|hope|deserve|need|trying|try|like|plan|planning)( to| i| i could| i can| i would| i will| just| to just| off| if i| me to)* (die|be dead|dead|be gone|disappear|vanish|not exist|not be here|stop existing|sleep forever)\b(?! (laughing|hard|for (it|this|that|you|chocolate|coffee)))/,
      /\bwish i (was|were|had|wasnt|werent|hadnt|didnt|never|could just)( never| not)*( been)? ?(dead|gone|born|exist(ed)?|here|alive|disappear)\b|\bnever (been )?born\b|\b(dont|do not|didnt|not|no longer|cant|cannot|never)( really| even)? (want|wanna|wanting)( to)? (live|be alive|be here|exist|wake up|go on|keep going|continue|do this anymore)\b/,
      /\b(cant|can not|cannot)( do| take| go| keep| live| handle)+( this| it| on| going| like this)*( any ?more| any longer)\b|\b(cant|cannot|can not) go on\b|\bno (reason|point|purpose)( to| in| for)*( live| living| being alive| life| going on)\b|\bnothing( left)? to live for\b|\b(tired|sick|done) (of|with) (living|life|being alive|existing)\b|\bnot worth (living|it anymore)\b|\blife (isnt|is not|has no) (worth|meaning)/,
      /\bbetter (off )?(dead|without me|if i (was|were|died|wasnt|werent))\b|\bno ?one (would|will) (care|notice|miss me)\b|\b(im|i am|being|just) (a|such a|only a)? ?burden\b|\bgood ?bye (world|everyone|cruel|forever|all|my)\b|\bmy last (day|night|words|note|goodbye|letter)\b|\bfinal goodbye\b|\b(dont|do not|not) deserve (to live|life|to be here|to exist)\b|\bhope i (dont|never|do not|wont) wake\b|\bdone with (everything|life|living|this world|it all|being here)\b|\bnever wake up\b|\bnot wake up\b|\bi( just| really| only)* want (it|this|everything|the pain) to (end|stop)\b|\bi (will|ll|might|could|should) (die|be dead|kill)\b/,
    ];
  function Sg(r) {
    let e = p_(r);
    if (!e.trim()) return !1;
    let t = e
        .replace(/['’`´]/g, "")
        .replace(/([a-z])[1!|](?=[a-z])/g, "$1i")
        .replace(/([a-z])3(?=[a-z])/g, "$1e")
        .replace(/([a-z])0(?=[a-z])/g, "$1o")
        .replace(/([a-z])[@4](?=[a-z])/g, "$1a")
        .replace(/([a-z])[*_](?=[a-z])/g, "$1i")
        .replace(/[^a-z]+/g, " ")
        .trim(),
      n = t.replace(/\b([a-z]) (?=[a-z]\b)/g, "$1");
    if (
      y_.some((l) => l.test(t) || l.test(n)) ||
      /suicid|killmyself|(want|wanna|want2)(to)?die(?!t)/.test(
        t.replace(/ /g, ""),
      )
    )
      return !0;
    let i = _g(yg(e)),
      s = _g(yg(e).split(Wi).join("")),
      a = Wi + s + Wi,
      o = m_.filter((l) => l.test(s) || l.test(i));
    if (
      (o.length &&
        !(
          o.every((l) => l.source.startsWith("(準備好|決定好")) &&
          /行李|車票|機票|飛機|高鐵|旅行|旅館|出國|出差|搬家|公司|工作|離職|老闆|上班|下班|會議|展|教室/.test(
            s,
          )
        )) ||
      (/(我|想|要).{0,10}不(會|想|要|打算)?(再)?回來(了|\||$)/.test(a) &&
        !/他|她|你|妳|牠|爸|媽/.test(s)) ||
      g_.some((l) => l.test(s)) ||
      (/(想|要)(就)?(去|跟)?(陪|找)/.test(s) &&
        /走了|過世|天上|不在了|離開了|往生|去世|那邊/.test(s) &&
        !/(陪|找)(.{0,4})(吃|散步|看醫生|回診|買|玩|聊)/.test(s)) ||
      (v_.test(s) && !x_.test(s))
    )
      return !0;
    let c = i.replace(/覺得|值得|記得|捨得/g, (l) => l[0]);
    for (let l of Mg) c = c.replace(l, Wi);
    return !!(
      bg.some((l) => l.test(c.split(Wi).join("") === s ? s : c)) ||
      (/想\|+死|不\|+想\|*活|去\|+死/.test(i) &&
        bg[0].test(Mg.reduce((l, h) => l.replace(h, Wi), a)))
    );
  }
  var os = new URLSearchParams(location.search),
    jh = __DEBUG__ && os.has("debug"),
    ra = ["world", "gate", "incense", "hall", "threshold", "islands", "leave"],
    mr = class {
      constructor(e) {
        this.to = e;
      }
    },
    We,
    Q,
    X,
    aa = j_(),
    Yh = new AbortController(),
    Ee = null,
    ai = "",
    sa = !1,
    zo = null,
    Uo = !1,
    ht = tp();
  function tp() {
    return {
      path: null,
      word: "",
      burned: !1,
      visited: new Set(),
      care: !1,
      noWrite: !1,
    };
  }
  function j_() {
    return {
      unlock: async () => !1,
      setScene() {},
      cue() {},
      note() {},
      setMuted() {},
      muted: !0,
    };
  }
  var Kt = (r, e) => {
      try {
        aa.cue(r, e);
      } catch {}
    },
    Wn = (r, e) => {
      try {
        aa.setScene(r, e);
      } catch {}
    },
    Y_ = () => {
      if (jh && os.has("nogl")) return !1;
      try {
        if (typeof WebAssembly !== "object" || typeof DecompressionStream !== "function") return !1;
        let r = document.createElement("canvas"),
          e = r.getContext("webgl2");
        if (!e) return !1;
        let t = e.getExtension("WEBGL_lose_context");
        return (t && t.loseContext(), !0);
      } catch {
        return !1;
      }
    };
  async function Z_() {
    let r = setTimeout(() => {
      Ne("wait").textContent = We
        ? We.ui.loadingSlow
        : "網路有點慢，廟還在路上。";
    }, 9e3);
    try {
      ((We = await Mp()),
        (Q = new dn(We)),
        (document.title = We.meta.title),
        (Ne("wait").textContent = We.ui.loading),
        e2());
      let e = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (
        ((Q.reduced = e),
        Promise.resolve()
          .then(() => (Rg(), Cg))
          .then((n) => {
            aa = n.createAudio();
          })
          .catch(() => {}),
        Y_())
      )
        try {
          let [{ Stage: n }, i, s, a] = await Promise.all([
            Promise.resolve().then(() => (Pg(), Lg)),
            Promise.resolve().then(() => (Xg(), Wg)),
            Promise.resolve().then(() => (J0(), qg)),
            Promise.resolve().then(() => (Jg(), Kg)),
          ]);
          ((X = new n(Ne("stage"), {
            reduced: e,
            coarse: matchMedia("(pointer: coarse)").matches,
            onLost: () => {
              X.isStatic || s1();
            },
          })),
            (zo = {
              precinct: (o) => i.createPrecinct(X, We, o),
              world: async () => createWorld(X, We, { Gt, pr, Uh, si, Ro, dg, Gi, geo: bakedGeo, At, prefetch, roofs: () => { let r = roofBacks(); return yi(r, new Uint8Array(r.count * 4).map((_, i) => (i % 4 === 3 ? 0 : 122))); }, precinct: await i.createPrecinct(X, We, { world: !0 }) }),
              hall: () => s.createHall(X, We),
              space: (o) => a.createSpace(X, We, o),
            }),
            await bi("world"),
            X.place(Ee.cams.far),
            ((f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 200)))(() => Ee.open().catch((n) => console.warn("world", n)).then(() => soundReady()).then(() => prefetch("hall.yspk")).then(() => prefetch("islands.yspk")).catch(() => {})));
        } catch (n) {
          (console.warn(n), (X = null));
        }
      (X || r1(), __DEBUG__ && jh && n2());
      try {
        await Promise.race([
          document.fonts.load('500 20px "Yishi Serif"', We.meta.title),
          new Promise((n) => setTimeout(n, 2500)),
        ]);
      } catch {}
      (clearTimeout(r), document.body.classList.remove("loading"), t2(), vg());
      let t = jh && ra.includes(os.get("scene")) ? os.get("scene") : "world";
      (jh && os.has("hold")) || (await np(t));
    } catch (e) {
      (console.error(e), clearTimeout(r), K_());
    }
  }
  function K_() {
    document.body.classList.add("loading");
    let r = Ne("wait"),
      e = We && We.ui;
    ((r.style.pointerEvents = "auto"),
      (r.textContent = (e ? e.loadError : "廟沒有載進來。") + " "));
    let t = dn.el("button", "act", e ? e.reload : "重新載入這一頁");
    ((t.type = "button"),
      t.addEventListener("click", () => location.reload()),
      r.append(document.createElement("br"), t));
  }
  function r1() {
    (document.body.classList.add("text"),
      (Ne("stage").hidden = !0),
      (X = new qo(Ne("plain"))),
      (Ee = null),
      (ai = ""),
      (zo = {
        precinct: () => jo.precinct(X),
        world: () => jo.precinct(X),
        hall: () => jo.hall(X),
        space: () => jo.space(X),
      }));
  }
  function s1() {
    if (X && X.isStatic) return;
    let r = document.body.dataset.scene;
    (X.finishTweens(), (X.frozen = !0), X.setWorld(null));
    try {
      (X.r.dispose(), X.r.forceContextLoss());
    } catch {}
    (r1(), J_(), Zh(ra.includes(r) ? r : "world"));
  }
  function J_() {
    ((Ee = { S: {}, cams: {} }), (ai = ""));
  }
  async function bi(r, e = {}) {
    let t = await zo[r](e);
    return ((Ee = t), (ai = r), X.setWorld(t), t);
  }
  async function np(r) {
    if (Uo) return;
    Uo = !0;
    let e = ra.indexOf(r);
    for (; e >= 0 && e < ra.length;) {
      let t = ra[e];
      ((Yh = new AbortController()),
        (Q.signal = Yh.signal),
        (wi = null),
        Q.clear(),
        Q.quiet(!1),
        X.motes && (X.motes.calm = ht.care ? 1 : 0),
        X.orbit && (X.orbit = null),
        (Ne("skip").hidden = t === "leave"),
        (Ne("exit").hidden = !1));
      try {
        (X.isStatic && X.show(t), await Jh[t](), e++, (sa = !0));
      } catch (n) {
        if (!(n instanceof mr)) throw n;
        ((sa = !1),
          X.finishTweens(),
          (X.walkState = null),
          (X.lift = 0),
          (e = n.to === "next" ? e + 1 : ra.indexOf(n.to)));
      }
    }
    Uo = !1;
  }
  var Zh = (r) => Yh.abort(new mr(r)),
    wt = (r) => Q.guard(r),
    It = (r, e, t) => {
      X.motes && X.motes.to(r, e, t);
    },
    No = () => ({
      onStep: (r) => {
        r % 2 === 0 && Kt("step");
      },
    }),
    a1 = () =>
      matchMedia("(pointer: coarse)").matches ? We.ui.moveTouch : We.ui.moveKey,
    Oo = Symbol("heavy");
  async function Kh(r) {
    let e = await Q.write(r);
    if (e === null || !Sg(e)) return e;
    for (
      ht.care = !0,
        document.body.classList.add("care"),
        X.motes && (X.motes.calm = 1),
        Q.say([], { delay: 0 }).catch(() => {});
      ;
    ) {
      let t = await wt(Q.safety());
      if (t === "more") {
        await wt(Q.help());
        continue;
      }
      if (t === "leave") throw (h1(!0), new mr("none"));
      if (t !== "stay") continue;
      break;
    }
    return (
      await Q.say(
        We.safety.after.map((t) => ({ text: t, hold: 4.5 })),
        { delay: 0.6 },
      ),
      Oo
    );
  }
  async function Do(r, e, t = {}) {
    return (
      Q.say(r, { stay: !0, ...t.say }).catch(() => {}),
      Q.ask(e, { delay: 2.6, ...t })
    );
  }
  var $g = (r, e) =>
      X.isStatic ? Promise.resolve() : Promise.race([wt(X.wait(r)), Q.wait(e)]),
    Jh = {
      async world() {
        return worldScene(CX);
      },
      async gate() {
        let r = We.gate;
        ((ai !== "precinct" || Ee.S.door > 0) &&
          (await Q.veil(!0), await bi("precinct", { mood: "dawn" })),
          Q.scene("gate", r.title, r.alt),
          X.place(Ee.cams[X.isStatic ? "far" : "mid"]),
          It("gate", 4),
          await Q.veil(!1).catch(() => {}),
          Wn("gate", 5),
          await Do(r.lines, [{ id: "walk", label: a1() }], {
            tap: !0,
            delay: 4,
            note: X.isStatic
              ? null
              : Q.reduced
                ? [We.ui.motionReduced, We.ui.look]
                : [We.ui.moveHold, We.ui.look],
          }),
          await wt(X.walk([Ee.cams.door], 8, No())),
          await Q.ask([{ id: "knock", label: r.action }], {
            tap: !0,
            delay: 0.5,
          }),
          Q.say(r.opening, { delay: 1.4 }).catch(() => {}),
          Kt("door"),
          X.wait(1)
            .then(() => X.walk([Ee.cams.open], 5.5, { bob: 0 }))
            .catch(() => {}),
          await wt(Ee.openDoor(X)),
          await Q.wait(1.2),
          await Q.ask([{ id: "in", label: r.next }], { tap: !0 }),
          Q.say([], { delay: 0 }).catch(() => {}),
          Wn("incense", 6),
          It("court", 9),
          await wt(X.walk([Ee.cams.inside, Ee.cams.burner], 13, No())));
      },
      async incense() {
        let r = We.incense;
        ((!sa || ai !== "precinct") &&
          (await Q.veil(!0),
          ai !== "precinct" && (await bi("precinct", { mood: "dawn" })),
          Object.assign(Ee.S, { door: 1, bloom: 1, settle: 1 }),
          X.place(Ee.cams.burner),
          Q.veil(!1).catch(() => {})),
          Q.scene("incense", r.choosePath, r.alt),
          Wn("incense", 4),
          (ht.burned = !1),
          It("court", 6),
          (ht.path = await Do(
            r.lines,
            ["body", "mind", "will"].map((i) => ({
              id: i,
              label: r.paths[i].name,
              hint: r.paths[i].hint,
            })),
            { wrap: "paths", delay: 3 },
          )));
        let e = r.paths[ht.path];
        (wt(X.walk([Ee.cams.close], 6, { bob: 0.6 })).catch(() => {}),
          await Do(
            [{ text: e.chosen, hold: 3 }],
            [{ id: "light", label: r.action }],
            { tap: !0, delay: 2.4 },
          ),
          Kt("match"),
          await Q.wait(1.1),
          Kt("incense"),
          (ht.burned = !0),
          Ee.lightIncense(X),
          await Q.say(r.lit));
        let t = null,
          n = !1;
        for (; !t;) {
          Q.say([{ text: r.chooseWord, hold: 60 }], {
            delay: 0.2,
            stay: !0,
          }).catch(() => {});
          let i = await Q.ask(
            [
              ...e.words.map((s, a) => ({ id: "w" + a, label: s })),
              n
                ? { id: "go", label: r.next, outside: !0 }
                : { id: "own", label: r.own.open, plain: !0, outside: !0 },
            ],
            { wrap: "words", delay: 0.8 },
          );
          if (i === "go") break;
          ((t =
            i === "own"
              ? await Kh({ ...r.own, privacy: r.privacy })
              : e.words[+i.slice(1)]),
            t === Oo && ((t = null), (n = !0)));
        }
        if (!t) return (Q.say([], { delay: 0 }).catch(() => {}), Qg());
        ((ht.word = t),
          Kt("light"),
          Ee.showWord(t, X),
          X.isStatic
            ? await Q.say(r.seen, { vars: { word: t }, delay: 0.6 })
            : (Q.lines.replaceChildren(),
              (Ne("alt").textContent = t),
              await Q.wait(4.2),
              await Q.say(r.seen.slice(1), { delay: 0 })),
          await Q.ask([{ id: "go", label: r.next }], { tap: !0 }),
          await Qg());
      },
      async hall() {
        let r = We.hall;
        (await Q.veil(!0, "#0d0b09"),
          Q.clear(),
          Q.scene("hall", r.choose, r.alt),
          Wn("hall", 5),
          document.body.classList.remove("over"),
          X.isStatic && X.show("hall"),
          await bi("hall"),
          It("shaft", 9),
          X.place(Ee.cams.outside),
          Q.veil(!1).catch(() => {}),
          !X.isStatic &&
            !Q.reduced &&
            X.tween(7, (i, s) => {
              X.lift = 0.17 * Math.exp(-Math.pow((s - 0.42) / 0.11, 2));
            }).then(() => {
              X.lift = 0;
            }),
          Kt("wood"),
          await wt(X.walk([Ee.cams.seat], 8.5, { bob: 0.8, ...No() })));
        let e = !1,
          t = !1;
        for (; !e;) {
          let i = await Do(
            t ? [] : r.lines,
            [
              { id: "read", label: r.action },
              ...(t ? [] : [{ id: "own", label: r.own.open }]),
              { id: "silent", label: r.silent, plain: !0 },
            ],
            { delay: t ? 0.6 : 3 },
          );
          if ((Q.say([], { delay: 0 }).catch(() => {}), i === "own")) {
            let s = await Kh(r.own);
            if (s === Oo) {
              t = !0;
              continue;
            }
            s === null
              ? await e1(r)
              : (Kt("wood"), await Q.say([{ text: s, hold: 7 }]));
          } else i === "read" ? await e1(r) : await Q.wait(5);
          e = !0;
        }
        Kt("light");
        let n = Ee.light(X, 1, 9);
        (X.walk([Ee.cams.near], 11, { bob: 0.35 }).catch(() => {}),
          It("shaft", 1),
          await Q.wait(2.5),
          It("seat", 7, { arc: 0.45 }),
          wt(n).catch(() => {}),
          await Q.wait(2.5),
          await Q.say(r.response),
          await Q.wait(1.5),
          It("shaft", 9, { arc: 0.5 }),
          await Q.ask([{ id: "on", label: r.next }], { tap: !0 }));
      },
      async threshold() {
        let r = We.threshold;
        if (
          (Q.scene("threshold", r.action, r.alt),
          (!sa || ai !== "hall") &&
            (await Q.veil(!0),
            await bi("hall"),
            (Ee.S.light = 1),
            It("shaft", 3),
            X.place(Ee.cams.near),
            Q.veil(!1).catch(() => {})),
          Wn("threshold", 6),
          Kt("dissolve"),
          X.isStatic)
        )
          await bi("space");
        else {
          let c = Ee;
          X.world = null;
          let l = await zo.space({ hall: c });
          ((Ee = l), (ai = "space"), X.setWorld(l));
        }
        let e = Ee.S,
          t = Ee.cams,
          n = 0,
          i = X.tween(18, (c, l) => {
            e.dissolve = Math.max(e.dissolve, l);
          }),
          s = async (c = 14) => {
            (It("temple", c, { byY: [0, 12.5], arc: 0.24 }),
              await X.tween(c, (l, h) => {
                e.cloud = Math.max(e.cloud, Math.max(0, h - 0.4) / 0.6);
              }));
          },
          a = 0;
        if (
          (X.wait(2.5).then(() => {
            a || ((a = 1), s());
          }),
          Q.reduced
            ? X.wait(6).then(() => X.cut(() => X.place(t.back)))
            : X.walk([t.back1, t.back], 19, { bob: 0.25 }).then(() => {
                n = 1;
              }),
          X.isStatic ||
            X.wait(19.5).then(() => {
              X.world === Ee && !X.orbit && a < 2 && X.circle([0, 4.4, -34.5]);
            }),
          Q.say(r.lines, { stay: !0 }).catch(() => {}),
          await $g(20, 45),
          await Q.ask([{ id: "on", label: r.action }], {
            tap: !0,
            delay: X.isStatic ? 2.6 : 0,
            note: X.isStatic ? null : We.ui.look,
          }),
          (a = 2),
          e.dissolve < 1)
        ) {
          let c = e.dissolve;
          await wt(
            X.tween(4 * (1 - c) + 0.4, (l) => {
              e.dissolve = Math.max(e.dissolve, c + (1 - c) * l);
            }),
          );
        }
        (Q.clear(),
          Wn("islands", 9),
          Kt("light"),
          wt(i).catch(() => {}),
          It("stars", 6, { arc: 1.3 }),
          X.orbit && X.uncircle(5).catch(() => {}),
          !n &&
            !Q.reduced &&
            !X.isStatic &&
            ((X.walkState = null), (X.keys = [t1(), t1()]), (X.s = 0)),
          await wt(
            X.tween(5.4, (c, l) => {
              e.morph = 0.3 * l;
            }),
          ),
          X.walk([t.over], Q.reduced ? 1 : 12, { bob: 0 }).catch(() => {}),
          It("isles", 10, { arc: 1.1 }));
        let o = X.tween(11, (c, l) => {
          ((e.morph = 0.3 + 0.7 * l),
            (e.islands = Math.max(0, (l - 0.62) / 0.38) ** 1.6));
        });
        await wt(o);
      },
      async islands() {
        let r = We.islands;
        (Q.scene("islands", r.choose, r.alt),
          Wn("islands", 5),
          (!sa || ai !== "space") &&
            (await Q.veil(!0, "#04050e"),
            await bi("space", {}),
            X.place(Ee.cams.over),
            Q.veil(!1).catch(() => {})),
          It("isles", 6),
          Object.assign(Ee.S, {
            dissolve: 1,
            morph: 1,
            islands: 1,
            cloud: 1,
            focus: null,
            lamp: 0,
            lampOn: !1,
          }));
        let e = !0;
        for (;;) {
          (Q.scene("islands", r.choose, r.alt),
            (Ne("skip").hidden = !1),
            document.body.classList.add("over"));
          let t;
          try {
            t = await $_(r, e);
          } finally {
            document.body.classList.remove("over");
          }
          if (((e = !1), t === "next")) return;
          let n = r[t];
          (Q.scene("islands", n.name, n.hint),
            (Ee.S.focus = t),
            It(t === "future" && !Ee.S.lampOn ? "stars" : t, 6.5, { arc: 0.8 }),
            await wt(X.walk([Ee.cams[t]], 7.5, { bob: 0 })));
          let i = await Q_[t](n, r);
          (ht.visited.add(t),
            (Ee.S.focus = null),
            (Ee.S.breathOn = 0),
            It("isles", 6, { arc: 0.8 }),
            i !== "next" &&
              (await wt(X.walk([Ee.cams.over], 6.5, { bob: 0 }))));
        }
      },
      async leave() {
        let r = We.leave,
          e = We.ui;
        (await Q.veil(!0, "#0b0d14"),
          Q.clear(),
          Wn("leave", 6),
          X.isStatic && X.show("leave"),
          await bi("precinct", { mood: "morning" }),
          Q.scene("leave", r.action, r.alt),
          X.place(Ee.cams.leaveMid));
        let t = Ee.S;
        ((t.haze = 1),
          (t.morning = 0),
          X.motes && (X.motes.set("stars"), It("gateCloud", 6.5, { arc: 0.9 })),
          X.wait(8)
            .then(
              () => (
                X.tween(7.5, (s) => {
                  t.haze = 1 - s;
                }),
                X.tween(12, (s) => {
                  t.morning = s;
                }),
                X.wait(6.5)
              ),
            )
            .then(() => {
              X.world === Ee && It("gate", 8, { arc: 0.5 });
            }),
          Q.veil(!1).catch(() => {}),
          X.walk([Ee.cams.leaveFar], 24, { bob: 0.3 }).catch(() => {}));
        let n = [...r.lines, ...(ht.burned ? r.withIncense : [])];
        if (
          (await $g(13, 30),
          (await Do(
            n,
            [
              { id: "sit", label: r.silence.open },
              { id: "paper", label: r.silence.skip },
            ],
            { delay: 1.8 },
          )) === "sit")
        ) {
          (Q.clear(), Q.quiet(!0), Wn("silence", 3));
          let s = Q.wait(30),
            a = Q.ask([{ id: "stop", label: r.silence.stop, plain: !0 }], {
              delay: 8,
            }),
            o = await Promise.race([s.then(() => "full"), a]);
          (Q.quiet(!1),
            Q.clear(),
            Wn("leave", 4),
            o === "full" &&
              (Kt("bell"), await Q.say(r.silence.done, { delay: 0.6 })),
            await Q.ask([{ id: "paper", label: r.action }], { tap: !0 }));
        }
        await o1(r, e);
      },
    };
  /* 屋頂的背面和山牆：以前走不到廟後面，所以沒有畫 */
  function roofBacks() {
    let r = new _t();
    for (let e of Object.values(sn).flat()) {
      if (!e || e.zb === undefined) continue;
      let a = e.cx - e.w, b = e.cx + e.w, n = Math.max(8, Math.round((b - a) / 0.8)), m = Math.round((b - a) / 0.3);
      r.grid(n, 9, (g, t) => { let x = J(a, b, g); return [x, Mt(e, x, t) + 0.02, $t(e, t, !0)]; }, Z.tile);
      for (let i = 1; i < m; i++) { let x = J(a, b, i / m); r.tube(5, 8, (t) => [x, Mt(e, x, t) + 0.05, $t(e, t, !0)], () => 0.075, Oe(Z.tile, 1.12)); }
      if (e.noRidge) continue;
      for (let s of [-1, 1]) for (let f of [!0, !1]) r.grid(14, 3, (g, t) => { let x = e.cx + s * (e.w - 0.45), q = g < 0.5 ? 1 - g * 2 : g * 2 - 1; return [x, J(e.eaveY - 0.9, Mt(e, x, q) - 0.1, t), g < 0.5 ? $t(e, q) : $t(e, q, !0)]; }, Z.wall, { flip: f });
    }
    return r;
  }
  /* 廟外的世界要用到的東西 */
  var CX = {
    get X() { return X; }, get Q() { return Q; }, get We() { return We; }, get W() { return Ee; }, get kind() { return ai; }, get audio() { return aa; }, get me() { return ht; },
    el: dn.el, id: Ne, bi, ip, cue: (r, e) => Kt(r, e), sound: (r, e) => Wn(r, e), motes: (r, e, t) => It(r, e, t), guard: (r) => wt(r), about: () => l1(), wasText: () => c1, entered: !1,
  };
  async function Qg() {
    (It("drift", 7),
      await wt(X.walk([Ee.cams.around, Ee.cams.steps], 12, No())),
      await Q.ask([{ id: "enter", label: We.hall.enter }], { tap: !0 }));
  }
  async function e1(r) {
    let e = r.prayers[ht.path || "mind"];
    await Q.say(e, { delay: 1.6 });
  }
  function t1() {
    let r = X.pose(),
      e = { p: r.p, t: r.t, fov: r.fov };
    return { land: e, port: e };
  }
  async function $_(r, e) {
    let t = ["heal", "memory", "future", "together"];
    return (
      e && Q.say(r.lines, { delay: 0.8 }).catch(() => {}),
      Q.guard(
        (async () => (
          await Q.wait(e ? 2.2 : 0.3),
          new Promise((n) => {
            let i = (c) => {
                (Q.clear(), (wi = null), n(c));
              },
              s = !X.isStatic,
              a = s ? Ne("pins") : Q.put(dn.el("div", "paths"));
            s || (a.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))");
            let o = t.map((c) => {
              let l = dn.el("button", s ? "pin" : "path");
              return (
                (l.type = "button"),
                (l.dataset.id = c),
                l.setAttribute(
                  "aria-label",
                  `${r[c].name}，${r[c].hint}，${r[c].duration}${ht.visited.has(c) ? "，" + r.visited : ""}`,
                ),
                l.append(
                  dn.el("b", "", r[c].name),
                  dn.el(
                    "span",
                    "",
                    ht.visited.has(c)
                      ? r.visited
                      : ht.noWrite && c === "memory"
                        ? ""
                        : r[c].hint,
                  ),
                ),
                l.addEventListener("click", () => i(c)),
                a.append(l),
                l
              );
            });
            if (
              (s &&
                ((wi = () =>
                  t.forEach((c, l) => {
                    let h = X.project(...Ee.anchor(c)),
                      u = o[l],
                      d = u.offsetWidth / 2 + 8,
                      p = u.offsetHeight;
                    ((u.style.left =
                      Math.max(d, Math.min(X.w - d, h.x)) + "px"),
                      (u.style.top =
                        Math.max(
                          60,
                          Math.min(X.h - p - (ht.visited.size ? 92 : 20), h.y),
                        ) + "px"));
                  })),
                wi()),
              ht.visited.size)
            ) {
              let c = Q.button({ label: r.next });
              ((c.dataset.id = "next"),
                c.addEventListener("click", () => i("next")),
                Q.put(c));
            }
          })
        ))(),
      )
    );
  }
  var wi = null,
    Q0 = (r, e, t = "again") =>
      Q.ask(
        [
          { id: "back", label: e.back },
          { id: "again", label: r[t], plain: !0 },
        ],
        { delay: 0.4 },
      ),
    n1 = () => {
      Q.lines.replaceChildren();
      let r = dn.el("p", "in", "");
      return (
        (r.id = "breath"),
        r.setAttribute("aria-live", "off"),
        Q.lines.append(r),
        r
      );
    },
    Q_ = {
      async heal(r, e) {
        for (await Q.say(r.lines, { delay: 0.6 }); ;) {
          let t = n1(),
            n = Ee.S,
            i = !1;
          n.breathOn = 1;
          let s = Q.ask([{ id: "back", label: e.back, plain: !0 }], {
            delay: 6,
          }).then(() => {
            i = !0;
          });
          for (let a = 0; a < 6 && !i; a++)
            for (let [o, c, l, h] of [
              ["in", 4, 0, 1],
              ["hold", 2, 1, 1],
              ["out", 6, 1, 0],
            ]) {
              if (i) break;
              ((t.textContent =
                a === 5 && o === "in"
                  ? `${r.breath.last}　${r.breath.in}`
                  : r.breath[o]),
                o !== "hold" && Kt(o === "in" ? "breathIn" : "breathOut"),
                X.isStatic ||
                  X.tween(c, (u) => {
                    n.breath = l + (h - l) * u;
                  }),
                await Promise.race([Q.wait(c), s]));
            }
          if (
            i ||
            (Q.clear(),
            await Q.say(r.done, { delay: 0.8 }),
            (await Q0(r, e)) === "back")
          )
            return;
        }
      },
      async memory(r, e) {
        if (ht.noWrite) return i1(e);
        for (await Q.say(r.lines, { delay: 0.6 }); ;) {
          Q.lines.replaceChildren();
          let t = await Kh({ ...r, back: e.back });
          if (t === null) return;
          if (t === Oo) return ((ht.noWrite = !0), i1(e));
          Kt("water");
          let n = Ee.writeWater(t, X);
          if (
            (X.isStatic && (await Q.say([{ text: t, hold: 4 }])),
            await wt(n),
            await Q.say(r.done, { delay: 0.2 }),
            It("memory", 7),
            (await Q0(r, e)) === "back")
          )
            return;
        }
      },
      async future(r, e) {
        let t = Ee.S,
          n = Ee.cams;
        for (ht.noWrite || (await Q.say(r.lines, { delay: 0.6 })); ;) {
          Q.lines.replaceChildren();
          let i = ht.noWrite ? "" : await Kh({ ...r, back: e.back });
          if (
            i === null ||
            (i === Oo && ((ht.noWrite = !0), (i = "")),
            Kt("lamp"),
            (t.lampOn = !0),
            It("future", 5.5, { arc: 0.55 }),
            wt(X.wait(0.8))
              .then(() =>
                X.tween(3.5, (s) => {
                  t.lamp = s;
                }),
              )
              .catch(() => {}),
            i
              ? await Q.say([{ text: i, hold: 3.5 }], { delay: 1.2 })
              : await Q.wait(4),
            await Q.ask([{ id: "walk", label: r.walk }], { tap: !0 }),
            await wt(
              X.walk([n.futureTurn, n.futureWalk, n.futureEnd], 15, {
                ...No(),
                bob: 0.8,
              }),
            ),
            Q.say(ht.noWrite ? r.done.slice(0, 2) : r.done, {
              delay: 0.2,
            }).catch(() => {}),
            await wt(X.walk([n.futureEnd2, n.futureBack], 7, { bob: 0 })),
            await Q.wait(9),
            (await Q0(r, e)) === "back")
          )
            return;
          ((t.lamp = 0),
            (t.lampOn = !1),
            It("stars", 4),
            Q.clear(),
            await wt(X.walk([n.futureWalk2 || n.future], 7, { bob: 0.5 })));
        }
      },
      async together(r, e) {
        Q.say(r.lines, { delay: 0.6 })
          .then(() => {
            n && (t = n1());
          })
          .catch(() => {});
        let t = null,
          n = !0,
          i = "",
          s = setInterval(() => {
            let a = ps(Date.now() / 1e3);
            t &&
              t.isConnected &&
              a.phase !== i &&
              (t.textContent = r.breath[(i = a.phase)]);
          }, 80);
        try {
          for (;;)
            if (
              (await Q.ask([{ id: "back", label: e.back, plain: !0 }], {
                delay: 8,
                note: r.note,
              })) === "back"
            ) {
              ((n = !1),
                clearInterval(s),
                Q.lines.replaceChildren(),
                await Q.say([{ ...r.done[0], hold: 3.2 }], { delay: 0.3 }));
              return;
            }
        } finally {
          ((n = !1), clearInterval(s));
        }
      },
    };
  async function i1(r) {
    let e = setInterval(() => {
      Ee && Ee.drop && (Ee.drop(X), Kt("water"));
    }, 9e3 / Q.speed);
    try {
      (Ee.drop(X),
        Kt("water"),
        await Q.ask([{ id: "back", label: r.back }], { delay: 1.5 }));
    } finally {
      clearInterval(e);
    }
  }
  async function o1(r, e) {
    (Q.clear(), Kt("paper"));
    let t = new Date(),
      n = await wt(
        gg(We, {
          path: ht.path,
          word: ht.word,
          blank: ht.care && !ht.word,
          now: t,
        }),
      ),
      i = dn.el("div", "sheet"),
      s = new Image(),
      a = dn.el("p", "note", r.saveNote),
      o = dn.el("div", "row"),
      c = Q.button({ label: r.save }),
      l = Q.button({ label: r.again, plain: !0 });
    ((s.src = n.url),
      (s.alt = `${r.paper.alt}。${n.text}`),
      a.setAttribute("role", "status"),
      (a.style.margin = "0"),
      o.append(c, l),
      i.append(s, o, a),
      (Ne("skip").hidden = !0),
      Q.put(i));
    let h = (u) => String(u).padStart(2, "0");
    (c.addEventListener("click", async () => {
      let u = await xg(
        n.blob,
        n.url,
        `意識廟-${t.getFullYear()}${h(t.getMonth() + 1)}${h(t.getDate())}.png`,
      );
      ((a.textContent = u ? r.saved : r.saveFallback), u && Kt("paper"));
    }),
      Q.say(r.end, { delay: 2 }).catch(() => {}));
    try {
      await wt(new Promise((u) => l.addEventListener("click", u)));
    } finally {
      n.url.startsWith("blob:") && URL.revokeObjectURL(n.url);
    }
    throw ((ht = tp()), document.body.classList.remove("care"), new mr("world"));
  }
  async function ip(r) {
    if (r) {
      let t = !1;
      try {
        t = await aa.unlock();
      } catch {
        t = !1;
      }
      t === !1 && (r = !1);
    }
    try {
      aa.setMuted(!r);
    } catch {}
    let e = Ne("sound");
    ((e.dataset.on = String(r)),
      e.setAttribute("aria-label", r ? We.ui.soundOff : We.ui.soundOn),
      (e.title = e.getAttribute("aria-label")));
  }
  function e2() {
    let r = We.ui;
    ((Ne("skip").textContent = r.skip),
      (Ne("exit").textContent = r.exit),
      (Ne("help").textContent = r.help),
      (Ne("about").textContent = r.about),
      Ne("about").classList.add("top"),
      Ne("sound").setAttribute("aria-label", r.soundOn),
      (Ne("sound").title = r.soundOn),
      Ne("skip").addEventListener("click", () => Zh("next")),
      Ne("help").addEventListener("click", () => Q.help()),
      Ne("about").addEventListener("click", l1),
      Ne("sound").addEventListener("click", () =>
        ip(Ne("sound").dataset.on !== "true"),
      ),
      Ne("exit").addEventListener("click", async () => {
        let e = await Q.confirmExit();
        e === "paper" ? ((ep = !0), Zh("leave")) : e === "leave" && h1();
      }));
  }
  async function l1() {
    (await Q.about(!X.isStatic)) === "text" && ((c1 = !0), s1());
  }
  var c1 = !1,
    ep = !1;
  {
    let r = Jh.leave;
    Jh.leave = async () => {
      if (!ep) return r();
      ((ep = !1),
        await Q.veil(!0, "#d9cfbf"),
        Q.clear(),
        Wn("leave", 4),
        X.isStatic && X.show("leave"),
        await bi("precinct", { mood: "morning" }),
        Q.scene("leave", We.leave.action, We.leave.alt),
        X.place(Ee.cams.leaveFar),
        It("gate", 5),
        Q.veil(!1).catch(() => {}),
        await o1(We.leave, We.ui));
    };
  }
  async function h1(care) {
    ((ht = tp()),
      document.body.classList.remove("care"),
      Wn(null, 2.5),
      setTimeout(() => {
        document.body.classList.contains("left") && ip(!1);
      }, 2600),
      (Q.signal = null),
      Yh.abort(new mr("none")),
      await new Promise((t) => setTimeout(t, 60)),
      (Q.signal = null),
      Q.clear(),
      await Q.veil(!0, "#16140f"),
      X.setWorld(null),
      (Ee = null),
      (ai = ""));
    for (let t of ["skip", "exit"]) Ne(t).hidden = !0;
    ((Ne("heading").textContent = We.meta.title),
      (Ne("alt").textContent = ""),
      document.body.classList.add("left"));
    let r = dn.el("p", "in", care ? We.safety.urgent : We.ui.exited);
    Q.lines.append(r);
    if (care) {
      let c = dn.el("a", "act callnow", We.safety.call);
      ((c.href = "tel:1925"), Q.put(c), document.body.classList.add("care"));
    }
    let e = Q.button({ label: We.leave.again, plain: !0 });
    (Q.put(e),
      (Ne("ui").style.zIndex = 4),
      e.addEventListener("click", () => {
        (document.body.classList.remove("left", "care"),
          (Ne("ui").style.zIndex = ""),
          (sa = !1),
          (Uo = !1),
          (CX.entered = !1),
          np("world"));
      }));
  }
  function t2() {
    let r = [Ne("stage"), Ne("plain")],
      e = null,
      t = 0,
      n = 0,
      i = 0,
      s = 0,
      a = 0,
      o = !1,
      c = 0;
    for (let f of r) {
      (f.addEventListener("pointerdown", (m) => {
        if (X.control) return;
        if (e === null) {
          ((e = m.pointerId),
            (t = i = m.clientX),
            (n = s = m.clientY),
            (a = performance.now()),
            (o = !1));
          try {
            f.setPointerCapture(e);
          } catch {}
          c = setTimeout(() => {
            X.orbit ||
              (!o && X.walking
                ? X.hold(!0)
                : !o &&
                  Q.primary &&
                  !X.walking &&
                  (Q.primary(),
                  (X.held = !0),
                  setTimeout(() => X.walkState && X.held && X.hold(!0), 60)));
          }, 380);
        }
      }),
        f.addEventListener("pointermove", (m) => {
          if (
            (X.motes &&
              X.motes.point(
                (m.clientX / innerWidth) * 2 - 1,
                1 - (m.clientY / innerHeight) * 2,
              ),
            m.pointerId !== e)
          )
            return;
          let v = m.clientX - t,
            x = m.clientY - n;
          ((t = m.clientX),
            (n = m.clientY),
            !o &&
              Math.hypot(t - i, n - s) > 9 &&
              ((o = !0), X.held || clearTimeout(c)),
            o && X.turn(-v * 0.0032, x * 0.0026));
        }));
      let g = (m) => {
        if (m.pointerId !== e) return;
        ((e = null), clearTimeout(c));
        let v = performance.now() - a < 380 && !o;
        if (X.held) {
          X.hold(!1);
          return;
        }
        v && m.type === "pointerup" && !X.orbit && l();
      };
      (f.addEventListener("pointerup", g),
        f.addEventListener("pointercancel", g));
    }
    let l = () => {
      if (X.walking) return X.resume();
      if (Q.primary) return Q.primary();
      Q.advance && Q.advance();
    };
    (addEventListener("keydown", (f) => {
      if (Ne("panel").open || X.control) return;
      let g = document.activeElement,
        m = g && /^(INPUT|TEXTAREA)$/.test(g.tagName),
        v = g && /^(BUTTON|A)$/.test(g.tagName);
      if (m) return;
      if (f.code === "Space" && !v) {
        if ((f.preventDefault(), f.repeat)) {
          X.walking && !X.held && X.hold(!0);
          return;
        }
        l();
      }
      let x = {
        ArrowLeft: [-0.08, 0],
        ArrowRight: [0.08, 0],
        ArrowUp: [0, 0.05],
        ArrowDown: [0, -0.05],
      }[f.key];
      x && (X.turn(...x), f.preventDefault());
    }),
      addEventListener("keyup", (f) => {
        f.code === "Space" && X.held && X.hold(!1);
      }),
      addEventListener("resize", () =>
        requestAnimationFrame(() => wi && wi()),
      ));
    let h = null,
      u = () => {
        let f = X.walkState,
          g = f && !f.auto && !X.held && f.v < 0.2;
        g && !h && !Q.acts.childElementCount
          ? ((h = Q.put(Q.button({ label: a1() }))),
            (h.dataset.id = "resume"),
            h.addEventListener("click", () => X.resume()))
          : !g && h && (h.remove(), (h = null));
      },
      d = 0,
      p = (f) => {
        if ((u(), X.motes)) {
          let g = document.body.classList;
          X.motes.text = [
            g.contains("bare") ? 0 : 1,
            g.contains("over") && Q.lines.childElementCount ? 1 : 0,
          ];
        }
        (wi && f - d > 90 && ((d = f), wi()), requestAnimationFrame(p));
      };
    requestAnimationFrame(p);
  }
  function n2() {
    let r = +os.get("speed") || 1;
    ((X.speed = r),
      (Q.speed = r),
      os.has("norender") && (X.noRender = !0),
      (window.__temple = {
        get stage() {
          return X;
        },
        get world() {
          return Ee;
        },
        get me() {
          return ht;
        },
        get audio() {
          return aa;
        },
        ui: Q,
        go(e) {
          Uo ? Zh(e) : np(e);
        },
        freeze(e = X.time) {
          if (!X.isStatic)
            return (
              (X.frozen = !0),
              (X.time = e),
              X.motes && X.motes.settle(e),
              Ee.update(0, e, X),
              X._camera(0),
              Ee.update(0, e, X),
              X.motes.update(0, X),
              X.render(),
              wi && wi(),
              this.info()
            );
        },
        thaw() {
          ((X.frozen = !1), (X.last = 0), X._kick());
        },
        async pose(e, t, n = {}, i = {}) {
          ((X.frozen = !0),
            (ai !== e || i.fresh) &&
              (e === "space" && i.hall && (i.hall = await zo.hall()),
              await bi(e, i)),
            X.place(Ee.cams[t]),
            Object.assign(Ee.S, n));
        },
        get motes() {
          return X.motes;
        },
        form(e, t = 1, n = e, i = {}) {
          let s = X.motes;
          (s.set(n), n !== e && (s.to(e, 1, i), (s.E = t), (s.run = null)));
        },
        info() {
          let e = X.r.info;
          return {
            calls: e.render.calls,
            triangles: e.render.triangles,
            points: e.render.points,
            lines: e.render.lines,
            geometries: e.memory.geometries,
            textures: e.memory.textures,
            quality: X.quality,
          };
        },
      }));
  }
  addEventListener("unhandledrejection", (r) => {
    r.reason instanceof mr && r.preventDefault();
  });
  Z_();
