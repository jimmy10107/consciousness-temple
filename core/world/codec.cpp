// 作品檔 YP1：零件清單排好序，用會自己學機率的算術編碼壓起來。純資料，不可能帶程式。
// 讀的一方每一筆都檢查：編號、範圍、重疊、數量、校驗碼，任何一項不對就整份不要。
#include "world.h"
struct Rc { u8* o; const u8* in; u32 cap, at, len, over; u32 lo, hi, x; bool bad;
  void enc(u16& p, i32 b) { u32 m = lo + (u32)(((u64)(hi - lo) * p) >> 16); if (b) { hi = m; p += (65535 - p) >> 4; } else { lo = m + 1; p -= p >> 4; } if (p < 64) p = 64; while (!((lo ^ hi) & 0xff000000u)) { if (at >= cap) { bad = true; return; } o[at++] = (u8)(hi >> 24); lo <<= 8; hi = hi << 8 | 255; } }
  void fin() { for (i32 k = 1; k <= 4; k++) { u32 st = k == 4 ? 0 : 0xffffffffu >> (8 * k), v = (lo + st) & ~st; if (v < lo || v > hi) continue; for (i32 i = 0; i < k; i++) { if (at >= cap) { bad = true; return; } o[at++] = (u8)(v >> (24 - 8 * i)); } return; } }   // 尾巴只留必要的位元組
  u8 next() { if (at < len) return in[at++]; over++; return 0; }
  void start() { lo = 0; hi = ~0u; x = 0; for (i32 i = 0; i < 4; i++) x = x << 8 | next(); }
  i32 dec(u16& p) { u32 m = lo + (u32)(((u64)(hi - lo) * p) >> 16); i32 b = x <= m; if (b) { hi = m; p += (65535 - p) >> 4; } else { lo = m + 1; p -= p >> 4; } if (p < 64) p = 64; while (!((lo ^ hi) & 0xff000000u)) { lo <<= 8; hi = hi << 8 | 255; x = x << 8 | next(); } return b; }
};
struct Model { u16 n[2048], ty[33][64], ro[32][4], lg[33][16], mt[16][64]; void init() { u16* p = (u16*)this; for (u32 i = 0; i < sizeof(Model) / 2; i++) p[i] = 32768; } };
static Model mo; static Rc rc;
template <bool E> static i32 tree_(u16* m, i32 bits, i32 v) { i32 c = 1; for (i32 i = bits - 1; i >= 0; i--) { i32 b = v >> i & 1; if (E) rc.enc(m[c], b); else b = rc.dec(m[c]); c = c * 2 + b; } return c - (1 << bits); }
template <bool E> static i32 raw(i32 bits, i32 v) { i32 r = 0; for (i32 i = bits - 1; i >= 0; i--) { u16 h = 32768; i32 b = v >> i & 1; if (E) rc.enc(h, b); else b = rc.dec(h); r = r * 2 + b; } return r; }
static u32 order(const Part& p) { return ((u32)p.y * PS + p.z) * PS + p.x; }
static u32 key(const Part& p) { return p.x | p.z << 5 | p.y << 10 | p.type << 16 | p.rot << 24; }
template <bool E> static bool body(Part* a, i32& n) {            // 同一段程式負責寫和讀，不會兩邊不一致
  n = raw<E>(11, n); if (n > MAXP) return false; u32 last = 0, sum = 2166136261u; i32 pt = 32;
  for (i32 i = 0; i < n; i++) {
    Part& p = a[i]; u32 d = E ? order(p) - last : 0; i32 lg = 0; if (E) while (d >> lg) lg++;
    p.type = (u8)tree_<E>(mo.ty[pt], 5, p.type); lg = tree_<E>(mo.lg[pt], 4, lg); if (lg > 15) return false; u32 v = lg ? 1 : 0;
    for (i32 b = lg - 2; b >= 0; b--) { i32 bit = d >> b & 1; u16& m = mo.mt[lg][(lg - 2 - b < 3 ? (1 << (lg - 2 - b)) - 1 + (v & ((1 << (lg - 2 - b)) - 1)) : 8 + b)]; if (E) rc.enc(m, bit); else bit = rc.dec(m); v = v * 2 + bit; }
    if (!E) { d = v; u32 o = last + d; if (o >= PS * PS * PH) return false; p.x = o % PS; p.z = o / PS % PS; p.y = (u8)(o / (PS * PS)); }
    p.rot = (u8)tree_<E>(mo.ro[p.type], 2, p.rot); last = order(p); pt = p.type; sum = (sum ^ key(p)) * 16777619u;
  }
  i32 c = (sum ^ sum >> 16) & 0xffff; return raw<E>(16, c) == c;
}
static Part tmp[MAXP], srt[MAXP];
API(plot_encode) i32 plot_encode(i32 id, u8* out, i32 cap) {
  if (id < 0 || id >= PLOTS || !plots[id].used || cap < 8) return -1; Plot& P = plots[id]; i32 n = P.n;
  for (i32 i = 0; i < n; i++) tmp[i] = P.p[i];
  for (i32 w = 1; w < n; w *= 2) { for (i32 i = 0; i < n; i += 2 * w) { i32 a = i, m = i + w < n ? i + w : n, b = m, e = i + 2 * w < n ? i + 2 * w : n; for (i32 k = i; k < e; k++) srt[k] = a < m && (b >= e || order(tmp[a]) <= order(tmp[b])) ? tmp[a++] : tmp[b++]; } for (i32 i = 0; i < n; i++) tmp[i] = srt[i]; }
  out[0] = 1; mo.init(); rc = {out, nullptr, (u32)cap, 1, 0, 0, 0, ~0u, 0, false}; body<true>(tmp, n); rc.fin(); return rc.bad ? -2 : (i32)rc.at;
}
// pub=1：外面來的檔，不能用官方專用零件。回傳零件數；負數是錯誤，原本的地不會被動到
API(plot_decode) i32 plot_decode(i32 id, const u8* in, i32 len, i32 pub) {
  if (id < 0 || id >= PLOTS || !plots[id].used) return -1; if (len < 4 || len > 8192 || in[0] != 1) return -2;
  i32 n = 0; memset(tmp, 0, sizeof tmp); mo.init(); rc = {nullptr, in, 0, 1, (u32)len, 0, 0, ~0u, 0, false}; rc.start(); if (!body<false>(tmp, n) || rc.over > 3) return -3;
  if (rc.at < (u32)len) return -4;            // 尾巴多塞了東西
  static Plot B; memset(&B, 0, sizeof B); B.used = true; Plot& P = plots[id]; B.ox = P.ox; B.oy = P.oy; B.oz = P.oz; B.yard = P.yard;
  static Plot keep; keep = P; P = B;
  for (i32 i = 0; i < n; i++) { if (tmp[i].type >= NTYPE || (pub && (DEFS[tmp[i].type].flags & INTERNAL)) || plot_put(id, tmp[i].type, tmp[i].x, tmp[i].z, tmp[i].y, tmp[i].rot, 1) < 0) { P = keep; return -5; } }
  return n;
}
