// 建置：node build.mjs            -> dist/（正式版，不含除錯入口）
//       node build.mjs --debug    -> dist-debug/
//       node build.mjs --relative -> dist-relative/（相對路徑，可以放在任何子目錄或別的主機）
import fs from 'fs';import path from 'path';import crypto from 'crypto';import zlib from 'zlib';import { execFileSync } from 'child_process';import esbuild from 'esbuild';
const debug = process.argv.includes('--debug'), rel = process.argv.includes('--relative'), out = debug ? 'dist-debug' : rel ? 'dist-relative' : 'dist', at = (u) => (rel ? '.' + u : u), inCss = (u) => (rel ? '..' + u : u);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out + '/assets', { recursive: true });
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const put = (name, buf) => { const h = sha(buf).slice(0, 32), e = path.extname(name), f = `/assets/${path.basename(name, e)}.${h}${e}`; fs.writeFileSync(out + f, buf); return { url: f, sha: h, bytes: buf.length }; };
// 1. 資料檔：zopfli 壓縮，檔名就是內容的雜湊
const raw = 'core/out/packs-raw/', assets = {};
for (const [dir, f] of [...fs.readdirSync(raw).map(f => [raw, f]), ...fs.readdirSync('core/out').map(f => ['core/out/', f])].filter(([, f]) => /\.(yspk|wasm)$/.test(f))) {
  const src = fs.readFileSync(dir + f), key = 'src/.zcache/' + sha(src);
  if (!fs.existsSync(key)) { fs.mkdirSync('src/.zcache', { recursive: true }); execFileSync('python3', ['-I', '-c', 'import sys,zopfli.zlib as z;open(sys.argv[2],"wb").write(z.compress(open(sys.argv[1],"rb").read(),numiterations=15))', path.resolve(dir + f), path.resolve(key)]); }
  const z = fs.readFileSync(key); if (!zlib.inflateSync(z).equals(src)) throw new Error('zopfli ' + f);
  const p = put(f.replace('.wasm', '.wz'), z); assets[f] = { url: at(p.url), sha: p.sha, raw: src.length };
}
fs.writeFileSync('src/core/manifest.js', '// 由 build.mjs 產生\nexport const ASSETS = ' + JSON.stringify(assets, null, 1) + ';\n');
// 2. 程式
const js = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: ['es2020'], write: false, legalComments: 'none', charset: 'utf8', define: { __DEBUG__: String(debug), __PREVIEW__: String(rel) }, loader: { '.json': 'json' } });
const app = put('app.js', Buffer.from(js.outputFiles[0].contents));
// 3. 字型與樣式
const f0 = put('serif.woff2', fs.readFileSync('src/serif.woff2')), f1 = put('serif1.woff2', fs.readFileSync('src/serif1.woff2')), f2 = put('serif2.woff2', fs.readFileSync('src/serif2.woff2'));
let css = fs.readFileSync('src/style.css', 'utf8').replace('FONT0', inCss(f0.url)).replace('FONT1', inCss(f1.url)).replace('FONT2', inCss(f2.url));
css = (await esbuild.transform(css, { loader: 'css', minify: true })).code;
const st = put('style.css', Buffer.from(css));
// 4. 網頁骨架
let og = ''; if (fs.existsSync('src/og.jpg')) og = put('og.jpg', fs.readFileSync('src/og.jpg')).url;
const html = fs.readFileSync('src/index.html', 'utf8').replaceAll('{{app}}', at(app.url)).replaceAll('{{css}}', at(st.url)).replaceAll('{{font}}', at(f0.url)).replaceAll('{{wasm}}', assets['yspk.wasm'].url).replaceAll('{{forms}}', assets['forms.wasm'].url).replaceAll('{{precinct}}', assets['precinct.yspk'].url).replaceAll('{{og}}', og);
fs.writeFileSync(out + '/index.html', html);
fs.copyFileSync('src/robots.txt', out + '/robots.txt');
const list = []; const br = b => zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }).length;
for (const f of ['index.html', ...fs.readdirSync(out + '/assets').map(f => 'assets/' + f)]) { const b = fs.readFileSync(out + '/' + f); list.push([f.replace(/\.[0-9a-f]{32}/, ''), b.length, /\.(html|js|css|wasm)$/.test(f) ? br(b) : b.length]); }
console.table(Object.fromEntries(list.map(([f, a, b]) => [f, { bytes: a, transfer: b }])));
