// 一塊 24x24 的地：放零件、拿掉零件、算光、長成網格、壓成一小段文字。
#include "world.h"
Mesh M; Plot plots[PLOTS];
// 編號一旦給出去就不能改：別人存的作品靠它讀回來
const Def DEFS[] = {
  {1,1,1,AO},{1,1,2,AO},{1,1,4,AO},{1,1,4,AO},{1,1,8,AO},{1,1,8,0},{3,1,1,AO},{1,1,1,AO},{3,3,6,AO},{5,5,8,AO},{3,1,4,AO},
  {1,1,6,LIGHT},{1,1,8,LIGHT},{1,1,3,AO},{2,1,2,0},{1,1,8,0},{1,1,8,0},{1,1,3,AO},{1,1,1,SOFT},{1,1,8,0},{1,1,1,AO},
  {1,1,4,INTERNAL},{1,1,9,INTERNAL},{1,1,6,INTERNAL} };
const i32 NTYPE = sizeof DEFS / sizeof DEFS[0];
enum { SLAB, STAIR, BLOCK, WALL, LATTICE, PILLAR, BEAM, DECK, ROOF3, ROOF5, GABLE, LAMP, LANTERN, JAR, BENCH, TREE, BAMBOO, ROCK, GRASS_, CHIME, POOL, PIER, RINGSTONE, STELE };
static const Col GR = hex(0x9d958a), GD = hex(0x857d72), WO = hex(0x6b5546), WD = hex(0x43352c), TI = hex(0x6f655c), TU = hex(0x4b443d), RI = hex(0x978d81), PA = hex(0xc9b9a0), BZ = hex(0x7d6f5e), RD = hex(0x74332a), EA = hex(0x84796a), LEAF = hex(0x596144), RICE = hex(0x7f8a58), BAM = hex(0x7c8360), GLOW = hex(0xffdca8), WALLC = hex(0xaca397);

static inline Def span(const Part& p) { Def d = DEFS[p.type]; if (p.rot & 1) { u8 t = d.w; d.w = d.d; d.d = t; } return d; }
static inline u64 bits(i32 y, i32 h) { return ((1ull << h) - 1) << y; }
static bool inside(const Part& p) { if (p.type >= NTYPE || p.rot > 3) return false; Def d = span(p); return p.x + d.w <= PS && p.z + d.d <= PS && p.y + d.h <= PH; }
static bool hits(const Plot& P, const Part& p) { Def d = span(p); u64 m = bits(p.y, d.h); for (i32 j = 0; j < d.d; j++) for (i32 i = 0; i < d.w; i++) if (P.occ[(p.z + j) * PS + p.x + i] & m) return true; return false; }
static void mark(Plot& P, const Part& p) { Def d = span(p); u64 m = bits(p.y, d.h); for (i32 j = 0; j < d.d; j++) for (i32 i = 0; i < d.w; i++) { i32 c = (p.z + j) * PS + p.x + i; P.occ[c] |= m; if (d.flags & AO) P.ao[c] |= p.type >= ROOF3 && p.type <= ROOF5 ? bits(p.y + (d.w == 1 ? 0 : 0), 2) : m; } }
static void remark(Plot& P) { memset(P.occ, 0, sizeof P.occ); memset(P.ao, 0, sizeof P.ao); for (i32 i = 0; i < P.n; i++) mark(P, P.p[i]); }
static Plot* get(i32 id) { return id >= 0 && id < PLOTS && plots[id].used ? &plots[id] : nullptr; }
API(plot_new) i32 plot_new(i32 id, float ox, float oy, float oz, i32 yard) { if (id < 0 || id >= PLOTS || !ok(ox) || !ok(oy) || !ok(oz)) return 0; Plot& P = plots[id]; memset(&P, 0, sizeof P); P.used = true; P.ox = ox; P.oy = oy; P.oz = oz; P.yard = yard; return 1; }
API(plot_clear) void plot_clear(i32 id) { if (Plot* P = get(id)) { P->n = 0; remark(*P); } }
API(plot_count) i32 plot_count(i32 id) { Plot* P = get(id); return P ? P->n : -1; }
API(plot_part) i32 plot_part(i32 id, i32 i) { Plot* P = get(id); if (!P || i < 0 || i >= P->n) return -1; Part& p = P->p[i]; return p.x | p.z << 5 | p.y << 10 | p.type << 16 | p.rot << 24; }
API(plot_nav) void plot_nav(i32 id) { if (Plot* P = get(id)) nav_plot(*P); }
// 放：同一格往上找第一個放得下的高度。回傳高度，放不下回負數
API(plot_put) i32 plot_put(i32 id, i32 type, i32 x, i32 z, i32 y, i32 rot, i32 exact) {
  Plot* P = get(id); if (!P) return -1; if (P->n >= MAXP) return -2;
  if (type < 0 || type >= NTYPE || rot < 0 || rot > 3 || x < 0 || z < 0 || x >= PS || z >= PS || y < 0 || y >= PH) return -3;
  Part p = {(u8)x, (u8)z, (u8)y, (u8)type, (u8)rot}; Def d = span(p);
  if (!exact) { p.x = (u8)clampi(x - d.w / 2, 0, PS - d.w); p.z = (u8)clampi(z - d.d / 2, 0, PS - d.d); }
  for (; p.y < PH; p.y++) { if (!inside(p)) return -4; if (!hits(*P, p)) { P->p[P->n++] = p; mark(*P, p); return p.y; } if (exact) return -5; }
  return -4;
}
API(plot_take) i32 plot_take(i32 id, i32 i) { Plot* P = get(id); if (!P || i < 0 || i >= P->n) return 0; for (; i < P->n - 1; i++) P->p[i] = P->p[i + 1]; P->n--; remark(*P); return 1; }
API(plot_pop) i32 plot_pop(i32 id) { Plot* P = get(id); return P && P->n ? plot_take(id, P->n - 1) : 0; }
// 手指點下去的那條線碰到哪裡。out: 0 格x 1 格z 2 該放的高度 3 碰到第幾個零件(-1 是地面) 4 距離
API(plot_pick) i32 plot_pick(i32 id, float ox, float oy, float oz, float dx, float dy, float dz, float* out) {
  Plot* P = get(id); if (!P || !ok(ox) || !ok(oy) || !ok(oz) || !ok(dx) || !ok(dy) || !ok(dz)) return 0;
  V3 o = {ox - P->ox, (oy - P->oy) * 4, oz - P->oz}, d = {dx, dy * 4, dz}; i32 lx = -1, lz = -1, ly = -1;
  for (float t = 0; t < 90; t += .04f) {
    V3 q = o + d * t; if (!(fabs_(q.x) < 1e6f && fabs_(q.y) < 1e6f && fabs_(q.z) < 1e6f)) return 0; i32 x = (i32)ffloor(q.x), z = (i32)ffloor(q.z), y = (i32)ffloor(q.y); if (y >= PH) { continue; }
    bool in = x >= 0 && z >= 0 && x < PS && z < PS;
    if (y < 0) { if (!in) return 0; i32 c = z * PS + x; (void)c; out[0] = x; out[1] = z; out[2] = 0; out[3] = -1; out[4] = t; return 1; }
    if (in && (P->occ[z * PS + x] >> y & 1)) {
      i32 hit = -1; for (i32 i = 0; i < P->n && hit < 0; i++) { const Part& p = P->p[i]; Def s = span(p); if (x >= p.x && x < p.x + s.w && z >= p.z && z < p.z + s.d && y >= p.y && y < p.y + s.h) hit = i; }
      bool side = lx >= 0 && (lx != x || lz != z) && ly == y && !(y + 1 < PH ? !(P->occ[z * PS + x] >> (y + 1) & 1) : 1);
      if (side) { i32 yy = y; while (yy > 0 && !(P->occ[lz * PS + lx] >> (yy - 1) & 1)) yy--; out[0] = lx; out[1] = lz; out[2] = yy; } else { i32 yy = y; while (yy < PH && (P->occ[z * PS + x] >> yy & 1)) yy++; out[0] = x; out[1] = z; out[2] = yy; }
      out[3] = hit; out[4] = t; return 1;
    }
    if (in) { lx = x; lz = z; ly = y; }
  }
  return 0;
}

// ---------- 光：半公尺一點，往 13 個方向看得到多少天；燈的光也在這裡擴散 ----------
enum : i32 { LN = PS * 2, LY = PH / 2 };
static float sky[LN * LN * LY], lampv[LN * LN * LY]; static V3 lights[128]; static i32 nl;
static inline i32 li(i32 x, i32 y, i32 z) { return (y * LN + z) * LN + x; }
static float ray(const Plot& P, V3 p, V3 d, i32 n) { for (i32 i = 1; i <= n; i++) { V3 q = p + d * (.5f * i); i32 x = (i32)ffloor(q.x), z = (i32)ffloor(q.z), y = (i32)ffloor(q.y * 4); if (x < 0 || z < 0 || x >= PS || z >= PS || y >= PH) return 1; if (y < 0) return 0; if (P.ao[z * PS + x] >> y & 1) return .08f + .5f * (float)i / n * .5f; } return 1; }
static void bake(const Plot& P) {
  i32 x0 = PS, x1 = 0, z0 = PS, z1 = 0, y1 = 0; nl = 0;
  for (i32 i = 0; i < P.n; i++) { const Part& p = P.p[i]; Def d = span(p); x0 = x0 < p.x ? x0 : p.x; z0 = z0 < p.z ? z0 : p.z; x1 = x1 > p.x + d.w ? x1 : p.x + d.w; z1 = z1 > p.z + d.d ? z1 : p.z + d.d; y1 = y1 > p.y + d.h ? y1 : p.y + d.h; if ((d.flags & LIGHT) && nl < 128) lights[nl++] = {p.x + .5f, p.y * .25f + (p.type == LAMP ? 1.08f : 1.62f), p.z + .5f}; }
  for (i32 i = 0; i < LN * LN * LY; i++) { sky[i] = 1; lampv[i] = 0; }
  if (!P.n) return;
  x0 = clampi((x0 - 3) * 2, 0, LN); z0 = clampi((z0 - 3) * 2, 0, LN); x1 = clampi((x1 + 3) * 2, 0, LN); z1 = clampi((z1 + 3) * 2, 0, LN); y1 = clampi(y1 / 2 + 2, 0, LY);
  static V3 dir[13]; static bool init = false; if (!init) { init = true; dir[0] = {0, 1, 0}; for (i32 i = 0; i < 4; i++) { float a = PI / 2 * i + .4f; dir[1 + i] = {fcos(a) * .5f, .87f, fsin(a) * .5f}; } for (i32 i = 0; i < 8; i++) { float a = PI / 4 * i; dir[5 + i] = {fcos(a) * .87f, .47f, fsin(a) * .87f}; } }
  for (i32 y = 0; y < y1; y++) for (i32 z = z0; z < z1; z++) for (i32 x = x0; x < x1; x++) {
    V3 p = {(x + .5f) * .5f, (y + .5f) * .5f, (z + .5f) * .5f}; i32 k = li(x, y, z), yy = y * 2; u64 c = P.ao[(z >> 1) * PS + (x >> 1)];
    if ((c >> yy & 3) == 3) { sky[k] = -1; continue; }
    float s = ray(P, p, dir[0], 14) * .26f; for (i32 i = 1; i < 5; i++) s += ray(P, p, dir[i], 9) * .095f; for (i32 i = 5; i < 13; i++) s += ray(P, p, dir[i], 6) * .045f; sky[k] = s;
  }
  for (i32 l = 0; l < nl; l++) { V3 L = lights[l]; const i32 R = 11;
    for (i32 y = clampi((i32)(L.y * 2) - 7, 0, LY); y < clampi((i32)(L.y * 2) + 8, 0, LY); y++) for (i32 z = clampi((i32)(L.z * 2) - R, 0, LN); z < clampi((i32)(L.z * 2) + R, 0, LN); z++) for (i32 x = clampi((i32)(L.x * 2) - R, 0, LN); x < clampi((i32)(L.x * 2) + R, 0, LN); x++) {
      V3 p = {(x + .5f) * .5f, (y + .5f) * .5f, (z + .5f) * .5f}, v = p - L; float d2 = dot(v, v); if (d2 > 28) continue; float d = fsqrt(d2) + .01f; i32 n = (i32)(d * 2); float o = 1;
      for (i32 i = 1; i < n; i++) { V3 q = L + v * ((float)i / n); i32 a = (i32)q.x, b = (i32)q.z, c = (i32)(q.y * 4); if (a >= 0 && b >= 0 && a < PS && b < PS && c >= 0 && c < PH && (P.ao[b * PS + a] >> c & 1)) { o = .12f; break; } }
      lampv[li(x, y, z)] += o * maxf(0, 1 / (1 + 1.5f * d2) - .023f);
    } }
}
static void light(V3 p, V3 n, float& s, float& l) {
  p = p + n * .3f; float fx = p.x * 2 - .5f, fy = p.y * 2 - .5f, fz = p.z * 2 - .5f; i32 x = (i32)ffloor(fx), y = (i32)ffloor(fy), z = (i32)ffloor(fz); fx -= x; fy -= y; fz -= z; float w = 0, a = 0, b = 0;
  for (i32 i = 0; i < 8; i++) { i32 X = clampi(x + (i & 1), 0, LN - 1), Y = clampi(y + (i >> 1 & 1), 0, LY - 1), Z = clampi(z + (i >> 2), 0, LN - 1), k = li(X, Y, Z); if (sky[k] < 0) continue; float q = (i & 1 ? fx : 1 - fx) * (i >> 1 & 1 ? fy : 1 - fy) * (i >> 2 ? fz : 1 - fz) + 1e-4f; w += q; a += q * sky[k]; b += q * lampv[k]; }
  if (w > 2e-3f) { s = a / w; l = b / w; } else { s = .3f; l = 0; }
  s = (s * .92f + .05f) * (.54f + .22f * n.y - (n.y < 0 ? -.12f * n.y : 0)); s = maxf(s, .03f);
}

// ---------- 造型：小方塊倒角、旋轉體、管子、有弧度的瓦頂 ----------
static const Plot* cp; static V3 org; static i32 crot; static i32 lod = 0; static float gloss = 0, selfl = 0; static bool relit = true; static V3 tips[1400]; static i32 nt; static float tipk[1400]; static float wq[1600]; static i32 nwq;
static V3 turn(V3 p) { switch (crot & 3) { case 1: return {-p.z, p.y, p.x}; case 2: return {-p.x, p.y, -p.z}; case 3: return {p.z, p.y, -p.x}; } return p; }
static u32 V(V3 p, V3 n, Col c) { p = turn(p) + org; n = turn(n); float s = .66f * (.64f + .36f * n.y), l = 0; if (relit) light(p, n, s, l); return M.v(p, n, c, gloss, s, maxf(l, selfl)); }
static void quad(V3 a, V3 b, V3 c, V3 d, V3 n, Col k) { if (dot(cross(b - a, c - a), n) < 0) { V3 t = b; b = d; d = t; } u32 i = V(a, n, k); V(b, n, k); V(c, n, k); V(d, n, k); M.t(i, i + 1, i + 2); M.t(i, i + 2, i + 3); }
static void tri(V3 a, V3 b, V3 c, V3 n, Col k) { if (dot(cross(b - a, c - a), n) < 0) { V3 t = b; b = c; c = t; } u32 i = V(a, n, k); V(b, n, k); V(c, n, k); M.t(i, i + 1, i + 2); }
static void box(float x, float y, float z, float w, float h, float d, float c, Col k) {
  if (lod) c = 0;
  float Hs[3] = {w / 2, h / 2, d / 2}, C[3] = {x, y + h / 2, z}; auto P = [&](const float* q) { return V3{C[0] + q[0], C[1] + q[1], C[2] + q[2]}; };
  for (i32 a = 0; a < 3; a++) for (i32 s = -1; s <= 1; s += 2) { i32 u = (a + 1) % 3, v = (a + 2) % 3; V3 p[4]; const float S[4][2] = {{-1, -1}, {1, -1}, {1, 1}, {-1, 1}}; for (i32 i = 0; i < 4; i++) { float q[3]; q[a] = s * Hs[a]; q[u] = S[i][0] * (Hs[u] - c); q[v] = S[i][1] * (Hs[v] - c); p[i] = P(q); } float n[3] = {0, 0, 0}; n[a] = s; quad(p[0], p[1], p[2], p[3], {n[0], n[1], n[2]}, k); }
  if (c <= 0 || lod) return; Col e = k * 1.07f;
  for (i32 a = 0; a < 3; a++) for (i32 sa = -1; sa <= 1; sa += 2) for (i32 sb = -1; sb <= 1; sb += 2) { i32 b = (a + 1) % 3, l = (a + 2) % 3; V3 p[4]; for (i32 i = 0; i < 4; i++) { float q[3]; bool f = i < 2; q[a] = sa * (Hs[a] - (f ? 0 : c)); q[b] = sb * (Hs[b] - (f ? c : 0)); q[l] = ((i == 0 || i == 3) ? -1 : 1) * (Hs[l] - c); p[i] = P(q); } float n[3]; n[a] = sa * .7071f; n[b] = sb * .7071f; n[l] = 0; quad(p[0], p[1], p[2], p[3], {n[0], n[1], n[2]}, e); }
  for (i32 i = 0; i < 8; i++) { float s[3] = {i & 1 ? 1.f : -1.f, i & 2 ? 1.f : -1.f, i & 4 ? 1.f : -1.f}; V3 p[3]; for (i32 a = 0; a < 3; a++) { float q[3]; for (i32 j = 0; j < 3; j++) q[j] = s[j] * (Hs[j] - (j == a ? 0 : c)); p[a] = P(q); } tri(p[0], p[1], p[2], norm({s[0], s[1], s[2]}), e); }
}
static void lathe(float x, float y, float z, i32 n, const float (*pr)[2], i32 m, Col k, float wob = 0, u32 sd = 1) {
  if (lod && !wob && n > 6) n = 6;
  for (i32 i = 0; i + 1 < m; i++) { float r0 = pr[i][0], y0 = pr[i][1], r1 = pr[i + 1][0], y1 = pr[i + 1][1], dr = r1 - r0, dy = y1 - y0, l = fsqrt(dr * dr + dy * dy); if (l < 1e-5f) continue; u32 b = M.nv;
    for (i32 a = 0; a <= n; a++) { float t = 2 * PI * a / n, c = fcos(t), s = fsin(t), w = wob ? 1 + wob * (rnd2(a % n, 3, sd) - .5f) : 1; V3 N = norm({c * dy, -dr, s * dy}); V({x + c * r0 * w, y + y0, z + s * r0 * w}, N, k); V({x + c * r1 * w, y + y1, z + s * r1 * w}, N, k); }
    for (i32 a = 0; a < n; a++) { u32 p = b + a * 2; M.t(p, p + 1, p + 2); M.t(p + 2, p + 1, p + 3); } }
}
static void tube(const V3* p, const float* r, i32 m, i32 n, Col k) {
  if (lod) n = n > 5 ? 4 : 3;
  u32 b = M.nv; for (i32 i = 0; i < m; i++) { V3 d = norm(p[i + 1 < m ? i + 1 : i] - p[i ? i - 1 : 0]), u = norm(cross(d, fabs_(d.y) > .9f ? V3{1, 0, 0} : V3{0, 1, 0})), v = cross(u, d); for (i32 a = 0; a <= n; a++) { float t = 2 * PI * a / n; V3 N = u * fcos(t) + v * fsin(t); V(p[i] + N * r[i], N, k); } }
  for (i32 i = 0; i + 1 < m; i++) for (i32 a = 0; a < n; a++) { u32 q = b + i * (n + 1) + a; M.t(q, q + 1, q + n + 1); M.t(q + 1, q + n + 2, q + n + 1); }
}
static inline float curveY(float t, float h) { return h * (.42f * t + .58f * t * t); }
static V3 eave(i32 s, float a, float u, float t, float h) { float hw = a * (1 - t), k = 1 - t, u4 = u * u; u4 *= u4; float up = .30f * a / 1.6f * u4 * k * k * k; V3 p = {u * hw * (1 + .05f * u4 * k), curveY(t, h) + up, hw * (1 + .05f * u4 * k)}; for (i32 i = 0; i < s; i++) p = {-p.z, p.y, p.x}; return p; }
static void hiproof(float a, float h, float y0) {          // 四角攢尖
  const i32 NU = lod ? 8 : 14, NT = lod ? 4 : 8;
  for (i32 s = 0; s < 4; s++) for (i32 lay = 0; lay < 2; lay++) { u32 b = M.nv; float off = lay ? -.10f : 0;
    for (i32 j = 0; j <= NT; j++) for (i32 i = 0; i <= NU; i++) { float u = 2.f * i / NU - 1, t = .985f * j / NT; V3 p = eave(s, a, u, t, h), pu = eave(s, a, u + .02f, t, h) - eave(s, a, u - .02f, t, h), pt = eave(s, a, u, t + .01f, h) - eave(s, a, u, t - .01f, h), n = norm(cross(pu, pt)); if (n.y < 0) n = n * -1; if (lay) n = n * -1; p.y += y0 + off; V(p, n, lay ? TU : TI * (.9f + .2f * rnd2(i, j, s + 7))); }
    for (i32 j = 0; j < NT; j++) for (i32 i = 0; i < NU; i++) { u32 q = b + j * (NU + 1) + i; V3 e = {M.pos[(q + 1) * 3] - M.pos[q * 3], M.pos[(q + 1) * 3 + 1] - M.pos[q * 3 + 1], M.pos[(q + 1) * 3 + 2] - M.pos[q * 3 + 2]}, g = {M.pos[(q + NU + 1) * 3] - M.pos[q * 3], M.pos[(q + NU + 1) * 3 + 1] - M.pos[q * 3 + 1], M.pos[(q + NU + 1) * 3 + 2] - M.pos[q * 3 + 2]}; bool upw = cross(e, g).y > 0; if (upw == !lay) { M.t(q, q + 1, q + NU + 1); M.t(q + 1, q + NU + 2, q + NU + 1); } else { M.t(q, q + NU + 1, q + 1); M.t(q + 1, q + NU + 1, q + NU + 2); } }
    if (lay) { for (i32 i = 0; i < NU; i++) { float u = 2.f * i / NU - 1, w = 2.f * (i + 1) / NU - 1; V3 p = eave(s, a, u, 0, h), q = eave(s, a, w, 0, h); p.y += y0; q.y += y0; V3 n = {0, 0, 1}; for (i32 r = 0; r < s; r++) n = {-n.z, n.y, n.x}; quad(p, q, {q.x, q.y - .1f, q.z}, {p.x, p.y - .1f, p.z}, n, RI); } }
  }
  i32 nr = (i32)(a * 2 / .24f);
  if (lod < 2) for (i32 s = 0; s < 4; s++) for (i32 i = 0; i <= nr; i++) { float x = -a + 2 * a * i / nr; float tm = .97f - fabs_(x) / a; if (tm < .06f) continue; V3 pp[6]; float rr[6]; for (i32 j = 0; j < 6; j++) { float t = tm * j / 5, hw = a * (1 - t); pp[j] = eave(s, a, clampf(x / hw, -1, 1), t, h); pp[j].y += y0 + .012f; rr[j] = .042f; } tube(pp, rr, 6, 5, TI * 1.12f); }
  for (i32 s = 0; s < 4; s++) { V3 pp[8]; float rr[8]; for (i32 j = 0; j < 8; j++) { pp[j] = eave(s, a, 1, .985f * j / 7, h); pp[j].y += y0 + .05f; rr[j] = j ? .07f : .045f; } tube(pp, rr, 8, 6, RI); }
  static const float fin[][2] = {{.17f, 0}, {.12f, .08f}, {.17f, .18f}, {.15f, .3f}, {.06f, .42f}, {0, .5f}}; lathe(0, y0 + h - .06f, 0, 10, fin, 6, RI);
}
static void leafTip(V3 p, float k) { if (nt < 1400) { tips[nt] = turn(p) + org; tipk[nt++] = k; } }
static void branch(Rng& R, V3 p, V3 d, float l, float r, i32 g, Col c, float lk) {
  V3 q[6]; float rr[6]; V3 b = {R.r(-.4f, .4f), R.r(.15f, .4f), R.r(-.4f, .4f)}; for (i32 i = 0; i < 6; i++) { float t = i / 5.f; q[i] = p + (d * t + b * (t * t * .5f)) * l; rr[i] = r * mix(1, g ? .55f : .2f, t); }
  tube(q, rr, 6, g > 1 ? 7 : 4, c); if (g == 0) { leafTip(q[5], lk); return; } if (g == 1) leafTip(q[3], lk);
  float a = R.f() * 6.28f; for (i32 i = 0; i < 3; i++) { float t = a + i * 2.09f + R.r(-.3f, .3f); branch(R, q[3 + i * 2 / 2 > 5 ? 5 : 3 + i], norm({fcos(t) * .95f, R.r(.2f, .75f), fsin(t) * .95f}), l * R.r(.58f, .76f), r * .55f, g - 1, c, lk); }
}
static void tree(u32 sd, float s) { Rng R = {sd * 7919u + 13}; for (i32 i = 0; i < 5; i++) { float a = i * 1.26f + R.f(); V3 q[5]; float rr[5]; for (i32 j = 0; j < 5; j++) { float t = j / 4.f; q[j] = V3{fcos(a) * (.05f + .47f * t * t), .5f * (1 - t) * (1 - t) - .03f, fsin(a) * (.05f + .47f * t * t)} * s; rr[j] = (j == 0 ? .03f : mix(.095f, .018f, t)) * s; } tube(q, rr, 5, 5, WO * .9f); } branch(R, {0, 0, 0}, norm({R.r(-.12f, .12f), 1, R.r(-.12f, .12f)}), 1.5f * s, .15f * s, 3, WO * .92f, s); }
static void bamboo(u32 sd, i32 n, float sp, float h) { Rng R = {sd * 104729u + 5}; for (i32 i = 0; i < n; i++) { float a = R.f() * 6.28f, d = sp * fsqrt(R.f()), H0 = h * R.r(.75f, 1.1f), lean = R.r(.05f, .22f) * H0; V3 b = {fcos(a) * d, 0, fsin(a) * d}, q[7]; float rr[7]; for (i32 j = 0; j < 7; j++) { float t = j / 6.f; q[j] = {b.x + fcos(a) * lean * t * t * t, H0 * t * (1 - .06f * t * t), b.z + fsin(a) * lean * t * t * t}; rr[j] = mix(.034f, .010f, t); } tube(q, rr, 7, 6, mixc(BAM, RICE, R.f() * .5f)); for (i32 j = 3; j < 7; j++) leafTip(q[j] + V3{R.r(-.2f, .2f), R.r(-.1f, .1f), R.r(-.2f, .2f)}, .62f); } }
static void water(float w) { V3 p = turn({0, 0, 0}) + org; if (nwq < 1595) { wq[nwq] = p.x; wq[nwq + 1] = p.y; wq[nwq + 2] = p.z; wq[nwq + 3] = w; nwq += 4; } }
static bool poolAt(const Plot& P, i32 x, i32 z, i32 y) { for (i32 i = 0; i < P.n; i++) if (P.p[i].type == POOL && P.p[i].x == x && P.p[i].z == z && P.p[i].y == y) return true; return false; }

static void part(const Plot& P, const Part& p) {
  Def d = span(p); org = {p.x + d.w * .5f, p.y * .25f, p.z + d.d * .5f}; crot = p.rot; gloss = 0; selfl = 0; u32 sd = hash2(p.x + p.y * 31, p.z, 5); float v = .93f + .14f * (float)(sd & 255) / 255; Col G = GR * v, W = WO * v;
  switch (p.type) {
    case SLAB: box(0, 0, 0, .98f, .25f, .98f, .03f, G); break;
    case STAIR: box(0, 0, 0, 1, .25f, 1, .025f, G); box(0, .25f, -.25f, 1, .25f, .5f, .025f, G * 1.03f); break;
    case BLOCK: box(0, 0, 0, 1, 1, 1, .035f, G); break;
    case WALL: box(0, 0, 0, 1, .16f, .42f, .02f, GD); box(0, .16f, 0, 1, .66f, .28f, 0, WALLC * v); box(0, .82f, 0, 1, .05f, .5f, 0, TU); for (i32 i = 0; i < 4; i++) { V3 q[2] = {{-.375f + i * .25f, .9f, -.27f}, {-.375f + i * .25f, .9f, .27f}}; float r[2] = {.075f, .075f}; tube(q, r, 2, 7, TI * 1.1f); } box(0, .9f, 0, 1, .1f, .14f, .02f, RI); break;
    case LATTICE: box(0, 0, 0, 1, .7f, .26f, 0, WALLC * v); box(0, 1.6f, 0, 1, .4f, .26f, 0, WALLC * v); box(-.44f, .7f, 0, .12f, .9f, .26f, 0, WALLC * v); box(.44f, .7f, 0, .12f, .9f, .26f, 0, WALLC * v); box(0, .7f, 0, .78f, .06f, .3f, .01f, GR); for (i32 i = 0; i < 4; i++) { static const float pr[][2] = {{.035f, 0}, {.05f, .1f}, {.03f, .2f}, {.055f, .42f}, {.03f, .64f}, {.05f, .74f}, {.035f, .84f}}; lathe(-.29f + i * .193f, .76f, 0, 8, pr, 7, GR * .97f); } break;
    case PILLAR: { static const float b[][2] = {{.25f, 0}, {.27f, .08f}, {.2f, .2f}, {.16f, .22f}}; lathe(0, 0, 0, 12, b, 4, GR); static const float c[][2] = {{.135f, .2f}, {.145f, 1.1f}, {.125f, 2.f}}; lathe(0, 0, 0, 12, c, 3, W); } break;
    case BEAM: box(0, 0, 0, 3, .25f, .26f, .02f, W); break;
    case DECK: for (i32 i = 0; i < 4; i++) box(-.375f + i * .25f, .13f, 0, .235f, .12f, 1, .012f, WO * (.88f + .24f * rnd2(i, sd & 1023, 3))); box(0, 0, -.32f, 1, .13f, .14f, 0, WD); box(0, 0, .32f, 1, .13f, .14f, 0, WD); break;
    case ROOF3: box(0, 0, 1.12f, 2.5f, .2f, .16f, .015f, WD); box(0, 0, -1.12f, 2.5f, .2f, .16f, .015f, WD); box(1.12f, 0, 0, .16f, .2f, 2.1f, .015f, WD); box(-1.12f, 0, 0, .16f, .2f, 2.1f, .015f, WD); hiproof(1.72f, 1.15f, .22f); break;
    case ROOF5: box(0, 0, 2.05f, 4.4f, .24f, .2f, .015f, WD); box(0, 0, -2.05f, 4.4f, .24f, .2f, .015f, WD); box(2.05f, 0, 0, .2f, .24f, 3.9f, .015f, WD); box(-2.05f, 0, 0, .2f, .24f, 3.9f, .015f, WD); hiproof(2.85f, 1.65f, .26f); break;
    case GABLE: { const float h = .95f, a = 1.62f; auto Y = [&](float x) { float t = 1 - fabs_(x) / a; return .06f + curveY(t, h); }; for (i32 s = -1; s <= 1; s += 2) for (i32 i = 0; i < 6; i++) { float x0 = s * a * i / 6, x1 = s * a * (i + 1) / 6; V3 n = norm({(Y(x0) - Y(x1)) * s, a / 6, 0}); quad({x0, Y(x0), -.5f}, {x1, Y(x1), -.5f}, {x1, Y(x1), .5f}, {x0, Y(x0), .5f}, n, TI); quad({x0, Y(x0) - .1f, -.5f}, {x1, Y(x1) - .1f, -.5f}, {x1, Y(x1) - .1f, .5f}, {x0, Y(x0) - .1f, .5f}, n * -1, TU); for (i32 e = -1; e <= 1; e += 2) quad({x0, Y(x0), e * .5f}, {x1, Y(x1), e * .5f}, {x1, Y(x1) - .1f, e * .5f}, {x0, Y(x0) - .1f, e * .5f}, {0, 0, (float)e}, RI); }
      if (lod < 2) for (i32 r = 0; r < 4; r++) for (i32 s = -1; s <= 1; s += 2) { V3 q[7]; float rr[7]; for (i32 i = 0; i < 7; i++) { float x = s * a * (1 - i / 6.f * .97f); q[i] = {x, Y(x) + .015f, -.375f + r * .25f}; rr[i] = .045f; } tube(q, rr, 7, 5, TI * 1.12f); } for (i32 s = -1; s <= 1; s += 2) quad({s * a, Y(a), -.5f}, {s * a, Y(a), .5f}, {s * a, Y(a) - .1f, .5f}, {s * a, Y(a) - .1f, -.5f}, {(float)s, 0, 0}, RI); box(0, Y(0) - .06f, 0, .22f, .2f, 1, .03f, RI); box(1.2f, 0, 0, .14f, .2f, 1, 0, WD); box(-1.2f, 0, 0, .14f, .2f, 1, 0, WD); } break;
    case LAMP: { box(0, 0, 0, .52f, .14f, .52f, .03f, G); static const float s[][2] = {{.17f, .14f}, {.11f, .24f}, {.10f, .72f}, {.2f, .82f}}; lathe(0, 0, 0, 8, s, 4, G); box(0, .82f, 0, .5f, .07f, .5f, .02f, G); for (i32 i = 0; i < 4; i++) box((i & 1 ? .17f : -.17f), .89f, (i & 2 ? .17f : -.17f), .07f, .3f, .07f, 0, G); selfl = .9f; box(0, .92f, 0, .24f, .24f, .24f, .02f, GLOW); selfl = 0; static const float r[][2] = {{.40f, 1.17f}, {.38f, 1.24f}, {.2f, 1.34f}, {.07f, 1.4f}, {.08f, 1.46f}, {0, 1.53f}}; lathe(0, 0, 0, 4, r, 6, G * .96f); static const float u[][2] = {{0, 1.17f}, {.40f, 1.17f}}; lathe(0, 0, 0, 4, u, 2, GD); } break;
    case LANTERN: { static const float s[][2] = {{.05f, 0}, {.04f, 1.95f}}; lathe(-.2f, 0, 0, 7, s, 2, WD); box(-.02f, 1.88f, 0, .5f, .05f, .05f, 0, WD); static const float c[][2] = {{.08f, 1.36f}, {.17f, 1.42f}, {.2f, 1.58f}, {.17f, 1.74f}, {.08f, 1.8f}}; selfl = .72f; lathe(.18f, 0, 0, 12, c, 5, PA); selfl = 0; static const float k1[][2] = {{0, 1.8f}, {.09f, 1.8f}, {.08f, 1.85f}, {0, 1.86f}}, k2[][2] = {{0, 1.32f}, {.08f, 1.32f}, {.09f, 1.37f}}; lathe(.18f, 0, 0, 10, k1, 4, RD); lathe(.18f, 0, 0, 10, k2, 3, RD); } break;
    case JAR: { static const float s[][2] = {{.24f, 0}, {.4f, .22f}, {.44f, .42f}, {.38f, .62f}, {.41f, .68f}, {.35f, .69f}, {.33f, .56f}}; lathe(0, 0, 0, 18, s, 7, hex(0x6b5648) * v); V3 o = org; org.y += .57f; water(.68f); org = o; } break;
    case BENCH: box(0, .36f, 0, 1.7f, .1f, .42f, .02f, G); box(-.6f, 0, 0, .2f, .36f, .36f, .02f, G * .95f); box(.6f, 0, 0, .2f, .36f, .36f, .02f, G * .95f); break;
    case TREE: tree(sd, 1.05f + .3f * v); break;
    case BAMBOO: bamboo(sd, 5, .3f, 3.4f); break;
    case ROCK: { static const float s[][2] = {{.44f, -.02f}, {.48f, .18f}, {.42f, .42f}, {.27f, .6f}, {.0f, .68f}}; lathe(0, 0, 0, 9, s, 5, GD * v, .34f, sd); } break;
    case GRASS_: { Rng R = {sd}; for (i32 i = 0; i < (lod ? 12 : 26); i++) { float x = R.r(-.42f, .42f), z = R.r(-.42f, .42f), a = R.f() * 6.28f, h = R.r(.16f, .38f), c = fcos(a), s = fsin(a); V3 t = {x + c * .1f, h, z + s * .1f}, l = {x - s * .02f, 0, z + c * .02f}, r = {x + s * .02f, 0, z - c * .02f}; V3 n = norm({c * .3f, 1, s * .3f}); Col k = mixc(LEAF, RICE, R.f()); u32 q = V(l, n, k * .6f); V(r, n, k * .6f); V(t, n, k * 1.25f); M.t(q, q + 1, q + 2); M.t(q, q + 2, q + 1); } } break;
    case CHIME: { static const float s[][2] = {{.05f, 0}, {.04f, 1.92f}}; lathe(-.3f, 0, 0, 7, s, 2, WD); box(-.02f, 1.86f, 0, .72f, .06f, .06f, .01f, WD); gloss = .35f; static const float b[][2] = {{0, 1.72f}, {.05f, 1.7f}, {.1f, 1.62f}, {.11f, 1.5f}, {.14f, 1.42f}, {.12f, 1.42f}}; lathe(.2f, 0, 0, 12, b, 6, BZ * 1.3f); gloss = 0; box(.2f, 1.72f, 0, .012f, .14f, .012f, 0, WD); box(.2f, 1.2f, 0, .012f, .24f, .012f, 0, WD); box(.2f, 1.02f, 0, .13f, .2f, .01f, 0, PA); } break;
    case POOL: { for (i32 i = 0; i < 4; i++) { static const i32 dx[4] = {0, 1, 0, -1}, dz[4] = {1, 0, -1, 0}; if (poolAt(P, p.x + dx[i], p.z + dz[i], p.y)) continue; crot = 0; if (dx[i]) box(dx[i] * .42f, 0, 0, .16f, .25f, 1, .015f, G); else box(0, 0, dz[i] * .42f, 1, .25f, .16f, .015f, G); } crot = 0; box(0, 0, 0, 1, .04f, 1, 0, hex(0x4a453d)); V3 o = org; org.y += .17f; water(1); org = o; } break;
    case PIER: box(0, -1.6f, 0, .8f, 1.6f, .8f, .04f, G * .8f); box(0, 0, 0, 1, .02f, 1, 0, G); break;
    case RINGSTONE: { static const float s[][2] = {{.46f, -.2f}, {.52f, .25f}, {.47f, .8f}, {.44f, 1.35f}, {.33f, 1.85f}, {.16f, 2.12f}, {0, 2.2f}}; u32 b = M.nv; lathe(0, 0, 0, 11, s, 7, GD * v * .92f, .5f, sd); for (u32 i = b; i < M.nv; i++) { float y = M.pos[i * 3 + 1]; M.pos[i * 3 + 2] = (M.pos[i * 3 + 2] - .5f) * .5f + .5f + y * .05f; M.pos[i * 3] += y * y * .035f; } } break;
    case STELE: box(0, 0, 0, .8f, .2f, .5f, .03f, G * .9f); box(0, .2f, 0, .56f, 1.2f, .2f, .05f, G); break;
  }
  gloss = 0; selfl = 0;
}
// 整塊地重長一次。edge：有沒有鋪地
API(plot_mesh) i32 plot_mesh(i32 id, i32 want) {
  M.clear(); nt = nwq = 0; Plot* P = get(id); if (!P) return -1; cp = P; relit = true; bake(*P); lod = clampi(P->n > 800 ? 2 : P->n > 420 && want < 1 ? 1 : want, 0, 2);
  if (P->yard) { crot = 0; org = {0, 0, 0}; const i32 n = PS * 2; u32 b = M.nv; for (i32 j = 0; j <= n; j++) for (i32 i = 0; i <= n; i++) { float x = i * .5f, z = j * .5f; Col c = EA * (.9f + .2f * rnd2(i, j, 4)); V({x, .012f, z}, {0, 1, 0}, c); } for (i32 j = 0; j < n; j++) for (i32 i = 0; i < n; i++) { u32 q = b + j * (n + 1) + i; M.t(q, q + n + 1, q + 1); M.t(q + 1, q + n + 1, q + n + 2); }
    for (i32 i = 0; i < PS; i++) for (i32 s = 0; s < 4; s++) { if (s == 0 && i > 9 && i < 14) continue; Col c = GD * (.92f + .16f * rnd2(i, s, 6)); float e = i + .5f; if (s == 0) box(e, -.1f, PS + .12f, .97f, .26f, .24f, .03f, c); if (s == 1) box(e, -.1f, -.12f, .97f, .26f, .24f, .03f, c); if (s == 2) box(-.12f, -.1f, e, .24f, .26f, .97f, .03f, c); if (s == 3) box(PS + .12f, -.1f, e, .24f, .26f, .97f, .03f, c); } }
  for (i32 i = 0; i < P->n; i++) part(*P, P->p[i]);
  lod = 0;
  for (u32 i = 0; i < M.nv; i++) { M.pos[i * 3] += P->ox; M.pos[i * 3 + 1] += P->oy; M.pos[i * 3 + 2] += P->oz; }
  for (i32 i = 0; i < nt; i++) tips[i] = tips[i] + V3{P->ox, P->oy, P->oz}; for (i32 i = 0; i < nwq; i += 4) { wq[i] += P->ox; wq[i + 1] += P->oy; wq[i + 2] += P->oz; }
  return M.full ? -2 : (i32)M.nv;
}
// 單一零件的樣子（縮圖、放下去之前的影子用），和世界裡的樹、竹
API(part_mesh) i32 part_mesh(i32 type, i32 rot) { M.clear(); nt = nwq = 0; if (type < 0 || type >= NTYPE) return -1; static Plot E; E.n = 0; relit = false; Part p = {0, 0, 0, (u8)type, (u8)(rot & 3)}; part(E, p); Def d = span(p); for (u32 i = 0; i < M.nv; i++) { M.pos[i * 3] -= d.w * .5f; M.pos[i * 3 + 2] -= d.d * .5f; } for (i32 i = 0; i < nt; i++) tips[i] = tips[i] - V3{d.w * .5f, 0, d.d * .5f}; relit = true; return (i32)M.nv; }
API(flora) i32 flora(i32 kind, i32 seed, float s, i32 want) { M.clear(); lod = clampi(want, 0, 2); nt = nwq = 0; if (!ok(s)) return -1; org = {0, 0, 0}; crot = 0; relit = false; if (kind == 0) tree((u32)seed, s); else bamboo((u32)seed, 11, 1.1f, 7.5f * s); relit = true; lod = 0; return (i32)M.nv; }
API(mesh_init) i32 mesh_init(u32 pos, u32 nor, u32 tint, u32 lit, u32 idx) { M.pos = (float*)(__SIZE_TYPE__)pos; M.nor = (i8*)(__SIZE_TYPE__)nor; M.tint = (u8*)(__SIZE_TYPE__)tint; M.lit = (u8*)(__SIZE_TYPE__)lit; M.idx = (u32*)(__SIZE_TYPE__)idx; M.clear(); return 1; }
API(mesh_nv) i32 mesh_nv() { return (i32)M.nv; } API(mesh_ni) i32 mesh_ni() { return (i32)M.ni; }
API(tip_n) i32 tip_n() { return nt; } API(tip_p) const V3* tip_p() { return tips; } API(tip_k) const float* tip_k() { return tipk; }
API(wq_n) i32 wq_n() { return nwq / 4; } API(wq_p) const float* wq_p() { return wq; }
API(def) i32 def(i32 t) { return t < 0 || t >= NTYPE ? -1 : DEFS[t].w | DEFS[t].d << 4 | DEFS[t].h << 8 | DEFS[t].flags << 16; }
API(ntype) i32 ntype() { return NTYPE; }
