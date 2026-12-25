// YSPK v1: one district (廟的一塊) = one data file. Data only, never code.
// All integers little-endian. See README for the byte layout.
#pragma once
typedef unsigned char u8; typedef unsigned short u16; typedef unsigned int u32; typedef int i32; typedef signed char i8;
enum : u32 {
  YSPK_MAGIC = 0x4B505359u,        // "YSPK"
  YSPK_VERSION = 1, HEADER = 32, RECORD = 64,
  MAX_MESHES = 32, MAX_VERTS = 200000, MAX_INDICES = 900000, MAX_META = 65536, MAX_FILE = 6u << 20,
};
enum Err : i32 { OK = 0, E_SHORT = -1, E_MAGIC = -2, E_VERSION = -3, E_SIZE = -4, E_CRC = -5, E_BUDGET = -6,
  E_RECORD = -7, E_STREAM = -8, E_INDEX = -9, E_SPACE = -10, E_FLOAT = -11 };
