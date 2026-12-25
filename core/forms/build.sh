#!/bin/sh
# 產生 consts.h / const_bin.h，再編出 forms.wasm（SIMD，預設）與 forms.scalar.wasm（舊裝置備援）
set -e; cd "$(dirname "$0")"; mkdir -p dist; rm -f dist/*.wasm dist/*.br
[ "$1" = "--no-gen" ] || node gen_consts.mjs
F="--target=wasm32 -std=c++17 -O3 -fno-math-errno -fno-exceptions -fno-rtti -nostdlib -ffreestanding -fno-builtin -Wall -Wno-unused-function -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=32768 -Wl,--initial-memory=2097152 -Wl,--gc-sections"
clang $F -msimd128 -mbulk-memory -o dist/a.wasm forms.cpp
clang $F -o dist/b.wasm forms.cpp
wasm-opt -O3 --enable-simd --enable-bulk-memory --enable-nontrapping-float-to-int -o dist/forms.wasm dist/a.wasm
wasm-opt -O3 -o dist/forms.scalar.wasm dist/b.wasm
rm dist/a.wasm dist/b.wasm; for f in dist/*.wasm; do brotli -f -q 11 -k "$f"; done; ls -l dist | awk '{print $5, $9}'
