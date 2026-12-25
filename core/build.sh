#!/bin/sh
# C++ -> WebAssembly，只用系統的 clang 與 wasm-ld，不需要 emscripten
set -e
cd "$(dirname "$0")"; mkdir -p out
clang++ --target=wasm32 -nostdlib -fno-exceptions -fno-rtti -std=c++17 -O3 -msimd128 -mbulk-memory -mnontrapping-fptoint \
  -Wall -Wextra -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=65536 -Wl,--initial-memory=2097152 -Wl,--max-memory=67108864 \
  -o out/yspk.wasm yspk.cpp heap.cpp
ls -l out/yspk.wasm
clang++ --target=wasm32 -nostdlib -fno-exceptions -fno-rtti -std=c++17 -O3 -msimd128 -mbulk-memory \
  -Wall -Wextra -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=65536 -Wl,--initial-memory=2097152 -Wl,--max-memory=67108864 \
  -o out/sound.wasm sound.cpp heap.cpp
ls -l out/sound.wasm
