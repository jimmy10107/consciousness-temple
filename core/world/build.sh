#!/bin/sh
# 世界核心 -> WebAssembly。不需要 emscripten，沒有任何匯入函式。
set -e
cd "$(dirname "$0")"; mkdir -p ../out
clang++ --target=wasm32 -nostdlib -fno-exceptions -fno-rtti -fno-threadsafe-statics -std=c++17 -O3 -msimd128 -mbulk-memory -mnontrapping-fptoint -fno-builtin-memset \
  -Wall -Wextra -Wl,--no-entry -Wl,--strip-all -Wl,--gc-sections -Wl,-z,stack-size=262144 -Wl,--max-memory=67108864 \
  -o ../out/world.wasm terrain.cpp nav.cpp plot.cpp codec.cpp mem.cpp ../heap.cpp
ls -l ../out/world.wasm
