#pragma once
#include "base.h"
enum : i32 { HN = 257, HALF = 128, CHUNKS = 8, NN = 512, PS = 24, PH = 48, MAXP = 1200, PLOTS = 16 };
extern float H[HN * HN], WL[HN * HN];
extern "C" { float ground(float, float); float water_at(float, float); i32 nav_blocked(float, float); }
struct Part { u8 x, z, y, type, rot; };
struct Plot { bool used; float ox, oz, oy; i32 yard; i32 n; Part p[MAXP]; u64 occ[PS * PS], ao[PS * PS]; };
struct Def { u8 w, d, h, flags; };                 // 佔幾格、多高（0.25 公尺一級）
enum : u8 { AO = 1, LIGHT = 2, SOFT = 4, INTERNAL = 8 };   // 會擋光、會發光、踩得過去、只給官方用
extern Plot plots[PLOTS]; extern const Def DEFS[]; extern const i32 NTYPE;
void nav_plot(const Plot&);
extern "C" i32 plot_put(i32, i32, i32, i32, i32, i32, i32);
