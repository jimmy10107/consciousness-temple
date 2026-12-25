// 等價測試：C++ 解出來的，要跟原本 JS 即時算出來的一樣
import fs from 'fs';import {createRequire} from 'module';const require=createRequire(import.meta.url);
const keep=require('./bake.cjs');
const {instance}=await WebAssembly.instantiate(fs.readFileSync(new URL('.',import.meta.url).pathname+'out/yspk.wasm'),{});const w=instance.exports;
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
function decode(buf){w.arena_reset();const p=w.arena_alloc(buf.length);new Uint8Array(w.memory.buffer,p,buf.length).set(buf);const i=w.arena_alloc(16);let e=w.yspk_check(p,buf.length,i);if(e)return e;const info=[...new Uint32Array(w.memory.buffer,i,4)];const o=w.arena_alloc(info[1]);e=w.yspk_decode(p,buf.length,o,info[1]);return e<0?e:{o,info,p}}
for(const [name,meshes] of Object.entries(keep)){const buf=fs.readFileSync(`${new URL('.',import.meta.url).pathname}out/packs-raw/${name}.yspk`);const t=[];let r;for(let i=0;i<41;i++){const s=performance.now();r=decode(buf);t.push(performance.now()-s)}
 let o=r.o,worst=0;for(const m of meshes){const n=m.pos.length/3,k=m.idx.length,M=w.memory.buffer;const pos=new Float32Array(M,o,n*3),nor=new Uint32Array(M,o+12*n,n),tint=new Uint8Array(M,o+16*n,n*4),lit=new Uint8Array(M,o+20*n,n*4),wide=n>65535,idx=wide?new Uint32Array(M,o+24*n,k):new Uint16Array(M,o+24*n,k);
  for(let i=0;i<n*3;i++)worst=Math.max(worst,Math.abs(pos[i]-m.pos[i]));const n8=new Int8Array(M,o+12*n,n*4);let d=0;for(let i=0;i<n*4;i++){if(i%4<3&&n8[i]!==m.nor[i])d++;if(tint[i]!==m.tint[i])d++;if(lit[i]!==m.lit[i])d++}for(let i=0;i<k;i++)if(idx[i]!==m.idx[i])d++;ok(d===0,name+'/'+m.name+' diff '+d);o+=24*n+((k*(wide?4:2)+3)&~3)}
 ok(worst<0.001,name+' pos');console.log(name,'decode median',med(t).toFixed(2),'ms','worst pos',(worst*1000).toFixed(2),'mm')}
// 壞檔要被擋下，而且要說得出原因
const g=fs.readFileSync(new URL('.',import.meta.url).pathname+'out/packs-raw/hall.yspk');const mut=(f)=>{const b=Buffer.from(g);f(b);return decode(b)};
ok(decode(g.subarray(0,10))===-1,'short');ok(mut(b=>b[0]=0)===-2,'magic');ok(mut(b=>b[4]=9)===-3,'version');ok(mut(b=>b[5000]^=1)===-5,'crc');ok(decode(g.subarray(0,g.length-1))===-4,'size');ok(mut(b=>b.writeUInt32LE(99,8))===-6,'mesh budget');
console.log(bad?`${bad} FAILED`:'all passed');process.exit(bad?1:0);
