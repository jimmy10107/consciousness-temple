// 走路：半公尺一格。算得出哪裡能站、多高、怎麼繞過去。自己蓋的樓梯也走得上去。
#include "world.h"
static float NH[NN * NN]; static u8 NB[NN * NN], SB[NN * NN];           // 站的高度；0 可走 1 擋住 2 被建物或樹擋住
static float G[NN * NN]; static u8 from[NN * NN]; static u16 gen[NN * NN]; static u16 cur = 0;
static const float STEP = .56f;
static inline i32 cell(float v) { return (i32)clampf((v + HALF) * 2, 0, NN - 1); }
static inline float mid(i32 c) { return (c + .5f) * .5f - HALF; }
API(nav_bake) void nav_bake() {
  for (i32 j = 0; j < NN; j++) for (i32 i = 0; i < NN; i++) {
    float x = mid(i), z = mid(j), h = ground(x, z), w = water_at(x, z), dx = ground(x + .5f, z) - ground(x - .5f, z), dz = ground(x, z + .5f) - ground(x, z - .5f);
    NH[j * NN + i] = h; SB[j * NN + i] = (w > h + .1f || dx * dx + dz * dz > .72f) ? 1 : 0; NB[j * NN + i] = SB[j * NN + i];
  }
}
API(nav_box) void nav_box(float x, float z, float hw, float hd, i32 on, float level) {   // on=1 擋住；0 清開並設定高度
  if (!ok(x) || !ok(z) || !ok(hw) || !ok(hd) || !ok(level)) return;
  for (i32 j = cell(z - hd); j <= cell(z + hd); j++) for (i32 i = cell(x - hw); i <= cell(x + hw); i++) { i32 k = j * NN + i; SB[k] = NB[k] = on ? 2 : 0; if (!on) NH[k] = level; }
}
API(nav_blocked) i32 nav_blocked(float x, float z) { return NB[cell(z) * NN + cell(x)]; }
API(stand) float stand(float x, float z) { i32 k = cell(z) * NN + cell(x); float g = ground(x, z), h = NH[k]; return fabs_(h - g) < .3f && SB[k] != 2 ? maxf(g, h - .12f) : h; }
void nav_plot(const Plot& P) {
  for (i32 c = 0; c < PS * PS; c++) {
    u64 m = P.occ[c]; i32 s = 0;
    for (;;) {                                    // 從地面往上找：頭頂要留 1.75 公尺
      i32 t = s; while (t < PH && !(m >> t & 1)) t++;
      if (t >= PH || t - s >= 7) break;
      while (t < PH && (m >> t & 1)) t++;
      s = t; if (s >= PH) break;
    }
    float x = P.ox + c % PS, z = P.oz + c / PS;
    for (i32 q = 0; q < 4; q++) { i32 k = cell(z + .25f + .5f * (q >> 1)) * NN + cell(x + .25f + .5f * (q & 1)); if (!P.yard && !s) { NH[k] = ground(x + .25f + .5f * (q & 1), z + .25f + .5f * (q >> 1)); NB[k] = SB[k]; } else { NH[k] = P.oy + s * .25f; NB[k] = s >= PH ? 2 : 0; } }
  }
}
static inline bool pass(i32 a, i32 b) { return NB[b] == 0 && fabs_(NH[a] - NH[b]) <= STEP; }
static bool sees(float x0, float z0, float x1, float z1) {
  float dx = x1 - x0, dz = z1 - z0, l = fsqrt(dx * dx + dz * dz); i32 n = (i32)(l / .16f) + 1, pk = -1; float px = l > 0 ? -dz / l * .3f : 0, pz = l > 0 ? dx / l * .3f : 0;
  for (i32 s = -1; s <= 1; s++) { pk = -1; for (i32 i = 0; i <= n; i++) { float t = (float)i / n; i32 k = cell(z0 + dz * t + pz * s) * NN + cell(x0 + dx * t + px * s); if (pk >= 0 && k != pk && !pass(pk, k)) return false; if (NB[k] && i && i < n) return false; pk = k; } }
  return true;
}
static u32 heap[1 << 16]; static float hf[1 << 16]; static i32 hn;
static void push(u32 k, float f) { if (hn >= (1 << 16) - 1) return; i32 i = hn++; while (i) { i32 p = (i - 1) >> 1; if (hf[p] <= f) break; heap[i] = heap[p]; hf[i] = hf[p]; i = p; } heap[i] = k; hf[i] = f; }
static u32 pop() { u32 r = heap[0]; u32 k = heap[--hn]; float f = hf[hn]; i32 i = 0; for (;;) { i32 c = i * 2 + 1; if (c >= hn) break; if (c + 1 < hn && hf[c + 1] < hf[c]) c++; if (hf[c] >= f) break; heap[i] = heap[c]; hf[i] = hf[c]; i = c; } heap[i] = k; hf[i] = f; return r; }
static u32 trail[4096];
// 回傳轉折點數量，out 是 x z x z …。走不到就走到最近的地方；完全動不了回 0
API(path) i32 path(float x0, float z0, float x1, float z1, float* out, i32 cap) {
  if (!ok(x0) || !ok(z0) || !ok(x1) || !ok(z1) || cap < 1) return 0;
  i32 si = cell(x0), sj = cell(z0), ti = cell(x1), tj = cell(z1); u32 s = sj * NN + si, t = tj * NN + ti;
  if (!NB[t] && sees(x0, z0, x1, z1)) { out[0] = x1; out[1] = z1; return 1; }
  if (++cur == 0) { memset(gen, 0, sizeof gen); cur = 1; }
  static const i32 DX[8] = {1, -1, 0, 0, 1, 1, -1, -1}, DZ[8] = {0, 0, 1, -1, 1, -1, 1, -1}; const float D2 = 1.4142f;
  auto est = [&](i32 i, i32 j) { float a = fabs_((float)(i - ti)), b = fabs_((float)(j - tj)); return a > b ? a + (D2 - 1) * b : b + (D2 - 1) * a; };
  hn = 0; G[s] = 0; gen[s] = cur; from[s] = 255; push(s, est(si, sj)); u32 best = s; float bh = est(si, sj); i32 left = 90000;
  while (hn && left--) {
    u32 k = pop(); i32 i = k % NN, j = k / NN; float h = est(i, j); if (h < bh) { bh = h; best = k; } if (k == t) break;
    for (i32 d = 0; d < 8; d++) {
      i32 a = i + DX[d], b = j + DZ[d]; if (a < 1 || b < 1 || a >= NN - 1 || b >= NN - 1) continue; u32 q = b * NN + a;
      if (!pass(k, q) || (d > 3 && (!pass(k, j * NN + a) || !pass(k, b * NN + i)))) continue;
      float g = G[k] + (d > 3 ? D2 : 1) + ((NB[q + 1] | NB[q - 1] | NB[q + NN] | NB[q - NN]) ? .9f : 0);
      if (gen[q] == cur && G[q] <= g) continue; gen[q] = cur; G[q] = g; from[q] = (u8)d; push(q, g + est(a, b));
    }
  }
  if (best == s) return 0;
  i32 n = 0; for (u32 k = best; k != s && n < 4096;) { trail[n++] = k; u8 d = from[k]; k = (u32)((i32)k - DZ[d] * NN - DX[d]); }
  i32 m = 0; float x = x0, z = z0; i32 i = n - 1;            // 拉直：看得到多遠就直走多遠
  while (i >= 0 && m < cap) { i32 k = i, lo = i - 160 < 0 ? 0 : i - 160; for (i32 q = lo; q < i; q += (i - q > 24 ? 6 : 1)) if (sees(x, z, mid(trail[q] % NN), mid(trail[q] / NN))) { k = q; break; } x = mid(trail[k] % NN); z = mid(trail[k] / NN); out[m * 2] = x; out[m * 2 + 1] = z; m++; i = k - 1; }
  return m;
}
// 鍵盤或按住往前走：撞到東西就貼著滑過去
API(slide) i32 slide(float x, float z, float dx, float dz, float* out) {
  if (!ok(x) || !ok(z) || !ok(dx) || !ok(dz)) return 0;
  auto free_ = [&](float a, float b) { i32 c = cell(z) * NN + cell(x); const float r = .26f; const float O[4][2] = {{r, 0}, {-r, 0}, {0, r}, {0, -r}}; for (auto& o : O) { i32 k = cell(b + o[1]) * NN + cell(a + o[0]); if (k != c && !(NB[k] == 0 && fabs_(NH[k] - NH[c]) <= STEP)) return false; } return true; };
  if (free_(x + dx, z + dz)) { out[0] = x + dx; out[1] = z + dz; return 1; }
  if (fabs_(dx) > 1e-4f && free_(x + dx, z)) { out[0] = x + dx; out[1] = z; return 1; }
  if (fabs_(dz) > 1e-4f && free_(x, z + dz)) { out[0] = x; out[1] = z + dz; return 1; }
  out[0] = x; out[1] = z; return 0;
}
