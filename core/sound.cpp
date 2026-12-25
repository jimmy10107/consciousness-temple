// 音色合成的重活：殘響、噪聲、琴聲、敲擊聲。沒有音檔，全部當場算。
// 原本的 JS 每個取樣點都呼叫 exp/sin；這裡改成遞推，一個點只剩幾次乘加。
#include "yspk.h"
#define X(n) extern "C" __attribute__((export_name(n)))
struct Rnd { u32 e; inline double next() { e += 1831565813u; u32 n = e; n = (n ^ (n >> 15)) * (n | 1u); n ^= n + (n ^ (n >> 7)) * (n | 61u); return (double)(n ^ (n >> 14)) * (1.0 / 4294967296.0); } };

// 殘響：衰減的噪聲，越後面越暗。p 每 256 點一格，由 JS 先算好
X("reverb") void reverb(float* l, u32 n, u32 a, double kE, double kB, const float* p, u32 seed, double g) {
  Rnd r{seed}; double h = 0, u = 0, d = 0, E = 1, B = 1, f = 0, c = 0;
  for (u32 v = 0; v < a; v++) l[v] = 0;
  for (u32 v = a; v < n; v++) {
    if (!((v - a) & 255)) c = p[(v - a) >> 8];
    double y = r.next() * 2 - 1; h += c * (y - h); u += c * (h - u); d += 0.012 * (u - d);
    double t = (double)(n - v) / n * 6; double o = (u - d) * E * (1 - B) * (t < 1 ? t : 1);
    l[v] = (float)o; f += o * o; E *= kE; B *= kB;
  }
  double m = __builtin_sqrt(g / (f > 1e-12 ? f : 1e-12)); for (u32 v = 0; v < n; v++) l[v] = (float)(l[v] * m);
}
// 可以無縫循環的粉紅噪聲與棕噪聲
X("noise") void noise(float* o, float* l, u32 s, u32 a, u32 brown, u32 seed, double cd, double sd) {
  Rnd r{seed}; u32 n = s + a;
  if (brown) { double p = 0; for (u32 f = 0; f < n; f++) { p = p * 0.9965 + (r.next() * 2 - 1) * 0.09; l[f] = (float)p; } }
  else { double p = 0, f = 0, g = 0; for (u32 m = 0; m < n; m++) { double v = r.next() * 2 - 1; p = 0.99765 * p + v * 0.099046; f = 0.963 * f + v * 0.2965164; g = 0.57 * g + v * 1.0526913; l[m] = (float)(p + f + g + v * 0.1848); } }
  double h = 0, c = 1, z = 0;
  for (u32 p = 0; p < s; p++) { double f = l[p]; if (p < a) { f = f * z + l[s + p] * c; double t = c * cd - z * sd; z = z * cd + c * sd; c = t; } o[p] = (float)f; h += f * f; }
  double d = 0.2 / __builtin_sqrt(h / s); for (u32 p = 0; p < s; p++) o[p] = (float)(o[p] * d);
}
X("zero") void zero(float* o, u32 n) { __builtin_memset(o, 0, n * 4); }
// 琴聲的一個泛音，疊加上去
X("tone") void tone(float* x, u32 n, double q, double s1, double s2, double env, double d) {
  for (u32 i = 0; i < n; i++) { double s = q * s1 - s2; s2 = s1; s1 = s; x[i] += (float)(s * env); env *= d; }
}
// 敲擊聲的一個共振
X("partial") void partial(float* x, u32 n, double c, double s, double kE, double kA, double g) {
  double a = c, b = s, E = g, A = 1;                         // 第一點的相位是一步
  for (u32 i = 0; i < n; i++) { x[i] = (float)(b * E * (1 - A)); double t = a * c - b * s; b = b * c + a * s; a = t; E *= kE; A *= kA; }
}
// 噪聲過一串二階濾波器（火柴、門軸、衣服摩擦聲都是它）
X("hiss") void hiss(float* o, u32 n, u32 seed, const double* k, u32 nf) {
  Rnd r{seed}; double p[4] = {}, f[4] = {}, g[4] = {}, m[4] = {};
  for (u32 i = 0; i < n; i++) {
    double v = r.next() * 2 - 1;
    for (u32 j = 0; j < nf; j++) { const double* c = k + j * 5; double x = c[0] * v + c[1] * p[j] + c[2] * f[j] - c[3] * g[j] - c[4] * m[j]; f[j] = p[j]; p[j] = v; m[j] = g[j]; g[j] = x; v = x; }
    o[i] = (float)v;
  }
}
// 收尾：去直流、頭尾淡入淡出，回傳最大值
X("polish") double polish(float* s, u32 n, const double* c, u32 head, u32 tail) {
  double p = 0, f = 0, g = 0, m = 0, mx = 0;
  for (u32 i = 0; i < n; i++) {
    double v = s[i], x = c[0] * v + c[1] * p + c[2] * f - c[3] * g - c[4] * m; f = p; p = v; m = g; g = x;
    if (i < head) x *= (double)i / head; u32 u = n - 1 - i; if (u < tail) x *= (double)u / tail;
    s[i] = (float)x; double a = x < 0 ? -x : x; if (a > mx) mx = a;
  }
  return mx;
}
