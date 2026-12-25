// 新舊版對照：node tools/bench.mjs <輪數>。手機情境：CPU 慢 4 倍、下行 9 Mbps、延遲 85 ms（Chrome 的 Fast 4G 附近）
import { chromium } from 'playwright';
const N=+process.argv[2]||5;const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const R={old:[],new:[]},med=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
for(let i=0;i<N;i++)for(const [k,port] of [['old',8100],['new',8101]]){const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const s=await c.newCDPSession(p);await s.send('Network.enable');let bytes=0,at={};s.on('Network.loadingFinished',e=>bytes+=e.encodedDataLength);
 await s.send('Network.emulateNetworkConditions',{offline:false,latency:85,downloadThroughput:9e6/8,uploadThroughput:1.5e6/8});await s.send('Emulation.setCPUThrottlingRate',{rate:4});
 await p.addInitScript(()=>{window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push([e.startTime,e.duration]))).observe({type:'longtask',buffered:true});const t=setInterval(()=>{if(document.body&&!document.body.classList.contains('loading')&&document.querySelector('#acts')){window.__ready=performance.now();clearInterval(t)}},10)});
 await p.goto(`http://localhost:${port}/?debug&norender`,{waitUntil:'commit'});await p.waitForFunction(()=>window.__ready,null,{timeout:120000});const readyBytes=bytes;
 const m=await p.evaluate(()=>({fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,ready:window.__ready,lt:window.__lt.filter(e=>e[0]<window.__ready).map(e=>e[1])}));
 await p.waitForTimeout(2500);const total=bytes;
 const sc=await p.evaluate(async()=>{const T=window.__temple;T.stage.frozen=true;const o={};const go=async(n,f)=>{window.__lt.length=0;const t=performance.now();await f();o[n]=performance.now()-t;await new Promise(r=>setTimeout(r,120));o[n+'_block']=Math.max(0,...window.__lt.map(e=>e[1]))};
  const form=async f=>{T.motes.to(f,1);T.motes.set(f)};
  await go('hall',async()=>{await T.pose('hall','outside',{},{fresh:true});form('seat')});await go('space',async()=>{await T.pose('space','hallNear',{},{fresh:true,hall:true});form('temple')});await go('isles',async()=>form('isles'));await go('morning',async()=>{await T.pose('precinct','leaveFar',{},{fresh:true,mood:'morning'});form('gateCloud')});o.heap=performance.memory.usedJSHeapSize/1e6;return o});
 R[k].push({fcp:m.fcp,ready:m.ready,maxTask:Math.max(0,...m.lt),sumTask:m.lt.reduce((a,b)=>a+b,0),readyKB:readyBytes/1024,totalKB:total/1024,...sc});await c.close()}
const out={};for(const key of Object.keys(R.old[0]))out[key]={舊:+med(R.old.map(r=>r[key])).toFixed(0),新:+med(R.new.map(r=>r[key])).toFixed(0)};console.table(out);await b.close();
