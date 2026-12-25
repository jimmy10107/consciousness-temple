// 光粒隊形：原站 class Vh.add() 與 43553–44232 行各隊形的 C++ 版。每組的亂數抽取順序照 JS。
#include "vmath.h"
#include "consts.h"
#include "const_bin.h"
#define EXPORT(n) __attribute__((export_name(#n)))
extern "C" { void* memcpy(void* d, const void* s, unsigned long n) { u8* a = (u8*)d; const u8* b = (const u8*)s; for (; n >= 4; n -= 4, a += 4, b += 4) *(u32*)a = *(const u32*)b; while (n--) *a++ = *b++; return d; }
void* memset(void* d, int c, unsigned long n) { u8* a = (u8*)d; while (n--) *a++ = (u8)c; return d; } }
extern "C" u8 __heap_base; static u32 heap = 0;
extern "C" EXPORT(alloc) u32 alloc(u32 n) { if (!heap) heap = (u32)&__heap_base; u32 p = (heap + 15) & ~15u; heap = p + n; u32 have = __builtin_wasm_memory_size(0) * 65536u; if (heap > have) { if (__builtin_wasm_memory_grow(0, (heap - have + 65535) >> 16) == (unsigned long)-1) return 0; } return p; }
extern "C" EXPORT(mark) u32 mark_() { if (!heap) heap = (u32)&__heap_base; return heap; }
extern "C" EXPORT(release) void release_(u32 m) { heap = m; }

struct V3 { double x, y, z; };
template <class V> struct P4 { V x, y, z, w; };
template <class V> INL P4<V> zero() { return {V(0.0), V(0.0), V(0.0), V(0.0)}; }

// ---- 取樣器：累積權重 + 前 12 位元查表縮小二分範圍 ----
struct Cum { double* c; u32 n; double total; u32 lut[1025];
  void finish() { u32 o = 0; for (u32 b = 0; b < 1024; b++) { double a = ((b << 22) * P32) * total; while (o + 1 < n && c[o] < a) o++; lut[b] = o; } lut[1024] = n - 1; }
  INL u32 find(const Cum& s, u32 raw) { double a = raw * P32 * s.total; u32 o = s.lut[raw >> 22], e = s.lut[(raw >> 22) + 1]; while (o < e) { u32 m = (o + e) >> 1; if (s.c[m] < a) o = m + 1; else e = m; } return o; } };
struct Mesh { const float* pos; const u32* idx; u32 nt; };
struct Surf { Cum k; u32* tri; const float* pos; const u32* idx; };
struct Lines { Cum k; float* seg; };

template <class W> static void surf(Surf& s, const Mesh& m, W weight) { // Mi()
  s.pos = m.pos; s.idx = m.idx; s.k.c = (double*)alloc(m.nt * 8 + 8); s.tri = (u32*)alloc(m.nt * 4 + 4); double acc = 0; u32 n = 0;
  for (u32 t = 0; t < m.nt; t++) { const float *o = m.pos + 3 * m.idx[t * 3], *c = m.pos + 3 * m.idx[t * 3 + 1], *l = m.pos + 3 * m.idx[t * 3 + 2];
    double ux = (double)c[0] - o[0], uy = (double)c[1] - o[1], uz = (double)c[2] - o[2], dx = (double)l[0] - o[0], dy = (double)l[1] - o[1], dz = (double)l[2] - o[2];
    double px = uy * dz - uz * dy, py = uz * dx - ux * dz, pz = ux * dy - uy * dx, f = d_sqrt(px * px + py * py + pz * pz); if (f < 1e-9) continue;
    double g = f * weight(V3{((double)o[0] + c[0] + l[0]) / 3, ((double)o[1] + c[1] + l[1]) / 3, ((double)o[2] + c[2] + l[2]) / 3}, V3{px / f, py / f, pz / f});
    if (g > 0) { acc += g; s.k.c[n] = acc; s.tri[n++] = t; } }
  s.k.n = n; s.k.total = acc; s.k.finish(); }

INL P4<double> tri_point(const Surf& s, u32 ra, u32 rl, u32 rh, double) {
  u32 t = s.tri[Cum::find(s.k, ra)] * 3; const float *o = s.pos + 3 * s.idx[t], *c = s.pos + 3 * s.idx[t + 1], *q = s.pos + 3 * s.idx[t + 2]; double l = rl * P32, h = rh * P32; if (l + h > 1) l = 1 - l, h = 1 - h;
  double ux = (double)c[0] - o[0], uy = (double)c[1] - o[1], uz = (double)c[2] - o[2], dx = (double)q[0] - o[0], dy = (double)q[1] - o[1], dz = (double)q[2] - o[2], px = uy * dz - uz * dy, py = uz * dx - ux * dz, pz = ux * dy - uy * dx, f = 1 / d_sqrt(px * px + py * py + pz * pz); px *= f; py *= f; pz *= f;
  return {o[0] + px * 0.035 + ux * l + dx * h, o[1] + py * 0.035 + uy * l + dy * h, o[2] + pz * 0.035 + uz * l + dz * h, 0.3 + 0.7 * v_max(0.0, px * 0.42 + py * 0.78 + pz * 0.46)}; }
INL P4<double> seg_point(const Lines& s, u32 ra, u32 rl, double) { const float* q = s.seg + 8 * Cum::find(s.k, ra); double l = rl * P32; return {q[0] + ((double)q[4] - q[0]) * l, q[1] + ((double)q[5] - q[1]) * l, q[2] + ((double)q[6] - q[2]) * l, 0.85}; }
INL u32 v_pick(u32 r, u32 n) { return (u32)(((uint64_t)r * n) >> 32); }
INL double v_ring(u32 r) { double k = 0; for (int i = 0; i < 5; i++) k += r >= RINGT[i]; return k; }
INL double v_num(u32 k, double) { return k; }
struct Tips { u32 n; float* p; }; static Tips tips;
INL void tip_point(u32 r, double& x, double& y, double& z) { const float* q = tips.p + 4 * v_pick(r, tips.n); x = q[0]; y = q[1]; z = q[2]; }
struct Bitmap { u32 n, w, h; u16* p; }; static Bitmap bmp;
INL void bmp_point(u32 a, u32 b, u32 c, double& x, double& y) { const u16* q = bmp.p + 2 * v_pick(a, bmp.n); x = (q[0] + b * P32 * 2) / bmp.w; y = (q[1] + c * P32 * 2) / bmp.h; }
#ifdef __wasm_simd128__
INL void t4(v128_t a, v128_t b, v128_t c, v128_t d, F4& x, F4& y, F4& z, F4& w) { v128_t e = wasm_i32x4_shuffle(a, b, 0, 4, 1, 5), f = wasm_i32x4_shuffle(a, b, 2, 6, 3, 7), g = wasm_i32x4_shuffle(c, d, 0, 4, 1, 5), h = wasm_i32x4_shuffle(c, d, 2, 6, 3, 7); x.v = wasm_i64x2_shuffle(e, g, 0, 2); y.v = wasm_i64x2_shuffle(e, g, 1, 3); z.v = wasm_i64x2_shuffle(f, h, 0, 2); w.v = wasm_i64x2_shuffle(f, h, 1, 3); }

INL P4<F4> tri_point(const Surf& s, U4 ra, U4 rl, U4 rh, F4) {
  v128_t O[4], C[4], Q[4];
#define M(N) { u32 t = s.tri[Cum::find(s.k, wasm_u32x4_extract_lane(ra.v, N))] * 3; O[N] = wasm_v128_load(s.pos + 3 * s.idx[t]); C[N] = wasm_v128_load(s.pos + 3 * s.idx[t + 1]); Q[N] = wasm_v128_load(s.pos + 3 * s.idx[t + 2]); }
  M(0) M(1) M(2) M(3)
#undef M
  F4 ox, oy, oz, cx, cy, cz, qx, qy, qz, _; t4(O[0], O[1], O[2], O[3], ox, oy, oz, _); t4(C[0], C[1], C[2], C[3], cx, cy, cz, _); t4(Q[0], Q[1], Q[2], Q[3], qx, qy, qz, _);
  v128_t sum = wasm_i32x4_add(rl.v, rh.v), over = wasm_v128_and(wasm_u32x4_lt(sum, rl.v), wasm_i32x4_ne(sum, wasm_i32x4_splat(0))); F4 l = v_u(rl), h = v_u(rh); l = v_sel(over, F4(1.0) - l, l); h = v_sel(over, F4(1.0) - h, h);
  F4 ux = cx - ox, uy = cy - oy, uz = cz - oz, dx = qx - ox, dy = qy - oy, dz = qz - oz, px = uy * dz - uz * dy, py = uz * dx - ux * dz, pz = ux * dy - uy * dx, f = F4(1.0) / v_sqrt(px * px + py * py + pz * pz); px = px * f; py = py * f; pz = pz * f;
  return {ox + px * F4(0.035) + ux * l + dx * h, oy + py * F4(0.035) + uy * l + dy * h, oz + pz * F4(0.035) + uz * l + dz * h, F4(0.3) + F4(0.7) * v_max(F4(0.0), px * F4(0.42) + py * F4(0.78) + pz * F4(0.46))}; }
INL P4<F4> seg_point(const Lines& s, U4 ra, U4 rl, F4) { v128_t A[4], B[4];
#define M(N) { const float* q = s.seg + 8 * Cum::find(s.k, wasm_u32x4_extract_lane(ra.v, N)); A[N] = wasm_v128_load(q); B[N] = wasm_v128_load(q + 4); }
  M(0) M(1) M(2) M(3)
#undef M
  F4 ax, ay, az, bx, by, bz, _; t4(A[0], A[1], A[2], A[3], ax, ay, az, _); t4(B[0], B[1], B[2], B[3], bx, by, bz, _); F4 l = v_u(rl); return {ax + (bx - ax) * l, ay + (by - ay) * l, az + (bz - az) * l, F4(0.85)}; }
INL F4 v_ring(U4 r) { v128_t k = wasm_i32x4_splat(0); for (int i = 0; i < 5; i++) k = wasm_i32x4_sub(k, wasm_u32x4_ge(r.v, wasm_i32x4_splat((int)RINGT[i]))); return F4(wasm_f32x4_convert_i32x4(k)); }
INL U4 v_pick(U4 r, u32 n) { v128_t m = wasm_i64x2_splat(n); v128_t lo = wasm_u64x2_shr(wasm_i64x2_mul(wasm_u64x2_extend_low_u32x4(r.v), m), 32), hi = wasm_u64x2_shr(wasm_i64x2_mul(wasm_u64x2_extend_high_u32x4(r.v), m), 32); return U4{wasm_i32x4_shuffle(lo, hi, 0, 2, 4, 6)}; }
INL F4 v_num(U4 k, F4) { return F4(wasm_f32x4_convert_i32x4(k.v)); }
INL void tip_point(U4 r, F4& x, F4& y, F4& z) { U4 k = v_pick(r, tips.n); F4 _; t4(wasm_v128_load(tips.p + 4 * wasm_u32x4_extract_lane(k.v, 0)), wasm_v128_load(tips.p + 4 * wasm_u32x4_extract_lane(k.v, 1)), wasm_v128_load(tips.p + 4 * wasm_u32x4_extract_lane(k.v, 2)), wasm_v128_load(tips.p + 4 * wasm_u32x4_extract_lane(k.v, 3)), x, y, z, _); }
INL void bmp_point(U4 a, U4 b, U4 c, F4& x, F4& y) { U4 k = v_pick(a, bmp.n); float X[4], Y[4];
#define M(i) { const u16* q = bmp.p + 2 * wasm_u32x4_extract_lane(k.v, i); X[i] = q[0]; Y[i] = q[1]; }
  M(0) M(1) M(2) M(3)
#undef M
  x = (F4(wasm_v128_load(X)) + v_u(b) * F4(2.0)) / F4((double)bmp.w); y = (F4(wasm_v128_load(Y)) + v_u(c) * F4(2.0)) / F4((double)bmp.h); }
#endif

// ---- 站上的小函式 ----
#define RV Rng<V>& r
template <class V> INL V Ft(RV, double e, double t) { return V(e) + V(t - e) * r.u(); }
template <class V> INL V Wt(RV, double e, double t) { V u = r.u(); return V(e) + V(t - e) * (u * u * u); }
template <class V> static __attribute__((noinline)) V Mt(RV) { V a = v_sqrt(V(-2.0) * v_log(v_gauss1(r.raw()))); V s, c; v_sincos(V(ON) * r.u(), s, c); return a * c; }
template <class V> static __attribute__((noinline)) P4<V> Fr(RV, double e = 1) { V s, c; v_sincos(r.u() * V(ON), s, c); V n = V(9.0) + V(34.0) * v_sqrt(r.u()); V y = V(-9.0) + V(30.0) * r.u(); return {c * n, y, V(-22.0) + s * n, Wt(r, 0.06, 0.75) * V(e)}; }
template <class V> static __attribute__((noinline)) P4<V> sample(const Surf& s, RV) { auto a = r.raw(); auto l = r.raw(); auto h = r.raw(); return tri_point(s, a, l, h, V(0.0)); }
template <class V> static __attribute__((noinline)) P4<V> sample(const Lines& s, RV) { auto a = r.raw(); auto l = r.raw(); return seg_point(s, a, l, V(0.0)); }
template <class V> INL P4<V> place(const double* s, P4<V> p) { return {V(s[0]) + p.x * V(s[3]), V(s[1]) + p.y * V(s[3]), V(s[2]) + p.z * V(s[3]), p.w}; }

// ---- 狀態 ----
static Surf cRoof, cRidge, cCol, cBurn, cSeat, hallS, gateS, isleS[4], togS; static Lines tLines, gLines; static double ISL[16]; static double PA[8]; static Mesh cm[5], geo[6]; static bool ready;
static const u8* rd; INL u32 r8() { return *rd++; } INL u32 r16() { u32 a = r8(); return a | r8() << 8; } INL float rf() { float f; memcpy(&f, rd, 4); rd += 4; return f; }
static void planes(float* out, u32 n, u32 pred, u32 stride, const float* L, const float* st) { u16* q = (u16*)alloc(n * 2); for (int k = 0; k < 3; k++) { for (u32 i = 0; i < n; i++) { u32 z = rd[i] | rd[i + n] << 8; int d = (int)(z >> 1) ^ -(int)(z & 1); q[i] = (u16)(d + (i >= pred ? q[i - pred] : i ? q[i - 1] : 0)); out[i * stride + k] = L[k] + (float)q[i] * st[k]; } rd += 2 * n; } }
static void rmesh(Mesh& m) { u32 nv = r16(), nt = r16(), pred = r8(); float L[3], st[3]; for (auto& v : L) v = rf(); for (auto& v : st) v = rf(); float* p = (float*)alloc(nv * 12 + 16); u32 k = mark_(); planes(p, nv, pred, 3, L, st); release_(k); u32* idx = (u32*)alloc(nt * 12); u32 h = 0, n = nt * 3; for (u32 i = 0; i < n; i++) { u32 c = rd[i] | rd[i + n] << 8; idx[i] = h - c; if (!c) h++; } rd += 2 * n; m = {p, idx, nt}; }
static void rlines(Lines& s) { u32 nl = r16(), np = r16(), pred = r8(); float L[3], st[3]; for (auto& v : L) v = rf(); for (auto& v : st) v = rf(); const u8* len = rd; rd += nl; const u8* wt = rd; rd += nl * 4; s.seg = (float*)alloc((np - nl) * 32); s.k.c = (double*)alloc((np - nl) * 8); u32 mk = mark_(); float* p = (float*)alloc(np * 12); planes(p, np, pred, 3, L, st);
  double acc = 0; u32 n = 0; for (u32 l = 0; l < nl; l++) { float w; memcpy(&w, wt + l * 4, 4); for (u32 i = 0; i + 1 < len[l]; i++, p += 3) { double x = (double)p[3] - p[0], y = (double)p[4] - p[1], z = (double)p[5] - p[2]; acc += d_sqrt(x * x + y * y + z * z) * w; s.k.c[n] = acc; float* q = s.seg + 8 * n++; q[0] = p[0]; q[1] = p[1]; q[2] = p[2]; q[4] = p[3]; q[5] = p[4]; q[6] = p[5]; } p += 3; } s.k.n = n; s.k.total = acc; s.k.finish(); release_(mk); }
extern "C" EXPORT(init) void init() { if (ready) return; ready = true; rd = CONST_BIN; for (auto& m : cm) rmesh(m); rlines(tLines); rlines(gLines); tips.n = r8(); tips.p = (float*)alloc(tips.n * 16); for (u32 i = 0; i < tips.n; i++) for (int k = 0; k < 3; k++) tips.p[i * 4 + k] = rf();
  surf(cRoof, cm[0], [](V3 p, V3 f) { return f.y < 0 ? 0.1 : p.z > -34.6 ? 1.0 : 0.55; }); surf(cRidge, cm[1], [](V3, V3) { return 1.0; }); surf(cCol, cm[2], [](V3, V3) { return 1.0; }); surf(cBurn, cm[3], [](V3 p, V3) { return p.y > QT_Y + 0.6 ? 2.0 : 0.6; }); surf(cSeat, cm[4], [](V3, V3 p) { return p.y > 0.5 ? 1.6 : 1.0; }); }
// 幾何：0 主殿、1 山門、2–5 療癒／記憶／未來／集體。指標指向同一塊 wasm 記憶體（pos 每頂點 3 float、尾端多留 4 bytes；idx u32）
extern "C" EXPORT(set_geo) void set_geo(u32 slot, const float* pos, const u32* idx, u32 nt) { init(); Mesh m{pos, idx, nt}; geo[slot] = m;
  if (slot == 0) surf(hallS, m, [](V3 p, V3 f) { double x = v_abs(p.x), v = p.z, y = p.y; return x < 2.6 && v < -37.9 && y > IO + 0.35 && y < IO + 6.4 ? (f.z < -0.6 ? 0.2 : 4.2) : y < IO + 0.05 ? (v > -29 ? 0.0 : 0.35) : x > 9.6 || v < AT_BACK + 0.2 ? 0.14 : v > AT_SILL - 0.3 && x < 4.3 ? 1.2 : v > AT_SILL - 0.3 ? 0.2 : y > 7.6 ? 0.16 : 1.7; });
  else if (slot == 1) surf(gateS, m, [](V3 a, V3 o) { return a.z < -1.2 || a.z > 7 || v_abs(a.x) > 10.8 || a.y < 0.02 || (a.z < 0.2 && a.y > 7.4 && o.z < 0) ? 0.0 : (a.y > 7.2 ? 3.0 : 1.0) * (o.z > 0.3 ? 1.4 : 0.6); });
  else { surf(isleS[slot - 2], m, [](V3 d, V3) { return d.y > 0.12 ? 3.4 : d.y > -0.2 ? 1.2 : 0.55; }); if (slot == 5) surf(togS, m, [](V3 f, V3) { return f.y > 1.05 && f.y < 2.7 && d_sqrt(f.x * f.x + f.z * f.z) < 0.68 ? 5.0 : 0.0; }); } }
extern "C" EXPORT(set_islands) void set_islands(const double* s) { for (int i = 0; i < 16; i++) ISL[i] = s[i]; }
extern "C" EXPORT(set_params) void set_params(const double* s) { for (int i = 0; i < 8; i++) PA[i] = s[i]; }
// 字點陣：j0()。rgba 是 getImageData().data
extern "C" EXPORT(set_bitmap) u32 set_bitmap(const u8* d, u32 w, u32 h, u16* out) { u32 n = 0; for (u32 y = 0; y < h; y += 2) for (u32 x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 120) { out[n * 2] = (u16)x; out[n * 2 + 1] = (u16)y; n++; } bmp = {n, w, h, out}; return n; }

// ---- 隊形 ----
template <class V> INL P4<V> f_gate(RV, u32 i) { if (i < 2) { V x = Ft(r, -0.97, 0.97) * V(OE_DOORHALF); V y = Ft(r, OE_BASE + 0.3, OE_BASE + OE_DOORH - 0.05); return {x, y, V(0.12), -Wt(r, 0.35, 1)}; } if (i < 8) return zero<V>(); V a = Ft(r, 1.5, 27); V x = Mt(r) * (V(3.5) + a * V(0.16)); V y = V(0.3) + V(6.5) * v_pow(r.u(), 1.5); return {x, y, a, Wt(r, 0.1, 0.8)}; }
template <class V> INL P4<V> f_court(RV, u32 i) { if (i < 3) { V x = V(GX) + Mt(r) * V(0.004); V y = V(GY + 0.02) + r.u() * V(0.05); V z = V(GZ) + Mt(r) * V(0.004); return {x, y, z, -Wt(r, 0.35, 1)}; } if (i % 10 < 8) return zero<V>(); V x = Mt(r) * V(5.0); V y = V(CT_Y + 0.4) + V(5.5) * v_pow(r.u(), 1.4); V z = Ft(r, -5, -26); return {x, y, z, Wt(r, 0.08, 0.6)}; }
template <class V> INL P4<V> f_drift(RV, u32 i) { V a = r.u(); V x = Mt(r) * (V(0.5) + V(1.8) * a); V y = V(3.2) + V(4.6 - 3.2) * a; y = y + Mt(r) * (V(0.35) + V(1.1 - 0.35) * a); V z = V(-15.5) + V(-36 + 15.5) * a; return {x, y, z, i ? Wt(r, 0.12, 0.85) : V(0.0)}; }
template <class V> INL P4<V> f_gateCloud(RV, u32 i) { if (i < 8) { P4<V> l = sample(gLines, r); l.w = Ft(r, 0.35, 1); return l; } if (i < 18) { P4<V> l = sample(gateS, r); l.w = l.w * Ft(r, 0.35, 1); return l; } if (i < 19) { V x = Mt(r) * V(9.0); V y = V(0.3) + r.u() * V(9.0); V z = Ft(r, 0, 16); return {x, y, z, Wt(r, 0.05, 0.4)}; } return zero<V>(); }
template <class V> INL P4<V> hazeIn(RV) { V x = Mt(r) * V(3.2); V y = V(IO + 0.3) + r.u() * V(4.6); V z = Ft(r, -29, -41); return {x, y, z, Wt(r, 0.05, 0.5)}; }
template <class V> INL P4<V> alongBeam(V d, V p, V f, V w) { return {V(BHX) - V(BOX) * f + V(BBX) * d + V(BWX) * p, V(BHY) - V(BOY) * f + V(BBY) * d + V(BWY) * p, V(BHZ) - V(BOZ) * f + V(BBZ) * d + V(BWZ) * p, w}; }
template <class V> INL P4<V> f_shaft(RV, u32 i) { if (i < 3) { V s, c; v_sincos(r.u() * V(ON), s, c); V m = V(i < 1 ? 0.52 : 0.6) * v_sqrt(r.u()); V f = i < 1 ? r.u() * V(BM) * V(0.55) : r.u() * V(BM); V w = i < 1 ? -Wt(r, 0.3, 1) : Wt(r, 0.2, 1); return alongBeam(c * m, s * m, f, w); } return i < 4 ? hazeIn(r) : zero<V>(); }
template <class V> INL P4<V> f_seat(RV, u32 i) { V s, c; if (i < 11) { P4<V> g = sample(cSeat, r); g.w = g.w * Ft(r, 0.3, 0.9); return g; } if (i < 14) { v_sincos(r.u() * V(ON), s, c); V m = V(1.045) + Mt(r) * V(0.014); return {c * m, V(IO + 3.21) + s * m, V(AT_BACK + 0.24), Ft(r, 0.25, 0.9)}; } if (i < 16) { v_sincos(r.u() * V(ON), s, c); V m = V(0.35) + V(0.9) * r.u(); V y = V(SEAT1 + 0.1) + r.u() * V(1.5); return {V(SEAT0) + c * m, y, V(SEAT2) + s * m * V(0.7), Wt(r, 0.15, 0.9)}; } return i < 17 ? hazeIn(r) : zero<V>(); }
template <class V> INL P4<V> f_temple(RV, u32 g) { if (g >= 95) { P4<V> m; m.x = Mt(r) * V(13.0); m.y = V(0.5) + r.u() * V(13.0); m.z = V(-32.0) + Mt(r) * V(10.0); V u = r.u(); m.w = V(0.5) * u * u; m.w = v_sel(v_lt(v_abs(m.x), V(1.4)), v_sel(v_lt(m.z, V(-39.4)), m.w * V(1.7), m.w), m.w); return m; }
  P4<V> m = g < 24 ? sample(tLines, r) : sample(g < 56 ? hallS : g < 80 ? cRoof : g < 86 ? cRidge : g < 94 ? cCol : cBurn, r); V k = Ft(r, 0.32, 1); V ax = v_abs(m.x); m.w = m.w * (k * v_sel(v_lt(ax, V(1.4)), v_sel(v_lt(m.z, V(-39.4)), V(1.7), V(1.0)), V(1.0))); m.w = v_sel(v_lt(V(-26.0), m.z), v_sel(v_lt(ax, V(2.5)), m.w * V(0.3), m.w), m.w);
  m.x = m.x + Mt(r) * V(0.012); m.y = m.y + Mt(r) * V(0.012); m.z = m.z + Mt(r) * V(0.012); return m; }
template <class V> static __attribute__((noinline)) P4<V> leafBall(RV, double d = 1) { V px, py, pz, s, c; tip_point(r.raw(), px, py, pz); v_sincos(r.u() * V(ON), s, c); V g = V(2.0) * r.u() - V(1.0); V m = V(0.98) * v_pow(r.u(), 1.0 / 3.0) * V(d); V v = v_sqrt(v_max(V(0.0), V(1.0) - g * g)); return {px + c * v * m, py + g * m * V(0.75) + V(0.12), pz + s * v * m, V(0.0)}; }
template <class V> INL P4<V> f_stars(RV, u32 i) { return i < 6 ? Fr(r) : zero<V>(); }
template <class V> INL P4<V> f_isles(RV, u32 p) { if (p < 3) { P4<V> a = place(ISL, leafBall(r)); a.w = Ft(r, 0.35, 1); return a; } if (p < 16) { u32 f = p & 3; P4<V> a = place(ISL + 4 * f, sample(isleS[f], r)); a.w = a.w * Ft(r, 0.3, 1); return a; } return p < 19 ? Fr(r, 0.8) : zero<V>(); }
template <class V> INL P4<V> f_heal(RV, u32 g) { if (g < 9) { P4<V> a = place(ISL, leafBall(r)); a.w = Ft(r, 0.22, 1); return a; } if (g < 12) { P4<V> a = place(ISL, leafBall(r, 1.05)); a.w = -Wt(r, 0.4, 1); return a; } if (g < 13) { V s, c; v_sincos(r.u() * V(ON), s, c); V v = V(3.6) * v_sqrt(r.u()); P4<V> a = place(ISL, P4<V>{c * v, V(0.05), s * v, V(0.0)}); a.w = Wt(r, 0.1, 0.6); return a; } return g < 17 ? Fr(r, 0.55) : zero<V>(); }
template <class V> INL P4<V> f_memory(RV, u32 p) { if (p < 3) { V s, c; v_sincos(r.u() * V(ON), s, c); V g = V(3.0) * v_sqrt(r.u()); V y = V(0.32) + V(2.6) * v_pow(r.u(), 1.7); P4<V> a = place(ISL + 4, P4<V>{c * g, y, s * g, V(0.0)}); a.w = Wt(r, 0.12, 0.9); return a; } return p < 10 ? Fr(r, 0.75) : zero<V>(); }
template <class V> INL P4<V> f_future(RV, u32 m) { const double* T = ISL + 8; P4<V> a; V s, c, s2, c2; if (m < 5) { V v = v_num(v_pick(r.raw(), 6), V(0.0)); V x = r.u(); v_sincos(v / V(6.0) * V(ON), s, c); v_sincos((v + V(1.0)) / V(6.0) * V(ON), s2, c2); V y = V(0.875) + r.u() * V(0.34); a = place(T, P4<V>{V(STX) + (s + (s2 - s) * x) * V(0.128), y, V(STZ) + (c + (c2 - c) * x) * V(0.128), V(0.0)}); a.w = Ft(r, 0.4, 1); return a; }
  if (m < 9) { V v = V(0.16) + V(0.75) * v_pow(r.u(), 2.2); v_sincos(r.u() * V(ON), s, c); V y = V(2.0) * r.u() - V(1.0); V q = v_sqrt(v_max(V(0.0), V(1.0) - y * y)); a = place(T, P4<V>{V(STX) + c * q * v, V(0.875 + 0.2) + y * v, V(STZ) + s * q * v, V(0.0)}); a.w = Wt(r, 0.12, 0.9); return a; }
  if (m < 13) { V k = r.u() * V(11.5); V x = V(-0.032) * k * k, z = V(3.35) + k * V(1.08); x = x + Mt(r) * V(0.25); V y = V(0.12) + V(0.18) * r.u(); z = z + Mt(r) * V(0.2); a = place(T, P4<V>{x, y, z, V(0.0)}); a.w = Wt(r, 0.08, 0.5); return a; } return m < 18 ? Fr(r, 0.75) : zero<V>(); }
template <class V> INL P4<V> f_together(RV, u32 m) { const double* T = ISL + 12; if (m < 11) { V v = v_ring(r.raw()); V x = V(1.15) + v * V(0.95) + Mt(r) * V(0.1); V s, c; v_sincos(r.u() * V(ON), s, c); V y = V(0.5) + V(0.1) * v_abs(Mt(r)) + v_sel(v_lt(V(4.1), x), V(-0.1), V(0.0)); P4<V> a = place(T, P4<V>{c * x, y, s * x, V(0.0)}); a.w = Ft(r, 0.1, 0.55); return a; } if (m < 13) { P4<V> a = place(T, sample(togS, r)); a.w = a.w * Ft(r, 0.2, 0.7); return a; } return m < 17 ? Fr(r, 0.6) : zero<V>(); }
// 使用者的字：PA = word { x, y, z, 寬, 高 }；ink／sunk { 寬, 高, 水面 y }
template <class V> INL void glyph(RV, V& x, V& y) { auto a = r.raw(); auto b = r.raw(); auto c = r.raw(); bmp_point(a, b, c, x, y); }
template <class V> INL P4<V> f_word(RV, u32 i) { if (i < 7) { V c, l; glyph(r, c, l); V z = V(PA[2]) + Mt(r) * V(0.012); return {V(PA[0]) + (c - V(0.5)) * V(PA[3]), V(PA[1]) + (V(0.5) - l) * V(PA[4]), z, Ft(r, 0.55, 1)}; } if (i < 8) { V x = V(PA[0]) + Mt(r) * V(0.8); V y = V(PA[1]) + Mt(r) * V(0.3); V z = V(PA[2]) + Mt(r) * V(0.4); return {x, y, z, Wt(r, 0.1, 0.7)}; } return zero<V>(); }
template <class V> INL P4<V> f_ink(RV, u32 u) { if (u < 10) { V d, p, y; glyph(r, d, p); d = (d - V(0.5)) * V(PA[0]); p = (p - V(0.5)) * V(PA[1]); if (u < 9) y = V(PA[2] + 0.035) + V(0.02) * r.u(); else { d = d + Mt(r) * V(0.2); V q = r.u(); y = V(PA[2] + 0.1) + V(0.6) * q * q; p = p + Mt(r) * V(0.2); } P4<V> a = place(ISL + 4, P4<V>{d, y, p, V(0.0)}); a.w = u < 9 ? Ft(r, 0.5, 1) : Wt(r, 0.15, 0.9); return a; } return u < 15 ? Fr(r, 0.7) : zero<V>(); }
template <class V> INL P4<V> f_sunk(RV, u32 u) { if (u < 10) { V d, p, s, c; glyph(r, d, p); d = (d - V(0.5)) * V(PA[0]); p = (p - V(0.5)) * V(PA[1]); V f = V(0.25) + V(3.6) * v_pow(r.u(), 0.8); v_sincos(r.u() * V(ON), s, c); V m = f * V(0.32) * r.u(); d = v_max(V(-2.5), v_min(V(2.5), d * V(1.05) + c * m)); p = v_max(V(-2.4), v_min(V(2.4), p * V(1.1) + s * m)); P4<V> a = place(ISL + 4, P4<V>{d, V(PA[2]) - f, p, V(0.0)}); a.w = Ft(r, 0.25, 0.9); return a; } return u < 15 ? Fr(r, 0.7) : zero<V>(); }

template <class F> static void run(u32 seed, u32 count, float* out, u32 P, F fn) {
#ifndef __wasm_simd128__
  Rng<double> r(seed); u32 j = 0; for (u32 l = 0; l < count; l++, out += 4) { P4<double> p = fn(r, j); if (++j == P) j = 0; out[0] = (float)p.x; out[1] = (float)p.y; out[2] = (float)p.z; out[3] = (float)p.w; }
#else // 亂數是計數器式的（狀態 = 種子 + n·STEP），每個週期抽的次數固定，所以四個週期可以同時算
  Rng<F4> t(wasm_i32x4_splat(0)); volatile float sink = 0; for (u32 j = 0; j < P; j++) sink = wasm_f32x4_extract_lane(fn(t, j).x.v, 0); (void)sink; u32 D = t.n * STEP; u32 groups = (count + 4 * P - 1) / (4 * P); v128_t base = wasm_i32x4_make((int)seed, (int)(seed + D), (int)(seed + 2 * D), (int)(seed + 3 * D)), jump = wasm_i32x4_splat((int)(4 * D));
  for (u32 g = 0; g < groups; g++) { Rng<F4> r(base); base = wasm_i32x4_add(base, jump); float* o = out + g * 16 * P; for (u32 j = 0; j < P; j++, o += 4) { P4<F4> p = fn(r, j); F4 a, b, c, d; t4(p.x.v, p.y.v, p.z.v, p.w.v, a, b, c, d); wasm_v128_store(o, a.v); wasm_v128_store(o + 4 * P, b.v); wasm_v128_store(o + 8 * P, c.v); wasm_v128_store(o + 12 * P, d.v); } }
#endif
}
#define F(n, P, f) case n: run(seed, count, out, P, [](auto& r, u32 i) __attribute__((always_inline)) { return f(r, i); }); break;
// out 需留到 ceil(count/(4·P))·4·P 點（P 最大 100，即最多多 399 點）
extern "C" EXPORT(build) void build(u32 id, u32 count, u32 seed, float* out) { init(); switch (id) {
  F(0, 10, f_gate) F(1, 20, f_court) F(2, 3, f_drift) F(3, 20, f_gateCloud) F(4, 20, f_shaft) F(5, 20, f_seat) F(6, 100, f_temple) F(7, 10, f_stars) F(8, 20, f_isles) F(9, 20, f_heal) F(10, 20, f_memory) F(11, 20, f_future) F(12, 20, f_together) F(13, 10, f_word) F(14, 20, f_ink) F(15, 20, f_sunk) } }
