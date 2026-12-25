// 世界核心共用：型別、數學、輸出用的網格。沒有 libc、沒有任何匯入函式。
#pragma once
#include "../yspk.h"
typedef unsigned long long u64;
#ifdef __wasm__
#define API(n) extern "C" __attribute__((export_name(#n)))
#else
#define API(n) extern "C"
#endif
extern "C" { void* memcpy(void*, const void*, __SIZE_TYPE__); void* memset(void*, int, __SIZE_TYPE__); }
static inline float fsqrt(float x) { return __builtin_sqrtf(x); }
static inline float ffloor(float x) { return __builtin_floorf(x); }
static inline float fabs_(float x) { return __builtin_fabsf(x); }
static inline float clampf(float x, float a, float b) { return x >= a ? (x > b ? b : x) : a; }   // 非數字會變成 a
static inline i32 clampi(i32 x, i32 a, i32 b) { return x < a ? a : x > b ? b : x; }
static inline float mix(float a, float b, float t) { return a + (b - a) * t; }
static inline float sstep(float a, float b, float x) { float t = clampf((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static inline float maxf(float a, float b) { return a > b ? a : b; }
static inline float minf(float a, float b) { return a < b ? a : b; }
const float PI = 3.14159265f;
static inline float fsin(float x) {                 // 誤差約 1e-4，做幾何夠用
  x = x / (2 * PI); x -= ffloor(x + 0.5f); x *= 2 * PI;
  if (x > PI / 2) x = PI - x; else if (x < -PI / 2) x = -PI - x;
  float y = x * x; return x * (1 - y / 6 * (1 - y / 20 * (1 - y / 42 * (1 - y / 72))));
}
static inline float fcos(float x) { return fsin(x + PI / 2); }
static inline bool ok(float f) { u32 v; memcpy(&v, &f, 4); return (v & 0x7f800000u) != 0x7f800000u && fabs_(f) < 1e5f; }
static inline u32 hash2(i32 x, i32 y, u32 s) { u32 h = (u32)x * 374761393u + (u32)y * 668265263u + s * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static inline float rnd2(i32 x, i32 y, u32 s) { return (float)(hash2(x, y, s) & 0xffffff) / 16777216.0f; }
struct Rng { u32 s; float f() { s = s * 1664525u + 1013904223u; return (float)(s >> 8) / 16777216.0f; } float r(float a, float b) { return a + (b - a) * f(); } };

struct V3 { float x, y, z; };
static inline V3 operator+(V3 a, V3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static inline V3 operator-(V3 a, V3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static inline V3 operator*(V3 a, float k) { return {a.x * k, a.y * k, a.z * k}; }
static inline float dot(V3 a, V3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V3 cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static inline V3 norm(V3 a) { float l = fsqrt(dot(a, a)); return l > 1e-9f ? a * (1 / l) : V3{0, 1, 0}; }
struct Col { float r, g, b; };
static inline Col operator*(Col a, float k) { return {a.r * k, a.g * k, a.b * k}; }
static inline Col mixc(Col a, Col b, float t) { return {mix(a.r, b.r, t), mix(a.g, b.g, t), mix(a.b, b.b, t)}; }
constexpr float lin(float c) { return c * (c * (c * 0.305306011f + 0.682171111f) + 0.012522878f); }
constexpr Col hex(u32 h) { return {lin((h >> 16 & 255) / 255.f), lin((h >> 8 & 255) / 255.f), lin((h & 255) / 255.f)}; }

// 和 YSPK 解出來的格式一樣：位置 f32x3、法線 i8x4、顏色 u8x4、光 u8x4、索引 u32
enum : u32 { CAPV = 300000, CAPI = 1000000 };
struct Mesh {
  float* pos; i8* nor; u8* tint; u8* lit; u32* idx; u32 nv, ni; bool full;
  void clear() { nv = ni = 0; full = false; }
  u32 v(V3 p, V3 n, Col c, float gloss, float sky, float lamp) {
    if (nv >= CAPV) { full = true; return 0; }
    u32 i = nv++; pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
    nor[i * 4] = (i8)(n.x * 127); nor[i * 4 + 1] = (i8)(n.y * 127); nor[i * 4 + 2] = (i8)(n.z * 127); nor[i * 4 + 3] = 0;
    tint[i * 4] = (u8)(clampf(c.r, 0, 1) * 255); tint[i * 4 + 1] = (u8)(clampf(c.g, 0, 1) * 255); tint[i * 4 + 2] = (u8)(clampf(c.b, 0, 1) * 255); tint[i * 4 + 3] = (u8)(clampf(gloss, 0, 1) * 255);
    u8 s = (u8)(fsqrt(clampf(sky, 0, 1)) * 255); lit[i * 4] = s; lit[i * 4 + 1] = s; lit[i * 4 + 2] = s; lit[i * 4 + 3] = (u8)(fsqrt(clampf(lamp, 0, 1)) * 255);
    return i;
  }
  void t(u32 a, u32 b, u32 c) { if (full || ni + 3 > CAPI) { full = true; return; } idx[ni++] = a; idx[ni++] = b; idx[ni++] = c; }
};
extern Mesh M;                    // 唯一一份輸出緩衝；JS 讀走以後就能再用
