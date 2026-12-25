// clang++/g++ -O1 -g -fsanitize=address,undefined -std=c++17 fuzz.cpp terrain.cpp nav.cpp plot.cpp codec.cpp -o /tmp/wfuzz && /tmp/wfuzz <秒數>
// 亂改作品檔、亂下座標，看有沒有任何一次讀寫越界
#include "world.h"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cmath>
extern "C" { void world_reset(u32); i32 stamp(i32, const float*); void nav_bake(); i32 plot_new(i32, float, float, float, i32); void plot_clear(i32); i32 plot_count(i32); void plot_nav(i32); i32 plot_take(i32, i32); i32 plot_pick(i32, float, float, float, float, float, float, float*); i32 plot_mesh(i32, i32); i32 plot_encode(i32, u8*, i32); i32 plot_decode(i32, const u8*, i32, i32); i32 path(float, float, float, float, float*, i32); i32 slide(float, float, float, float, float*); float stand(float, float); i32 chunk(i32, i32, i32); i32 scatter(i32, i32, i32, float*, i32); i32 part_mesh(i32, i32); i32 plot_part(i32, i32); }
int main(int c, char** v) {
  double sec = c > 1 ? atof(v[1]) : 10; M.pos = (float*)malloc(CAPV * 12); M.nor = (i8*)malloc(CAPV * 4); M.tint = (u8*)malloc(CAPV * 4); M.lit = (u8*)malloc(CAPV * 4); M.idx = (u32*)malloc(CAPI * 4); M.clear();
  world_reset(7); float f[8] = {-58 + 12, 16, 14, 14, 0, 0, 4, 1}; stamp(1, f); nav_bake(); plot_new(0, -58, 0, 4, 1); plot_new(1, 0, 0, 0, 0); srand(1); auto t0 = std::chrono::steady_clock::now(); auto R = [](int n) { return rand() % n; }; auto X = [&]() -> float { int k = R(40); return k == 0 ? NAN : k == 1 ? INFINITY : k == 2 ? -1e30f : k == 3 ? 1e9f : (rand() / (float)RAND_MAX - .5f) * (k < 8 ? 900 : 250); };
  static u8 b[9000], e[70000]; static float o[9000]; long n = 0, good = 0, meshes = 0; int len = 0;
  while (std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count() < sec) for (int k = 0; k < 200; k++, n++) {
    int m = R(10); if (m < 2 || len < 4) { plot_clear(0); int q = R(m ? 40 : 1300); for (int i = 0; i < q; i++) plot_put(0, R(24), R(24), R(24), R(48), R(4), R(2)); len = plot_encode(0, e, 9000); if (len < 0) len = 0; memcpy(b, e, len); }
    else if (m < 5) { int q = 1 + R(6); for (int i = 0; i < q && len; i++) b[R(len)] = (u8)R(256); } else if (m == 5) len = R(len + 1); else if (m == 6) { len = R(8300); for (int i = 0; i < len; i++) b[i] = (u8)R(256); b[0] = 1; }
    int r = plot_decode(1, b, len, R(2)); if (r >= 0) { good++; if (!R(6)) { plot_mesh(1, R(4) - 1); meshes++; } plot_nav(R(2)); if (r != plot_count(1)) abort(); }
    plot_put(R(20) - 2, R(40) - 5, R(40) - 5, R(40) - 5, R(70) - 5, R(8) - 2, R(2)); plot_take(R(20) - 2, R(1500) - 5); plot_part(R(20) - 2, R(1500) - 5); plot_pick(R(3), X(), X(), X(), X(), X(), X(), o); slide(X(), X(), X() * .01f, X() * .01f, o); stand(X(), X()); if (!R(60)) path(X(), X(), X(), X(), o, 1 + R(64)); if (!R(90)) { chunk(R(11) - 1, R(11) - 1, 1 << R(4)); scatter(R(11) - 1, R(11) - 1, R(4), o, R(2200)); part_mesh(R(30) - 2, R(6)); for (float& q : f) q = X(); }
    if (!R(4000)) { stamp(R(9) - 1, f); }
  }
  printf("%ld 次，%ld 個剛好合法，長了 %ld 次網格，沒有越界\n", n, good, meshes);
}
