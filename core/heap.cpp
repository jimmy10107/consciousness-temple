#include "yspk.h"
// bump arena on top of linear memory: one file in, arrays out, reset. No malloc, nothing to leak.
extern "C" u8 __heap_base;
static u32 top = 0;
extern "C" __attribute__((export_name("arena_reset"))) void arena_reset() { top = ((u32)&__heap_base + 15) & ~15u; }
extern "C" __attribute__((export_name("arena_alloc"))) u32 arena_alloc(u32 n) {
  if (!top) arena_reset();
  if (n > (64u << 20)) return 0;
  u32 p = top, end = (p + n + 15) & ~15u;
  u32 have = (u32)__builtin_wasm_memory_size(0) << 16;
  if (end > have && __builtin_wasm_memory_grow(0, (end - have + 65535) >> 16) == (unsigned long)-1) return 0;
  top = end; return p;
}
