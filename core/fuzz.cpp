// 壞檔測試：拿正常檔亂改，重算校驗碼讓它混過第一關，看解碼器會不會越界。
// g++ -O1 -g -fsanitize=address,undefined fuzz.cpp -o /tmp/yfuzz && /tmp/yfuzz <秒數> <種子檔...>
#include "yspk.cpp"
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <ctime>
#include <vector>
#include <map>
typedef std::vector<u8> B; static unsigned long long S = 88172645463325252ull;
static u32 rnd() { S ^= S << 13; S ^= S >> 7; S ^= S << 17; return (u32)(S >> 16); }
static void put(B& b, size_t o, u32 v) { if (o + 4 <= b.size()) memcpy(&b[o], &v, 4); }
int main(int c, char** v) {
  int secs = atoi(v[1]); std::vector<B> seeds;
  for (int i = 2; i < c; i++) { FILE* f = fopen(v[i], "rb"); B b; int ch; while ((ch = fgetc(f)) != EOF) b.push_back(ch); fclose(f); seeds.push_back(b); }
  std::map<int, long> why; long n = 0; time_t t0 = time(0); const u32 odd[] = {0, 1, 2, 3, 0x7f, 0xff, 0xffff, 0x10000, 0x7fffffff, 0x80000000u, 0xffffffffu, 200000, 200001, 900000, 6u << 20};
  while (time(0) - t0 < secs) {
    B b = seeds[rnd() % seeds.size()]; int k = 1 + rnd() % 6;
    while (k--) switch (rnd() % 6) {
      case 0: b[rnd() % b.size()] = rnd(); break;
      case 1: put(b, (rnd() % ((b.size() < 160 ? b.size() : 160) / 4)) * 4, odd[rnd() % 15]); break;
      case 2: put(b, (rnd() % ((b.size() < 160 ? b.size() : 160) / 4)) * 4, rnd() % 4096); break;
      case 3: if (b.size() > 8) b.resize(b.size() - rnd() % 8); break;
      case 4: for (int j = rnd() % 9; j--;) b.push_back(rnd()); break;
      case 5: { size_t o = rnd() % b.size(); for (size_t j = o; j < b.size() && j < o + 12; j++) b[j] |= 0x80; } break;
    }
    if (b.size() >= HEADER && rnd() % 8) { put(b, 12, b.size()); put(b, 16, crc32(b.data() + HEADER, b.size() - HEADER)); }
    u8* f = (u8*)malloc(b.size()); memcpy(f, b.data(), b.size());          // exact-size: ASan 會抓到多讀一個位元組
    u32 o[4]; int e = yspk_check(f, b.size(), o);
    if (!e) { u8* d = (u8*)malloc(o[1]); e = yspk_decode(f, b.size(), d, o[1]); if (e > 0) e = 0; free(d); }
    why[e]++; n++; free(f);
  }
  printf("%ld files, no memory error\n", n); for (auto& w : why) printf("  code %d: %ld\n", w.first, w.second);
}
