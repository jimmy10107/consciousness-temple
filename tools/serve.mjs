// 本機伺服器：照 vercel.json 送標頭，並模擬 brotli。用法 node tools/serve.mjs <資料夾> <埠>
import http from 'http';import fs from 'fs';import path from 'path';import zlib from 'zlib';
const [dir, port] = [process.argv[2], +process.argv[3]];const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.wasm':'application/wasm','.jpg':'image/jpeg','.txt':'text/plain'};
let rules=[];try{rules=JSON.parse(fs.readFileSync('vercel.json')).headers}catch{}
const cache={};http.createServer((q,r)=>{const u=new URL(q.url,'http://x').pathname;const f=path.join(dir,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}
 const h={'Content-Type':T[path.extname(f)]||'application/octet-stream'};for(const x of rules)if(new RegExp('^'+x.source+'$').test(u))for(const k of x.headers)if(!/Strict|Allow-Origin/.test(k.key))h[k.key]=k.value.replace('; upgrade-insecure-requests','');
 let b=fs.readFileSync(f);if(/\.(html|js|css|wasm)$/.test(f)){b=cache[f+fs.statSync(f).mtimeMs]??=zlib.brotliCompressSync(b,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}});h['Content-Encoding']='br'}h['Content-Length']=b.length;r.writeHead(200,h);r.end(b)}).listen(port,()=>console.log('http://localhost:'+port));
