// 把原本用程式即時算出來的幾何與光照，烘成 YSPK 資料檔。
// 用法：node bake.cjs   （讀 legacy/，寫到 out/packs-raw/）
const fs=require('fs'),path=require('path'),zlib=require('zlib');

globalThis.window=globalThis;globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>null,style:{}}),getElementById:()=>null,addEventListener(){},documentElement:{lang:''},body:{dataset:{},classList:{add(){},remove(){}}}};
globalThis.location={search:'',href:'http://x/'};globalThis.addEventListener=()=>{};globalThis.matchMedia=()=>({matches:false});
(0,eval)(fs.readFileSync(__dirname+'/legacy/data.js','utf8'));(0,eval)(fs.readFileSync(__dirname+'/legacy/hooked.js','utf8'));
const x=globalThis.__x,L=globalThis.__TEMPLE_DATA.light;
function light(name,counts){const t=L[name],a=zlib.inflateSync(Buffer.from(t.z,'base64')),o=t.n;if(counts.reduce((p,q)=>p+q)!==o)throw new Error('light count '+name);const c=new Uint8Array(o*4);let l=0,h=0;const u=f=>f>127?f-256:f,d=f=>f<0?0:f>255?255:f;for(let f=0;f<o;f++){l=(l+a[f])&255;h=(h+a[3*o+f])&255;c[f*4]=d(l+u(a[o+f]));c[f*4+1]=l;c[f*4+2]=d(l+u(a[2*o+f]));c[f*4+3]=h}let p=0;return counts.map(n=>c.slice(p*4,(p+=n)*4))}
const flat=(name,g,lmax=[0,0])=>({name,pos:g.attributes.position.array,nor:g.attributes.normal.array,tint:g.attributes.aTint.array,lit:g.attributes.aLit.array,idx:g.index.array,lmax});
// 依「第一次被用到」的順序重排頂點：索引會變成幾乎全是 0、1、2，壓縮後幾乎不佔空間
function reorder(m){const n=m.pos.length/3,map=new Int32Array(n).fill(-1);let c=0;for(const i of m.idx)if(map[i]<0)map[i]=c++;const pk=(a,s,T)=>{const o=new T(c*s);for(let i=0;i<n;i++)if(map[i]>=0)for(let k=0;k<s;k++)o[map[i]*s+k]=a[i*s+k];return o};return{...m,pos:pk(m.pos,3,Float32Array),nor:pk(m.nor,4,Int8Array),tint:pk(m.tint,4,Uint8Array),lit:pk(m.lit,4,Uint8Array),idx:Uint32Array.from(m.idx,i=>map[i]),dropped:n-c}}
let crcT=new Uint32Array(256).map((_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;return c>>>0});
const crc32=b=>{let c=~0>>>0;for(const v of b)c=(crcT[(c^v)&255]^(c>>>8))>>>0;return ~c>>>0};
function pack(file,meshes,meta){
  meshes=meshes.map(reorder);
  const M=Buffer.from(JSON.stringify(meta)),H=32,REC=64,tab=H+meshes.length*REC,metaPad=(M.length+3)&~3;
  // 整個檔案共用一個格子，讓相鄰的面在接縫處完全對齊
  let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const m of meshes)for(let i=0;i<m.pos.length;i++){const k=i%3;mn[k]=Math.min(mn[k],m.pos[i]);mx[k]=Math.max(mx[k],m.pos[i])}
  const scale=Math.fround(Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])/65535),org=mn.map(Math.fround);
  const recs=Buffer.alloc(meshes.length*REC),streams=[];let at=tab+metaPad,err=0;
  meshes.forEach((m,mi)=>{const n=m.pos.length/3,lo=[],hi=[];
    for(let a=0;a<3;a++){const l=Buffer.alloc(n),h=Buffer.alloc(n);let p=0;for(let i=0;i<n;i++){const q=Math.max(0,Math.min(65535,Math.round((m.pos[i*3+a]-org[a])/scale)));err=Math.max(err,Math.abs(org[a]+q*scale-m.pos[i*3+a]));let d=((q-p+32768)&65535)-32768;p=q;const z=((d<<1)^(d>>31))&65535;l[i]=z&255;h[i]=z>>8}lo.push(l);hi.push(h)}
    const P=Buffer.concat([lo[0],hi[0],lo[1],hi[1],lo[2],hi[2]]);
    const dl=(arr,s,ks)=>Buffer.concat(ks.map(k=>{const b=Buffer.alloc(n);let p=0;for(let i=0;i<n;i++){const v=arr[i*s+k]&255;b[i]=(v-p)&255;p=v}return b}));
    const N=dl(m.nor,4,[0,1,2]),T=dl(m.tint,4,[0,1,2,3]);
    const g=Buffer.alloc(n),r=Buffer.alloc(n),b=Buffer.alloc(n),w=Buffer.alloc(n);{let p=0,q=0;for(let i=0;i<n;i++){const G=m.lit[i*4+1];g[i]=(G-p)&255;p=G;r[i]=(m.lit[i*4]-G)&255;b[i]=(m.lit[i*4+2]-G)&255;const h=m.lit[i*4+3];w[i]=(h-q)&255;q=h}}
    const ix=[];let hw=0;for(const id of m.idx){let v=hw-id;if(v<0)throw new Error('order');if(id===hw)hw++;while(v>127){ix.push(v&127|128);v>>=7}ix.push(v)}
    const S=Buffer.concat([P,N,T,g,r,b,w,Buffer.from(ix)]);const rec=recs.subarray(mi*REC);
    rec.write(m.name.slice(0,15),0,'latin1');rec.writeUInt32LE(n,16);rec.writeUInt32LE(m.idx.length,20);rec.writeUInt32LE(at,24);rec.writeUInt32LE(ix.length,28);rec.writeFloatLE(scale,32);org.forEach((o,k)=>rec.writeFloatLE(o,36+k*4));rec.writeFloatLE(m.lmax[0],48);rec.writeFloatLE(m.lmax[1],52);at+=S.length;streams.push(S)});
  const body=Buffer.concat([recs,M,Buffer.alloc(metaPad-M.length),...streams]),head=Buffer.alloc(H);
  head.writeUInt32LE(0x4B505359,0);head.writeUInt16LE(1,4);head.writeUInt32LE(meshes.length,8);head.writeUInt32LE(H+body.length,12);head.writeUInt32LE(crc32(body),16);head.writeUInt32LE(M.length,20);
  const out=Buffer.concat([head,body]);const dir=__dirname+'/out/packs-raw/';fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+file,out);
  const br=zlib.brotliCompressSync(out,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:11,[zlib.constants.BROTLI_PARAM_LGWIN]:22,[zlib.constants.BROTLI_PARAM_SIZE_HINT]:out.length}});
  console.log(file.padEnd(18),'verts',meshes.reduce((s,m)=>s+m.pos.length/3,0),'tris',meshes.reduce((s,m)=>s+m.idx.length/3,0),'raw',out.length,'br',br.length,'max err mm',(err*1000).toFixed(2),'dropped',meshes.reduce((s,m)=>s+m.dropped,0));
  return meshes}
const keep={};
{const P=x.Ap(),q=light('precinct',[P.main.count,P.doorL.count,P.doorR.count]),lm=L.precinct.max,w=x.W_(P.main,q[0]);
 keep.precinct=pack('precinct.yspk',[flat('front',w.front,lm),flat('back',w.back,lm),flat('doorL',x.yi(P.doorL,q[1]),lm),flat('doorR',x.yi(P.doorR,q[2]),lm),flat('lamp',x.yi(P.lamp),lm)],{id:'precinct',leaves:P.leaves.map(l=>l.map(v=>+v.toFixed(4)))})}
{const H=x.Lp();const lm=L.hall.max;keep.hall=pack('hall.yspk',[flat('main',x.yi(H.main,light('hall',[H.main.count])[0]),lm)],{id:'hall',hole:H.hole})}
{const I=x.Ug();keep.islands=pack('islands.yspk',I.map(o=>flat(o.id,x.yi(o.geo,light('island-'+o.id,[o.geo.count])[0]),L['island-'+o.id].max)),{id:'islands',isles:I.map(o=>({id:o.id,...(o.tips&&{tips:o.tips.map(l=>l.map(v=>+v.toFixed(4)))}),...(o.water&&{water:o.water})}))})}
module.exports=keep;
