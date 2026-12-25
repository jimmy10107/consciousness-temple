#include "yspk.h"
// ---------- small helpers (no libc, no allocation) ----------
static inline u32 rd32(const u8* p) { return (u32)p[0] | (u32)p[1] << 8 | (u32)p[2] << 16 | (u32)p[3] << 24; }
static inline float rdf(const u8* p) { u32 v = rd32(p); float f; __builtin_memcpy(&f, &v, 4); return f; }
static inline bool finite_(float f) { u32 v; __builtin_memcpy(&v, &f, 4); return (v & 0x7f800000u) != 0x7f800000u; }

static u32 crcT[8][256]; static bool crcReady = false;
static void crcInit() {
  for (u32 i = 0; i < 256; i++) { u32 c = i; for (int k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320u ^ (c >> 1) : c >> 1; crcT[0][i] = c; }
  for (u32 i = 0; i < 256; i++) for (int t = 1; t < 8; t++) crcT[t][i] = (crcT[t - 1][i] >> 8) ^ crcT[0][crcT[t - 1][i] & 255];
  crcReady = true;
}
static u32 crc32(const u8* p, u32 n) {           // slicing-by-8
  if (!crcReady) crcInit();
  u32 c = ~0u;
  for (; n >= 8; n -= 8, p += 8) {
    u32 a = rd32(p) ^ c, b = rd32(p + 4);
    c = crcT[7][a & 255] ^ crcT[6][a >> 8 & 255] ^ crcT[5][a >> 16 & 255] ^ crcT[4][a >> 24] ^
        crcT[3][b & 255] ^ crcT[2][b >> 8 & 255] ^ crcT[1][b >> 16 & 255] ^ crcT[0][b >> 24];
  }
  while (n--) c = crcT[0][(c ^ *p++) & 255] ^ (c >> 8);
  return ~c;
}

// ---------- validation: runs before a single vertex is written ----------
// out[0]=mesh count, out[1]=total output bytes, out[2]=meta offset, out[3]=meta length
extern "C" __attribute__((export_name("yspk_check"))) i32 yspk_check(const u8* f, u32 n, u32* out) {
  if (n < HEADER) return E_SHORT;
  if (n > MAX_FILE) return E_SIZE;
  if (rd32(f) != YSPK_MAGIC) return E_MAGIC;
  if ((rd32(f + 4) & 0xffff) != YSPK_VERSION) return E_VERSION;
  u32 meshes = rd32(f + 8), size = rd32(f + 12), crc = rd32(f + 16), meta = rd32(f + 20);
  if (size != n) return E_SIZE;
  if (meshes == 0 || meshes > MAX_MESHES || meta > MAX_META) return E_BUDGET;
  u32 tab = HEADER + meshes * RECORD;
  if (tab > n || meta > n - tab) return E_SHORT;
  if (crc32(f + HEADER, n - HEADER) != crc) return E_CRC;
  u32 verts = 0, inds = 0, bytes = 0, at = tab + ((meta + 3) & ~3u);
  for (u32 m = 0; m < meshes; m++) {
    const u8* r = f + HEADER + m * RECORD;
    u32 v = rd32(r + 16), k = rd32(r + 20), off = rd32(r + 24), il = rd32(r + 28);
    if (v == 0 || v > MAX_VERTS || k == 0 || k > MAX_INDICES || k % 3) return E_BUDGET;
    verts += v; inds += k;
    if (verts > MAX_VERTS || inds > MAX_INDICES) return E_BUDGET;
    if (off != at) return E_RECORD;                       // streams are contiguous, nothing hidden between them
    u32 need = v * 17;                                    // 6 pos + 3 nor + 4 tint + 4 lit
    if (off > n || need > n - off || il > n - off - need || il < k || il > k * 3) return E_STREAM;
    for (int q = 32; q < 60; q += 4) if (!finite_(rdf(r + q))) return E_FLOAT;
    at = off + need + il;
    bytes += v * 24 + ((k * (v > 65535 ? 4 : 2) + 3) & ~3u);
  }
  if (at != n) return E_SIZE;
  out[0] = meshes; out[1] = bytes; out[2] = tab; out[3] = meta;
  return OK;
}

// ---------- decode one file into GPU-ready arrays ----------
// dst layout per mesh: position f32x3 | normal i8x4 | tint u8x4 | lit u8x4 | index u16/u32
extern "C" __attribute__((export_name("yspk_decode"))) i32 yspk_decode(const u8* __restrict f, u32 n, u8* __restrict dst, u32 cap) {
  u32 info[4]; i32 e = yspk_check(f, n, info);
  if (e) return e;
  if (info[1] > cap) return E_SPACE;
  u8* o = dst;
  for (u32 m = 0; m < info[0]; m++) {
    const u8* r = f + HEADER + m * RECORD;
    const u32 v = rd32(r + 16), k = rd32(r + 20), il = rd32(r + 28);
    const u8* s = f + rd32(r + 24);
    const float sc = rdf(r + 32);
    float* pos = (float*)o;
    for (u32 a = 0; a < 3; a++) {                          // u16 delta, zigzag, split into low/high byte planes
      const u8 *lo = s + a * 2 * v, *hi = lo + v; const float org = rdf(r + 36 + a * 4);
      u32 acc = 0; float* d = pos + a;
      for (u32 i = 0; i < v; i++, d += 3) { u32 z = lo[i] | (u32)hi[i] << 8; acc = (acc + ((z >> 1) ^ (0u - (z & 1)))) & 0xffff; *d = org + (float)acc * sc; }
    }
    s += 6 * v; o += 12 * v;
    { const u8 *x = s, *y = s + v, *z = s + 2 * v; u8 a = 0, b = 0, c = 0; u32* d = (u32*)o;
      for (u32 i = 0; i < v; i++) { a += x[i]; b += y[i]; c += z[i]; d[i] = a | (u32)b << 8 | (u32)c << 16; } }
    s += 3 * v; o += 4 * v;
    { const u8 *x = s, *y = s + v, *z = s + 2 * v, *w = s + 3 * v; u8 a = 0, b = 0, c = 0, g = 0; u32* d = (u32*)o;
      for (u32 i = 0; i < v; i++) { a += x[i]; b += y[i]; c += z[i]; g += w[i]; d[i] = a | (u32)b << 8 | (u32)c << 16 | (u32)g << 24; } }
    s += 4 * v; o += 4 * v;
    { const u8 *x = s, *y = s + v, *z = s + 2 * v, *w = s + 3 * v; u8 g = 0, h = 0; u32* d = (u32*)o;   // green carries, red/blue ride on it
      for (u32 i = 0; i < v; i++) { g += x[i]; h += w[i]; d[i] = (u8)(g + y[i]) | (u32)g << 8 | (u32)(u8)(g + z[i]) << 16 | (u32)h << 24; } }
    s += 4 * v; o += 4 * v;
    const u8* end = s + il; u32 hw = 0; const bool wide = v > 65535; u16* d16 = (u16*)o; u32* d32 = (u32*)o;
    for (u32 i = 0; i < k; i++) {                          // distance back from the newest vertex, 1–3 byte varint
      if (s >= end) return E_STREAM;
      u32 b = *s++, x = b & 127;
      if (b & 128) { if (s >= end) return E_STREAM; b = *s++; x |= (b & 127) << 7; if (b & 128) { if (s >= end) return E_STREAM; b = *s++; if (b & 128) return E_STREAM; x |= b << 14; } }
      if (x > hw) return E_INDEX;
      u32 id = hw - x; if (id >= v) return E_INDEX;
      if (id == hw) hw++;
      if (wide) d32[i] = id; else d16[i] = (u16)id;
    }
    if (s != end) return E_STREAM;
    o += (k * (wide ? 4 : 2) + 3) & ~3u;
  }
  return (i32)info[1];
}
