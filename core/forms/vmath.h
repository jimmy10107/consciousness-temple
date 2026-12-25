// 兩種數值型別：double（純量，結果與 V8 差在最後一位）與 F4（f32x4，四點一起算）。同一份隊形程式套兩種型別。
// 大函式不強制內聯：程式碼 163 KB → 62 KB，冷啟動反而比較快（見 README）
#pragma once
#include <stdint.h>
typedef uint32_t u32; typedef uint16_t u16; typedef uint8_t u8;
#define INL static inline __attribute__((always_inline))
constexpr double ON = 6.28319, P32 = 1.0 / 4294967296.0; constexpr u32 STEP = 1831565813u;

// ---- 純量 double：fdlibm 的係數，參數範圍只到幾十，不需要大角度化簡 ----
INL double d_sqrt(double x) { return __builtin_sqrt(x); }
INL double k_sin(double x) { double z = x * x, w = z * z; double r = 8.33333333332248946124e-03 + z * (-1.98412698298579493134e-04 + z * 2.75573137070700676789e-06) + z * w * (-2.50507602534068634195e-08 + z * 1.58969099521155010221e-10); return x + z * x * (-1.66666666666666324348e-01 + z * r); }
INL double k_cos(double x) { double z = x * x, w = z * z; double r = z * (4.16666666666666019037e-02 + z * (-1.38888888888741095749e-03 + z * 2.48015872894767294178e-05)) + w * w * (-2.75573143513906633035e-07 + z * (2.08757232129817482790e-09 + z * -1.13596475577881948265e-11)); double hz = 0.5 * z, q = 1.0 - hz; return q + (((1.0 - q) - hz) + z * r); }
INL void v_sincos(double x, double& s, double& c) { double n = __builtin_nearbyint(x * 6.36619772367581382433e-01); double r = (x - n * 1.57079632673412561417e+00) - n * 6.07710050650619224932e-11; int q = (int)n & 3; double a = k_sin(r), b = k_cos(r); s = q == 0 ? a : q == 1 ? b : q == 2 ? -a : -b; c = q == 0 ? b : q == 1 ? -a : q == 2 ? -b : a; }
union DU { double d; uint64_t u; };
INL double v_log(double x) { DU t{x}; int k = (int)(t.u >> 52) - 1023; u32 hx = (u32)(t.u >> 32) & 0xfffff; u32 i = (hx + 0x95f64) & 0x100000; t.u = (t.u & 0xffffffffull) | ((uint64_t)(hx | (i ^ 0x3ff00000)) << 32); k += (int)(i >> 20); double f = t.d - 1.0, s = f / (2.0 + f), z = s * s, w = z * z, dk = k; double t1 = w * (3.999999999940941908e-01 + w * (2.222219843214978396e-01 + w * 1.531383769920937332e-01)), t2 = z * (6.666666666666735130e-01 + w * (2.857142874366239149e-01 + w * (1.818357216161805012e-01 + w * 1.479819860511658591e-01))); double R = t2 + t1, h = 0.5 * f * f; return dk * 6.93147180369123816490e-01 - ((h - (s * (h + R) + dk * 1.90821492927058770002e-10)) - f); }
INL double v_exp(double x) { if (x < -745) return 0; double k = __builtin_nearbyint(x * 1.44269504088896338700e+00); double hi = x - k * 6.93147180369123816490e-01, lo = k * 1.90821492927058770002e-10, r = hi - lo, t = r * r; double c = r - t * (1.66666666666666019037e-01 + t * (-2.77777777770155933842e-03 + t * (6.61375632143793436117e-05 + t * (-1.65339022054652515390e-06 + t * 4.13813679705723846039e-08)))); double y = 1.0 - ((lo - (r * c) / (2.0 - c)) - hi); DU s; s.u = (uint64_t)((int64_t)k + 1023) << 52; return y * s.d; }
INL double v_pow(double x, double y) { return x <= 0 ? 0 : v_exp(y * v_log(x)); }
INL double v_sqrt(double x) { return d_sqrt(x); }
INL double v_abs(double x) { return __builtin_fabs(x); }
INL double v_min(double a, double b) { return a < b ? a : b; }
INL double v_max(double a, double b) { return a > b ? a : b; }
INL bool v_lt(double a, double b) { return a < b; }
INL double v_sel(bool m, double a, double b) { return m ? a : b; }
INL u32 mix(u32 e) { u32 t = (e ^ (e >> 15)) * (e | 1); t ^= t + (t ^ (t >> 7)) * (t | 61); return t ^ (t >> 14); }

template <class V> struct Rng;
template <> struct Rng<double> {
  u32 e; u32 n = 0; explicit Rng(u32 s) : e(s) {}
  inline __attribute__((always_inline)) u32 raw() { e += STEP; n++; return mix(e); }
  inline __attribute__((always_inline)) double u() { return raw() * P32; }
};
INL double v_u(u32 r) { return r * P32; }
INL double v_gauss1(u32 r) { return 1 - r * P32 * 0.9999; }

#ifdef __wasm_simd128__
#include <wasm_simd128.h>
struct F4 { v128_t v; F4() {} F4(v128_t x) : v(x) {} F4(double x) : v(wasm_f32x4_splat((float)x)) {} };
struct U4 { v128_t v; };
INL F4 operator+(F4 a, F4 b) { return wasm_f32x4_add(a.v, b.v); }
INL F4 operator-(F4 a, F4 b) { return wasm_f32x4_sub(a.v, b.v); }
INL F4 operator*(F4 a, F4 b) { return wasm_f32x4_mul(a.v, b.v); }
INL F4 operator/(F4 a, F4 b) { return wasm_f32x4_div(a.v, b.v); }
INL F4 operator-(F4 a) { return wasm_f32x4_neg(a.v); }
INL F4 v_sqrt(F4 a) { return wasm_f32x4_sqrt(a.v); }
INL F4 v_abs(F4 a) { return wasm_f32x4_abs(a.v); }
INL F4 v_min(F4 a, F4 b) { return wasm_f32x4_pmin(a.v, b.v); }
INL F4 v_max(F4 a, F4 b) { return wasm_f32x4_pmax(a.v, b.v); }
INL v128_t v_lt(F4 a, F4 b) { return wasm_f32x4_lt(a.v, b.v); }
INL F4 v_sel(v128_t m, F4 a, F4 b) { return wasm_v128_bitselect(a.v, b.v, m); }
INL F4 v_u(U4 r) { return F4(wasm_f32x4_convert_i32x4(wasm_u32x4_shr(r.v, 1))) * F4(1.0 / 2147483648.0); }
// 1 − r·0.9999：先在整數裡取補數，靠近 0 的那端才不會掉精度
INL F4 v_gauss1(U4 r) { v128_t c = wasm_i32x4_sub(wasm_i32x4_splat(0), r.v); /* 2^32 − r（r=0 時回繞成 0，機率 2^-32） */ return F4(wasm_f32x4_convert_u32x4(c)) * F4(P32 * 0.9999) + F4(0.0001); }
static __attribute__((noinline)) void v_sincos(F4 x, F4& s, F4& c) {
  v128_t n = wasm_f32x4_nearest(wasm_f32x4_mul(x.v, wasm_f32x4_splat(0.636619772f))); F4 r = x - F4(n) * F4(1.5703125) - F4(n) * F4(4.837512969970703125e-4) - F4(n) * F4(7.549789948768648e-8);
  F4 z = r * r; F4 a = r + r * z * (F4(-1.6666654611e-1) + z * (F4(8.3321608736e-3) + z * F4(-1.9515295891e-4))); F4 b = F4(1.0) - F4(0.5) * z + z * z * (F4(4.166664568298827e-2) + z * (F4(-1.388731625493765e-3) + z * F4(2.443315711809948e-5)));
  v128_t q = wasm_i32x4_trunc_sat_f32x4(n), odd = wasm_i32x4_ne(wasm_v128_and(q, wasm_i32x4_splat(1)), wasm_i32x4_splat(0)); F4 ss = v_sel(odd, b, a), cc = v_sel(odd, a, b);
  v128_t sg = wasm_i32x4_shl(wasm_v128_and(q, wasm_i32x4_splat(2)), 30), cg = wasm_i32x4_shl(wasm_v128_and(wasm_i32x4_add(q, wasm_i32x4_splat(1)), wasm_i32x4_splat(2)), 30); s = F4(wasm_v128_xor(ss.v, sg)); c = F4(wasm_v128_xor(cc.v, cg)); }
INL F4 v_log(F4 x) { v128_t i = x.v; v128_t e = wasm_i32x4_sub(wasm_u32x4_shr(i, 23), wasm_i32x4_splat(126)); F4 m(wasm_v128_or(wasm_v128_and(i, wasm_i32x4_splat(0x7fffff)), wasm_i32x4_splat(0x3f000000))); v128_t lt = v_lt(m, F4(0.707106781186547524)); F4 ef(wasm_f32x4_convert_i32x4(wasm_i32x4_add(e, lt))); F4 f = m - F4(1.0) + F4(wasm_v128_and(m.v, lt)); F4 z = f * f;
  F4 y = f * (f * (f * (f * (f * (f * (f * (f * F4(7.0376836292e-2) + F4(-1.1514610310e-1)) + F4(1.1676998740e-1)) + F4(-1.2420140846e-1)) + F4(1.4249322787e-1)) + F4(-1.6668057665e-1)) + F4(2.0000714765e-1)) + F4(-2.4999993993e-1)) + F4(3.3333331174e-1);
  y = y * f * z + ef * F4(-2.12194440e-4) - F4(0.5) * z; return f + y + ef * F4(0.693359375); }
INL F4 v_exp(F4 x) { x = v_max(x, F4(-87.0)); v128_t n = wasm_f32x4_nearest((x * F4(1.44269504088896341)).v); F4 r = x - F4(n) * F4(0.693359375) + F4(n) * F4(2.12194440e-4); F4 z = r * r; F4 y = ((((F4(1.9875691500e-4) * r + F4(1.3981999507e-3)) * r + F4(8.3334519073e-3)) * r + F4(4.1665795894e-2)) * r + F4(1.6666665459e-1)) * r + F4(5.0000001201e-1); y = y * z + r + F4(1.0); return F4(wasm_i32x4_add(y.v, wasm_i32x4_shl(wasm_i32x4_trunc_sat_f32x4(n), 23))); }
static __attribute__((noinline)) F4 v_pow(F4 x, double y) { return v_exp(v_log(v_max(x, F4(1e-30))) * F4(y)); }
template <> struct Rng<F4> {
  v128_t e; u32 n = 0; explicit Rng(v128_t s) : e(s) {}
  inline __attribute__((always_inline)) U4 raw() { e = wasm_i32x4_add(e, wasm_i32x4_splat((int)STEP)); n++; v128_t t = wasm_i32x4_mul(wasm_v128_xor(e, wasm_u32x4_shr(e, 15)), wasm_v128_or(e, wasm_i32x4_splat(1))); t = wasm_v128_xor(t, wasm_i32x4_add(t, wasm_i32x4_mul(wasm_v128_xor(t, wasm_u32x4_shr(t, 7)), wasm_v128_or(t, wasm_i32x4_splat(61))))); return U4{wasm_v128_xor(t, wasm_u32x4_shr(t, 14))}; }
  inline __attribute__((always_inline)) F4 u() { return v_u(raw()); }
};
#endif
