#include "base.h"
#ifdef __wasm__
extern "C" void* memset(void* d, int c, __SIZE_TYPE__ n) { __asm__("local.get %0\nlocal.get %1\nlocal.get %2\nmemory.fill 0" :: "r"(d), "r"(c), "r"(n)); return d; }
extern "C" void* memcpy(void* d, const void* s, __SIZE_TYPE__ n) { __asm__("local.get %0\nlocal.get %1\nlocal.get %2\nmemory.copy 0, 0" :: "r"(d), "r"(s), "r"(n)); return d; }
#endif
