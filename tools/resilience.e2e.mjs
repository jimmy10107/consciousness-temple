// 檔案壞掉、被改、載不到時，廟還走得完嗎（正式版）。node tools/resilience.e2e.mjs <埠>
import { chromium } from 'playwright';
const port=process.argv[2];const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const out={};
const run=async(name,rule)=>{const p=await (await b.newContext({viewport:{width:480,height:640}})).newPage();const ext=[];p.on('request',r=>{if(!r.url().startsWith(`http://localhost:${port}`)&&!/^(data|blob):/.test(r.url()))ext.push(r.url())});await p.addInitScript(()=>{window.__v=[];document.addEventListener('securitypolicyviolation',e=>window.__v.push(e.violatedDirective))});if(rule)await p.route(rule[0],rule[1]);
 await p.goto(`http://localhost:${port}/?debug`);await p.waitForFunction(()=>!document.body.classList.contains('loading'),null,{timeout:90000});await p.getByRole('button',{name:'關掉聲音走進去'}).waitFor({timeout:30000});
 out[name]=await p.evaluate(()=>({文字版:document.body.classList.contains('text'),可以進入:!!document.querySelector('#acts button'),除錯入口:!!window.__temple,違規:window.__v.length}));out[name].外部連線=ext.length;await p.close()};
await run('正常');
await run('WASM 載不到',[/yspk\..*\.wz/,r=>r.abort()]);
await run('廟的資料檔被改一個位元組',[/precinct/,async r=>{const x=await r.fetch();const y=Buffer.from(await x.body());y[5000]^=1;await r.fulfill({response:x,body:y})}]);
await run('光粒程式載不到',[/forms/,r=>r.abort()]);
{const p=await b.newPage();await p.goto(`http://localhost:${port}/`);out['擋外連與 eval']=await p.evaluate(async()=>{const r={};try{await fetch('https://example.com');r.fetch='沒擋'}catch{r.fetch='擋下'}await new Promise(k=>setTimeout(()=>{try{(0,eval)('1');r.eval='沒擋'}catch{r.eval='擋下'}k()}));return r});await p.close()}
console.log(JSON.stringify(out,null,1));await b.close();
