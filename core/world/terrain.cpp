// 地形：256 公尺見方，1 公尺一格。資料檔只描述「哪裡要平、哪裡有路、哪裡有水」，形狀由這裡算。
#include "base.h"
#include "world.h"
float H[HN * HN], WL[HN * HN]; static u8 T[HN * HN * 4]; static u32 seed = 7;
static const Col GRASS = hex(0x6c7160), GRASS2 = hex(0x7d7d68), EARTH = hex(0x857a69), STONE = hex(0x8f877c), MUD = hex(0x5b5347), MOSS = hex(0x5c6454);
static float vnoise(float x, float z, u32 s) {
  i32 i = (i32)ffloor(x), j = (i32)ffloor(z); float a = x - i, b = z - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
  return mix(mix(rnd2(i, j, s), rnd2(i + 1, j, s), a), mix(rnd2(i, j + 1, s), rnd2(i + 1, j + 1, s), a), b);
}
static inline i32 at(i32 i, i32 j) { return j * HN + i; }
static inline void paint(i32 k, Col c, float a, float gloss = -1) {
  Col o = {T[k * 4] / 255.f, T[k * 4 + 1] / 255.f, T[k * 4 + 2] / 255.f}; o = mixc(o, c, clampf(a, 0, 1));
  T[k * 4] = (u8)(o.r * 255 + .5f); T[k * 4 + 1] = (u8)(o.g * 255 + .5f); T[k * 4 + 2] = (u8)(o.b * 255 + .5f); if (gloss >= 0) T[k * 4 + 3] = (u8)(gloss * 255);
}
API(world_reset) void world_reset(u32 s) {
  seed = s;
  for (i32 j = 0; j < HN; j++) for (i32 i = 0; i < HN; i++) {
    float x = i - HALF, z = j - HALF, d = fsqrt(x * x + (z + 6) * (z + 6)); i32 k = at(i, j);
    float n = (vnoise(x * .021f, z * .021f, s) - .5f) * 2.6f + (vnoise(x * .067f, z * .067f, s + 1) - .5f) * .8f + (vnoise(x * .23f, z * .23f, s + 2) - .5f) * .16f;
    float rim = sstep(98, 132, d); H[k] = n * sstep(30, 70, d) + rim * (13 + 7 * vnoise(x * .03f, z * .03f, s + 3)); WL[k] = -99;
    T[k * 4 + 3] = 0; T[k * 4] = T[k * 4 + 1] = T[k * 4 + 2] = 0;
    float g = vnoise(x * .11f, z * .11f, s + 5) * .7f + vnoise(x * .4f, z * .4f, s + 6) * .3f; paint(k, mixc(mixc(GRASS, GRASS2, g), MOSS, rim * .7f), 1);
    paint(k, EARTH, sstep(.62f, .8f, vnoise(x * .05f, z * .05f, s + 9)) * .5f);
  }
}
// 每種印章：f[0..7] 的意思寫在 core/world/README.md。數字不對就整筆不蓋，回 0
API(stamp) i32 stamp(i32 kind, const float* f) {
  for (int i = 0; i < 8; i++) if (!ok(f[i]) || fabs_(f[i]) > 1000) return 0;
  if (kind < 0 || kind > 6) return 0;
  float x0 = f[0], z0 = f[1];
  for (i32 j = 0; j < HN; j++) for (i32 i = 0; i < HN; i++) {
    float x = i - HALF, z = j - HALF; i32 k = at(i, j);
    if (kind == 0) {                                            // 坡：x z 半徑 高
      float d = fsqrt((x - x0) * (x - x0) + (z - z0) * (z - z0)); if (d < f[2]) { float t = 1 - d / f[2]; H[k] += f[3] * t * t * (3 - 2 * t); }
    } else if (kind == 1 || kind == 4) {                        // 平地 / 水田：x z 半寬 半深 角度 高 (1:軟邊 顏色)(4:行 列)
      float c = fcos(f[4]), s = fsin(f[4]), u = (x - x0) * c + (z - z0) * s, v = -(x - x0) * s + (z - z0) * c;
      float soft = kind == 1 ? maxf(f[6], .01f) : 5, e = maxf(fabs_(u) - f[2], fabs_(v) - f[3]);
      if (e < soft) {
        float a = 1 - sstep(0, soft, e); H[k] = mix(H[k], f[5], a);
        if (kind == 1) { if (f[7] > .5f) paint(k, f[7] < 1.5f ? EARTH : f[7] < 2.5f ? STONE : MOSS, a * .9f); }
        else if (e <= 0) {
          float cw = 2 * f[2] / maxf(1, f[6]), cd = 2 * f[3] / maxf(1, f[7]), p = (u + f[2]) / cw, q = (v + f[3]) / cd;
          float a1 = minf(p - ffloor(p), 1 - (p - ffloor(p))) * cw, b1 = minf(q - ffloor(q), 1 - (q - ffloor(q))) * cd, m = minf(a1, b1);
          float w = m - .85f; if (w > 0) { H[k] = f[5] - .42f * sstep(0, .5f, w); WL[k] = f[5] - .16f; paint(k, MUD, sstep(-.1f, .5f, w)); } else { H[k] = f[5] + .05f; paint(k, EARTH, .5f); }
        }
      }
    } else if (kind == 2 || kind == 3) {                        // 路 / 溪：x0 z0 x1 z1 寬 (2:石或土 平整)(3:深 水面)
      float dx = f[2] - x0, dz = f[3] - z0, l2 = dx * dx + dz * dz, t = l2 > 0 ? clampf(((x - x0) * dx + (z - z0) * dz) / l2, 0, 1) : 0;
      float px = x - (x0 + dx * t), pz = z - (z0 + dz * t), d = fsqrt(px * px + pz * pz), w = f[4] * .5f;
      if (kind == 2) { float wob = (vnoise(x * .5f, z * .5f, 31) - .5f) * .7f, a = 1 - sstep(w - .3f, w + .9f, d + wob); if (a > 0) { paint(k, f[5] > .5f ? STONE : EARTH, a * .85f); H[k] -= .05f * a; } }
      else { float wob = (vnoise(x * .16f, z * .16f, 33) - .5f) * 1.6f; d += wob; float bank = 1 - sstep(w, w + 5, d); H[k] = mix(H[k], minf(H[k], f[6] + .25f), bank * .9f);
        if (d < w + 1.2f) { float b = 1 - sstep(w * .35f, w + 1.2f, d); H[k] = minf(H[k], f[6] + .3f - (f[5] + .3f) * b); WL[k] = f[6]; paint(k, MUD, b); } }
    } else {                                                    // 池 / 圓平地：x z 半徑 (5:深 水面)(6:高 軟邊 顏色)
      float d = fsqrt((x - x0) * (x - x0) + (z - z0) * (z - z0));
      if (kind == 5) { float r = f[2] + (vnoise(x * .3f, z * .3f, 35) - .5f) * 1.2f; if (d < r + 4) { H[k] = mix(H[k], f[4] + .18f, 1 - sstep(r, r + 4, d)); if (d < r) { float b = sstep(0, 2.5f, r - d); H[k] = f[4] + .18f - (f[3] + .18f) * b; WL[k] = f[4]; paint(k, MUD, b); } } }
      else { float a = 1 - sstep(f[2], f[2] + maxf(f[4], .01f), d); H[k] = mix(H[k], f[3], a); if (f[5] > .5f) paint(k, f[5] < 1.5f ? EARTH : f[5] < 2.5f ? STONE : MOSS, a * .9f); }
    }
  }
  return 1;
}
API(ground) float ground(float x, float z) {
  x = clampf(x + HALF, 0, HN - 1.001f); z = clampf(z + HALF, 0, HN - 1.001f); i32 i = (i32)x, j = (i32)z; float a = x - i, b = z - j; i32 k = at(i, j);
  return mix(mix(H[k], H[k + 1], a), mix(H[k + HN], H[k + HN + 1], a), b);
}
API(water_at) float water_at(float x, float z) { i32 i = (i32)clampf(x + HALF + .5f, 0, HN - 1), j = (i32)clampf(z + HALF + .5f, 0, HN - 1); return WL[at(i, j)]; }
static V3 nrm(i32 i, i32 j) { i32 a = i ? i - 1 : 0, b = i < HN - 1 ? i + 1 : i, c = j ? j - 1 : 0, d = j < HN - 1 ? j + 1 : j; return norm({(H[at(a, j)] - H[at(b, j)]) / (b - a), 1, (H[at(i, c)] - H[at(i, d)]) / (d - c)}); }
// 一塊 32 公尺的地。step 1/2/4 是粗細；四周往下折一圈，遠近兩塊接起來不會有縫
API(chunk) i32 chunk(i32 cx, i32 cz, i32 step) {
  M.clear(); if (cx < 0 || cz < 0 || cx >= CHUNKS || cz >= CHUNKS || (step != 1 && step != 2 && step != 4)) return 0;
  i32 n = 32 / step + 1, i0 = cx * 32, j0 = cz * 32; const Col white = {1, 1, 1}; (void)white;
  for (i32 b = -1; b <= n; b++) for (i32 a = -1; a <= n; a++) {
    i32 ca = clampi(a, 0, n - 1), cb = clampi(b, 0, n - 1), i = i0 + ca * step, j = j0 + cb * step, k = at(i, j); bool sk = a != ca || b != cb;
    V3 N = nrm(i, j); float curv = 0; if (i > 1 && j > 1 && i < HN - 2 && j < HN - 2) curv = (H[k - 2] + H[k + 2] + H[k - 2 * HN] + H[k + 2 * HN]) * .25f - H[k];
    Col c = {T[k * 4] / 255.f, T[k * 4 + 1] / 255.f, T[k * 4 + 2] / 255.f}; float ao = clampf(.74f - curv * .34f, .42f, .82f) * (.75f + .25f * N.y);
    M.v({(float)i - HALF, H[k] - (sk ? .6f * step : 0), (float)j - HALF}, N, c, 0, ao, 0);
  }
  i32 w = n + 2; for (i32 b = 0; b < w - 1; b++) for (i32 a = 0; a < w - 1; a++) { u32 p = b * w + a; if ((a + b) & 1) { M.t(p, p + w, p + 1); M.t(p + 1, p + w, p + w + 1); } else { M.t(p, p + w, p + w + 1); M.t(p, p + w + 1, p + 1); } }
  return (i32)M.nv;
}
// 全部的水面。tint.r = 深度，岸邊會變淡
API(water_mesh) i32 water_mesh() {
  M.clear();
  for (i32 j = 0; j < HN - 1; j++) for (i32 i = 0; i < HN - 1; i++) {
    float w = -99, lo = 1e9; i32 q[4] = {at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)};
    for (i32 k : q) { w = maxf(w, WL[k]); lo = minf(lo, H[k]); }
    if (w < -50 || lo > w) continue;
    u32 b = M.nv; float X[4] = {0, 0, 1, 1}, Z[4] = {0, 1, 1, 0};
    for (i32 v = 0; v < 4; v++) { float d = clampf((w - H[q[v]]) * 1.6f, 0, 1); M.v({i + X[v] - HALF, w, j + Z[v] - HALF}, {0, 1, 0}, {d, d, d}, 1, 1, 0); }
    M.t(b, b + 1, b + 2); M.t(b, b + 2, b + 3);
  }
  return (i32)M.nv;
}
// 種草、種稻的位置。kind 0 草、1 稻、2 蘆葦；out 每筆 x y z 大小
API(scatter) i32 scatter(i32 cx, i32 cz, i32 kind, float* out, i32 cap) {
  if (cx < 0 || cz < 0 || cx >= CHUNKS || cz >= CHUNKS) return 0;
  i32 n = 0; float sp = kind == 1 ? .46f : kind == 0 ? .62f : 1.1f; i32 m = (i32)(32 / sp);
  for (i32 b = 0; b < m; b++) for (i32 a = 0; a < m; a++) {
    i32 gx = cx * m + a, gz = cz * m + b; float jx = kind == 1 ? .12f : .95f, x = cx * 32 - HALF + (a + .5f + (rnd2(gx, gz, 71 + kind) - .5f) * jx) * sp, z = cz * 32 - HALF + (b + .5f + (rnd2(gx, gz, 81 + kind) - .5f) * jx) * sp;
    float h = ground(x, z), w = water_at(x, z), s = .7f + .6f * rnd2(gx, gz, 91);
    i32 k = at(clampi((i32)(x + HALF + .5f), 0, HN - 1), clampi((i32)(z + HALF + .5f), 0, HN - 1)); float g = T[k * 4 + 1] - T[k * 4];     // 偏綠的地方才長草
    if (kind == 0) { if (w > -50 || g < 1 || rnd2(gx, gz, 95) > .08f + g * .045f + .75f * sstep(.42f, .7f, vnoise(x * .16f, z * .16f, 77)) || nav_blocked(x, z) == 2) continue; }
    else if (kind == 1) { if (w < -50 || w - h < .18f || w - h > .4f || z > 45) continue; }
    else { if (w < -50 || fabs_(w - h) > .16f || w > -.3f || rnd2(gx, gz, 97) > .5f) continue; }
    if (n >= cap) return n;
    out[n * 4] = x; out[n * 4 + 1] = h; out[n * 4 + 2] = z; out[n * 4 + 3] = s; n++;
  }
  return n;
}
