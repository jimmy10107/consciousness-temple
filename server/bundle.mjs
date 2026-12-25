// node server/bundle.mjs -> server/out/temple.js（一個檔，直接部署成 Edge Function）
import esbuild from 'esbuild'; import fs from 'fs';
await esbuild.build({ entryPoints: ['server/edge.ts'], bundle: true, format: 'esm', target: 'es2022', charset: 'utf8', external: ['npm:*'], outfile: 'server/out/temple.js', legalComments: 'none' }); console.log('server/out/temple.js', fs.statSync('server/out/temple.js').size, 'bytes');
