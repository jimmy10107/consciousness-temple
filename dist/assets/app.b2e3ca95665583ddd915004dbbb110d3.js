var qd=Object.defineProperty;var Yd=(n,t,e)=>t in n?qd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Zc=(n,t,e)=>Yd(n,typeof t!="symbol"?t+"":t,e);var $c={status:"final",format:{line:"lines、prayers、opening、lit、seen、response、done、end 都是陣列，一個物件一行：{ text, hold, keep }。hold 是整行完全出現之後停留的秒數，不含淡入淡出。keep 為 true 時，這一行留著等下一行出現，兩行一起退場。不理會 keep、一次只放一行，也能正常閱讀。",replace:"{word}、{n}、{y}、{m}、{d} 是要代換的位置，代換後一律用 textContent。",alt:"alt 給讀螢幕的人，也給沒有立體畫面的版本當成這一場的說明。"},meta:{title:"意識廟",search:"意識廟是一座在瀏覽器裡走的廟。清晨，沒有人，從山門、香爐走到主殿，再到四座安靜的小島，走完大約十分鐘。不收費，不算命，寫的字不會送出去。"},gate:{title:"意識廟",subtitle:"清晨，一座沒有人的廟",duration:"走完大約十分鐘，隨時可以離開",enterWithSound:"開著聲音走進去",enterSilent:"關掉聲音走進去",soundNote:"裡面有很慢的曲子。聽不到的話，把手機聲音開大一點。",plaque:"意識廟",couplet:{right:"廟不在形",left:"有念則起"},lines:[{text:"天還沒全亮。",hold:3.5},{text:"石階是濕的，昨晚起過霧。",hold:4.5},{text:"這裡不用拜，也不用求。",hold:4.5,keep:!0},{text:"門沒有鎖。",hold:4}],action:"敲門環，把門打開",opening:[{text:"門有點重，等它一下。",hold:4}],next:"走進前埕",alt:"清晨的山門。屋脊兩端翹起，門關著，石階上有霧。"},incense:{lines:[{text:"爐裡的灰是昨天的。",hold:4},{text:"身、心、意，今天先顧哪一個？",hold:5}],choosePath:"今天先顧哪一個？",paths:{body:{name:"身",hint:"痠的、緊的、睡不好的",chosen:"好，先顧身體。",words:["肩膀","胃","藥袋","咬緊的牙","乾掉的眼睛","站了一天的腳","冰的手","躺下還醒著","還沒吃的早餐"]},mind:{name:"心",hint:"掛著的人，沒講完的話",chosen:"好，先顧心裡的事。",words:["還沒回的訊息","留下來的外套","吵到一半的架","一個人的晚餐","刪不掉的照片","說了沒事的那天","那聲對不起","委屈","想念"]},will:{name:"意",hint:"明天的事，還沒定的事",chosen:"好，先顧還沒定的事。",words:["明天的會議","房租","待辦清單","寫一半的辭呈","答應別人的事","停在第一頁的書","沒拆的紙箱","要不要搬回家","空著的週末"]}},action:"劃火柴，點一炷香",lit:[{text:"火著了，煙慢慢直起來。",hold:4.5}],chooseWord:"哪一個比較靠近你現在？",own:{open:"都不像，我自己寫",label:"自己寫，8 個字以內",placeholder:"例如：陽台那盆花",limit:8,submit:"用我寫的這幾個字",back:"回去看那九個"},privacy:"寫的字只在這個畫面，不會送出去",seen:[{text:"{word}",hold:3.5,keep:!0},{text:"放在爐前了。",hold:4}],next:"往主殿走",alt:"前埕中間有一座銅香爐，後面是主殿。天還是灰的。"},hall:{enter:"跨過門檻，走進主殿",lines:[{text:"正中間的座是空的。",hold:4.5},{text:"可以想著一個人，也可以不想。",hold:5}],choose:"要讀一段，還是自己寫？",action:"讀寫好的這一段",prayers:{body:[{text:"今天這個身體，走到這裡了。",hold:5.5},{text:"有痠的地方，也有睡不著的晚上。",hold:6},{text:"沒有人要它馬上好起來。",hold:5},{text:"願它累了，有地方可以靠。",hold:5.5,keep:!0},{text:"渴了，手邊有一杯溫水。",hold:5.5},{text:"夜裡醒來，聽得見自己的呼吸。",hold:6},{text:"天亮以前，先這樣就好。",hold:5.5}],mind:[{text:"心裡有一個人，或一件事。",hold:5.5},{text:"講得出來的，就在這裡講。",hold:5.5,keep:!0},{text:"講不出來的，放著也可以。",hold:5.5},{text:"想念的時候，就讓它想念。",hold:5.5},{text:"還在生氣，也先坐一下。",hold:5.5},{text:"今天不用把它想通。",hold:5},{text:"外面的天色，自己會亮。",hold:5.5}],will:[{text:"有些事想了很久，還沒有決定。",hold:6},{text:"明天要見的人，明天再見。",hold:5.5},{text:"答應過的，來不及的，先擱門口。",hold:6},{text:"願手邊的事，一次只來一件。",hold:5.5},{text:"路上想停，就停一下。",hold:5},{text:"燈不用全開，看得到腳邊就夠。",hold:6},{text:"其他的，等天亮了再說。",hold:5.5}]},own:{open:"寫我自己的話",label:"寫你想說的，60 個字以內",placeholder:"一句也可以，不通順也可以",limit:60,submit:"把這段話放到座前",back:"不寫了，讀寫好的那段",privacy:"寫的字只在這個畫面，不會送出去"},silent:"不讀也不寫，站一下",response:[{text:"光落在座上了。",hold:5},{text:"可以再站一會兒。",hold:5}],next:"往殿後走",plaque:"萬法歸心",alt:"主殿裡面。木柱很高，供桌後面有一個空的座，光從上面下來。"},threshold:{lines:[{text:"屋頂慢慢變薄。",hold:4.5},{text:"牆退開，剩下幾條線。",hold:4.5},{text:"腳下還是穩的。",hold:4.5,keep:!0},{text:"再往前，是夜裡。",hold:4.5}],action:"繼續往前走",alt:"屋頂和牆變成線，線變成光點，灰色慢慢變成深藍。"},islands:{lines:[{text:"這裡很暗，也很安靜。",hold:4.5},{text:"遠處浮著四座小島。",hold:4,keep:!0},{text:"去一座就夠，想多走也可以。",hold:5}],choose:"想去哪一座？",visited:"去過了",back:"回到四座小島",next:"離開小島，走回清晨",heal:{name:"療癒",hint:"跟著一團光，呼吸六次",duration:"約 75 秒",action:"過去，跟著光呼吸",lines:[{text:"光變大，吸氣。光變小，吐氣。",hold:5.5},{text:"跟不上就照自己的，頭暈就停。",hold:5.5}],breath:{in:"吸",hold:"停",out:"吐",last:"最後一次"},done:[{text:"六次都過去了。",hold:4,keep:!0},{text:"光還會亮一會兒。",hold:5}],again:"再呼吸六次"},memory:{name:"記憶",hint:"把一件事寫在水面上",duration:"約 60 秒",action:"過去，在水面上寫字",lines:[{text:"想到什麼，就寫在水面上。",hold:5},{text:"字會自己散開，沉下去。",hold:5}],label:"寫一件事，40 個字以內",placeholder:"例如：那年冬天的車站",limit:40,submit:"把字放到水面上",privacy:"這裡不存檔，字散了就沒有了",done:[{text:"字沉下去了。",hold:4.5,keep:!0},{text:"那件事還在你那裡。",hold:6}],again:"再寫一件事"},future:{name:"未來",hint:"在遠處放一盞燈",duration:"約 60 秒",action:"過去，點一盞燈",lines:[{text:"前面有塊石頭，剛好放一盞燈。",hold:5},{text:"寫一件小事，小到今天做得完。",hold:5.5}],label:"寫一件小事，20 個字以內",placeholder:"例如：把杯子洗起來",limit:20,submit:"把燈放在石頭上",privacy:"寫的字只在這個畫面，不會送出去",walk:"往回走幾步",done:[{text:"走遠了，回頭看。",hold:4.5},{text:"燈還亮著。",hold:5,keep:!0},{text:"不急，今天先放著也可以。",hold:5.5}],again:"再放一盞燈"},together:{name:"集體",hint:"跟世界時間同一個拍子",duration:"約 60 秒，想多久都行",action:"過去，跟著這個拍子",lines:[{text:"這團光每 12 秒呼吸一次。",hold:5},{text:"拍子照世界時間走，沒有連線。",hold:5.5},{text:"誰在哪裡打開，都是同一拍。",hold:5.5},{text:"現在有沒有別人，這裡不知道。",hold:6}],breath:{in:"吸",hold:"停",out:"吐"},note:"裝置的時鐘準，拍子才會對上",done:[{text:"拍子會一直在。",hold:5.5}],again:"再待一會兒"},alt:"很暗的空間，遠處有星光，水面上浮著四座小島。"},leave:{lines:[{text:"天比剛才亮了一點。",hold:4.5,keep:!0},{text:"石階乾了一半。",hold:5}],silence:{open:"坐 30 秒，什麼都不做",skip:"不坐了，直接拿紙",stop:"先起來",done:[{text:"三十秒到了。",hold:4}]},action:"看今天的紙",closing:{body:"水在手邊，累了就靠一下。",mind:"心裡那件事，今天有位子坐。",will:"燈照到腳邊，今天走到這裡。"},paper:{title:"意識廟",seal:"意識廟",pathLabel:"今天顧的",wordLabel:"帶來的",noWord:"沒有寫，也可以",help:"想找人說話，打 1925，每天 24 小時",footer:"廟不在形，有念則起",alt:"今天的紙：課題、心念、日期和一句話",dateFormat:"{y} 年 {m} 月 {d} 日"},save:"把這張紙存成圖片",saved:"存好了",saveFallback:"手機長按這張圖片，電腦按右鍵，就能存下來",saveNote:"圖片只存在你的手機或電腦裡",end:[{text:"門沒有鎖，走的時候不用關。",hold:6}],again:"回到山門，再走一次",alt:"回到山門外。天比來的時候亮，霧薄了。",withIncense:[{text:"爐裡那炷香，還剩一小截。",hold:5}]},ui:{skip:"跳過這一段",exit:"直接離開",exitTitle:"現在就走嗎？",exitBody:"離開以後，寫過的字會消失。",exitLeave:"離開這裡",exitPaper:"拿今天的紙再走",exitStay:"留下來，繼續走",exited:"你已經離開了，這一頁可以關掉。",soundOn:"打開聲音",soundOff:"關掉聲音",help:"需要有人說話",about:"這是什麼地方",close:"關起來，回到廟裡",moveTouch:"點一下，往前走",moveHold:"按住，慢慢往前走",moveKey:"按空白鍵，往前走",look:"拖著畫面，可以看看四周",continue:"看下一行",loading:"天快亮了，等一下。",loadingSlow:"網路有點慢，廟還在路上。",loadError:"廟沒有載進來。",reload:"重新載入這一頁",noWebgl:[{text:"這台裝置畫不出立體的廟。",hold:4.5,keep:!0},{text:"改用文字走，路是一樣的。",hold:4.5}],textMode:"改用文字走一趟",fieldHelp:"沒有人看得到你寫的字。想找人說話，打 1925，每天 24 小時。",motionReduced:"鏡頭不移動，改用淡入淡出",charsLeft:"還可以寫 {n} 個字",empty:"還沒寫字，也可以直接往前。",door:"門環",charsOver:"多了 {n} 個字",tooLong:"這裡只寫得下 {n} 個字。"},about:{title:"這是什麼地方",sections:[{heading:"這是什麼",body:["一座用程式畫出來的廟。時間停在清晨，沒有人。從山門走到香爐、主殿，再到四座小島，慢慢走大約十分鐘。"]},{heading:"這裡不做的事",body:["意識廟不屬於任何宗教團體，殿裡沒有神像，也沒有神明的名號。","不收費，不算命，不說靈驗。","它不能代替看醫生或諮商。需要有人說話的時候，右上角有電話。"]},{heading:"你寫的字去了哪裡",body:["只在你眼前的畫面裡。不會送出去，也不會存起來，關掉這一頁就沒有了。","會留下來的，只有你自己存的那張紙。"]},{heading:"集體島怎麼對拍子",body:["它讀你裝置上的時鐘，每 12 秒呼吸一次。大家的時鐘差不多準，拍子就差不多同時。這裡沒有連線，也不知道有沒有別人。"]},{heading:"畫面和聲音怎麼做的",body:["廟、霧和光都是用程式畫的，沒有用照片。立體畫面靠開源的 Three.js，匾額和對聯的字是思源宋體。","曲子、風、鳥、火、木頭和鐘是瀏覽器當場合成的，沒有錄音，所以每次聽到的都有一點不同。"]}],close:"關起來，回到廟裡"},help:{title:"需要有人說話",intro:["想找人說說話，可以打這幾支電話。","不用先想好要說什麼。"],lines:[{number:"1925",tel:"tel:1925",name:"安心專線",by:"衛生福利部",hours:["每天 24 小時"],cost:"市話、手機都免付費",call:"撥打 1925",source:"https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html",sources:["https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html","https://mohw.gov.tw/cp-16-50587-1.html"],checked:"2026-12-24"},{number:"1995",tel:"tel:1995",name:"生命線",by:"國際生命線台灣總會",hours:["每天 24 小時"],cost:"通話費看你的電信公司",call:"撥打 1995",source:"https://www.life1995.org.tw/?aid=2&iid=3",sources:["https://www.life1995.org.tw/?aid=2&iid=3","https://www.life1995.org.tw/?aid=2&iid=2","https://www.life1995.org.tw/?aid=1"],checked:"2026-12-24"},{number:"1980",tel:"tel:1980",name:"張老師",by:"張老師基金會",hours:["週一到週六 9:00–12:00、14:00–17:00、18:00–21:30","週日 9:00–12:00、14:00–17:00","各地時段可能不同"],cost:"中華電信用戶直撥免費",call:"撥打 1980",source:"https://www.1980.org.tw/service_item_show.php?service_item_id=1",sources:["https://www.1980.org.tw/service_item_show.php?service_item_id=1","https://www.1980.org.tw/news_show.php?news_id=576"],checked:"2026-12-24"}],urgent:"如果現在就有危險，請先打 119。",note:"這幾支號碼要在台灣撥打。",close:"關起來，回到廟裡",checkedNote:"號碼和時間查證於 2026 年 12 月 24 日",harm:"有人傷害你，打 113 保護專線，每天 24 小時。"},safety:{title:"先停在這裡一下",lines:["你寫的這句，聽起來很重。","這一頁沒有連到任何人，我們看不到，也沒辦法回你。請找一個現在就能回你話的人。","如果你想過要結束自己的生命，現在就可以打 1925，每天 24 小時，免付費。"],urgent:"如果現在就有危險，打 119，或請身邊的人過來陪你。",distance:"手邊有可能傷到自己的東西，先放到拿不到的地方。",call:"打 1925",more:"看其他電話",leave:"離開這裡",stay:"我現在安全，先待在這裡",after:["你寫的那句沒有留下來，也不會印在紙上。","想找人說話，右上角一直有電話。"]}};var $d={gate:0,court:1,drift:2,gateCloud:3,shaft:4,seat:5,temple:6,stars:7,isles:8,heal:9,memory:10,future:11,together:12,word:13,ink:14,sunk:15},Kd={hall:0,precinct:1,heal:2,memory:3,future:4,together:5},Kc=["heal","memory","future","together"],Jd={heal:[-9.3,-1,-26,.8],memory:[-3.1,-2.7,-23.5,.8],future:[3.9,.35,-30.5,.86],together:[8.9,-1.6,-25,.8]};var jd=n=>n.length*977+n.charCodeAt(0);async function Jc(n){typeof Response<"u"&&n instanceof Response&&(n=await n.arrayBuffer());let t=n instanceof WebAssembly.Module?n:await WebAssembly.compile(n),e=(await WebAssembly.instantiate(t,{})).exports;e.init();let i=()=>new Uint8Array(e.memory.buffer),s=new Map,r=null,a=l=>{let c=Kc.flatMap(f=>l[f]),h=c.join();if(h===r)return;r=h;let u=e.mark(),d=e.alloc(128);new Float64Array(e.memory.buffer,d,16).set(c),e.set_islands(d),e.release(u)},o=(l,c)=>{if(s.has(l))return;if(!c)throw new Error(`forms: ${l} 需要幾何`);s.set(l,!0);let h=(c.triCount??c.idx.length/3)*3,u=e.alloc(c.pos.length*4+16),d=e.alloc(h*4);new Float32Array(e.memory.buffer,u,c.pos.length).set(c.pos),new Uint32Array(e.memory.buffer,d,h).set(h===c.idx.length?c.idx:c.idx.subarray(0,h)),e.set_geo(Kd[l],u,d,h/3)};return a(Jd),{exports:e,setIslands:a,setGeo:o,get memoryBytes(){return e.memory.buffer.byteLength},build(l,c,h,u,d={}){let f=$d[l];if(f===void 0)throw new Error("forms: 沒有這組 "+l);d.islands&&a(d.islands),l==="temple"?o("hall",u):l==="gateCloud"?o("precinct",u):l==="isles"?Kc.forEach(v=>o(v,u[v])):l==="together"&&o("together",u.together||u);let g=e.mark();try{if(f>=13){let p=d.bitmap,_=e.alloc(p.data.length),M=e.alloc((p.width+1>>1)*(p.height+1>>1)*4+4),x=e.alloc(64);if(i().set(p.data,_),!e.set_bitmap(_,p.width,p.height,M))return null;new Float64Array(e.memory.buffer,x,8).set(f===13?[d.x,d.y,d.z,d.w,d.h]:[d.w,d.h,d.waterY??.22]),e.set_params(x)}let v=e.alloc((c+400)*16);if(!v)throw new Error("forms: 記憶體不足");e.build(f,c,jd(l),v);let m=new Float32Array(e.memory.buffer,v,c*4);return h?(h.set(m),h):m.slice()}finally{e.release(g)}}}}var jc={"hall.yspk":{url:"/assets/hall.ba4ae4078f7f121f87c8741bcfe32a56.yspk",sha:"ba4ae4078f7f121f87c8741bcfe32a56",raw:785053},"islands.yspk":{url:"/assets/islands.056857307d55f71cc203bfaa97563f89.yspk",sha:"056857307d55f71cc203bfaa97563f89",raw:472433},"precinct.yspk":{url:"/assets/precinct.4c338006fbbf77f28500e5772619a6fb.yspk",sha:"4c338006fbbf77f28500e5772619a6fb",raw:2574461},"forms.wasm":{url:"/assets/forms.87feb588526897e678e3015a83ad53e9.wz",sha:"87feb588526897e678e3015a83ad53e9",raw:246513},"sound.wasm":{url:"/assets/sound.5b2c588015077f03641842d2ff0c82d4.wz",sha:"5b2c588015077f03641842d2ff0c82d4",raw:3308},"yspk.wasm":{url:"/assets/yspk.1dab02c326bc7f029d477afd3551d9f0.wz",sha:"1dab02c326bc7f029d477afd3551d9f0",raw:3601}};var Qd=64,wr=new Map,tf=()=>di("yspk.wasm").then(async n=>(await WebAssembly.instantiate(n,{})).instance.exports),qa,Ya,Za=null,ef=()=>Ya??(Ya=di("forms.wasm").then(Jc).then(n=>Za=n).catch(n=>{Ya=null,console.warn("forms",n.message)}));function Qc(n,t,e,i){if(!Za||n==="none")return null;let s=n==="temple"?e.hall:n==="gateCloud"?e.precinct:n==="isles"||n==="together"?e.isles:null;try{return Za.build(n,t,null,s,e.islands?{...i,islands:e.islands}:i||{})}catch(r){return console.warn(n,r.message),null}}async function nf(n,t){if(!t||!globalThis.crypto?.subtle)return!0;let e=new Uint8Array(await crypto.subtle.digest("SHA-256",n)),i="";for(let s=0;s<t.length/2;s++)i+=e[s].toString(16).padStart(2,"0");return i===t}async function sf(n,t){let e=new Uint8Array(t),i=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate")).getReader(),s=0;for(;;){let{done:r,value:a}=await i.read();if(r)break;if(s+a.length>t)throw i.cancel(),new Error("too big");e.set(a,s),s+=a.length}if(s!==t)throw new Error("short");return e}function rf(n,t){n.arena_reset();let e=n.arena_alloc(t.length),i=n.arena_alloc(16);if(!e||!i)throw new Error("yspk memory");new Uint8Array(n.memory.buffer,e,t.length).set(t);let s=n.yspk_check(e,t.length,i);if(s)throw new Error("yspk "+s);let[r,a,o,l]=new Uint32Array(n.memory.buffer,i,4),c=n.arena_alloc(a);if(!c)throw new Error("yspk memory");if(s=n.yspk_decode(e,t.length,c,a),s<0)throw new Error("yspk "+s);let h=n.memory.buffer.slice(c,c+a),u=new DataView(t.buffer,t.byteOffset,t.byteLength),d=[],f=0;for(let g=0;g<r;g++){let v=32+g*Qd,m=u.getUint32(v+16,!0),p=u.getUint32(v+20,!0),_=m>65535,M="";for(let x=0;x<16&&t[v+x];x++)M+=String.fromCharCode(t[v+x]);d.push({name:M,count:m,baked:!0,max:[u.getFloat32(v+48,!0),u.getFloat32(v+52,!0)],pos:new Float32Array(h,f,m*3),nor:new Int8Array(h,f+12*m,m*4),tint:new Uint8Array(h,f+16*m,m*4),lit:new Uint8Array(h,f+20*m,m*4),idx:_?new Uint32Array(h,f+24*m,p):new Uint16Array(h,f+24*m,p)}),f+=24*m+(p*(_?4:2)+3&-4)}return{meshes:d,meta:JSON.parse(new TextDecoder().decode(t.subarray(o,o+l)))}}function di(n){return wr.has(n)||wr.set(n,(async()=>{let t=jc[n];for(let e=0;;e++)try{let i=await fetch(t.url,e?{cache:"reload"}:void 0);if(!i.ok)throw new Error(n+" "+i.status);let s=await i.arrayBuffer();if(!await nf(s,t.sha))throw new Error(n+" hash");return await sf(s,t.raw)}catch(i){if(e>=2)throw wr.delete(n),i;await new Promise(s=>setTimeout(s,400*(e+1)))}})()),wr.get(n)}async function Sr(n){let[t,e]=await Promise.all([qa??(qa=tf().catch(s=>{throw qa=null,s})),di(n+".yspk"),ef()]),i=Object.assign(Object.create(null),rf(t,e));return i.meshes.forEach(s=>i[s.name]=s),i}var ae=null,$a=null,af=Math.PI*2,Ka=()=>$a??($a=di("sound.wasm").then(async n=>{ae=(await WebAssembly.instantiate(n,{})).instance.exports}).catch(n=>{$a=null,console.warn("sound",n.message)})),Ja=n=>n.next()*4294967296>>>0,fi=(n,t)=>new Float32Array(ae.memory.buffer,n,t);function th(n,t,e,i,s,r,a){if(!ae)return!1;ae.arena_reset();let o=(t-e>>8)+1,l=ae.arena_alloc(o*4),c=ae.arena_alloc(t*4),h=fi(l,o);for(let u=0;u<o;u++){let d=i.dark+(i.bright-i.dark)*Math.exp(-u*256/s*3.2/Math.sqrt(i.rt));h[u]=1-Math.exp(-af*d/s)}return ae.reverb(c,t,e,Math.exp(-Math.log(1e3)/i.rt/s),Math.exp(-1/(i.build*s)),l,Ja(r),a),n.set(fi(c,t)),!0}function eh(n,t,e,i,s){if(!ae)return!1;ae.arena_reset();let r=ae.arena_alloc(t*4),a=ae.arena_alloc((t+e)*4),o=Math.PI*.5/e;return ae.noise(r,a,t,e,i?1:0,Ja(s),Math.cos(o),Math.sin(o)),n.set(fi(r,t)),!0}function nh(n,t,e){if(!ae)return!1;ae.arena_reset();let i=ae.arena_alloc(t*4);ae.zero(i,t);for(let[s,r,a]of e)ae.tone(i,t,2*Math.cos(s),Math.sin(-s),Math.sin(-2*s),r,a);return n.set(fi(i,t)),!0}function ih(n,t,e,i,s,r,a){if(!ae||e<256)return!1;ae.arena_reset();let o=ae.arena_alloc(e*4);ae.partial(o,e,Math.cos(i),Math.sin(i),s,r,a);let l=fi(o,e);for(let c=0;c<e;c++)n[t+c]+=l[c];return!0}var sh=n=>{let t=ae.arena_alloc(n.length*40);return n.forEach((e,i)=>new Float64Array(ae.memory.buffer,t+i*40,5).set(e.k)),t};function rh(n,t,e,i,s,r,a){if(!ae||e<256||a.length>4)return!1;ae.arena_reset();let o=sh(a),l=ae.arena_alloc(e*4);ae.hiss(l,e,Ja(s),o,a.length);let c=fi(l,e);for(let h=0;h<e;h++)n[t+h]+=c[h]*r(h/i,h/e);return!0}function ah(n,t,e,i){if(!ae)return null;let s=0;for(let r of n){ae.arena_reset();let a=sh([t]),o=ae.arena_alloc(r.length*4);fi(o,r.length).set(r),s=Math.max(s,ae.polish(o,r.length,a,e,i)),r.set(fi(o,r.length))}return s}var of=0,oh=1,lf=2;var pu=1,cf=2,$n=3,Cn=0,Ne=1,nn=2,Mi=0,ms=1,ti=2,lh=3,ch=4,Xl=5,Jn=100,hf=101,uf=102,df=103,ff=104,pf=200,ql=201,mf=202,gf=203,Po=204,$s=205,vf=206,xf=207,yf=208,_f=209,Mf=210,bf=211,wf=212,Sf=213,Tf=214,Io=0,Lo=1,Do=2,ys=3,Uo=4,No=5,Fo=6,zo=7,mu=0,Af=1,Ef=2,bi=0,Cf=1,Rf=2,Pf=3,Yl=4,If=5,Lf=6,Df=7;var gu=300,_s=301,Ms=302,Oo=303,ko=304,ba=306,Ks=1e3,Vi=1001,Bo=1002,He=1003,Uf=1004;var Tr=1005;var fn=1006,ja=1007;var Un=1008;var ei=1009,vu=1010,xu=1011,Js=1012,Zl=1013,ni=1014,Nn=1015,sr=1016,$l=1017,Kl=1018,bs=1020,yu=35902,_u=1021,Mu=1022,En=1023,bu=1024,wu=1025,gs=1026,ws=1027,Jl=1028,jl=1029,Su=1030,Ql=1031;var tc=1033,jr=33776,Qr=33777,ta=33778,ea=33779,Vo=35840,Ho=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,$o=37809,Ko=37810,Jo=37811,jo=37812,Qo=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,na=36492,ll=36494,cl=36495,Tu=36283,hl=36284,ul=36285,dl=36286;var ia=2300,fl=2301,Qa=2302,hh=2400,uh=2401,dh=2402;var Nf=3200,Ff=3201;var zf=0,Of=1,_i="",dn="srgb",Rs="srgb-linear",wa="linear",fe="srgb";var Qi=7680;var fh=519,kf=512,Bf=513,Vf=514,Au=515,Hf=516,Gf=517,Wf=518,Xf=519,ph=35044;var mh="300 es",jn=2e3,sa=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,pl=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function en(n,t,e){return Math.max(t,Math.min(e,n))}function qf(n,t){return(n%t+t)%t}function eo(n,t,e){return(1-e)*n+e*t}function Os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],M=s[4],x=s[7],C=s[2],T=s[5],A=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*m+o*M+l*T,r[6]=a*p+o*x+l*A,r[1]=c*v+h*_+u*C,r[4]=c*m+h*M+u*T,r[7]=c*p+h*x+u*A,r[2]=d*v+f*_+g*C,r[5]=d*m+f*M+g*T,r[8]=d*p+f*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},no=new Gt;function Eu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=ra("canvas");return n.style.display="block",n}var gh={};function qs(n){n in gh||(gh[n]=!0,console.warn(n))}function Zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function $f(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=vs(n.r),n.g=vs(n.g),n.b=vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vh=[.64,.33,.3,.6,.15,.06],xh=[.2126,.7152,.0722],yh=[.3127,.329],_h=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Rs]:{primaries:vh,whitePoint:yh,transfer:wa,toXYZ:_h,fromXYZ:Mh,luminanceCoefficients:xh,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:vh,whitePoint:yh,transfer:fe,toXYZ:_h,fromXYZ:Mh,luminanceCoefficients:xh,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var ts,ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=ra("canvas")),ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jf=0,sn=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=fn,a=Un,o=En,l=ei,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=rr(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=gu;sn.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(f+1)/2,C=(p+1)/2,T=(h+d)/4,A=(u+v)/4,P=(g+m)/4;return M>x&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=A/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=P/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let C=Math.sqrt(M),T=Math.atan2(C,p*_);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}let x=o*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new O,bh=new Si,ii=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Er.subVectors(this.max,ks),es.subVectors(t.a,ks),ns.subVectors(t.b,ks),is.subVectors(t.c,ks),pi.subVectors(ns,es),mi.subVectors(is,ns),Li.subVectors(es,is);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return!ro(e,es,ns,is,Er)||(e=[1,0,0,0,1,0,0,0,1],!ro(e,es,ns,is,Er))?!1:(Cr.crossVectors(pi,mi),e=[Cr.x,Cr.y,Cr.z],ro(e,es,ns,is,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new O,new O,new O,new O,new O,new O,new O,new O],Sn=new O,Ar=new ii,es=new O,ns=new O,is=new O,pi=new O,mi=new O,Li=new O,ks=new O,Er=new O,Cr=new O,Di=new O;function ro(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Di.fromArray(n,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qf=new ii,Bs=new O,ao=new O,si=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(ao)),this.expandByPoint(Bs.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new O,oo=new O,Rr=new O,gi=new O,lo=new O,Pr=new O,co=new O,js=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){oo.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=gi.dot(this.direction),l=-gi.dot(Rr),c=gi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oo).addScaledVector(Rr,d),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,i,s,r){lo.subVectors(e,t),Pr.subVectors(i,t),co.crossVectors(lo,Pr);let a=this.direction.dot(co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);let l=o*this.direction.dot(Pr.crossVectors(gi,Pr));if(l<0)return null;let c=o*this.direction.dot(lo.cross(gi));if(c<0||l+c>a)return null;let h=-o*gi.dot(co);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),vi.crossVectors(i,an),vi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),vi.crossVectors(i,an)),vi.normalize(),Ir.crossVectors(an,vi),s[0]=vi.x,s[4]=Ir.x,s[8]=an.x,s[1]=vi.y,s[5]=Ir.y,s[9]=an.y,s[2]=vi.z,s[6]=Ir.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],M=i[7],x=i[11],C=i[15],T=s[0],A=s[4],P=s[8],w=s[12],y=s[1],R=s[5],B=s[9],k=s[13],H=s[2],Z=s[6],I=s[10],N=s[14],L=s[3],V=s[7],J=s[11],rt=s[15];return r[0]=a*T+o*y+l*H+c*L,r[4]=a*A+o*R+l*Z+c*V,r[8]=a*P+o*B+l*I+c*J,r[12]=a*w+o*k+l*N+c*rt,r[1]=h*T+u*y+d*H+f*L,r[5]=h*A+u*R+d*Z+f*V,r[9]=h*P+u*B+d*I+f*J,r[13]=h*w+u*k+d*N+f*rt,r[2]=g*T+v*y+m*H+p*L,r[6]=g*A+v*R+m*Z+p*V,r[10]=g*P+v*B+m*I+p*J,r[14]=g*w+v*k+m*N+p*rt,r[3]=_*T+M*y+x*H+C*L,r[7]=_*A+M*R+x*Z+C*V,r[11]=_*P+M*B+x*I+C*J,r[15]=_*w+M*k+x*N+C*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*_+i*M+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*A,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*A,t[4]=M*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=x*A,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=C*A,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,M=l*h,x=l*u,C=i.x,T=i.y,A=i.z;return s[0]=(1-(v+p))*C,s[1]=(f+x)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*A,s[9]=(m-_)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let c=1/r,h=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=jn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===jn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===sa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=jn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,v;if(o===jn)g=(a+r)*u,v=-2*u;else if(o===sa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new O,Tn=new ee,tp=new O(0,0,0),ep=new O(1,1,1),vi=new O,Ir=new O,an=new O,wh=new ee,Sh=new Si,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Th=new O,rs=new Si,qn=new ee,Lr=new O,Vs=new O,ip=new O,sp=new Si,Ah=new O(1,0,0),Eh=new O(0,1,0),Ch=new O(0,0,1),Rh={type:"added"},rp={type:"removed"},as={type:"childadded",child:null},ho={type:"childremoved",child:null},Ye=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new ri,i=new Si,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Gt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lr.copy(t):Lr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Vs,Lr,this.up):qn.lookAt(Lr,Vs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(qn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new O(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new O,Yn=new O,uo=new O,Zn=new O,os=new O,ls=new O,Ph=new O,fo=new O,po=new O,mo=new O,go=new ue,vo=new ue,xo=new ue,ki=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Yn.subVectors(i,e),uo.subVectors(t,e);let a=An.dot(An),o=An.dot(Yn),l=An.dot(uo),c=Yn.dot(Yn),h=Yn.dot(uo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return go.setScalar(0),vo.setScalar(0),xo.setScalar(0),go.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,i),xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(go,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Yn.subVectors(t,e),An.cross(Yn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),An.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,i),ls.subVectors(r,i),fo.subVectors(t,i);let l=os.dot(fo),c=ls.dot(fo);if(l<=0&&c<=0)return e.copy(i);po.subVectors(t,s);let h=os.dot(po),u=ls.dot(po);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(os,a);mo.subVectors(t,r);let f=os.dot(mo),g=ls.dot(mo);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ls,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ph.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ph,o);let p=1/(m+v+d);return a=v*p,o=d*p,e.copy(i).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function yo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=qf(t,1),e=en(e,0,1),i=en(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yo(a,r,t+1/3),this.g=yo(a,r,t),this.b=yo(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=Cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ie.fromWorkingColorSpace(Ve.copy(this),t),Math.round(en(Ve.r*255,0,255))*65536+Math.round(en(Ve.g*255,0,255))*256+Math.round(en(Ve.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=dn){ie.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Dr);let i=eo(xi.h,Dr.h,e),s=eo(xi.s,Dr.s,e),r=eo(xi.l,Dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new $t;$t.NAMES=Cu;var ap=0,Ti=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=rr(),this.name="",this.blending=ms,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=$s,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==Cn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Po&&(i.blendSrc=this.blendSrc),this.blendDst!==$s&&(i.blendDst=this.blendDst),this.blendEquation!==Jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hi=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new O,Ur=new Jt,pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ph,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ph&&(t.usage=this.usage),t}};var ca=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},op=0,un=new ee,_o=new Ye,cs=new O,on=new ii,Hs=new ii,Ue=new O,Re=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,i){return un.makeTranslation(t,e,i),this.applyMatrix4(un),this}scale(t,e,i){return un.makeScale(t,e,i),this.applyMatrix4(un),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(on.min,Hs.min),on.expandByPoint(Ue),Ue.addVectors(on.max,Hs.max),on.expandByPoint(Ue)):(on.expandByPoint(Hs.min),on.expandByPoint(Hs.max))}on.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Ue.add(cs)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let c=new O,h=new O,u=new O,d=new Jt,f=new Jt,g=new Jt,v=new O,m=new O;function p(P,w,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(v),o[w].add(v),o[y].add(v),l[P].add(m),l[w].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,w=_.length;P<w;++P){let y=_[P],R=y.start,B=y.count;for(let k=R,H=R+B;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new O,x=new O,C=new O,T=new O;function A(P){C.fromBufferAttribute(s,P),T.copy(C);let w=o[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(T,w);let R=x.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,w=_.length;P<w;++P){let y=_[P],R=y.start,B=y.count;for(let k=R,H=R+B;k<H;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new ee,Ui=new js,Nr=new si,Lh=new O,Fr=new O,zr=new O,Or=new O,Mo=new O,kr=new O,Dh=new O,Br=new O,Kt=class extends Ye{constructor(t=new Re,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,t),a?kr.addScaledVector(Mo,h):kr.addScaledVector(Mo.sub(e),h))}e.add(kr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Nr,Lh)===null||Ui.origin.distanceToSquared(Lh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){let T=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=Vr(this,p,t,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Vr(this,a,t,i,c,h,u,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){let T=x,A=x+1,P=x+2;s=Vr(this,p,t,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,M=m+1,x=m+2;s=Vr(this,a,t,i,c,h,u,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lp(n,t,e,i,s,r,a,o){let l;if(t.side===Ne?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Cn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:n}}function Vr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Fr),n.getVertexPosition(l,zr),n.getVertexPosition(c,Or);let h=lp(n,t,e,i,Fr,zr,Or,Dh);if(h){let u=new O;ki.getBarycoord(Dh,Fr,zr,Or,u),s&&(h.uv=ki.getInterpolatedAttribute(s,o,l,c,u,new Jt)),r&&(h.uv1=ki.getInterpolatedAttribute(r,o,l,c,u,new Jt)),a&&(h.normal=ki.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};ki.getNormal(Fr,zr,Or,d.normal),h.face=d,h.barycoord=u}return h}var Ai=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(v,m,p,_,M,x,C,T,A,P,w){let y=x/A,R=C/P,B=x/2,k=C/2,H=T/2,Z=A+1,I=P+1,N=0,L=0,V=new O;for(let J=0;J<I;J++){let rt=J*R-k;for(let vt=0;vt<Z;vt++){let Tt=vt*y-B;V[v]=Tt*_,V[m]=rt*M,V[p]=H,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(vt/A),u.push(1-J/P),N+=1}}for(let J=0;J<P;J++)for(let rt=0;rt<A;rt++){let vt=d+rt+Z*J,Tt=d+rt+Z*(J+1),$=d+(rt+1)+Z*(J+1),it=d+(rt+1)+Z*J;l.push(vt,Tt,it),l.push(Tt,$,it),L+=6}o.addGroup(f,L,w),f+=L,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=Ss(n[e]);for(let s in i)t[s]=i[s]}return t}function cp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var hp={clone:Ss,merge:Xe},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new O,Uh=new Jt,Nh=new Jt,qe=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Nh),e.subVectors(Nh,Uh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,xl=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new qe(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new qe(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new qe(hs,us,t,e);o.layers=this.layers,this.add(o);let l=new qe(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new qe(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends sn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ai(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ne,blending:Mi});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=fn),new xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bo=new O,fp=new O,pp=new Gt,Kn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bo.subVectors(i,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pp.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new si,Hr=new O,fa=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,m-f,x-p).normalize(),i[1].setComponents(l+r,d+c,m+f,x+p).normalize(),i[2].setComponents(l+a,d+h,m+g,x+_).normalize(),i[3].setComponents(l-a,d-h,m-g,x-_).normalize(),i[4].setComponents(l-o,d-u,m-v,x-M).normalize(),e===jn)i[5].setComponents(l+o,d+u,m+v,x+M).normalize();else if(e===sa)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ai=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,x=_+c*(p+1),C=_+1+c*(p+1),T=_+1+c*p;f.push(M,x,T),f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,kp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,T0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Um=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ym=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:gp,alphahash_pars_fragment:vp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Sp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:zp,color_vertex:Op,common:kp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Kp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:l0,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:v0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:S0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:E0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:z0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:vm,backgroundCube_frag:xm,cube_vert:ym,cube_frag:_m,depth_vert:Mm,depth_frag:bm,distanceRGBA_vert:wm,distanceRGBA_frag:Sm,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Em,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:Fm,meshphong_vert:zm,meshphong_frag:Om,meshphysical_vert:km,meshphysical_frag:Bm,meshtoon_vert:Vm,meshtoon_frag:Hm,points_vert:Gm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},ut={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Dn={basic:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Xe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Xe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Xe([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Xe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Xe([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Xe([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Xe([ut.common,ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Xe([ut.lights,ut.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Dn.physical={uniforms:Xe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Gr={r:0,b:0,g:0},Fi=new ri,$m=new ee;function Km(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function v(_){let M=!1,x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===ba)?(h===void 0&&(h=new Kt(new Ai(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ss(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(M.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Fi)),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==fe,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Kt(new ai(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ss(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Gr,Ru(n)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function Jm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,R,B,k,H){let Z=!1,I=u(k,B,R);r!==I&&(r=I,c(r.object)),Z=f(y,k,B,H),Z&&g(y,k,B,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(y,R,B,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,B){let k=B.wireframe===!0,H=i[y.id];H===void 0&&(H={},i[y.id]=H);let Z=H[R.id];Z===void 0&&(Z={},H[R.id]=Z);let I=Z[k];return I===void 0&&(I=d(l()),Z[k]=I),I}function d(y){let R=[],B=[],k=[];for(let H=0;H<e;H++)R[H]=0,B[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,R,B,k){let H=r.attributes,Z=R.attributes,I=0,N=B.getAttributes();for(let L in N)if(N[L].location>=0){let J=H[L],rt=Z[L];if(rt===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),J===void 0||J.attribute!==rt||rt&&J.data!==rt.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function g(y,R,B,k){let H={},Z=R.attributes,I=0,N=B.getAttributes();for(let L in N)if(N[L].location>=0){let J=Z[L];J===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(J=y.instanceColor));let rt={};rt.attribute=J,J&&J.data&&(rt.data=J.data),H[L]=rt,I++}r.attributes=H,r.attributesNum=I,r.index=k}function v(){let y=r.newAttributes;for(let R=0,B=y.length;R<B;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let B=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;B[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),H[y]!==R&&(n.vertexAttribDivisor(y,R),H[y]=R)}function _(){let y=r.newAttributes,R=r.enabledAttributes;for(let B=0,k=R.length;B<k;B++)R[B]!==y[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function M(y,R,B,k,H,Z,I){I===!0?n.vertexAttribIPointer(y,R,B,H,Z):n.vertexAttribPointer(y,R,B,k,H,Z)}function x(y,R,B,k){v();let H=k.attributes,Z=B.getAttributes(),I=R.defaultAttributeValues;for(let N in Z){let L=Z[N];if(L.location>=0){let V=H[N];if(V===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),V!==void 0){let J=V.normalized,rt=V.itemSize,vt=t.get(V);if(vt===void 0)continue;let Tt=vt.buffer,$=vt.type,it=vt.bytesPerElement,ht=$===n.INT||$===n.UNSIGNED_INT||V.gpuType===Zl;if(V.isInterleavedBufferAttribute){let ct=V.data,et=ct.stride,at=V.offset;if(ct.isInstancedInterleavedBuffer){for(let wt=0;wt<L.locationSize;wt++)p(L.location+wt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let wt=0;wt<L.locationSize;wt++)m(L.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let wt=0;wt<L.locationSize;wt++)M(L.location+wt,rt/L.locationSize,$,J,et*it,(at+rt/L.locationSize*wt)*it,ht)}else{if(V.isInstancedBufferAttribute){for(let ct=0;ct<L.locationSize;ct++)p(L.location+ct,V.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ct=0;ct<L.locationSize;ct++)m(L.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let ct=0;ct<L.locationSize;ct++)M(L.location+ct,rt/L.locationSize,$,J,rt*it,rt/L.locationSize*ct*it,ht)}}else if(I!==void 0){let J=I[N];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(L.location,J);break;case 3:n.vertexAttrib3fv(L.location,J);break;case 4:n.vertexAttrib4fv(L.location,J);break;default:n.vertexAttrib1fv(L.location,J)}}}}_()}function C(){P();for(let y in i){let R=i[y];for(let B in R){let k=R[B];for(let H in k)h(k[H].object),delete k[H];delete R[B]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let B in R){let k=R[B];for(let H in k)h(k[H].object),delete k[H];delete R[B]}delete i[y.id]}function A(y){for(let R in i){let B=i[R];if(B[y.id]===void 0)continue;let k=B[y.id];for(let H in k)h(k[H].object),delete k[H];delete B[y.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function jm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==En&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function tg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Kn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,M=_*4,x=p.clippingState||null;l.value=x,x=h(g,d,M,f);for(let C=0;C!==M;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function eg(n){let t=new WeakMap;function e(a,o){return o===Oo?a.mapping=_s:o===ko&&(a.mapping=Ms),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===ko)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new yl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ts=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,Fh=[.125,.215,.35,.446,.526,.582],Bi=20,wo=new Ts,zh=new $t,So=null,To=0,Ao=0,Eo=!1,Oi=(1+Math.sqrt(5))/2,ds=1/Oi,Oh=[new O(-Oi,ds,0),new O(Oi,ds,0),new O(-ds,0,Oi),new O(ds,0,Oi),new O(0,Oi,-ds),new O(0,Oi,ds),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){So=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,To,Ao),this._renderer.xr.enabled=Eo,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:sr,format:En,colorSpace:Rs,depthBuffer:!1},s=kh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,i,s){let o=new qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zh),h.toneMapping=bi,h.autoClear=!1;let f=new Hi({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Kt(new Ai,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(zh),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Wr(s,_*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_s||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,wo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Oh[(s-r-1)%Oh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let p=[],_=0;for(let A=0;A<Bi;++A){let P=A/v,w=Math.exp(-P*P/2);p.push(w),A===0?_+=w:A<m&&(_+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let x=this._sizeLods[s],C=3*x*(s>M-ps?s-M+ps:0),T=4*(this._cubeSize-x);Wr(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(u,wo)}};function ng(n){let t=[],e=[],i=[],s=n,r=n-ps+1+Fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ps?l=Fh[a-n+ps-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(w,v*g*T),M.set(d,m*g*T);let y=[T,T,T,T,T,T];x.set(y,p*g*T)}let C=new Re;C.setAttribute("position",new pe(_,v)),C.setAttribute("uv",new pe(M,m)),C.setAttribute("faceIndex",new pe(x,p)),t.push(C),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kh(n,t,e){let i=new pn(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ig(n,t,e){let i=new Float32Array(Bi),s=new O(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Bh(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Vh(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Oo||l===ko,h=l===_s||l===Ms;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new pa(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new pa(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function rg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ag(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let M=0,x=_.length;M<x;M+=3){let C=_[M+0],T=_[M+1],A=_[M+2];d.push(C,T,T,A,A,C)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){let C=M+0,T=M+1,A=M+2;d.push(C,T,T,A,A,C)}}else return;let m=new(Eu(d)?ha:ca)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function og(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cg(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*C*4*u),A=new oa(T,x,C,u);A.type=Nn,A.needsUpdate=!0;let P=M*4;for(let y=0;y<u;y++){let R=m[y],B=p[y],k=_[y],H=x*C*4*y;for(let Z=0;Z<R.count;Z++){let I=Z*P;f===!0&&(s.fromBufferAttribute(R,Z),T[H+I+0]=s.x,T[H+I+1]=s.y,T[H+I+2]=s.z,T[H+I+3]=0),g===!0&&(s.fromBufferAttribute(B,Z),T[H+I+4]=s.x,T[H+I+5]=s.y,T[H+I+6]=s.z,T[H+I+7]=0),v===!0&&(s.fromBufferAttribute(k,Z),T[H+I+8]=s.x,T[H+I+9]=s.y,T[H+I+10]=s.z,T[H+I+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Jt(x,C)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var As=class extends sn{constructor(t,e,i,s,r,a,o,l,c,h=gs){if(h!==gs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===gs&&(i=ni),i===void 0&&h===ws&&(i=bs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Iu=new sn,Hh=new As(1,1),Lu=new oa,Du=new vl,Uu=new da,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sa(n,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),Ie(e,i)}}function gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;qh.set(i),n.uniformMatrix3fv(this.addr,!1,qh),Ie(e,i)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;Xh.set(i),n.uniformMatrix4fv(this.addr,!1,Xh),Ie(e,i)}}function xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function bg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function Ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hh.compareFunction=Au,r=Hh):r=Iu,e.setTexture2D(t||r,s)}function Eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Du,s)}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Uu,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lu,s)}function Pg(n){switch(n){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return wg;case 36295:return Sg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(n,t){n.uniform1fv(this.addr,t)}function Lg(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function Dg(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function Ug(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function Ng(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fg(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zg(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Og(n,t){n.uniform1iv(this.addr,t)}function kg(n,t){n.uniform2iv(this.addr,t)}function Bg(n,t){n.uniform3iv(this.addr,t)}function Vg(n,t){n.uniform4iv(this.addr,t)}function Hg(n,t){n.uniform1uiv(this.addr,t)}function Gg(n,t){n.uniform2uiv(this.addr,t)}function Wg(n,t){n.uniform3uiv(this.addr,t)}function Xg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Iu,r[a])}function Yg(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Du,r[a])}function Zg(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uu,r[a])}function $g(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lu,r[a])}function Kg(n){switch(n){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return zg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}var _l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Co=/(\w+)(\])?(\[|\.)?/g;function Zh(n,t){n.seq.push(t),n.map[t.id]=t}function Jg(n,t,e){let i=n.name,s=i.length;for(Co.lastIndex=0;;){let r=Co.exec(i),a=Co.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(e,c===void 0?new _l(o,n,t):new Ml(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new bl(o),Zh(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Jg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function $h(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jg=37297,Qg=0;function t1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Kh=new Gt;function e1(n){ie._getMatrix(Kh,ie.workingColorSpace,n);let t=`mat3( ${Kh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t1(n.getShaderSource(t),a)}else return s}function n1(n,t){let e=e1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i1(n,t){let e;switch(t){case Cf:e="Linear";break;case Rf:e="Reinhard";break;case Pf:e="Cineon";break;case Yl:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xr=new O;function s1(){ie.getLuminanceCoefficients(Xr);let n=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function a1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ys(n){return n!==""}function jh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(n){return n.replace(l1,h1)}var c1=new Map;function h1(n,t){let e=Zt[t];if(e===void 0){let i=c1.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wl(e)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(n){return n.replace(u1,d1)}function d1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function f1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function p1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case Ms:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function g1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function v1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f1(e),c=p1(e),h=m1(e),u=g1(e),d=v1(e),f=r1(e),g=a1(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(m=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bi?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=wl(a),a=jh(a,e),a=Qh(a,e),o=wl(o),o=jh(o,e),o=Qh(o,e),a=tu(a),o=tu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+a,x=_+p+o,C=$h(s,s.VERTEX_SHADER,M),T=$h(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(T).trim(),Z=!0,I=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,T);else{let N=Jh(s,C,"vertex"),L=Jh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+N+`
`+L)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||H==="")&&(I=!1);I&&(R.diagnostics={runnable:Z,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(C),s.deleteShader(T),P=new xs(s,v),w=o1(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,jg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}var y1=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tl(t),e.set(t,i)),i}},Tl=class{constructor(t){this.id=y1++,this.code=t,this.usedTimes=0}};function _1(n,t,e,i,s,r,a){let o=new la,l=new Sl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,R,B,k){let H=B.fog,Z=k.geometry,I=w.isMeshStandardMaterial?B.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||I),L=N&&N.mapping===ba?N.image.height:null,V=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rt=J!==void 0?J.length:0,vt=0;Z.morphAttributes.position!==void 0&&(vt=1),Z.morphAttributes.normal!==void 0&&(vt=2),Z.morphAttributes.color!==void 0&&(vt=3);let Tt,$,it,ht;if(V){let he=Dn[V];Tt=he.vertexShader,$=he.fragmentShader}else Tt=w.vertexShader,$=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),ht=l.getFragmentShaderID(w);let ct=n.getRenderTarget(),et=n.state.buffers.depth.getReversed(),at=k.isInstancedMesh===!0,wt=k.isBatchedMesh===!0,_t=!!w.map,Ut=!!w.matcap,qt=!!N,D=!!w.aoMap,de=!!w.lightMap,St=!!w.bumpMap,Nt=!!w.normalMap,pt=!!w.displacementMap,jt=!!w.emissiveMap,Rt=!!w.metalnessMap,E=!!w.roughnessMap,b=w.anisotropy>0,G=w.clearcoat>0,j=w.dispersion>0,nt=w.iridescence>0,Q=w.sheen>0,Pt=w.transmission>0,ft=b&&!!w.anisotropyMap,yt=G&&!!w.clearcoatMap,ne=G&&!!w.clearcoatNormalMap,ot=G&&!!w.clearcoatRoughnessMap,Mt=nt&&!!w.iridescenceMap,Ft=nt&&!!w.iridescenceThicknessMap,zt=Q&&!!w.sheenColorMap,bt=Q&&!!w.sheenRoughnessMap,te=!!w.specularMap,Yt=!!w.specularColorMap,ge=!!w.specularIntensityMap,U=Pt&&!!w.transmissionMap,dt=Pt&&!!w.thicknessMap,K=!!w.gradientMap,tt=!!w.alphaMap,xt=w.alphaTest>0,mt=!!w.alphaHash,Vt=!!w.extensions,we=bi;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(we=n.toneMapping);let ke={shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:$,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:wt,batchingColor:wt&&k._colorsTexture!==null,instancing:at,instancingColor:at&&k.instanceColor!==null,instancingMorph:at&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Rs,alphaToCoverage:!!w.alphaToCoverage,map:_t,matcap:Ut,envMap:qt,envMapMode:qt&&N.mapping,envMapCubeUVHeight:L,aoMap:D,lightMap:de,bumpMap:St,normalMap:Nt,displacementMap:d&&pt,emissiveMap:jt,normalMapObjectSpace:Nt&&w.normalMapType===Of,normalMapTangentSpace:Nt&&w.normalMapType===zf,metalnessMap:Rt,roughnessMap:E,anisotropy:b,anisotropyMap:ft,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:ne,clearcoatRoughnessMap:ot,dispersion:j,iridescence:nt,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:Q,sheenColorMap:zt,sheenRoughnessMap:bt,specularMap:te,specularColorMap:Yt,specularIntensityMap:ge,transmission:Pt,transmissionMap:U,thicknessMap:dt,gradientMap:K,opaque:w.transparent===!1&&w.blending===ms&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:mt,combine:w.combine,mapUv:_t&&v(w.map.channel),aoMapUv:D&&v(w.aoMap.channel),lightMapUv:de&&v(w.lightMap.channel),bumpMapUv:St&&v(w.bumpMap.channel),normalMapUv:Nt&&v(w.normalMap.channel),displacementMapUv:pt&&v(w.displacementMap.channel),emissiveMapUv:jt&&v(w.emissiveMap.channel),metalnessMapUv:Rt&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ft&&v(w.anisotropyMap.channel),clearcoatMapUv:yt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(w.sheenRoughnessMap.channel),specularMapUv:te&&v(w.specularMap.channel),specularColorMapUv:Yt&&v(w.specularColorMap.channel),specularIntensityMapUv:ge&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:dt&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Nt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(_t||tt),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:et,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:_t&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:jt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===Ne,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(y,w),M(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let y=g[w.type],R;if(y){let B=Dn[y];R=hp.clone(B.uniforms)}else R=w.uniforms;return R}function C(w,y){let R;for(let B=0,k=h.length;B<k;B++){let H=h[B];if(H.cacheKey===y){R=H,++R.usedTimes;break}}return R===void 0&&(R=new x1(n,y,w,r),h.push(R)),R}function T(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function M1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function iu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||b1),i.length>1&&i.sort(d||nu),s.length>1&&s.sort(d||nu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function w1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new iu,n.set(i,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function S1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new $t};break;case"SpotLight":e={position:new O,direction:new O,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function T1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A1=0;function E1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C1(n){let t=new S1,e=T1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,C=0,T=0,A=0;c.sort(E1);for(let w=0,y=c.length;w<y;w++){let R=c[w],B=R.color,k=R.intensity,H=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(R.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(R.sh.coefficients[I],k);A++}else if(R.isDirectionalLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let N=R.shadow,L=e.get(R);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.directionalShadow[f]=L,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=R.shadow.matrix,_++}i.directional[f]=I,f++}else if(R.isSpotLight){let I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(B).multiplyScalar(k),I.distance=H,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,i.spot[v]=I;let N=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,N.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=N.matrix,R.castShadow){let L=e.get(R);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=Z,x++}v++}else if(R.isRectAreaLight){let I=t.get(R);I.color.copy(B).multiplyScalar(k),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=I,m++}else if(R.isPointLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let N=R.shadow,L=e.get(R);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,L.shadowCameraNear=N.camera.near,L.shadowCameraFar=N.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=I,g++}else if(R.isHemisphereLight){let I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(k),I.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==C||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=C,P.numLightProbes=A,i.version=A1++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function su(n){let t=new C1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function R1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new su(n),t.set(s,[o])):r>=a.length?(o=new su(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Al=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function L1(n,t,e){let i=new fa,s=new Jt,r=new Jt,a=new ue,o=new Al({depthPacking:Ff}),l=new El,c={},h=e.maxTextureSize,u={[Cn]:Ne,[Ne]:Cn,[nn]:nn},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Mi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=p!==$n&&this.type===$n,H=p===$n&&this.type!==$n;for(let Z=0,I=T.length;Z<I;Z++){let N=T[Z],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();if(s.multiply(V),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,L.mapSize.y=r.y)),L.map===null||k===!0||H===!0){let rt=this.type!==$n?{minFilter:He,magFilter:He}:{};L.map!==null&&L.map.dispose(),L.map=new pn(s.x,s.y,rt),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let J=L.getViewportCount();for(let rt=0;rt<J;rt++){let vt=L.getViewport(rt);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),B.viewport(a),L.updateMatrices(N,rt),i=L.getFrustum(),x(A,P,L.camera,N,this.type)}L.isPointLightShadow!==!0&&this.type===$n&&_(L,P),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,R)};function _(T,A){let P=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,f,v,null)}function M(T,A,P,w){let y=null,R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=y.uuid,k=A.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let Z=H[k];Z===void 0&&(Z=y.clone(),H[k]=Z,A.addEventListener("dispose",C)),y=Z}if(y.visible=A.visible,y.wireframe=A.wireframe,w===$n?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=n.properties.get(y);B.light=P}return y}function x(T,A,P,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===$n)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=t.update(T),H=T.material;if(Array.isArray(H)){let Z=k.groups;for(let I=0,N=Z.length;I<N;I++){let L=Z[I],V=H[L.materialIndex];if(V&&V.visible){let J=M(T,V,w,y);T.onBeforeShadow(n,T,A,P,k,J,L),n.renderBufferDirect(P,null,k,J,T,L),T.onAfterShadow(n,T,A,P,k,J,L)}}}else if(H.visible){let Z=M(T,H,w,y);T.onBeforeShadow(n,T,A,P,k,Z,null),n.renderBufferDirect(P,null,k,Z,T,null),T.onAfterShadow(n,T,A,P,k,Z,null)}}let B=T.children;for(let k=0,H=B.length;k<H;k++)x(B[k],A,P,w,y)}function C(T){T.target.removeEventListener("dispose",C);for(let P in c){let w=c[P],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var D1={[Io]:Lo,[Do]:Fo,[Uo]:zo,[ys]:No,[Lo]:Io,[Fo]:Do,[zo]:Uo,[No]:ys};function U1(n,t){function e(){let U=!1,dt=new ue,K=null,tt=new ue(0,0,0,0);return{setMask:function(xt){K!==xt&&!U&&(n.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){U=xt},setClear:function(xt,mt,Vt,we,ke){ke===!0&&(xt*=we,mt*=we,Vt*=we),dt.set(xt,mt,Vt,we),tt.equals(dt)===!1&&(n.clearColor(xt,mt,Vt,we),tt.copy(dt))},reset:function(){U=!1,K=null,tt.set(-1,0,0,0)}}}function i(){let U=!1,dt=!1,K=null,tt=null,xt=null;return{setReversed:function(mt){if(dt!==mt){let Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let we=xt;xt=null,this.setClear(we)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?ct(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(mt){K!==mt&&!U&&(n.depthMask(mt),K=mt)},setFunc:function(mt){if(dt&&(mt=D1[mt]),tt!==mt){switch(mt){case Io:n.depthFunc(n.NEVER);break;case Lo:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=mt}},setLocked:function(mt){U=mt},setClear:function(mt){xt!==mt&&(dt&&(mt=1-mt),n.clearDepth(mt),xt=mt)},reset:function(){U=!1,K=null,tt=null,xt=null,dt=!1}}}function s(){let U=!1,dt=null,K=null,tt=null,xt=null,mt=null,Vt=null,we=null,ke=null;return{setTest:function(he){U||(he?ct(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(he){dt!==he&&!U&&(n.stencilMask(he),dt=he)},setFunc:function(he,bn,Hn){(K!==he||tt!==bn||xt!==Hn)&&(n.stencilFunc(he,bn,Hn),K=he,tt=bn,xt=Hn)},setOp:function(he,bn,Hn){(mt!==he||Vt!==bn||we!==Hn)&&(n.stencilOp(he,bn,Hn),mt=he,Vt=bn,we=Hn)},setLocked:function(he){U=he},setClear:function(he){ke!==he&&(n.clearStencil(he),ke=he)},reset:function(){U=!1,dt=null,K=null,tt=null,xt=null,mt=null,Vt=null,we=null,ke=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,C=null,T=null,A=new $t(0,0,0),P=0,w=!1,y=null,R=null,B=null,k=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,N=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=N>=2);let V=null,J={},rt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),Tt=new ue().fromArray(rt),$=new ue().fromArray(vt);function it(U,dt,K,tt){let xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(U,mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<K;Vt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(dt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}let ht={};ht[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(ys),St(!1),Nt(oh),ct(n.CULL_FACE),D(Mi);function ct(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function et(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function at(U,dt){return u[U]!==dt?(n.bindFramebuffer(U,dt),u[U]=dt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function wt(U,dt){let K=f,tt=!1;if(U){K=d.get(dt),K===void 0&&(K=[],d.set(dt,K));let xt=U.textures;if(K.length!==xt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Vt=xt.length;mt<Vt;mt++)K[mt]=n.COLOR_ATTACHMENT0+mt;K.length=xt.length,tt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,tt=!0);tt&&n.drawBuffers(K)}function _t(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Ut={[Jn]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Ut[df]=n.MIN,Ut[ff]=n.MAX;let qt={[pf]:n.ZERO,[ql]:n.ONE,[mf]:n.SRC_COLOR,[Po]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[vf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[$s]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,dt,K,tt,xt,mt,Vt,we,ke,he){if(U===Mi){v===!0&&(et(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),U!==Xl){if(U!==m||he!==w){if((p!==Jn||x!==Jn)&&(n.blendEquation(n.FUNC_ADD),p=Jn,x=Jn),he)switch(U){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,C=null,T=null,A.set(0,0,0),P=0,m=U,w=he}return}xt=xt||dt,mt=mt||K,Vt=Vt||tt,(dt!==p||xt!==x)&&(n.blendEquationSeparate(Ut[dt],Ut[xt]),p=dt,x=xt),(K!==_||tt!==M||mt!==C||Vt!==T)&&(n.blendFuncSeparate(qt[K],qt[tt],qt[mt],qt[Vt]),_=K,M=tt,C=mt,T=Vt),(we.equals(A)===!1||ke!==P)&&(n.blendColor(we.r,we.g,we.b,ke),A.copy(we),P=ke),m=U,w=!1}function de(U,dt){U.side===nn?et(n.CULL_FACE):ct(n.CULL_FACE);let K=U.side===Ne;dt&&(K=!K),St(K),U.blending===ms&&U.transparent===!1?D(Mi):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Nt(U){U!==of?(ct(n.CULL_FACE),U!==R&&(U===oh?n.cullFace(n.BACK):U===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),R=U}function pt(U){U!==B&&(I&&n.lineWidth(U),B=U)}function jt(U,dt,K){U?(ct(n.POLYGON_OFFSET_FILL),(k!==dt||H!==K)&&(n.polygonOffset(dt,K),k=dt,H=K)):et(n.POLYGON_OFFSET_FILL)}function Rt(U){U?ct(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function E(U){U===void 0&&(U=n.TEXTURE0+Z-1),V!==U&&(n.activeTexture(U),V=U)}function b(U,dt,K){K===void 0&&(V===null?K=n.TEXTURE0+Z-1:K=V);let tt=J[K];tt===void 0&&(tt={type:void 0,texture:void 0},J[K]=tt),(tt.type!==U||tt.texture!==dt)&&(V!==K&&(n.activeTexture(K),V=K),n.bindTexture(U,dt||ht[U]),tt.type=U,tt.texture=dt)}function G(){let U=J[V];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(U){Tt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Tt.copy(U))}function bt(U){$.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function te(U,dt){let K=c.get(dt);K===void 0&&(K=new WeakMap,c.set(dt,K));let tt=K.get(U);tt===void 0&&(tt=n.getUniformBlockIndex(dt,U.name),K.set(U,tt))}function Yt(U,dt){let tt=c.get(dt).get(U);l.get(dt)!==tt&&(n.uniformBlockBinding(dt,tt,U.__bindingPointIndex),l.set(dt,tt))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,J={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,C=null,T=null,A=new $t(0,0,0),P=0,w=!1,y=null,R=null,B=null,k=null,H=null,Tt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:et,bindFramebuffer:at,drawBuffers:wt,useProgram:_t,setBlending:D,setMaterial:de,setFlipSided:St,setCullFace:Nt,setLineWidth:pt,setPolygonOffset:jt,setScissorTest:Rt,activeTexture:E,bindTexture:b,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:ne,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:zt,viewport:bt,reset:ge}}function ru(n,t,e,i){let s=N1(i);switch(e){case _u:return n*t;case bu:return n*t;case wu:return n*t*2;case Jl:return n*t/s.components*s.byteLength;case jl:return n*t/s.components*s.byteLength;case Su:return n*t*2/s.components*s.byteLength;case Ql:return n*t*2/s.components*s.byteLength;case Mu:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case tc:return n*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(n,16)*Math.max(t,8)/4;case Vo:case Go:return Math.max(n,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case na:case ll:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tu:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N1(n){switch(n){case ei:case vu:return{byteLength:1,components:1};case Js:case xu:case sr:return{byteLength:2,components:1};case $l:case Kl:return{byteLength:2,components:4};case ni:case Zl:case Nn:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function F1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):ra("canvas")}function v(E,b,G){let j=1,nt=Rt(E);if((nt.width>G||nt.height>G)&&(j=G/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(j*nt.width),Pt=Math.floor(j*nt.height);u===void 0&&(u=g(Q,Pt));let ft=b?g(Q,Pt):u;return ft.width=Q,ft.height=Pt,ft.getContext("2d").drawImage(E,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+Pt+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,b,G,j,nt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=b;if(b===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),b===n.RGBA){let Pt=nt?wa:ie.getTransfer(j);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=Pt===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(E,b){let G;return E?b===null||b===ni||b===bs?G=n.DEPTH24_STENCIL8:b===Nn?G=n.DEPTH32F_STENCIL8:b===Js&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ni||b===bs?G=n.DEPTH_COMPONENT24:b===Nn?G=n.DEPTH_COMPONENT32F:b===Js&&(G=n.DEPTH_COMPONENT16),G}function C(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==He&&E.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function A(E){let b=E.target;b.removeEventListener("dispose",A),y(b)}function P(E){let b=i.get(E);if(b.__webglInit===void 0)return;let G=E.source,j=d.get(G);if(j){let nt=j[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(E),Object.keys(j).length===0&&d.delete(G)}i.remove(E)}function w(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let G=E.source,j=d.get(G);delete j[b.__cacheKey],a.memory.textures--}function y(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let nt=0;nt<b.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(b.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=E.textures;for(let j=0,nt=G.length;j<nt;j++){let Q=i.get(G[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(G[j])}i.remove(E)}let R=0;function B(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function H(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Z(E,b){let G=i.get(E);if(E.isVideoTexture&&pt(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){let j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,E,b);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function I(E,b){let G=i.get(E);if(E.version>0&&G.__version!==E.version){$(G,E,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function N(E,b){let G=i.get(E);if(E.version>0&&G.__version!==E.version){$(G,E,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function L(E,b){let G=i.get(E);if(E.version>0&&G.__version!==E.version){it(G,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let V={[Ks]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Bo]:n.MIRRORED_REPEAT},J={[He]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},rt={[kf]:n.NEVER,[Xf]:n.ALWAYS,[Bf]:n.LESS,[Au]:n.LEQUAL,[Vf]:n.EQUAL,[Wf]:n.GEQUAL,[Hf]:n.GREATER,[Gf]:n.NOTEQUAL};function vt(E,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===ja||b.magFilter===Tr||b.magFilter===Un||b.minFilter===fn||b.minFilter===ja||b.minFilter===Tr||b.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,V[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,V[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,V[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,J[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===He||b.minFilter!==Tr&&b.minFilter!==Un||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Tt(E,b){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let j=b.source,nt=d.get(j);nt===void 0&&(nt={},d.set(j,nt));let Q=H(b);if(Q!==E.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[Q].usedTimes++;let Pt=nt[E.__cacheKey];Pt!==void 0&&(nt[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(b)),E.__cacheKey=Q,E.__webglTexture=nt[Q].texture}return G}function $(E,b,G){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);let nt=Tt(E,b),Q=b.source;e.bindTexture(j,E.__webglTexture,n.TEXTURE0+G);let Pt=i.get(Q);if(Q.version!==Pt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let ft=ie.getPrimaries(ie.workingColorSpace),yt=b.colorSpace===_i?null:ie.getPrimaries(b.colorSpace),ne=b.colorSpace===_i||ft===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ot=v(b.image,!1,s.maxTextureSize);ot=jt(b,ot);let Mt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),zt=M(b.internalFormat,Mt,Ft,b.colorSpace,b.isVideoTexture);vt(j,b);let bt,te=b.mipmaps,Yt=b.isVideoTexture!==!0,ge=Pt.__version===void 0||nt===!0,U=Q.dataReady,dt=C(b,ot);if(b.isDepthTexture)zt=x(b.format===ws,b.type),ge&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,zt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,zt,ot.width,ot.height,0,Mt,Ft,null));else if(b.isDataTexture)if(te.length>0){Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,dt,zt,te[0].width,te[0].height);for(let K=0,tt=te.length;K<tt;K++)bt=te[K],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,bt.width,bt.height,Mt,Ft,bt.data):e.texImage2D(n.TEXTURE_2D,K,zt,bt.width,bt.height,0,Mt,Ft,bt.data);b.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(n.TEXTURE_2D,dt,zt,ot.width,ot.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Mt,Ft,ot.data)):e.texImage2D(n.TEXTURE_2D,0,zt,ot.width,ot.height,0,Mt,Ft,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,zt,te[0].width,te[0].height,ot.depth);for(let K=0,tt=te.length;K<tt;K++)if(bt=te[K],b.format!==En)if(Mt!==null)if(Yt){if(U)if(b.layerUpdates.size>0){let xt=ru(bt.width,bt.height,b.format,b.type);for(let mt of b.layerUpdates){let Vt=bt.data.subarray(mt*xt/bt.data.BYTES_PER_ELEMENT,(mt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,mt,bt.width,bt.height,1,Mt,Vt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,bt.width,bt.height,ot.depth,Mt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,zt,bt.width,bt.height,ot.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,bt.width,bt.height,ot.depth,Mt,Ft,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,zt,bt.width,bt.height,ot.depth,0,Mt,Ft,bt.data)}else{Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,dt,zt,te[0].width,te[0].height);for(let K=0,tt=te.length;K<tt;K++)bt=te[K],b.format!==En?Mt!==null?Yt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,K,zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,bt.width,bt.height,Mt,Ft,bt.data):e.texImage2D(n.TEXTURE_2D,K,zt,bt.width,bt.height,0,Mt,Ft,bt.data)}else if(b.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,zt,ot.width,ot.height,ot.depth),U)if(b.layerUpdates.size>0){let K=ru(ot.width,ot.height,b.format,b.type);for(let tt of b.layerUpdates){let xt=ot.data.subarray(tt*K/ot.data.BYTES_PER_ELEMENT,(tt+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,Mt,Ft,xt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Ft,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ot.width,ot.height,ot.depth,0,Mt,Ft,ot.data);else if(b.isData3DTexture)Yt?(ge&&e.texStorage3D(n.TEXTURE_3D,dt,zt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Ft,ot.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ot.width,ot.height,ot.depth,0,Mt,Ft,ot.data);else if(b.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(n.TEXTURE_2D,dt,zt,ot.width,ot.height);else{let K=ot.width,tt=ot.height;for(let xt=0;xt<dt;xt++)e.texImage2D(n.TEXTURE_2D,xt,zt,K,tt,0,Mt,Ft,null),K>>=1,tt>>=1}}else if(te.length>0){if(Yt&&ge){let K=Rt(te[0]);e.texStorage2D(n.TEXTURE_2D,dt,zt,K.width,K.height)}for(let K=0,tt=te.length;K<tt;K++)bt=te[K],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Mt,Ft,bt):e.texImage2D(n.TEXTURE_2D,K,zt,Mt,Ft,bt);b.generateMipmaps=!1}else if(Yt){if(ge){let K=Rt(ot);e.texStorage2D(n.TEXTURE_2D,dt,zt,K.width,K.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Ft,ot)}else e.texImage2D(n.TEXTURE_2D,0,zt,Mt,Ft,ot);m(b)&&p(j),Pt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function it(E,b,G){if(b.image.length!==6)return;let j=Tt(E,b),nt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);let Q=i.get(nt);if(nt.version!==Q.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let Pt=ie.getPrimaries(ie.workingColorSpace),ft=b.colorSpace===_i?null:ie.getPrimaries(b.colorSpace),yt=b.colorSpace===_i||Pt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ne=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!ne&&!ot?Mt[tt]=v(b.image[tt],!0,s.maxCubemapSize):Mt[tt]=ot?b.image[tt].image:b.image[tt],Mt[tt]=jt(b,Mt[tt]);let Ft=Mt[0],zt=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),te=M(b.internalFormat,zt,bt,b.colorSpace),Yt=b.isVideoTexture!==!0,ge=Q.__version===void 0||j===!0,U=nt.dataReady,dt=C(b,Ft);vt(n.TEXTURE_CUBE_MAP,b);let K;if(ne){Yt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,te,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){K=Mt[tt].mipmaps;for(let xt=0;xt<K.length;xt++){let mt=K[xt];b.format!==En?zt!==null?Yt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,te,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,zt,bt,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,te,mt.width,mt.height,0,zt,bt,mt.data)}}}else{if(K=b.mipmaps,Yt&&ge){K.length>0&&dt++;let tt=Rt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,zt,bt,Mt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Mt[tt].width,Mt[tt].height,0,zt,bt,Mt[tt].data);for(let xt=0;xt<K.length;xt++){let Vt=K[xt].image[tt].image;Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Vt.width,Vt.height,zt,bt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,te,Vt.width,Vt.height,0,zt,bt,Vt.data)}}else{Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,zt,bt,Mt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,zt,bt,Mt[tt]);for(let xt=0;xt<K.length;xt++){let mt=K[xt];Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,zt,bt,mt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,te,zt,bt,mt.image[tt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Q.__version=nt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ht(E,b,G,j,nt,Q){let Pt=r.convert(G.format,G.colorSpace),ft=r.convert(G.type),yt=M(G.internalFormat,Pt,ft,G.colorSpace),ne=i.get(b),ot=i.get(G);if(ot.__renderTarget=b,!ne.__hasExternalTextures){let Mt=Math.max(1,b.width>>Q),Ft=Math.max(1,b.height>>Q);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,yt,Mt,Ft,b.depth,0,Pt,ft,null):e.texImage2D(nt,Q,yt,Mt,Ft,0,Pt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,ot.__webglTexture,0,St(b)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,ot.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(E,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let j=b.depthTexture,nt=j&&j.isDepthTexture?j.type:null,Q=x(b.stencilBuffer,nt),Pt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=St(b);Nt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Q,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,E)}else{let j=b.textures;for(let nt=0;nt<j.length;nt++){let Q=j[nt],Pt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),yt=M(Q.internalFormat,Pt,ft,Q.colorSpace),ne=St(b);G&&Nt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,yt,b.width,b.height):Nt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,yt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,yt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function et(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let nt=j.__webglTexture,Q=St(b);if(b.depthTexture.format===gs)Nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(b.depthTexture.format===ws)Nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function at(E){let b=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=j}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");et(b.__webglFramebuffer,E)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),ct(b.__webglDepthbuffer[j],E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ct(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(E,b,G){let j=i.get(E);b!==void 0&&ht(j.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&at(E)}function _t(E){let b=E.texture,G=i.get(E),j=i.get(b);E.addEventListener("dispose",A);let nt=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let yt=0;yt<b.mipmaps.length;yt++)G.__webglFramebuffer[ft][yt]=n.createFramebuffer()}else G.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)G.__webglFramebuffer[ft]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ft=0,yt=nt.length;ft<yt;ft++){let ne=i.get(nt[ft]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Nt(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){let yt=nt[ft];G.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);let ne=r.convert(yt.format,yt.colorSpace),ot=r.convert(yt.type),Mt=M(yt.internalFormat,ne,ot,yt.colorSpace,E.isXRRenderTarget===!0),Ft=St(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Mt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),vt(n.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)ht(G.__webglFramebuffer[ft][yt],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else ht(G.__webglFramebuffer[ft],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,yt=nt.length;ft<yt;ft++){let ne=nt[ft],ot=i.get(ne);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),vt(n.TEXTURE_2D,ne),ht(G.__webglFramebuffer,E,ne,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(ne)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),vt(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)ht(G.__webglFramebuffer[yt],E,b,n.COLOR_ATTACHMENT0,ft,yt);else ht(G.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}E.depthBuffer&&at(E)}function Ut(E){let b=E.textures;for(let G=0,j=b.length;G<j;G++){let nt=b[G];if(m(nt)){let Q=_(E),Pt=i.get(nt).__webglTexture;e.bindTexture(Q,Pt),p(Q),e.unbindTexture()}}}let qt=[],D=[];function de(E){if(E.samples>0){if(Nt(E)===!1){let b=E.textures,G=E.width,j=E.height,nt=n.COLOR_BUFFER_BIT,Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(E),ft=b.length>1;if(ft)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);let ne=i.get(b[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,nt,n.NEAREST),l===!0&&(qt.length=0,D.length=0,qt.push(n.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(qt.push(Q),D.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);let ne=i.get(b[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function St(E){return Math.min(s.maxSamples,E.samples)}function Nt(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function jt(E,b){let G=E.colorSpace,j=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Rs&&G!==_i&&(ie.getTransfer(G)===fe?(j!==En||nt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Rt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=I,this.setTexture3D=N,this.setTextureCube=L,this.rebindTextures=wt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Nt}function z1(n,t){function e(i,s=_i){let r,a=ie.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.BYTE;if(i===xu)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===_u)return n.ALPHA;if(i===Mu)return n.RGB;if(i===En)return n.RGBA;if(i===bu)return n.LUMINANCE;if(i===wu)return n.LUMINANCE_ALPHA;if(i===gs)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===Su)return n.RG;if(i===Ql)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===jr||i===Qr||i===ta||i===ea)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Ho||i===Go||i===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===qo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zo||i===$o||i===Ko||i===Jo||i===jo||i===Qo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===ll||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===hl||i===ul||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ze({vertexShader:k1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new Rl,m=e.getContextAttributes(),p=null,_=null,M=[],x=[],C=new Jt,T=null,A=new qe;A.viewport=new ue;let P=new qe;P.viewport=new ue;let w=[A,P],y=new Cl,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=M[$];return it===void 0&&(it=new Zs,M[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=M[$];return it===void 0&&(it=new Zs,M[$]=it),it.getGripSpace()},this.getHand=function($){let it=M[$];return it===void 0&&(it=new Zs,M[$]=it),it.getHandSpace()};function k($){let it=x.indexOf($.inputSource);if(it===-1)return;let ht=M[it];ht!==void 0&&(ht.update($.inputSource,$.frame,c||a),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<M.length;$++){let it=x[$];it!==null&&(x[$]=null,M[$].disconnect(it))}R=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new pn(f.framebufferWidth,f.framebufferHeight,{format:En,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,ht=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?ws:gs,ht=m.stencil?bs:ni);let et={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:En,type:ei,depthTexture:new As(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z($){for(let it=0;it<$.removed.length;it++){let ht=$.removed[it],ct=x.indexOf(ht);ct>=0&&(x[ct]=null,M[ct].disconnect(ht))}for(let it=0;it<$.added.length;it++){let ht=$.added[it],ct=x.indexOf(ht);if(ct===-1){for(let at=0;at<M.length;at++)if(at>=x.length){x.push(ht),ct=at;break}else if(x[at]===null){x[at]=ht,ct=at;break}if(ct===-1)break}let et=M[ct];et&&et.connect(ht)}}let I=new O,N=new O;function L($,it,ht){I.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(ht.matrixWorld);let ct=I.distanceTo(N),et=it.projectionMatrix.elements,at=ht.projectionMatrix.elements,wt=et[14]/(et[10]-1),_t=et[14]/(et[10]+1),Ut=(et[9]+1)/et[5],qt=(et[9]-1)/et[5],D=(et[8]-1)/et[0],de=(at[8]+1)/at[0],St=wt*D,Nt=wt*de,pt=ct/(-D+de),jt=pt*-D;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(jt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),et[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Rt=wt+pt,E=_t+pt,b=St-jt,G=Nt+(ct-jt),j=Ut*_t/E*Rt,nt=qt*_t/E*Rt;$.projectionMatrix.makePerspective(b,G,j,nt,Rt,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,ht=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),y.near=P.near=A.near=it,y.far=P.far=A.far=ht,(R!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,B=y.far),A.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,y.layers.mask=A.layers.mask|P.layers.mask;let ct=$.parent,et=y.cameras;V(y,ct);for(let at=0;at<et.length;at++)V(et[at],ct);et.length===2?L(y,A,P):y.projectionMatrix.copy(A.projectionMatrix),J($,y,ct)};function J($,it,ht){ht===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let rt=null;function vt($,it){if(h=it.getViewerPose(c||a),g=it,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ct=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let at=0;at<ht.length;at++){let wt=ht[at],_t=null;if(f!==null)_t=f.getViewport(wt);else{let qt=u.getViewSubImage(d,wt);_t=qt.viewport,at===0&&(t.setRenderTargetTextures(_,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(_))}let Ut=w[at];Ut===void 0&&(Ut=new qe,Ut.layers.enable(at),Ut.viewport=new ue,w[at]=Ut),Ut.matrix.fromArray(wt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(wt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(_t.x,_t.y,_t.width,_t.height),at===0&&(y.matrix.copy(Ut.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(Ut)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")){let at=u.getDepthInformation(ht[0]);at&&at.isValid&&at.texture&&v.init(t,at,s.renderState)}}for(let ht=0;ht<M.length;ht++){let ct=x[ht],et=M[ht];ct!==null&&et!==void 0&&et.update(ct,it,c||a)}rt&&rt($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let Tt=new Pu;Tt.setAnimationLoop(vt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}},zi=new ri,V1=new ee;function H1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ru(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));let C=M.program;i.updateUBOMapping(_,C);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let M=u();_.__bindingPointIndex=M;let x=n.createBuffer(),C=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],x=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,A=x.length;T<A;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,y=P.length;w<y;w++){let R=P[w];if(f(R,T,w,C)===!0){let B=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Z=0;Z<k.length;Z++){let I=k[Z],N=v(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,B+H,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,H),H+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,M,x,C){let T=_.value,A=M+"_"+x;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{let P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(_){let M=_.uniforms,x=0,C=16;for(let A=0,P=M.length;A<P;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,R=w.length;y<R;y++){let B=w[y],k=Array.isArray(B.value)?B.value:[B.value];for(let H=0,Z=k.length;H<Z;H++){let I=k[H],N=v(I),L=x%C,V=L%N.boundary,J=L+V;x+=V,J!==0&&C-J<N.storage&&(x+=C-J),B.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=N.storage}}}let T=x%C;return T>0&&(x+=C-T),_.__size=x,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ma=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,C=!1,T=0,A=0,P=null,w=-1,y=null,R=new ue,B=new ue,k=null,H=new $t(0),Z=0,I=e.width,N=e.height,L=1,V=null,J=null,rt=new ue(0,0,I,N),vt=new ue(0,0,I,N),Tt=!1,$=new fa,it=!1,ht=!1,ct=new ee,et=new ee,at=new O,wt=new ue,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function qt(){return P===null?L:1}let D=i;function de(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let F="webgl2";if(D=de(F,S),D===null)throw de(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let St,Nt,pt,jt,Rt,E,b,G,j,nt,Q,Pt,ft,yt,ne,ot,Mt,Ft,zt,bt,te,Yt,ge,U;function dt(){St=new rg(D),St.init(),Yt=new z1(D,St),Nt=new Qm(D,St,t,Yt),pt=new U1(D,St),Nt.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),jt=new lg(D),Rt=new M1,E=new F1(D,St,pt,Rt,Nt,Yt,jt),b=new eg(x),G=new sg(x),j=new mp(D),ge=new Jm(D,j),nt=new ag(D,j,jt,ge),Q=new hg(D,nt,j,jt),zt=new cg(D,Nt,E),ot=new tg(Rt),Pt=new _1(x,b,G,St,Nt,ge,ot),ft=new H1(x,Rt),yt=new w1,ne=new R1(St),Ft=new Km(x,b,G,pt,Q,f,l),Mt=new L1(x,Q,Nt),U=new G1(D,jt,Nt,pt),bt=new jm(D,St,jt),te=new og(D,St,jt),jt.programs=Pt.programs,x.capabilities=Nt,x.extensions=St,x.properties=Rt,x.renderLists=yt,x.shadowMap=Mt,x.state=pt,x.info=jt}dt();let K=new Pl(x,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=St.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=St.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(S){S!==void 0&&(L=S,this.setSize(I,N,!1))},this.getSize=function(S){return S.set(I,N)},this.setSize=function(S,F,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=S,N=F,e.width=Math.floor(S*L),e.height=Math.floor(F*L),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(I*L,N*L).floor()},this.setDrawingBufferSize=function(S,F,X){I=S,N=F,L=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(rt)},this.setViewport=function(S,F,X,Y){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,F,X,Y),pt.viewport(R.copy(rt).multiplyScalar(L).round())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,F,X,Y){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,F,X,Y),pt.scissor(B.copy(vt).multiplyScalar(L).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(S){pt.setScissorTest(Tt=S)},this.setOpaqueSort=function(S){V=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(S=!0,F=!0,X=!0){let Y=0;if(S){let z=!1;if(P!==null){let lt=P.texture.format;z=lt===tc||lt===Ql||lt===jl}if(z){let lt=P.texture.type,gt=lt===ei||lt===ni||lt===Js||lt===bs||lt===$l||lt===Kl,At=Ft.getClearColor(),Et=Ft.getClearAlpha(),kt=At.r,Ht=At.g,Ct=At.b;gt?(g[0]=kt,g[1]=Ht,g[2]=Ct,g[3]=Et,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=kt,v[1]=Ht,v[2]=Ct,v[3]=Et,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),ne.dispose(),Rt.dispose(),b.dispose(),G.dispose(),Q.dispose(),ge.dispose(),U.dispose(),Pt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Bc),K.removeEventListener("sessionend",Vc),Ii.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=jt.autoReset,F=Mt.enabled,X=Mt.autoUpdate,Y=Mt.needsUpdate,z=Mt.type;dt(),jt.autoReset=S,Mt.enabled=F,Mt.autoUpdate=X,Mt.needsUpdate=Y,Mt.type=z}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Vt(S){let F=S.target;F.removeEventListener("dispose",Vt),we(F)}function we(S){ke(S),Rt.remove(S)}function ke(S){let F=Rt.get(S).programs;F!==void 0&&(F.forEach(function(X){Pt.releaseProgram(X)}),S.isShaderMaterial&&Pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,Y,z,lt){F===null&&(F=_t);let gt=z.isMesh&&z.matrixWorld.determinant()<0,At=Gd(S,F,X,Y,z);pt.setMaterial(Y,gt);let Et=X.index,kt=1;if(Y.wireframe===!0){if(Et=nt.getWireframeAttribute(X),Et===void 0)return;kt=2}let Ht=X.drawRange,Ct=X.attributes.position,re=Ht.start*kt,ve=(Ht.start+Ht.count)*kt;lt!==null&&(re=Math.max(re,lt.start*kt),ve=Math.min(ve,(lt.start+lt.count)*kt)),Et!==null?(re=Math.max(re,0),ve=Math.min(ve,Et.count)):Ct!=null&&(re=Math.max(re,0),ve=Math.min(ve,Ct.count));let xe=ve-re;if(xe<0||xe===1/0)return;ge.setup(z,Y,At,X,Et);let Qe,oe=bt;if(Et!==null&&(Qe=j.get(Et),oe=te,oe.setIndex(Qe)),z.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*qt()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(z.isLine){let It=Y.linewidth;It===void 0&&(It=1),pt.setLineWidth(It*qt()),z.isLineSegments?oe.setMode(D.LINES):z.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else z.isPoints?oe.setMode(D.POINTS):z.isSprite&&oe.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let It=z._multiDrawStarts,Gn=z._multiDrawCounts,le=z._multiDrawCount,wn=Et?j.get(Et).bytesPerElement:1,ji=Rt.get(Y).currentProgram.getUniforms();for(let rn=0;rn<le;rn++)ji.setValue(D,"_gl_DrawID",rn),oe.render(It[rn]/wn,Gn[rn])}else if(z.isInstancedMesh)oe.renderInstances(re,xe,z.count);else if(X.isInstancedBufferGeometry){let It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gn=Math.min(X.instanceCount,It);oe.renderInstances(re,xe,Gn)}else oe.render(re,xe)};function he(S,F,X){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,br(S,F,X),S.side=Cn,S.needsUpdate=!0,br(S,F,X),S.side=nn):br(S,F,X)}this.compile=function(S,F,X=null){X===null&&(X=S),p=ne.get(X),p.init(F),M.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==X&&S.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Y=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){let At=lt[gt];he(At,X,z),Y.add(At)}else he(lt,X,z),Y.add(lt)}),M.pop(),p=null,Y},this.compileAsync=function(S,F,X=null){let Y=this.compile(S,F,X);return new Promise(z=>{function lt(){if(Y.forEach(function(gt){Rt.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){z(S);return}setTimeout(lt,10)}St.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let bn=null;function Hn(S){bn&&bn(S)}function Bc(){Ii.stop()}function Vc(){Ii.start()}let Ii=new Pu;Ii.setAnimationLoop(Hn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(S){bn=S,K.setAnimationLoop(S),S===null?Ii.stop():Ii.start()},K.addEventListener("sessionstart",Bc),K.addEventListener("sessionend",Vc),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,F,P),p=ne.get(S,M.length),p.init(F),M.push(p),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(et),ht=this.localClippingEnabled,it=ot.init(this.clippingPlanes,ht),m=yt.get(S,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&Xa(lt,F,-1/0,x.sortObjects)}Xa(S,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,J),Ut=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ut&&Ft.addToRenderList(m,S),this.info.render.frame++,it===!0&&ot.beginShadows();let X=p.state.shadowsArray;Mt.render(X,S,F),it===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){let lt=F.cameras;if(z.length>0)for(let gt=0,At=lt.length;gt<At;gt++){let Et=lt[gt];Gc(Y,z,S,Et)}Ut&&Ft.render(S);for(let gt=0,At=lt.length;gt<At;gt++){let Et=lt[gt];Hc(m,S,Et,Et.viewport)}}else z.length>0&&Gc(Y,z,S,F),Ut&&Ft.render(S),Hc(m,S,F);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,F),ge.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Xa(S,F,X,Y){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){Y&&wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(et);let gt=Q.update(S),At=S.material;At.visible&&m.push(S,gt,At,X,wt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let gt=Q.update(S),At=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),wt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),wt.copy(gt.boundingSphere.center)),wt.applyMatrix4(S.matrixWorld).applyMatrix4(et)),Array.isArray(At)){let Et=gt.groups;for(let kt=0,Ht=Et.length;kt<Ht;kt++){let Ct=Et[kt],re=At[Ct.materialIndex];re&&re.visible&&m.push(S,gt,re,X,wt.z,Ct)}}else At.visible&&m.push(S,gt,At,X,wt.z,null)}}let lt=S.children;for(let gt=0,At=lt.length;gt<At;gt++)Xa(lt[gt],F,X,Y)}function Hc(S,F,X,Y){let z=S.opaque,lt=S.transmissive,gt=S.transparent;p.setupLightsView(X),it===!0&&ot.setGlobalState(x.clippingPlanes,X),Y&&pt.viewport(R.copy(Y)),z.length>0&&Mr(z,F,X),lt.length>0&&Mr(lt,F,X),gt.length>0&&Mr(gt,F,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Gc(S,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new pn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?sr:ei,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let lt=p.state.transmissionRenderTarget[Y.id],gt=Y.viewport||R;lt.setSize(gt.z,gt.w);let At=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(H),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&Ft.render(X);let Et=x.toneMapping;x.toneMapping=bi;let kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),it===!0&&ot.setGlobalState(x.clippingPlanes,Y),Mr(S,X,Y),E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ct=0,re=F.length;Ct<re;Ct++){let ve=F[Ct],xe=ve.object,Qe=ve.geometry,oe=ve.material,It=ve.group;if(oe.side===nn&&xe.layers.test(Y.layers)){let Gn=oe.side;oe.side=Ne,oe.needsUpdate=!0,Wc(xe,X,Y,Qe,oe,It),oe.side=Gn,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt))}x.setRenderTarget(At),x.setClearColor(H,Z),kt!==void 0&&(Y.viewport=kt),x.toneMapping=Et}function Mr(S,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let z=0,lt=S.length;z<lt;z++){let gt=S[z],At=gt.object,Et=gt.geometry,kt=Y===null?gt.material:Y,Ht=gt.group;At.layers.test(X.layers)&&Wc(At,F,X,Et,kt,Ht)}}function Wc(S,F,X,Y,z,lt){S.onBeforeRender(x,F,X,Y,z,lt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(x,F,X,Y,S,lt),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=Ne,z.needsUpdate=!0,x.renderBufferDirect(X,F,Y,z,S,lt),z.side=Cn,z.needsUpdate=!0,x.renderBufferDirect(X,F,Y,z,S,lt),z.side=nn):x.renderBufferDirect(X,F,Y,z,S,lt),S.onAfterRender(x,F,X,Y,z,lt)}function br(S,F,X){F.isScene!==!0&&(F=_t);let Y=Rt.get(S),z=p.state.lights,lt=p.state.shadowsArray,gt=z.state.version,At=Pt.getParameters(S,z.state,lt,F,X),Et=Pt.getProgramCacheKey(At),kt=Y.programs;Y.environment=S.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(S.isMeshStandardMaterial?G:b).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",Vt),kt=new Map,Y.programs=kt);let Ht=kt.get(Et);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===gt)return qc(S,At),Ht}else At.uniforms=Pt.getUniforms(S),S.onBeforeCompile(At,x),Ht=Pt.acquireProgram(At,Et),kt.set(Et,Ht),Y.uniforms=At.uniforms;let Ct=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=ot.uniform),qc(S,At),Y.needsLights=Xd(S),Y.lightsStateVersion=gt,Y.needsLights&&(Ct.ambientLightColor.value=z.state.ambient,Ct.lightProbe.value=z.state.probe,Ct.directionalLights.value=z.state.directional,Ct.directionalLightShadows.value=z.state.directionalShadow,Ct.spotLights.value=z.state.spot,Ct.spotLightShadows.value=z.state.spotShadow,Ct.rectAreaLights.value=z.state.rectArea,Ct.ltc_1.value=z.state.rectAreaLTC1,Ct.ltc_2.value=z.state.rectAreaLTC2,Ct.pointLights.value=z.state.point,Ct.pointLightShadows.value=z.state.pointShadow,Ct.hemisphereLights.value=z.state.hemi,Ct.directionalShadowMap.value=z.state.directionalShadowMap,Ct.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ct.spotShadowMap.value=z.state.spotShadowMap,Ct.spotLightMatrix.value=z.state.spotLightMatrix,Ct.spotLightMap.value=z.state.spotLightMap,Ct.pointShadowMap.value=z.state.pointShadowMap,Ct.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function Xc(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=xs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function qc(S,F){let X=Rt.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Gd(S,F,X,Y,z){F.isScene!==!0&&(F=_t),E.resetTextureUnits();let lt=F.fog,gt=Y.isMeshStandardMaterial?F.environment:null,At=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rs,Et=(Y.isMeshStandardMaterial?G:b).get(Y.envMap||gt),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ht=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ct=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,xe=bi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=x.toneMapping);let Qe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=Qe!==void 0?Qe.length:0,It=Rt.get(Y),Gn=p.state.lights;if(it===!0&&(ht===!0||S!==y)){let hn=S===y&&Y.id===w;ot.setState(Y,S,hn)}let le=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Gn.state.version||It.outputColorSpace!==At||z.isBatchedMesh&&It.batching===!1||!z.isBatchedMesh&&It.batching===!0||z.isBatchedMesh&&It.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&It.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&It.instancing===!1||!z.isInstancedMesh&&It.instancing===!0||z.isSkinnedMesh&&It.skinning===!1||!z.isSkinnedMesh&&It.skinning===!0||z.isInstancedMesh&&It.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&It.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&It.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&It.instancingMorph===!1&&z.morphTexture!==null||It.envMap!==Et||Y.fog===!0&&It.fog!==lt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==kt||It.vertexTangents!==Ht||It.morphTargets!==Ct||It.morphNormals!==re||It.morphColors!==ve||It.toneMapping!==xe||It.morphTargetsCount!==oe)&&(le=!0):(le=!0,It.__version=Y.version);let wn=It.currentProgram;le===!0&&(wn=br(Y,F,z));let ji=!1,rn=!1,Fs=!1,ye=wn.getUniforms(),Ln=It.uniforms;if(pt.useProgram(wn.program)&&(ji=!0,rn=!0,Fs=!0),Y.id!==w&&(w=Y.id,rn=!0),ji||y!==S){pt.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),$f(ct),Kf(ct),ye.setValue(D,"projectionMatrix",ct)):ye.setValue(D,"projectionMatrix",S.projectionMatrix),ye.setValue(D,"viewMatrix",S.matrixWorldInverse);let hi=ye.map.cameraPosition;hi!==void 0&&hi.setValue(D,at.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,rn=!0,Fs=!0)}if(z.isSkinnedMesh){ye.setOptional(D,z,"bindMatrix"),ye.setOptional(D,z,"bindMatrixInverse");let hn=z.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ye.setValue(D,"boneTexture",hn.boneTexture,E))}z.isBatchedMesh&&(ye.setOptional(D,z,"batchingTexture"),ye.setValue(D,"batchingTexture",z._matricesTexture,E),ye.setOptional(D,z,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",z._indirectTexture,E),ye.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",z._colorsTexture,E));let zs=X.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&zt.update(z,X,wn),(rn||It.receiveShadow!==z.receiveShadow)&&(It.receiveShadow=z.receiveShadow,ye.setValue(D,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ln.envMap.value=Et,Ln.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),rn&&(ye.setValue(D,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Wd(Ln,Fs),lt&&Y.fog===!0&&ft.refreshFogUniforms(Ln,lt),ft.refreshMaterialUniforms(Ln,Y,L,N,p.state.transmissionRenderTarget[S.id]),xs.upload(D,Xc(It),Ln,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(xs.upload(D,Xc(It),Ln,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(D,"center",z.center),ye.setValue(D,"modelViewMatrix",z.modelViewMatrix),ye.setValue(D,"normalMatrix",z.normalMatrix),ye.setValue(D,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let hn=Y.uniformsGroups;for(let hi=0,ui=hn.length;hi<ui;hi++){let Yc=hn[hi];U.update(Yc,wn),U.bind(Yc,wn)}}return wn}function Wd(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Xd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,X){Rt.get(S.texture).__webglTexture=F,Rt.get(S.depthTexture).__webglTexture=X;let Y=Rt.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let X=Rt.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,X=0){P=S,T=F,A=X;let Y=!0,z=null,lt=!1,gt=!1;if(S){let Et=Rt.get(S);if(Et.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Et.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Et.__hasExternalTextures)E.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ct=S.depthTexture;if(Et.__boundDepthTexture!==Ct){if(Ct!==null&&Rt.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let kt=S.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);let Ht=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?z=Ht[F][X]:z=Ht[F],lt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?z=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[X]:z=Ht,R.copy(S.viewport),B.copy(S.scissor),k=S.scissorTest}else R.copy(rt).multiplyScalar(L).floor(),B.copy(vt).multiplyScalar(L).floor(),k=Tt;if(pt.bindFramebuffer(D.FRAMEBUFFER,z)&&Y&&pt.drawBuffers(S,z),pt.viewport(R),pt.scissor(B),pt.setScissorTest(k),lt){let Et=Rt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,X)}else if(gt){let Et=Rt.get(S.texture),kt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,X||0,kt)}w=-1},this.readRenderTargetPixels=function(S,F,X,Y,z,lt,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){pt.bindFramebuffer(D.FRAMEBUFFER,At);try{let Et=S.texture,kt=Et.format,Ht=Et.type;if(!Nt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-z&&D.readPixels(F,X,Y,z,Yt.convert(kt),Yt.convert(Ht),lt)}finally{let Et=P!==null?Rt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,Y,z,lt,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){let Et=S.texture,kt=Et.format,Ht=Et.type;if(!Nt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-z){pt.bindFramebuffer(D.FRAMEBUFFER,At);let Ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ct),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),D.readPixels(F,X,Y,z,Yt.convert(kt),Yt.convert(Ht),0);let re=P!==null?Rt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,re);let ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zf(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(Ct),D.deleteSync(ve),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,X=0){S.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-X),z=Math.floor(S.image.width*Y),lt=Math.floor(S.image.height*Y),gt=F!==null?F.x:0,At=F!==null?F.y:0;E.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,gt,At,z,lt),pt.unbindTexture()},this.copyTextureToTexture=function(S,F,X=null,Y=null,z=0){S.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],F=arguments[2],z=arguments[3]||0,X=null);let lt,gt,At,Et,kt,Ht,Ct,re,ve,xe=S.isCompressedTexture?S.mipmaps[z]:S.image;X!==null?(lt=X.max.x-X.min.x,gt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,kt=X.min.y,Ht=X.isBox3?X.min.z:0):(lt=xe.width,gt=xe.height,At=xe.depth||1,Et=0,kt=0,Ht=0),Y!==null?(Ct=Y.x,re=Y.y,ve=Y.z):(Ct=0,re=0,ve=0);let Qe=Yt.convert(F.format),oe=Yt.convert(F.type),It;F.isData3DTexture?(E.setTexture3D(F,0),It=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),It=D.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Gn=D.getParameter(D.UNPACK_ROW_LENGTH),le=D.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=D.getParameter(D.UNPACK_SKIP_PIXELS),ji=D.getParameter(D.UNPACK_SKIP_ROWS),rn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);let Fs=S.isDataArrayTexture||S.isData3DTexture,ye=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ln=Rt.get(S),zs=Rt.get(F),hn=Rt.get(Ln.__renderTarget),hi=Rt.get(zs.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,hn.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let ui=0;ui<At;ui++)Fs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,z,Ht+ui),S.isDepthTexture?(ye&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,z,ve+ui),D.blitFramebuffer(Et,kt,lt,gt,Ct,re,lt,gt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ye?D.copyTexSubImage3D(It,z,Ct,re,ve+ui,Et,kt,lt,gt):D.copyTexSubImage2D(It,z,Ct,re,ve+ui,Et,kt,lt,gt);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ye?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(It,z,Ct,re,ve,lt,gt,At,Qe,oe,xe.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(It,z,Ct,re,ve,lt,gt,At,Qe,xe.data):D.texSubImage3D(It,z,Ct,re,ve,lt,gt,At,Qe,oe,xe):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Ct,re,lt,gt,Qe,oe,xe.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Ct,re,xe.width,xe.height,Qe,xe.data):D.texSubImage2D(D.TEXTURE_2D,z,Ct,re,lt,gt,Qe,oe,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Gn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ji),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rn),z===0&&F.generateMipmaps&&D.generateMipmap(It),pt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,X=null,Y=null,z=0){return S.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],F=arguments[3],z=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,X,Y,z)},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,pt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ei=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qs=class extends sn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=He,h=He,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new ee,au=new ee,qr=[],ou=new ii,W1=new ee,Gs=new Kt,Ws=new si,ga=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),ou.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Ws.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),au.multiplyMatrices(i,fs),Gs.matrixWorld=au,Gs.raycast(t,qr);for(let a=0,o=qr.length;a<o;a++){let l=qr[a];l.instanceId=r,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,Jl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Il=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new O,xa=new O,lu=new ee,Xs=new js,Yr=new si,Ro=new O,cu=new O,Ll=class extends Ye{constructor(t=new Re,e=new Il){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=va.distanceTo(xa);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;lu.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),M=Zr(this,t,Xs,l,p,_);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Zr(this,t,Xs,l,v,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=Zr(this,t,Xs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Zr(this,t,Xs,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zr(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(va.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),e.distanceSqToSegment(va,xa,Ro,cu)>i)return;Ro.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ro);if(!(l<t.near||l>t.far))return{distance:l,point:cu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var hu=new O,uu=new O,ya=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hu.fromBufferAttribute(e,s),uu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hu.distanceTo(uu);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dl=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},du=new ee,Ul=new js,$r=new si,Kr=new O,tr=class extends Ye{constructor(t=new Re,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;du.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);Kr.fromBufferAttribute(u,m),fu(Kr,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Kr.fromBufferAttribute(u,g),fu(Kr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(n,t,e,i,s,r,a){let o=Ul.distanceSqToPoint(n);if(o<e){let l=new O;Ul.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gi=class extends sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nr=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function _(){let x=new O,C=new O,T=0,A=(e-t)/i;for(let P=0;P<=r;P++){let w=[],y=P/r,R=y*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,H=k*l+o,Z=Math.sin(H),I=Math.cos(H);C.x=R*Z,C.y=-y*i+m,C.z=R*I,u.push(C.x,C.y,C.z),x.set(Z,A,I).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-y),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let y=v[w][P],R=v[w+1][P],B=v[w+1][P+1],k=v[w][P+1];(t>0||w!==0)&&(h.push(y,R,k),T+=3),(e>0||w!==r-1)&&(h.push(R,B,k),T+=3)}c.addGroup(p,T,0),p+=T}function M(x){let C=g,T=new Jt,A=new O,P=0,w=x===!0?t:e,y=x===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let B=0;B<=s;B++){let H=B/s*l+o,Z=Math.cos(H),I=Math.sin(H);A.x=w*I,A.y=m*y,A.z=w*Z,u.push(A.x,A.y,A.z),d.push(0,y,0),T.x=Z*.5+.5,T.y=I*.5*y+.5,f.push(T.x,T.y),g++}for(let B=0;B<s;B++){let k=C+B,H=R+B;x===!0?h.push(H,H+1,k):h.push(H+1,H,k),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class n extends nr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ir=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let M=h[p][_+1],x=h[p][_],C=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(M,x,T),(p!==i-1||l<Math.PI)&&f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Jr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function X1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=t,o=2*e-i;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=t,l=2*i-e;break;case dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+_*a[c+C]+M*a[l+C]+x*a[u+C];return r}},Fl=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},zl=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=fl;var Wi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=ia;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Rn{};Ol.prototype.ValueTypeName="color";var kl=class extends Rn{};kl.prototype.ValueTypeName="number";var Bl=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Rn{InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ia;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Rn{};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},q1=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var nc="\\[\\]\\.:\\/",Y1=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",Z1="[^"+nc.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",ic),K1=/(WCOD+)?/.source.replace("WCOD",Z1),J1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Q1=new RegExp("^"+$1+K1+J1+j1+"$"),tv=["material","materials","bones","map"],Wl=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(t){let e=Q1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Wl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ev={Vector2:Jt,Vector3:O,Vector4:ue},nv=()=>{},Ec=()=>{},iv=Object.defineProperty,ze=(n,t)=>()=>(n&&(t=n(n=0)),t),yr=(n,t)=>{for(var e in t)iv(n,e,{get:t[e],enumerable:!0})};function Se(n){return[n>>16&255,n>>8&255,n&255].map(t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function Vn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nu({x:n=0,y:t=0,z:e=0,ry:i=0,rx:s=0,rz:r=0,s:a=1,sx:o,sy:l,sz:c}={}){let h=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),g=Math.cos(r),v=Math.sin(r),m=o??a,p=l??a,_=c??a,M=h*g+u*f*v,x=-h*v+u*f*g,C=u*d,T=d*v,A=d*g,P=-f,w=-u*g+h*f*v,y=u*v+h*f*g,R=h*d;return[M*m,T*m,w*m,x*p,A*p,y*p,C*_,P*_,R*_,n,t,e]}function sv(n,t){let e=new Array(12);for(let i=0;i<4;i++){let s=t[i*3],r=t[i*3+1],a=t[i*3+2];for(let o=0;o<3;o++)e[i*3+o]=n[o]*s+n[3+o]*r+n[6+o]*a+(i===3?n[9+o]:0)}return e}var st,Te,$i,Mn=ze(()=>{st=(n,t,e)=>n+(t-n)*e,Te=(n,t,e)=>Math.max(t,Math.min(e,n)),$i=class{constructor(){this.pos=[],this.nor=[],this.tint=[],this.idx=[],this.stack=[Nu()],this.m=this.stack[0],this.gloss=0}get count(){return this.pos.length/3}at(n,t){let e=this.m;return this.m=sv(e,Array.isArray(n)?n:Nu(n)),t(this),this.m=e,this}v(n,t,e,i,s,r,a,o=this.gloss){let l=this.m;this.pos.push(l[0]*n+l[3]*t+l[6]*e+l[9],l[1]*n+l[4]*t+l[7]*e+l[10],l[2]*n+l[5]*t+l[8]*e+l[11]);let c=l[4]*l[8]-l[7]*l[5],h=l[5]*l[6]-l[3]*l[8],u=l[3]*l[7]-l[4]*l[6],d=l[7]*l[2]-l[1]*l[8],f=l[0]*l[8]-l[6]*l[2],g=l[6]*l[1]-l[0]*l[7],v=l[1]*l[5]-l[4]*l[2],m=l[3]*l[2]-l[0]*l[5],p=l[0]*l[4]-l[3]*l[1],_=c*i+d*s+v*r,M=h*i+f*s+m*r,x=u*i+g*s+p*r,C=Math.hypot(_,M,x)||1;return this.nor.push(_/C,M/C,x/C),this.tint.push(a[0],a[1],a[2],o),this.pos.length/3-1}tri(n,t,e){let i=this.m;i[0]*(i[4]*i[8]-i[7]*i[5])-i[3]*(i[1]*i[8]-i[7]*i[2])+i[6]*(i[1]*i[5]-i[4]*i[2])<0?this.idx.push(n,e,t):this.idx.push(n,t,e)}quad(n,t,e,i,s,r=1e9,a){let o=(C,T)=>Math.hypot(C[0]-T[0],C[1]-T[1],C[2]-T[2]),l=Math.max(1,Math.ceil(Math.max(o(n,t),o(i,e))/r)),c=Math.max(1,Math.ceil(Math.max(o(n,i),o(t,e))/r)),h=e[0]-n[0],u=e[1]-n[1],d=e[2]-n[2],f=i[0]-t[0],g=i[1]-t[1],v=i[2]-t[2],m=u*v-d*g,p=d*f-h*v,_=h*g-u*f,M=Math.hypot(m,p,_)||1;m/=M,p/=M,_/=M;let x=this.count;for(let C=0;C<=c;C++)for(let T=0;T<=l;T++){let A=T/l,P=C/c,w=[0,1,2].map(y=>st(st(n[y],t[y],A),st(i[y],e[y],A),P));this.v(w[0],w[1],w[2],m,p,_,s,a)}for(let C=0;C<c;C++)for(let T=0;T<l;T++){let A=x+C*(l+1)+T;this.tri(A,A+1,A+l+2),this.tri(A,A+l+2,A+l+1)}return this}box({x:n=0,y:t=0,z:e=0,w:i=1,h:s=1,d:r=1,col:a,seg:o=1e9,c:l=0,skip:c="",gloss:h}){let u=n-i/2,d=n+i/2,f=t,g=t+s,v=e-r/2,m=e+r/2,p=(A,P,w,y)=>this.quad(A,P,w,y,a,o,h);if(!l)return c.includes("f")||p([u,f,m],[d,f,m],[d,g,m],[u,g,m]),c.includes("b")||p([d,f,v],[u,f,v],[u,g,v],[d,g,v]),c.includes("r")||p([d,f,m],[d,f,v],[d,g,v],[d,g,m]),c.includes("l")||p([u,f,v],[u,f,m],[u,g,m],[u,g,v]),c.includes("t")||p([u,g,m],[d,g,m],[d,g,v],[u,g,v]),c.includes("d")||p([u,f,v],[d,f,v],[d,f,m],[u,f,m]),this;let _=[u,d],M=[f,g],x=[v,m],C=[-1,1];p([u+l,f+l,m],[d-l,f+l,m],[d-l,g-l,m],[u+l,g-l,m]),c.includes("b")||p([d-l,f+l,v],[u+l,f+l,v],[u+l,g-l,v],[d-l,g-l,v]),p([d,f+l,m-l],[d,f+l,v+l],[d,g-l,v+l],[d,g-l,m-l]),p([u,f+l,v+l],[u,f+l,m-l],[u,g-l,m-l],[u,g-l,v+l]),p([u+l,g,m-l],[d-l,g,m-l],[d-l,g,v+l],[u+l,g,v+l]),c.includes("d")||p([u+l,f,v+l],[d-l,f,v+l],[d-l,f,m-l],[u+l,f,m-l]);let T=(A,P,w,y,R)=>{let B=w[0]-A[0],k=w[1]-A[1],H=w[2]-A[2],Z=y[0]-P[0],I=y[1]-P[1],N=y[2]-P[2];(k*N-H*I)*R[0]+(H*Z-B*N)*R[1]+(B*I-k*Z)*R[2]>=0?p(A,P,w,y):p(A,y,w,P)};for(let A=0;A<2;A++)for(let P=0;P<2;P++){let w=C[A],y=C[P];c.includes("d")&&P===0||T([u+l,M[P],x[A]-w*l],[d-l,M[P],x[A]-w*l],[d-l,M[P]-y*l,x[A]],[u+l,M[P]-y*l,x[A]],[0,y,w]),c.includes("d")&&P===0||T([_[A]-w*l,M[P],v+l],[_[A]-w*l,M[P],m-l],[_[A],M[P]-y*l,m-l],[_[A],M[P]-y*l,v+l],[w,y,0]),T([_[A],f+l,x[P]-y*l],[_[A],g-l,x[P]-y*l],[_[A]-w*l,g-l,x[P]],[_[A]-w*l,f+l,x[P]],[w,0,y])}return this}grid(n,t,e,i,{flip:s=!1,closeU:r=!1,gloss:a}={}){let o=[];for(let h=0;h<=t;h++)for(let u=0;u<=n;u++)o.push(e(u/n,h/t));let l=(h,u)=>o[u*(n+1)+h],c=this.count;for(let h=0;h<=t;h++)for(let u=0;u<=n;u++){let d=l(r?(u-1+n)%n:Math.max(0,u-1),h),f=l(r?(u+1)%n:Math.min(n,u+1),h),g=l(u,Math.max(0,h-1)),v=l(u,Math.min(t,h+1)),m=f[0]-d[0],p=f[1]-d[1],_=f[2]-d[2],M=v[0]-g[0],x=v[1]-g[1],C=v[2]-g[2],T=p*C-_*x,A=_*M-m*C,P=m*x-p*M,w=Math.hypot(T,A,P);if(w<1e-9){let B=h===0?1:t-1,k=l(r?(u-1+n)%n:Math.max(0,u-1),B),H=l(r?(u+1)%n:Math.min(n,u+1),B),Z=H[0]-k[0],I=H[1]-k[1],N=H[2]-k[2];T=I*C-N*x,A=N*M-Z*C,P=Z*x-I*M,w=Math.hypot(T,A,P)||1}let y=(s?-1:1)/w,R=l(u,h);this.v(R[0],R[1],R[2],T*y,A*y,P*y,typeof i=="function"?i(u/n,h/t,R):i,a)}for(let h=0;h<t;h++)for(let u=0;u<n;u++){let d=c+h*(n+1)+u;s?(this.tri(d,d+n+2,d+1),this.tri(d,d+n+1,d+n+2)):(this.tri(d,d+1,d+n+2),this.tri(d,d+n+2,d+n+1))}return this}lathe({x:n=0,y:t=0,z:e=0,prof:i,n:s=16,col:r,gloss:a,hard:o=!1,phase:l=0}){let c=(u,d)=>this.grid(s,1,(f,g)=>{let v=-f*Math.PI*2+l,m=st(u[0],d[0],g);return[n+Math.cos(v)*m,t+st(u[1],d[1],g),e+Math.sin(v)*m]},r,{closeU:!0,gloss:a});if(o){for(let u=0;u<i.length-1;u++)c(i[u],i[u+1]);return this}let h=i.length-1;return this.grid(s,h,(u,d)=>{let f=Math.min(h,Math.round(d*h)),g=-u*Math.PI*2+l;return[n+Math.cos(g)*i[f][0],t+i[f][1],e+Math.sin(g)*i[f][0]]},r,{closeU:!0,gloss:a})}prism({x:n=0,y:t=0,z:e=0,r0:i,r1:s=i,h:r,n:a=8,col:o,seg:l=1e9,gloss:c,cap:h=!0,phase:u=Math.PI/8}){for(let d=0;d<a;d++){let f=-(d/a)*Math.PI*2+u,g=-((d+1)/a)*Math.PI*2+u;this.quad([n+Math.cos(f)*i,t,e+Math.sin(f)*i],[n+Math.cos(g)*i,t,e+Math.sin(g)*i],[n+Math.cos(g)*s,t+r,e+Math.sin(g)*s],[n+Math.cos(f)*s,t+r,e+Math.sin(f)*s],o,l,c),h&&this.quad([n,t+r,e],[n+Math.cos(f)*s,t+r,e+Math.sin(f)*s],[n+Math.cos((f+g)/2)*s*Math.cos(Math.PI/a),t+r,e+Math.sin((f+g)/2)*s*Math.cos(Math.PI/a)],[n+Math.cos(g)*s,t+r,e+Math.sin(g)*s],o,1e9,c)}return this}ball({x:n=0,y:t=0,z:e=0,r:i=1,sx:s=1,sy:r=1,sz:a=1,nu:o=12,nv:l=8,col:c,gloss:h,bump:u}){return this.grid(o,l,(d,f)=>{let g=-d*Math.PI*2,v=(f-.5)*Math.PI,m=u?1+u(d,f):1;return[n+Math.cos(g)*Math.cos(v)*i*s*m,t+Math.sin(v)*i*r*m,e+Math.sin(g)*Math.cos(v)*i*a*m]},c,{closeU:!0,gloss:h})}sweep(n,t,e,{side:i=[0,0,1],cap:s=!0,gloss:r}={}){let a=[];for(let c=0;c<=n;c++)a.push(t(c/n));let o=(c,h,u)=>[c.p[0]+i[0]*c.w*h,c.p[1]+i[1]*c.w*h+(c.up?c.up[1]:1)*c.h*u,c.p[2]+i[2]*c.w*h+(c.up?c.up[2]:0)*c.h*u].map((d,f)=>d+(c.up&&f===0?c.up[0]*c.h*u:0)),l=(c,h,u,d)=>this.grid(n,1,(f,g)=>{let v=a[Math.round(f*n)];return o(v,g?u:c,g?d:h)},e,{gloss:r});if(l(.5,0,.5,1),l(.5,1,-.5,1),l(-.5,1,-.5,0),l(-.5,0,.5,0),s){let c=(h,u)=>{let d=[o(h,.5,0),o(h,-.5,0),o(h,-.5,1),o(h,.5,1)];u&&d.reverse(),this.quad(...d,e,1e9,r)};c(a[0],!0),c(a[n],!1)}return this}tube(n,t,e,i,s,r){let a=[];for(let d=0;d<=n;d++)a.push(e(d/n));let o=a.map((d,f)=>{let g=a[Math.max(0,f-1)],v=a[Math.min(n,f+1)],m=[v[0]-g[0],v[1]-g[1],v[2]-g[2]],p=Math.hypot(...m)||1;return m.map(_=>_/p)}),l=(d,f)=>[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],c=d=>{let f=Math.hypot(...d)||1;return d.map(g=>g/f)},h=c(l(o[0],Math.abs(o[0][1])>.9?[1,0,0]:[0,1,0])),u=o.map(d=>{let f=h[0]*d[0]+h[1]*d[1]+h[2]*d[2];return h=c(h.map((g,v)=>g-f*d[v])),[h,l(d,h)]});return this.grid(t,n,(d,f)=>{let g=Math.round(f*n),v=d*Math.PI*2,m=i(f,d),[p,_]=u[g];return[0,1,2].map(M=>a[g][M]+(p[M]*Math.cos(v)+_[M]*Math.sin(v))*m)},s,{closeU:!0,gloss:r})}slab({pts:n,z0:t,z1:e,col:i,seg:s=1e9,center:r,gloss:a}){let o=n.length,l=r||[n.reduce((c,h)=>c+h[0],0)/o,n.reduce((c,h)=>c+h[1],0)/o];for(let c=0;c<o;c++){let h=n[c],u=n[(c+1)%o],d=[(h[0]+u[0])/2,(h[1]+u[1])/2];this.quad([l[0],l[1],e],[h[0],h[1],e],[d[0],d[1],e],[u[0],u[1],e],i,1e9,a),this.quad([l[0],l[1],t],[u[0],u[1],t],[d[0],d[1],t],[h[0],h[1],t],i,1e9,a),this.quad([h[0],h[1],e],[h[0],h[1],t],[u[0],u[1],t],[u[0],u[1],e],i,s,a)}return this}}});function Cc(n,t,e=0){let i=(t-n.cx)/n.w,s=Math.pow(Math.min(1.2,Math.abs(i)),2.5);return n.only&&Math.sign(i)!==n.only&&(s*=.35),n.lift*s*st(1,.38,e)}function Le(n,t,e){let i=1.38*e-.38*e*e;return n.ridgeY+(n.eaveY-n.ridgeY)*i+Cc(n,t,e)}function mc(n,t,e){let i=n.cx+t*(n.w+n.tail*e),s=n.ridgeY+n.lift,r=2.5*n.lift/n.w;return{x:i,y:s+r*n.tail*e+.62*n.tail*e*e,h:st(.5,.035,Math.pow(e,.8)),split:.17*Math.pow(e,1.6)}}var Dt,Wt,Ia,Je,xn,yn,Ge,Ki=ze(()=>{Mn(),Dt={granite:Se(12169380),graniteDark:Se(9800832),wall:Se(11314071),pave:Se(9406332),paveDark:Se(8222059),tile:Se(7300444),tileWarm:Se(8218198),tileUnder:Se(4932669),ridge:Se(11576984),ridgeTrim:Se(9273717),wood:Se(7034182),woodDark:Se(4404524),red:Se(7615274),redDark:Se(5514527),gold:Se(12031578),plaque:Se(3024417),bronze:Se(8220510),ash:Se(12104102),paper:Se(13220256),brick:Se(9730410)},Wt={base:.9,baseFront:4.4,baseBack:-4.2,baseHalf:9.4,steps:6,tread:.36,stepHalf:3,colZ:3.2,colC:2.35,colS:[5.7,8.5],colH:4.35,colHs:3.6,doorHalf:1.35,doorH:3.35,wallZ:0},Ia={gate:[{id:"c",cx:0,w:3.45,ridgeY:8.35,eaveY:6,zr:-.2,ze:5,zb:-5.4,lift:.95,tail:1.35},{id:"l",cx:-6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:-1},{id:"r",cx:6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:1}],hallLow:[{id:"hl",cx:0,w:10.2,ridgeY:9.4,eaveY:6.3,zr:-34.5,ze:-26.4,zb:-44,lift:.9,tail:0,noRidge:!0}],hall:[{id:"h",cx:0,w:7.6,ridgeY:12.6,eaveY:9.6,zr:-34.5,ze:-28.6,zb:-41,lift:1.35,tail:1.7}]},Je=(n,t,e=!1)=>st(n.zr,e?n.zb:n.ze,t),xn={x:0,y:.35,z:-13.5},yn={y:.35,x:9.6},Ge={base:1.35,front:-25.6,colZ:-27.6,half:10.4}});function rv(n,t,{pitch:e=.27,tiles:i=15,r:s=.088,rows:r=!0,back:a=!0,rafters:o=!0,seed:l=7}={}){let c=Vn(l),h=t.cx-t.w,u=t.cx+t.w,d=u-h,f=Math.max(8,Math.round(d/.55));n.grid(f,9,(v,m)=>{let p=st(h,u,v),_=1-m;return[p,Le(t,p,_),Je(t,_)]},Dt.tileUnder,{flip:!0}),n.grid(f,9,(v,m)=>{let p=st(h,u,v),_=m;return[p,Le(t,p,_)-.16,Je(t,_)]},Dt.wood,{flip:!0}),a&&(n.grid(f,6,(v,m)=>{let p=st(h,u,v),_=m;return[p,Le(t,p,_),Je(t,_,!0)]},Dt.tile,{flip:!0}),n.grid(f,6,(v,m)=>{let p=st(h,u,v),_=1-m;return[p,Le(t,p,_)-.16,Je(t,_,!0)]},Dt.wood,{flip:!0}));let g=(v,m)=>n.grid(f,1,(p,_)=>{let M=st(h,u,p);return[M,Le(t,M,1)-.27+_*.27,v]},Dt.redDark,{flip:m<0});if(g(t.ze+.005,1),a&&g(t.zb-.005,-1),r){let v=Math.round(d/e),m=5;for(let p=0;p<=v;p++){let _=Te(h+p/v*d,h+.05,u-.05),M=gc(Dt.tile,Dt.tileWarm,c()*.7),x=n.count,C=i;for(let y=0;y<C;y++){let R=_n(M,.9+c()*.2);for(let B=0;B<2;B++){let k=st(y/C,(y+1)/C,B),H=s*(B?1.06:.9),Z=Le(t,_,k),I=Je(t,k),N=Le(t,_,Math.min(1,k+.01)),L=Le(t,_,Math.max(0,k-.01)),V=Je(t,Math.min(1,k+.01))-Je(t,Math.max(0,k-.01)),J=N-L,rt=Math.hypot(J,V)||1,vt=Math.abs(V)/rt,Tt=-J/rt*Math.sign(V||1);for(let $=0;$<m;$++){let it=Math.PI*(1-$/(m-1)),ht=Math.cos(it),ct=Math.sin(it);n.v(_+ht*H,Z+ct*H*vt+.005,I+ct*H*Tt,ht,ct*vt,ct*Tt,R)}}}for(let y=0;y<C*2-1;y++)for(let R=0;R<m-1;R++){let B=x+y*m+R;n.tri(B,B+m,B+m+1),n.tri(B,B+m+1,B+1)}let T=Le(t,_,1)+.012,A=t.ze+.03,P=_n(gc(Dt.tileWarm,Dt.ridge,.25),.95+c()*.1),w=n.v(_,T,A,0,0,1,P);for(let y=0;y<=8;y++){let R=y/8*Math.PI*2;n.v(_+Math.cos(R)*s*1.02,T+Math.sin(R)*s*1.02,A,0,0,1,_n(P,.8))}for(let y=0;y<8;y++)n.tri(w,w+1+y,w+2+y);if(p<v){let y=_+d/v/2,R=d/v/2-.05,B=Le(t,y,1)+.02,k=n.v(y-R,B,A-.01,0,0,1,Dt.tileWarm),H=n.v(y,B-.15,A-.01,0,0,1,Dt.tileWarm),Z=n.v(y+R,B,A-.01,0,0,1,Dt.tileWarm);n.tri(k,H,Z)}}}if(o){let v=Math.round(d/.42);for(let m=0;m<=v;m++){let p=Te(h+m/v*d,h+.06,u-.06);n.sweep(5,_=>{let M=st(.42,.985,_);return{p:[p,Le(t,p,M)-.27,Je(t,M)],w:.09,h:.12}},Dt.wood,{side:[-1,0,0]})}}}function av(n,t,{body:e=.52,w:i=.3}={}){let s=t.cx-t.w,r=t.cx+t.w,a=h=>t.ridgeY+Cc(t,h,0)-.05,o=t.only?[t.only]:[-1,1],l=26;n.sweep(l,h=>{let u=st(s,r,h);return{p:[u,a(u),t.zr],w:i+.12,h:.12}},Dt.ridgeTrim),n.sweep(l,h=>{let u=st(s,r,h);return{p:[u,a(u)+.12,t.zr],w:i,h:e-.2}},Dt.ridge),n.sweep(l,h=>{let u=st(s,r,h);return{p:[u,a(u)+e-.09,t.zr],w:i+.14,h:.1}},Dt.ridgeTrim);let c=Math.max(5,Math.round(t.w*1.6));for(let h=0;h<c;h++){let u=st(s+.25,r-.25,(h+.12)/c),d=st(s+.25,r-.25,(h+.88)/c);n.sweep(3,f=>{let g=st(u,d,f);return{p:[g,a(g)+.19,t.zr+i/2],w:.05,h:e-.36}},_n(Dt.graniteDark,.86))}for(let h of o)for(let u of[-1,1]){let d=g=>{let v=h>0?g:1-g,m=mc(t,h,v);return{p:[m.x,m.y-.05+(e-m.h)*(1-v)*0,t.zr+u*(.07+m.split)],w:st(i*.5,.035,v),h:st(e,.05,Math.pow(v,.75))}};n.sweep(14,d,Dt.ridge);let f=g=>{let v=h>0?g:1-g,m=mc(t,h,v),p=st(e,.05,Math.pow(v,.75));return{p:[m.x,m.y-.05+p,t.zr+u*(.07+m.split)],w:st(i*.6,.05,v),h:st(.08,.03,v)}};n.sweep(14,f,Dt.ridgeTrim)}for(let h of t.only?[t.only]:[-1,1]){let u=t.cx+h*(t.w-.12);n.sweep(14,v=>{let m=st(0,.72,v);return{p:[u,Le(t,u,m)+.02,Je(t,m)],w:.26,h:.3}},Dt.ridge,{side:[-1,0,0]}),n.sweep(14,v=>{let m=st(0,.74,v);return{p:[u,Le(t,u,m)+.32,Je(t,m)],w:.34,h:.07}},Dt.ridgeTrim,{side:[-1,0,0]});let d=.74,f=Le(t,u,d),g=Je(t,d);n.box({x:u,y:f+.02,z:g+.16,w:.5,h:.42,d:.34,c:.04,col:Dt.ridge}),n.box({x:u,y:f+.44,z:g+.16,w:.6,h:.07,d:.44,col:Dt.ridgeTrim}),n.sweep(8,v=>{let m=st(.9,0,v);return{p:[u,Le(t,u,m)+.02,Je(t,m,!0)],w:.26,h:.32}},Dt.ridge,{side:[-1,0,0]})}}function ov(n,t,e,i,s,r,a=Dt.granite){n.box({x:t,y:i,z:e,w:r*2+.28,h:.12,d:r*2+.28,c:.03,col:Dt.graniteDark}),n.lathe({x:t,y:i+.12,z:e,n:14,col:Dt.granite,prof:[[r*1.2,0],[r*1.5,.1],[r*1.5,.19],[r*1.15,.28]]}),n.grid(14,8,(o,l)=>{let c=-o*Math.PI*2;return[t+Math.cos(c)*r,i+.4+l*(s-.4),e+Math.sin(c)*r]},a,{closeU:!0})}function lv(n,{x:t=0,y:e=0,z:i=0,s=1,seed:r=3,col:a=Dt.wood,spread:o=1}={}){let l=Vn(r),c=[],h=(u,d,f,g,v)=>{let m=[(l()-.5)*.9,.25+l()*.3,(l()-.5)*.9],p=C=>[u[0]+(d[0]*C+m[0]*C*C*.5)*f,u[1]+(d[1]*C+m[1]*C*C*.35)*f,u[2]+(d[2]*C+m[2]*C*C*.5)*f];n.tube(v>1?7:4,v>1?9:5,p,C=>g*(C>.99?.05:st(1,v?.5:.22,C))*(1+.08*Math.sin(C*9+g*40)),a);let _=p(1);if(v===0){c.push(_);return}v===1&&c.push(p(.55));let M=v>2?4:3,x=l()*6.28;for(let C=0;C<M;C++){let T=x+C/M*6.28+l()*.7,A=.25+l()*.55;h(p(.72+.28*(C/M)),[Math.cos(T)*.95*o,A,Math.sin(T)*.95*o],f*(.62+l()*.16),g*.56,v-1)}};return n.at({x:t,y:e,z:i,s},()=>{for(let u=0;u<7;u++){let d=u/7*6.28+l();n.tube(5,7,f=>[Math.cos(d)*(.22+.85*f*f),.7*(1-f)*(1-f)+.02,Math.sin(d)*(.22+.85*f*f)],f=>st(.2,.05,f),a)}n.tube(8,14,u=>[.16*Math.sin(u*2.4),u*1.9,.1*Math.sin(u*3)],(u,d)=>st(.46,.33,u)*(1+.14*Math.sin(d*6.283*5+u*2)),a);for(let u=0;u<4;u++){let d=u*1.571+.5+l()*.5;h([.12,1.7,0],[Math.cos(d)*.8*o,.62+l()*.25,Math.sin(d)*.8*o],1.75,.2,2)}for(let u=0;u<9;u++){let d=c[Math.floor(l()*c.length)],f=.55+l()*.3,g=.5+l()*1.1;n.tube(3,4,v=>[d[0]*f+.05*Math.sin(v*5+u),d[1]*f+.55-v*g,d[2]*f],v=>.018*(1-.6*v),a)}}),c.map(([u,d,f])=>[t+u*s,e+d*s,i+f*s])}var _n,gc,vc,Oa=ze(()=>{Mn(),ka(),Ki(),_n=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],gc=(n,t,e)=>[st(n[0],t[0],e),st(n[1],t[1],e),st(n[2],t[2],e)],vc=[[-4.02,3.5,2.75],[4.02,3.5,2.75]]});function cv(n){let t=Math.hypot(...n);return n.map(e=>e/t)}var hv,je,sc,Fu,cr,od,ka=ze(()=>{Mn(),Ki(),Oa(),hv={...Dt,wood:Dt.wood.map(n=>n*1.45),woodDark:Dt.woodDark.map(n=>n*1.7)},je={F:1.35,front:-29,sill:-30.4,back:-42.6,half:9.9,seat:[0,2.63,-40.35],beam:cv([.6,1,.3]),hole:{y:9.35},lamps:[[-1.72,2.72,-38.5],[1.72,2.72,-38.5]]},sc={z:-36,y:11.2},Fu={y:7.3},cr=n=>{let t=Te(Math.abs(n-sc.z)/7.2,0,1);return st(sc.y,Fu.y,1.2*t-.2*t*t)},od=n=>{let t=Math.abs(n);return .24+.075*Math.abs(Math.cos(t*4.03))+1.25*Math.pow(Math.max(0,t-1.2)/.79,1.5)}});function xc(n,t,{ridge:e=!0,body:i=.5}={}){let s=[],r=n.cx-n.w,a=n.cx+n.w,o=n.only?[n.only]:[-1,1];s.push(Xt(40,l=>{let c=st(r,a,l);return[c,Le(n,c,1),n.ze]})),s.push(Xt(40,l=>{let c=st(r,a,l);return[c,Le(n,c,1)-.27,n.ze]}));for(let l=0;l<=t;l++){let c=st(r,a,l/t);s.push(Xt(10,h=>[c,Le(n,c,h)+.08,Je(n,h)]))}if(e){for(let l of[0,i])s.push(Xt(44,c=>{let h=st(r,a,c);return[h,n.ridgeY+Cc(n,h,0)+l,n.zr]}));for(let l of o)for(let c of[-1,1])for(let h of[0,1])s.push(Xt(16,u=>{let d=mc(n,l,u);return[d.x,d.y+h*d.h*(i/.5),n.zr+c*(.07+d.split)]}))}for(let l of o){let c=n.cx+l*(n.w-.1);s.push(Xt(12,h=>[c,Le(n,c,h*.76)+.36,Je(n,h*.76)]))}return s}function ld(){let n=[];n.push(...xc(Ia.hall[0],26,{body:.75}),...xc(Ia.hallLow[0],34,{ridge:!1}));for(let e of[2.7,6,9.2])for(let i of[-1,1]){for(let s of[-1,1])n.push(Xt(10,r=>[i*e+s*.27,st(Ge.base+.35,Ge.base+4.2,r),Ge.colZ]));n.push(Bn(i*e,Ge.base+.3,Ge.colZ,.42,14),Bn(i*e,Ge.base+.05,Ge.colZ,.46,14))}for(let e of[3.85,4.25,4.6,4.9])n.push(Xt(24,i=>[st(-9.5,9.5,i),Ge.base+e,Ge.colZ]));for(let e=0;e<=8;e++){let i=st(-6.6,6.6,e/8);n.push(Xt(5,s=>[i,st(8,9.7,s),-29.9]))}for(let e of[8.5,9.4])n.push(Xt(20,i=>[st(-6.7,6.7,i),e,-29.9]));n.push(...ci(0,0,Ge.front-5.5,Ge.half*2,Ge.base,11));for(let e=0;e<6;e++){let i=Ge.base-e*(Ge.base-yn.y)/6,s=Ge.front+.34*e;n.push(Xt(8,r=>[st(-3.4,3.4,r),i,s]))}for(let e=0;e<3;e++){let i=4.3-e*.52,s=4.35-e*.3,r=-41-e*.42,a=je.F+.76;n.push(Xt(12,o=>[-i/2,a+s*o,r]),Xt(12,o=>[st(-i/2,i/2,o),a+s,r]),Xt(12,o=>[i/2,a+s*o,r]))}{let e=je.F+.76+4.29,i=-40.98;n.push(Xt(48,s=>{let r=st(-1.99,1.99,s);return[r,e-od(r),i]}),...ci(0,e+.35,i+.06,4.6,.13,.34));for(let s of[-1.2,-.42,.42,1.2]){let r=Math.abs(s)>1?.62:.42;n.push([[s,e,i+.08],[s,e-r,i+.08]],Xt(12,a=>[s+Math.sin(a*6.2832)*.07,e-r-.1-Math.cos(a*6.2832)*.1,i+.08]))}}n.push(...dv());let t=xn.y+.65;for(let[e,i]of[[1.08,.715],[.98,.6],[.7,.7],[.45,.6],[.3,.3]])n.push(Bn(xn.x,t+e,xn.z,i));for(let e of[-1,1])n.push(Xt(14,i=>{let s=st(-.25,Math.PI+.25,i);return[e*(.64+.17*Math.sin(s)),t+1+.4*Math.sin(s),xn.z+Math.cos(s)*.17]}));for(let e=0;e<3;e++){let i=Math.PI/2+e*2.0944;n.push(Xt(6,s=>[Math.cos(i)*st(.5,.64,s),t+st(.5,0,s),xn.z+Math.sin(i)*st(.5,.64,s)]))}for(let[e,i]of[[0,1.5],[.3,1.2],[.6,1.2]])n.push(Bn(xn.x,xn.y+e,xn.z,i,8));return n.forEach(e=>{e.w=e.w||.9}),n}function uv(){let n=[],{F:t,sill:e,back:i,half:s}=je,r=(c,...h)=>{for(let u of h)u.w=c,n.push(u)};for(let c of[-1,1])for(let[h,u,d]of[[3.55,.33,[-33.6,-37.5]],[7.1,.27,[-33.6,-37.5,-41.6]]])for(let f of d){let g=cr(f)-t-.7;for(let v of[-1,1])r(1,Xt(12,m=>[c*h+v*u,t+.45+m*(g-.45),f]));r(.8,Bn(c*h,t+.02,f,u*1.7,8),Bn(c*h,t+.3,f,u*1.5,18),Bn(c*h,t+g,f,u,18))}for(let c of[-33.6,-37.5]){let h=t+5;for(let u of[.18,-.18]){for(let d of[0,.48])r(1,Xt(18,f=>{let g=f*2-1;return[g*3.4,h+d+.1*(1-g*g),c+u]}));for(let d of[0,.36])r(.9,Xt(12,f=>{let g=f*2-1;return[g*2.3,h+1.34+d+.06*(1-g*g),c+u*.85]}))}for(let[u,d,f]of[[-1.75,.86,1.05],[1.75,.86,1.05],[0,2.06,.9],[-5.3,.46,.8],[5.3,.46,.8]])for(let g of[1,.5])r(g*.8,Xt(20,v=>[u+Math.cos(v*6.2832)*.36*f*g,h+d+.05+Math.sin(v*6.2832)*.32*f,c]));r(.8,...ci(0,h+2.5,c,1.9,.26,.24));for(let u of[-1,1])r(.8,...ci(u*5.3,h-.2,c,3,.4,.3))}for(let c of[-1,1])for(let h of[0,.4])r(.8,Xt(14,u=>[c*3.55,t+4.55+h,st(e,i,u)]),Xt(14,u=>[c*7.1,t+4.5+h*.85,st(e,i,u)]));for(let c=0;c<=12;c++){let h=st(-s,s,c/12);r(.5,Xt(18,u=>{let d=st(e,i,u);return[h,cr(d)-.12,d]}))}for(let c of[-32,-34,-36,-38,-40])r(c===-36?1:.6,Xt(20,h=>[st(-s,s,h),cr(c)-.42,c]));for(let c of[-1,1]){for(let h of[e,i])r(.9,Xt(10,u=>[c*s,st(t,cr(h),u),h]));r(.9,Xt(12,h=>[c*s,t,st(e,i,h)]),Xt(10,h=>[c*3.88,st(t,t+4.2,h),e]),Xt(10,h=>[c*4.12,st(t,t+4.2,h),e]))}r(.9,Xt(20,c=>[st(-s,s,c),t,i]));for(let c of[4.2,4.45])r(.9,Xt(14,h=>[st(-4.12,4.12,h),t+c,e]));r(.9,...ci(0,t,e,7.8,.24,.18)),r(1.25,Xt(72,c=>[Math.cos(c*6.2832)*1.045,t+.76+2.45+Math.sin(c*6.2832)*1.045,i+.21])),r(.9,[[-1.35,t+5.35,-40.33],[1.35,t+5.35,-40.33],[1.35,t+6.26,-40.18],[-1.35,t+6.26,-40.18],[-1.35,t+5.35,-40.33]]),r(.8,...ci(0,t,-41,6.4,.4,2.9),...ci(0,t+.4,-41.05,4.9,.36,2.55));let a=-38.5,o=t+1.04,l=c=>.2*Math.pow(Math.max(0,Math.abs(c)-.82)/.18,1.7);for(let c of[.31,-.31])for(let h of[0,-.085])r(1,Xt(28,u=>{let d=u*2-1;return[d*2.45,o+h+l(d),a+c]}));r(.8,Xt(8,c=>[st(-2,2,c),o-.29,a+.27]));for(let c of[-1,1])for(let h of[.28,-.28])for(let u of[-.06,.06])r(.8,[[c*1.9+u,t,a+h],[c*1.9+u,o-.1,a+h]]);for(let[c,h,u]of je.lamps)r(.8,Bn(c,h-.14,u,.1,14),[[c,o,u],[c,h-.16,u]]);r(.9,Bn(0,t+.12,-35.3,.47,36));for(let c=-4;c<=4;c++)r(.3,Xt(10,h=>[c*2.2,t+.01,st(-26,i,h)]));for(let c=0;c<=8;c++)r(.3,Xt(16,h=>[st(-s,s,h),t+.01,-27-c*1.86]));return n}function dv(){let[n,t,e]=je.seat,i=[];i.push(...ci(n,t-.07,e,1.1,.07,.84));for(let s of[-1,1]){for(let r of[-1,1])i.push([[n+s*.46,t-.52,e+r*.32],[n+s*.46,t-.07,e+r*.32]]);i.push([[n+s*.5,t,e-.34],[n+s*.5,t+.95,e-.34]],Xt(8,r=>[n+s*.5,t+.33,e+st(.42,-.34,r)]),[[n+s*.5,t,e+.3],[n+s*.5,t+.33,e+.3]],[[n+s*.18,t,e-.35],[n+s*.18,t+.92,e-.35]])}for(let s of[0,.1])i.push(Xt(16,r=>{let a=r*2-1;return[n+a*.68,t+.9+s+.12*Math.pow(Math.abs(a),2.4),e-.35]}));return i}function cd(){let n=[];for(let i of Ia.gate)n.push(...xc(i,i.id==="c"?22:20));let t=Wt.base,e=(i,s,r,a)=>[[i-r/2,s],[i+r/2,s],[i+r/2,s+a],[i-r/2,s+a],[i-r/2,s]];n.push(e(0,0,Wt.baseHalf*2,Wt.base),e(0,t,Wt.doorHalf*2,Wt.doorH),e(0,t,Wt.doorHalf*2+.6,Wt.doorH+.3),[[0,t],[0,t+Wt.doorH]],e(0,t+Wt.colH-.5,2.9,1.04));for(let i of[-1,1]){for(let[s,r,a]of[[Wt.colC,.5,Wt.colH],[Wt.colS[0],.46,Wt.colHs],[Wt.colS[1],.42,Wt.colHs]])n.push(e(i*s,t,r,a));n.push(e(i*4.05,t,1.54,2.6),e(i*7.1,t+1.5,1.35,1.3));for(let s=1;s<5;s++){let r=i*7.1+st(-.67,.67,s/5);n.push([[r,t+1.5],[r,t+2.8]])}n.push([[i*9.2,t],[i*9.2,t+4.3]])}for(let i=1;i<6;i++)n.push([[-3,i*.15],[3,i*.15]]);return n}var Xt,ci,Bn,Ba=ze(()=>{Mn(),Ki(),ka(),Xt=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n)),ci=(n,t,e,i,s,r)=>{let a=n-i/2,o=n+i/2,l=e-r/2,c=e+r/2;return[[[a,t,c],[o,t,c],[o,t+s,c],[a,t+s,c],[a,t,c]],[[a,t+s,c],[a,t+s,l],[o,t+s,l],[o,t+s,c]]]},Bn=(n,t,e,i,s=40)=>Xt(s,r=>[n+Math.cos(r*6.2832)*i,t,e+Math.sin(r*6.2832)*i])});function Rc(n){let t=(n%12+12)%12,e=i=>i*i*(3-2*i);return t<4?{k:e(t/4),phase:"in",t}:t<6?{k:1,phase:"hold",t:t-4}:{k:1-e((t-6)/6),phase:"out",t:t-6}}var Ji=ze(()=>{nv()}),Ta,La,fv=ze(()=>{Ta=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},La={dawn:{zen:[.215,.262,.325],hor:[.52,.505,.485],sunCol:[1.34,.98,.66],sunDir:Ta([.34,.17,-1])},morning:{zen:[.235,.385,.6],hor:[.76,.745,.72],sunCol:[2.35,1.66,1.02],sunDir:Ta([.34,.24,-1])},night:{zen:[.003,.0045,.014],hor:[.0085,.012,.033],sunCol:[.02,.03,.07],sunDir:Ta([-.5,.35,-1])}}});function pv(){if(gn)return gn;let n=128,t=new Uint8Array(n*n*4),e=mv(42),i=[4,8,16].map(r=>({n:r,a:Array.from({length:r*r},()=>e()),b:Array.from({length:r*r},()=>e())})),s=(r,a,o,l)=>{let c=o/n*a,h=l/n*a,u=Math.floor(c),d=Math.floor(h),f=c-u,g=h-d,v=f*f*(3-2*f),m=g*g*(3-2*g),p=(_,M)=>r[M%a*a+_%a];return(p(u,d)*(1-v)+p(u+1,d)*v)*(1-m)+(p(u,d+1)*(1-v)+p(u+1,d+1)*v)*m};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=0,l=0,c=.55;for(let d of i)o+=c*s(d.a,d.n,a,r),l+=c*s(d.b,d.n,a,r),c*=.55;let h=(r*n+a)*4,u=.55+.3025+.166;t[h]=255*o/u,t[h+1]=255*l/u,t[h+2]=128,t[h+3]=255}return gn=new Qs(t,n,n),gn.wrapS=gn.wrapT=Ks,gn.magFilter=fn,gn.minFilter=Un,gn.generateMipmaps=!0,gn.needsUpdate=!0,gn.userData={shared:!0},gn}function mv(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Pc(n){let t=La[n];return{uTime:{value:0},uNoise:{value:pv()},uZen:{value:hr(t.zen)},uHor:{value:hr(t.hor)},uSunCol:{value:hr(t.sunCol)},uSunDir:{value:hr(t.sunDir).normalize()},uFogD:{value:.03},uFogH:{value:.22},uFogY:{value:0},uFogC:{value:.006},uFogK:{value:1},uL0:{value:new O(1,1,1)},uL1:{value:new O(0,0,0)},uLMax:{value:new Jt(1,1)},uReflK:{value:1}}}function gv(n,t,e,i){let s=La[t],r=La[e],a=(o,l)=>l.value.set(...s[o].map((c,h)=>c+(r[o][h]-c)*i));a("zen",n.uZen),a("hor",n.uHor),a("sunCol",n.uSunCol),a("sunDir",n.uSunDir),n.uSunDir.value.normalize()}function mr(n,{defines:t={},uniforms:e={},side:i=Cn}={}){let s=new Ze({vertexShader:ud,fragmentShader:dd,uniforms:{...n,...e},defines:t,side:i});return s.dithering=!0,s}function hd(n,{hills:t=!0,stars:e=!1}={}){let i=new Ze({side:Ne,depthWrite:!1,uniforms:{...n,uHillK:{value:t?1:0}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec3 vD; uniform float uHillK;
${Da}
float ridge(float a, float s, float o){ return texture2D(uNoise, vec2(a * s + o, o)).r * 0.62 + texture2D(uNoise, vec2(a * s * 3.1 + o, o * 1.7 + 0.31)).g * 0.27 + texture2D(uNoise, vec2(a * s * 9.0, o + 0.63)).r * 0.11; }
void main(){
  vec3 d = normalize(vD);
  vec3 c = skyBase(d);
  float az = atan(d.x, -d.z);
  // 薄雲：橫向拉長
  float cl = texture2D(uNoise, vec2(az * 0.32 + uTime * 0.0006, d.y * 1.9)).r * 0.6 + texture2D(uNoise, vec2(az * 0.9 - uTime * 0.0004, d.y * 5.2 + 0.4)).g * 0.4;
  float band = smoothstep(0.03, 0.2, d.y) * smoothstep(0.75, 0.25, d.y);
  c = mix(c, c * 1.13 + uSunCol * 0.05, smoothstep(0.46, 0.74, cl) * band * 0.75);
  if (uHillK > 0.0) {
    vec3 hz = fogTint(d);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float h = mix(0.125, 0.045, fi / 2.0) * (0.35 + 1.15 * ridge(az, 0.21 + fi * 0.13, 0.17 + fi * 0.29));
      float k = smoothstep(h + 0.0022, h - 0.0022, d.y);
      vec3 hc = mix(hz, uZen * 0.62, mix(0.20, 0.40, fi / 2.0));
      hc = mix(hc, hz, smoothstep(h * 0.95, 0.0, d.y) * 0.8);
      c = mix(c, hc, k * uHillK);
    }
  }
  gl_FragColor = vec4(c, 1.0);
  ${De}
}`});i.dithering=!0;let s=new Kt(new ir(100,32,24),i);return s.frustumCulled=!1,s.renderOrder=-10,s}function Ci(n,t){if(n.baked)return vv(n);let e=new Re,i=n.count;e.setAttribute("position",new pe(Float32Array.from(n.pos),3));let s=new Int8Array(i*4);for(let a=0;a<i;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(n.nor[a*3+o]*127);e.setAttribute("normal",new pe(s,4,!0));let r=new Uint8Array(i*4);for(let a=0;a<i*4;a++)r[a]=Math.round(Math.min(1,n.tint[a])*255);return e.setAttribute("aTint",new pe(r,4,!0)),e.setAttribute("aLit",new pe(t||new Uint8Array(i*4).fill(150),4,!0)),e.setIndex(new pe(i>65535?Uint32Array.from(n.idx):Uint16Array.from(n.idx),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}function vv(n){let t=new Re;return t.setAttribute("position",new pe(n.pos,3)),t.setAttribute("normal",new pe(n.nor,4,!0)),t.setAttribute("aTint",new pe(n.tint,4,!0)),t.setAttribute("aLit",new pe(n.lit,4,!0)),t.setIndex(new pe(n.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function gr(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let i of e){for(let s of Object.values(i.uniforms||{}))s.value&&s.value.isTexture&&!(s.value.userData&&s.value.userData.shared)&&s.value.dispose();i.dispose()}t.isInstancedMesh&&t.dispose()})}var xv,hr,gn,Da,De,ud,dd,_r=ze(()=>{Ji(),fv(),xv={},hr=n=>new O(...n),gn=null,Da=`
uniform vec3 uZen, uHor, uSunCol, uSunDir;
uniform float uTime, uFogD, uFogH, uFogY, uFogC, uFogK;
uniform sampler2D uNoise;
vec3 skyBase(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uZen, 1.0 - exp(-h * 3.0));
  float s = max(dot(d, uSunDir), 0.0);
  c += uSunCol * (0.30 * pow(s, 5.0) + 0.55 * pow(s, 36.0)) * exp(-h * 1.6);
  return c;
}
vec3 fogTint(vec3 rd){ return skyBase(normalize(vec3(rd.x, max(rd.y, 0.0) * 0.7 + 0.03, rd.z))) * uFogK; }
float fogOf(vec3 wp){
  vec3 rd = wp - cameraPosition; float L = length(rd); rd /= max(L, 1e-4);
  float k = rd.y * uFogH;
  float f = abs(k * L) < 1e-3 ? L : (1.0 - exp(-k * L)) / k;
  float od = uFogD * exp(-uFogH * max(cameraPosition.y - uFogY, 0.0)) * f;
  float n = texture2D(uNoise, wp.xz * 0.021 + vec2(uTime * 0.004, uTime * 0.0016)).r;
  od = od * (0.55 + 0.9 * n) + uFogC * L;
  return 1.0 - exp(-od);
}
vec3 airOf(vec3 col, vec3 wp){ return mix(col, fogTint(normalize(wp - cameraPosition)), fogOf(wp)); }
`,De=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <dithering_fragment>
`,ud=`
attribute vec4 aTint;
attribute vec4 aLit;
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec2 uLMax;
#ifdef USE_INSTANCING_TINT
attribute vec3 aInst;
#endif
void main(){
  vec4 p = vec4(position, 1.0); vec3 n = normal;
  #ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p;
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
  vTint = aTint;
  vLit = vec4(aLit.rgb * aLit.rgb * uLMax.x, aLit.a * aLit.a * uLMax.y);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,dd=`
precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec3 uL0, uL1; uniform float uReflK;
${Da}
#ifdef MIRROR
uniform sampler2D uMirror; uniform vec4 uMirrorBox; uniform float uMirrorOn;
#endif
#ifdef DOOR
uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;
float doorMask(vec3 p, float soft){
  float t = -p.z / uDoorDir.z;
  vec3 h = p + uDoorDir * t; float s = soft + 0.012 * t;
  float g = uDoorGap;
  return step(0.02, p.z) * smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y) * smoothstep(0.0, 0.05, g);
}
#endif
#ifdef SUNMAP
uniform sampler2D uSunMap; uniform mat4 uSunMat; uniform vec3 uBeamDir, uBeamCol; uniform float uSunTexel;
float sunShadow(vec3 p, vec3 n){
  vec4 q = uSunMat * vec4(p + n * 0.03 + uBeamDir * 0.02, 1.0); vec3 c = q.xyz * 0.5 + 0.5;
  if (c.x < 0.0 || c.y < 0.0 || c.x > 1.0 || c.y > 1.0) return 0.0;
  float s = 0.0;
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) s += step(c.z - 0.0012, texture2D(uSunMap, c.xy + vec2(float(i), float(j)) * uSunTexel * 1.6).r);
  return s / 25.0;
}
#endif
#ifdef DISSOLVE
uniform float uDissolve; uniform vec2 uDissolveY;
#endif
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  #ifdef DISSOLVE
  float dn = texture2D(uNoise, vW.xz * 0.09 + vW.y * 0.05).g;
  // 由上往下慢慢變薄，過渡帶很寬，不留邊；太靠近鏡頭的面也讓開
  float dl = mix(uDissolveY.y + 2.2, uDissolveY.x - 3.0, uDissolve);
  float da = uDissolve > 0.0 ? smoothstep(dl + 1.8, dl - 1.8, vW.y + 0.9 * (dn - 0.5)) * smoothstep(0.4, 2.2, length(vW - cameraPosition)) : 1.0;
  if (da < 0.012) discard;
  #endif
  vec3 alb = vTint.rgb; float gloss = vTint.a;
  vec3 w = abs(N);
  vec2 uv = w.y > 0.6 ? vW.xz : (w.x > w.z ? vW.zy : vW.xy);
  float n = texture2D(uNoise, uv * 0.13).r * 0.6 + texture2D(uNoise, uv * 0.61 + 0.37).g * 0.4;
  alb *= 0.87 + 0.26 * n;
  float wet = 0.0;
  if (gloss > 0.95 && w.y > 0.6) {
    // 石板：錯縫鋪，每塊明度差一點點
    vec2 g = vec2(vW.x / 1.24, vW.z / 0.62); float row = floor(g.y); g.x += 0.5 * mod(row, 2.0) + 0.13 * sin(row * 2.3);
    vec2 id = floor(g), f = fract(g); vec2 e = min(f, 1.0 - f) * vec2(1.24, 0.62);
    vec2 aa = fwidth(vW.xz) * 0.8 + 0.006; float jn = smoothstep(0.0, 1.0, e.x / (aa.x + 0.004)) * smoothstep(0.0, 1.0, e.y / (aa.y + 0.004));
    float fade = exp(-length(vW - cameraPosition) * 0.035);
    alb *= mix(1.0, 0.90 + 0.2 * hash(id), 0.8) * mix(1.0, 0.45 + 0.55 * jn, fade);
    wet = smoothstep(0.34, 0.66, texture2D(uNoise, vW.xz * 0.045 + 0.2).g * 0.7 + 0.3 * hash(id + 3.0)) * jn;
    alb *= 1.0 - 0.34 * wet;
  }
  vec3 col = alb * (vLit.rgb * uL0 + vLit.a * uL1);
  #ifdef DOOR
  float dm = doorMask(vW, 0.02);
  col += alb * uDoorCol * dm * (max(dot(N, uDoorDir), 0.0) + 0.05);
  #endif
  #ifdef SUNMAP
  float nd = dot(N, uBeamDir);
  if (nd > 0.0) col += alb * uBeamCol * nd * sunShadow(vW, N);
  #endif
  // 反光：濕石板與銅器共用，照的是同一片天
  float nv = max(dot(N, V), 0.0);
  float fr = 0.035 + 0.965 * pow(1.0 - nv, 5.0);
  if (wet > 0.0 || gloss > 0.95) {
    vec3 R = reflect(-V, N); R.x += (n - 0.5) * 0.05; R.y = max(R.y, 0.015);
    vec3 rc = skyBase(R) * 0.9 * uReflK;
    #ifdef SUNMAP
    { float t = (-40.4 - vW.z) / min(R.z, -0.01); vec3 h = vW + R * t; rc += uBeamCol * 0.16 * exp(-h.x * h.x * 3.2) * smoothstep(2.0, 2.7, h.y) * smoothstep(4.6, 3.0, h.y) * step(0.0, t); rc += vec3(0.9, 0.5, 0.2) * 0.5 * exp(-pow(abs(h.x) - 1.72, 2.0) * 60.0) * exp(-pow(h.y - 2.7, 2.0) * 16.0); }
    #endif
    #ifdef MIRROR
    if (R.z < -0.001 && uMirrorOn > 0.0) {
      float t = (uMirrorBox.w - vW.z) / R.z; vec3 h = vW + R * t;
      vec2 mu = vec2(h.x / uMirrorBox.x * 0.5 + 0.5, (h.y - uMirrorBox.y) / uMirrorBox.z);
      if (t > 0.0 && mu.y < 1.0) { mu.x = clamp(mu.x, 0.01, 0.99);
        vec4 m = texture2D(uMirror, mu, 1.5 + (1.0 - wet) * 2.5);
        rc = mix(rc, m.rgb, m.a);
        #ifdef DOOR
        float gx = uDoorGap; rc += uDoorCol * 0.55 * smoothstep(gx + 0.1, gx - 0.06, abs(h.x)) * step(uDoorBox.x, h.y) * smoothstep(uDoorBox.y + 0.1, uDoorBox.y - 0.1, h.y) * smoothstep(0.0, 0.05, gx);
        #endif
      }
      rc = mix(rc, fogTint(R), 1.0 - exp(-uFogD * 0.6 * t));
    }
    #endif
    col = mix(col, rc, fr * (0.12 + 0.60 * wet));
  } else if (gloss > 0.0) {
    vec3 R = reflect(-V, N);
    vec3 rc = skyBase(vec3(R.x, abs(R.y), R.z)) * (0.35 + 0.65 * smoothstep(-0.3, 0.5, R.y)) * min(1.0, dot(vLit.rgb * uL0, vec3(1.1)) + 0.06);
    rc += uL1 * 0.5 * vLit.a;
    #ifdef SUNMAP
    rc += uBeamCol * 0.25 * pow(max(dot(R, uBeamDir), 0.0), 18.0);
    #endif
    col = mix(col, rc * mix(vec3(1.0), alb * 2.2, 0.75), gloss * (0.30 + 0.55 * fr));
  }
  #ifndef NOFOG
  col = airOf(col, vW);
  #endif
  float outA = 1.0;
  #ifdef DISSOLVE
  outA = da;
  #endif
  gl_FragColor = vec4(col, outA);
  ${De}
}`}),fd,yv=ze(()=>{fd={意:"M427 699 263 687V846C263 931 290 950 408 950H531C726 950 777 930 777 875C777 851 767 836 730 823L727 719H717C694 772 678 805 665 820C657 830 650 833 634 834C618 835 582 835 547 835H432C399 835 396 831 396 819V724C416 721 425 713 427 699ZM759 685 751 691C795 740 832 816 836 885C954 977 1066 738 759 685ZM446 658 438 663C467 696 495 749 501 798C609 874 712 669 446 658ZM184 683H172C172 735 128 777 89 792C53 807 27 837 37 879C49 923 99 939 139 921C195 896 234 812 188 694H208C265 694 328 664 328 652V642H669V681H694C741 681 810 653 811 645V441C832 436 845 427 851 419L729 328H939C954 328 965 323 968 312C920 272 842 215 842 215L773 300H599C647 274 697 242 731 218C753 219 765 210 769 198L645 165H881C895 165 906 160 909 149C861 109 783 52 783 52L714 137H550C596 92 574 -9 381 21L375 27C406 51 440 94 454 137H104L112 165H590C584 206 575 259 565 300H397C462 275 477 166 279 165L272 170C292 197 313 243 314 285C323 292 333 297 342 300H41L49 328H716L659 390H335L188 334V693ZM669 418V502H328V418ZM328 614V530H669V614Z",識:"M429 38 421 43C438 69 453 113 451 153C545 235 671 61 429 38ZM89 53 82 58C110 88 137 138 143 186C263 265 375 42 89 53ZM284 165 238 227H30L38 255H343C357 255 366 250 369 239C337 208 284 165 284 165ZM263 426 219 484H58L66 512H316C330 512 339 507 342 496C312 467 263 426 263 426ZM263 296 219 354H58L66 382H316C330 382 339 377 342 366C312 337 263 296 263 296ZM825 103 816 107C834 150 852 209 851 264C944 353 1072 174 825 103ZM224 839H185V637H224ZM185 932V867H224V925H244C283 925 339 899 339 891V650C355 647 366 640 371 634L267 555L215 609H188L65 560V970H82C133 970 185 944 185 932ZM880 306 819 390H797C797 295 799 189 802 72C828 68 837 56 838 43L678 25V171C650 143 618 114 618 114L572 183H345L353 211H675H678V253L549 218C549 269 543 338 533 390H483C533 369 548 275 397 218L386 222C401 263 415 320 412 371C421 380 430 387 440 390H330L338 418H681L685 508L586 433L534 487H494L376 440V889H393C442 889 491 863 491 852V802H543V853H563C603 853 658 827 659 818V529C671 526 681 521 686 516C692 601 703 678 722 743C669 822 600 893 513 947L521 958C613 925 688 877 751 822C769 861 792 895 821 922C859 954 923 989 964 939C979 921 972 890 945 838L961 674L951 673C937 714 916 768 902 795C894 811 889 813 879 801C862 782 848 759 838 730C890 664 928 593 956 523C981 524 990 516 995 505L845 454C836 495 823 538 806 580C801 532 799 477 798 418H962C976 418 986 413 989 402C949 363 880 306 880 306ZM678 273 680 390H562C602 353 636 311 658 276C666 276 673 275 678 273ZM543 774H491V655H543ZM543 627H491V515H543Z",廟:"M616 257V621C616 676 614 725 605 769C571 739 527 704 527 704L477 769H470V686H485C534 686 571 661 572 655V469C588 467 601 459 608 452L517 374L470 423V338H590C604 338 614 333 616 322C582 288 524 240 524 240L472 310H470V234C491 230 497 222 498 211L345 198V310H227L235 338H345V420L248 381V700H263C296 700 332 686 345 676V769H213L221 797H345V952H368C432 952 470 929 470 924V797H592L599 796C581 861 545 915 473 960L482 969C585 935 647 894 684 845C718 853 734 866 747 882C761 900 766 931 768 971C905 959 923 912 923 827V316C944 312 957 303 964 295L844 202L787 267H757L616 218ZM465 452V530H352V452ZM465 636H352V558H465ZM695 829C728 776 736 715 738 646H797V813C797 826 793 833 778 833ZM738 618V464H797V618ZM738 436V295H797V436ZM857 58 791 149H597C643 108 628 11 441 24L434 30C462 57 493 104 503 149H233L88 99V550C88 710 90 855 26 963L36 970C210 859 214 712 214 550V177H947C962 177 972 172 975 161C932 120 857 58 857 58Z",有:"M404 403H671V519H404ZM819 104 739 204H475C493 167 509 130 522 95C548 93 556 84 560 73L366 21C354 78 337 140 315 204H45L53 232H304C248 382 160 536 36 646L45 655C126 615 196 565 256 509V585C256 717 252 861 180 972L186 979C332 905 381 798 397 695H671V797C671 810 667 817 651 817C628 817 520 811 520 811V824C574 834 595 850 612 872C629 894 634 928 638 976C796 962 818 908 818 815V429C841 425 855 415 862 405L726 300L660 375H426L383 361C413 319 439 275 461 232H934C949 232 961 227 964 216C909 170 819 104 819 104ZM400 667C403 639 404 611 404 585V547H671V667Z",念:"M578 217 522 296H319L327 324H651C665 324 675 319 678 308C641 271 578 217 578 217ZM527 112C603 242 724 334 886 381C894 325 915 258 973 234V218C803 213 636 171 539 101C577 97 588 90 592 76L393 16C343 147 206 304 39 391L43 400C265 350 448 218 527 112ZM435 625 258 612V839C258 929 289 950 413 950H532C728 950 784 934 784 875C784 850 774 835 734 820L730 701H721C695 761 677 799 663 816C654 827 647 830 631 831C614 832 581 832 550 832H439C408 832 403 828 403 814V651C424 647 433 639 435 625ZM184 629 172 630C177 688 140 739 106 759C70 776 46 807 58 848C73 891 123 904 161 882C215 851 246 758 184 629ZM734 615 726 621C776 674 818 757 825 833C954 932 1070 669 734 615ZM436 555 428 561C467 608 506 679 515 745C634 832 743 597 436 555ZM634 410H196L205 438H637C625 490 601 551 577 593L584 604C670 568 753 509 796 447C816 445 825 442 830 432L705 348Z",則:"M331 708 323 713C369 771 413 854 426 931C557 1028 671 767 331 708ZM592 106V743H616C667 743 724 717 724 706V150C751 146 759 135 761 121ZM788 38V797C788 809 783 814 767 814C743 814 632 807 632 807V820C687 831 709 846 726 868C744 890 749 923 753 970C910 956 932 904 932 807V83C957 79 967 70 969 55ZM224 136H374V282H224ZM87 108V731H112C136 731 157 727 174 722C131 820 71 911 15 967L23 976C125 939 226 879 305 786C328 791 343 783 349 772L215 702C221 697 224 693 224 691V658H374V709H397C445 709 513 682 514 673V158C534 154 547 145 554 137L427 38L364 108H237L87 47ZM224 310H374V456H224ZM224 484H374V630H224Z",起:"M30 371 38 399H522C532 399 541 396 545 389V648C545 739 571 763 675 763H762C914 763 964 734 964 681C964 658 955 642 921 627L917 504H907C889 558 871 606 859 622C852 631 843 634 832 635C820 635 799 636 776 636H708C682 636 675 630 675 612V398H780V459H804C850 459 920 436 922 428V167C944 162 958 152 965 144L832 44L769 114H689L545 60V378C503 339 437 284 437 284L374 371H354V218H507C521 218 532 213 535 202C493 163 423 107 423 107L362 190H354V63C377 59 383 51 384 39L217 25V190H65L73 218H217V371ZM780 370H675V142H780ZM245 406V493L81 463C94 617 84 826 15 966L25 976C105 911 149 824 174 732C228 901 330 945 519 945C606 945 827 945 913 945C914 893 937 844 987 832V820C880 823 623 823 520 823C464 823 416 821 375 815V619H515C529 619 540 614 542 603C503 561 433 497 433 497L375 585V451C402 447 410 436 412 423ZM185 686C197 630 203 573 207 519C230 518 241 509 245 495V764C222 744 203 719 185 686Z",不:"M596 382 589 389C679 454 785 560 838 654C994 722 1053 421 596 382ZM31 140 39 168H463C399 342 222 545 25 674L30 682C175 628 310 548 423 454V975H451C504 975 569 952 571 944V352C591 349 599 342 602 333L561 318C602 270 637 220 665 168H941C956 168 968 163 971 152C915 105 822 35 822 35L739 140Z",在:"M818 133 737 236H468C491 189 511 141 527 96C553 94 562 85 565 73L363 22C350 88 331 161 304 236H43L51 264H294C235 418 146 575 19 688L27 697C83 669 134 637 180 601V972H208C265 972 325 944 327 934V500C346 496 355 490 359 480L320 466C374 402 418 333 454 264H935C950 264 961 259 964 248C909 202 818 133 818 133ZM784 454 713 544H686V348C710 344 717 335 718 322L539 307V544H360L368 572H539V879H335L343 907H944C959 907 971 902 974 891C921 847 835 782 835 782L758 879H686V572H884C898 572 910 567 912 556C864 514 784 454 784 454Z",形:"M810 35C743 156 666 262 570 338L576 350C703 306 828 236 932 147C955 151 965 148 973 137ZM805 292C733 432 646 543 534 622L539 634C687 588 821 514 934 403C958 407 968 403 976 392ZM812 552C735 744 631 870 486 959L490 971C682 917 830 824 951 655C975 658 987 653 993 641ZM356 147V435H275V428V147ZM22 435 30 463H138C137 640 122 822 21 968L29 975C248 843 273 641 275 463H356V962H382C454 962 495 933 496 924V463H632C646 463 657 458 660 447C619 405 547 340 547 340L496 416V147H607C622 147 633 142 636 131C590 90 513 29 513 29L445 119H41L49 147H138V429V435Z",萬:"M415 43 355 129H348V58C366 55 370 48 372 39L200 25V129H39L47 157H200V213L174 203V571L109 547V604H32L41 632H109V974H135C207 974 250 944 250 934V632H428V727C357 729 298 729 262 729L314 874C326 872 338 864 345 851C473 812 568 779 639 753C643 770 645 788 645 805C743 888 855 691 599 649L590 655C605 673 618 696 628 720L563 723V632H763V826C763 838 759 845 744 845C719 845 622 838 622 838V850C674 859 693 873 709 890C725 908 729 936 732 974C881 963 903 917 903 839V655C924 651 937 641 943 633L813 536L753 604H563V518H682V565H707C755 565 821 535 822 525V305C840 301 852 293 857 286L758 212C769 208 775 204 775 202V157H948C962 157 973 152 975 141C936 102 867 43 867 43L807 129H775V59C793 56 797 49 799 40L627 26V129H529L537 157H627V230H654C670 230 686 228 702 226L672 258H319L270 239C311 233 348 220 348 215V157H495C509 157 520 152 523 141C483 102 415 43 415 43ZM311 544V518H428V604H264L214 586C264 580 311 555 311 544ZM428 286V373H311V286ZM563 286H682V373H563ZM428 490H311V401H428ZM563 490V401H682V490Z",法:"M95 663C84 663 48 663 48 663V681C70 683 88 688 103 698C128 715 132 817 111 923C121 964 151 976 177 976C233 976 273 939 274 885C277 792 230 761 228 702C227 675 235 635 244 598C258 537 326 294 367 162L352 158C152 601 152 601 128 642C116 663 111 663 95 663ZM30 267 23 272C54 310 90 370 101 425C221 504 325 278 30 267ZM117 38 110 43C140 85 175 147 187 206C312 291 426 57 117 38ZM814 141 742 236H693V70C721 66 728 56 730 42L548 27V236H366L374 264H548V480H295L303 508H529C499 600 412 744 354 782C341 791 314 798 314 798L381 960C391 956 400 948 408 937C572 892 704 850 795 817C810 856 822 895 828 934C977 1051 1099 746 706 630L697 635C728 679 758 731 782 786C647 792 521 797 430 799C526 746 635 661 696 591C715 592 726 585 730 575L578 508H963C978 508 989 503 992 492C941 446 855 379 855 379L779 480H693V264H914C929 264 940 259 943 248C895 205 814 141 814 141Z",歸:"M436 208 444 236H752V319H488L497 347H752V385H774C814 385 876 364 877 357V236H973C987 236 996 231 999 220C972 187 922 138 922 138L877 208V145C896 141 908 133 913 126L798 39L742 99H495L504 127H752V208ZM175 25 171 138 75 102V567H96C154 567 190 541 190 533V524H194V808L160 812V635C178 632 183 625 185 615L60 604V825L20 829L81 973C93 970 104 961 109 948C269 877 377 823 447 783L445 772L309 792V696H409C423 696 433 691 435 680C406 645 352 591 352 591L309 660V524H313V545H333C356 545 387 536 406 528L408 538C416 565 441 579 466 578V908H488C548 908 585 882 585 874V618H626V975H649C699 975 756 953 756 943V787C774 793 781 804 786 819C792 838 793 867 793 906C905 896 919 852 919 769V633C935 629 946 622 951 616L866 553C899 531 937 500 961 476C981 475 991 473 999 465L897 367L839 426H534C530 412 526 398 519 383H505C508 416 479 450 453 463C444 467 435 472 428 478V410C444 406 455 399 460 393L356 316C390 310 424 294 425 287V192C441 189 452 181 457 175L352 97L301 150H222C246 128 276 100 295 79C318 78 331 70 334 53ZM354 317 304 368H190V301H310V319H330C337 319 345 318 354 317ZM310 178V273H190V178ZM313 396V496H190V396ZM626 472V590H598L512 558C533 537 545 501 539 454H848L840 534L789 590H756V515C784 511 791 501 793 487ZM756 618H798V757C798 766 796 772 785 772L756 771Z",心:"M436 42 428 48C487 124 543 230 560 328C705 439 823 141 436 42ZM451 225 271 208V795C271 906 315 928 445 928H565C775 928 832 896 832 830C832 802 820 785 778 768L774 613H764C738 687 717 740 701 762C692 774 681 778 664 779C645 780 614 781 580 781H467C429 781 416 774 416 750V252C441 249 450 238 451 225ZM741 349 733 356C810 471 831 627 832 730C941 882 1157 580 741 349ZM162 324 151 325C154 458 102 575 53 619C22 650 14 693 43 728C78 767 144 767 180 711C233 637 253 509 162 324Z"}});function We(n,t,e,i,s={}){let r=new Ze({uniforms:{...n,...t},vertexShader:e,fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
${Da}
${i}`,...s});return r.dithering=!0,r}function Ua(n,t,e,i,s){let r=fd[t];r?(n.save(),n.translate(e-s/2,i-s/2),n.scale(s/1e3,s/1e3),n.fill(new Path2D(r)),n.restore()):(n.font=`900 ${s}px ${Yi}`,n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i))}function pd(n,t){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.fillStyle="#fff";let s=[],r=[],a=[],o=[],l=0,c=t.filter(p=>p.vertical),h=t.filter(p=>!p.vertical),u=(p,_,M,x,C)=>{let T=s.length/3,{m:A}=p,P=p.w/2,w=p.h/2;for(let[y,R,B,k]of[[-1,-1,_,C],[1,-1,x,C],[1,1,x,M],[-1,1,_,M]]){let H=new O(y*P,R*w,0).applyMatrix4(A),Z=new O(0,0,1).transformDirection(A);s.push(H.x,H.y,H.z),a.push(Z.x,Z.y,Z.z),r.push(B/1024,1-k/1024)}o.push(T,T+1,T+2,T,T+2,T+3)};for(let p of h){let _=[...p.text],M=1024,x=Math.round(M*p.h/p.w),C=Math.min(x*.78,M/(_.length+.5));_.forEach((T,A)=>Ua(i,T,M*(A+.5+.12*(1-2*(A+.5)/_.length))/_.length,l+x/2,C)),u(p,0,l,M,l+x),l+=x+6}let d=0,f=1024-l;for(let p of c){let _=[...p.text],M=Math.floor(f*p.w/p.h),x=Math.min(M*.86,f/(_.length+.3)*.9);_.forEach((C,T)=>Ua(i,C,d+M/2,l+f*(T+.5)/_.length,x)),u(p,d,l,d+M,l+f),d+=M+8}let g=new Gi(e);g.anisotropy=4;let v=new Re;v.setAttribute("position",new ce(s,3)),v.setAttribute("normal",new ce(a,3)),v.setAttribute("uv",new ce(r,2)),v.setIndex(o);let m=We(n,{uTex:{value:g},uGold:{value:new $t(12755044)},uGlow:{value:0},uA:{value:1}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform sampler2D uTex; uniform vec3 uGold, uL0; uniform float uGlow, uA;
    void main(){ float a = texture2D(uTex, vUv).r; if (a < 0.02) discard;
      vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, normalize(vN));
      float n = texture2D(uNoise, vW.xy * 0.7).r;
      vec3 c = uGold * (0.42 + 0.2 * n) * uL0.x + uGold * skyBase(vec3(R.x, abs(R.y), R.z)) * 0.16 + uGold * uGlow;
      gl_FragColor = vec4(airOf(c, vW), a * uA);
      ${De} }`,{...Us,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return new Kt(v,m)}function Ri(n,{color:t=16763274,size:e=1,k:i=1,power:s=2.4}={}){let r=We(n,{uCol:{value:new $t(t)},uK:{value:i},uP:{value:s},uSize:{value:new Jt(e,e)}},vd,`varying vec2 vUv; varying vec3 vW; uniform vec3 uCol; uniform float uK, uP; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), uP); gl_FragColor = vec4(uCol * a * uK * (1.0 - fogOf(vW) * 0.8), 1.0); ${De} }`,{...Us,blending:ti}),a=new Kt(xd(),r);return a.renderOrder=20,a.frustumCulled=!1,a}function md(n,{w:t=1.5,h:e=4.2}={}){let i=new ai(1,1);i.translate(0,.5,0);let s=We(n,{uK:{value:0},uAge:{value:0},uSize:{value:new Jt(t,e)}},"varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0,0.0,0.0,1.0); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), cameraPosition - c.xyz)); vec3 p = c.xyz + r * position.x * uSize.x + vec3(0.0, position.y * uSize.y, 0.0); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",`varying vec2 vUv; varying vec3 vW; uniform float uK, uAge; uniform vec2 uSize;
    float nz(float x, float y){ return texture2D(uNoise, vec2(x, y)).r - 0.5; }
    float wisp(float u, float v, float o){
      float s = v * 0.62 - uTime * 0.030;
      float k = smoothstep(0.0, 0.75, v); k = k * sqrt(k) + 0.05 * smoothstep(0.02, 0.12, v);
      float c = k * (nz(s * 1.15 + o, o * 1.7) * 1.25 + nz(s * 3.1 + o, 0.3 + o) * 0.55) + smoothstep(0.02, 0.3, v) * nz(s * 4.6, 0.77 + o * 0.12) * 0.05;
      float w = mix(0.0042, 0.060, pow(v, 1.6)) * (0.55 + 1.5 * (nz(s * 2.3, o + 0.6) + 0.5));
      float d = (u - c) / w;
      float side = 0.45 + 0.55 * smoothstep(-1.6, 0.4, d * (nz(s * 0.8, 0.9 + o) > 0.0 ? 1.0 : -1.0));
      return exp(-d * d) * side * mix(0.50, 0.15, smoothstep(0.0, 0.5, v));
    }
    void main(){ float u = vUv.x - 0.5, v = vUv.y;
      float a = wisp(u, v, 0.11) + 0.75 * wisp(u, v, 0.47) + 0.5 * wisp(u, v, 0.83);
      a *= smoothstep(uAge, uAge - 0.18, v) * smoothstep(1.0, 0.55, v) * smoothstep(0.5, 0.38, abs(u)) * smoothstep(0.0, 0.012, v);
      vec3 c = mix(fogTint(normalize(vW - cameraPosition)), vec3(0.95, 0.90, 0.84), 0.42) * 1.12;
      gl_FragColor = vec4(c, clamp(a * uK, 0.0, 0.85)); ${De} }`,Us),r=new Kt(i,s);return r.frustumCulled=!1,r.renderOrder=12,r}function _v(n,t){let e=[],i=[],s=[],r=[];t.forEach(([c,h,u,d,f,g],v)=>{let m=e.length/3;for(let[p,_]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])e.push(c+p*d,h+_*f,u),i.push(p+.5,_),s.push(v*.37,g);r.push(m,m+1,m+2,m,m+2,m+3)});let a=new Re;a.setAttribute("position",new ce(e,3)),a.setAttribute("uv",new ce(i,2)),a.setAttribute("aS",new ce(s,2)),a.setIndex(r);let o=We(n,{uK:{value:1}},"attribute vec2 aS; varying vec2 vUv, vS; varying vec3 vW; void main(){ vUv = uv; vS = aS; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv, vS; varying vec3 vW; uniform float uK; void main(){
      vec2 p = vec2(vUv.x * 0.42 + vS.x + uTime * 0.0032 * (0.6 + vS.x), vUv.y * 0.16 + vS.x * 1.7);
      float n = texture2D(uNoise, p).r * 0.65 + texture2D(uNoise, p * vec2(2.3, 2.9) - uTime * 0.002).g * 0.35;
      float a = smoothstep(0.36, 0.80, n) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
      float near = smoothstep(1.0, 5.0, length(vW - cameraPosition));
      gl_FragColor = vec4(fogTint(normalize(vW - cameraPosition)) * 1.03, a * vS.y * near * uK); ${De} }`,{...Us,side:nn}),l=new Kt(a,o);return l.renderOrder=10,l.frustumCulled=!1,l}function Mv(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=Vn(n?5:2);n&&(e.filter="blur(3px)");for(let r=0;r<(n?9:30);r++){let a=i()*6.28,o=6+i()*44,l=128/2+Math.cos(a)*o,c=128/2+Math.sin(a)*o,h=(n?11:7.5)+i()*(n?8:5),u=h*.42;e.save(),e.translate(l,c),e.rotate(a+(i()-.5)*1.6);let d=120+i()*110|0;e.fillStyle=`rgb(${d},${d},${d})`,e.beginPath(),e.moveTo(-h,0),e.quadraticCurveTo(-h*.1,-u*1.3,h,0),e.quadraticCurveTo(-h*.1,u*1.3,-h,0),e.fill(),e.restore()}let s=new Gi(t);return s.anisotropy=2,s}function yc(n,t,{per:e=14,size:i=.95,radius:s=1,seed:r=4,soft:a=!1,color:o=5857356,squash:l=.62,dark:c=1}={}){let h=t.length*e,u=We(n,{uTex:{value:Mv(a)},uCol:{value:new $t(o)},uDark:{value:c}},`attribute vec2 aR; varying vec2 vUv; varying vec3 vW; varying float vR; void main(){ vUv = uv; vR = aR.x; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
      w.x += sin(uTimeV * 0.7 + aR.y * 6.3 + w.y * 0.6) * 0.022; w.y += sin(uTimeV * 0.9 + aR.y * 9.0) * 0.012; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`.replace("attribute vec2 aR;","attribute vec2 aR; uniform float uTimeV;"),`varying vec2 vUv; varying vec3 vW; varying float vR; uniform sampler2D uTex; uniform vec3 uCol, uL0; uniform float uDark; void main(){ vec4 t = texture2D(uTex, vUv); if (t.a < ${a?"0.02":"0.42"}) discard;
      vec3 rd = normalize(vW - cameraPosition); float back = pow(max(dot(rd, uSunDir), 0.0), 3.0);
      vec3 c = uCol * (0.35 + 0.8 * t.r) * (0.5 + 0.6 * vR) * uL0 * 0.42 * uDark + uCol * uSunCol * back * 0.30 * t.r * uDark;
      gl_FragColor = vec4(airOf(c, vW), ${a?"min(1.0, t.a * 1.3)":"1.0"}); ${De} }`,{side:nn,...a?Us:{}});u.uniforms.uTimeV=n.uTime;let d=new ga(new ai(1,1),u,h),f=Vn(r),g=new Ye,v=new Float32Array(h*2),m=0;for(let[p,_,M]of t)for(let x=0;x<e;x++){let C=f()*6.28,T=Math.acos(2*f()-1),A=s*Math.cbrt(f());g.position.set(p+Math.sin(T)*Math.cos(C)*A,_+Math.cos(T)*A*l+.1,M+Math.sin(T)*Math.sin(C)*A),g.rotation.set(f()*3.1,f()*6.28,f()*3.1),g.scale.setScalar(i*st(.7,1.25,f())),g.updateMatrix(),d.setMatrixAt(m,g.matrix),v[m*2]=f(),v[m*2+1]=f(),m++}return d.geometry.setAttribute("aR",new Es(v,2)),d.frustumCulled=!1,a&&(d.renderOrder=15),d}function gd(n,{size:t=120,weight:e=500,maxChars:i=10,color:s="#fff",vertical:r=!1}={}){let a=[...n],o=[],l=Math.ceil(a.length/Math.ceil(a.length/i));for(let v=0;v<a.length;v+=l)o.push(a.slice(v,v+l).join(""));let c=Math.max(...o.map(v=>[...v].length),1),h=t*1.12,u=t*1.45,d=document.createElement("canvas");d.width=Math.min(2048,Math.ceil((r?o.length*u:c*h)+t)),d.height=Math.min(2048,Math.ceil((r?c*h:o.length*u)+t*.6));let f=d.getContext("2d");f.font=`${e} ${t}px ${Yi}`,f.fillStyle=s,f.textAlign="center",f.textBaseline="middle",o.forEach((v,m)=>{if(r)[...v].forEach((p,_)=>f.fillText(p,d.width-t*.5-(m+.5)*u,t*.3+(_+.5)*h));else{let p=[...v];p.forEach((_,M)=>f.fillText(_,d.width/2+(M+.5-p.length/2)*h,t*.3+(m+.5)*u))}});let g=new Gi(d);return g.anisotropy=4,{tex:g,canvas:d,aspect:d.width/d.height}}var Yi,Us,vd,xd,Va=ze(()=>{Ji(),_r(),yv(),Mn(),Yi='"Yishi Serif", "Noto Serif TC", "Noto Serif CJK TC", "Source Han Serif TC", "Songti TC", "PMingLiU", serif',Us={transparent:!0,depthWrite:!1},vd="varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); vec4 v = viewMatrix * c; v.xy += position.xy * uSize; vW = c.xyz; gl_Position = projectionMatrix * v; }",xd=()=>new ai(1,1)}),Aa=[[50,57,64,66,69],[47,57,62,66,69],[55,59,62,66,69],[45,57,59,64,69],[54,57,62,66,69],[55,59,62,67,71],[52,59,62,67,69],[50,57,62,66,69]],rc=[[[0,69,.7],[1.35,74,.75],[2.7,76,.8],[4.1,78,1],[7,76,.7],[8.9,74,.6]],[[0,66,.6],[1.5,71,.7],[3,74,.8],[4.3,78,.9],[7.2,76,.65],[9.2,71,.55]],[[0,71,.7],[1.4,74,.7],[2.8,78,.8],[4.2,81,1],[7,78,.7],[8.8,74,.6]],[[0,69,.6],[2,76,.75],[4.2,81,.85],[7.2,76,.65],[9.4,71,.5]],[[0,74,.7],[1.35,78,.75],[2.7,81,.8],[4.2,86,.8],[6.9,83,.65],[8.7,81,.6]],[[0,71,.65],[1.6,74,.7],[4,83,.85],[6.8,81,.7],[8.8,78,.6]],[[0,67,.6],[1.5,71,.7],[3,76,.75],[4.4,79,.85],[7.1,78,.65],[9,76,.55]],[[0,69,.65],[2,74,.7],[4.2,78,.8],[7.4,74,.6]]],bv={gate:{pad:.95,note:.85,wet:.5,keep:.7,amb:.85},incense:{pad:1,note:1,wet:.5,keep:.9,amb:1.05},hall:{pad:.9,note:.8,wet:.8,keep:.72,amb:.95},threshold:{pad:.78,note:.55,wet:.95,keep:.45,amb:1.2},islands:{pad:.78,note:.82,wet:.85,keep:.88,amb:1.6},silence:{pad:0,note:0,wet:.5,keep:0,amb:1.9},leave:{pad:.88,note:1,wet:.5,keep:.95,amb:.8}},zu=n=>440*Math.pow(2,(n-69)/12),wv=class{constructor(n,t){let e=n.ctx;this.engine=n,this.ctx=e,this.rnd=n.rnd,this.next=1/0,this.last=-1/0,this.step=0,this.mix=null,this.notes=new Map;let i=a=>{let o=e.createGain();return o.gain.value=a,o};this.out=i(1),this.pad=i(0),this.note=i(0),this.wet=i(0),this.sum=i(1);let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=2600,s.Q.value=.3;let r=e.createBiquadFilter();r.type="peaking",r.frequency.value=190,r.Q.value=.7,r.gain.value=-2.5,this.pad.connect(s).connect(r).connect(this.sum),this.note.connect(this.sum),this.sum.connect(this.out),this.lp=s,this.sum.connect(this.wet),this.out.connect(t)}room(){if(this.conv)return;let n=this.ctx;this.conv=n.createConvolver(),this.conv.normalize=!1,setTimeout(()=>{this.conv.buffer=_c(n,{seconds:5,rt:4.6,pre:.03,bright:4200,dark:900,build:.09,taps:[]},this.rnd)},700),this.wet.connect(this.conv).connect(this.out)}wave(){if(!this.w){let n=[0,1,.42,.2,.1,.05,.025],t=new Float32Array(n.length);this.w=this.ctx.createPeriodicWave(t,new Float32Array(n),{disableNormalization:!0})}return this.w}buffer(n){let t=this.notes.get(n);if(t)return t;let e=this.ctx.sampleRate,i=zu(n),s=1.75*Math.pow(440/i,.45),r=Math.ceil(e*Math.min(6.5,s*4.2));t=this.ctx.createBuffer(1,r,e);let a=t.getChannelData(0),o=[[.9988,.55,1],[1.0012,.5,.93],[2.001,.34,.62],[3.003,.13,.42],[4.008,.055,.3],[5.02,.02,.2]];if(!nh(a,r,o.map(([h,u,d])=>[In*i*h/e,u,Math.exp(-1/(s*d*e))])))for(let[h,u,d]of o){let f=In*i*h/e,g=2*Math.cos(f),v=Math.sin(-f),m=Math.sin(-2*f),p=Math.exp(-1/(s*d*e)),_=u;for(let M=0;M<r;M++){let x=g*v-m;m=v,v=x,a[M]+=x*_,_*=p}}let l=Math.floor(e*.014),c=Math.floor(e*.4);for(let h=0;h<l;h++)a[h]*=.5-.5*Math.cos(Math.PI*h/l);for(let h=0;h<c;h++)a[r-1-h]*=h/c;return this.notes.set(n,t),t}warm(){return[57,64,71,78,84].map(n=>()=>this.buffer(n))}play(n,t,e,i){let s=[57,64,71,78,84],r=s.reduce((h,u)=>Math.abs(u-n)<Math.abs(h-n)?u:h),a=this.ctx,o=a.createBufferSource(),l=a.createGain(),c=this.engine.pan(i);o.buffer=this.buffer(r),o.playbackRate.value=Math.pow(2,(n-r)/12),l.gain.value=e*.2,o.connect(l).connect(c).connect(this.note),this.engine.once(o,[l,c],t,t+o.buffer.duration/o.playbackRate.value+.02)}chord(n){let t=this.ctx,e=this.rnd,i=this.step%8,s=this.mix.fresh;this.mix.fresh=!1;let r=s?3:4.4,a=n+17.5;Aa[i].forEach((l,c)=>{for(let h of[-1,1]){let u=t.createOscillator(),d=t.createGain(),f=this.engine.pan(h*(.18+.13*c)),g=zu(l);u.setPeriodicWave(this.wave()),u.frequency.value=g,u.detune.value=h*e.range(2.2,4);let v=[.036,.034,.03,.026,.02][c];d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(v*.55,n+r*.5),d.gain.linearRampToValueAtTime(v,n+r),d.gain.setValueAtTime(v,n+7),d.gain.setTargetAtTime(0,n+7,3.1),d.gain.linearRampToValueAtTime(0,a),u.connect(d).connect(f).connect(this.pad),this.engine.once(u,[d,f],n,a+.02)}});let o=this.mix.keep;if(o>0){this.play(Aa[i][0]+(Aa[i][0]<50?12:0),n+.02,.5,-.15),this.play(Aa[i][1],n+.4,.34,.12);for(let[l,c,h]of rc[i])l!==0&&l!==4.2&&e.next()>o||this.play(c,n+l+e.range(0,.05),h*e.range(.85,1),e.range(-.35,.35));e.next()<o*.45&&this.play(rc[i][3][1]+(rc[i][3][1]>81?0:12),n+e.range(5.3,5.8),.2,e.sign()*.5)}this.last=n,this.step++}scene(n,t,e){let i=bv[n],s=Math.max(.6,e/3);if(!i)return void this.stop(t,s);this.room();let r=this.mix;this.mix={...i,fresh:!r||!r.pad};for(let[a,o]of[[this.pad,i.pad],[this.note,i.note],[this.wet,i.wet]])a.gain.cancelScheduledValues(t),a.gain.setTargetAtTime(o,t,s);this.engine.amb.gain.cancelScheduledValues(t),this.engine.amb.gain.setTargetAtTime(i.amb,t,s),i.pad?this.next===1/0&&(this.next=t+.3):this.next=1/0}stop(n,t=1){for(let e of[this.pad,this.note])e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,t);this.next=1/0,this.mix=null}breath(n){this.next!==1/0&&(this.next=n-this.last>=4?n:n+12,this.pump(n+.5,n))}pump(n,t){for(this.next<t&&(this.next=t+.05);this.next<n;){let e=this.next;this.next=e+12,this.chord(e)}}},Ou=(()=>{let n=null;return t=>{try{navigator.audioSession&&(navigator.audioSession.type=t?"playback":"auto")}catch{}try{if(t){if(!n){let i=4e3,s=new DataView(new ArrayBuffer(44+i)),r=(o,l)=>[...l].forEach((c,h)=>s.setUint8(o+h,c.charCodeAt(0)));r(0,"RIFF"),s.setUint32(4,36+i,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,8e3,!0),s.setUint32(28,8e3,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),r(36,"data"),s.setUint32(40,i,!0);for(let o=0;o<i;o++)s.setUint8(44+o,128);let a="";for(let o=0;o<44+i;o++)a+=String.fromCharCode(s.getUint8(o));n=new Audio("data:audio/wav;base64,"+btoa(a)),n.loop=!0,n.setAttribute("playsinline","")}let e=n.play();e&&e.catch(()=>{})}else n&&n.pause()}catch{}}})(),yd={};yr(yd,{CUE_INFO:()=>Ke,SCENES:()=>Ic,createAudio:()=>Rv,renderOffline:()=>Pv});function Sv(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+(s-i)*e(),sign:()=>e()<.5?-1:1,pick:i=>i[Math.floor(e()*i.length)%i.length]}}function se(n,t,e,i){let s=In*Math.min(t,i*.45)/i,r=Math.cos(s),a=Math.sin(s)/(2*e),o,l,c;n==="lp"?(l=1-r,o=l/2,c=o):n==="hp"?(l=-(1+r),o=-l/2,c=o):(o=a,l=0,c=-a);let h=1+a,u=-2*r/h,d=(1-a)/h;o/=h,l/=h,c/=h;let f=0,g=0,v=0,m=0;return Object.assign(p=>{let _=o*p+l*f+c*g-u*v-d*m;return g=f,f=p,m=v,v=_,_},{k:[o,l,c,u,d]})}function Oe(n,t,e,i,s,r,{attack:a=.0012,bend:o=1}={}){let l=Math.floor(e*t),c=Math.min(n.length-l,Math.floor(s*7.5*t)),h=0;if(!(o===1&&ih(n,l,c,In*i/t,Math.exp(-1/(s*t)),Math.exp(-1/(a*t)),r)))for(let u=0;u<c;u++){let d=u/t,f=o===1?i:i*(1+(o-1)*Math.min(1,d/(s*3)));h+=In*f/t,n[l+u]+=r*Math.sin(h)*Math.exp(-d/s)*(1-Math.exp(-d/a))}}function Ae(n,t,e,i,s,r,a){let o=Math.floor(i*t),l=Math.min(n.length-o,Math.floor(s*t));if(!rh(n,o,l,t,e,r,a))for(let c=0;c<l;c++){let h=e.next()*2-1;for(let u of a)h=u(h);n[o+c]+=h*r(c/t,c/l)}}function mn(n,t,e){let i=ah(n,se("hp",32,.7,t),Math.floor(t*.002),Math.floor(t*.04))??0;if(!i)for(let r of n){let a=se("hp",32,.7,t),o=Math.floor(t*.002),l=Math.floor(t*.04);for(let c=0;c<r.length;c++){let h=a(r[c]);c<o&&(h*=c/o);let u=r.length-1-c;u<l&&(h*=u/l),r[c]=h,Math.abs(h)>i&&(i=Math.abs(h))}}let s=i>0?e/i:0;for(let r of n)for(let a=0;a<r.length;a++)r[a]*=s;return n}function _c(n,t,e){let i=n.sampleRate,s=Math.ceil(t.seconds*i),r=n.createBuffer(2,s,i),a=Math.floor(t.pre*i),o=Math.log(1e3)/t.rt;for(let l=0;l<2;l++){let c=r.getChannelData(l),h=0,u=0,d=0,f=0,g=t.taps.length?.72:1;if(!th(c,s,a,t,i,e,g)){for(let p=a;p<s;p++){let _=(p-a)/i;if(!(p-a&255)){let C=t.dark+(t.bright-t.dark)*Math.exp(-_*3.2/Math.sqrt(t.rt));f=1-Math.exp(-In*C/i)}let M=e.next()*2-1;h+=f*(M-h),u+=f*(h-u),d+=.012*(u-d);let x=(s-p)/s;c[p]=(u-d)*Math.exp(-o*_)*(1-Math.exp(-_/t.build))*Math.min(1,x*6)}let v=0;for(let p=0;p<s;p++)v+=c[p]*c[p];let m=Math.sqrt(g/Math.max(v,1e-12));for(let p=0;p<s;p++)c[p]*=m}if(t.taps.length){let v=t.taps.reduce((m,[,p])=>m+p*p,0);for(let[m,p]of t.taps){let _=Math.floor(m*e.range(.94,1.06)*i),M=Math.floor(i*.0011),x=p*Math.sqrt((1-g)/v)*e.sign(),C=Math.sqrt(M*.375);for(let T=0;T<M&&_+T<s;T++)c[_+T]+=x/C*.5*(1-Math.cos(In*T/M))}}}return r}function Tv(n,t,e){let{ctx:i,engine:s,rnd:r}=n,a=r.pick(_d[t.kind]),o=i.createOscillator();o.setPeriodicWave(t.kind==="dove"?s.waves().coo:s.waves().whistle);let l=i.createGain();l.gain.value=0;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=t.air,c.Q.value=.4;let h=s.pan(t.pan+r.range(-.06,.06)),u=i.createGain();u.gain.value=t.near;let d=i.createGain();d.gain.value=t.far,o.connect(l).connect(c).connect(h),h.connect(u).connect(n.dry),h.connect(d).connect(n.wet);let f=i.createOscillator();f.frequency.value=t.kind==="dove"?r.range(17,24):r.range(26,44);let g=i.createGain();g.gain.value=t.pitch*(t.kind==="dove"?.006:.011),f.connect(g).connect(o.frequency);let v=t.pitch*r.range(.97,1.03),m=r.range(.55,1),p=r.range(.92,1.14),_=e;for(let[M,x,C,T,A,P]of a){let w=T*p*r.range(.93,1.07),y=P*m*r.range(.8,1);o.frequency.setValueAtTime(v*M,_),o.frequency.exponentialRampToValueAtTime(v*x*r.range(.99,1.01),_+w*.42),o.frequency.exponentialRampToValueAtTime(v*C,_+w),l.gain.setValueAtTime(0,_),l.gain.linearRampToValueAtTime(y*.75,_+w*.18),l.gain.linearRampToValueAtTime(y,_+w*.45),l.gain.linearRampToValueAtTime(y*.4,_+w*.8),l.gain.linearRampToValueAtTime(0,_+w),_+=w+A*p+.004}return f.start(e),f.stop(_+.03),s.once(o,[l,c,h,u,d,f,g],e,_+.03),_}function Av(n,t,e,i){let{ctx:s,rnd:r}=n,a=146.83,o=s.createGain();o.gain.value=.054*i;let l=s.createGain();l.gain.value=.55,o.connect(n.input),o.connect(l).connect(e.input);let c=null;for(let[g,v,m,p]of Md)for(let _ of p?[-.5,.5]:[0]){let M=s.createOscillator(),x=s.createGain();M.frequency.value=a*g+_*p;let C=v*(p?_<0?.74:.34:1);x.gain.setValueAtTime(0,t),x.gain.linearRampToValueAtTime(C,t+.006+.01/g),x.gain.setTargetAtTime(C*.62,t+.03,.12),x.gain.setTargetAtTime(0,t+.45,m*.55);let T=t+Math.min(Ke.bell.length,.45+m*4.2);x.gain.setTargetAtTime(0,T-m*.45,m*.07),M.connect(x).connect(o),n.once(M,[x],t,T),(!c||T>c.stop)&&(c={o:M,stop:T})}let h=s.createBufferSource();h.buffer=n.noise("brown"),h.loop=!0;let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=.6;let d=s.createGain();d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(3.2,t+.006),d.gain.setTargetAtTime(0,t+.012,.022),h.connect(u).connect(d).connect(o),n.once(h,[u,d],t,t+.35);let f=c.o.onended;n.live+=2,c.o.onended=()=>{f(),o.disconnect(),l.disconnect(),n.live-=2}}function Ev(n,t,e,i){let{ctx:s,rnd:r}=n,a=293.66,o=s.createGain();o.gain.value=.027*i;let l=s.createGain();l.gain.value=.9,o.connect(n.input),o.connect(l).connect(e.input);let c=t+Ke.light.length,h;[[1,.8,1.9,.24],[1.5,1,2.3,.31],[2,.55,2.8,.43],[3,.24,3.3,0],[4,.1,3.6,0]].forEach(([v,m,p,_])=>{for(let M of _?[-.5,.5]:[0]){let x=s.createOscillator(),C=s.createGain();x.frequency.value=a*v+M*_;let T=m*(_?M<0?.76:.3:1);C.gain.setValueAtTime(0,t),C.gain.setTargetAtTime(T,t+.02,p*.45),C.gain.setTargetAtTime(0,t+p+1.2,1.15),C.gain.setTargetAtTime(0,c-.5,.09),x.connect(C).connect(o),n.once(x,[C],t,c),h=x}});let u=s.createBufferSource();u.buffer=n.noise("pink"),u.loop=!0;let d=s.createBiquadFilter();d.type="bandpass",d.frequency.value=a*2,d.Q.value=5;let f=s.createGain();f.gain.setValueAtTime(0,t),f.gain.setTargetAtTime(1.3,t+.02,1),f.gain.setTargetAtTime(0,t+3,.9),u.connect(d).connect(f).connect(o),n.once(u,[d,f],t,c-1);let g=h.onended;n.live+=2,h.onended=()=>{g(),o.disconnect(),l.disconnect(),n.live-=2}}function Cv(n,t,e,i,s){let{ctx:r}=n,a=s?$e.in:$e.out,o=r.createBufferSource();o.buffer=n.noise("pink"),o.loop=!0;let l=r.createBiquadFilter();l.type="bandpass",l.Q.value=s?1.5:1.1;let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=.5,c.frequency.value=s?1900:1200;let h=r.createGain(),u=r.createGain();u.gain.value=.35,l.frequency.setValueAtTime(s?420:760,t),l.frequency.linearRampToValueAtTime(s?980:300,t+a);let d=new Float32Array(65),f=.24*i;for(let g=0;g<65;g++){let v=g/64;d[g]=f*(s?Math.pow(Math.sin(Math.PI*Math.pow(v,1.25)),1.4):Math.pow(Math.sin(Math.PI*Math.pow(v,.6)),1.5))}d[0]=0,d[64]=0,h.gain.setValueAtTime(0,0),h.gain.setValueCurveAtTime(d,t,a),o.connect(l).connect(c).connect(h),h.connect(n.input),h.connect(u).connect(e.input),n.once(o,[l,c,h,u],t,t+a+.02)}function ac(n,{level:t,slits:e,slow:i=5}){let s=n.noise("pink");e.forEach(([r,a,o,l])=>{let c=n.filter("bp",r,a),h=n.gain(t*o*.08),u=n.pan(l);n.sway(c.detune,420,i*.8),n.sway(h.gain,t*o*1.05,i,"gust"),s.connect(c).connect(h).connect(u),n.send(u,.86,0)})}function oc(n,t,e){let i=n.noise("brown",.93),s=n.filter("lp",e,.5),r=n.gain(t);n.sway(r.gain,t*.25,7),i.connect(s).connect(r),n.send(r,1,0)}function Ea(n,t){for(let{first:e,gap:i,...s}of t)n.every(e,r=>Tv(n,s,r)+n.rnd.range(i[0],i[1]))}function Rv(){let n=null,t=null,e=null,i=0,s={name:null,seconds:4},r=!1,a=!1,o=!1,l=null,c=new Map,h=x=>{try{return x()}catch{return}},u=()=>r||a;function d(){!t||n.state!=="running"||h(()=>t.pump(n.currentTime+1.4,n.currentTime))}function f(x){x&&!i&&(i=setInterval(d,400)),!x&&i&&(clearInterval(i),i=0)}let g=0;function v(x){if(!o)return;clearTimeout(g),Ou(!u());let C=n.currentTime;h(()=>{if(u())e.gain.cancelScheduledValues(C),e.gain.setTargetAtTime(0,C,x/4),g=setTimeout(()=>{u()&&(f(!1),h(()=>n.suspend().catch(()=>{})))},x*1e3+400);else{let T=()=>{let A=n.currentTime;e.gain.cancelScheduledValues(A),e.gain.setTargetAtTime(1,A+.02,x/3);for(let P of t.scenes)P.wake&&!P.out&&P.wake(A);f(!0),d()};n.state==="running"?T():n.resume().then(()=>{u()||T()},()=>{})}})}function m(){let{name:x,seconds:C}=s,T=n.currentTime+.05,A=t.current;if(!(A&&A.name===x)){if(x===null){A&&A.release(T,ur(C,.08,30)),t.music.stop(T,Math.max(.3,C/4));return}t.startScene(x,C,T),d()}}async function p(){return o?(!u()&&n.state!=="running"&&h(()=>n.resume().catch(()=>{})),!0):l||(l=(async()=>{try{let x=window.AudioContext||window.webkitAudioContext;if(!x)return!1;Ou(!0),n??(n=new x({latencyHint:"playback"}));let C=n.resume(),T=n.createBufferSource();if(T.buffer=n.createBuffer(1,1,n.sampleRate),T.connect(n.destination),T.start(0),T.onended=()=>T.disconnect(),await Promise.race([C,new Promise(R=>{setTimeout(R,5e3)})]),n.state!=="running")return!1;await Promise.race([Ka(),new Promise(R=>setTimeout(R,1500))]),t=new Lc(n),e=n.createGain(),e.gain.value=0,t.output.connect(e).connect(n.destination),o=!0,a=document.hidden,document.addEventListener("visibilitychange",()=>{a=document.hidden,v(a?.5:1.6)});let A=()=>{!u()&&n.state!=="running"&&h(()=>n.resume().then(()=>f(!0),()=>{}))};window.addEventListener("pointerdown",A,{passive:!0}),window.addEventListener("keydown",A,{passive:!0}),v(4),s.name&&m();let P=["court","hall","void","open"].map(R=>()=>t.warmUp(R)).concat(["door","step","match","incense","wood","dissolve","water","lamp","paper"].map(R=>()=>{t.objects.get(R)?.length||t.object(R)})).concat(t.music.warm()),w=window.requestIdleCallback?R=>window.requestIdleCallback(R,{timeout:3e3}):R=>setTimeout(R,250),y=()=>{let R=P.shift();R&&(h(R),w(y))};return w(y),!0}catch{return!1}finally{l=null}})(),l)}function _(x,C=4){let T=x==null||x==="none"?null:x;T!==null&&!Ic.includes(T)||(s={name:T,seconds:Number.isFinite(C)?C:4},o&&h(m))}function M(x,C={}){if(!o||u()||n.state!=="running"||!Object.hasOwn(Ke,x))return 0;let T=n.currentTime;return T-(c.get(x)??-1)<.08?0:(c.set(x,T),h(()=>t.playCue(x,T+.02+(C.delay||0),C))??0)}return{unlock:p,setScene:_,cue:M,setMuted(x){let C=!!x;C!==r&&(r=C,v(C?.5:1.2))},get muted(){return r},get ready(){return o},get stats(){return o?{nodes:t.live,scenes:t.scenes.length,spaces:t.spaces.size,state:n.state}:null}}}async function Pv({timeline:n,seconds:t,sampleRate:e=48e3,seed:i=7,wallStart:s=0}){let r=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new r(2,Math.ceil(t*e),e),o=new Lc(a,{seed:i,wallClock:()=>s});o.output.connect(a.destination);for(let l of[...n].sort((c,h)=>c.at-h.at))o.pump(l.at,0),l.scene&&o.startScene(l.scene,l.fade??.5,l.at),l.cue&&o.playCue(l.cue,l.at,l.options);return o.pump(t,0),a.startRendering()}var Ic,Ke,In,zn,ur,$e,Pn,ln,ku,lc,ar,Lc,Bu,_d,Md,Vu,Hu,Gu,Iv=ze(()=>{Ic=["gate","incense","hall","threshold","islands","silence","leave"],Ke={door:{length:5.4,marks:{knock:0,open:1.3,stop:4.05}},step:{length:.5,marks:{}},match:{length:2.4,marks:{strike:0,flame:.24}},incense:{length:2.4,marks:{ash:0,rim:.66}},bell:{length:16,marks:{strike:0}},wood:{length:.6,marks:{}},light:{length:9,marks:{peak:3.2}},dissolve:{length:4.6,marks:{}},water:{length:2.4,marks:{touch:.05}},lamp:{length:3.4,marks:{place:0,flame:.8}},breathIn:{length:4,marks:{}},breathOut:{length:6,marks:{}},paper:{length:1.4,marks:{}}},In=Math.PI*2,zn=n=>Math.pow(10,n/20),ur=(n,t,e)=>Math.min(e,Math.max(t,n)),$e={period:12,in:4,hold:2,out:6},Pn=(n,t)=>(e,i)=>(1-Math.exp(-e/n))*Math.exp(-e/t)*Math.min(1,(1-i)*8),ln=(n,t,e=1)=>Array.from({length:e},()=>new Float32Array(Math.ceil(n*t))),ku={door(n,t,{knock:e=!0}={}){let i=e?0:-1.25,s=ln(n,Ke.door.length+i),r=s[0];if(e)for(let[d,f]of[[.01,1],[.47,.72]])[[92,.085,.6],[167,.06,.5],[251,.04,.3]].forEach(([g,v,m])=>Oe(r,n,d,g,v,m*f)),[[418,.11,.2],[887,.13,.15],[1327,.08,.1],[1961,.06,.06],[2790,.035,.03]].forEach(([g,v,m])=>Oe(r,n,d+.001,g*t.range(.995,1.005),v,m*f)),Ae(r,n,t,d,.06,Pn(.001,.008),[se("lp",1400,.7,n)]);let a=1.3+i,o=3.95+i,l=new Float32Array(r.length),c=a;for(;c<o;){let d=(c-a)/(o-a),f=13+30*Math.sin(Math.PI*Math.pow(d,.8))+6*Math.sin(d*17),g=Math.pow(Math.sin(Math.PI*d),.8)*t.range(.35,1),v=Math.floor(n*t.range(8e-4,.0016)),m=Math.floor(c*n);for(let p=0;p<v&&m+p<l.length;p++)l[m+p]+=g*.5*(1-Math.cos(In*p/v));c+=1/f*t.range(.72,1.3)}let h=[[178,7,1.1],[326,10,1],[548,12,.7],[905,12,.36],[1420,9,.14]].map(([d,f,g])=>[se("bp",d,f,n),g]);for(let d=0;d<r.length;d++){let f=0;for(let[g,v]of h)f+=g(l[d])*v;r[d]+=f*2.4}Ae(r,n,t,a-.1,o-a+.4,(d,f)=>2.6*Math.pow(Math.sin(Math.PI*f),1.4),[se("lp",130,.7,n),se("lp",130,.7,n)]);let u=4.05+i;return[[61,.15,.42],[104,.1,.32],[149,.07,.2],[233,.04,.09]].forEach(([d,f,g])=>Oe(r,n,u,d,f,g,{attack:.004})),mn(s,n,zn(-10))},step(n,t){let e=ln(n,Ke.step.length),i=e[0],s=t.range(.92,1.08);Oe(i,n,.004,88*s,.026,.42,{attack:.003}),Oe(i,n,.004,171*s,.02,.4,{attack:.002}),Oe(i,n,.005,366*s,.012,.3,{attack:.0015}),Ae(i,n,t,.004,.09,(a,o)=>1.6*Pn(.0015,.013)(a,o),[se("lp",950*s,.7,n)]);let r=t.range(.028,.045);return Ae(i,n,t,r,.24,(a,o)=>.6*Pn(.012,.045)(a,o),[se("bp",1700*s,.6,n),se("lp",3800,.7,n)]),Oe(i,n,r+.075,118*s,.02,.24,{attack:.004}),mn(e,n,zn(-15))},match(n,t){let e=ln(n,Ke.match.length),i=e[0],s=1,r=0;Ae(i,n,t,.005,.27,(l,c)=>(--r<0&&(r=Math.floor(n*t.range(.002,.008)),s=t.range(.25,1)),.8*s*Math.sin(Math.PI*Math.pow(c,.7))),[se("hp",1500,.7,n),se("bp",3400,.5,n),se("lp",6500,.7,n)]),Ae(i,n,t,.22,1.1,(l,c)=>1.5*Pn(.05,.2)(l,c),[se("lp",1300,.6,n),se("hp",160,.7,n)]);let a=.5,o=.5;return Ae(i,n,t,.4,1.95,(l,c)=>(t.next()<14/n&&(o=t.range(.25,1)),a+=(o-a)*9e-4,.5*a*Math.min(1,l/.25)*Math.pow(1-c,1.5)),[se("bp",420,.7,n)]),mn(e,n,zn(-17))},incense(n,t){let e=ln(n,Ke.incense.length),i=e[0];for(let s=0;s<46;s++){let r=s/46;Ae(i,n,t,.01+.42*Math.pow(r,.9)+t.range(0,.01),t.range(.006,.018),(a=>(o,l)=>a*Math.sin(Math.PI*l))(t.range(.2,.8)*(1-r*.7)),[se("bp",t.range(800,2400),1.1,n)])}return Oe(i,n,.4,151,.035,.16,{attack:.006}),[[1187,.34,.1],[2263,.2,.05],[3391,.11,.025],[742,.26,.05]].forEach(([s,r,a])=>Oe(i,n,.66,s,r,a,{attack:.002})),Ae(i,n,t,.9,1.4,(s,r)=>.05*Math.sin(Math.PI*r),[se("bp",1500,.6,n)]),mn(e,n,zn(-19))},wood(n,t){let e=ln(n,Ke.wood.length),i=e[0],s=t.range(.84,1.16),r=t.next()<.45;for(let[a,o]of r?[[.004,.55],[t.range(.07,.16),1]]:[[.004,1]])[[146,.05,.55],[331,.055,.7],[774,.032,.4],[1306,.02,.2],[2170,.011,.09]].forEach(([l,c,h])=>Oe(i,n,a,l*s*t.range(.985,1.015),c,h*o)),Ae(i,n,t,a,.03,(l,c)=>.3*o*Pn(8e-4,.004)(l,c),[se("bp",1300*s,.8,n)]);return mn(e,n,zn(-17))},dissolve(n,t){let e=Ke.dissolve.length,i=ln(n,e,2),s=.03;for(;s<e-.4;){let r=s/e,a=t.range(420,1500)*(1+r*1.7),o=t.range(.004,.02)*(1+r),l=Math.pow(t.next(),2.2)*Math.pow(1-r,1.5)*Math.min(1,s/.35)*.6,c=t.range(-1,1)*(.25+.75*r);Oe(i[0],n,s,a,o,l*Math.sqrt((1-c)/2)),Oe(i[1],n,s,a,o,l*Math.sqrt((1+c)/2)),s+=t.range(.3,1.7)/(85*Math.pow(1-r,2.4)+3)}for(let r of i)Ae(r,n,t,0,e,(a,o)=>.13*Math.pow(Math.sin(Math.PI*Math.pow(o,.42)),2),[se("bp",1900,.5,n)]),Ae(r,n,t,0,2.6,(a,o)=>.7*Math.pow(Math.sin(Math.PI*Math.pow(o,.6)),2),[se("lp",260,.7,n)]);return mn(i,n,zn(-17))},water(n,t){let e=ln(n,Ke.water.length),i=e[0],s=t.range(.9,1.12);return Ae(i,n,t,.045,.05,(r,a)=>.2*Pn(.002,.01)(r,a),[se("bp",1900,.8,n)]),[[.055,412,.055,.8,1.5],[.175,655,.032,.36,1.4],[.31,530,.04,.22,1.45],[.56,790,.022,.1,1.35],[.83,610,.03,.06,1.4]].forEach(([r,a,o,l,c])=>Oe(i,n,r*t.range(.94,1.08),a*s,o,l,{attack:.004,bend:c})),Ae(i,n,t,.05,2.2,(r,a)=>.5*(.6+.4*Math.sin(In*1.7*r))*Math.min(1,r/.12)*Math.pow(1-a,2.4),[se("lp",540,.8,n),se("hp",140,.7,n)]),mn(e,n,zn(-16))},lamp(n,t){let e=ln(n,Ke.lamp.length),i=e[0];for(let[a,o]of[[.006,1],[.105,.38],[.165,.16]])[[208,.03,.4],[1136,.05,.34],[2417,.034,.16],[3560,.02,.07]].forEach(([l,c,h])=>Oe(i,n,a,l*t.range(.99,1.01),c,h*o,{attack:.002}));Ae(i,n,t,.78,.8,(a,o)=>1.5*Pn(.045,.13)(a,o),[se("lp",760,.7,n),se("hp",120,.7,n)]);let s=.5,r=.5;return Ae(i,n,t,.9,2.45,(a,o)=>(t.next()<11/n&&(r=t.range(.2,1)),s+=(r-s)*8e-4,.8*s*Math.min(1,a/.3)*Math.pow(1-o,1.3)),[se("bp",360,.8,n)]),mn(e,n,zn(-16))},paper(n,t){let e=ln(n,Ke.paper.length,2),i=[[.02,.46,1],[.56,.36,.7]];return e.forEach((s,r)=>{for(let[a,o,l]of i){let c=Math.floor(o*150);for(let h=0;h<c;h++){let u=t.next(),d=l*Math.pow(t.next(),2.6)*Math.pow(Math.sin(Math.PI*u),1.2)*(r?.8:1);Ae(s,n,t,a+u*o,t.range(.002,.007),(f,g)=>d*Math.sin(Math.PI*g),[se("bp",t.range(1300,4600),1,n)])}Ae(s,n,t,a,o,(h,u)=>.16*l*Math.pow(Math.sin(Math.PI*u),1.5),[se("bp",2500,.5,n),se("lp",5200,.7,n)])}Ae(s,n,t,.99,.2,(a,o)=>.6*Pn(.01,.035)(a,o),[se("lp",420,.7,n)])}),mn(e,n,zn(-17))},ember(n,t){let e=ln(n,.16),i=e[0],s=t.next()<.4?2:1;for(let r=0;r<s;r++){let a=.003+r*t.range(.02,.07),o=t.range(620,2300);Oe(i,n,a,o,t.range(.004,.012),.8/(r+1),{attack:9e-4}),Oe(i,n,a,o*.37,t.range(.008,.018),.5/(r+1),{attack:.0014}),Ae(i,n,t,a,.03,(l,c)=>.5*Pn(9e-4,.005)(l,c),[se("bp",o*1.4,.8,n)])}return mn(e,n,.5)},tile(n,t){let e=ln(n,.3),i=e[0],s=t.range(.85,1.2);for(let[r,a]of t.next()<.5?[[.004,1],[t.range(.05,.12),.45]]:[[.004,1]])[[312,.014,.6],[547,.01,.55],[861,.007,.4],[1390,.004,.25]].forEach(([o,l,c])=>Oe(i,n,r,o*s*t.range(.96,1.04),l,c*a,{attack:.0014})),Ae(i,n,t,r,.12,(o,l)=>1.1*a*Pn(.0015,.018)(o,l),[se("bp",980*s,.5,n)]);return mn(e,n,.5)},creak(n,t){let e=t.range(.7,1.3),i=ln(n,e+.35),s=i[0],r=new Float32Array(s.length),a=t.range(16,26),o=t.range(-6,16),l=.02;for(;l<e;){let u=l/e,d=Math.pow(Math.sin(Math.PI*u),1.1)*t.range(.3,1),f=Math.floor(n*t.range(9e-4,.0018)),g=Math.floor(l*n);for(let v=0;v<f&&g+v<r.length;v++)r[g+v]+=d*.5*(1-Math.cos(In*v/f));l+=t.range(.7,1.35)/(a+o*u)}let c=t.range(.8,1.2),h=[[212,9,1],[407,12,1],[689,14,.55],[1130,12,.22]].map(([u,d,f])=>[se("bp",u*c,d,n),f]);for(let u=0;u<s.length;u++){let d=0;for(let[f,g]of h)d+=f(r[u])*g;s[u]=d}return mn(i,n,.5)}},lc={step:4,wood:3,water:2,ember:8,creak:3,tile:5},ar={open:{seconds:2.6,rt:2,pre:.045,bright:5200,dark:1500,build:.05,taps:[[.061,.5],[.097,.42],[.148,.36],[.211,.25]]},court:{seconds:1.9,rt:1.4,pre:.012,bright:4600,dark:1300,build:.012,taps:[[.019,.6],[.031,.5],[.047,.42],[.073,.3]]},hall:{seconds:6,rt:5.8,pre:.026,bright:3600,dark:620,build:.04,taps:[[.028,.5],[.043,.46],[.067,.36],[.094,.3]]},void:{seconds:5.5,rt:6.2,pre:.05,bright:2600,dark:480,build:.55,taps:[]}},Lc=class Mc{constructor(t,{seed:e,wallClock:i}={}){this.ctx=t,this.rnd=Sv(e??Math.floor(Math.random()*4294967295)),this.wallClock=i||(()=>Date.now()/1e3-t.currentTime),this.spaces=new Map,this.objects=new Map,this.scenes=[],this.live=0,this.input=t.createGain();let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=30,s.Q.value=.6;let r=t.createWaveShaper();r.curve=Mc.ceilingCurve(),this.output=t.createGain(),this.amb=t.createGain(),this.amb.gain.value=1.3;let a=t.createWaveShaper(),o=t.createGain();a.curve=Mc.ceilingCurve(.62,.3),o.gain.value=1.5,this.input.connect(s).connect(r).connect(this.amb).connect(o),o.connect(a).connect(this.output),this.music=new wv(this,o)}static ceilingCurve(t=.34,e=.15){let i=new Float32Array(8193);for(let s=0;s<8193;s++){let r=s/8192*2-1,a=Math.abs(r),o=a<=t?a:t+e*Math.tanh((a-t)/e);i[s]=Math.sign(r)*o}return i}noise(t){if(this.noises??(this.noises={}),this.noises[t])return this.noises[t];let{ctx:e,rnd:i}=this,s=e.sampleRate,r=Math.floor(s*(t==="brown"?8.7:7.1)),a=Math.floor(s*.5),o=e.createBuffer(2,r,s);for(let l=0;l<2;l++){if(eh(o.getChannelData(l),r,a,t==="brown",i))continue;let c=new Float32Array(r+a),h=0;if(t==="brown"){let f=0;for(let g=0;g<c.length;g++)f=f*.9965+(i.next()*2-1)*.09,c[g]=f}else{let f=0,g=0,v=0;for(let m=0;m<c.length;m++){let p=i.next()*2-1;f=.99765*f+p*.099046,g=.963*g+p*.2965164,v=.57*v+p*1.0526913,c[m]=f+g+v+p*.1848}}let u=o.getChannelData(l);for(let f=0;f<r;f++){let g=c[f];if(f<a){let v=f/a*Math.PI*.5;g=g*Math.sin(v)+c[r+f]*Math.cos(v)}u[f]=g,h+=g*g}let d=.2/Math.sqrt(h/r);for(let f=0;f<r;f++)u[f]*=d}return this.noises[t]=o,o}drift(t="even"){if(this.drifts??(this.drifts={}),this.drifts[t])return this.drifts[t];let e=64,i=64,s=Array.from({length:e},(o,l)=>t==="gust"?l%4===1?this.rnd.range(.55,1):Math.pow(this.rnd.next(),2)*.35:this.rnd.range(-1,1)),r=this.ctx.createBuffer(1,e*i,8e3),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let l=Math.floor(o/i),c=.5-.5*Math.cos(o%i/i*Math.PI);a[o]=s[l]*(1-c)+s[(l+1)%e]*c}return this.drifts[t]=r,r}waves(){if(!this.waveCache){let t=e=>{let i=new Float32Array(e.length+1);return e.forEach((s,r)=>{i[r+1]=s}),this.ctx.createPeriodicWave(new Float32Array(i.length),i,{disableNormalization:!0})};this.waveCache={whistle:t([1,.09,.035]),coo:t([1,.22,.06,.02])}}return this.waveCache}object(t,e){let i=e&&e.knock===!1?`${t}:quiet`:t,s=this.objects.get(i)||[];if(this.objects.set(i,s),s.length<(lc[t]||1)){let r=ku[t](this.ctx.sampleRate,this.rnd,e),a=this.ctx.createBuffer(r.length,r[0].length,this.ctx.sampleRate);return r.forEach((o,l)=>a.getChannelData(l).set(o)),s.push(a),a}return this.rnd.pick(s)}space(t,e){var s;let i=this.spaces.get(t);if(!i){this.impulses??(this.impulses={}),(s=this.impulses)[t]??(s[t]=_c(this.ctx,ar[t],this.rnd));let r=this.ctx.createGain(),a=this.ctx.createConvolver();a.normalize=!1,a.buffer=this.impulses[t],r.connect(a).connect(this.input),i={input:r,conv:a,until:0},this.spaces.set(t,i),this.live+=2}return i.until=Math.max(i.until,e),i}warmUp(t){var e;this.impulses??(this.impulses={}),ar[t]&&((e=this.impulses)[t]??(e[t]=_c(this.ctx,ar[t],this.rnd)))}pan(t){if(!this.ctx.createStereoPanner)return this.ctx.createGain();let e=this.ctx.createStereoPanner();return e.pan.value=ur(t,-1,1),e}once(t,e,i,s){this.live+=1+e.length,t.onended=()=>{this.live-=1+e.length;try{t.disconnect()}catch{}for(let r of e)try{r.disconnect()}catch{}},t.start(i),t.stop(s)}startScene(t,e,i){this.music.scene(t,i,ur(e,.08,30));let s=this.scenes[this.scenes.length-1],r=ur(e,.08,30);s&&s.end===1/0&&s.release(i,r);let a=this.scenes.filter(c=>c.out&&i<c.end);a.length>2&&a.slice(0,a.length-2).forEach(c=>c.cut(i));let o=Gu[t];if(!o)return null;let l=new Bu(this,t,i,r);return o(l,this.rnd),this.scenes.push(l),l}get current(){let t=this.scenes[this.scenes.length-1];return t&&t.end===1/0?t:null}pump(t,e=0){this.music.pump(t,e);for(let i of this.scenes)i.pump(t,e);this.scenes=this.scenes.filter(i=>e>i.end+.4?(i.dispose(),!1):!0);for(let[i,s]of this.spaces)!this.scenes.some(r=>r.spaceName===i&&r.end===1/0)&&e>s.until+ar[i].seconds+.5&&(s.input.disconnect(),s.conv.disconnect(),this.spaces.delete(i),this.live-=2)}playCue(t,e,i={}){let s=this.current,r=s?s.spaceName:"open",a=Ke[t];if(!a)return 0;let o=this.space(r,e+a.length+1),{ctx:l,rnd:c}=this,h=(i.gain??1)*(r==="void"?.75:1),u={open:.35,court:.4,hall:.55,void:.6}[r];if(t==="bell"||t==="light")return(t==="bell"?Av:Ev)(this,e,o,h),a.length;if(t==="breathIn"||t==="breathOut")return Cv(this,e,o,h,t==="breathIn"),t==="breathIn"&&this.music.breath(e),t==="breathIn"&&s&&s.syncBreath&&s.syncBreath(e),a.length;let d=l.createBufferSource();d.buffer=this.object(t,i),d.playbackRate.value=lc[t]?c.range(.96,1.04):c.range(.99,1.01);let f=l.createGain();f.gain.value=h;let g=l.createGain();g.gain.value=h*u;let v=this.pan(i.pan??0);return d.connect(v),v.connect(f).connect(this.input),v.connect(g).connect(o.input),this.once(d,[v,f,g],e,e+d.buffer.duration/d.playbackRate.value+.02),a.length}},Bu=class bc{constructor(t,e,i,s){this.engine=t,this.ctx=t.ctx,this.rnd=t.rnd,this.name=e,this.at=i,this.end=1/0,this.out=!1,this.nodes=[],this.sources=[],this.voices=[],this.spaceName=Vu[e];let r=t.space(this.spaceName,i+s),a=c=>{let h=this.gain(Hu[e]),u=this.gain(0),d=this.gain(1),f=this.gain(1);return h.connect(u).connect(d).connect(f).connect(c),u.gain.setValueCurveAtTime(bc.curve(!0),i,s),{input:h,fadeOut:d,cut:f}},o=a(t.input),l=a(r.input);this.buses=[o,l],this.dry=o.input,this.wet=l.input}static curve(t){let e=new Float32Array(65);for(let i=0;i<65;i++){let s=i/64*Math.PI*.5;e[i]=t?Math.sin(s):Math.cos(s)}return t||(e[64]=0),e}release(t,e){this.out=!0,this.end=t+e;for(let i of this.buses)i.fadeOut.gain.setValueCurveAtTime(bc.curve(!1),t,e);for(let i of this.sources)try{i.stop(this.end+.05)}catch{}this.engine.space(this.spaceName,this.end)}cut(t){if(!this.wasCut){this.wasCut=!0;for(let e of this.buses)e.cut.gain.setValueAtTime(1,t),e.cut.gain.linearRampToValueAtTime(0,t+.25);this.end=Math.min(this.end,t+.25);for(let e of this.sources)try{e.stop(t+.3)}catch{}}}dispose(){for(let t of this.nodes)try{t.disconnect()}catch{}this.engine.live-=this.nodes.length,this.nodes=[],this.sources=[],this.voices=[]}keep(t){return this.nodes.push(t),this.engine.live+=1,t}gain(t){let e=this.keep(this.ctx.createGain());return e.gain.value=t,e}pan(t){return this.keep(this.engine.pan(t))}filter(t,e,i){let s=this.keep(this.ctx.createBiquadFilter());return s.type={lp:"lowpass",hp:"highpass",bp:"bandpass"}[t],s.frequency.value=e,s.Q.value=i,s}noise(t,e=1){let i=this.keep(this.ctx.createBufferSource());return i.buffer=this.engine.noise(t),i.loop=!0,i.playbackRate.value=e,i.start(this.at,this.rnd.range(0,i.buffer.duration)),this.sources.push(i),i}tone(t,{wave:e}={}){let i=this.keep(this.ctx.createOscillator());return e&&i.setPeriodicWave(e),i.frequency.value=t,i.start(this.at),this.sources.push(i),i}sway(t,e,i,s){let r=this.keep(this.ctx.createBufferSource());r.buffer=this.engine.drift(s),r.loop=!0,r.playbackRate.value=r.buffer.duration/(64*i);let a=this.gain(e);if(r.connect(a).connect(t),r.start(this.at,this.rnd.range(0,r.buffer.duration)),this.sources.push(r),e>100)try{t.automationRate="k-rate"}catch{}}send(t,e,i){return e>0&&t.connect(this.gain(e)).connect(this.dry),i>0&&t.connect(this.gain(i)).connect(this.wet),t}every(t,e){this.voices.push({next:this.at+t,fire:e})}pump(t,e){for(let i of this.voices)for(i.next<e&&(i.next=i.realign?i.realign(e):e+.05);i.next<t&&i.next<this.end;)i.next=Math.max(i.next+.05,i.fire(i.next))}object(t,e,{gain:i,rate:s=1,pan:r=0,dry:a=.3,wet:o=.8,soften:l=0}){let{ctx:c,engine:h}=this,u=c.createBufferSource();u.buffer=h.object(t),u.playbackRate.value=s;let d=h.pan(r),f=c.createGain(),g=c.createGain();f.gain.value=i*a,g.gain.value=i*o;let v=[d,f,g];if(l){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=l,m.Q.value=.5,u.connect(m).connect(d),v.push(m)}else u.connect(d);d.connect(f).connect(this.dry),d.connect(g).connect(this.wet),h.once(u,v,e,e+u.buffer.duration/s+.02)}},_d={bulbul:[[[.86,1,.92,.11,.06,.7],[1.1,1.22,1.04,.13,.05,1],[.94,.9,.78,.2,0,.8]],[[1,1.16,1.08,.09,.07,.6],[.88,.84,.86,.1,.05,.8],[1.12,1.24,1,.17,.06,1],[.86,.82,.76,.12,0,.5]],[[1.05,1.18,.96,.18,.1,.9],[.98,1.04,.84,.2,0,.7]],[[.9,.94,.88,.08,.05,.5],[.9,.95,.88,.08,.06,.6],[1.14,1.26,.92,.24,0,1]]],dove:[[[.97,1,.98,.2,.12,.6],[.98,1.03,.99,.24,.2,.75],[1,1.05,.96,.46,0,1]],[[.98,1.02,.99,.22,.14,.7],[1,1.05,.97,.44,.24,1],[.97,.99,.95,.2,0,.5]]],whiteEye:[[[1,1.06,.88,.09,.09,.8],[.98,1.02,.86,.08,0,.6]],[[1.04,1.08,.9,.08,.07,.7],[1,1.05,.87,.08,.1,.9],[.96,.99,.84,.1,0,.5]]]},Md=[[1,1,11,.42],[2,.8,8.6,.55],[3,.62,7,.7],[4,.3,5,0],[5,.2,3.6,.9],[6,.13,2.4,0],[8,.07,1.4,0]],Vu={gate:"open",incense:"court",hall:"hall",threshold:"void",islands:"void",silence:"open",leave:"open"},Hu={gate:1.3,incense:1.55,hall:1.75,threshold:.95,islands:2.5,silence:.9,leave:1.45},Gu={gate(n){oc(n,.11,420),ac(n,{level:.95,slits:[[360,3.4,1,-.45],[610,5.5,.75,.4],[1180,9,.22,.1]],slow:2.6}),Ea(n,[{kind:"bulbul",pitch:2350,pan:-.55,near:.019,far:.1,air:3600,first:3.2,gap:[6,12]},{kind:"dove",pitch:505,pan:.6,near:.014,far:.075,air:1500,first:8.5,gap:[11,19]},{kind:"bulbul",pitch:2620,pan:.3,near:.008,far:.062,air:3e3,first:12.5,gap:[13,24]}])},incense(n,t){let e=n.noise("brown");[[64,14,.52],[97,16,.44],[181,18,.54],[263,20,.38]].forEach(([c,h,u])=>{let d=n.filter("bp",c,h),f=n.gain(u);n.sway(f.gain,u*.35,5.5),e.connect(d).connect(f),n.send(f,.69,0)}),oc(n,.045,500);let i=n.noise("pink",.8),s=n.filter("bp",260,.7),r=n.gain(.3),a=n.gain(.75);n.sway(r.gain,.2,.085),n.sway(a.gain,.25,3.1),i.connect(s).connect(r).connect(a),n.send(a,.84,0);let o=n.filter("bp",900,.8),l=n.gain(.04);n.sway(l.gain,.035,.13),i.connect(o).connect(l),n.send(l,.85,0),n.every(.8,c=>{let h=Math.pow(t.next(),2.4);return n.object("ember",c,{gain:.04+.3*h,rate:t.range(.7,1.25),pan:t.range(-.3,.3),dry:.7,wet:.35,soften:4200}),c+(t.next()<.35?t.range(.05,.3):t.range(.7,3.4))}),Ea(n,[{kind:"dove",pitch:488,pan:-.7,near:.003,far:.028,air:1100,first:14,gap:[18,30]}])},hall(n,t){let e=n.noise("brown",.8),i=n.filter("lp",210,.6),s=n.gain(.13);n.sway(s.gain,.03,8),e.connect(i).connect(s),n.send(s,1,0),[[104,12,.34],[156,15,.32],[233,17,.26]].forEach(([r,a,o])=>{let l=n.filter("bp",r,a),c=n.gain(o);n.sway(c.gain,o*.4,7),e.connect(l).connect(c),n.send(c,.61,0)}),ac(n,{level:.37,slits:[[290,3,1,-.2],[470,5,.6,.25]],slow:3.6}),n.every(4.2,r=>{let a=t.next()<.38;return n.object(a?"creak":"wood",r,{gain:a?t.range(.06,.12):t.range(.2,.5),rate:t.range(.72,1.02),pan:t.range(-.7,.7),dry:.3,wet:.85,soften:2400}),r+t.range(5,13)})},threshold(n,t){let e=n.noise("brown",.7),i=n.filter("lp",240,.5),s=n.gain(.12);s.gain.setValueAtTime(.12,n.at),s.gain.linearRampToValueAtTime(.03,n.at+24),e.connect(i).connect(s),n.send(s,1,0);let r=146.83;[[1,1,.62,0],[2,1.5,.62,-.35],[3,2,.5,.45],[4,3,.28,-.7],[5,4,.2,.8],[6,5,.14,-.95],[8,6,.09,1]].forEach(([a,o,l,c],h)=>{let u=n.tone(r*a),d=n.gain(l*.024),f=n.pan(0);u.frequency.setValueAtTime(r*a,n.at),u.frequency.exponentialRampToValueAtTime(r*o*t.range(.997,1.003),n.at+20+h),f.pan&&(f.pan.setValueAtTime(0,n.at),f.pan.linearRampToValueAtTime(c,n.at+22)),n.sway(d.gain,l*.015,2.4+h*.45),u.connect(d).connect(f),n.send(f,.42,.8)}),n.every(2.5,a=>(n.object("tile",a,{gain:t.range(.05,.13),rate:t.range(.8,1.25),pan:t.range(-.9,.9),dry:.2,wet:.9,soften:2200}),a+t.range(2.2,6)))},islands(n,t){let e=n.gain(.03),i=n.gain(0);[[146.8,.72,e],[146.9,.12,e],[220.1,.5,e],[293.8,.18,i],[440.1,.07,i]].forEach(([f,g,v])=>{let m=n.tone(f),p=n.gain(g*.0085);m.connect(p).connect(v)}),n.send(e,.9,0),n.send(i,.94,0);let s=n.noise("pink",.6),r=n.filter("bp",340,.8),a=n.gain(0);s.connect(r).connect(a),n.send(a,.7,0);let o=f=>{for(let[g,v,m,p]of[[e.gain,1,1.35,1.75],[i.gain,1,1.9,1.2],[a.gain,.016,1.6,1.3]])g.setTargetAtTime(v,f,m),g.setTargetAtTime(g===e.gain?.02:0,f+$e.in+$e.hold,p)},l=f=>n.engine.wallClock()+f,c=f=>{let g=l(f)%$e.period;return f+(g<.05?0:$e.period-g)},h={next:c(n.at),fire:f=>(o(f),c(f+1)),realign:c};n.voices.push(h);let u=l(n.at)%$e.period;u<$e.in+$e.hold-.5&&(e.gain.setTargetAtTime(1,n.at,1.35),e.gain.setTargetAtTime(.02,n.at+$e.in+$e.hold-u,1.75));let d=f=>{for(let g of[e.gain,i.gain,a.gain])g.cancelScheduledValues(f)};n.wake=f=>{d(f),e.gain.setTargetAtTime(.02,f,1),h.next=c(f+.1)},n.syncBreath=f=>{d(f),o(f),h.next=c(f+$e.period-.6),h.next<f+$e.period-.5&&(h.next+=$e.period)},n.every(17,f=>(n.object("water",f,{gain:t.range(.05,.1),rate:t.range(1.1,1.5),pan:t.range(-.7,.7),dry:.05,wet:.9,soften:1800}),f+t.range(24,46)))},silence(n){let t=(l,c,h,u)=>{l.setValueAtTime(0,n.at),l.setValueAtTime(0,n.at+h),l.linearRampToValueAtTime(c,n.at+u)},e=n.noise("brown",.93),i=n.filter("lp",420,.5),s=n.gain(0);t(s.gain,.05,12,27),e.connect(i).connect(s),n.send(s,1,0);let r=n.noise("pink"),a=n.filter("bp",380,3),o=n.gain(0);t(o.gain,.1,15,30),n.sway(a.detune,380,5),r.connect(a).connect(o),n.send(o,.78,0),Ea(n,[{kind:"dove",pitch:500,pan:.5,near:.004,far:.036,air:1200,first:21,gap:[14,22]}])},leave(n){oc(n,.085,700),ac(n,{level:.6,slits:[[420,3,1,-.35],[760,4.6,.7,.4]],slow:3});let t=n.noise("pink",1.12),e=n.filter("hp",1700,.6),i=n.filter("lp",6200,.5),s=n.gain(.03),r=n.pan(.25);n.sway(s.gain,.17,1.8,"gust"),n.sway(r.pan,.35,6),t.connect(e).connect(i).connect(s).connect(r),n.send(r,.85,0),Ea(n,[{kind:"bulbul",pitch:2420,pan:-.4,near:.04,far:.085,air:5600,first:2.2,gap:[4,8.5]},{kind:"bulbul",pitch:2700,pan:.5,near:.02,far:.07,air:4800,first:5.1,gap:[6,12]},{kind:"whiteEye",pitch:4300,pan:.15,near:.012,far:.03,air:6500,first:8.3,gap:[7,14]},{kind:"dove",pitch:512,pan:.7,near:.014,far:.06,air:1700,first:11.5,gap:[13,22]}])}}});var or,Wu,Xu,qu,bd,Lv,Dv,wd=ze(()=>{Ji(),Mn(),or=[72e3,22e3,9e3],Wu={stream:[0,0,0,0],spread:0,center:[0,0,0],scale:[1,1,1],amp:.12,size:1,k:1,focus:12,blur:1,moon:0,occ:0,ring:[0,0,0,0],ringK:0,streamK:1,lead:.1,tick:null},Xu=`
attribute vec4 aA, aB, aR;
uniform float uT, uE, uByY, uArc, uAmpA, uAmpB, uSpA, uSpB, uSkA, uSkB, uLdA, uLdB, uSize, uPx, uFocus, uBlur, uK, uBreath, uPush, uStill, uRingK;
uniform vec2 uYr, uText; uniform vec3 uCA, uCB, uGA, uGB, uRay; uniform vec4 uSA, uSB, uRing, uWater;
varying float vA, vSoft, vHue, vTone;
vec3 abc(vec3 p){ return vec3(sin(p.z) + cos(p.y), sin(p.x) + cos(p.z), sin(p.y) + cos(p.x)); }
// 無散度的緩慢流場：兩層 ABC 流，互相彎折
vec3 curl(vec3 p){ vec3 q = p + 0.7 * abc(p * 0.53 + uT * 0.045); return abc(q + uT * 0.07) * 0.6 + abc(q * 2.17 - uT * 0.05) * 0.28; }
vec3 place(vec4 q, vec4 s, float sp, vec3 c, vec3 g, float amp, float sk, float ld, out float a){
  vec3 p = c + (q.xyz - c) * (q.w < 0.0 || g.z > 0.0 ? g : vec3(1.0)); a = q.w; // 縮放的 z 是 0：只縮放流動的那些
  if (q.w < 0.0) {
    float l = fract(aR.x * 7.13 + aR.y + uT * s.w * (0.7 + 0.6 * aR.z));
    p += s.xyz * l + (aR.wxy - 0.5) * 2.0 * sp * pow(l, 1.7); amp *= 0.10 + 1.3 * l;
    a = -q.w * sk * smoothstep(ld * 0.3, ld, l) * smoothstep(1.0, 0.55, l);
  }
  return p + curl(p * 0.42 + aR.xyz * 0.6) * amp;
}
void main(){
  float d = mix(aR.w, clamp((uYr.x - aB.y) / (uYr.x - uYr.y), 0.0, 1.0) * 0.86 + 0.14 * aR.w, uByY);
  float t = clamp(uE * 1.9 - d * 0.9, 0.0, 1.0), e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float a0, a1; vec3 pa = place(aA, uSA, uSpA, uCA, uGA, uAmpA, uSkA, uLdA, a0), pb = place(aB, uSB, uSpB, uCB, uGB, uAmpB, uSkB, uLdB, a1);
  float w = 4.0 * e * (1.0 - e); if (uStill > 0.5) w = 0.0;
  vec3 p = mix(pa, pb, e); p += w * uArc * (curl(p * 0.16 + aR.yzx * 1.7) * 0.9 + vec3(0.0, 0.35 + 0.5 * aR.z, 0.0));
  float a = mix(a0, a1, e);
  // 鐘聲、呼吸的環
  float rr = length(p.xz - uRing.xz), wave = exp(-pow((rr - uRing.w) / 0.42, 2.0)) * uRingK; p.y += wave * 0.16; a *= 1.0 + wave * 1.6;
  // 手指經過，輕輕讓開
  vec3 v = p - cameraPosition; float s = max(dot(v, uRay), 0.01); vec3 o = v - uRay * s; float od = length(o) / s; p += normalize(o + 1e-5) * exp(-od * od * 130.0) * uPush * s * 0.055;
  #ifdef WATER
  // 水面這一份：水上的畫倒影，水下的隔著水看
  float up = p.y - uWater.y; if (up > 0.0) { p.y = uWater.y - up; a *= 0.42 * exp(-up * 0.35); } else a *= exp(up * 0.75);
  p.x += 0.025 * sin(p.z * 9.0 + uT * 1.2); vec3 dv = p - cameraPosition; float q = (uWater.y - cameraPosition.y) / min(dv.y, -1e-3); vec2 h = cameraPosition.xz + dv.xz * q - uWater.xz; a *= smoothstep(uWater.w, uWater.w * 0.93, length(h));
  #endif
  vec4 m = viewMatrix * vec4(p, 1.0); float z = max(-m.z, 0.02); gl_Position = projectionMatrix * m;
  float big = pow(aR.z, 9.0), px = uPx * uSize * (15.0 + 13.0 * aR.y + 52.0 * big) / z, coc = uPx * uBlur * 46.0 * abs(1.0 / z - 1.0 / uFocus) * (0.5 + big);
  float full = sqrt(px * px + coc * coc), cap = 34.0 * uPx; vSoft = clamp(coc / max(full, 1e-3), 0.0, 1.0); full = min(full, cap);
  a *= pow(min(1.0, px / full), 1.25) * min(1.0, full / (1.15 * uPx)); gl_PointSize = max(full, 1.15 * uPx);
  a *= (0.42 + 0.58 * aR.x) * (0.86 + 0.14 * sin(uT * (0.35 + aR.y) + aR.w * 40.0)) * (0.90 + 0.10 * uBreath) * (1.0 + big);
  a *= smoothstep(0.22, 1.3, z) * exp(-z * 0.014); vec2 n = gl_Position.xy / gl_Position.w; // 字的位置讓暗
  a *= 1.0 - 0.80 * uText.x * smoothstep(-0.12, -0.42, n.y) * smoothstep(1.0, 0.62, abs(n.x)) - 0.72 * uText.y * smoothstep(0.46, 0.62, n.y);
  vA = a * uK; vHue = aR.y; vTone = aR.w; if (vA < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,qu=`
precision highp float; varying float vA, vSoft, vHue, vTone; uniform float uMoon, uOcc;
void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float core = exp(-d * d * 4.2) - 0.015, disc = smoothstep(1.0, 0.70, d) * (0.55 + 0.45 * d * d);
  float a = clamp(mix(core, disc * 0.55, smoothstep(0.55, 0.98, vSoft)) * vA, 0.0, 1.0);
  vec3 warm = mix(vec3(1.0, 0.925, 0.80), vec3(0.90, 0.68, 0.38), smoothstep(0.45, 0.95, vHue)), moon = mix(vec3(0.74, 0.82, 1.0), vec3(1.0, 0.94, 0.84), smoothstep(0.62, 0.9, vTone));
  gl_FragColor = vec4(mix(warm, moon, uMoon) * a, a * uOcc); }`,bd=class{constructor(n){this.tier=n,this.max=or[n],this.scene=new Ei,this.forms={},this.time=0,this.E=1,this.fade=1,this.pending=null,this.queue=null,this.calm=0,this._calm=0,this.k=1,this.text=[0,0],this._text=[0,0],this.mouse=[0,0],this._mouse=[0,0],this.stir=0,this.push=0,this.idle=9,this.still=!1,this.water=null;let t=this.max,e=Vn(20261225),i=new Uint16Array(t*4);for(let o=0;o<t*4;o++)i[o]=e()*65535;let s=(...o)=>({value:o.length>1?new ev[`Vector${o.length}`](...o):o[0]});this.U={uT:s(0),uE:s(1),uByY:s(0),uArc:s(1),uAmpA:s(.1),uAmpB:s(.1),uSpA:s(0),uSpB:s(0),uSkA:s(1),uSkB:s(1),uLdA:s(.1),uLdB:s(.1),uSize:s(1),uPx:s(1),uFocus:s(12),uBlur:s(1),uK:s(1),uBreath:s(0),uPush:s(0),uStill:s(0),uRingK:s(0),uMoon:s(0),uOcc:s(0),uYr:s(10,0),uText:s(0,0),uCA:s(0,0,0),uCB:s(0,0,0),uGA:s(1,1,1),uGB:s(1,1,1),uRay:s(0,0,-1),uSA:s(0,0,0,0),uSB:s(0,0,0,0),uRing:s(0,0,0,0),uWater:s(0,0,0,1)};let r=this.geo=new Re;r.setAttribute("aR",new pe(i,4,!0)),r.setDrawRange(0,t);let a=(o,l)=>{let c=new tr(r,new Ze({uniforms:this.U,vertexShader:Xu,fragmentShader:qu,defines:o,transparent:!0,depthWrite:!1,depthTest:l,blending:Xl,blendSrc:ql,blendDst:$s,blendEquation:Jn,toneMapped:!1}));return c.frustumCulled=!1,this.scene.add(c),c};this.main=a({},!0),this.refl=a({WATER:1},!1),this.refl.visible=!1,this.geo_={},this.add("none"),this.set("none")}get count(){return this.geo.drawRange.count}add(n,t={},e){let i=null,s=()=>new pe(Qc(n,this.max,this.geo_,e)||new Float32Array(this.max*4),4),r=this.forms[n],a=this.forms[n]={...Wu,...t,name:n,get attr(){return i??(i=s())}};return r&&(this.A===r&&(this.A=a,this.geo.setAttribute("aA",a.attr)),this.B===r&&(this.B=a,this.geo.setAttribute("aB",a.attr))),a}has(n){return!!this.forms[n]}set(n){let t=this.forms[n];t&&(this.A=this.B=t,this.E=1,this.run=null,this.pending=null,this.geo.setAttribute("aA",t.attr),this.geo.setAttribute("aB",t.attr))}to(n,t=6,{byY:e=null,arc:i=1}={}){let s=this.forms[n];if(!(!s||this.B===s&&!this.pending)){if(this.still||this.E<.97){this.pending=s;return}this.A=this.B,this.B=s,this.geo.setAttribute("aA",this.A.attr),this.geo.setAttribute("aB",s.attr),this.E=0,this.run={dur:t},this.pending=null,this.U.uArc.value=i,this.U.uByY.value=e?1:0,e&&this.U.uYr.value.set(...e)}}lower(){return this.tier>=2||this.count<=or[2]?!1:(this.tier++,this.geo.setDrawRange(0,Math.min(this.max,or[this.tier])),!0)}point(n,t){this.mouse=[n,t],this.stir=1,this.idle=0}settle(n){this.time=n,this._text=[...this.text],this._calm=this.calm,this.fade=this.pending?0:1}update(n,t){let e=this.U,i=u=>1-Math.exp(-n*u);this._calm+=(this.calm-this._calm)*i(1.2);let s=1-.58*this._calm;if(this.still||(this.time+=n*s),this.run&&this.E<1&&(this.E=Math.min(1,this.E+n/this.run.dur*(1-.3*this._calm))),this.pending){if(this.fade=Math.max(0,this.fade-n*1.8),this.fade<=0){let u=this.pending;this.set(u.name)}}else this.fade=Math.min(1,this.fade+n*.7);for(let u=0;u<2;u++)this._text[u]+=(this.text[u]-this._text[u])*i(1.6),this._mouse[u]+=(this.mouse[u]-this._mouse[u])*i(5);this.idle+=n,this.idle>.35&&(this.stir=0),this.push+=(this.stir-this.push)*i(this.stir?3:.8);let r=this.A,a=this.B,o=this.E;for(let u of r===a?[a]:[r,a])u.tick&&u.tick(u,this.time,t);let l=u=>st(r[u],a[u],o);e.uT.value=this.time,e.uE.value=o,e.uAmpA.value=r.amp,e.uAmpB.value=a.amp,e.uSpA.value=r.spread,e.uSpB.value=a.spread,e.uSkA.value=r.streamK,e.uSkB.value=a.streamK,e.uLdA.value=r.lead,e.uLdB.value=a.lead,e.uSA.value.set(...r.stream),e.uSB.value.set(...a.stream),e.uCA.value.set(...r.center),e.uCB.value.set(...a.center),e.uGA.value.set(...r.scale),e.uGB.value.set(...a.scale),e.uSize.value=l("size"),e.uFocus.value=l("focus"),e.uBlur.value=l("blur"),e.uMoon.value=l("moon"),e.uOcc.value=l("occ");let c=a.ringK?a:r;e.uRing.value.set(...c.ring),e.uRingK.value=l("ringK"),e.uK.value=l("k")*this.k*this.fade*(1-.5*this._calm)*Math.pow(or[0]/this.count,.22),e.uPx.value=t.r.getPixelRatio()*Te(t.h/760,.85,1.5),e.uText.value.set(...this._text),e.uStill.value=this.still?1:0;let h=t.time%12/12;e.uBreath.value=this.still?0:(.5-.5*Math.cos(h*6.2832))*Math.min(1,this.idle/4),e.uPush.value=this.still?0:this.push*(1-.6*this._calm),this.push>.01&&e.uRay.value.set(this._mouse[0],this._mouse[1],.5).unproject(t.cam).sub(t.cam.position).normalize(),this.refl.visible=!!this.water,this.water&&e.uWater.value.set(...this.water),this.main.visible=e.uK.value>.003}render(n,t){if(!this.main.visible)return;let e=n.autoClear;n.autoClear=!1,n.render(this.scene,t),n.autoClear=e}},Lv=[.42,.78,.46],Dv=n=>Math.sqrt(-2*Math.log(1-n()*.9999))*Math.cos(6.28319*n())}),Sd={};yr(Sd,{Stage:()=>Td,ease:()=>Is});var Is,Yu,Zu,Td,Uv=ze(()=>{Ji(),Mn(),_r(),wd(),Is={io:n=>n*n*(3-2*n),io2:n=>n*n*n*(n*(n*6-15)+10),out:n=>1-Math.pow(1-n,3),in:n=>n*n,lin:n=>n},Yu=(n,t)=>{let e=n.land||n,i=n.port||e;return{p:e.p.map((s,r)=>st(i.p[r],s,t)),t:e.t.map((s,r)=>st(i.t[r],s,t)),fov:st(i.fov,e.fov,t)}},Zu=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s),Td=class{constructor(n,{reduced:t=!1,coarse:e=!1,onLost:i}={}){this.canvas=n,this.reduced=t,this.coarse=e,this.r=new ma({canvas:n,antialias:!0,powerPreference:"default",alpha:!1}),this.r.debug.checkShaderErrors=!1,this.r.toneMapping=Yl,this.r.toneMappingExposure=.84,this.r.setClearColor(657936,1),this.r.info.autoReset=!1,this.maxDpr=e?1.5:2,this.quality=1,this.cam=new qe(40,1,.08,260),this.time=0,this.speed=1,this.frozen=!1,this.noRender=!1,this.tweens=new Set,this.look={yaw:0,pitch:0,ty:0,tp:0},this.walkState=null,this.keys=null,this.s=0,this.bob=0,this.sway=1,this.held=!1,this.world=null,this.slow=0,this.count=0;let s=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||8;this.motes=new bd(e?s<=4&&r<=3?2:1:s<=2&&r<=4?1:0),this.motes.still=t,this.orbit=null,this._loop=this._loop.bind(this),addEventListener("resize",()=>this.resize()),n.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,i&&i()}),n.addEventListener("webglcontextrestored",()=>{this.lost=!1}),document.addEventListener("visibilitychange",()=>{this.last=0,this._kick()}),this.resize(),this._kick()}get aspect(){return this.w/this.h}get wide(){return Te((this.aspect-.5)/1.1,0,1)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.maxDpr)*this.quality),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.world&&this.world.layout&&this.world.layout(this),this.frozen&&this.render()}_kick(){!this.raf&&!this.frozen&&document.visibilityState!=="hidden"&&(this.raf=requestAnimationFrame(this._loop))}_loop(n){if(this.raf=0,document.visibilityState==="hidden"||this.frozen)return;let t=this.last?(n-this.last)/1e3:.016;this.last=n,this.step(Math.min(t,.1)*this.speed),!this.lost&&!this.noRender&&(this.render(),this._adapt(t)),this._kick()}_adapt(n){if(!(this.speed!==1||++this.count<40)&&(this.slow=this.slow*.94+n*.06,this.slow>.042&&this.quality>.5)){if(this.motes.lower()){this.slow=.03,this.count=0;return}this.quality=Math.max(.5,this.quality*.82),this.slow=.03,this.count=0,this.resize()}}step(n){this.time+=n;for(let t of[...this.tweens]){t.t+=n;let e=Te(t.t/t.d,0,1);t.fn(t.e(e),e),e>=1&&(this.tweens.delete(t),t.ok())}this._walk(n),this._camera(n),this.world&&this.world.update(n,this.time,this),this.motes.update(n,this)}render(){this.world&&(this.r.info.reset(),this.r.render(this.world.scene,this.cam),this.motes.render(this.r,this.cam))}tween(n,t,e=Is.io){return new Promise(i=>{this.tweens.add({t:0,d:Math.max(.001,n),fn:t,e,ok:i})})}wait(n){return this.tween(n,()=>{},Is.lin)}finishTweens(){for(let n of[...this.tweens])this.tweens.delete(n),n.fn(1,1),n.ok()}setWorld(n){if(this.world&&this.world!==n){let t=this.world;this.world=null,t.dispose?t.dispose():gr(t.scene)}this.world=n,n&&n.layout&&n.layout(this)}place(n){this.keys=[n,n],this.s=0,this.walkState=null,this._camera(0)}walk(n,t,{bob:e=1,onStep:i}={}){if(this.walkState){let r=this.walkState;this.walkState=null,r.ok()}let s=this.keys?this.keys[this.keys.length-1]:n[0];return this.reduced?this.cut(()=>this.place(n[n.length-1])):(this.keys=[s,...n],this.s=0,this.look.ty*=.2,this.look.tp*=.2,new Promise(r=>{this.walkState={dur:t,auto:!0,v:0,ok:r,bob:e,onStep:i,d:0}}))}hold(n){let t=this.walkState;this.held=n,t&&(t.auto=n?!1:t.auto)}resume(){this.walkState&&(this.walkState.auto=!0)}get walking(){return!!this.walkState}async cut(n){let t=this.canvas;t.classList.add("cut"),await this.wait(.7),n(),this.world&&this.world.update(0,this.time,this),t.classList.remove("cut"),await this.wait(.7)}_walk(n){let t=this.walkState;if(!t)return;let e=t.auto||this.held?1:0;t.v+=(e-t.v)*Math.min(1,n*2.2),this.s=Math.min(1,this.s+n/t.dur*t.v);let i=Is.io(this.s),s=Math.min(1,6*this.s*(1-this.s)*1.2)*t.v;t.d+=n*s,this.bob=this.reduced?0:t.bob*s,this.phase=t.d*Math.PI*2*.92;let r=Math.floor(t.d*1.84);r!==t.n&&t.d>.2&&(t.n=r,t.onStep&&t.onStep(r)),this.e=i,this.s>=1&&(this.walkState=null,this.bob=0,this.keys=[this.keys[this.keys.length-1],this.keys[this.keys.length-1]],this.s=0,t.ok())}pose(){let n=this.keys.map(h=>Yu(h,this.wide)),t=n.length-1,e=Is.io(this.s)*t,i=Math.min(t-1,Math.floor(e)),s=e-i,r=n[Math.max(0,i-1)],a=n[i],o=n[i+1],l=n[Math.min(t,i+2)],c=h=>[0,1,2].map(u=>Zu(h(r)[u],h(a)[u],h(o)[u],h(l)[u],s));return{p:t>1?c(h=>h.p):a.p.map((h,u)=>st(h,o.p[u],s)),t:t>1?c(h=>h.t):a.t.map((h,u)=>st(h,o.t[u],s)),fov:st(a.fov,o.fov,s)}}circle(n){this.orbit=n?{c:n,y:0,p:0,ty:0,tp:0,t:0}:null,this.look.ty=this.look.tp=0}uncircle(n=4){let t=this.orbit;if(!t)return Promise.resolve();let e=t.y,i=t.p;return t.end=!0,this.tween(this.reduced?.01:n,s=>{t.y=e*(1-s),t.p=i*(1-s)}).then(()=>{this.orbit===t&&(this.orbit=null)})}turn(n,t){let e=this.orbit;if(e&&!e.end){e.ty=Te(e.ty-n*1.5,-1.45,1.45),e.tp=Te(e.tp-t*.8,-.03,.55),e.t=0;return}let i=this.world&&this.world.lookLimit||[.61,.26];this.look.ty=Te(this.look.ty+n,-i[0],i[0]),this.look.tp=Te(this.look.tp+t,-i[1],i[1])}_camera(n){if(!this.keys)return;let t=this.pose(),e=this.look,i=this.orbit;i&&this._orbit(t,i,n);let s=this.cam,r=Math.min(1,n*5);this.walkState&&(e.ty*=1-Math.min(1,n*.5),e.tp*=1-Math.min(1,n*.5)),e.yaw+=(e.ty-e.yaw)*(n?r:1),e.pitch+=(e.tp-e.pitch)*(n?r:1);let a=this.time,o=this.reduced?0:this.sway,l=Math.sin(a*.31)*.012*o,c=Math.sin(a*.52)*.01*o,h=this.bob||0;s.position.set(t.p[0]+l+Math.sin((this.phase||0)*.5)*.018*h,t.p[1]+c+(Math.abs(Math.sin((this.phase||0)*.5))-.5)*.045*h+(this.lift||0),t.p[2]);let u=t.t[0]-t.p[0],d=t.t[1]-t.p[1],f=t.t[2]-t.p[2],g=Math.atan2(u,-f)+e.yaw+Math.sin(a*.17)*.0025*o,v=Math.atan2(d,Math.hypot(u,f))+e.pitch,m=Math.cos(v);s.lookAt(s.position.x+Math.sin(g)*m,s.position.y+Math.sin(v),s.position.z-Math.cos(g)*m),Math.abs(s.fov-t.fov)>.001&&(s.fov=t.fov,s.updateProjectionMatrix()),s.updateMatrixWorld()}_orbit(n,t,e){if(!t.end){let u=1-Math.exp(-e*2.4);t.t+=e,t.t>3&&!this.reduced&&(t.ty=Te(t.ty+e*.022*Math.sign(t.dir||(t.dir=1)),-1.45,1.45)),Math.abs(t.ty)>.95&&t.t>3&&(t.dir=-Math.sign(t.ty)),t.y+=(t.ty-t.y)*u,t.p+=(t.tp-t.p)*u}let i=n.p[0]-t.c[0],s=n.p[2]-t.c[2],r=Math.cos(t.y),a=Math.sin(t.y),o=Math.hypot(i,s),l=Math.cos(t.p);n.p=[t.c[0]+(i*r+s*a)*l,n.p[1]+o*Math.sin(t.p),t.c[2]+(s*r-i*a)*l];let c=n.t[0]-t.c[0],h=n.t[2]-t.c[2];n.t=[t.c[0]+c*r+h*a,n.t[1],t.c[2]+h*r-c*a]}project(n,t,e){let i=new O(n,t,e).project(this.cam);return{x:(i.x*.5+.5)*this.w,y:(.5-i.y*.5)*this.h,front:i.z<1}}}});function Ha(n,{r:t=4,depth:e=5,seed:i=1,sx:s=1,sz:r=1}){let a=Vn(i),o=Array.from({length:6},()=>[a()*6.28,.5+a()]),l=c=>1+.055*Math.sin(c*2+o[0][0])+.045*Math.sin(c*3+o[1][0])+.03*Math.sin(c*5+o[2][0])+.02*Math.sin(c*9+o[3][0]);n.grid(44,9,(c,h)=>{let u=-c*6.28319,d=t*(1-h)*l(u);return[Math.cos(u)*d*s,.05*Math.sin(u*3+h*7)*(1-h)-.09*Math.pow(1-h,8),Math.sin(u)*d*r]},Dc,{closeU:!0}),n.grid(44,12,(c,h)=>{let u=-c*6.28319,d=1-h,f=Math.pow(1-Math.pow(d,1.25),.72),g=1+.09*Math.sin(d*17+2.2*Math.sin(u*2+o[4][0]))+.08*Math.sin(u*6+d*5+o[5][0]),v=t*l(u)*f*st(1,g,Math.min(1,d*6))+(d===1?.02:0);return[Math.cos(u)*v*s+d*d*.5,-.09-e*d,Math.sin(u)*v*r]},(c,h)=>_n(Uc,st(.6,1.25,h)),{closeU:!0})}function Nv(){let n=new $i;Ha(n,{r:4.3,depth:5.2,seed:5});let t=10;for(let i=0;i<t;i++){let s=i/t*6.28319;n.at({x:Math.cos(s)*1.75,z:Math.sin(s)*1.75,ry:-s+Math.PI/2},()=>{n.box({w:1.06,h:.42,d:.42,c:.05,col:Dt.granite,seg:.4})})}let e=lv(n,{s:1.22,seed:12,col:_n(Dt.wood,1.25),spread:1.05});return{id:"heal",geo:n,tips:e,lights:[{type:2,p:[0,5,.6],a:[2.2,0,0],col:[3,2.6,1.95]},{type:2,p:[0,3,3],a:[1.1,0,0],col:[1.3,1.1,.84]}],soft:.26}}function Fv(){let n=new $i;Ha(n,{r:4.4,depth:4.6,seed:9,sx:1.05,sz:.98});let t=26,e=2.95;for(let r=0;r<t;r++){let a=r/t*6.28319;n.at({x:Math.cos(a)*e,z:Math.sin(a)*e,ry:-a+Math.PI/2},()=>n.box({w:e*6.28/t*1.02,h:.34,d:.46,c:.035,col:_n(Dt.granite,r%2?1:.93),seg:.4}))}let i=9,s=null;for(let r=0;r<i;r++){let a=Math.PI*(1.02+.96*(r/(i-1))),o=Math.cos(a)*3.55,l=Math.sin(a)*3.55;if(n.at({x:o,z:l,ry:-a+Math.PI/2},()=>{n.box({w:.24,h:1.02,d:.24,c:.03,col:Dt.granite,seg:.4}),n.lathe({y:1.02,n:12,col:Dt.granite,prof:[[.07,0],[.1,.05],[.13,.12],[.11,.2],[.04,.28],[.001,.3]]})}),s)for(let[c,h,u]of[[.72,.12,.14],[.24,.36,.09]]){let d=o-s[0],f=l-s[1],g=Math.hypot(d,f);n.at({x:(o+s[0])/2,z:(l+s[1])/2,ry:-Math.atan2(f,d)},()=>n.box({y:c,w:g-.2,h,d:u,c:.025,col:_n(Dt.granite,.95),seg:.5}))}s=[o,l]}return{id:"memory",geo:n,water:{r:2.76,y:.22},lights:[{type:1,p:[0,.3,0],a:[0,0,1.9],b:[1.9,0,0],col:[.75,1,1.5]}]}}function zv(){let n=new $i;Ha(n,{r:2.9,depth:4.4,seed:14});let[t,,e]=Zi.stone;n.at({x:t,z:e},()=>{n.grid(18,8,(s,r)=>{let a=-s*6.28319,o=.56*Math.pow(Math.sin(st(.5,.86,r)*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7));return[Math.cos(a)*o*1.1,r*.86,Math.sin(a)*o*.9]},Dt.granite,{closeU:!0}),n.grid(18,2,(s,r)=>{let a=-s*6.28319,o=.56*Math.pow(Math.sin(.86*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7))*(1-r);return[Math.cos(a)*o*1.1,.86+.012*r,Math.sin(a)*o*.9]},_n(Dt.granite,1.08),{closeU:!0})});let i=Vn(4);for(let s=0;s<Zi.path;s++){let[r,a]=Zi.at(s),o=.46+i()*.08;n.at({x:r,y:-.12,z:a,ry:i()*3},()=>{n.prism({r0:o*.78,r1:o,h:.16,n:7,col:Dc,seg:.3}),n.at({rx:Math.PI},()=>n.prism({r0:o*.78,r1:.02,h:.35,n:7,col:Uc,seg:.5,cap:!1}))})}return{id:"future",geo:n,lights:[{type:2,p:[t,Zi.lampY,e],a:[.13,0,0],col:[1.5,1.05,.62]},{type:2,p:[0,1,3.2],a:[.2,0,0],col:[.16,.11,.065]}]}}function Ov(){let n=new $i;Ha(n,{r:4.2,depth:5,seed:23}),n.prism({r0:2.5,r1:2.42,h:.2,n:8,col:Dt.graniteDark,seg:.4}),n.prism({y:.2,r0:2.2,r1:2.14,h:.18,n:8,col:Dt.granite,seg:.35}),n.at({s:.44},()=>{let t={cx:0,w:3.7,ridgeY:8.6,eaveY:6.7,zr:0,ze:3.6,zb:-3.6,lift:1.05,tail:1.5};rv(n,t,{tiles:8,pitch:.34,r:.11,seed:3,rafters:!1}),av(n,t),n.box({y:6.35,z:2.3,w:6,h:.32,d:.26,c:.04,col:Dt.wood,seg:.9}),n.box({y:6.35,z:-2.3,w:6,h:.32,d:.26,col:Dt.wood,seg:.9});for(let e of[-1,1]){n.box({x:e*2.6,y:6.4,z:0,w:.26,h:.32,d:5,c:.04,col:Dt.wood,seg:.9});for(let i of[-1,1])ov(n,e*2.6,i*2.3,.86,5.5,.2,_n(Dt.granite,.9))}n.box({y:6.5,z:0,w:5.6,h:.36,d:.3,c:.04,col:Dt.wood,seg:.9})}),n.lathe({y:1.12,n:32,col:Dt.bronze,gloss:.5,prof:[[.5,0],[.62,0],[.625,.05],[.585,.12],[.555,.35],[.53,.7],[.5,.98],[.42,1.16],[.24,1.27],[.001,1.3]]}),n.lathe({y:1.12,n:32,col:_n(Dt.bronze,.55),prof:[[.001,1.2],[.4,1.08],[.5,.4],[.52,0]]});for(let t of[.3,.62,.92])n.lathe({y:1.12+t,n:32,col:Dt.bronze,gloss:.6,prof:[[st(.56,.5,t),0],[st(.585,.525,t),.012],[st(.557,.497,t),.024]]});return n.tube(10,6,t=>{let e=t*Math.PI;return[Math.cos(e)*.12,2.4+Math.sin(e)*.2,0]},()=>.032,Dt.bronze,.5),{id:"together",geo:n,lights:[{type:2,p:[0,.98,0],a:[.35,0,0],col:[1.5,1.3,1]},{type:2,p:[0,1,2.6],a:[.5,0,0],col:[.35,.3,.23]}]}}var Dc,Uc,Zi,kv,Ad=ze(()=>{Mn(),Ki(),Oa(),Dc=Se(9078673),Uc=Se(5591903),Zi={stone:[0,0,-1.3],lampY:1.16,path:12,at:n=>[-.032*n*n,3.35+n*1.08]},kv=()=>[Nv(),Fv(),zv(),Ov()]});function Bv(n,t,e,i){n.add("gate",{amp:.16,stream:[.25,-.35,8.8,.05],spread:2.3,center:[0,0,0],focus:7,size:.95,occ:.42,blur:.85,k:.74,tick:s=>{let r=1-Math.cos(i.door*1.5);s.scale=[Math.max(.01,r),1,0],s.streamK=Te(i.door*3,0,1)*(.55+.45*i.bloom)}}),n.add("court",{amp:.16,stream:[.1,2.5,-.7,.045],spread:1.15,lead:.42,focus:3.2,size:.46,occ:.3,blur:.9,k:.85,tick:s=>{s.streamK=Te(i.smoke,0,1)}}),n.add("drift",{amp:.32,focus:9,size:.75,occ:.3,k:.95})}function Vv(n,t,e,i,s){let r=Ed(t);return r?(n.add("word",{amp:.006,focus:2.9,size:.14,blur:.35,occ:.25,k:.9},{bitmap:r,x:e.x,y:e.y,z:e.z,w:i,h:s}),!0):!1}function Ed(n){let t=n.getContext("2d").getImageData(0,0,n.width,n.height);for(let e=3;e<t.data.length;e+=8)if(t.data[e]>120)return t;return null}function Hv(n,t,e){n.add("gateCloud",{tick:i=>{i.k=st(.55,2.4,e.haze),i.occ=st(.5,.05,e.haze)},amp:.02,focus:17,size:1.7,blur:.9,occ:.12,k:2.4,moon:.25})}function Gv(n,t,e,i,s,r,a){n.add("shaft",{amp:.1,stream:[-r.x*e*.42,-r.y*e*.42,-r.z*e*.42,.02],spread:.14,focus:5.4,size:.62,blur:2.4,k:.5,tick:o=>{o.k=.22+.7*a.light,o.streamK=a.light}}),n.add("seat",{amp:.018,focus:5.6,size:.33,blur:.9,k:.8})}function Wv(n){n.add("temple",{amp:.03,focus:24,size:1.9,blur:.4,k:2.1,moon:.12})}function Xv(n,t,e,i){n.geo_.islands=e;let s=(o,l)=>[e[o][0]+l[0]*e[o][3],e[o][1]+l[1]*e[o][3],e[o][2]+l[2]*e[o][3]],r={heal:"heal",memory:"memory",future:"future",together:"together"},a=e;n.add("stars",{amp:.5,focus:26,size:1.6,blur:1.7,k:1.5,moon:.62}),n.add("isles",{amp:.045,focus:21,size:1.25,blur:1.3,k:1,moon:.45,tick:o=>{o.k=st(1.7,1,i.islands)}});{let o=s("heal",[0,3.9,0]),l=e.heal[3];n.add("heal",{amp:.055,stream:[.45*l,-4.3*l,.35*l,.026],spread:.9,center:o,focus:10.2,size:1.05,blur:1.2,moon:.1,tick:(c,h)=>{let u=i.breathOn?i.breath:.32+.12*Math.sin(h*.52),d=.95+.11*u;c.scale=[d,d,d],c.k=.7+1.05*u}})}n.add("memory",{amp:.16,focus:6,size:.55,blur:1.2,k:.9,moon:.7});{let[o,,l]=Zi.stone,c=[o,.875,l];n.add("future",{amp:.02,stream:[.15,1.3,.1,.03],spread:.75,lead:.35,focus:4.5,size:.33,blur:.9,k:.8,moon:.08,tick:(h,u,d)=>{let f=s(r.future,c),g=d?Math.hypot(d.cam.position.x-f[0],d.cam.position.y-f[1],d.cam.position.z-f[2]):4;h.focus=Te(g,2,20),h.size=st(.3,.95,Te((g-3)/11,0,1))}})}{let o=s("together",[0,.4,0]),l=e.together[3];n.add("together",{amp:.045,focus:7.4,size:.66,blur:1.1,moon:.22,ringK:1,ring:[o[0],o[1],o[2],0],tick:c=>{let h=i.bt||{k:0,phase:"in",t:0},u=h.phase==="in"?h.t:h.phase==="hold"?4+h.t:6+h.t;c.ring[3]=l*(.4+u*.56),c.ringK=1.25*(1-u/13),c.k=.85+.75*h.k}})}}function qv(n,t,e,i,s,r){let a=Ed(t);if(!a)return!1;let o={bitmap:a,w:s,h:r,waterY:i};return n.add("ink",{amp:.008,focus:6,size:.27,blur:.5,k:.95,moon:.55},o),n.add("sunk",{amp:.13,focus:7.5,size:.42,blur:1,k:.9,moon:.85},o),!0}var Yv,$u,Ku,Zv,$v,Nc=ze(()=>{wd(),Mn(),Ki(),ka(),Oa(),Ad(),Ba(),Yv=(n,t,e)=>t+(e-t)*n(),$u=(n,t,e)=>t+(e-t)*Math.pow(n(),3),Ku=6.28319,Zv=je.F,$v=(n,t=1)=>{let e=n()*Ku,i=9+34*Math.sqrt(n());return[Math.cos(e)*i,-9+30*n(),-22+Math.sin(e)*i,$u(n,.06,.75)*t]}}),Cd={};yr(Cd,{CAMS:()=>Fc,createPrecinct:()=>Kv});async function Kv(n,t,{mood:e="dawn"}={}){let i=Pc("dawn"),s=new Ei,r=await Sr("precinct"),a={max:r.front.max,parts:[]};n.motes.geo_.precinct=r.front,r.leaves=r.meta.leaves,i.uLMax.value.set(...a.max);let o={door:0,bloom:0,smoke:0,light:0,morning:0,settle:0,haze:0},l={uDoorDir:{value:new O(.05,.27,-1).normalize()},uDoorCol:{value:new O(1.5,1.12,.76)},uDoorBox:{value:new ue(Wt.base+.26,Wt.base+Wt.doorH,0,0)},uDoorGap:{value:0}},c={uMirror:{value:null},uMirrorBox:{value:new ue(24,0,12,3.4)},uMirrorOn:{value:1}},h={uMirror:{value:null},uMirrorBox:{value:new ue(13,yn.y,14,-26.5)},uMirrorOn:{value:1}},u={front:Ci(r.front),back:Ci(r.back)},d=mr(i,{defines:{MIRROR:1,DOOR:1},uniforms:{...c,...l}}),f=mr(i,{defines:{MIRROR:1},uniforms:{...h}}),g=new Kt(u.front,d),v=new Kt(u.back,f);s.add(hd(i),g,v);let m=(et,at,wt)=>{let _t=new Kt(Ci(et,at),d);return _t.position.set(wt,Wt.base,0),s.add(_t),_t},p=m(r.doorL,a.parts[1],-Wt.doorHalf),_=m(r.doorR,a.parts[2],Wt.doorHalf),M=We(i,{uK:{value:1}},"attribute vec4 aTint; varying vec3 vT, vW, vN; void main(){ vT = aTint.rgb; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vT, vW, vN; uniform float uK; uniform vec3 uL0; void main(){ vec3 V = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), V), 0.0); vec3 c = vT * uL0 * (0.16 + 0.16 * f) + vT * vec3(2.1, 2.3, 1.9) * (0.18 + 0.58 * f) * uK * step(0.09, vT.r); gl_FragColor = vec4(airOf(c, vW), 1.0); ${De} }`),x=new Kt(Ci(r.lamp),M);s.add(x);{let et=document.createElement("canvas");et.width=128,et.height=384;let at=et.getContext("2d");at.fillStyle="#fff",[...t.gate.plaque||"意識廟"].forEach((de,St)=>Ua(at,de,64,64+St*128,116));let wt=new $i,_t=[];for(let[de,St,Nt]of vc)wt.grid(6,12,(pt,jt)=>{_t.push(pt,jt);let Rt=(pt-.5)*.74,E=.21+jt*.58,b=.315*Math.pow(Math.sin((.17+E*.66)*Math.PI),.55);return[de+Math.sin(Rt)*b,St+(E-.5)*.74,Nt+Math.cos(Rt)*b]},[1,1,1]);let Ut=Ci(wt);Ut.setAttribute("uv",new ce(_t,2));let qt=new Gi(et);qt.anisotropy=4;let D=We(i,{uTex:{value:qt},uK:M.uniforms.uK},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK; uniform vec3 uL0; void main(){ float a = texture2D(uTex, vUv).a; if (a < 0.03) discard; vec3 c = vec3(0.80, 0.62, 0.36) * (uL0 * 0.30 + uK * 0.55); gl_FragColor = vec4(airOf(c, vW), a); ${De} }`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});s.add(new Kt(Ut,D))}let C=vc.map(([et,at,wt])=>{let _t=Ri(i,{color:13208142,size:2.1,k:.16,power:2.2});return _t.position.set(et,at,wt+.4),s.add(_t),_t}),T=(et,at,wt,_t=0)=>new ee().makeRotationX(_t).setPosition(et,at,wt),A=Wt.base+Wt.colH,P=t.gate,{right:w,left:y}=P.couplet,R=pd(i,[{text:P.plaque||"意識廟",w:2.55,h:.86,m:new ee().makeTranslation(0,A-.5,Wt.colZ+.42).multiply(new ee().makeRotationX(.13)).multiply(new ee().makeTranslation(0,.52,.056))},{text:w,w:.4,h:2.44,vertical:!0,m:T(Wt.colC,Wt.base+2.29,Wt.colZ+.3)},{text:y,w:.4,h:2.44,vertical:!0,m:T(-Wt.colC,Wt.base+2.29,Wt.colZ+.3)}]);s.add(R);let B=yc(i,r.leaves,{per:30,size:1.05,radius:1.45,seed:6});s.add(B);let k=Vn(21),H=[];for(let et=0;et<9;et++)H.push([4.3-et*.24+k()*.2,3.75-.05*et+k()*.35+et*.03,20.6+k()*.7]);let Z=yc(i,H,{per:7,size:.5,radius:.34,seed:9,soft:!0,dark:.62});s.add(Z);let I=_v(i,[[-8,-.3,11,34,2.6,.42],[9,-.3,7.6,34,2.4,.42],[0,.1,-6.8,24,2.6,.25],[2,.2,-18.5,26,3.2,.5],[-3,.4,-23,28,4.2,.55]]);s.add(I);let N=new Kt(new Ai(6.4,4.4,9.5),We(i,{...l,uK:{value:.5}},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; ${Rd} uniform float uK;
    float m(vec3 p){ float t = -p.z / uDoorDir.z; vec3 h = p + uDoorDir * t; float s = 0.03 + 0.022 * t, g = uDoorGap; return smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y); }
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 lo = vec3(-3.2, 0.0, 0.03), hi = vec3(3.2, 4.4, 9.5);
      vec3 a = (lo - ro) / rd, b = (hi - ro) / rd; vec3 mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (rd.y < -1e-4) { float tf = (${Wt.base.toFixed(2)} - ro.y) / rd.y; vec3 f = ro + rd * tf; if (tf > 0.0 && f.z < ${Wt.baseFront.toFixed(2)} && f.z > 0.0) t1 = min(t1, tf); }
      if (t1 <= t0 || uDoorGap < 0.002) discard; float dt = (t1 - t0) / 18.0, s = 0.0;
      for (int i = 0; i < 18; i++) { vec3 p = ro + rd * (t0 + (float(i) + 0.5) * dt); float n = texture2D(uNoise, vec2(p.x * 0.10 + uTime * 0.004, p.y * 0.12 - p.z * 0.05 - uTime * 0.003)).r; s += m(p) * exp(-p.z * 0.30) * (0.35 + 1.3 * n) * dt; }
      gl_FragColor = vec4(uDoorCol * s * uK, 1.0); ${De} }`,{transparent:!0,depthWrite:!1,depthTest:!1,side:Ne,blending:ti}));N.position.set(0,2.2,4.78),N.renderOrder=18,s.add(N);let L=new O(xn.x,xn.y+.65+1.02+.5,xn.z),V=new $i;V.lathe({n:6,col:Dt.redDark,prof:[[.007,0],[.007,.16]]}),V.lathe({y:.16,n:6,col:Dt.tileWarm,prof:[[.0085,0],[.0085,.35],[.001,.352]]});let J=new Kt(Ci(V),f);J.position.set(L.x,L.y-.512,L.z),J.visible=!1,s.add(J);let rt=Ri(i,{color:16742965,size:.075,k:0,power:1.5});rt.position.copy(L),s.add(rt);let vt=md(i,{w:1.25,h:2.7});vt.position.copy(L),vt.visible=!1,s.add(vt);let Tt=null;Bv(n.motes,r,L,o),e==="morning"&&Hv(n.motes,r,o);let $=()=>{let et=(_t,Ut,qt,D,de)=>{let St=new pn(512,256,{generateMipmaps:!0,minFilter:Un}),Nt=new Ts(-_t.x,_t.x,_t.y+_t.z,_t.y,qt,D);Nt.position.set(0,0,Ut),Nt.updateMatrixWorld();let pt=s.children.map(j=>j.visible);s.children.forEach(j=>{j.visible=de.includes(j)&&j.visible});let jt=[i.uFogD.value,i.uFogC.value];i.uFogD.value=0,i.uFogC.value=0;let Rt=[c.uMirrorOn.value,h.uMirrorOn.value];c.uMirrorOn.value=h.uMirrorOn.value=0;let E=n.r,b=E.getClearColor(new $t),G=E.getClearAlpha();return E.setClearColor(0,0),E.setRenderTarget(St),E.clear(),E.render(s,Nt),E.setRenderTarget(null),E.setClearColor(b,G),i.uFogD.value=jt[0],i.uFogC.value=jt[1],c.uMirrorOn.value=Rt[0],h.uMirrorOn.value=Rt[1],s.children.forEach((j,nt)=>{j.visible=pt[nt]}),St},at=et(c.uMirrorBox.value,40,30,47,[g,p,_,R,x]),wt=et(h.uMirrorBox.value,-10,14,45,[v]);return c.uMirror.value=at.texture,h.uMirror.value=wt.texture,[at,wt]},it={scene:s,U:i,S:o,cams:Fc,lookLimit:[.61,.26],setMood(et){o.morning=et,ht()},layout(et){let at=et.wide;o.thin=1-at,ht()},update(et,at){i.uTime.value=at,ht(),rt.material.uniforms.uK.value=o.smoke*(.85+.15*Math.sin(at*2.1)*Math.sin(at*.7)),vt.material.uniforms.uK.value=.9*Math.min(1,o.smoke*1.5),Tt&&(Tt.age+=et,Tt.mesh.material.uniforms.uAge.value=Tt.age,Tt.mesh.position.y=L.y+.3+Tt.age*.03)},lightIncense(et){return J.visible=vt.visible=!0,vt.material.uniforms.uAge.value=0,et.tween(3,at=>{o.smoke=at}),et.tween(9,at=>{vt.material.uniforms.uAge.value=at*1.25})},showWord(et,at){Tt&&(s.remove(Tt.mesh),gr(Tt.mesh));let wt=gd(et,{size:120,weight:600,maxChars:8}),_t=Math.min(.34,2/wt.aspect*1),Ut=We(i,{uTex:{value:wt.tex},uK:{value:0},uAge:{value:0}},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK, uAge; void main(){ float g = smoothstep(2.4, 5.2, uAge); vec2 n = vec2(texture2D(uNoise, vUv * vec2(0.7, 0.3) + vec2(0.0, -uAge * 0.012)).r, texture2D(uNoise, vUv * 0.5 + vec2(0.4, -uAge * 0.02)).g) - 0.5; vec2 p = vUv + n * vec2(0.10, 0.5) * (0.05 + g); float a = 0.0; for (int i = -2; i <= 2; i++) a += texture2D(uTex, p + vec2(float(i) * 0.004, 0.0) * (0.2 + g * 4.0)).a; a *= 0.2; gl_FragColor = vec4(vec3(0.97, 0.94, 0.89), a * uK * (1.0 - g)); ${De} }`,{transparent:!0,depthWrite:!1,depthTest:!1}),qt=new Kt(new ai(_t*wt.aspect,_t),Ut);qt.position.set(L.x,L.y+.3,L.z+.3),qt.renderOrder=22,s.add(qt),Tt={mesh:qt,age:0};let D=at.cam.position,de=Math.hypot(D.x-L.x,D.z-L.z),St=at.motes,Nt=Vv(St,wt.canvas,{x:L.x,y:L.y+.34,z:L.z+.31},_t*wt.aspect,_t);return St.forms.word&&(St.forms.word.focus=Math.max(1.5,de-.3)),Nt&&(St.to("word",2.6,{arc:.35}),at.wait(5.2).then(()=>{(St.B===St.forms.word||St.pending===St.forms.word)&&St.to("drift",7.5,{arc:.8})})),at.tween(1.6,pt=>{Ut.uniforms.uK.value=pt})},openDoor(et){return et.wait(1.3).then(()=>et.tween(2.75,at=>{o.door=at},at=>at*at*at*(at*(at*6-15)+10))),et.wait(2.2).then(()=>et.tween(5.5,at=>{o.bloom=at})),et.wait(4.4).then(()=>(et.tween(7,at=>{o.settle=at}),et.wait(2.2)))},dispose(){ct.forEach(et=>et.dispose()),gr(s)}};function ht(){let et=o.morning,at=o.door*1.5,wt=Wt.doorHalf*(1-Math.cos(at));gv(i,"dawn","morning",et);let _t=o.haze;for(let Nt of[i.uZen,i.uHor,i.uSunCol])Nt.value.multiply(new O(1-.945*_t,1-.93*_t,1-.875*_t));p.rotation.y=at,_.rotation.y=-at,l.uDoorGap.value=wt;let Ut=Te(wt/Wt.doorHalf,0,1),qt=Math.pow(Ut,.6)*(.45+.55*o.bloom)*(1-.12*o.settle),D=1+.55*et+.1*o.bloom*(1-et);i.uL0.value.set(D*.97,D,D*(1.05+.04*et)),i.uL1.value.set(.9*qt,.73*qt,.55*qt),l.uDoorCol.value.set(1.12,.93,.71).multiplyScalar((.9+.5*(1-Ut))*(1-.2*o.settle)*(1-_t)),N.visible=o.door>.001&&n.cam.position.z>.4,N.material.uniforms.uK.value=.095*(.6+.5*o.bloom)*(1-.38*o.settle)*(1-_t);let de=o.thin||0;i.uFogD.value=(.0125-.0052*de)*(1-.42*et),i.uFogH.value=.36,i.uFogC.value=.0026*(1-.35*et)*(1-.4*de),i.uFogK.value=1,i.uFogD.value+=.32*_t*_t,i.uFogC.value+=.1*_t*_t,M.uniforms.uK.value=(1-et)*(1-_t);for(let Nt of C)Nt.material.uniforms.uK.value=.15*(1-et)*(1-_t);I.material.uniforms.uK.value=1-.6*et;let St=n.cam.position.z;Z.visible=St>21.5,g.visible=St>-6||!0,C.forEach(Nt=>{Nt.visible=St>2.5})}ht();let ct=$();return e==="morning"&&(o.morning=1,o.door=1,o.bloom=1,o.settle=1,ht()),it}var _e,Fc,Rd,Jv=ze(()=>{Ji(),_r(),Va(),Oa(),Ki(),Mn(),Nc(),_e=1.62,Fc={far:{land:{p:[0,_e,27],t:[0,4,0],fov:35},port:{p:[0,_e,35],t:[0,5.4,0],fov:46}},mid:{land:{p:[0,_e,13],t:[0,3.4,0],fov:42},port:{p:[0,_e,16],t:[0,3.9,0],fov:52}},door:{land:{p:[0,Wt.base+_e,5.2],t:[0,2.4,0],fov:47},port:{p:[0,Wt.base+_e-.15,6.3],t:[0,2.35,0],fov:60}},open:{land:{p:[0,Wt.base+_e-.06,6],t:[0,2.22,0],fov:47},port:{p:[0,Wt.base+_e-.35,7.3],t:[0,2.15,0],fov:60}},inside:{land:{p:[0,Wt.base+_e,-2.6],t:[0,2.4,-14],fov:44},port:{p:[0,Wt.base+_e,-2.6],t:[0,2.6,-14],fov:56}},burner:{land:{p:[0,yn.y+_e,-7.9],t:[0,1.72,-14],fov:45},port:{p:[0,yn.y+_e,-6.9],t:[0,1.75,-14],fov:56}},close:{land:{p:[.25,yn.y+_e+.05,-10.6],t:[0,2.22,-13.5],fov:44},port:{p:[.15,yn.y+_e+.05,-9.7],t:[0,1.95,-13.5],fov:54}},around:{land:{p:[2.7,yn.y+_e,-14.4],t:[.8,3,-26],fov:44},port:{p:[2.6,yn.y+_e,-14.4],t:[.9,3,-26],fov:56}},steps:{land:{p:[0,yn.y+_e,-21.2],t:[0,3.9,-32],fov:46},port:{p:[0,yn.y+_e,-20.6],t:[0,4.2,-32],fov:58}},leaveMid:{land:{p:[0,_e,18.5],t:[0,4.1,0],fov:42},port:{p:[0,_e,25],t:[0,5.6,0],fov:52}},leaveNear:{land:{p:[0,_e,10.5],t:[0,3.5,0],fov:42},port:{p:[0,_e,13],t:[0,3.9,0],fov:54}},leaveFar:{land:{p:[0,_e,25.5],t:[0,4.3,0],fov:35},port:{p:[0,_e,34],t:[0,6.2,0],fov:46}}},Rd="uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;"}),Pd={};yr(Pd,{CAMS:()=>Ga,createHall:()=>jv});async function jv(n,t){let e=Pc("dawn"),i=new Ei;e.uZen.value.set(.55,.6,.68),e.uHor.value.set(.95,.9,.84),e.uSunCol.value.set(.7,.45,.25),e.uFogD.value=.004,e.uFogH.value=.1,e.uFogC.value=0,e.uFogK.value=.2,e.uFogY.value=je.F,e.uReflK.value=.34;let s=await Sr("hall"),r={max:s.main.max,parts:[]};s.hole=s.meta.hole,n.motes.geo_.hall=s.main,e.uLMax.value.set(...r.max);let a={light:0,dissolve:0,dim:1},o=new O(...je.beam),l=new Ts(-3.2,3.2,3.2,-3.2,.5,26),c=new O(...je.seat);l.position.copy(c).addScaledVector(o,14),l.lookAt(c),l.updateMatrixWorld(),l.updateProjectionMatrix();let h=new pn(1024,1024,{depthTexture:new As(1024,1024,ni),minFilter:He,magFilter:He}),u={uSunMap:{value:h.depthTexture},uSunMat:{value:new ee().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)},uBeamDir:{value:o},uBeamCol:{value:new O},uSunTexel:{value:1/1024}},d={uDissolve:{value:0},uDissolveY:{value:new Jt(je.F,11.6)}},f=mr(e,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}}),g=new Kt(Ci(s.main,r.parts[0]),f),v=mr(e,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}});v.colorWrite=!1,v.polygonOffset=f.polygonOffset=!0,v.polygonOffsetFactor=f.polygonOffsetFactor=1,v.polygonOffsetUnits=f.polygonOffsetUnits=1;let m=new Kt(g.geometry,v);m.visible=!1,m.renderOrder=-6,g.renderOrder=-5;let p=hd(e,{hills:!1});i.add(p,g,m);{let Z=new Ei,I=new Kt(g.geometry,new Hi({side:nn}));Z.add(I),n.r.setRenderTarget(h),n.r.clear(),n.r.render(Z,l),n.r.setRenderTarget(null),I.material.dispose()}let _=pd(e,[{text:t.hall.plaque||"萬法歸心",w:2.4,h:.78,m:new ee().makeTranslation(0,je.F+5.35,-40.4).multiply(new ee().makeRotationX(.16)).multiply(new ee().makeTranslation(0,.46,.055))}]);i.add(_);let M=s.hole,x=new O(M.x,M.y,M.z),C=x.distanceTo(c)+1.2,T=new O().crossVectors(o,new O(0,0,1)).normalize(),A=new O().crossVectors(T,o).normalize(),P=We(e,{uK:{value:0},uO:{value:x},uD:{value:o},uX:{value:T},uY:{value:A},uDis:d.uDissolve},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; uniform float uK, uDis; uniform vec3 uO, uD, uX, uY;
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 o = ro - uO; vec3 lo = vec3(dot(o, uX), dot(o, uY), -dot(o, uD)), ld = vec3(dot(rd, uX), dot(rd, uY), -dot(rd, uD));
      vec3 bl = vec3(-0.75, -0.75, 0.0), bh = vec3(0.75, 0.75, ${C.toFixed(2)});
      vec3 a = (bl - lo) / ld, b = (bh - lo) / ld, mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (t1 <= t0) discard; float dt = (t1 - t0) / 14.0, s = 0.0;
      for (int i = 0; i < 14; i++) { vec3 p = lo + ld * (t0 + (float(i) + 0.5) * dt); vec2 e = smoothstep(vec2(0.62), vec2(0.26), abs(p.xy)); float n = texture2D(uNoise, vec2(p.x * 0.22 + p.y * 0.1 + uTime * 0.003, p.z * 0.035 + uTime * 0.006)).r; s += e.x * e.y * (0.35 + 1.3 * n) * mix(1.0, 0.5, p.z / bh.z) * smoothstep(bh.z, bh.z - 1.7, p.z) * dt; }
      gl_FragColor = vec4(vec3(1.0, 0.90, 0.75) * s * uK, 1.0); ${De} }`,{transparent:!0,depthWrite:!1,depthTest:!0,side:nn,blending:ti});P.side=Cn;let w=new Kt(new Ai(1.5,1.5,C),P),y=new ee().makeBasis(T,A,o.clone());w.applyMatrix4(y.setPosition(x.clone().addScaledVector(o,-C/2))),w.renderOrder=18,i.add(w),Gv(n.motes,x,C,T,A,o,a);let R=je.lamps.map(([Z,I,N])=>{let L=Ri(e,{color:16756838,size:.42,k:.5,power:2.6}),V=Ri(e,{color:16767392,size:.07,k:1.4,power:1.1});return V.material.uniforms.uSize.value.set(.045,.1),L.position.set(Z,I-.04,N+.02),V.position.set(Z,I-.045,N+.03),i.add(L,V),[L,V]}),B=md(e,{w:.62,h:1.35});B.position.set(-.52,je.F+1.18,-38.5),B.material.uniforms.uAge.value=1.3,B.material.uniforms.uK.value=.22,i.add(B);let k={scene:i,U:e,S:a,cams:Ga,body:g,geo:s.main,lookLimit:[.61,.3],light(Z,I=1,N=9){let L=a.light;return Z.tween(N,V=>{a.light=L+(I-L)*V})},update(Z,I){e.uTime.value=I,H(I)},dispose(){h.dispose(),h.depthTexture.dispose(),gr(i)}};function H(Z){let I=a.light,N=1-a.dissolve,L=.92+.05*Math.sin(Z*5.1)+.03*Math.sin(Z*8.7);e.uL0.value.set(.98,1,1.06).multiplyScalar((1.5-.04*I)*a.dim),e.uL1.value.set(1.18,1,.8).multiplyScalar(I*2.5),u.uBeamCol.value.set(2.45,2.22,1.88).multiplyScalar(I),P.uniforms.uK.value=I*.3*Math.max(0,1-a.dissolve*1.6),w.visible=I>.001&&a.dissolve<.7,d.uDissolve.value=a.dissolve;let V=a.dissolve>0;m.visible=V,f.transparent=V,f.depthWrite=!V,R.forEach(([J,rt])=>{J.material.uniforms.uK.value=.34*L*Math.min(1,N*2),rt.material.uniforms.uK.value=1.5*L*Math.min(1,N*2)}),B.material.uniforms.uK.value=.22*Math.max(0,1-a.dissolve*3),_.material.uniforms.uA.value=Math.max(0,1-a.dissolve*2.4),_.visible=a.dissolve<.42}return H(0),k}var qi,Ga,Id=ze(()=>{Ji(),_r(),Va(),ka(),Nc(),qi=je.F+1.62,Ga={outside:{land:{p:[0,qi,-28.4],t:[0,3.55,-40],fov:48},port:{p:[0,qi,-28],t:[0,3.9,-40],fov:60}},seat:{land:{p:[0,qi,-31.9],t:[0,4.02,-40.4],fov:49},port:{p:[0,qi,-31],t:[0,4.05,-40.4],fov:58}},near:{land:{p:[0,qi,-34.6],t:[0,3.5,-40.4],fov:44},port:{p:[0,qi,-33.3],t:[0,3.75,-40.4],fov:54}}}}),Ld={};yr(Ld,{CAMS:()=>zc,ISLANDS:()=>fr,createSpace:()=>Qv});async function Qv(n,t,{hall:e=null}={}){let i=Pc("night"),s=new Ei;i.uFogD.value=0,i.uFogC.value=.0045,i.uFogH.value=.01;let r={dissolve:e?0:1,morph:e?0:1,islands:e?0:1,breath:.25,breathOn:0,lamp:0,ring:1,focus:null,cloud:0},a={},o=await Sr("islands"),l=o.meta.isles.map(I=>({...I,geo:o[I.id]})),c=l.map(I=>({max:I.geo.max,parts:[]}));n.motes.geo_.isles=o,e&&s.add(e.scene);let h=We(i,{uMix:{value:e?0:1},uFrom:{value:new $t(.1,.092,.085)}},"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",`varying vec3 vD; uniform float uMix; uniform vec3 uFrom; void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z);
      vec3 c = mix(vec3(0.0075, 0.0105, 0.030), vec3(0.0020, 0.0028, 0.0100), smoothstep(-0.30, 0.60, d.y));
      float b = d.y - 0.24 - 0.34 * d.x; float n = texture2D(uNoise, vec2(az * 0.4, d.y * 0.7)).r * 0.6 + texture2D(uNoise, vec2(az * 1.3, d.y * 2.2) + 0.3).g * 0.4;
      c += vec3(0.013, 0.018, 0.048) * exp(-b * b * 7.0) * (0.25 + 0.75 * smoothstep(0.2, 0.9, n));
      c += vec3(0.014, 0.017, 0.040) * exp(-pow((d.y + 0.03) * 4.0, 2.0)) * 0.6;
      c = mix(uFrom * (0.6 + 0.5 * n), c, uMix); gl_FragColor = vec4(c, 1.0); ${De} }`,{side:Ne,depthWrite:!1}),u=new Kt(new ir(100,24,16),h);u.frustumCulled=!1,u.renderOrder=-10,s.add(u);let d=Vn(77),f={value:1},g=2600,v=new Float32Array(g*3),m=new Float32Array(g*2);for(let I=0;I<g;I++){let N=d()*6.28319,L=st(-.55,1,d()),V=Math.sqrt(Math.max(0,1-L*L));v.set([Math.cos(N)*V*90,L*90,Math.sin(N)*V*90],I*3),m[I*2]=Math.pow(d(),5),m[I*2+1]=d()}let p=new Re;p.setAttribute("position",new pe(v,3)),p.setAttribute("aS",new pe(m,2));let _=We(i,{uK:{value:e?0:1},uPx:f},"attribute vec2 aS; uniform float uPx, uT; varying float vA; varying float vH; void main(){ vH = aS.y; vA = (0.16 + 0.84 * aS.x) * (0.8 + 0.2 * sin(uT * (0.3 + aS.y) + aS.y * 40.0)); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; gl_PointSize = uPx * (1.5 + 2.4 * aS.x); }",`uniform float uK; varying float vA, vH; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.62,0.72,1.0), vec3(1.0,0.90,0.76), vH * vH) * smoothstep(1.0, 0.1, d) * vA * uK * 1.25, 1.0); ${De} }`,{transparent:!0,depthWrite:!1,blending:ti});_.uniforms.uT=i.uTime;let M=new tr(p,_);M.frustumCulled=!1,M.renderOrder=-9,s.add(M);let x=uv();x.forEach(I=>{I.w+=2});let C=[...ld(),...x],T=[],A=[];for(let I of C)for(let N=0;N<I.length-1;N++)T.push(...I[N],...I[N+1]),A.push(I.w||.9,I.w||.9);let P=new Re;P.setAttribute("position",new ce(T,3)),P.setAttribute("aW",new ce(A,1));let w=I=>We(i,{uY:{value:20},uK:{value:0},uWarm:{value:1},uIn:{value:1}},"attribute float aW; uniform float uIn; varying vec3 vW; varying float vL; void main(){ vW = position; vL = aW > 1.9 ? (aW - 2.0) * uIn : aW; gl_Position = projectionMatrix * viewMatrix * vec4(position,1.0); }",`varying vec3 vW; varying float vL; uniform float uY, uK, uWarm; void main(){ float n = texture2D(uNoise, vW.xy * 0.07 + uTime * 0.004).r; float e = vW.y - uY; float z = length(vW - cameraPosition);
      float a = smoothstep(-1.2, 0.8, e) * (0.55 + 0.5 * n + 0.5 * exp(-abs(e - 0.6) * 1.2)) * vL * smoothstep(0.5, 2.6, z) * mix(1.0, 0.62, smoothstep(14.0, 40.0, z));
      gl_FragColor = vec4(mix(vec3(0.72, 0.80, 1.0), vec3(1.0, 0.82, 0.56), uWarm) * a * uK, 1.0); ${De} }`,{transparent:!0,depthWrite:!1,depthTest:I,blending:ti}),y=w(!0),R=w(!1),B=new Fn;for(let I of[y,R]){let N=new ya(P,I);N.frustumCulled=!1,N.renderOrder=14,B.add(N)}s.add(B),l.forEach((I,N)=>{let L={...i,uL0:{value:new O(1,1,1)},uL1:{value:new O},uLMax:{value:new Jt(...c[N].max)},uReflK:{value:1}},V=mr(L,{}),J=new Fn,rt=new Kt(Ci(I.geo,c[N].parts[0]),V);J.add(rt),s.add(J),a[I.id]={...I,grp:J,mesh:rt,uu:L,i:N,glow:0}});{let I=a.heal,N=I.tips,L=yc(I.uu,N,{per:4,size:.5,radius:.7,seed:3,color:5858906});I.grp.add(L),I.lv=L;let V=Ri(i,{color:16767396,size:11,k:0,power:2});V.position.set(0,3.9,.2),I.grp.add(V),I.halo=V}{let I=a.memory,N=I.water,L=We(I.uu,{uDrop:{value:new ue(0,0,-99,0)},uK:{value:.4},uTex:{value:null},uText:{value:new ue(1,1,0,0)},uAge:{value:-1}},"varying vec3 vW; varying vec2 vP; void main(){ vP = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; varying vec2 vP; uniform vec4 uDrop, uText; uniform float uK, uAge; uniform sampler2D uTex;
      float wave(vec2 p){ float a = texture2D(uNoise, p * 0.13 + vec2(uTime * 0.007, uTime * 0.004)).r + 0.5 * texture2D(uNoise, p * 0.31 - vec2(uTime * 0.008, 0.0)).g; float t = uTime - uDrop.z; float d = length(p - uDrop.xy); a += 0.34 * sin(d * 9.0 - t * 4.2) * exp(-d * 0.55) * smoothstep(0.0, 0.5, t * 0.75 - d * 0.5) * exp(-t * 0.32) * step(0.0, t); return a; }
      void main(){ float r = length(vP) / ${N.r.toFixed(2)}; vec2 e = vec2(0.05, 0.0); float h = wave(vP); vec2 g = vec2(wave(vP + e.xy) - h, wave(vP + e.yx) - h) / 0.05;
        vec3 N = normalize(vec3(-g.x * 0.055, 1.0, -g.y * 0.055)), V = normalize(cameraPosition - vW), R = reflect(-V, N); float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 deep = mix(vec3(0.004, 0.010, 0.030), vec3(0.016, 0.040, 0.098), smoothstep(1.0, 0.0, r)) * (0.6 + uK * 0.9);
        float band = exp(-pow(R.y - 0.42 + R.x * 0.25, 2.0) * 16.0); vec3 sky = vec3(0.022, 0.030, 0.075) + vec3(0.07, 0.10, 0.22) * band * (0.4 + texture2D(uNoise, R.xz * 0.9).r);
        vec3 c = deep + sky * (fr * 1.5 + 0.22) * (0.7 + uK);
        // 石欄的倒影：反射線打到後半圈欄杆的哪個高度，直接算出來
        float qa = dot(R.xz, R.xz) + 1e-4, qb = dot(vP, R.xz), tt = (-qb + sqrt(max(0.0, qb * qb - qa * (dot(vP, vP) - 12.6)))) / qa; vec2 hp = vP + R.xz * tt; float hh = tt * R.y, an = (atan(-hp.y, hp.x) - 0.0628) / 0.377;
        float post = smoothstep(0.17, 0.12, abs(fract(an + 0.5) - 0.5) * 1.34) * smoothstep(1.30, 1.16, hh), rail = max(smoothstep(0.03, 0.0, abs(hh - 0.58) - 0.06), smoothstep(0.42, 0.38, hh)); float refl = max(post, rail) * step(hp.y, -0.2);
        c = mix(c, vec3(0.040, 0.056, 0.115) * (0.8 + uK * 0.4), refl * 0.72);
        // 星光倒影：拉長一點，跟著水晃
        vec3 Rs = reflect(-V, normalize(vec3(-g.x * 0.014, 1.0, -g.y * 0.014)));
        for (int k = 0; k < 2; k++) { float sz = k == 0 ? 11.0 : 19.0; vec2 sp = Rs.xz / max(Rs.y, 0.16) * vec2(sz, sz * 0.42); vec2 sc = floor(sp), sf = fract(sp) - 0.5; float sh = fract(sin(dot(sc + float(k) * 7.0, vec2(12.98, 78.23))) * 43758.5); sf += (vec2(sh, fract(sh * 57.0)) - 0.5) * 0.5; c += mix(vec3(0.62, 0.74, 1.0), vec3(1.0, 0.86, 0.66), step(0.965, sh)) * step(0.86, sh) * smoothstep(0.10, 0.0, length(sf * vec2(1.0, 0.55))) * (0.42 + 0.30 * sin(uTime * 0.9 + sh * 90.0)) * (1.0 - refl); }
        if (uAge >= 0.0) {
          float sink = smoothstep(2.4, 7.0, uAge); vec2 q = vP; q += g * 0.055 * (1.0 + sink * 2.0) + 0.018 * vec2(sin(vP.y * 7.0 + uTime * 1.1), 0.7 * sin(vP.x * 5.0 - uTime * 0.9));
          vec2 nn = vec2(texture2D(uNoise, vP * 0.16 + 0.1).r, texture2D(uNoise, vP * 0.16 + 0.6).g) - 0.5; vec2 n2 = vec2(texture2D(uNoise, vP * 0.55 + 0.3).g, texture2D(uNoise, vP * 0.55 + 0.8).r) - 0.5; q += nn * sink * sink * 2.6 + n2 * sink * 0.75;
          vec2 uv = q * mix(1.0, 1.14, sink) / uText.xy + 0.5; uv.y = 1.0 - uv.y; float bl = 0.002 + sink * 0.03, a = 0.0;
          for (int i = 0; i < 8; i++) { float an = float(i) * 0.785; vec2 o = uv + vec2(cos(an), sin(an)) * bl * (0.5 + 0.5 * mod(float(i), 2.0)); a += (o.x > 0.0 && o.x < 1.0 && o.y > 0.0 && o.y < 1.0) ? texture2D(uTex, o).a : 0.0; } a /= 8.0;
          float inn = smoothstep(0.0, 1.6, uAge); c += mix(vec3(0.95, 0.97, 1.0), vec3(0.16, 0.28, 0.62), smoothstep(0.0, 0.75, sink)) * a * inn * (1.0 - smoothstep(0.35, 1.0, sink)) * (0.62 + 0.9 * clamp(0.5 - g.y * 0.9, 0.0, 1.0));
        }
        c *= smoothstep(1.02, 0.93, r) * 0.5 + 0.5; gl_FragColor = vec4(airOf(c, vW), 1.0); ${De} }`),V=new er(N.r,48);V.rotateX(-Math.PI/2);let J=new Kt(V,L);J.position.y=N.y,I.grp.add(J),I.waterM=L}{let I=a.future,N=new Fn,[L,,V]=Zi.stone,J=new nr(.115,.135,.34,6,1,!0),rt=We(I.uu,{uK:{value:0}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vN = normal; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform float uK; void main(){ float f = abs(fract(vUv.x * 6.0) - 0.5) * 2.0; float fr = max(step(0.86, f), max(step(0.955, vUv.y), step(vUv.y, 0.045))); float g = exp(-pow((vUv.y - 0.36) * 2.4, 2.0)); vec3 c = mix(vec3(0.045, 0.045, 0.06) + vec3(1.25, 0.86, 0.50) * (0.30 + 1.1 * g) * uK, vec3(0.02, 0.016, 0.014) + vec3(0.12, 0.07, 0.03) * uK, fr); gl_FragColor = vec4(airOf(c, vW), 1.0); ${De} }`),vt=new Kt(J,rt),Tt=new Kt(new _a(.175,.075,6),new Hi({color:1840916}));vt.position.y=.17,Tt.position.y=.375,N.add(vt,Tt);let $=Ri(i,{color:16758896,size:1.5,k:0,power:2.4}),it=Ri(i,{color:16763276,size:.5,k:0,power:1.6});$.position.y=it.position.y=.16,N.add($,it),N.position.set(L,.875,V),N.visible=!1,I.grp.add(N),Object.assign(I,{lamp:N,lampM:rt,h1:$,h2:it})}{let I=a.together,N=new er(7,64);N.rotateX(-Math.PI/2);let L=We(i,{uK:{value:.3},uPh:{value:0}},"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",`varying vec2 vP; uniform float uK, uPh; void main(){ float d = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float q = uPh / 12.0 + float(i), R = 0.75 + q * 3.1; float w = 0.05 + 0.07 * q; s += exp(-pow((d - R) / w, 2.0)) * smoothstep(0.0, 0.05, q) * exp(-q * 1.0) * smoothstep(7.0, 5.0, d); } s += 0.55 * exp(-pow(d / 1.0, 2.0)) * (0.35 + 0.65 * smoothstep(12.0, 0.0, uPh)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * s * uK, 1.0); ${De} }`,{transparent:!0,depthWrite:!1,blending:ti}),V=new Kt(N,L);V.position.y=.41,V.renderOrder=15,I.grp.add(V),I.ringM=L;let J=Ri(i,{color:16767396,size:6.5,k:0,power:2.2});J.position.set(0,1.35,.8),I.grp.add(J),I.halo=J}e&&Wv(n.motes);let k=-1,H={scene:s,U:i,S:r,cams:zc,isl:a,lookLimit:[.61,.3],layout(I){if(f.value=I.r.getPixelRatio()*Te(I.h/760,.85,1.6),fr.forEach((N,L)=>{let V=wc[N],J=I.wide,rt=V.land.map((vt,Tt)=>st(V.port[Tt],vt,J));a[N].grp.position.set(rt[0],rt[1],rt[2]),a[N].grp.scale.setScalar(rt[3])}),Math.abs(k-I.wide)>.03){k=I.wide;let N={};fr.forEach(L=>{let V=a[L].grp;N[L]=[V.position.x,V.position.y,V.position.z,V.scale.x]}),Xv(I.motes,a,N,r)}e&&e.layout&&e.layout(I)},anchor(I){let N=a[I].grp,L=N.scale.x;return I==="future"?[N.position.x,N.position.y-4.9*L,N.position.z]:[N.position.x,N.position.y-1.1*L,N.position.z+3.4*L]},writeWater(I,N){let L=a.memory.waterM.uniforms,V=gd(I,{size:110,weight:500,maxChars:N.wide<.4?I.length>20?8:6:I.length>24?10:8});L.uTex.value&&L.uTex.value.dispose(),L.uTex.value=V.tex;let J=st(3.3,4.3,N.wide),rt=J/V.aspect;rt>3&&(rt=3,J=rt*V.aspect),L.uText.value.set(J,rt,0,0),r.age=0,L.uDrop.value.set(0,.2,N.time+.4,0);let vt=a.memory.grp,Tt=[vt.position.x,vt.position.y,vt.position.z,vt.scale.x],$=a.memory.water.y;return qv(N.motes,V.canvas,Tt,$,J,rt)&&(N.motes.to("ink",3.4,{arc:.5}),N.wait(5.4).then(()=>{N.motes.B===N.motes.forms.ink&&N.motes.to("sunk",7.5,{arc:.1})})),N.tween(12.5,(it,ht)=>{r.age=ht*12.5}).then(()=>{r.age=-1,L.uTex.value&&L.uTex.value.dispose(),L.uTex.value=null})},drop(I){a.memory.waterM.uniforms.uDrop.value.set((Math.random()-.5)*2,(Math.random()-.5)*2,I.time,0)},update(I,N,L){let V=a.memory.grp,J=a.memory.water;L&&(L.motes.water=r.focus==="memory"?[V.position.x,V.position.y+J.y*V.scale.x,V.position.z,J.r*V.scale.x]:null),i.uTime.value=N,i.uFogC.value=st(.5,.0045,Math.pow(Te(r.islands,0,1),.35)),e&&e.update(I,N),Z(N)},dispose(){n.motes.water=null,e&&e.dispose(),e=null,gr(s)}};r.age=-1;function Z(I){let N=r.dissolve,L=r.morph,V=(pt,jt)=>Te((N-pt)/(jt-pt),0,1),J=N<=.14?0:N<.52?.8*V(.14,.52):.8+.2*V(.52,.78),rt=st(15.5,-2.5,V(0,.24));if(e&&(e.S.dissolve=J,e.S.dim=1-.62*V(.06,.5),e.scene.children[0].visible=!1,N>=.8)){let pt=e;e=null,s.remove(pt.scene),pt.dispose()}h.uniforms.uMix.value=V(.1,.55),_.uniforms.uK.value=V(.3,.8);let vt=Te(1-L*4,0,1)*(1-.86*r.cloud),Tt=e?V(.2,.5):1;for(let pt of[y,R])pt.uniforms.uY.value=rt,pt.uniforms.uIn.value=st(1,.22,V(.72,1)),pt.uniforms.uWarm.value=1-.75*Te(L*6,0,1);y.uniforms.uK.value=vt*(1-Tt)*.95,R.uniforms.uK.value=vt*Tt*.95,B.children[0].visible=Tt<1,B.children[1].visible=Tt>0,B.visible=vt>0&&N>0;let $=r.islands,it=$>.001,ht=Rc(Date.now()/1e3),ct=pt=>r.focus===pt?1:r.focus?.55:.85;for(let pt of fr){let jt=a[pt];jt.grp.visible=it,jt.uu.uL0.value.setScalar($*1.4).multiply(new O(.95,1,1.12))}let et=a.heal,at=r.breathOn?r.breath:.32+.12*Math.sin(I*.52),wt=$*ct("heal");et.uu.uL1.value.set(1.25,.98,.68).multiplyScalar((.3+2.1*at)*wt),et.halo.material.uniforms.uK.value=(.05+.24*at)*wt;let _t=a.memory;_t.uu.uL1.value.set(.62,.92,1.5).multiplyScalar(2.4*$*ct("memory")),_t.waterM.uniforms.uK.value=$*(r.focus==="memory"?1:.8),_t.waterM.uniforms.uAge.value=r.age;let Ut=a.future,qt=r.lamp*(.96+.04*Math.sin(I*3.3)*Math.sin(I*1.9)),D=(r.focus==="future"||r.lamp,0);Ut.lamp.visible=r.lampOn||r.lamp>0,Ut.uu.uL1.value.set(1.35,.92,.55).multiplyScalar(qt*$*.3),Ut.lampM.uniforms.uK.value=qt,Ut.h1.material.uniforms.uK.value=qt*.34,Ut.h2.material.uniforms.uK.value=qt*.55;let de=a.together,St=$*ct("together"),Nt=ht.phase==="in"?ht.t:ht.phase==="hold"?4+ht.t:6+ht.t;r.bt=ht,de.uu.uL1.value.set(1.2,.98,.72).multiplyScalar((.12+.62*ht.k)*St),de.ringM.uniforms.uPh.value=Nt,de.ringM.uniforms.uK.value=(.1+.14*ht.k)*St,de.halo.material.uniforms.uK.value=(.03+.15*ht.k)*St}return Z(0),H}var Ca,cc,wc,fr,On,zc,tx=ze(()=>{Ji(),_r(),Va(),Ad(),Ba(),Nc(),Id(),Ki(),Mn(),Ec(),Ca=yn.y+1.62,cc=[0,Ca,-6],wc={heal:{land:[-9.3,-1,-26,.8],port:[-2.3,3.4,-29,.66]},memory:{land:[-3.1,-2.7,-23.5,.8],port:[-2.35,-1.9,-25,.62]},future:{land:[3.9,.35,-30.5,.86],port:[2.75,-4.9,-26,.64]},together:{land:[8.9,-1.6,-25,.8],port:[2.35,.5,-26,.6]}},fr=["heal","memory","future","together"],On=(n,t,e,i,s=t,r=e,a=i+12)=>{let o=(l,c)=>{let h=wc[n][l];return c.map((u,d)=>h[d]+u*h[3])};return{land:{p:o("land",t),t:o("land",e),fov:i},port:{p:o("port",s),t:o("port",r),fov:a}}},zc={hallNear:Ga.near,back1:{land:{p:[0,2.6,-24],t:[0,4.2,-40],fov:48},port:{p:[0,2.6,-22],t:[0,4.6,-40],fov:60}},back:{land:{p:cc,t:[0,5.4,-30],fov:46},port:{p:[0,Ca,.5],t:[0,5.6,-30],fov:64}},over:{land:{p:cc,t:[0,1.1,-26],fov:42},port:{p:[0,Ca,-5],t:[0,.4,-26],fov:56}},heal:On("heal",[0,1.75,12.6],[0,3.35,0],44,[0,1.75,14.4],[0,2.9,0]),memory:On("memory",[0,2.55,6.2],[0,.1,-.5],44,[0,3.1,7.4],[0,-.35,0]),future:On("future",[.15,1.62,2.3],[0,1.02,-1.3],42,[.1,1.62,2.7],[0,.75,-1.3]),futureTurn:On("future",[.35,1.62,3.4],[3.6,1.3,6.4],46),futureWalk:On("future",[-.35,1.62,7],[-1.8,1.1,14],46),futureEnd:On("future",[-2.7,1.62,13.2],[-7,1.4,21],46),futureEnd2:On("future",[-3.1,1.62,13.9],[-9.5,1.4,12.5],46),futureBack:On("future",[-3.3,1.7,14.4],[0,1.25,-1.3],36,[-3.3,1.7,14.4],[0,.6,-1.3]),together:On("together",[0,1.7,8],[0,1.95,0],42,[0,1.75,9.6],[0,1.5,0])}});async function ex(){return $c}var dr=(n,t)=>String(n).replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e),Ot=n=>document.getElementById(n),Qt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},pc,cn=(pc=class{constructor(n){this.copy=n,this.speed=1,this.signal=null,this.primary=null,this.advance=null,this.reduced=!1,this.keyboard=!1,addEventListener("keydown",e=>{(e.key==="Tab"||e.key==="Enter")&&(this.keyboard=!0)},!0),addEventListener("pointerdown",()=>{this.keyboard=!1},!0),this.lines=Ot("lines"),this.acts=Ot("acts"),this.pins=Ot("pins"),this.panel=Ot("panel");let t=()=>document.body.classList.toggle("bare",!this.lines.childElementCount&&!this.acts.childElementCount);new MutationObserver(t).observe(Ot("talk"),{childList:!0,subtree:!0}),t(),this.panel.addEventListener("cancel",e=>{this.firm&&e.preventDefault()}),this.panel.addEventListener("click",e=>{e.target===this.panel&&!this.firm&&this.panel.close("dismiss")})}wait(n){let t=this.signal;return new Promise((e,i)=>{if(t&&t.aborted)return i(t.reason);let s=setTimeout(()=>{t&&t.removeEventListener("abort",r),e()},n*1e3/this.speed),r=()=>{clearTimeout(s),i(t.reason)};t&&t.addEventListener("abort",r,{once:!0})})}guard(n){let t=this.signal;return t?new Promise((e,i)=>{if(t.aborted)return i(t.reason);t.addEventListener("abort",()=>i(t.reason),{once:!0}),n.then(e,i)}):n}scene(n,t,e){document.body.dataset.scene=n,Ot("heading").textContent=t||this.copy.meta.title,Ot("alt").textContent=e||""}clear(){this.token={},this.lines.replaceChildren(),this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null,this.advance=null}clearActs(){this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null}async say(n,{delay:t=1.2,vars:e={},stay:i=!1,big:s=!1}={}){let r=this.token={},a=()=>this.token===r,o=this.lines,l=[...o.children];l.forEach(u=>{u.className="out"});let c=u=>Promise.race([this.wait(u),new Promise(d=>{this.advance=d})]);if(await this.wait(Math.max(l.length?.8:0,t)),!a())return;l.forEach(u=>u.remove());let h=null;for(let u=0;u<n.length;u++){let d=n[u],f=Qt("p",s||d.big?"big":"",dr(d.text,e));if(o.append(f),f.getBoundingClientRect(),f.classList.add("in"),await c(1.3+d.hold*.86),!a())return;if(d.keep&&u<n.length-1){h=f;continue}if(i&&u===n.length-1)return;for(let g of[h,f])g&&g.classList.replace("in","out");if(h=null,await this.wait(.85),!a())return;[...o.children].forEach(g=>g.classList.contains("out")&&g.remove())}this.advance=null}busy(){let n=document.activeElement;return!!(n&&n.closest&&n.closest("#bar, dialog"))}button({label:n,plain:t,cls:e}){let i=Qt("button",e||(t?"act plain":"act"),n);return i.type="button",i}ask(n,{delay:t=0,tap:e=!1,wrap:i,note:s}={}){return this.guard((async()=>(t&&await this.wait(t),this.acts.replaceChildren(),new Promise(r=>{let a=i?Qt("div",i):this.acts;i&&this.acts.append(a);let o=l=>{this.clearActs(),r(l)};if(n.forEach((l,c)=>{let h;l.hint?(h=Qt("button","path"),h.type="button",h.append(Qt("b","",l.label),Qt("span","",l.hint))):h=this.button(l),h.dataset.id=l.id,h.addEventListener("click",()=>o(l.id)),(l.outside?this.acts:a).append(h),c===0&&e&&(this.primary=()=>o(l.id))}),s){let l=Qt("p","note hints");for(let c of[].concat(s))l.append(Qt("span","",c));this.acts.append(l)}if(this.keyboard&&!this.busy()){let l=a.querySelector("button");l&&l.focus({preventScroll:!0})}})))())}write({label:n,placeholder:t,limit:e,submit:i,back:s,privacy:r}){return this.clearActs(),this.guard(new Promise(a=>{let o=Qt("form","field"),l="own-text",c=Qt("label","",n),h=document.createElement("textarea"),u=Qt("p","note"),d=Qt("span","",""),f=Qt("div","row"),g=Qt("button","",i),v=e>40;c.htmlFor=h.id=l,h.placeholder=t,h.autocomplete="off",h.spellcheck=!1,h.setAttribute("autocorrect","off"),h.rows=v?2:1,h.enterKeyHint=v?"enter":"done";let m=()=>[...h.value].length,p=()=>{d.textContent=m()>e?dr(this.copy.ui.charsOver,{n:m()-e}):dr(this.copy.ui.charsLeft,{n:e-m()}),h.style.height="auto",h.style.height=Math.min(h.scrollHeight,innerHeight*.3)+"px"},_=()=>{if(m()>200){let x=h.selectionStart;h.value=[...h.value].slice(0,200).join(""),h.setSelectionRange(x,x)}p()},M=!1;if(h.addEventListener("compositionstart",()=>{M=!0}),h.addEventListener("compositionend",()=>{M=!1,_()}),h.addEventListener("beforeinput",x=>{!M&&!x.isComposing&&x.data&&x.inputType==="insertText"&&h.selectionStart===h.selectionEnd&&m()>=200&&x.preventDefault()}),h.addEventListener("input",()=>{M?p():_()}),h.addEventListener("keydown",x=>{x.key==="Enter"&&!v&&!M&&!x.isComposing&&(x.preventDefault(),o.requestSubmit())}),u.append(Qt("span","",r||""),d),f.append(g),s){let x=this.button({label:s,plain:!0});x.addEventListener("click",()=>{h.value="",this.clearActs(),a(null)}),f.append(x)}o.append(c,h,u,Qt("p","note steady",this.copy.ui.fieldHelp),f),o.noValidate=!0,o.addEventListener("submit",x=>{if(x.preventDefault(),M)return;let C=h.value.trim();if(!C){u.firstChild.textContent=this.copy.ui.empty,h.focus();return}if([...C].length>e&&!Ud(C)){u.firstChild.textContent=dr(this.copy.ui.tooLong,{n:e}),h.focus();return}h.value="",this.clearActs(),a(C)}),this.acts.append(o),p(),this.busy()||h.focus({preventScroll:!0})}))}put(n){return this.acts.append(n),n}veil(n,t){return t&&document.documentElement.style.setProperty("--veil",t),document.body.classList.toggle("veiled",n),this.wait(1.45)}quiet(n){document.body.classList.toggle("quiet",n)}open(n,{firm:t=!1}={}){let e=this.panel,i=Ot("panel-body"),s=Ot("panel-foot");i.replaceChildren(),s.replaceChildren(),e.returnValue="",this.firm=t;let r=n(i,s,a=>e.close(a));return e.showModal?e.showModal():e.setAttribute("open",""),i.scrollTop=0,r&&r.focus({preventScroll:!0}),new Promise(a=>e.addEventListener("close",()=>a(e.returnValue),{once:!0}))}heading(n,t){let e=Qt("h2","",t);e.id="panel-title",n.append(e)}help(){let n=this.copy.help;return this.open((t,e,i)=>{this.heading(t,n.title);for(let r of[n.urgent,n.harm])r&&t.append(Qt("p","urgent",r));n.intro.forEach(r=>t.append(Qt("p","",r)));for(let r of n.lines){let a=Qt("div","phone"),o=Qt("div"),l=Qt("a","call",r.number);l.href=r.tel,l.setAttribute("aria-label",r.call),o.append(Qt("strong","",r.name),Qt("small","",r.by),...r.hours.map(c=>Qt("small","",c.replace(/–/g,"⁠–⁠"))),Qt("small","",r.cost)),a.append(o,l),t.append(a)}t.append(...[n.note,n.checkedNote].filter(Boolean).map(r=>Qt("p","note",r)));let s=this.button({label:n.close});return s.addEventListener("click",()=>i("ok")),e.append(s),s})}about(n){let t=this.copy.about;return this.open((e,i,s)=>{this.heading(e,t.title);for(let a of t.sections)e.append(Qt("h3","",a.heading)),a.body.forEach(o=>e.append(Qt("p","",o)));if(n){let a=this.button({label:this.copy.ui.textMode});a.dataset.id="text",a.addEventListener("click",()=>s("text")),i.append(a)}let r=this.button({label:t.close});return r.addEventListener("click",()=>s("ok")),i.append(r),r})}confirmExit(){let n=this.copy.ui;return this.open((t,e,i)=>{this.heading(t,n.exitTitle),t.append(Qt("p","",n.exitBody));for(let[s,r]of[["stay",n.exitStay],["paper",n.exitPaper],["leave",n.exitLeave]]){let a=this.button({label:r});a.dataset.id=s,a.addEventListener("click",()=>i(s)),e.append(a)}return e.firstChild})}safety(){let n=this.copy.safety;return this.open((t,e,i)=>{this.heading(t,n.title),n.lines.forEach(r=>t.append(Qt("p","",r))),t.append(Qt("p","urgent",n.urgent),Qt("p","",n.distance));let s=Qt("a","act callnow",n.call);s.href="tel:1925",s.dataset.id="call",e.append(s);for(let r of["more","leave","stay"]){let a=this.button({label:n[r]});a.dataset.id=r,a.addEventListener("click",()=>i(r)),e.append(a)}return s},{firm:!0})}},Zc(pc,"el",Qt),pc);Ba();Mn();Ec();var nx=class{constructor(n){this.canvas=n,n.hidden=!1,this.isStatic=!0,this.speed=1,this.time=0,this.walking=!1,this.look={},this.world=null,this.kind="gate",addEventListener("resize",()=>this.draw())}wait(n){return new Promise(t=>setTimeout(t,Math.min(n,2.5)*1e3/this.speed))}tween(n,t){return this.wait(n).then(()=>t(1,1))}setWorld(n){this.world=n}place(){}walk(){return this.wait(.8)}hold(){}resume(){}turn(){}finishTweens(){}step(){}show(n){this.kind=n,this.draw()}project(){return null}draw(){let n=this.canvas,t=Math.min(devicePixelRatio||1,2),e=n.clientWidth,i=n.clientHeight;if(!e)return;n.width=e*t,n.height=i*t;let s=n.getContext("2d");s.scale(t,t),s.lineJoin="round";let r=this.kind==="threshold"||this.kind==="islands";if(s.lineWidth=1,s.strokeStyle=r?"rgba(190,204,255,.42)":this.kind==="hall"?"rgba(236,214,180,.42)":"rgba(42,36,28,.5)",r){let h=Vn(5);for(let u=0;u<260;u++){s.fillStyle=`rgba(214,222,255,${.15+h()*.6})`;let d=.6+h()*1.2;s.fillRect(h()*e,h()*i,d,d)}}if(this.kind==="islands")return;let a=this.kind==="gate"||this.kind==="leave"?cd().map(h=>h.map(u=>[u[0],u[1]])):ld().filter(h=>h.every(u=>u[2]<-20)).map(h=>h.map(u=>{let d=-u[2]-4,f=26/d;return[u[0]*f,(u[1]-2)*f+1.6]})),o=this.kind!=="gate"&&this.kind!=="leave",l=Math.min(e/(o?25:23),i/(o?31:24)),c=i*.52;for(let h of a)s.beginPath(),h.forEach((u,d)=>{let f=e/2+u[0]*l,g=c-u[1]*l;d?s.lineTo(f,g):s.moveTo(f,g)}),s.stroke()}},hc=new Proxy({},{get:()=>({})}),uc={precinct:async n=>({S:{},cams:hc,setMood(){},lightIncense:()=>n.wait(1),showWord:()=>n.wait(1),openDoor:()=>n.wait(3),update(){}}),hall:async n=>({S:{},cams:hc,light:()=>n.wait(1),update(){}}),space:async n=>({S:{},cams:hc,anchor:()=>null,writeWater:()=>n.wait(2),drop(){},update(){}}),breathAt:Rc};Ec();Ba();Va();async function ix(n,{path:t,word:e,blank:i=!1,now:s=new Date}){let r=n.leave.paper,a=1080,o=1920,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d");try{await document.fonts.load('500 40px "Yishi Serif"',r.title)}catch{}let h=c.createLinearGradient(0,0,0,o);h.addColorStop(0,"#efeadf"),h.addColorStop(.55,"#e6dfd1"),h.addColorStop(1,"#d3c9b8"),c.fillStyle=h,c.fillRect(0,0,a,o);let u=c.createRadialGradient(a*.72,o*.6,40,a*.72,o*.6,760);u.addColorStop(0,"rgba(255,244,220,.75)"),u.addColorStop(1,"rgba(255,244,220,0)"),c.fillStyle=u,c.fillRect(0,0,a,o);let d=43,f=a/2,g=1560;c.lineJoin="round",c.lineCap="round";for(let V of cd())c.beginPath(),V.forEach((J,rt)=>{let vt=f+J[0]*d,Tt=g-J[1]*d;rt?c.lineTo(vt,Tt):c.moveTo(vt,Tt)}),c.strokeStyle="rgba(74,64,52,.52)",c.lineWidth=1.7,c.stroke();let v=c.createLinearGradient(0,1380,0,o);v.addColorStop(0,"rgba(218,208,190,0)"),v.addColorStop(.36,"rgba(218,208,190,.82)"),v.addColorStop(1,"rgba(208,197,178,.9)"),c.fillStyle=v,c.fillRect(0,1380,a,o-1380);let m="#2b251d",p="#5d5344",_=(V,J,rt,vt,Tt,$=1.22)=>{c.fillStyle=Tt,c.font=`500 ${vt}px ${Yi}`,c.textAlign="center",c.textBaseline="middle",[...V].forEach((it,ht)=>c.fillText(it,J,rt+ht*vt*$+vt/2))},M=n.incense.paths[t],x=e||r.noWord,C=[],T=[...x],A=8;for(let V=0;V<T.length;V+=A)C.push(T.slice(V,V+A).join(""));let P=e?T.length<=4?118:96:58;i||(_(r.wordLabel,902,176,34,p,1.35),C.forEach((V,J)=>_(V,782-J*P*1.35,170,P,e?m:p,1.16)));let w=i?890:782-(C.length-1)*P*1.35-P/2-92;M&&(_(r.pathLabel,w,176,34,p,1.35),_(M.name,w-84,172,74,m));let y=n.leave.closing[t]||n.leave.closing.will,R=y.split(/(?<=[，。])/).filter(Boolean);t&&R.forEach((V,J)=>_(V.replace(/[，。]/g,""),246-J*78,176,44,m,1.24)),c.textAlign="center",c.fillStyle=p,c.font=`500 34px ${Yi}`;let B=dr(r.dateFormat,{y:s.getFullYear(),m:s.getMonth()+1,d:s.getDate()});c.fillText(B,a/2,1668),c.fillStyle=m,c.font=`500 40px ${Yi}`,c.fillText(r.footer,a/2,1738),c.fillStyle=p,c.font=`500 30px ${Yi}`,c.fillText(r.help,a/2,1846);let k=930,H=1770,Z=66,I=150;c.fillStyle="#8b3b30",c.beginPath(),c.roundRect?c.roundRect(k-Z/2,H-I/2-20,Z,I,6):c.rect(k-Z/2,H-I/2-20,Z,I),c.fill(),c.fillStyle="#efe6d8",[...r.seal].forEach((V,J)=>Ua(c,V,k,H-I/2+6+J*46,42));let N=await new Promise((V,J)=>{try{l.toBlob(rt=>rt?V(rt):J(new Error("blob")),"image/png")}catch(rt){J(rt)}}),L=await new Promise(V=>{let J=new FileReader;J.onload=()=>V(J.result),J.onerror=()=>V(URL.createObjectURL(N)),J.readAsDataURL(N)});return{blob:N,url:L,text:[r.title,M&&`${r.pathLabel}：${M.name}`,!i&&`${r.wordLabel}：${x}`,B,t&&y,r.help].filter(Boolean).join("，")}}async function sx(n,t,e){try{let i=document.createElement("a");return"download"in i&&(i.href=t,i.download=e,document.body.append(i),i.click(),i.remove()),!1}catch{return!1}}var rx="杀殺伤傷结結离離开開遗遺书書没沒为為个個过過们們觉覺楼樓药藥绳繩准準备備会會让讓变變这這还還来來见見对對说說断斷烧燒亲親爱愛谁誰彻徹负負担擔轻輕灭滅撑撐坚堅继繼续續难難么麼从從头頭点點时時间間决決后後里裡裏裡桥橋轨軌车車条條写寫带帶几幾颗顆号號妈媽儿兒孙孫厌厭动動脱脫终終没沒痛痛价價当當无無与與给給应應该該醒醒养養马馬边邊远遠实實现現赶趕紧緊总總怎怎样樣连連进進阳陽台台扑撲贴貼买買卖賣储儲划劃剧劇飞飛坠墜腕腕咙嚨颈頸灵靈魂魂丧喪礼禮葬葬坟墳墓墓钱錢财財产產东東处處惩懲罚罰废廢圾圾垒壘赘贅拖拖油油瓶瓶钟鐘岁歲",Dd=new Map;{let n=[...rx];for(let t=0;t+1<n.length;t+=2)Dd.set(n[t],n[t+1])}var li="|";function ax(n){return[...String(n).normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\ufeff\ufe0e\ufe0fˉˊˇˋ˙]/g,"")].map(t=>Dd.get(t)||t).join("")}function Ju(n){return li+n.replace(/[^\p{L}\p{N}]+/gu,li)+li}function ju(n){return n.replace(/ㄒㄧㄤ|ㄒ(?=ㄙ|ㄏ)/g,"想").replace(/ㄅ(ㄨ)?(?=想|要|ㄧㄠ|活)/g,"不").replace(/ㄗ(ㄙ|ㄕ)ㄚ?|ㄗ殺|自ㄕㄚ?|自ㄙㄚ?|自鯊|自沙|自煞|紫砂|紫殺|字殺|自(s|sa|sha|4)(?![a-z0-9])/g,"自殺").replace(/ㄏㄨㄛ|(想|要|愛)ㄏ/g,(t,e)=>(e||"")+"活").replace(/ㄑ(ㄩ)?(?=ㄙ|死)/g,"去").replace(/亖/g,"死").replace(/(想|去)(要|去)?(4|四|屎|鼠|似|s|ㄙ)(?=了|掉|一|算|\||$)/g,"$1$2死").replace(/ㄙ(?=掉|了|一ㄙ|一死)/g,"死").replace(/(鯊|刀|ㄕㄚ)(了|死|掉)?(我)?自己/g,"殺自己")}var ox="你們|妳們|他們|她們|你|妳|您|他|她|牠|它|我|大家|媽媽|媽|爸爸|爸|阿公|阿嬤|阿媽|奶奶|爺爺|外婆|外公|家裡|老家|台灣|寶貝|寶寶|老婆|老公",Qu=[new RegExp(`想死(${ox})(了|啦|囉|嘍|惹|喔|哦|耶|呢|欸|的|\\||$)`,"g"),/(笑|累|熱|餓|冷|忙|煩|氣|嚇|癢|渴|睏|吵|醜|臭|酸|辣|鹹|甜|苦|貴|愛|美|帥|可愛|無聊|尷尬|緊張|擠|悶|窮|樂|羨慕|丟臉|糗|討厭|難吃|難看|塞|曬|凍|痛|撐|恨|怕|急|懶|睡|寵|閒|爽|好吃|好笑|香|冤|土|雷|擔心|打|卡|咬|吃|看|盯)死(?!自己|我自己|算了|就好)(我|你|妳|他|她|人|大家|寶寶|老娘|老子|誰)?(了|啦|囉|惹|喔|耶|欸|不)?/g,/(得|的|到)(快|快要|要)?死(要活|了|掉)?/g,/要死不活|要死要活|半死不活|死去活來|生死之交|出生入死|死馬當活馬|不見不散/g,/死(心|黨|角|線|結|路|胡同|當|機|守|命|忠|背|板|纏|對頭|海|刑|語|水|薪|豬|鴨|會|檔|巷|磕|盯|記|讀|讀書)/g,/(不要|不會|不能|不可以|不准|不該|不用|不許|別|沒有|沒|還沒|才沒|不是)(再)?死/g,/該死的(?!是我|人是我|人就是我)/g,/怎麼死的|撞牆期|救不活|養不活|種不活|不活(躍|潑|動|絡)|沒活力/g],dc="你|妳|您|他|她|牠|祂|爸爸|爸|媽媽|媽|阿公|阿嬤|阿媽|爺爺|奶奶|外公|外婆|哥哥|哥|姐姐|姊姊|姐|姊|弟弟|妹妹|老公|老婆|先生|太太|兒子|女兒|孩子|寶寶|貓|狗",lx=[/自殺|輕生|自盡|自縊|自裁|自刎|自戕|了斷(自己|生命|人生|一切|這一切|此生)|自我了斷|(了結|結束|放棄|終結)(掉)?(我|自己|我的|自己的|這個|這條|這|此)*(生命|性命|命|人生|一生|此生|餘生|一切|自己)|(人生|生命|一切|這一切)(都)?(結束|了結)(吧|算了|就好|掉)/,/(殺|殺了|殺死|殺掉|幹掉|弄死|解決|了結)(我)?自己|殺(了|死)我/,/(難過|痛苦|難受|絕望|崩潰|活|孤單|寂寞|累|痛)(得|的|到)(好|很|真的)?想(要|去)?死/,/(難過|痛苦|難受|絕望|崩潰)(得|的|到)(快|要|快要)死/,/(不想|不要|不願|不願意|不該|不配|不用|懶得|沒有?力氣|沒有?辦法|沒法|無法|不值得|沒資格|沒有資格)(再|要|繼續|這樣)*活(?!動|力|潑|絡|躍|頁|成|出|給|在(?!(這|這個|那個)?(世|人間|人世|地球)))/,/活(袂|未|不|沒|嘜)(落|下)去|活(夠|膩|煩|累|怕)了|(我)(真的|可能|大概|快|應該)?活不(了|久|過)/,/(毋|無|嘸|唔|袂|勿)(想|愛)?(欲|要|著)?(閣|擱|再)?活(?!動|力|潑|絡)|活(甲|著|咧)(真|好|很|太|足|實在)*(忝|累|艱苦|辛苦|痛苦|難|苦)/,/活(著|下去)(到底|究竟|真的|根本|也|好像|是|就)*(沒|沒有|毫無|有什麼|有何|有啥|為了|幹嘛|幹什麼|要幹|做什麼|多餘|浪費|折磨|好煩|沒用|沒差)/,/(沒有?|找不到|失去|毫無)(任何|什麼|一點)?(活|生存|活著|活下去|生命|人生)(下去)?的?(理由|意義|動力|意思|勇氣|慾望|欲望|希望)/,/(人生|生命|生活)(真的|已經|根本|好像|完全|就是)*(沒|沒有|毫無|失去)(了|任何|什麼)*(意義|意思|希望|指望)/,/撐不(下去|住)|不想(再)?撐|堅持不(下去|住)了/,/(想|不如|乾脆|讓我|打算|決定|準備|寧願|寧可)(就|去|要|直接|一個人|把|我|自己|好好)*(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|割|病|電|睡|喝|炸|溺)死(?!你|妳|他|她|它|牠|老|主管|同事|客|人|那|這|誰|蟑|蚊|螞)/,/(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|溺)死(我)?自己|(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|溺)死(算了|就好)/,/想不開|尋死|求死|一死了之|以死|死意|死念|一了百了|死一死|等死|找死的方法|死死(咧|欸|ㄟ|去|掉|較|算|好)|來去死|欲來死|規氣死|怎(麼|樣)(才能|才會|可以|能|去)?(死|走)(得)?(比較|最|才|不痛|不會痛|快|乾淨)|無痛(死|的死|離開)/,/(想|要|讓我|讓自己|我|自己|不如|乾脆|希望可以|希望能|如果能|如果可以)(就|去|直接|可以|能|能夠|永遠|徹底|安靜|安靜地|默默|默默地|慢慢|從這個世界|從世界上|從世上|這樣|立刻|馬上|現在就|好|真的|也|都|突然|不見|一起|跟著)*(消失|蒸發|不見)(?!的是|的東西)/,/消失(算了|就好|好了|吧|最好|掉算了)|人間蒸發|從(這個)?(世界|世界上|世上|人間|地球)(上)?消失/,/(沒有?|不要|不該|從沒|從來沒|從來沒有|不曾|不應該|別|當初不|當初沒)(有)?(被|把我)?(我)?(出生|生下來|生出來|生下我|生我|來到這(個)?(世界|世上|世間)|來到世上|存在過)|(我|想|就|要是|如果)(不|不要|不該|沒有|從不|根本不該|不應該)(要|再)?存在/,/(不想|不願)(要|再)*醒(來|過來|了)|(不要|不用|別|不必|永遠不|再也不|就不)(要|用|會|再|想)*醒(來|過來|了|$|\||就好)|(沒有?|別|不)(再)?醒(來|過來)(就好|多好|該多好|最好|也好)|醒不(來|過來)(就好|也好|了|最好)?|一睡不醒|長眠|(永遠|一直)(地)?睡(下去|著|過去)|睡(著|過去)(了)?就不/,/(想|要|求|可以|就能|能|早點|快點|只求|讓我|讓自己|是一種|才能|就是|得到|真正的|早日)(要|就|去|得到|真正|徹底|可以|快點|早點|求|個|一個)*解脫/,/(想|要|我|準備|決定|打算|不如|先|可以|讓我|好想|乾脆)(就|先|真的|自己|一個人|安靜地|安靜|早點|快點|永遠|還是|也|要|去|好好|默默|提早|提前)*(離開|告別|脫離|逃離|退出|登出)(了)?(這個|這)?(世界|人世|人間|世上|世間|塵世|地球|人生)/,/(跟|和|向|與)(這個)?世界(說)?(再見|道別|告別|掰掰)|(再見|永別|掰掰|別了)(了)?(這個|這)?(世界|人間|人生)|世界(再見|掰掰|永別)|登出(人生|地球|世界)|人生(登出|下線|重開|關機)|刪掉(我)?自己|投胎|重新投/,/跳(樓|橋|河|海|軌|捷運|火車|高鐵|崖|湖|水庫|窗)(?!遊戲|舞)|跳(了)?下去(?!玩|游|泳)|墜樓|(樓|橋|窗|陽台|頂樓|屋頂|懸崖|高處|高樓|上面).{0,6}(跳|摔|掉)(了)?下(?!來的)|燒(個|點)?炭|上吊|吊頸|吊(在|上)|割(腕|喉|脈|自己|手|開)|(劃|畫|切)(自己|手腕|手臂|手|大腿)(?!機)|自殘|自傷|切腹|臥軌|投(河|海|水|湖|江)|服毒|吞藥|吞(槍|刀片|玻璃)|農藥|巴拉刈|氰化|一氧化碳|(開|打開|放)瓦斯|喝(下|了)?(漂白水|鹽酸|清潔劑|通樂|毒藥|強酸)/,/(拿|用|找|買|一把)(了)?(起)?.{0,3}(刀|美工刀|刀片|剪刀|玻璃).{0,6}(割|劃|刺|捅|自己|手腕|手臂|身上)/,/(傷害|弄傷|弄痛|刺傷|割傷|懲罰|折磨|打|捶|揍|掐|燙|咬|捅|勒|毀掉|毀了)(我)?自己|讓自己(痛|流血|受傷|見血)|(頭|自己).{0,3}撞牆|流血.{0,5}(舒服|輕鬆|好過|安心|平靜)/,/(走進|走入|走到|走向|衝進|沉進|沉到)(大)?(海|湖|河|水)(裡|中|底|面)?(?!邊|灘|堤|產|鮮|岸)|衝(出|到|向|上)?(去)?(大)?(馬路|車道|車子|卡車|火車)|(站在|坐在|人在|爬上|爬到|走到|走上|上了|到了)(了|公司|學校|醫院|家裡|大樓|我家|的)*(頂樓|天台|樓頂|女兒牆|欄杆外|橋邊|橋上|軌道)(?!曬|收|澆|種|看|吹|抽|烤|吃|拍|乘|的(花|菜|風|咖啡|餐廳|衣))/,/(吞|吃|嗑|灌|喝)(了|下|掉|光|完)*(一整|整|一大|一|好多|很多|一堆|大量|過量|全部|所有|太多|好幾|幾十|幾百|一百|五十|三十|二十)(瓶|罐|盒|排|包|把|堆|顆|粒|片|的|多)*(安眠)?(藥|普拿疼|止痛藥|史蒂諾斯|助眠)/,/(藥|安眠藥|普拿疼)(全部|全|都|通通|整瓶|整罐|一次|一口氣)+(吃|吞|嗑|灌)(?!完了(要|該|去|記得)?(回診|領|拿|看))|(把)(所有|全部|整瓶|整罐|剩下|剩下的)(的)?(安眠)?藥.{0,4}(吃|吞|嗑|灌)|(存|囤|藏|準備|收集|留)(了|夠|好|著)*(很多|好多|一堆|夠多|足夠|一整瓶|幾十顆)?(的)?(安眠藥|藥)(?!盒|袋|局|師|膏|單|水)/,/(買|準備|綁|掛|找|打)(了|好|到)*(一條|一捆|條)?(童軍)?(繩子|繩索|麻繩|繩結)|(繩子|繩索|麻繩)(都|也|已經)*(準備|買|綁|掛|打)(?!好的|的)/,/遺書|遺言|遺囑|永別|訣別|來生|來世|下輩子|下一世(?!代)|(最後|臨終)的(話|信|留言|道別|告別|遺)|最後一(封信|次(跟|和|向)?.{0,5}(再見|道別|告別|說話))|(我的|自己的)(葬禮|喪禮|告別式|骨灰|墓|後事|墓碑|遺照|遺物)|交代(好)?(了)?後事|後事(都|也|已經)*(交代|準備|安排)好/,/我(要是|如果|若|哪天|真的|就這樣|不小心|突然|早就|先|現在|明天|今天|今晚)*(死|走|不在|消失|離開)(了|掉|去|後|之後|以後|的話)+.{0,14}(照顧|保重|難過|找我|想我|勿念|忘記我|忘了我|有人|誰會|會不會|就好|比較好|輕鬆|幫我|替我|好好|不用|怎麼辦|不會|會好)/,/(如果|要是|若|等|假如|哪天|萬一)我(真的|就這樣|突然|不小心)?(死|不在)(了|掉|後|之後|以後|去)?|我(死|不在世)(了|掉|後|之後|以後|去)/,/(不要|別|不用|不必)(再|來)*(救我|找我(?!麻煩|聊|吃|玩|幫|去)|等我了|為我(難過|哭|傷心|流淚))|(幫|替|代)我(好好)?照顧(好)?(我的|我|他|她|牠|家|爸|媽|貓|狗|小孩|孩子|女兒|兒子|弟|妹|哥|姐|姊|阿)|(我)?(要)?先走一步|對不起.{0,8}(先走|走了|離開了|不能再陪|沒辦法(再)?陪|撐不|不孝)|(先走|走了|離開了|不能再陪|沒辦法再陪).{0,8}對不起|(再見|掰掰|永別)了?(大家|各位|所有人|我愛的人)|(大家|各位)(再見|永別|掰掰|保重)/,/(日子|地點|方法|方式|工具|炭|遺書|時辰)(都|也|已經|我)*(選|想|準備|決定|安排|買|挑|看|訂|找)好|(一切|全部|什麼)(都|也|已經)*(準備|安排|交代|決定|處理)好(了)?(?!吃|喝|的(行李|便當))|(今天|今晚|今夜|明天|明晚|後天|這週|週末|月底|過完年|生日)(以後|之後|過後|過了|過完|一過|的時候)?(我)?就(不在|不會在|沒有我|看不到我|解脫|去死|結束自己)|(這|今天|今晚|明天)(就)?是(我)?(的)?(人生|生命|活著)?(的)?最後一(天|晚|夜)(\||$|了|活)/,/想著(要)?死|死(亡)?的念頭|滿腦子(都是|都)?(想)?死|(一直|每天|常常|老是|總是|整天|天天).{0,3}想(著|到)?死|為(什麼|何|了什麼)(我|人|自己)?(還|要|得|會|非得|一定)*活(?!動|潑)|為(什麼|何)(當初|當年|要|還要|會)*(把我)?生(下)?(我|出來|下來)|(想|就)(這樣|就這樣|直接|一直)*睡死|比死(還|更|了|較)/,/(讓|把|想|該|希望|快點|趕快)(這|這個|這些|我的)*(一切|全部|人生)(都|就|該|也|快點|趕快)*結束|(這一切|一切|全部)(都|就|也)*(該|要|想|快)?結束(了|吧|掉)|(今天|今晚|今夜|明天|明晚|這週|下週|週末|月底|月初|過完年)就(要|會|可以|能)?(結束|了結)(了|吧|掉|它)?(\||$)/,/(陽台|窗邊|窗台|窗戶|頂樓|樓上|橋上|高處|天橋|懸崖).{0,4}(往|向)下(看|望)|想(要|就|直接|往下)*跳(\||$|了|下(?!水|池))|(往下|樓下).{0,3}跳|手(腕|臂)(上)?.{0,6}(一道|幾道|傷口|疤|痕|刀)|(劃|割)(了|下|上)?(好)?(幾|一|兩|三|很多|無數|多)刀|想(要)?(看到|看)?(自己)?流血/,/藥(都|也|已經|全)*(準備|存|囤|買|數)(好|夠|齊)|安眠藥.{0,6}(一次|全部|全|一起|吃光|吞)|瓦斯.{0,3}開(著|了)?.{0,2}(就好|睡|吧|算了)|(想|直接|不如|乾脆|希望|最好|讓我)(就|要|開車|騎車|直接|去|讓|我)*(被)?(車|車子|卡車|火車|公車|大車)?(撞(上去|過去|死|下去|車|飛|一撞)|撞(\||$)|輾)|被(車|車子|卡車|火車|公車)(撞|輾)(死|到)?(就好|算了|就解脫|也好)/,/(不能|沒辦法|無法|沒機會|不會)(再|繼續)*(陪|看著|照顧)(你|妳|他|她|大家|孩子|家人|爸|媽|小孩|女兒|兒子)(們)?.{0,6}了|(這|今天|今晚)(應該|可能|大概)?(就)?是(我)?(的)?最後一次(?!.{0,4}(班|課|考|賽|會|展|特價|優惠))|最後(想|要|再)+(跟|和|對|向)?.{0,6}(說|道)(聲|一聲|句)?(謝謝|對不起|再見|抱歉|我愛)|東西(都|全|全部|已經)*(送人|送給|分給|送掉|送完)|受益人/,/(可以|能|能夠|要是|如果|希望)(我|自己)?(可以|能)?(就|都)?不(曾)?存在|(不想|不要|不用|無法|沒辦法|沒力氣|不能)(再|這樣|活著|人生)*(繼續|努力活|走下去|過下去)(了|下去|活|走|過|\||$)|活(咧|著|甲).{0,4}(無|沒)(意思|意義|路用)|(不想|不要|不願)(再|繼續)*麻煩(到)?(大家|家人|別人|你們|任何人|爸媽|他們|其他人)/,/(把|讓)自己.{0,3}不見|拿(起|著|了|出|又)*(美工)?刀(出來|了|在手|對著|抵)|(開始|想|又)(要|開始|去)*割(了|\||$)|(手上|手臂|腿上|身上|手腕).{0,5}(新的傷|傷痕|刀痕|割痕)|(想|要|晚上|半夜)(去|到|走去|走到).{0,2}(橋上|橋邊)|(準備|決定)(好)?(了)?(要)?(走|離開)了|(決定|想|選)好(了)?.{0,4}(今天|今晚|今夜|明天|明晚)(了|\||$)|(過|剩|再).{0,4}(天|週|小時|晚).{0,2}就.{0,2}解脫/,/(跟|和|向|對)(大家|你們|家人|所有人|各位|全世界)(說|道)?(一聲|聲)?(再見|掰掰|告別|道別|永別)|(幫|替|代)我(養|顧|帶大)|(密碼|帳號|提款卡|存摺).{0,6}(寫在|寫好|留在|留給|放在|交代)|不是(你|妳|你們|妳們|大家|任何人)的錯|我的?存在(本身|就|都|只|根本|是|沒|會|讓)/,new RegExp(`(等我|很快|馬上|就快|快要|再等).{0,8}(來|去|過去|下去|上去)陪(${dc})|(很快|馬上|就快|快要)(就)?(會|要|能|可以)?(來|去|過去|下去|上去)(找|見)(${dc})(了|\\||$)`),new RegExp(`(想|要|決定|準備|不如|讓我)(就|早點|快點|直接|趕快|一個人)*(去|來|下去|上去|過去)+(找|陪|見|跟著?)(我|我的|我們)?(${dc})(們)?(了|吧|就好|算了|好了)*(\\||$)`),/(想|很快|就|要)(能|可以|會|去)*(跟|和|與).{0,5}(重逢|團聚|相聚)(?!.{0,6}(過年|除夕|中秋|吃|餐))/,/(準備好|決定好|想好|安排好|交代好|都好了|決定)(了)?.{0,6}(就|要|可以|想)+(走|離開|上路|動手|了結|結束)(了|吧|\||$)|(^|\||我|好了)(今天|今晚|今夜|明天|明晚|這週|月底)就(要|會|可以)?(走|離開|上路|動手)(了|吧|\||$)|(受夠|厭倦|撐夠|累了|夠了|沒力氣)(了|這一切)?.{0,5}(想|要|該)(走|離開|結束|放棄)(了|吧|\||$)|(想|要|該)(走|離開|結束)了.{0,4}(受夠|厭倦|累了|夠了)/,/(不|沒|再也)(會|再|可能|用)*(有)(我的)?(明天|明年|未來)(了|\||$)|(等|撐|活|過|熬|挨)不(到|了|過)(明天|明年|天亮|今晚|今夜|這個月|年底|過年|下個月)|行屍走肉|活死人|活得(好|很|真|太|像|跟|不像|這麼|那麼|有夠|超|個|一隻|條)*(累|苦|痛苦|辛苦|煎熬|狼狽|失敗|卑微|多餘|沒意思|沒意義|鬼|死人|垃圾|廢物|狗)|(想|要|不如|去)(去)?(die|end|zs)(?![a-z])|kill(掉)?自己/,/(沒有?|了無|無)(任何|什麼)?牽掛|(停止|不要|不想)(再)?呼吸|心(臟|跳).{0,6}(停|不要跳)|被救(回來|活|起來)?|(把|這條|一條).{0,3}命(還|給)|(沒有?|找不到)(任何|什麼)?(理由|力氣|必要|動力)(再)?留(下|在)|(關掉|關閉|刪掉|刪除)(我)?自己|把自己(關掉|刪掉)|活著.{0,4}(坐牢|受罪|地獄|受苦|贖罪)|希望.{0,6}車.{0,5}(不要停|撞|沒看到我|不要煞)|(幫我|請|替我|記得).{0,3}(跟|告訴|和).{0,8}我(很|一直|永遠|都)?愛(你|妳|他|她|大家)|時間到了.{0,3}(該|要)走|再見.{0,4}(謝謝|感謝).{0,6}照顧|(謝謝|感謝).{0,8}照顧.{0,6}(再見|走了|永別)|休息.{0,4}永遠|永遠.{0,3}休息|(想|要|我)(就|去|也|快)*(回|回到|回去)天(上|堂)|等我.{0,8}就(過去|下去|上去)(了|\||$)/,/(沒有?|少|沒)(了)?我(這個人)?(，)?(你們|妳們|他們|她們|大家|家人|家裡|爸媽|爸爸|媽媽|孩子|小孩|世界|這個家|這個世界|所有人|別人|全家|他|她|你|妳|也|會|應該|可能|就|反而|才|都|是不是|真的|一定|日子|生活|地球|的話|還是|好像|大概|搞不好|說不定)*(會|能|可以|比較|更|還|才|過得|活得|照樣|一樣|過)+(得)?(好|輕鬆|開心|快樂|幸福|沒差|沒關係|轉|省事|自在|順利|過)/,/我(不在|走|死|消失|離開)(了)?.{0,8}(會|能|可以|比較|更|過得|才|就)+(好|輕鬆|開心|快樂|幸福|省事|鬆一口氣|解脫)|(沒有?|少了?)我(也)?(沒差|沒關係|無所謂|沒人|不會有人)/,/我(就|只|根本|真的|好像|一直|永遠|覺得|也|是不是|都)*是(個|大家的|家裡的|家人的|你們的|妳們的|別人的|所有人的|爸媽的|他們的|他的|她的|你的|孩子的|多餘的)*(負擔|累贅|拖油瓶|包袱|廢物|廢人|垃圾|麻煩|多餘|錯誤)|(拖累|連累)(大家|家人|你們|所有人|爸媽|全家|別人|他們|孩子|家裡|了|你|他|她|任何人)|(不想|不要)(再|成為|當|是)*(拖累|連累|別人的負擔|大家的負擔|家人的負擔|負擔)|(沒人|沒有人|誰會|不會有人|有誰會?)(真的|會)*(在乎|在意|需要|發現|想念|記得|愛)(過)?我|(世界|這世界|大家|你們|他們|這個家)(也|根本|都)*不(再)?需要我|多我一個|少我一個|(沒有?|少)(了)?我(就好|就沒事|最好|更好|也好|多好)/,/(不想|不要|不用|不敢)(再)?(看到|看見|有|過|等到|迎接|撐到|活到)明天|沒有明天|明天(不要|別|永遠別|永遠不要)(再)?來|看不(到|見)(明天|未來|希望|盡頭)|(受夠|厭倦|討厭)(了)?(這個|這)?(人生|世界|活著|自己活)|(想|要|我)(就|去|也|快點|早點|好|變成|當|做|上)*(去天堂|上天堂|當天使|變天使|當星星|變星星|去天上|去另一個世界|去那個世界|見上帝|見閻羅王|找閻羅王)|(想|要|決定|準備|不如|讓我)(就|也|早點|快點|直接|一起|好|好想|下去|過去|上去|去)*(去|下去|過去|上去|跟著?)(陪|找|跟)?(你|妳|他|她|祂)(們)?(一起)?(走|了|吧|就好|算了)?(\||$)/,/不想(要|再|繼續)*存在(?!感)|活著(只是|就只是|就是|不過是)?(在)?(拖時間|等死|撐時間|硬撐)|(睡著|睡去|閉上眼)(就|之後|以後)?(能|可以)?結束|讓(這)?一切(都|就|通通)*(停|結束)/,/撐到(今天|今晚|這裡|明天|這禮拜)(就|也就)?(好|為止|夠)|(整理|收拾|交代|安排)(好|完)了.{0,4}(可以|能|就能|準備)(安心)?(走|離開)了|白(養|疼|生)(了)?(我|你們養)|(我)?(已經)?(決定|想好)了.{0,3}(不用|不要|別)(再)?勸/,/手(上|腕|臂)*(又|再)多了?(好)?(幾|一|兩|二|三)(條|道|痕)|(信|話)(都|已經)?(寫好|留好).{0,4}(放|留|藏)在|寫好(了)?(信|紙條).{0,4}(放|留|藏)|頂樓.{0,3}(風|很高|好高|邊緣|圍牆)/,/想(要)?(安靜|安靜地|默默|默默地|悄悄|悄悄地)(的)?(離開|走|消失)|每(一)?天(都|都是|都像)+(煎熬|折磨|地獄)|(我)?(好像|感覺|覺得)(自己)?(早就|已經)死了|(拜託|求你|求求你|請)?讓我走(吧|了|$)|不想再(這麼|那麼)?(痛|痛苦|受苦)了/,/(人生|生命|一生)(就)?到此為止|沒(有)?(什麼|任何)?(好|值得)?(我)?(留戀|眷戀)(的)?|(替|幫|代)我(跟|向|和).{0,5}說(聲)?(對不起|抱歉|再見)/],td=[/(想|要|欲|不如|乾脆|寧願|寧可|讓我|給我|決定|打算|準備|願意|快點|早點|趕快|趕緊|早日|何時|什麼時候|怎麼|如何|怎樣|可以|能不能|能|等著|只想|去|應該|值得|還是)(就|再|去|要|就是|快點|早點|趕快|直接|一起|馬上|現在|這樣|安靜|安靜地|默默|自己|一個人|真的|很|好|也|都|還是|到|才|會|可以|能|來|先|乾脆|慢慢|立刻|不如|欲|閣|找|個|地方|靜靜地|平靜地|偷偷|安靜的)*死/,/^我?(真的|感覺|覺得|好像|已經|就)*(我)?(真的)?快(要)?死(了|掉)?$/,/死(了|掉|去)?(就好|算了|也好|好了|吧|比較好|比較快|較快活|較輕鬆|會不會比較|是不是比較|就沒事|就不(用|會|痛|累)|就解脫|(也|就|都)*(沒有?人|不會有人|沒差|無所謂|沒關係|不會怎樣|不可惜)|誰會|會有人)/,/(藥|樓|幾|多少|多久|多高|怎樣).{0,8}會死/,/我(就|真的|早就|才|本來就|活該|最)*(是)?(該|活該|應該|早該)死|該死的(人)?(就)?是我/],cx=[/^(我)?(真的|好|就|只|很)*想(要)?(結束|離開|走)(了|掉|吧|它|大家|所有人|這裡|這一切)*$/,/^(那|好了|好啦|掰掰|再見|媽|爸|大家)*我(要|先|就|真的|該)*走了$/,/^我?(真的|好|也|已經|現在|就|只)*(很)?想(要)?放棄(了|一切|全部|算了)*$/,/^(我)?(不行|沒救|完)了我?(不行|沒救|完)?了?$/,/^救(救)?我(吧)?$/,/^(死|去死|想死|好想死)$/],hx=/木炭|買炭|(買|準備)(了|好|到)*(一包|包|一袋|袋|些)?(的)?炭/,ux=/烤|露營|燒肉|中秋|除濕|除臭|竹炭|素描|畫/,dx=[/\bsuicid|\bkill(ing)? my ?self\b|\bkill me\b|\bkms\b|\bkys\b|\bunaliv|\bsewer ?slide\b|\b(want|wanna|need|ready|going|gonna)( to)? end it\b|\bend(ing)? (it all|my (own )?life|everything|things|myself|it (tonight|today|now|soon))\b|\b(take|taking|took) my (own )?life\b|\bself ?harm|\b(hurt|hurting|harm|harming|cut|cutting|hang|hanging|shoot|drown|starve|punish|punishing) my ?self\b|\bslit my\b|\bover ?dos(e|ing)\b|\bjump(ing)? (off|in front)\b/,/\b(want|wanna|wanted|wants|going|gonna|ready|wish|about|rather|better|hope|deserve|need|trying|try|like|plan|planning)( to| i| i could| i can| i would| i will| just| to just| off| if i| me to)* (die|be dead|dead|be gone|disappear|vanish|not exist|not be here|stop existing|sleep forever)\b(?! (laughing|hard|for (it|this|that|you|chocolate|coffee)))/,/\bwish i (was|were|had|wasnt|werent|hadnt|didnt|never|could just)( never| not)*( been)? ?(dead|gone|born|exist(ed)?|here|alive|disappear)\b|\bnever (been )?born\b|\b(dont|do not|didnt|not|no longer|cant|cannot|never)( really| even)? (want|wanna|wanting)( to)? (live|be alive|be here|exist|wake up|go on|keep going|continue|do this anymore)\b/,/\b(cant|can not|cannot)( do| take| go| keep| live| handle)+( this| it| on| going| like this)*( any ?more| any longer)\b|\b(cant|cannot|can not) go on\b|\bno (reason|point|purpose)( to| in| for)*( live| living| being alive| life| going on)\b|\bnothing( left)? to live for\b|\b(tired|sick|done) (of|with) (living|life|being alive|existing)\b|\bnot worth (living|it anymore)\b|\blife (isnt|is not|has no) (worth|meaning)/,/\bbetter (off )?(dead|without me|if i (was|were|died|wasnt|werent))\b|\bno ?one (would|will) (care|notice|miss me)\b|\b(im|i am|being|just) (a|such a|only a)? ?burden\b|\bgood ?bye (world|everyone|cruel|forever|all|my)\b|\bmy last (day|night|words|note|goodbye|letter)\b|\bfinal goodbye\b|\b(dont|do not|not) deserve (to live|life|to be here|to exist)\b|\bhope i (dont|never|do not|wont) wake\b|\bdone with (everything|life|living|this world|it all|being here)\b|\bnever wake up\b|\bnot wake up\b|\bi( just| really| only)* want (it|this|everything|the pain) to (end|stop)\b|\bi (will|ll|might|could|should) (die|be dead|kill)\b/];function Ud(n){let t=ax(n);if(!t.trim())return!1;let e=t.replace(/['’`´]/g,"").replace(/([a-z])[1!|](?=[a-z])/g,"$1i").replace(/([a-z])3(?=[a-z])/g,"$1e").replace(/([a-z])0(?=[a-z])/g,"$1o").replace(/([a-z])[@4](?=[a-z])/g,"$1a").replace(/([a-z])[*_](?=[a-z])/g,"$1i").replace(/[^a-z]+/g," ").trim(),i=e.replace(/\b([a-z]) (?=[a-z]\b)/g,"$1");if(dx.some(c=>c.test(e)||c.test(i))||/suicid|killmyself|(want|wanna|want2)(to)?die(?!t)/.test(e.replace(/ /g,"")))return!0;let s=ju(Ju(t)),r=ju(Ju(t).split(li).join("")),a=li+r+li,o=lx.filter(c=>c.test(r)||c.test(s));if(o.length&&!(o.every(c=>c.source.startsWith("(準備好|決定好"))&&/行李|車票|機票|飛機|高鐵|旅行|旅館|出國|出差|搬家|公司|工作|離職|老闆|上班|下班|會議|展|教室/.test(r))||/(我|想|要).{0,10}不(會|想|要|打算)?(再)?回來(了|\||$)/.test(a)&&!/他|她|你|妳|牠|爸|媽/.test(r)||cx.some(c=>c.test(r))||/(想|要)(就)?(去|跟)?(陪|找)/.test(r)&&/走了|過世|天上|不在了|離開了|往生|去世|那邊/.test(r)&&!/(陪|找)(.{0,4})(吃|散步|看醫生|回診|買|玩|聊)/.test(r)||hx.test(r)&&!ux.test(r))return!0;let l=s.replace(/覺得|值得|記得|捨得/g,c=>c[0]);for(let c of Qu)l=l.replace(c,li);return!!(td.some(c=>c.test(l.split(li).join("")===r?r:l))||/想\|+死|不\|+想\|*活|去\|+死/.test(s)&&td[0].test(Qu.reduce((c,h)=>c.replace(h,li),a)))}var Ra=new URLSearchParams(location.search),Sc=!1,Ls=["gate","incense","hall","threshold","islands","leave"],Ns=class{constructor(n){this.to=n}},Bt,q,W,vr=fx(),Na=new AbortController,Lt=null,kn="",Ds=!1,Wa=null,Pa=!1,me=Oc();function Oc(){return{path:null,word:"",burned:!1,visited:new Set,care:!1,noWrite:!1}}function fx(){return{unlock:async()=>!1,setScene(){},cue(){},setMuted(){},muted:!0}}var Fe=(n,t)=>{try{vr.cue(n,t)}catch{}},vn=(n,t)=>{try{vr.setScene(n,t)}catch{}},px=()=>{if(Sc&&Ra.has("nogl"))return!1;try{if(typeof WebAssembly!="object"||typeof DecompressionStream!="function")return!1;let n=document.createElement("canvas"),t=n.getContext("webgl2");if(!t)return!1;let e=t.getExtension("WEBGL_lose_context");return e&&e.loseContext(),!0}catch{return!1}};async function mx(){let n=setTimeout(()=>{Ot("wait").textContent=Bt?Bt.ui.loadingSlow:"網路有點慢，廟還在路上。"},9e3);try{Bt=await ex(),q=new cn(Bt),document.title=Bt.meta.title,Ot("wait").textContent=Bt.ui.loading,_x();let t=matchMedia("(prefers-reduced-motion: reduce)").matches;if(q.reduced=t,Promise.resolve().then(()=>(Iv(),yd)).then(i=>{vr=i.createAudio()}).catch(()=>{}),px())try{let[{Stage:i},s,r,a]=await Promise.all([Promise.resolve().then(()=>(Uv(),Sd)),Promise.resolve().then(()=>(Jv(),Cd)),Promise.resolve().then(()=>(Id(),Pd)),Promise.resolve().then(()=>(tx(),Ld))]);W=new i(Ot("stage"),{reduced:t,coarse:matchMedia("(pointer: coarse)").matches,onLost:()=>{W.isStatic||Fd()}}),Wa={precinct:o=>s.createPrecinct(W,Bt,o),hall:()=>r.createHall(W,Bt),space:o=>a.createSpace(W,Bt,o)},await oi("precinct",{mood:"dawn"}),W.place(Lt.cams.far),(window.requestIdleCallback||setTimeout)(()=>Ka().then(()=>di("hall.yspk")).then(()=>di("islands.yspk")).catch(()=>{}))}catch(i){console.warn(i),W=null}W||Nd();try{await Promise.race([document.fonts.load('500 20px "Yishi Serif"',Bt.meta.title),new Promise(i=>setTimeout(i,2500))])}catch{}clearTimeout(n),document.body.classList.remove("loading"),Mx();let e=Sc&&Ls.includes(Ra.get("scene"))?Ra.get("scene"):"gate";Sc&&Ra.has("hold")||await zd(e)}catch(t){console.error(t),clearTimeout(n),gx()}}function gx(){document.body.classList.add("loading");let n=Ot("wait"),t=Bt&&Bt.ui;n.style.pointerEvents="auto",n.textContent=(t?t.loadError:"廟沒有載進來。")+" ";let e=cn.el("button","act",t?t.reload:"重新載入這一頁");e.type="button",e.addEventListener("click",()=>location.reload()),n.append(document.createElement("br"),e)}function Nd(){document.body.classList.add("text"),Ot("stage").hidden=!0,W=new nx(Ot("plain")),Lt=null,kn="",Wa={precinct:()=>uc.precinct(W),hall:()=>uc.hall(W),space:()=>uc.space(W)}}function Fd(){if(W&&W.isStatic)return;let n=document.body.dataset.scene;W.finishTweens(),W.frozen=!0,W.setWorld(null);try{W.r.dispose(),W.r.forceContextLoss()}catch{}Nd(),vx(),Tc(Ls.includes(n)?n:"gate")}function vx(){Lt={S:{},cams:{}},kn=""}async function oi(n,t={}){let e=await Wa[n](t);return Lt=e,kn=n,W.setWorld(e),e}async function zd(n){if(Pa)return;Pa=!0;let t=Ls.indexOf(n);for(;t>=0&&t<Ls.length;){let e=Ls[t];Na=new AbortController,q.signal=Na.signal,Pi=null,q.clear(),q.quiet(!1),W.motes&&(W.motes.calm=me.care?1:0),W.orbit&&(W.orbit=null),Ot("skip").hidden=e==="leave",Ot("exit").hidden=!1;try{W.isStatic&&W.show(e),await za[e](),t++,Ds=!0}catch(i){if(!(i instanceof Ns))throw i;Ds=!1,W.finishTweens(),W.walkState=null,W.lift=0,t=i.to==="next"?t+1:Ls.indexOf(i.to)}}Pa=!1}var Tc=n=>Na.abort(new Ns(n)),be=n=>q.guard(n),Ee=(n,t,e)=>{W.motes&&W.motes.to(n,t,e)},pr=()=>({onStep:n=>{n%2===0&&Fe("step")}}),Od=()=>matchMedia("(pointer: coarse)").matches?Bt.ui.moveTouch:Bt.ui.moveKey,xr=Symbol("heavy");async function Fa(n){let t=await q.write(n);if(t===null||!Ud(t))return t;for(me.care=!0,document.body.classList.add("care"),W.motes&&(W.motes.calm=1),q.say([],{delay:0}).catch(()=>{});;){let e=await be(q.safety());if(e==="more"){await be(q.help());continue}if(e==="leave")throw Hd(!0),new Ns("none");if(e==="stay")break}return await q.say(Bt.safety.after.map(e=>({text:e,hold:4.5})),{delay:.6}),xr}async function lr(n,t,e={}){return q.say(n,{stay:!0,...e.say}).catch(()=>{}),q.ask(t,{delay:2.6,...e})}var ed=(n,t)=>W.isStatic?Promise.resolve():Promise.race([be(W.wait(n)),q.wait(t)]),za={async gate(){let n=Bt.gate;(kn!=="precinct"||Lt.S.door>0)&&(await q.veil(!0),await oi("precinct",{mood:"dawn"})),q.scene("gate",n.title,n.alt),W.place(Lt.cams.far),Ee("gate",4),await q.veil(!1).catch(()=>{});let t=cn.el,e=q.lines;e.replaceChildren();for(let[s,r]of[["",n.subtitle],["small",n.duration]]){let a=t("p",s,r);e.append(a),a.getBoundingClientRect(),a.classList.add("in")}W.isStatic&&!Vd&&Bt.ui.noWebgl.forEach(s=>{let r=t("p","small in",s.text);e.append(r)}),Ot("skip").hidden=!0;let i=await q.ask([{id:"sound",label:n.enterWithSound},{id:"silent",label:n.enterSilent,plain:!0},{id:"about",label:Bt.ui.about,plain:!0}],{delay:.6,note:n.soundNote});if(Ot("skip").hidden=!1,i==="about")return await Bd(),za.gate();vn("gate",5),kc(i==="sound"),await lr(n.lines,[{id:"walk",label:Od()}],{tap:!0,delay:4,note:W.isStatic?null:q.reduced?[Bt.ui.motionReduced,Bt.ui.look]:[Bt.ui.moveHold,Bt.ui.look]}),await be(W.walk([Lt.cams.mid,Lt.cams.door],15,pr())),await q.ask([{id:"knock",label:n.action}],{tap:!0,delay:.5}),q.say(n.opening,{delay:1.4}).catch(()=>{}),Fe("door"),W.wait(1).then(()=>W.walk([Lt.cams.open],5.5,{bob:0})).catch(()=>{}),await be(Lt.openDoor(W)),await q.wait(1.2),await q.ask([{id:"in",label:n.next}],{tap:!0}),q.say([],{delay:0}).catch(()=>{}),vn("incense",6),Ee("court",9),await be(W.walk([Lt.cams.inside,Lt.cams.burner],13,pr()))},async incense(){let n=Bt.incense;(!Ds||kn!=="precinct")&&(await q.veil(!0),kn!=="precinct"&&await oi("precinct",{mood:"dawn"}),Object.assign(Lt.S,{door:1,bloom:1,settle:1}),W.place(Lt.cams.burner),q.veil(!1).catch(()=>{})),q.scene("incense",n.choosePath,n.alt),vn("incense",4),me.burned=!1,Ee("court",6),me.path=await lr(n.lines,["body","mind","will"].map(s=>({id:s,label:n.paths[s].name,hint:n.paths[s].hint})),{wrap:"paths",delay:3});let t=n.paths[me.path];be(W.walk([Lt.cams.close],6,{bob:.6})).catch(()=>{}),await lr([{text:t.chosen,hold:3}],[{id:"light",label:n.action}],{tap:!0,delay:2.4}),Fe("match"),await q.wait(1.1),Fe("incense"),me.burned=!0,Lt.lightIncense(W),await q.say(n.lit);let e=null,i=!1;for(;!e;){q.say([{text:n.chooseWord,hold:60}],{delay:.2,stay:!0}).catch(()=>{});let s=await q.ask([...t.words.map((r,a)=>({id:"w"+a,label:r})),i?{id:"go",label:n.next,outside:!0}:{id:"own",label:n.own.open,plain:!0,outside:!0}],{wrap:"words",delay:.8});if(s==="go")break;e=s==="own"?await Fa({...n.own,privacy:n.privacy}):t.words[+s.slice(1)],e===xr&&(e=null,i=!0)}if(!e)return q.say([],{delay:0}).catch(()=>{}),nd();me.word=e,Fe("light"),Lt.showWord(e,W),W.isStatic?await q.say(n.seen,{vars:{word:e},delay:.6}):(q.lines.replaceChildren(),Ot("alt").textContent=e,await q.wait(4.2),await q.say(n.seen.slice(1),{delay:0})),await q.ask([{id:"go",label:n.next}],{tap:!0}),await nd()},async hall(){let n=Bt.hall;await q.veil(!0,"#0d0b09"),q.clear(),q.scene("hall",n.choose,n.alt),vn("hall",5),document.body.classList.remove("over"),W.isStatic&&W.show("hall"),await oi("hall"),Ee("shaft",9),W.place(Lt.cams.outside),q.veil(!1).catch(()=>{}),!W.isStatic&&!q.reduced&&W.tween(7,(s,r)=>{W.lift=.17*Math.exp(-Math.pow((r-.42)/.11,2))}).then(()=>{W.lift=0}),Fe("wood"),await be(W.walk([Lt.cams.seat],8.5,{bob:.8,...pr()}));let t=!1,e=!1;for(;!t;){let s=await lr(e?[]:n.lines,[{id:"read",label:n.action},...e?[]:[{id:"own",label:n.own.open}],{id:"silent",label:n.silent,plain:!0}],{delay:e?.6:3});if(q.say([],{delay:0}).catch(()=>{}),s==="own"){let r=await Fa(n.own);if(r===xr){e=!0;continue}r===null?await id(n):(Fe("wood"),await q.say([{text:r,hold:7}]))}else s==="read"?await id(n):await q.wait(5);t=!0}Fe("light");let i=Lt.light(W,1,9);W.walk([Lt.cams.near],11,{bob:.35}).catch(()=>{}),Ee("shaft",1),await q.wait(2.5),Ee("seat",7,{arc:.45}),be(i).catch(()=>{}),await q.wait(2.5),await q.say(n.response),await q.wait(1.5),Ee("shaft",9,{arc:.5}),await q.ask([{id:"on",label:n.next}],{tap:!0})},async threshold(){let n=Bt.threshold;if(q.scene("threshold",n.action,n.alt),(!Ds||kn!=="hall")&&(await q.veil(!0),await oi("hall"),Lt.S.light=1,Ee("shaft",3),W.place(Lt.cams.near),q.veil(!1).catch(()=>{})),vn("threshold",6),Fe("dissolve"),W.isStatic)await oi("space");else{let l=Lt;W.world=null;let c=await Wa.space({hall:l});Lt=c,kn="space",W.setWorld(c)}let t=Lt.S,e=Lt.cams,i=0,s=W.tween(18,(l,c)=>{t.dissolve=Math.max(t.dissolve,c)}),r=async(l=14)=>{Ee("temple",l,{byY:[0,12.5],arc:.24}),await W.tween(l,(c,h)=>{t.cloud=Math.max(t.cloud,Math.max(0,h-.4)/.6)})},a=0;if(W.wait(2.5).then(()=>{a||(a=1,r())}),q.reduced?W.wait(6).then(()=>W.cut(()=>W.place(e.back))):W.walk([e.back1,e.back],19,{bob:.25}).then(()=>{i=1}),W.isStatic||W.wait(19.5).then(()=>{W.world===Lt&&!W.orbit&&a<2&&W.circle([0,4.4,-34.5])}),q.say(n.lines,{stay:!0}).catch(()=>{}),await ed(20,45),await q.ask([{id:"on",label:n.action}],{tap:!0,delay:W.isStatic?2.6:0,note:W.isStatic?null:Bt.ui.look}),a=2,t.dissolve<1){let l=t.dissolve;await be(W.tween(4*(1-l)+.4,c=>{t.dissolve=Math.max(t.dissolve,l+(1-l)*c)}))}q.clear(),vn("islands",9),Fe("light"),be(s).catch(()=>{}),Ee("stars",6,{arc:1.3}),W.orbit&&W.uncircle(5).catch(()=>{}),!i&&!q.reduced&&!W.isStatic&&(W.walkState=null,W.keys=[sd(),sd()],W.s=0),await be(W.tween(5.4,(l,c)=>{t.morph=.3*c})),W.walk([e.over],q.reduced?1:12,{bob:0}).catch(()=>{}),Ee("isles",10,{arc:1.1});let o=W.tween(11,(l,c)=>{t.morph=.3+.7*c,t.islands=Math.max(0,(c-.62)/.38)**1.6});await be(o)},async islands(){let n=Bt.islands;q.scene("islands",n.choose,n.alt),vn("islands",5),(!Ds||kn!=="space")&&(await q.veil(!0,"#04050e"),await oi("space",{}),W.place(Lt.cams.over),q.veil(!1).catch(()=>{})),Ee("isles",6),Object.assign(Lt.S,{dissolve:1,morph:1,islands:1,cloud:1,focus:null,lamp:0,lampOn:!1});let t=!0;for(;;){q.scene("islands",n.choose,n.alt),Ot("skip").hidden=!1,document.body.classList.add("over");let e;try{e=await xx(n,t)}finally{document.body.classList.remove("over")}if(t=!1,e==="next")return;let i=n[e];q.scene("islands",i.name,i.hint),Lt.S.focus=e,Ee(e==="future"&&!Lt.S.lampOn?"stars":e,6.5,{arc:.8}),await be(W.walk([Lt.cams[e]],7.5,{bob:0}));let s=await yx[e](i,n);me.visited.add(e),Lt.S.focus=null,Lt.S.breathOn=0,Ee("isles",6,{arc:.8}),s!=="next"&&await be(W.walk([Lt.cams.over],6.5,{bob:0}))}},async leave(){let n=Bt.leave,t=Bt.ui;await q.veil(!0,"#0b0d14"),q.clear(),vn("leave",6),W.isStatic&&W.show("leave"),await oi("precinct",{mood:"morning"}),q.scene("leave",n.action,n.alt),W.place(Lt.cams.leaveMid);let e=Lt.S;e.haze=1,e.morning=0,W.motes&&(W.motes.set("stars"),Ee("gateCloud",6.5,{arc:.9})),W.wait(8).then(()=>(W.tween(7.5,s=>{e.haze=1-s}),W.tween(12,s=>{e.morning=s}),W.wait(6.5))).then(()=>{W.world===Lt&&Ee("gate",8,{arc:.5})}),q.veil(!1).catch(()=>{}),W.walk([Lt.cams.leaveFar],24,{bob:.3}).catch(()=>{});let i=[...n.lines,...me.burned?n.withIncense:[]];if(await ed(13,30),await lr(i,[{id:"sit",label:n.silence.open},{id:"paper",label:n.silence.skip}],{delay:1.8})==="sit"){q.clear(),q.quiet(!0),vn("silence",3);let s=q.wait(30),r=q.ask([{id:"stop",label:n.silence.stop,plain:!0}],{delay:8}),a=await Promise.race([s.then(()=>"full"),r]);q.quiet(!1),q.clear(),vn("leave",4),a==="full"&&(Fe("bell"),await q.say(n.silence.done,{delay:.6})),await q.ask([{id:"paper",label:n.action}],{tap:!0})}await kd(n,t)}};async function nd(){Ee("drift",7),await be(W.walk([Lt.cams.around,Lt.cams.steps],12,pr())),await q.ask([{id:"enter",label:Bt.hall.enter}],{tap:!0})}async function id(n){let t=n.prayers[me.path||"mind"];await q.say(t,{delay:1.6})}function sd(){let n=W.pose(),t={p:n.p,t:n.t,fov:n.fov};return{land:t,port:t}}async function xx(n,t){let e=["heal","memory","future","together"];return t&&q.say(n.lines,{delay:.8}).catch(()=>{}),q.guard((async()=>(await q.wait(t?2.2:.3),new Promise(i=>{let s=l=>{q.clear(),Pi=null,i(l)},r=!W.isStatic,a=r?Ot("pins"):q.put(cn.el("div","paths"));r||(a.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))");let o=e.map(l=>{let c=cn.el("button",r?"pin":"path");return c.type="button",c.dataset.id=l,c.setAttribute("aria-label",`${n[l].name}，${n[l].hint}，${n[l].duration}${me.visited.has(l)?"，"+n.visited:""}`),c.append(cn.el("b","",n[l].name),cn.el("span","",me.visited.has(l)?n.visited:me.noWrite&&l==="memory"?"":n[l].hint)),c.addEventListener("click",()=>s(l)),a.append(c),c});if(r&&(Pi=()=>e.forEach((l,c)=>{let h=W.project(...Lt.anchor(l)),u=o[c],d=u.offsetWidth/2+8,f=u.offsetHeight;u.style.left=Math.max(d,Math.min(W.w-d,h.x))+"px",u.style.top=Math.max(60,Math.min(W.h-f-(me.visited.size?92:20),h.y))+"px"}),Pi()),me.visited.size){let l=q.button({label:n.next});l.dataset.id="next",l.addEventListener("click",()=>s("next")),q.put(l)}})))())}var Pi=null,fc=(n,t,e="again")=>q.ask([{id:"back",label:t.back},{id:"again",label:n[e],plain:!0}],{delay:.4}),rd=()=>{q.lines.replaceChildren();let n=cn.el("p","in","");return n.id="breath",n.setAttribute("aria-live","off"),q.lines.append(n),n},yx={async heal(n,t){for(await q.say(n.lines,{delay:.6});;){let e=rd(),i=Lt.S,s=!1;i.breathOn=1;let r=q.ask([{id:"back",label:t.back,plain:!0}],{delay:6}).then(()=>{s=!0});for(let a=0;a<6&&!s;a++)for(let[o,l,c,h]of[["in",4,0,1],["hold",2,1,1],["out",6,1,0]]){if(s)break;e.textContent=a===5&&o==="in"?`${n.breath.last}　${n.breath.in}`:n.breath[o],o!=="hold"&&Fe(o==="in"?"breathIn":"breathOut"),W.isStatic||W.tween(l,u=>{i.breath=c+(h-c)*u}),await Promise.race([q.wait(l),r])}if(s||(q.clear(),await q.say(n.done,{delay:.8}),await fc(n,t)==="back"))return}},async memory(n,t){if(me.noWrite)return ad(t);for(await q.say(n.lines,{delay:.6});;){q.lines.replaceChildren();let e=await Fa({...n,back:t.back});if(e===null)return;if(e===xr)return me.noWrite=!0,ad(t);Fe("water");let i=Lt.writeWater(e,W);if(W.isStatic&&await q.say([{text:e,hold:4}]),await be(i),await q.say(n.done,{delay:.2}),Ee("memory",7),await fc(n,t)==="back")return}},async future(n,t){let e=Lt.S,i=Lt.cams;for(me.noWrite||await q.say(n.lines,{delay:.6});;){q.lines.replaceChildren();let s=me.noWrite?"":await Fa({...n,back:t.back});if(s===null||(s===xr&&(me.noWrite=!0,s=""),Fe("lamp"),e.lampOn=!0,Ee("future",5.5,{arc:.55}),be(W.wait(.8)).then(()=>W.tween(3.5,r=>{e.lamp=r})).catch(()=>{}),s?await q.say([{text:s,hold:3.5}],{delay:1.2}):await q.wait(4),await q.ask([{id:"walk",label:n.walk}],{tap:!0}),await be(W.walk([i.futureTurn,i.futureWalk,i.futureEnd],15,{...pr(),bob:.8})),q.say(me.noWrite?n.done.slice(0,2):n.done,{delay:.2}).catch(()=>{}),await be(W.walk([i.futureEnd2,i.futureBack],7,{bob:0})),await q.wait(9),await fc(n,t)==="back"))return;e.lamp=0,e.lampOn=!1,Ee("stars",4),q.clear(),await be(W.walk([i.futureWalk2||i.future],7,{bob:.5}))}},async together(n,t){q.say(n.lines,{delay:.6}).then(()=>{i&&(e=rd())}).catch(()=>{});let e=null,i=!0,s="",r=setInterval(()=>{let a=Rc(Date.now()/1e3);e&&e.isConnected&&a.phase!==s&&(e.textContent=n.breath[s=a.phase])},80);try{for(;;)if(await q.ask([{id:"back",label:t.back,plain:!0}],{delay:8,note:n.note})==="back"){i=!1,clearInterval(r),q.lines.replaceChildren(),await q.say([{...n.done[0],hold:3.2}],{delay:.3});return}}finally{i=!1,clearInterval(r)}}};async function ad(n){let t=setInterval(()=>{Lt&&Lt.drop&&(Lt.drop(W),Fe("water"))},9e3/q.speed);try{Lt.drop(W),Fe("water"),await q.ask([{id:"back",label:n.back}],{delay:1.5})}finally{clearInterval(t)}}async function kd(n,t){q.clear(),Fe("paper");let e=new Date,i=await be(ix(Bt,{path:me.path,word:me.word,blank:me.care&&!me.word,now:e})),s=cn.el("div","sheet"),r=new Image,a=cn.el("p","note",n.saveNote),o=cn.el("div","row"),l=q.button({label:n.save}),c=q.button({label:n.again,plain:!0});r.src=i.url,r.alt=`${n.paper.alt}。${i.text}`,a.setAttribute("role","status"),a.style.margin="0",o.append(l,c),s.append(r,o,a),Ot("skip").hidden=!0,q.put(s);let h=u=>String(u).padStart(2,"0");l.addEventListener("click",async()=>{let u=await sx(i.blob,i.url,`意識廟-${e.getFullYear()}${h(e.getMonth()+1)}${h(e.getDate())}.png`);a.textContent=u?n.saved:n.saveFallback,u&&Fe("paper")}),q.say(n.end,{delay:2}).catch(()=>{});try{await be(new Promise(u=>c.addEventListener("click",u)))}finally{i.url.startsWith("blob:")&&URL.revokeObjectURL(i.url)}throw me=Oc(),document.body.classList.remove("care"),new Ns("gate")}async function kc(n){if(n){let e=!1;try{e=await vr.unlock()}catch{e=!1}e===!1&&(n=!1)}try{vr.setMuted(!n)}catch{}let t=Ot("sound");t.dataset.on=String(n),t.setAttribute("aria-label",n?Bt.ui.soundOff:Bt.ui.soundOn),t.title=t.getAttribute("aria-label")}function _x(){let n=Bt.ui;Ot("skip").textContent=n.skip,Ot("exit").textContent=n.exit,Ot("help").textContent=n.help,Ot("about").textContent=n.about,Ot("about").classList.add("top"),Ot("sound").setAttribute("aria-label",n.soundOn),Ot("sound").title=n.soundOn,Ot("skip").addEventListener("click",()=>Tc("next")),Ot("help").addEventListener("click",()=>q.help()),Ot("about").addEventListener("click",Bd),Ot("sound").addEventListener("click",()=>kc(Ot("sound").dataset.on!=="true")),Ot("exit").addEventListener("click",async()=>{let t=await q.confirmExit();t==="paper"?(Ac=!0,Tc("leave")):t==="leave"&&Hd()})}async function Bd(){await q.about(!W.isStatic)==="text"&&(Vd=!0,Fd())}var Vd=!1,Ac=!1;{let n=za.leave;za.leave=async()=>{if(!Ac)return n();Ac=!1,await q.veil(!0,"#d9cfbf"),q.clear(),vn("leave",4),W.isStatic&&W.show("leave"),await oi("precinct",{mood:"morning"}),q.scene("leave",Bt.leave.action,Bt.leave.alt),W.place(Lt.cams.leaveFar),Ee("gate",5),q.veil(!1).catch(()=>{}),await kd(Bt.leave,Bt.ui)}}async function Hd(n){me=Oc(),document.body.classList.remove("care"),vn(null,2.5),setTimeout(()=>{document.body.classList.contains("left")&&kc(!1)},2600),q.signal=null,Na.abort(new Ns("none")),await new Promise(i=>setTimeout(i,60)),q.signal=null,q.clear(),await q.veil(!0,"#16140f"),W.setWorld(null),Lt=null,kn="";for(let i of["skip","exit"])Ot(i).hidden=!0;Ot("heading").textContent=Bt.meta.title,Ot("alt").textContent="",document.body.classList.add("left");let t=cn.el("p","in",n?Bt.safety.urgent:Bt.ui.exited);if(q.lines.append(t),n){let i=cn.el("a","act callnow",Bt.safety.call);i.href="tel:1925",q.put(i),document.body.classList.add("care")}let e=q.button({label:Bt.leave.again,plain:!0});q.put(e),Ot("ui").style.zIndex=4,e.addEventListener("click",()=>{document.body.classList.remove("left","care"),Ot("ui").style.zIndex="",Ds=!1,Pa=!1,zd("gate")})}function Mx(){let n=[Ot("stage"),Ot("plain")],t=null,e=0,i=0,s=0,r=0,a=0,o=!1,l=0;for(let g of n){g.addEventListener("pointerdown",m=>{if(t===null){t=m.pointerId,e=s=m.clientX,i=r=m.clientY,a=performance.now(),o=!1;try{g.setPointerCapture(t)}catch{}l=setTimeout(()=>{W.orbit||(!o&&W.walking?W.hold(!0):!o&&q.primary&&!W.walking&&(q.primary(),W.held=!0,setTimeout(()=>W.walkState&&W.held&&W.hold(!0),60)))},380)}}),g.addEventListener("pointermove",m=>{if(W.motes&&W.motes.point(m.clientX/innerWidth*2-1,1-m.clientY/innerHeight*2),m.pointerId!==t)return;let p=m.clientX-e,_=m.clientY-i;e=m.clientX,i=m.clientY,!o&&Math.hypot(e-s,i-r)>9&&(o=!0,W.held||clearTimeout(l)),o&&W.turn(-p*.0032,_*.0026)});let v=m=>{if(m.pointerId!==t)return;t=null,clearTimeout(l);let p=performance.now()-a<380&&!o;if(W.held){W.hold(!1);return}p&&m.type==="pointerup"&&!W.orbit&&c()};g.addEventListener("pointerup",v),g.addEventListener("pointercancel",v)}let c=()=>{if(W.walking)return W.resume();if(q.primary)return q.primary();q.advance&&q.advance()};addEventListener("keydown",g=>{if(Ot("panel").open)return;let v=document.activeElement,m=v&&/^(INPUT|TEXTAREA)$/.test(v.tagName),p=v&&/^(BUTTON|A)$/.test(v.tagName);if(m)return;if(g.code==="Space"&&!p){if(g.preventDefault(),g.repeat){W.walking&&!W.held&&W.hold(!0);return}c()}let _={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[g.key];_&&(W.turn(..._),g.preventDefault())}),addEventListener("keyup",g=>{g.code==="Space"&&W.held&&W.hold(!1)}),addEventListener("resize",()=>requestAnimationFrame(()=>Pi&&Pi()));let h=null,u=()=>{let g=W.walkState,v=g&&!g.auto&&!W.held&&g.v<.2;v&&!h&&!q.acts.childElementCount?(h=q.put(q.button({label:Od()})),h.dataset.id="resume",h.addEventListener("click",()=>W.resume())):!v&&h&&(h.remove(),h=null)},d=0,f=g=>{if(u(),W.motes){let v=document.body.classList;W.motes.text=[v.contains("bare")?0:1,v.contains("over")&&q.lines.childElementCount?1:0]}Pi&&g-d>90&&(d=g,Pi()),requestAnimationFrame(f)};requestAnimationFrame(f)}addEventListener("unhandledrejection",n=>{n.reason instanceof Ns&&n.preventDefault()});mx();
