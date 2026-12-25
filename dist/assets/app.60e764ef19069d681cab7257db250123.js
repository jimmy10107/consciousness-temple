var If=Object.defineProperty;var Lf=(n,t,e)=>t in n?If(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var fh=(n,t,e)=>Lf(n,typeof t!="symbol"?t+"":t,e);var ph={status:"final",format:{line:"lines、prayers、opening、lit、seen、response、done、end 都是陣列，一個物件一行：{ text, hold, keep }。hold 是整行完全出現之後停留的秒數，不含淡入淡出。keep 為 true 時，這一行留著等下一行出現，兩行一起退場。不理會 keep、一次只放一行，也能正常閱讀。",replace:"{word}、{n}、{y}、{m}、{d} 是要代換的位置，代換後一律用 textContent。",alt:"alt 給讀螢幕的人，也給沒有立體畫面的版本當成這一場的說明。"},meta:{title:"意識廟",search:"意識廟是一座在瀏覽器裡走的廟。清晨，沒有人，從山門、香爐走到主殿，再到四座安靜的小島，走完大約十分鐘。不收費，不算命，寫的字不會送出去。"},gate:{title:"意識廟",subtitle:"清晨，一座沒有人的廟",duration:"走完大約十分鐘，隨時可以離開",enterWithSound:"開著聲音走進去",enterSilent:"關掉聲音走進去",soundNote:"裡面有很慢的曲子。聽不到的話，把手機聲音開大一點。",plaque:"意識廟",couplet:{right:"廟不在形",left:"有念則起"},lines:[{text:"石階是濕的，昨晚起過霧。",hold:4.5},{text:"這裡不用拜，也不用求。",hold:4.5,keep:!0},{text:"門沒有鎖。",hold:4}],action:"敲門環，把門打開",opening:[{text:"門有點重，等它一下。",hold:4}],next:"走進前埕",alt:"清晨的山門。屋脊兩端翹起，門關著，石階上有霧。"},incense:{lines:[{text:"爐裡的灰是昨天的。",hold:4},{text:"身、心、意，今天先顧哪一個？",hold:5}],choosePath:"今天先顧哪一個？",paths:{body:{name:"身",hint:"痠的、緊的、睡不好的",chosen:"好，先顧身體。",words:["肩膀","胃","藥袋","咬緊的牙","乾掉的眼睛","站了一天的腳","冰的手","躺下還醒著","還沒吃的早餐"]},mind:{name:"心",hint:"掛著的人，沒講完的話",chosen:"好，先顧心裡的事。",words:["還沒回的訊息","留下來的外套","吵到一半的架","一個人的晚餐","刪不掉的照片","說了沒事的那天","那聲對不起","委屈","想念"]},will:{name:"意",hint:"明天的事，還沒定的事",chosen:"好，先顧還沒定的事。",words:["明天的會議","房租","待辦清單","寫一半的辭呈","答應別人的事","停在第一頁的書","沒拆的紙箱","要不要搬回家","空著的週末"]}},action:"劃火柴，點一炷香",lit:[{text:"火著了，煙慢慢直起來。",hold:4.5}],chooseWord:"哪一個比較靠近你現在？",own:{open:"都不像，我自己寫",label:"自己寫，8 個字以內",placeholder:"例如：陽台那盆花",limit:8,submit:"用我寫的這幾個字",back:"回去看那九個"},privacy:"寫的字只在這個畫面，不會送出去",seen:[{text:"{word}",hold:3.5,keep:!0},{text:"放在爐前了。",hold:4}],next:"往主殿走",alt:"前埕中間有一座銅香爐，後面是主殿。天還是灰的。"},hall:{enter:"跨過門檻，走進主殿",lines:[{text:"正中間的座是空的。",hold:4.5},{text:"可以想著一個人，也可以不想。",hold:5}],choose:"要讀一段，還是自己寫？",action:"讀寫好的這一段",prayers:{body:[{text:"今天這個身體，走到這裡了。",hold:5.5},{text:"有痠的地方，也有睡不著的晚上。",hold:6},{text:"沒有人要它馬上好起來。",hold:5},{text:"願它累了，有地方可以靠。",hold:5.5,keep:!0},{text:"渴了，手邊有一杯溫水。",hold:5.5},{text:"夜裡醒來，聽得見自己的呼吸。",hold:6},{text:"天亮以前，先這樣就好。",hold:5.5}],mind:[{text:"心裡有一個人，或一件事。",hold:5.5},{text:"講得出來的，就在這裡講。",hold:5.5,keep:!0},{text:"講不出來的，放著也可以。",hold:5.5},{text:"想念的時候，就讓它想念。",hold:5.5},{text:"還在生氣，也先坐一下。",hold:5.5},{text:"今天不用把它想通。",hold:5},{text:"外面的天色，自己會亮。",hold:5.5}],will:[{text:"有些事想了很久，還沒有決定。",hold:6},{text:"明天要見的人，明天再見。",hold:5.5},{text:"答應過的，來不及的，先擱門口。",hold:6},{text:"願手邊的事，一次只來一件。",hold:5.5},{text:"路上想停，就停一下。",hold:5},{text:"燈不用全開，看得到腳邊就夠。",hold:6},{text:"其他的，等天亮了再說。",hold:5.5}]},own:{open:"寫我自己的話",label:"寫你想說的，60 個字以內",placeholder:"一句也可以，不通順也可以",limit:60,submit:"把這段話放到座前",back:"不寫了，讀寫好的那段",privacy:"寫的字只在這個畫面，不會送出去"},silent:"不讀也不寫，站一下",response:[{text:"光落在座上了。",hold:5},{text:"可以再站一會兒。",hold:5}],next:"往殿後走",plaque:"萬法歸心",alt:"主殿裡面。木柱很高，供桌後面有一個空的座，光從上面下來。"},threshold:{lines:[{text:"屋頂慢慢變薄。",hold:4.5},{text:"牆退開，剩下幾條線。",hold:4.5},{text:"腳下還是穩的。",hold:4.5,keep:!0},{text:"再往前，是夜裡。",hold:4.5}],action:"繼續往前走",alt:"屋頂和牆變成線，線變成光點，灰色慢慢變成深藍。"},islands:{lines:[{text:"這裡很暗，也很安靜。",hold:4.5},{text:"遠處浮著四座小島。",hold:4,keep:!0},{text:"去一座就夠，想多走也可以。",hold:5}],choose:"想去哪一座？",visited:"去過了",back:"回到四座小島",next:"離開小島，走回清晨",heal:{name:"療癒",hint:"跟著一團光，呼吸六次",duration:"約 75 秒",action:"過去，跟著光呼吸",lines:[{text:"光變大，吸氣。光變小，吐氣。",hold:5.5},{text:"跟不上就照自己的，頭暈就停。",hold:5.5}],breath:{in:"吸",hold:"停",out:"吐",last:"最後一次"},done:[{text:"六次都過去了。",hold:4,keep:!0},{text:"光還會亮一會兒。",hold:5}],again:"再呼吸六次"},memory:{name:"記憶",hint:"把一件事寫在水面上",duration:"約 60 秒",action:"過去，在水面上寫字",lines:[{text:"想到什麼，就寫在水面上。",hold:5},{text:"字會自己散開，沉下去。",hold:5}],label:"寫一件事，40 個字以內",placeholder:"例如：那年冬天的車站",limit:40,submit:"把字放到水面上",privacy:"這裡不存檔，字散了就沒有了",done:[{text:"字沉下去了。",hold:4.5,keep:!0},{text:"那件事還在你那裡。",hold:6}],again:"再寫一件事"},future:{name:"未來",hint:"在遠處放一盞燈",duration:"約 60 秒",action:"過去，點一盞燈",lines:[{text:"前面有塊石頭，剛好放一盞燈。",hold:5},{text:"寫一件小事，小到今天做得完。",hold:5.5}],label:"寫一件小事，20 個字以內",placeholder:"例如：把杯子洗起來",limit:20,submit:"把燈放在石頭上",privacy:"寫的字只在這個畫面，不會送出去",walk:"往回走幾步",done:[{text:"走遠了，回頭看。",hold:4.5},{text:"燈還亮著。",hold:5,keep:!0},{text:"不急，今天先放著也可以。",hold:5.5}],again:"再放一盞燈"},together:{name:"集體",hint:"跟世界時間同一個拍子",duration:"約 60 秒，想多久都行",action:"過去，跟著這個拍子",lines:[{text:"這團光每 12 秒呼吸一次。",hold:5},{text:"拍子照世界時間走，沒有連線。",hold:5.5},{text:"誰在哪裡打開，都是同一拍。",hold:5.5},{text:"現在有沒有別人，這裡不知道。",hold:6}],breath:{in:"吸",hold:"停",out:"吐"},note:"裝置的時鐘準，拍子才會對上",done:[{text:"拍子會一直在。",hold:5.5}],again:"再待一會兒"},alt:"很暗的空間，遠處有星光，水面上浮著四座小島。"},leave:{lines:[{text:"天比剛才亮了一點。",hold:4.5,keep:!0},{text:"石階乾了一半。",hold:5}],silence:{open:"坐 30 秒，什麼都不做",skip:"不坐了，直接拿紙",stop:"先起來",done:[{text:"三十秒到了。",hold:4}]},action:"看今天的紙",closing:{body:"水在手邊，累了就靠一下。",mind:"心裡那件事，今天有位子坐。",will:"燈照到腳邊，今天走到這裡。"},paper:{title:"意識廟",seal:"意識廟",pathLabel:"今天顧的",wordLabel:"帶來的",noWord:"沒有寫，也可以",help:"想找人說話，打 1925，每天 24 小時",footer:"廟不在形，有念則起",alt:"今天的紙：課題、心念、日期和一句話",dateFormat:"{y} 年 {m} 月 {d} 日"},save:"把這張紙存成圖片",saved:"存好了",saveFallback:"手機長按這張圖片，電腦按右鍵，就能存下來",saveNote:"圖片只存在你的手機或電腦裡",end:[{text:"門沒有鎖，走的時候不用關。",hold:6}],again:"走出廟門",alt:"回到山門外。天比來的時候亮，霧薄了。",withIncense:[{text:"爐裡那炷香，還剩一小截。",hold:5}]},ui:{skip:"跳過這一段",exit:"直接離開",exitTitle:"現在就走嗎？",exitBody:"離開以後，寫過的字會消失。",exitLeave:"離開這裡",exitPaper:"拿今天的紙再走",exitStay:"留下來，繼續走",exited:"你已經離開了，這一頁可以關掉。",soundOn:"打開聲音",soundOff:"關掉聲音",help:"需要有人說話",about:"這是什麼地方",close:"關起來，回到廟裡",moveTouch:"點一下，往前走",moveHold:"按住，慢慢往前走",moveKey:"按空白鍵，往前走",look:"拖著畫面，可以看看四周",continue:"看下一行",loading:"天快亮了，等一下。",loadingSlow:"網路有點慢，廟還在路上。",loadError:"廟沒有載進來。",reload:"重新載入這一頁",noWebgl:[{text:"這台裝置畫不出立體的廟。",hold:4.5,keep:!0},{text:"改用文字走，路是一樣的。",hold:4.5}],textMode:"改用文字走一趟",fieldHelp:"沒有人看得到你寫的字。想找人說話，打 1925，每天 24 小時。",motionReduced:"鏡頭不移動，改用淡入淡出",charsLeft:"還可以寫 {n} 個字",empty:"還沒寫字，也可以直接往前。",door:"門環",charsOver:"多了 {n} 個字",tooLong:"這裡只寫得下 {n} 個字。"},about:{title:"這是什麼地方",sections:[{heading:"這是什麼",body:["一座用程式畫出來的廟，時間停在清晨。從山門走到香爐、主殿，再到四座小島，慢慢走大約十分鐘。","廟外是一片可以自己走的地。有水田、溪、亭子，還有一塊空地給你蓋東西。"]},{heading:"這裡不做的事",body:["意識廟不屬於任何宗教團體，殿裡沒有神像，也沒有神明的名號。","不收費，不算命，不說靈驗。","它不能代替看醫生或諮商。需要有人說話的時候，右上角有電話。"]},{heading:"你寫的字去了哪裡",body:["只在你眼前的畫面裡。不會送出去，也不會存起來，關掉這一頁就沒有了。","會留下來的，只有你自己存的那張紙。"]},{heading:"你蓋的東西去了哪裡",body:["只存在這台裝置裡，不會送出去。換手機或清掉瀏覽資料，就會不見。","要給別人看，就把連結傳給他。整塊地都寫在連結裡，我們這邊沒有留。"]},{heading:"集體島怎麼對拍子",body:["它讀你裝置上的時鐘，每 12 秒呼吸一次。大家的時鐘差不多準，拍子就差不多同時。這裡沒有連線，也不知道有沒有別人。"]},{heading:"畫面和聲音怎麼做的",body:["廟、霧和光都是用程式畫的，沒有用照片。立體畫面靠開源的 Three.js，匾額和對聯的字是思源宋體。","曲子、風、鳥、火、木頭和鐘是瀏覽器當場合成的，沒有錄音，所以每次聽到的都有一點不同。"]}],close:"關起來，回到廟裡"},help:{title:"需要有人說話",intro:["想找人說說話，可以打這幾支電話。","不用先想好要說什麼。"],lines:[{number:"1925",tel:"tel:1925",name:"安心專線",by:"衛生福利部",hours:["每天 24 小時"],cost:"市話、手機都免付費",call:"撥打 1925",source:"https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html",sources:["https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html","https://mohw.gov.tw/cp-16-50587-1.html"],checked:"2026-12-24"},{number:"1995",tel:"tel:1995",name:"生命線",by:"國際生命線台灣總會",hours:["每天 24 小時"],cost:"通話費看你的電信公司",call:"撥打 1995",source:"https://www.life1995.org.tw/?aid=2&iid=3",sources:["https://www.life1995.org.tw/?aid=2&iid=3","https://www.life1995.org.tw/?aid=2&iid=2","https://www.life1995.org.tw/?aid=1"],checked:"2026-12-24"},{number:"1980",tel:"tel:1980",name:"張老師",by:"張老師基金會",hours:["週一到週六 9:00–12:00、14:00–17:00、18:00–21:30","週日 9:00–12:00、14:00–17:00","各地時段可能不同"],cost:"中華電信用戶直撥免費",call:"撥打 1980",source:"https://www.1980.org.tw/service_item_show.php?service_item_id=1",sources:["https://www.1980.org.tw/service_item_show.php?service_item_id=1","https://www.1980.org.tw/news_show.php?news_id=576"],checked:"2026-12-24"}],urgent:"如果現在就有危險，請先打 119。",note:"這幾支號碼要在台灣撥打。",close:"關起來，回到廟裡",checkedNote:"號碼和時間查證於 2026 年 12 月 24 日",harm:"有人傷害你，打 113 保護專線，每天 24 小時。"},safety:{title:"先停在這裡一下",lines:["你寫的這句，聽起來很重。","這一頁沒有連到任何人，我們看不到，也沒辦法回你。請找一個現在就能回你話的人。","如果你想過要結束自己的生命，現在就可以打 1925，每天 24 小時，免付費。"],urgent:"如果現在就有危險，打 119，或請身邊的人過來陪你。",distance:"手邊有可能傷到自己的東西，先放到拿不到的地方。",call:"打 1925",more:"看其他電話",leave:"離開這裡",stay:"我現在安全，先待在這裡",after:["你寫的那句沒有留下來，也不會印在紙上。","想找人說話，右上角一直有電話。"]},world:{title:"廟外",duration:"廟裡走一趟大約十分鐘，廟外可以慢慢逛",alt:"清晨的廟外。前面是山門，西邊有水田和稻埕，東邊有一座臨水的亭子，南邊聽得到溪。",waiting:"外面的地還在醒，等一下。",lines:[{text:"天還沒全亮，門外的路已經通了。",hold:4.5},{text:"想先去哪裡？",hold:60}],goTemple:"走進廟裡",goFree:"在外面走走",goNight:"睡不著，去亭子坐一下",how:["點地上，就會走過去。","拖著畫面看四周，按住會一直往前走。","霧裡有燈的地方，走過去把燈點起來。"],back:["你從廟裡出來了。","外面的路都還在。"],enterTemple:"走進廟裡",light:"點燈",lit:"燈亮了，霧慢慢散開。",map:"去過的地方",mapTitle:"去過的地方",mapAlt:"廟和四周的地圖，沒去過的地方蓋著霧",mapNote:"去過的地方可以直接過去。",build:"在這塊地蓋東西",buildMore:"再蓋一下",share:"給別人看",partsLabel:"可以放的東西",turn:"轉向",turned:"下一件會轉九十度",remove:"拿掉",removeOn:"點一樣東西，把它拿掉",removeOff:"點地上，放東西",undo:"上一步",done:"蓋好了",buildFirst:"選一樣，再點地上。拖著畫面繞著看。",buildAgain:"點地上放東西，拖著畫面繞著看。",full:"這塊地放滿了，先拿掉幾樣。",noRoom:"這裡放不下。",built:["放好了。可以走進去看看。"],noStore:"這台裝置存不了，離開前記得把連結留下來。",shareTitle:"把這塊地給別人看",shareLines:["整塊地都寫在連結裡，我們這邊沒有留。拿到連結的人，會在稻埕隔壁看到它。"],linkLabel:"這塊地的連結",linkSize:"{n} 件東西，寫成 {k} 個字",copyLink:"複製連結",copied:"複製好了",copyHand:"請長按連結，自己複製",sendLink:"傳給別人",shareName:"我在意識廟外面蓋的一塊地",giveTitle:"讓它留在世界裡",giveLines:["送出後會先有人看過，再放進大家的地。要用 GitHub 帳號送，你的帳號名稱會公開。"],give:"送去給人看",issueTitle:"一塊地",issueBody:`作品碼（請不要改）：

{code}

我同意這塊地用 CC BY-SA 4.0 分享，讓別人也能放進自己的世界。`,visitNote:"有人把他蓋的一塊地給你看。",visit:"有人把他蓋的一塊地給你看。",visitGo:"先去看看",visitHere:["這是他蓋的。走進去看看。"],visitBad:["那個連結少了一段，讀不出來。","請對方再傳一次。"],guestKeep:"留在隔壁",guestKept:["留下來了，下次來還在。"],guestBye:"請它回去",guestGone:["這塊地空出來了。"],stone:"放一塊石頭",stoneFirst:["這塊是你的。","這裡還沒有連線，路上只有你自己放的。"],stoneAgain:["又往前一步。明天可以再放。"],sit:"坐下來",standUp:"起來走走",nightLines:[{text:"坐一下就好，不用睡著。",hold:4.5},{text:"光變大，吸氣。光變小，吐氣。",hold:5.5},{text:"跟不上就照自己的，頭暈就停。",hold:5}],nightAfter:["天又慢慢亮了。"],why:"這裡是什麼",helpBuild:"想幫忙的話，做法寫在公開的倉庫裡。",howTo:"看怎麼幫忙",close:"關起來",keepTitle:"這台裝置記得什麼",keepLines:["走過的地方、放過的石頭、你蓋的東西，都只存在這台裝置。沒有存你寫的字。","換手機或清掉瀏覽資料，就會不見。"],wipe:"全部清掉",wipeSure:"再按一次，全部清掉",wiped:["清掉了，跟第一次來一樣。"],districts:{temple:{name:"意識廟",hint:"門沒有鎖，想進去就進去。"},bridge:{name:"橋頭",hint:"過了橋，路還在鋪。一天可以放一塊石頭。"},yard:{name:"稻埕",hint:"靠路這塊空地是你的，想放什麼都可以。"},night:{name:"守夜亭",hint:"睡不著的時候，可以來這裡坐。"},sound:{name:"聲音坡",hint:"點亮石頭。風每十二秒走一圈，經過就會響。"},workshop:{name:"工坊",closed:"這裡還沒有人顧，先讓霧蓋著。",about:["這裡以後放教學、零件和除錯的地方。","有兩個人願意一起顧，就可以開。"]},council:{name:"議事亭",closed:"等有人輪流顧，才會打開。",about:["這裡以後用來提案和投票，貢獻過的人一人一票。","要有三個人輪流主持，才會開。"]},grove:{name:"思念林",closed:"路鋪到這裡了，還要等對的人來顧。",about:["這裡以後可以為想念的人種一棵樹、點一盞燈。","來的人可能正在難過，所以要有受過訓的人在，才會開。"]}},ai:"請 AI 幫忙拼",aiTitle:"請自己的 AI 幫忙拼",aiLines:["把說明複製給你平常用的 AI，再把它回的那段貼回來。這裡沒有連到任何 AI。"],aiWish:"想要什麼樣的地方？",aiExample:"例如：可以兩個人坐著等雨停的地方",aiCopy:"複製說明",aiCopied:"複製好了，去貼給你的 AI",aiBack:"把 AI 回的那段貼在這裡",aiSafe:"只會讀零件的名稱和位置，其他的字都不理。",aiGo:"照這個蓋",aiReplace:"照這個蓋，換掉現在的",aiBad:"讀不懂。請 AI 只回 JSON 那一段，再貼一次。",aiDone:"放了 {n} 件。不喜歡就按上一步。",aiSome:"放了 {n} 件，有 {m} 件放不下。不喜歡就按上一步。"}};var Uf={gate:0,court:1,drift:2,gateCloud:3,shaft:4,seat:5,temple:6,stars:7,isles:8,heal:9,memory:10,future:11,together:12,word:13,ink:14,sunk:15},Nf={hall:0,precinct:1,heal:2,memory:3,future:4,together:5},mh=["heal","memory","future","together"],zf={heal:[-9.3,-1,-26,.8],memory:[-3.1,-2.7,-23.5,.8],future:[3.9,.35,-30.5,.86],together:[8.9,-1.6,-25,.8]};var Ff=n=>n.length*977+n.charCodeAt(0);async function gh(n){typeof Response<"u"&&n instanceof Response&&(n=await n.arrayBuffer());let t=n instanceof WebAssembly.Module?n:await WebAssembly.compile(n),e=(await WebAssembly.instantiate(t,{})).exports;e.init();let i=()=>new Uint8Array(e.memory.buffer),s=new Map,r=null,a=o=>{let c=mh.flatMap(f=>o[f]),h=c.join();if(h===r)return;r=h;let u=e.mark(),d=e.alloc(128);new Float64Array(e.memory.buffer,d,16).set(c),e.set_islands(d),e.release(u)},l=(o,c)=>{if(s.has(o))return;if(!c)throw new Error(`forms: ${o} 需要幾何`);s.set(o,!0);let h=(c.triCount??c.idx.length/3)*3,u=e.alloc(c.pos.length*4+16),d=e.alloc(h*4);new Float32Array(e.memory.buffer,u,c.pos.length).set(c.pos),new Uint32Array(e.memory.buffer,d,h).set(h===c.idx.length?c.idx:c.idx.subarray(0,h)),e.set_geo(Nf[o],u,d,h/3)};return a(zf),{exports:e,setIslands:a,setGeo:l,get memoryBytes(){return e.memory.buffer.byteLength},build(o,c,h,u,d={}){let f=Uf[o];if(f===void 0)throw new Error("forms: 沒有這組 "+o);d.islands&&a(d.islands),o==="temple"?l("hall",u):o==="gateCloud"?l("precinct",u):o==="isles"?mh.forEach(v=>l(v,u[v])):o==="together"&&l("together",u.together||u);let m=e.mark();try{if(f>=13){let p=d.bitmap,M=e.alloc(p.data.length),w=e.alloc((p.width+1>>1)*(p.height+1>>1)*4+4),x=e.alloc(64);if(i().set(p.data,M),!e.set_bitmap(M,p.width,p.height,w))return null;new Float64Array(e.memory.buffer,x,8).set(f===13?[d.x,d.y,d.z,d.w,d.h]:[d.w,d.h,d.waterY??.22]),e.set_params(x)}let v=e.alloc((c+400)*16);if(!v)throw new Error("forms: 記憶體不足");e.build(f,c,Ff(o),v);let g=new Float32Array(e.memory.buffer,v,c*4);return h?(h.set(g),h):g.slice()}finally{e.release(m)}}}}var vh={"hall.yspk":{url:"/assets/hall.ba4ae4078f7f121f87c8741bcfe32a56.yspk",sha:"ba4ae4078f7f121f87c8741bcfe32a56",raw:785053},"islands.yspk":{url:"/assets/islands.056857307d55f71cc203bfaa97563f89.yspk",sha:"056857307d55f71cc203bfaa97563f89",raw:472433},"precinct.yspk":{url:"/assets/precinct.4c338006fbbf77f28500e5772619a6fb.yspk",sha:"4c338006fbbf77f28500e5772619a6fb",raw:2574461},"forms.wasm":{url:"/assets/forms.87feb588526897e678e3015a83ad53e9.wz",sha:"87feb588526897e678e3015a83ad53e9",raw:246513},"sound.wasm":{url:"/assets/sound.5b2c588015077f03641842d2ff0c82d4.wz",sha:"5b2c588015077f03641842d2ff0c82d4",raw:3308},"world.wasm":{url:"/assets/world.afd93b90873681b35d1bb1d6dacbd099.wz",sha:"afd93b90873681b35d1bb1d6dacbd099",raw:93469},"yspk.wasm":{url:"/assets/yspk.1dab02c326bc7f029d477afd3551d9f0.wz",sha:"1dab02c326bc7f029d477afd3551d9f0",raw:3601}};var kf=64,Nr=new Map,Of=()=>$n("yspk.wasm").then(async n=>(await WebAssembly.instantiate(n,{})).instance.exports),ao,oo,lo=null,Bf=()=>oo??(oo=$n("forms.wasm").then(gh).then(n=>lo=n).catch(n=>{oo=null,console.warn("forms",n.message)}));function xh(n,t,e,i){if(!lo||n==="none")return null;let s=n==="temple"?e.hall:n==="gateCloud"?e.precinct:n==="isles"||n==="together"?e.isles:null;try{return lo.build(n,t,null,s,e.islands?{...i,islands:e.islands}:i||{})}catch(r){return console.warn(n,r.message),null}}async function Vf(n,t){if(!t||!globalThis.crypto?.subtle)return!0;let e=new Uint8Array(await crypto.subtle.digest("SHA-256",n)),i="";for(let s=0;s<t.length/2;s++)i+=e[s].toString(16).padStart(2,"0");return i===t}async function Hf(n,t){let e=new Uint8Array(t),i=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate")).getReader(),s=0;for(;;){let{done:r,value:a}=await i.read();if(r)break;if(s+a.length>t)throw i.cancel(),new Error("too big");e.set(a,s),s+=a.length}if(s!==t)throw new Error("short");return e}function Gf(n,t){n.arena_reset();let e=n.arena_alloc(t.length),i=n.arena_alloc(16);if(!e||!i)throw new Error("yspk memory");new Uint8Array(n.memory.buffer,e,t.length).set(t);let s=n.yspk_check(e,t.length,i);if(s)throw new Error("yspk "+s);let[r,a,l,o]=new Uint32Array(n.memory.buffer,i,4),c=n.arena_alloc(a);if(!c)throw new Error("yspk memory");if(s=n.yspk_decode(e,t.length,c,a),s<0)throw new Error("yspk "+s);let h=n.memory.buffer.slice(c,c+a),u=new DataView(t.buffer,t.byteOffset,t.byteLength),d=[],f=0;for(let m=0;m<r;m++){let v=32+m*kf,g=u.getUint32(v+16,!0),p=u.getUint32(v+20,!0),M=g>65535,w="";for(let x=0;x<16&&t[v+x];x++)w+=String.fromCharCode(t[v+x]);d.push({name:w,count:g,baked:!0,max:[u.getFloat32(v+48,!0),u.getFloat32(v+52,!0)],pos:new Float32Array(h,f,g*3),nor:new Int8Array(h,f+12*g,g*4),tint:new Uint8Array(h,f+16*g,g*4),lit:new Uint8Array(h,f+20*g,g*4),idx:M?new Uint32Array(h,f+24*g,p):new Uint16Array(h,f+24*g,p)}),f+=24*g+(p*(M?4:2)+3&-4)}return{meshes:d,meta:JSON.parse(new TextDecoder().decode(t.subarray(l,l+o)))}}function $n(n){return Nr.has(n)||Nr.set(n,(async()=>{let t=vh[n];for(let e=0;;e++)try{let i=await fetch(t.url,e?{cache:"reload"}:void 0);if(!i.ok)throw new Error(n+" "+i.status);let s=await i.arrayBuffer();if(!await Vf(s,t.sha))throw new Error(n+" hash");return await Hf(s,t.raw)}catch(i){if(e>=2)throw Nr.delete(n),i;await new Promise(s=>setTimeout(s,400*(e+1)))}})()),Nr.get(n)}async function zr(n){let[t,e]=await Promise.all([ao??(ao=Of().catch(s=>{throw ao=null,s})),$n(n+".yspk"),Bf()]),i=Object.assign(Object.create(null),Gf(t,e));return i.meshes.forEach(s=>i[s.name]=s),i}var he=null,co=null,Wf=Math.PI*2,ho=()=>co??(co=$n("sound.wasm").then(async n=>{he=(await WebAssembly.instantiate(n,{})).instance.exports}).catch(n=>{co=null,console.warn("sound",n.message)})),uo=n=>n.next()*4294967296>>>0,_i=(n,t)=>new Float32Array(he.memory.buffer,n,t);function yh(n,t,e,i,s,r,a){if(!he)return!1;he.arena_reset();let l=(t-e>>8)+1,o=he.arena_alloc(l*4),c=he.arena_alloc(t*4),h=_i(o,l);for(let u=0;u<l;u++){let d=i.dark+(i.bright-i.dark)*Math.exp(-u*256/s*3.2/Math.sqrt(i.rt));h[u]=1-Math.exp(-Wf*d/s)}return he.reverb(c,t,e,Math.exp(-Math.log(1e3)/i.rt/s),Math.exp(-1/(i.build*s)),o,uo(r),a),n.set(_i(c,t)),!0}function _h(n,t,e,i,s){if(!he)return!1;he.arena_reset();let r=he.arena_alloc(t*4),a=he.arena_alloc((t+e)*4),l=Math.PI*.5/e;return he.noise(r,a,t,e,i?1:0,uo(s),Math.cos(l),Math.sin(l)),n.set(_i(r,t)),!0}function Mh(n,t,e){if(!he)return!1;he.arena_reset();let i=he.arena_alloc(t*4);he.zero(i,t);for(let[s,r,a]of e)he.tone(i,t,2*Math.cos(s),Math.sin(-s),Math.sin(-2*s),r,a);return n.set(_i(i,t)),!0}function wh(n,t,e,i,s,r,a){if(!he||e<256)return!1;he.arena_reset();let l=he.arena_alloc(e*4);he.partial(l,e,Math.cos(i),Math.sin(i),s,r,a);let o=_i(l,e);for(let c=0;c<e;c++)n[t+c]+=o[c];return!0}var bh=n=>{let t=he.arena_alloc(n.length*40);return n.forEach((e,i)=>new Float64Array(he.memory.buffer,t+i*40,5).set(e.k)),t};function Sh(n,t,e,i,s,r,a){if(!he||e<256||a.length>4)return!1;he.arena_reset();let l=bh(a),o=he.arena_alloc(e*4);he.hiss(o,e,uo(s),l,a.length);let c=_i(o,e);for(let h=0;h<e;h++)n[t+h]+=c[h]*r(h/i,h/e);return!0}function Ah(n,t,e,i){if(!he)return null;let s=0;for(let r of n){he.arena_reset();let a=bh([t]),l=he.arena_alloc(r.length*4);_i(l,r.length).set(r),s=Math.max(s,he.polish(l,r.length,a,e,i)),r.set(_i(l,r.length))}return s}var Xf=0,Th=1,qf=2;var Du=1,Yf=2,ei=3,In=0,Be=1,Ye=2,Ci=0,As=1,ai=2,Eh=3,Ch=4,rc=5,ii=100,Zf=101,$f=102,Kf=103,Jf=104,jf=200,ac=201,Qf=202,t0=203,Wo=204,ar=205,e0=206,n0=207,i0=208,s0=209,r0=210,a0=211,o0=212,l0=213,c0=214,Xo=0,qo=1,Yo=2,Rs=3,Zo=4,$o=5,Ko=6,Jo=7,Uu=0,h0=1,u0=2,Ri=0,d0=1,f0=2,p0=3,oc=4,m0=5,g0=6,v0=7;var Nu=300,Ps=301,Is=302,jo=303,Qo=304,Da=306,or=1e3,Ki=1001,tl=1002,Ze=1003,x0=1004;var Fr=1005;var xn=1006,fo=1007;var kn=1008;var oi=1009,zu=1010,Fu=1011,lr=1012,lc=1013,li=1014,On=1015,mr=1016,cc=1017,hc=1018,Ls=1020,ku=35902,Ou=1021,Bu=1022,Pn=1023,Vu=1024,Hu=1025,Ts=1026,Ds=1027,uc=1028,dc=1029,Gu=1030,fc=1031;var pc=1033,ha=33776,ua=33777,da=33778,fa=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,vl=37817,xl=37818,yl=37819,_l=37820,Ml=37821,pa=36492,wl=36494,bl=36495,Wu=36283,Sl=36284,Al=36285,Tl=36286;var ma=2300,El=2301,po=2302,Rh=2400,Ph=2401,Ih=2402;var y0=3200,_0=3201;var M0=0,w0=1,Ei="",vn="srgb",Fs="srgb-linear",Ua="linear",ve="srgb";var cs=7680;var Lh=519,b0=512,S0=513,A0=514,Xu=515,T0=516,E0=517,C0=518,R0=519,Dh=35044;var Uh="300 es",si=2e3,ga=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,Cl=180/Math.PI;function gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function rn(n,t,e){return Math.max(t,Math.min(e,n))}function P0(n,t){return(n%t+t)%t}function go(n,t,e){return(1-e)*n+e*t}function $s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ee=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,a,l,o,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],g=s[3],p=s[6],M=s[1],w=s[4],x=s[7],P=s[2],A=s[5],C=s[8];return r[0]=a*v+l*M+o*P,r[3]=a*g+l*w+o*A,r[6]=a*p+l*x+o*C,r[1]=c*v+h*M+u*P,r[4]=c*g+h*w+u*A,r[7]=c*p+h*x+u*C,r[2]=d*v+f*M+m*P,r[5]=d*g+f*w+m*A,r[8]=d*p+f*x+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(l*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=f*v,t[7]=(i*o-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Jt;function qu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){let n=va("canvas");return n.style.display="block",n}var Nh={};function ir(n){n in Nh||(Nh[n]=!0,console.warn(n))}function L0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function D0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function U0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=ri(n.r),n.g=ri(n.g),n.b=ri(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ei?Ua:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],Fh=[.2126,.7152,.0722],kh=[.3127,.329],Oh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Fs]:{primaries:zh,whitePoint:kh,transfer:Ua,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:Fh,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:zh,whitePoint:kh,transfer:ve,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:Fh,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var hs,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=va("canvas")),hs.width=t.width,hs.height=t.height;let i=hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N0=0,xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var z0=0,an=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=xn,a=kn,l=Pn,o=oi,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=gr(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Nu;an.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],m=o[9],v=o[2],g=o[6],p=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(f+1)/2,P=(p+1)/2,A=(h+d)/4,C=(u+v)/4,z=(m+g)/4;return w>x&&w>P?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=C/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=z/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=z/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(l===0){t[e+0]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||o!==d||c!==f||h!==m){let g=1-l,p=o*d+c*f+h*m+u*v,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let P=Math.sqrt(w),A=Math.atan2(P,p*M);g=Math.sin(g*A)/P,l=Math.sin(l*A)/P}let x=l*M;if(o=o*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+v*x,g===1-l){let P=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=P,c*=P,h*=P,u*=P}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=l*m+h*u+o*f-c*d,t[e+1]=o*m+h*d+c*u-l*f,t[e+2]=c*m+h*f+l*d-o*u,t[e+3]=h*m-l*u-o*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),u=l(r/2),d=o(i/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],d=i+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>l&&i>u){let f=2*Math.sqrt(1+i-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-i-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,l=a*t._w+i*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let o=1-l*l;if(o<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,l),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),u=2*(r*i-a*e);return this.x=e+o*c+a*u-l*h,this.y=i+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new Z,Vh=new Ii,ci=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kr.copy(i.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Or.subVectors(this.max,Ks),us.subVectors(t.a,Ks),ds.subVectors(t.b,Ks),fs.subVectors(t.c,Ks),Mi.subVectors(ds,us),wi.subVectors(fs,ds),Vi.subVectors(us,fs);let e=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return!_o(e,us,ds,fs,Or)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,us,ds,fs,Or))?!1:(Br.crossVectors(Mi,wi),e=[Br.x,Br.y,Br.z],_o(e,us,ds,fs,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],En=new Z,kr=new ci,us=new Z,ds=new Z,fs=new Z,Mi=new Z,wi=new Z,Vi=new Z,Ks=new Z,Or=new Z,Br=new Z,Hi=new Z;function _o(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let l=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),o=t.dot(Hi),c=e.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var F0=new ci,Js=new Z,Mo=new Z,hi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):F0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Mo)),this.expandByPoint(Js.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new Z,wo=new Z,Vr=new Z,bi=new Z,bo=new Z,Hr=new Z,So=new Z,cr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wo.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(wo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),l=bi.dot(this.direction),o=-bi.dot(Vr),c=bi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*o-l,d=a*l-o,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-m?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wo).addScaledVector(Vr,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,s,r){bo.subVectors(e,t),Hr.subVectors(i,t),So.crossVectors(bo,Hr);let a=this.direction.dot(So),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;bi.subVectors(this.origin,t);let o=l*this.direction.dot(Hr.crossVectors(bi,Hr));if(o<0)return null;let c=l*this.direction.dot(bo.cross(bi));if(c<0||o+c>a)return null;let h=-l*bi.dot(So);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,a,l,o,c,h,u,d,f,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,u,d,f,m,v,g)}set(t,e,i,s,r,a,l,o,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=l*h,v=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-l*o,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,f=o*u,m=c*h,v=c*u;e[0]=d+v*l,e[4]=m*l-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=f*l-m,e[6]=v+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,f=o*u,m=c*h,v=c*u;e[0]=d-v*l,e[4]=-a*u,e[8]=m+f*l,e[1]=f+m*l,e[5]=a*h,e[9]=v-d*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=l*h,v=l*u;e[0]=o*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=o*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,f=a*c,m=l*o,v=l*c;e[0]=o*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*o,f=a*c,m=l*o,v=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=l*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,O0)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Si.crossVectors(i,cn),Si.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Si.crossVectors(i,cn)),Si.normalize(),Gr.crossVectors(cn,Si),s[0]=Si.x,s[4]=Gr.x,s[8]=cn.x,s[1]=Si.y,s[5]=Gr.y,s[9]=cn.y,s[2]=Si.z,s[6]=Gr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],M=i[3],w=i[7],x=i[11],P=i[15],A=s[0],C=s[4],z=s[8],_=s[12],y=s[1],N=s[5],q=s[9],R=s[13],k=s[2],Y=s[6],U=s[10],V=s[14],B=s[3],X=s[7],at=s[11],ct=s[15];return r[0]=a*A+l*y+o*k+c*B,r[4]=a*C+l*N+o*Y+c*X,r[8]=a*z+l*q+o*U+c*at,r[12]=a*_+l*R+o*V+c*ct,r[1]=h*A+u*y+d*k+f*B,r[5]=h*C+u*N+d*Y+f*X,r[9]=h*z+u*q+d*U+f*at,r[13]=h*_+u*R+d*V+f*ct,r[2]=m*A+v*y+g*k+p*B,r[6]=m*C+v*N+g*Y+p*X,r[10]=m*z+v*q+g*U+p*at,r[14]=m*_+v*R+g*V+p*ct,r[3]=M*A+w*y+x*k+P*B,r[7]=M*C+w*N+x*Y+P*X,r[11]=M*z+w*q+x*U+P*at,r[15]=M*_+w*R+x*V+P*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*o*u-s*c*u-r*l*d+i*c*d+s*l*f-i*o*f)+v*(+e*o*f-e*c*d+r*a*d-s*a*f+s*c*h-r*o*h)+g*(+e*c*u-e*l*f-r*a*u+i*a*f+r*l*h-i*c*h)+p*(-s*l*h-e*o*u+e*l*d+s*a*u-i*a*d+i*o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=u*g*c-v*d*c+v*o*f-l*g*f-u*o*p+l*d*p,w=m*d*c-h*g*c-m*o*f+a*g*f+h*o*p-a*d*p,x=h*v*c-m*u*c+m*l*f-a*v*f-h*l*p+a*u*p,P=m*u*o-h*v*o-m*l*d+a*v*d+h*l*g-a*u*g,A=e*M+i*w+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=M*C,t[1]=(v*d*r-u*g*r-v*s*f+i*g*f+u*s*p-i*d*p)*C,t[2]=(l*g*r-v*o*r+v*s*c-i*g*c-l*s*p+i*o*p)*C,t[3]=(u*o*r-l*d*r-u*s*c+i*d*c+l*s*f-i*o*f)*C,t[4]=w*C,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*C,t[6]=(m*o*r-a*g*r-m*s*c+e*g*c+a*s*p-e*o*p)*C,t[7]=(a*d*r-h*o*r+h*s*c-e*d*c-a*s*f+e*o*f)*C,t[8]=x*C,t[9]=(m*u*r-h*v*r-m*i*f+e*v*f+h*i*p-e*u*p)*C,t[10]=(a*v*r-m*l*r+m*i*c-e*v*c-a*i*p+e*l*p)*C,t[11]=(h*l*r-a*u*r-h*i*c+e*u*c+a*i*f-e*l*f)*C,t[12]=P*C,t[13]=(h*v*s-m*u*s+m*i*d-e*v*d-h*i*g+e*u*g)*C,t[14]=(m*l*s-a*v*s-m*i*o+e*v*o+a*i*g-e*l*g)*C,t[15]=(a*u*s-h*l*s+h*i*o-e*u*o-a*i*d+e*l*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,m=r*u,v=a*h,g=a*u,p=l*u,M=o*c,w=o*h,x=o*u,P=i.x,A=i.y,C=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+x)*P,s[2]=(m-w)*P,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+w)*C,s[9]=(g-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let c=1/r,h=1/a,u=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,a,l=si){let o=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(l===si)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(l===ga)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=si){let o=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,m,v;if(l===si)m=(a+r)*u,v=-2*u;else if(l===ga)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=v,o[14]=-m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ps=new Z,Cn=new ae,k0=new Z(0,0,0),O0=new Z(1,1,1),Si=new Z,Gr=new Z,cn=new Z,Hh=new ae,Gh=new Ii,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,Wh=new Z,ms=new Ii,jn=new ae,Wr=new Z,js=new Z,V0=new Z,H0=new Ii,Xh=new Z(1,0,0),qh=new Z(0,1,0),Yh=new Z(0,0,1),Zh={type:"added"},G0={type:"removed"},gs={type:"childadded",child:null},Ao={type:"childremoved",child:null},Se=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Z,e=new ui,i=new Ii,s=new Z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Jt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wr.copy(t):Wr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(js,Wr,this.up):jn.lookAt(Wr,js,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(jn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,V0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Se.DEFAULT_UP=new Z(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new Z,Qn=new Z,To=new Z,ti=new Z,vs=new Z,xs=new Z,$h=new Z,Eo=new Z,Co=new Z,Ro=new Z,Po=new ue,Io=new ue,Lo=new ue,Zi=class n{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Qn.subVectors(i,e),To.subVectors(t,e);let a=Rn.dot(Rn),l=Rn.dot(Qn),o=Rn.dot(To),c=Qn.dot(Qn),h=Qn.dot(To),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,m=(a*h-l*o)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,ti)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ti.x),o.addScaledVector(a,ti.y),o.addScaledVector(l,ti.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Po.setScalar(0),Io.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,i),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Io,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Qn.subVectors(t,e),Rn.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;vs.subVectors(s,i),xs.subVectors(r,i),Eo.subVectors(t,i);let o=vs.dot(Eo),c=xs.dot(Eo);if(o<=0&&c<=0)return e.copy(i);Co.subVectors(t,s);let h=vs.dot(Co),u=xs.dot(Co);if(h>=0&&u<=h)return e.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(i).addScaledVector(vs,a);Ro.subVectors(t,r);let f=vs.dot(Ro),m=xs.dot(Ro);if(m>=0&&f<=m)return e.copy(r);let v=f*c-o*m;if(v<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(i).addScaledVector(xs,l);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return $h.subVectors(r,s),l=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector($h,l);let p=1/(g+v+d);return a=v*p,l=d*p,e.copy(i).addScaledVector(vs,a).addScaledVector(xs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Do(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=P0(t,1),e=rn(e,0,1),i=rn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return oe.fromWorkingColorSpace(qe.copy(this),t),Math.round(rn(qe.r*255,0,255))*65536+Math.round(rn(qe.g*255,0,255))*256+Math.round(rn(qe.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case i:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-i)/u+2;break;case r:o=(i-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=vn){oe.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Xr);let i=go(Ai.h,Xr.h,e),s=go(Ai.s,Xr.s,e),r=go(Ai.l,Xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ne;ne.NAMES=Yu;var W0=0,Li=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=gr(),this.name="",this.blending=As,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=ar,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==In&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wo&&(i.blendSrc=this.blendSrc),this.blendDst!==ar&&(i.blendDst=this.blendDst),this.blendEquation!==ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ji=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new Z,qr=new ee,de=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$s(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$s(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$s(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$s(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}};var Ma=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=0,gn=new ae,Uo=new Se,ys=new Z,hn=new ci,Qs=new ci,Oe=new Z,Ee=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?wa:Ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Qs.setFromBufferAttribute(l),this.morphTargetsRelative?(Oe.addVectors(hn.min,Qs.min),hn.expandByPoint(Oe),Oe.addVectors(hn.max,Qs.max),hn.expandByPoint(Oe)):(hn.expandByPoint(Qs.min),hn.expandByPoint(Qs.max))}hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Oe.fromBufferAttribute(l,c),o&&(ys.fromBufferAttribute(t,c),Oe.add(ys)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),l=[],o=[];for(let z=0;z<i.count;z++)l[z]=new Z,o[z]=new Z;let c=new Z,h=new Z,u=new Z,d=new ee,f=new ee,m=new ee,v=new Z,g=new Z;function p(z,_,y){c.fromBufferAttribute(i,z),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,z),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),l[z].add(v),l[_].add(v),l[y].add(v),o[z].add(g),o[_].add(g),o[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,_=M.length;z<_;++z){let y=M[z],N=y.start,q=y.count;for(let R=N,k=N+q;R<k;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let w=new Z,x=new Z,P=new Z,A=new Z;function C(z){P.fromBufferAttribute(s,z),A.copy(P);let _=l[z];w.copy(_),w.sub(P.multiplyScalar(P.dot(_))).normalize(),x.crossVectors(A,_);let N=x.dot(o[z])<0?-1:1;a.setXYZW(z,w.x,w.y,w.z,N)}for(let z=0,_=M.length;z<_;++z){let y=M[z],N=y.start,q=y.count;for(let R=N,k=N+q;R<k;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new Z,r=new Z,a=new Z,l=new Z,o=new Z,c=new Z,h=new Z,u=new Z;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.add(h),o.add(h),c.add(h),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,m=0;for(let v=0,g=o.length;v<g;v++){l.isInterleavedBufferAttribute?f=o[v]*l.data.stride+l.offset:f=o[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new de(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new ae,Gi=new cr,Yr=new hi,Jh=new Z,Zr=new Z,$r=new Z,Kr=new Z,No=new Z,Jr=new Z,jh=new Z,jr=new Z,Xt=class extends Se{constructor(t=new Ee,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Jr.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(No.fromBufferAttribute(u,t),a?Jr.addScaledVector(No,h):Jr.addScaledVector(No.sub(e),h))}e.add(Jr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Yr,Jh)===null||Gi.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,P=w;x<P;x+=3){let A=l.getX(x),C=l.getX(x+1),z=l.getX(x+2);s=Qr(this,p,t,i,c,h,u,A,C,z),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let M=l.getX(g),w=l.getX(g+1),x=l.getX(g+2);s=Qr(this,a,t,i,c,h,u,M,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,P=w;x<P;x+=3){let A=x,C=x+1,z=x+2;s=Qr(this,p,t,i,c,h,u,A,C,z),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let M=g,w=g+1,x=g+2;s=Qr(this,a,t,i,c,h,u,M,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function q0(n,t,e,i,s,r,a,l){let o;if(t.side===Be?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===In,l),o===null)return null;jr.copy(l),jr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:n}}function Qr(n,t,e,i,s,r,a,l,o,c){n.getVertexPosition(l,Zr),n.getVertexPosition(o,$r),n.getVertexPosition(c,Kr);let h=q0(n,t,e,i,Zr,$r,Kr,jh);if(h){let u=new Z;Zi.getBarycoord(jh,Zr,$r,Kr,u),s&&(h.uv=Zi.getInterpolatedAttribute(s,l,o,c,u,new ee)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,l,o,c,u,new ee)),a&&(h.normal=Zi.getInterpolatedAttribute(a,l,o,c,u,new Z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new Z,materialIndex:0};Zi.getNormal(Zr,$r,Kr,d.normal),h.face=d,h.barycoord=u}return h}var Di=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(v,g,p,M,w,x,P,A,C,z,_){let y=x/C,N=P/z,q=x/2,R=P/2,k=A/2,Y=C+1,U=z+1,V=0,B=0,X=new Z;for(let at=0;at<U;at++){let ct=at*N-R;for(let St=0;St<Y;St++){let Ct=St*y-q;X[v]=Ct*M,X[g]=ct*w,X[p]=k,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(St/C),u.push(1-at/z),V+=1}}for(let at=0;at<z;at++)for(let ct=0;ct<C;ct++){let St=d+ct+Y*at,Ct=d+ct+Y*(at+1),J=d+(ct+1)+Y*(at+1),ht=d+(ct+1)+Y*at;o.push(St,Ct,ht),o.push(Ct,J,ht),B+=6}l.addGroup(f,B,_),f+=B,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Us(n[e]);for(let s in i)t[s]=i[s]}return t}function Y0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Z0={clone:Us,merge:Ke},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ba=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new Z,Qh=new ee,tu=new ee,Je=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,Ms=1,Ll=class extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(_s,Ms,t,e);s.layers=this.layers,this.add(s);let r=new Je(_s,Ms,t,e);r.layers=this.layers,this.add(r);let a=new Je(_s,Ms,t,e);a.layers=this.layers,this.add(a);let l=new Je(_s,Ms,t,e);l.layers=this.layers,this.add(l);let o=new Je(_s,Ms,t,e);o.layers=this.layers,this.add(o);let c=new Je(_s,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,l),t.setRenderTarget(i,3,s),t.render(e,o),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sa=class extends an{constructor(t,e,i,s,r,a,l,o,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dl=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Ci});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),l=e.minFilter;return e.minFilter===kn&&(e.minFilter=xn),new Ll(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},zo=new Z,J0=new Z,j0=new Jt,ni=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zo.subVectors(i,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||j0.getNormalMatrix(t),s=this.coplanarPoint(zo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new hi,ta=new Z,Aa=class{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si){let i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],M=s[13],w=s[14],x=s[15];if(i[0].setComponents(o-r,d-c,g-f,x-p).normalize(),i[1].setComponents(o+r,d+c,g+f,x+p).normalize(),i[2].setComponents(o+a,d+h,g+m,x+M).normalize(),i[3].setComponents(o-a,d-h,g-m,x-M).normalize(),i[4].setComponents(o-l,d-u,g-v,x-w).normalize(),e===si)i[5].setComponents(o+l,d+u,g+v,x+w).normalize();else if(e===ga)i[5].setComponents(l,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $u(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Q0(n){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(o,d),n.bufferData(o,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,o,c){let h=o.array,u=o.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(n.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var di=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,u=t/l,d=e/o,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let M=p*d-a;for(let w=0;w<c;w++){let x=w*u-r;m.push(x,-M,0),v.push(0,0,1),g.push(w/l),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let M=0;M<l;M++){let w=M+c*p,x=M+c*(p+1),P=M+1+c*(p+1),A=M+1+c*p;f.push(w,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:xp,color_fragment:yp,color_pars_fragment:_p,color_pars_vertex:Mp,color_vertex:wp,common:bp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Lp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:zp,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:$p,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:am,map_pars_fragment:om,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:vm,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:_m,normal_vertex:Mm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Tm,opaque_fragment:Em,packing:Cm,premultiplied_alpha_fragment:Rm,project_vertex:Pm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:zm,shadowmap_vertex:Fm,shadowmask_pars_fragment:km,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:Vm,skinnormal_vertex:Hm,specularmap_fragment:Gm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:$m,uv_pars_vertex:Km,uv_vertex:Jm,worldpos_vertex:jm,background_vert:Qm,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distanceRGBA_vert:og,distanceRGBA_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:_g,meshphong_vert:Mg,meshphong_frag:wg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:Ag,meshtoon_frag:Tg,points_vert:Eg,points_frag:Cg,shadow_vert:Rg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},Et={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ke([Et.common,Et.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ke([Et.lights,Et.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Fn.physical={uniforms:Ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ea={r:0,b:0,g:0},Xi=new ui,Dg=new ae;function Ug(n,t,e,i,s,r,a){let l=new ne(0),o=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?e:t).get(w)),w}function v(M){let w=!1,x=m(M);x===null?p(l,o):x&&x.isColor&&(p(x,1),w=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,w){let x=m(w);x&&(x.isCubeTexture||x.mapping===Da)?(h===void 0&&(h=new Xt(new Di(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Us(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(w.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Xi)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==ve,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Xt(new di(2,2),new je({name:"BackgroundMaterial",uniforms:Us(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,w){M.getRGB(ea,Zu(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,w,a)}return{getClearColor:function(){return l},setClearColor:function(M,w=1){l.set(M),o=w,p(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(l,o)},render:v,addToRenderList:g}}function Ng(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(y,N,q,R,k){let Y=!1,U=u(R,q,N);r!==U&&(r=U,c(r.object)),Y=f(y,R,q,k),Y&&m(y,R,q,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(y,N,q,R),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function o(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,N,q){let R=q.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let Y=k[N.id];Y===void 0&&(Y={},k[N.id]=Y);let U=Y[R];return U===void 0&&(U=d(o()),Y[R]=U),U}function d(y){let N=[],q=[],R=[];for(let k=0;k<e;k++)N[k]=0,q[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:R,object:y,attributes:{},index:null}}function f(y,N,q,R){let k=r.attributes,Y=N.attributes,U=0,V=q.getAttributes();for(let B in V)if(V[B].location>=0){let at=k[B],ct=Y[B];if(ct===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),at===void 0||at.attribute!==ct||ct&&at.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function m(y,N,q,R){let k={},Y=N.attributes,U=0,V=q.getAttributes();for(let B in V)if(V[B].location>=0){let at=Y[B];at===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));let ct={};ct.attribute=at,at&&at.data&&(ct.data=at.data),k[B]=ct,U++}r.attributes=k,r.attributesNum=U,r.index=R}function v(){let y=r.newAttributes;for(let N=0,q=y.length;N<q;N++)y[N]=0}function g(y){p(y,0)}function p(y,N){let q=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;q[y]=1,R[y]===0&&(n.enableVertexAttribArray(y),R[y]=1),k[y]!==N&&(n.vertexAttribDivisor(y,N),k[y]=N)}function M(){let y=r.newAttributes,N=r.enabledAttributes;for(let q=0,R=N.length;q<R;q++)N[q]!==y[q]&&(n.disableVertexAttribArray(q),N[q]=0)}function w(y,N,q,R,k,Y,U){U===!0?n.vertexAttribIPointer(y,N,q,k,Y):n.vertexAttribPointer(y,N,q,R,k,Y)}function x(y,N,q,R){v();let k=R.attributes,Y=q.getAttributes(),U=N.defaultAttributeValues;for(let V in Y){let B=Y[V];if(B.location>=0){let X=k[V];if(X===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let at=X.normalized,ct=X.itemSize,St=t.get(X);if(St===void 0)continue;let Ct=St.buffer,J=St.type,ht=St.bytesPerElement,mt=J===n.INT||J===n.UNSIGNED_INT||X.gpuType===lc;if(X.isInterleavedBufferAttribute){let dt=X.data,Rt=dt.stride,ut=X.offset;if(dt.isInstancedInterleavedBuffer){for(let vt=0;vt<B.locationSize;vt++)p(B.location+vt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let vt=0;vt<B.locationSize;vt++)g(B.location+vt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let vt=0;vt<B.locationSize;vt++)w(B.location+vt,ct/B.locationSize,J,at,Rt*ht,(ut+ct/B.locationSize*vt)*ht,mt)}else{if(X.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)p(B.location+dt,X.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let dt=0;dt<B.locationSize;dt++)w(B.location+dt,ct/B.locationSize,J,at,ct*ht,ct/B.locationSize*dt*ht,mt)}}else if(U!==void 0){let at=U[V];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(B.location,at);break;case 3:n.vertexAttrib3fv(B.location,at);break;case 4:n.vertexAttrib4fv(B.location,at);break;default:n.vertexAttrib1fv(B.location,at)}}}}M()}function P(){z();for(let y in i){let N=i[y];for(let q in N){let R=N[q];for(let k in R)h(R[k].object),delete R[k];delete N[q]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let N=i[y.id];for(let q in N){let R=N[q];for(let k in R)h(R[k].object),delete R[k];delete N[q]}delete i[y.id]}function C(y){for(let N in i){let q=i[N];if(q[y.id]===void 0)continue;let R=q[y.id];for(let k in R)h(R[k].object),delete R[k];delete q[y.id]}}function z(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:z,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function zg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function o(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function Fg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let z=C===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!z)}function o(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function kg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ni,l=new Jt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,w=M*4,x=p.clippingState||null;o.value=x,x=h(m,d,w,f);for(let P=0;P!==w;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=o.value,m!==!0||g===null){let p=f+v*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,x=f;w!==v;++w,x+=4)a.copy(u[w]).applyMatrix4(M,l),a.normal.toArray(g,x),g[x+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Og(n){let t=new WeakMap;function e(a,l){return l===jo?a.mapping=Ps:l===Qo&&(a.mapping=Is),a}function i(a){if(a&&a.isTexture){let l=a.mapping;if(l===jo||l===Qo)if(t.has(a)){let o=t.get(a).texture;return e(o,a.mapping)}else{let o=a.image;if(o&&o.height>0){let c=new Dl(o.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let o=t.get(l);o!==void 0&&(t.delete(l),o.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ui=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,eu=[.125,.215,.35,.446,.526,.582],$i=20,Fo=new Ui,nu=new ne,ko=null,Oo=0,Bo=0,Vo=!1,Yi=(1+Math.sqrt(5))/2,ws=1/Yi,iu=[new Z(-Yi,ws,0),new Z(Yi,ws,0),new Z(-ws,0,Yi),new Z(ws,0,Yi),new Z(0,Yi,-ws),new Z(0,Yi,ws),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ko=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Oo,Bo),this._renderer.xr.enabled=Vo,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:mr,format:Pn,colorSpace:Fs,depthBuffer:!1},s=su(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=Vg(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,i,s){let l=new Je(90,1,e,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(nu),h.toneMapping=Ri,h.autoClear=!1;let f=new Ji({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new Xt(new Di,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(nu),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(l.up.set(0,o[p],0),l.lookAt(c[p],0,0)):M===1?(l.up.set(0,0,o[p]),l.lookAt(0,c[p],0)):(l.up.set(0,o[p],0),l.lookAt(0,0,c[p]));let w=this._cubeSize;na(s,M*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;let o=this._cubeSize;na(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,Fo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=iu[(s-r-1)%iu.length];this._blur(t,r-1,r,a,l)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,l){let o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):$i;g>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);let p=[],M=0;for(let C=0;C<$i;++C){let z=C/v,_=Math.exp(-z*z/2);p.push(_),C===0?M+=_:C<g&&(M+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-i;let x=this._sizeLods[s],P=3*x*(s>w-Ss?s-w+Ss:0),A=4*(this._cubeSize-x);na(e,P,A,3*x,2*x),o.setRenderTarget(e),o.render(u,Fo)}};function Bg(n){let t=[],e=[],i=[],s=n,r=n-Ss+1+eu.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);e.push(l);let o=1/l;a>n-Ss?o=eu[a-n+Ss-1]:a===0&&(o=0),i.push(o);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*f),w=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,z=A>2?0:-1,_=[C,z,0,C+2/3,z,0,C+2/3,z+1,0,C,z,0,C+2/3,z+1,0,C,z+1,0];M.set(_,v*m*A),w.set(d,g*m*A);let y=[A,A,A,A,A,A];x.set(y,p*m*A)}let P=new Ee;P.setAttribute("position",new de(M,v)),P.setAttribute("uv",new de(w,g)),P.setAttribute("faceIndex",new de(x,p)),t.push(P),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function su(n,t,e){let i=new on(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vg(n,t,e){let i=new Float32Array($i),s=new Z(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ru(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function au(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function Hg(n){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){let o=l.mapping,c=o===jo||o===Qo,h=o===Ps||o===Is;if(c||h){let u=t.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return e===null&&(e=new Ta(n)),u=c?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ta(n)),u=c?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let o=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&o++;return o===c}function r(l){let o=l.target;o.removeEventListener("dispose",r);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Gg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wg(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function o(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let w=0,x=M.length;w<x;w+=3){let P=M[w+0],A=M[w+1],C=M[w+2];d.push(P,A,A,C,C,P)}}else if(m!==void 0){let M=m.array;v=m.version;for(let w=0,x=M.length/3-1;w<x;w+=3){let P=w+0,A=w+1,C=w+2;d.push(P,A,A,C,C,P)}}else return;let g=new(qu(d)?wa:Ma)(d,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function Xg(n,t,e){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yg(n,t,e){let i=new WeakMap,s=new ue;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(l);if(d===void 0||d.count!==u){let _=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let x=l.attributes.position.count*w,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*P*4*u),C=new ya(A,x,P,u);C.type=On,C.needsUpdate=!0;let z=w*4;for(let y=0;y<u;y++){let N=g[y],q=p[y],R=M[y],k=x*P*4*y;for(let Y=0;Y<N.count;Y++){let U=Y*z;f===!0&&(s.fromBufferAttribute(N,Y),A[k+U+0]=s.x,A[k+U+1]=s.y,A[k+U+2]=s.z,A[k+U+3]=0),m===!0&&(s.fromBufferAttribute(q,Y),A[k+U+4]=s.x,A[k+U+5]=s.y,A[k+U+6]=s.z,A[k+U+7]=0),v===!0&&(s.fromBufferAttribute(R,Y),A[k+U+8]=s.x,A[k+U+9]=s.y,A[k+U+10]=s.z,A[k+U+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ee(x,P)},i.set(l,d),l.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(n,t,e,i){let s=new WeakMap;function r(o){let c=i.render.frame,h=o.geometry,u=t.get(o,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(e.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,n.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let d=o.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function l(o){let c=o.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ns=class extends an{constructor(t,e,i,s,r,a,l,o,c,h=Ts){if(h!==Ts&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ts&&(i=li),i===void 0&&h===Ds&&(i=Ls),super(null,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:Ze,this.minFilter=o!==void 0?o:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ku=new an,ou=new Ns(1,1),Ju=new ya,ju=new Il,Qu=new Sa,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $g(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),ze(e,i)}}function t1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),ze(e,i)}}function e1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),ze(e,i)}}function n1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function a1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function h1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ou.compareFunction=Xu,r=ou):r=Ku,e.setTexture2D(t||r,s)}function u1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ju,s)}function d1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qu,s)}function f1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ju,s)}function p1(n){switch(n){case 5126:return $g;case 35664:return Kg;case 35665:return Jg;case 35666:return jg;case 35674:return Qg;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}function m1(n,t){n.uniform1fv(this.addr,t)}function g1(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function v1(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function x1(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function y1(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _1(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M1(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w1(n,t){n.uniform1iv(this.addr,t)}function b1(n,t){n.uniform2iv(this.addr,t)}function S1(n,t){n.uniform3iv(this.addr,t)}function A1(n,t){n.uniform4iv(this.addr,t)}function T1(n,t){n.uniform1uiv(this.addr,t)}function E1(n,t){n.uniform2uiv(this.addr,t)}function C1(n,t){n.uniform3uiv(this.addr,t)}function R1(n,t){n.uniform4uiv(this.addr,t)}function P1(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ku,r[a])}function I1(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function L1(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qu,r[a])}function D1(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function U1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return v1;case 35666:return x1;case 35674:return y1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return w1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return A1;case 5125:return T1;case 36294:return E1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var Ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},Nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Ho=/(\w+)(\])?(\[|\.)?/g;function fu(n,t){n.seq.push(t),n.map[t.id]=t}function N1(n,t,e){let i=n.name,s=i.length;for(Ho.lastIndex=0;;){let r=Ho.exec(i),a=Ho.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){fu(e,c===void 0?new Ul(l,n,t):new Nl(l,n,t));break}else{let u=e.map[l];u===void 0&&(u=new zl(l),fu(e,u)),e=u}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);N1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function pu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z1=37297,F1=0;function k1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var mu=new Jt;function O1(n){oe._getMatrix(mu,oe.workingColorSpace,n);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ua:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+k1(n.getShaderSource(t),a)}else return s}function B1(n,t){let e=O1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V1(n,t){let e;switch(t){case d0:e="Linear";break;case f0:e="Reinhard";break;case p0:e="Cineon";break;case oc:e="ACESFilmic";break;case g0:e="AgX";break;case v0:e="Neutral";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ia=new Z;function H1(){oe.getLuminanceCoefficients(ia);let n=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function W1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function sr(n){return n!==""}function vu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(q1,Z1)}var Y1=new Map;function Z1(n,t){let e=te[t];if(e===void 0){let i=Y1.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(n){return n.replace($1,K1)}function K1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function J1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function tv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:t="ENVMAP_BLENDING_MULTIPLY";break;case h0:t="ENVMAP_BLENDING_MIX";break;case u0:t="ENVMAP_BLENDING_ADD";break}return t}function ev(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=J1(e),c=j1(e),h=Q1(e),u=tv(e),d=ev(e),f=G1(e),m=W1(r),v=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(g=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?te.tonemapping_pars_fragment:"",e.toneMapping!==Ri?V1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Fl(a),a=vu(a,e),a=xu(a,e),l=Fl(l),l=vu(l,e),l=xu(l,e),a=yu(a),l=yu(l),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+g+a,x=M+p+l,P=pu(s,s.VERTEX_SHADER,w),A=pu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(N){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(A).trim(),Y=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,A);else{let V=gu(s,P,"vertex"),B=gu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+V+`
`+B)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(R===""||k==="")&&(U=!1);U&&(N.diagnostics={runnable:Y,programLog:q,vertexShader:{log:R,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(A),z=new Cs(s,v),_=X1(s,v)}let z;this.getUniforms=function(){return z===void 0&&C(this),z};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,z1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var iv=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ol(t),e.set(t,i)),i}},Ol=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(n,t,e,i,s,r,a){let l=new _a,o=new kl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,N,q,R){let k=q.fog,Y=R.geometry,U=_.isMeshStandardMaterial?q.environment:null,V=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),B=V&&V.mapping===Da?V.image.height:null,X=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let at=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=at!==void 0?at.length:0,St=0;Y.morphAttributes.position!==void 0&&(St=1),Y.morphAttributes.normal!==void 0&&(St=2),Y.morphAttributes.color!==void 0&&(St=3);let Ct,J,ht,mt;if(X){let ie=Fn[X];Ct=ie.vertexShader,J=ie.fragmentShader}else Ct=_.vertexShader,J=_.fragmentShader,o.update(_),ht=o.getVertexShaderID(_),mt=o.getFragmentShaderID(_);let dt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),ut=R.isInstancedMesh===!0,vt=R.isBatchedMesh===!0,Dt=!!_.map,_t=!!_.matcap,Vt=!!V,G=!!_.aoMap,$t=!!_.lightMap,kt=!!_.bumpMap,Ut=!!_.normalMap,At=!!_.displacementMap,Wt=!!_.emissiveMap,Lt=!!_.metalnessMap,L=!!_.roughnessMap,b=_.anisotropy>0,tt=_.clearcoat>0,F=_.dispersion>0,T=_.iridescence>0,E=_.sheen>0,D=_.transmission>0,W=b&&!!_.anisotropyMap,H=tt&&!!_.clearcoatMap,j=tt&&!!_.clearcoatNormalMap,I=tt&&!!_.clearcoatRoughnessMap,Q=T&&!!_.iridescenceMap,lt=T&&!!_.iridescenceThicknessMap,pt=E&&!!_.sheenColorMap,ot=E&&!!_.sheenRoughnessMap,yt=!!_.specularMap,gt=!!_.specularColorMap,It=!!_.specularIntensityMap,O=D&&!!_.transmissionMap,Mt=D&&!!_.thicknessMap,nt=!!_.gradientMap,ft=!!_.alphaMap,Tt=_.alphaTest>0,wt=!!_.alphaHash,Ht=!!_.extensions,ge=Ri;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Te={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ct,fragmentShader:J,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:vt,batchingColor:vt&&R._colorsTexture!==null,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Fs,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:_t,envMap:Vt,envMapMode:Vt&&V.mapping,envMapCubeUVHeight:B,aoMap:G,lightMap:$t,bumpMap:kt,normalMap:Ut,displacementMap:d&&At,emissiveMap:Wt,normalMapObjectSpace:Ut&&_.normalMapType===w0,normalMapTangentSpace:Ut&&_.normalMapType===M0,metalnessMap:Lt,roughnessMap:L,anisotropy:b,anisotropyMap:W,clearcoat:tt,clearcoatMap:H,clearcoatNormalMap:j,clearcoatRoughnessMap:I,dispersion:F,iridescence:T,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:E,sheenColorMap:pt,sheenRoughnessMap:ot,specularMap:yt,specularColorMap:gt,specularIntensityMap:It,transmission:D,transmissionMap:O,thicknessMap:Mt,gradientMap:nt,opaque:_.transparent===!1&&_.blending===As&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:Tt,alphaHash:wt,combine:_.combine,mapUv:Dt&&v(_.map.channel),aoMapUv:G&&v(_.aoMap.channel),lightMapUv:$t&&v(_.lightMap.channel),bumpMapUv:kt&&v(_.bumpMap.channel),normalMapUv:Ut&&v(_.normalMap.channel),displacementMapUv:At&&v(_.displacementMap.channel),emissiveMapUv:Wt&&v(_.emissiveMap.channel),metalnessMapUv:Lt&&v(_.metalnessMap.channel),roughnessMapUv:L&&v(_.roughnessMap.channel),anisotropyMapUv:W&&v(_.anisotropyMap.channel),clearcoatMapUv:H&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:j&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&v(_.sheenRoughnessMap.channel),specularMapUv:yt&&v(_.specularMap.channel),specularColorMapUv:gt&&v(_.specularColorMap.channel),specularIntensityMapUv:It&&v(_.specularIntensityMap.channel),transmissionMapUv:O&&v(_.transmissionMap.channel),thicknessMapUv:Mt&&v(_.thicknessMap.channel),alphaMapUv:ft&&v(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ut||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!Y.attributes.uv&&(Dt||ft),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:R.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:St,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Wt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===Be,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)y.push(N),y.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(M(y,_),w(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){l.disableAll(),y.supportsVertexTextures&&l.enable(0),y.instancing&&l.enable(1),y.instancingColor&&l.enable(2),y.instancingMorph&&l.enable(3),y.matcap&&l.enable(4),y.envMap&&l.enable(5),y.normalMapObjectSpace&&l.enable(6),y.normalMapTangentSpace&&l.enable(7),y.clearcoat&&l.enable(8),y.iridescence&&l.enable(9),y.alphaTest&&l.enable(10),y.vertexColors&&l.enable(11),y.vertexAlphas&&l.enable(12),y.vertexUv1s&&l.enable(13),y.vertexUv2s&&l.enable(14),y.vertexUv3s&&l.enable(15),y.vertexTangents&&l.enable(16),y.anisotropy&&l.enable(17),y.alphaHash&&l.enable(18),y.batching&&l.enable(19),y.dispersion&&l.enable(20),y.batchingColor&&l.enable(21),_.push(l.mask),l.disableAll(),y.fog&&l.enable(0),y.useFog&&l.enable(1),y.flatShading&&l.enable(2),y.logarithmicDepthBuffer&&l.enable(3),y.reverseDepthBuffer&&l.enable(4),y.skinning&&l.enable(5),y.morphTargets&&l.enable(6),y.morphNormals&&l.enable(7),y.morphColors&&l.enable(8),y.premultipliedAlpha&&l.enable(9),y.shadowMapEnabled&&l.enable(10),y.doubleSided&&l.enable(11),y.flipSided&&l.enable(12),y.useDepthPacking&&l.enable(13),y.dithering&&l.enable(14),y.transmission&&l.enable(15),y.sheen&&l.enable(16),y.opaque&&l.enable(17),y.pointsUvs&&l.enable(18),y.decodeVideoTexture&&l.enable(19),y.decodeVideoTextureEmissive&&l.enable(20),y.alphaToCoverage&&l.enable(21),_.push(l.mask)}function x(_){let y=m[_.type],N;if(y){let q=Fn[y];N=Z0.clone(q.uniforms)}else N=_.uniforms;return N}function P(_,y){let N;for(let q=0,R=h.length;q<R;q++){let k=h[q];if(k.cacheKey===y){N=k,++N.usedTimes;break}}return N===void 0&&(N=new nv(n,y,_,r),h.push(N)),N}function A(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function C(_){o.remove(_)}function z(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:z}}function rv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function av(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Mu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,m,v,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function l(u,d,f,m,v,g){let p=a(u,d,f,m,v,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function o(u,d,f,m,v,g){let p=a(u,d,f,m,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||av),i.length>1&&i.sort(d||Mu),s.length>1&&s.sort(d||Mu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:o,finish:h,sort:c}}function ov(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wu,n.set(i,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new ne};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function cv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hv=0;function uv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dv(n){let t=new lv,e=cv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let s=new Z,r=new ae,a=new ae;function l(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,w=0,x=0,P=0,A=0,C=0;c.sort(uv);for(let _=0,y=c.length;_<y;_++){let N=c[_],q=N.color,R=N.intensity,k=N.distance,Y=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=q.r*R,u+=q.g*R,d+=q.b*R;else if(N.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(N.sh.coefficients[U],R);C++}else if(N.isDirectionalLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,B=e.get(N);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=N.shadow.matrix,M++}i.directional[f]=U,f++}else if(N.isSpotLight){let U=t.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(q).multiplyScalar(R),U.distance=k,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[v]=U;let V=N.shadow;if(N.map&&(i.spotLightMap[P]=N.map,P++,V.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[v]=V.matrix,N.castShadow){let B=e.get(N);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=Y,x++}v++}else if(N.isRectAreaLight){let U=t.get(N);U.color.copy(q).multiplyScalar(R),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=U,g++}else if(N.isPointLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let V=N.shadow,B=e.get(N);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=U,m++}else if(N.isHemisphereLight){let U=t.get(N);U.skyColor.copy(N.color).multiplyScalar(R),U.groundColor.copy(N.groundColor).multiplyScalar(R),i.hemi[p]=U,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let z=i.hash;(z.directionalLength!==f||z.pointLength!==m||z.spotLength!==v||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==M||z.numPointShadows!==w||z.numSpotShadows!==x||z.numSpotMaps!==P||z.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,z.directionalLength=f,z.pointLength=m,z.spotLength=v,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=M,z.numPointShadows=w,z.numSpotShadows=x,z.numSpotMaps=P,z.numLightProbes=C,i.version=hv++)}function o(c,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let w=c[p];if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(w.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(w.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:l,setupView:o,state:i}}function bu(n){let t=new dv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function l(){t.setup(e)}function o(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function fv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new bu(n),t.set(s,[l])):r>=a.length?(l=new bu(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Bl=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(n,t,e){let i=new Aa,s=new ee,r=new ee,a=new ue,l=new Bl({depthPacking:_0}),o=new Vl,c={},h=e.maxTextureSize,u={[In]:Be,[Be]:In,[Ye]:Ye},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(A,C,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ci),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let R=p!==ei&&this.type===ei,k=p===ei&&this.type!==ei;for(let Y=0,U=A.length;Y<U;Y++){let V=A[Y],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();if(s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y)),B.map===null||R===!0||k===!0){let ct=this.type!==ei?{minFilter:Ze,magFilter:Ze}:{};B.map!==null&&B.map.dispose(),B.map=new on(s.x,s.y,ct),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let at=B.getViewportCount();for(let ct=0;ct<at;ct++){let St=B.getViewport(ct);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),q.viewport(a),B.updateMatrices(V,ct),i=B.getFrustum(),x(C,z,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===ei&&M(B,z),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(_,y,N)};function M(A,C){let z=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,z,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,z,f,v,null)}function w(A,C,z,_){let y=null,N=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)y=N;else if(y=z.isPointLight===!0?o:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let q=y.uuid,R=C.uuid,k=c[q];k===void 0&&(k={},c[q]=k);let Y=k[R];Y===void 0&&(Y=y.clone(),k[R]=Y,C.addEventListener("dispose",P)),y=Y}if(y.visible=C.visible,y.wireframe=C.wireframe,_===ei?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let q=n.properties.get(y);q.light=z}return y}function x(A,C,z,_,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ei)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let R=t.update(A),k=A.material;if(Array.isArray(k)){let Y=R.groups;for(let U=0,V=Y.length;U<V;U++){let B=Y[U],X=k[B.materialIndex];if(X&&X.visible){let at=w(A,X,_,y);A.onBeforeShadow(n,A,C,z,R,at,B),n.renderBufferDirect(z,null,R,at,A,B),A.onAfterShadow(n,A,C,z,R,at,B)}}}else if(k.visible){let Y=w(A,k,_,y);A.onBeforeShadow(n,A,C,z,R,Y,null),n.renderBufferDirect(z,null,R,Y,A,null),A.onAfterShadow(n,A,C,z,R,Y,null)}}let q=A.children;for(let R=0,k=q.length;R<k;R++)x(q[R],C,z,_,y)}function P(A){A.target.removeEventListener("dispose",P);for(let z in c){let _=c[z],y=A.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var vv={[Xo]:qo,[Yo]:Ko,[Zo]:Jo,[Rs]:$o,[qo]:Xo,[Ko]:Yo,[Jo]:Zo,[$o]:Rs};function xv(n,t){function e(){let O=!1,Mt=new ue,nt=null,ft=new ue(0,0,0,0);return{setMask:function(Tt){nt!==Tt&&!O&&(n.colorMask(Tt,Tt,Tt,Tt),nt=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,wt,Ht,ge,Te){Te===!0&&(Tt*=ge,wt*=ge,Ht*=ge),Mt.set(Tt,wt,Ht,ge),ft.equals(Mt)===!1&&(n.clearColor(Tt,wt,Ht,ge),ft.copy(Mt))},reset:function(){O=!1,nt=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,Mt=!1,nt=null,ft=null,Tt=null;return{setReversed:function(wt){if(Mt!==wt){let Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ge=Tt;Tt=null,this.setClear(ge)}Mt=wt},getReversed:function(){return Mt},setTest:function(wt){wt?dt(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(wt){nt!==wt&&!O&&(n.depthMask(wt),nt=wt)},setFunc:function(wt){if(Mt&&(wt=vv[wt]),ft!==wt){switch(wt){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=wt}},setLocked:function(wt){O=wt},setClear:function(wt){Tt!==wt&&(Mt&&(wt=1-wt),n.clearDepth(wt),Tt=wt)},reset:function(){O=!1,nt=null,ft=null,Tt=null,Mt=!1}}}function s(){let O=!1,Mt=null,nt=null,ft=null,Tt=null,wt=null,Ht=null,ge=null,Te=null;return{setTest:function(ie){O||(ie?dt(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ie){Mt!==ie&&!O&&(n.stencilMask(ie),Mt=ie)},setFunc:function(ie,We,Yn){(nt!==ie||ft!==We||Tt!==Yn)&&(n.stencilFunc(ie,We,Yn),nt=ie,ft=We,Tt=Yn)},setOp:function(ie,We,Yn){(wt!==ie||Ht!==We||ge!==Yn)&&(n.stencilOp(ie,We,Yn),wt=ie,Ht=We,ge=Yn)},setLocked:function(ie){O=ie},setClear:function(ie){Te!==ie&&(n.clearStencil(ie),Te=ie)},reset:function(){O=!1,Mt=null,nt=null,ft=null,Tt=null,wt=null,Ht=null,ge=null,Te=null}}}let r=new e,a=new i,l=new s,o=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,w=null,x=null,P=null,A=null,C=new ne(0,0,0),z=0,_=!1,y=null,N=null,q=null,R=null,k=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=V>=2);let X=null,at={},ct=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Ct=new ue().fromArray(ct),J=new ue().fromArray(St);function ht(O,Mt,nt,ft){let Tt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<nt;Ht++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Mt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return wt}let mt={};mt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),dt(n.DEPTH_TEST),a.setFunc(Rs),kt(!1),Ut(Th),dt(n.CULL_FACE),G(Ci);function dt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Rt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ut(O,Mt){return u[O]!==Mt?(n.bindFramebuffer(O,Mt),u[O]=Mt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function vt(O,Mt){let nt=f,ft=!1;if(O){nt=d.get(Mt),nt===void 0&&(nt=[],d.set(Mt,nt));let Tt=O.textures;if(nt.length!==Tt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Ht=Tt.length;wt<Ht;wt++)nt[wt]=n.COLOR_ATTACHMENT0+wt;nt.length=Tt.length,ft=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(nt)}function Dt(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let _t={[ii]:n.FUNC_ADD,[Zf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};_t[Kf]=n.MIN,_t[Jf]=n.MAX;let Vt={[jf]:n.ZERO,[ac]:n.ONE,[Qf]:n.SRC_COLOR,[Wo]:n.SRC_ALPHA,[r0]:n.SRC_ALPHA_SATURATE,[i0]:n.DST_COLOR,[e0]:n.DST_ALPHA,[t0]:n.ONE_MINUS_SRC_COLOR,[ar]:n.ONE_MINUS_SRC_ALPHA,[s0]:n.ONE_MINUS_DST_COLOR,[n0]:n.ONE_MINUS_DST_ALPHA,[a0]:n.CONSTANT_COLOR,[o0]:n.ONE_MINUS_CONSTANT_COLOR,[l0]:n.CONSTANT_ALPHA,[c0]:n.ONE_MINUS_CONSTANT_ALPHA};function G(O,Mt,nt,ft,Tt,wt,Ht,ge,Te,ie){if(O===Ci){v===!0&&(Rt(n.BLEND),v=!1);return}if(v===!1&&(dt(n.BLEND),v=!0),O!==rc){if(O!==g||ie!==_){if((p!==ii||x!==ii)&&(n.blendEquation(n.FUNC_ADD),p=ii,x=ii),ie)switch(O){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ai:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ai:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,w=null,P=null,A=null,C.set(0,0,0),z=0,g=O,_=ie}return}Tt=Tt||Mt,wt=wt||nt,Ht=Ht||ft,(Mt!==p||Tt!==x)&&(n.blendEquationSeparate(_t[Mt],_t[Tt]),p=Mt,x=Tt),(nt!==M||ft!==w||wt!==P||Ht!==A)&&(n.blendFuncSeparate(Vt[nt],Vt[ft],Vt[wt],Vt[Ht]),M=nt,w=ft,P=wt,A=Ht),(ge.equals(C)===!1||Te!==z)&&(n.blendColor(ge.r,ge.g,ge.b,Te),C.copy(ge),z=Te),g=O,_=!1}function $t(O,Mt){O.side===Ye?Rt(n.CULL_FACE):dt(n.CULL_FACE);let nt=O.side===Be;Mt&&(nt=!nt),kt(nt),O.blending===As&&O.transparent===!1?G(Ci):G(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;l.setTest(ft),ft&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(O){y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),y=O)}function Ut(O){O!==Xf?(dt(n.CULL_FACE),O!==N&&(O===Th?n.cullFace(n.BACK):O===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),N=O}function At(O){O!==q&&(U&&n.lineWidth(O),q=O)}function Wt(O,Mt,nt){O?(dt(n.POLYGON_OFFSET_FILL),(R!==Mt||k!==nt)&&(n.polygonOffset(Mt,nt),R=Mt,k=nt)):Rt(n.POLYGON_OFFSET_FILL)}function Lt(O){O?dt(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function L(O){O===void 0&&(O=n.TEXTURE0+Y-1),X!==O&&(n.activeTexture(O),X=O)}function b(O,Mt,nt){nt===void 0&&(X===null?nt=n.TEXTURE0+Y-1:nt=X);let ft=at[nt];ft===void 0&&(ft={type:void 0,texture:void 0},at[nt]=ft),(ft.type!==O||ft.texture!==Mt)&&(X!==nt&&(n.activeTexture(nt),X=nt),n.bindTexture(O,Mt||mt[O]),ft.type=O,ft.texture=Mt)}function tt(){let O=at[X];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function F(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function T(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function E(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(O){Ct.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ct.copy(O))}function ot(O){J.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function yt(O,Mt){let nt=c.get(Mt);nt===void 0&&(nt=new WeakMap,c.set(Mt,nt));let ft=nt.get(O);ft===void 0&&(ft=n.getUniformBlockIndex(Mt,O.name),nt.set(O,ft))}function gt(O,Mt){let ft=c.get(Mt).get(O);o.get(Mt)!==ft&&(n.uniformBlockBinding(Mt,ft,O.__bindingPointIndex),o.set(Mt,ft))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,at={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,w=null,x=null,P=null,A=null,C=new ne(0,0,0),z=0,_=!1,y=null,N=null,q=null,R=null,k=null,Ct.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:dt,disable:Rt,bindFramebuffer:ut,drawBuffers:vt,useProgram:Dt,setBlending:G,setMaterial:$t,setFlipSided:kt,setCullFace:Ut,setLineWidth:At,setPolygonOffset:Wt,setScissorTest:Lt,activeTexture:L,bindTexture:b,unbindTexture:tt,compressedTexImage2D:F,compressedTexImage3D:T,texImage2D:Q,texImage3D:lt,updateUBOMapping:yt,uniformBlockBinding:gt,texStorage2D:j,texStorage3D:I,texSubImage2D:E,texSubImage3D:D,compressedTexSubImage2D:W,compressedTexSubImage3D:H,scissor:pt,viewport:ot,reset:It}}function Su(n,t,e,i){let s=yv(i);switch(e){case Ou:return n*t;case Vu:return n*t;case Hu:return n*t*2;case uc:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case Gu:return n*t*2/s.components*s.byteLength;case fc:return n*t*2/s.components*s.byteLength;case Bu:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case pc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case rl:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pa:case wl:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wu:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yv(n){switch(n){case oi:case zu:return{byteLength:1,components:1};case lr:case Fu:case mr:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case li:case lc:case On:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function _v(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return f?new OffscreenCanvas(L,b):va("canvas")}function v(L,b,tt){let F=1,T=Lt(L);if((T.width>tt||T.height>tt)&&(F=tt/Math.max(T.width,T.height)),F<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let E=Math.floor(F*T.width),D=Math.floor(F*T.height);u===void 0&&(u=m(E,D));let W=b?m(E,D):u;return W.width=E,W.height=D,W.getContext("2d").drawImage(L,0,0,E,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+E+"x"+D+")."),W}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,b,tt,F,T=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let E=b;if(b===n.RED&&(tt===n.FLOAT&&(E=n.R32F),tt===n.HALF_FLOAT&&(E=n.R16F),tt===n.UNSIGNED_BYTE&&(E=n.R8)),b===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(E=n.R8UI),tt===n.UNSIGNED_SHORT&&(E=n.R16UI),tt===n.UNSIGNED_INT&&(E=n.R32UI),tt===n.BYTE&&(E=n.R8I),tt===n.SHORT&&(E=n.R16I),tt===n.INT&&(E=n.R32I)),b===n.RG&&(tt===n.FLOAT&&(E=n.RG32F),tt===n.HALF_FLOAT&&(E=n.RG16F),tt===n.UNSIGNED_BYTE&&(E=n.RG8)),b===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(E=n.RG8UI),tt===n.UNSIGNED_SHORT&&(E=n.RG16UI),tt===n.UNSIGNED_INT&&(E=n.RG32UI),tt===n.BYTE&&(E=n.RG8I),tt===n.SHORT&&(E=n.RG16I),tt===n.INT&&(E=n.RG32I)),b===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(E=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(E=n.RGB16UI),tt===n.UNSIGNED_INT&&(E=n.RGB32UI),tt===n.BYTE&&(E=n.RGB8I),tt===n.SHORT&&(E=n.RGB16I),tt===n.INT&&(E=n.RGB32I)),b===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(E=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(E=n.RGBA16UI),tt===n.UNSIGNED_INT&&(E=n.RGBA32UI),tt===n.BYTE&&(E=n.RGBA8I),tt===n.SHORT&&(E=n.RGBA16I),tt===n.INT&&(E=n.RGBA32I)),b===n.RGB&&tt===n.UNSIGNED_INT_5_9_9_9_REV&&(E=n.RGB9_E5),b===n.RGBA){let D=T?Ua:oe.getTransfer(F);tt===n.FLOAT&&(E=n.RGBA32F),tt===n.HALF_FLOAT&&(E=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(E=D===ve?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT_4_4_4_4&&(E=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(E=n.RGB5_A1)}return(E===n.R16F||E===n.R32F||E===n.RG16F||E===n.RG32F||E===n.RGBA16F||E===n.RGBA32F)&&t.get("EXT_color_buffer_float"),E}function x(L,b){let tt;return L?b===null||b===li||b===Ls?tt=n.DEPTH24_STENCIL8:b===On?tt=n.DEPTH32F_STENCIL8:b===lr&&(tt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Ls?tt=n.DEPTH_COMPONENT24:b===On?tt=n.DEPTH_COMPONENT32F:b===lr&&(tt=n.DEPTH_COMPONENT16),tt}function P(L,b){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){let b=L.target;b.removeEventListener("dispose",A),z(b),b.isVideoTexture&&h.delete(b)}function C(L){let b=L.target;b.removeEventListener("dispose",C),y(b)}function z(L){let b=i.get(L);if(b.__webglInit===void 0)return;let tt=L.source,F=d.get(tt);if(F){let T=F[b.__cacheKey];T.usedTimes--,T.usedTimes===0&&_(L),Object.keys(F).length===0&&d.delete(tt)}i.remove(L)}function _(L){let b=i.get(L);n.deleteTexture(b.__webglTexture);let tt=L.source,F=d.get(tt);delete F[b.__cacheKey],a.memory.textures--}function y(L){let b=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(b.__webglFramebuffer[F]))for(let T=0;T<b.__webglFramebuffer[F].length;T++)n.deleteFramebuffer(b.__webglFramebuffer[F][T]);else n.deleteFramebuffer(b.__webglFramebuffer[F]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[F])}else{if(Array.isArray(b.__webglFramebuffer))for(let F=0;F<b.__webglFramebuffer.length;F++)n.deleteFramebuffer(b.__webglFramebuffer[F]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let F=0;F<b.__webglColorRenderbuffer.length;F++)b.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[F]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=L.textures;for(let F=0,T=tt.length;F<T;F++){let E=i.get(tt[F]);E.__webglTexture&&(n.deleteTexture(E.__webglTexture),a.memory.textures--),i.remove(tt[F])}i.remove(L)}let N=0;function q(){N=0}function R(){let L=N;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function k(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Y(L,b){let tt=i.get(L);if(L.isVideoTexture&&At(L),L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){let F=L.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(tt,L,b);return}}e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+b)}function U(L,b){let tt=i.get(L);if(L.version>0&&tt.__version!==L.version){J(tt,L,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+b)}function V(L,b){let tt=i.get(L);if(L.version>0&&tt.__version!==L.version){J(tt,L,b);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+b)}function B(L,b){let tt=i.get(L);if(L.version>0&&tt.__version!==L.version){ht(tt,L,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+b)}let X={[or]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},at={[Ze]:n.NEAREST,[x0]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[fo]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},ct={[b0]:n.NEVER,[R0]:n.ALWAYS,[S0]:n.LESS,[Xu]:n.LEQUAL,[A0]:n.EQUAL,[C0]:n.GEQUAL,[T0]:n.GREATER,[E0]:n.NOTEQUAL};function St(L,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===fo||b.magFilter===Fr||b.magFilter===kn||b.minFilter===xn||b.minFilter===fo||b.minFilter===Fr||b.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,X[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,at[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==Fr&&b.minFilter!==kn||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ct(L,b){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));let F=b.source,T=d.get(F);T===void 0&&(T={},d.set(F,T));let E=k(b);if(E!==L.__cacheKey){T[E]===void 0&&(T[E]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),T[E].usedTimes++;let D=T[L.__cacheKey];D!==void 0&&(T[L.__cacheKey].usedTimes--,D.usedTimes===0&&_(b)),L.__cacheKey=E,L.__webglTexture=T[E].texture}return tt}function J(L,b,tt){let F=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(F=n.TEXTURE_3D);let T=Ct(L,b),E=b.source;e.bindTexture(F,L.__webglTexture,n.TEXTURE0+tt);let D=i.get(E);if(E.version!==D.__version||T===!0){e.activeTexture(n.TEXTURE0+tt);let W=oe.getPrimaries(oe.workingColorSpace),H=b.colorSpace===Ei?null:oe.getPrimaries(b.colorSpace),j=b.colorSpace===Ei||W===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let I=v(b.image,!1,s.maxTextureSize);I=Wt(b,I);let Q=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),pt=w(b.internalFormat,Q,lt,b.colorSpace,b.isVideoTexture);St(F,b);let ot,yt=b.mipmaps,gt=b.isVideoTexture!==!0,It=D.__version===void 0||T===!0,O=E.dataReady,Mt=P(b,I);if(b.isDepthTexture)pt=x(b.format===Ds,b.type),It&&(gt?e.texStorage2D(n.TEXTURE_2D,1,pt,I.width,I.height):e.texImage2D(n.TEXTURE_2D,0,pt,I.width,I.height,0,Q,lt,null));else if(b.isDataTexture)if(yt.length>0){gt&&It&&e.texStorage2D(n.TEXTURE_2D,Mt,pt,yt[0].width,yt[0].height);for(let nt=0,ft=yt.length;nt<ft;nt++)ot=yt[nt],gt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ot.width,ot.height,Q,lt,ot.data):e.texImage2D(n.TEXTURE_2D,nt,pt,ot.width,ot.height,0,Q,lt,ot.data);b.generateMipmaps=!1}else gt?(It&&e.texStorage2D(n.TEXTURE_2D,Mt,pt,I.width,I.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,Q,lt,I.data)):e.texImage2D(n.TEXTURE_2D,0,pt,I.width,I.height,0,Q,lt,I.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){gt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,pt,yt[0].width,yt[0].height,I.depth);for(let nt=0,ft=yt.length;nt<ft;nt++)if(ot=yt[nt],b.format!==Pn)if(Q!==null)if(gt){if(O)if(b.layerUpdates.size>0){let Tt=Su(ot.width,ot.height,b.format,b.type);for(let wt of b.layerUpdates){let Ht=ot.data.subarray(wt*Tt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Tt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,wt,ot.width,ot.height,1,Q,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ot.width,ot.height,I.depth,Q,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,pt,ot.width,ot.height,I.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ot.width,ot.height,I.depth,Q,lt,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,pt,ot.width,ot.height,I.depth,0,Q,lt,ot.data)}else{gt&&It&&e.texStorage2D(n.TEXTURE_2D,Mt,pt,yt[0].width,yt[0].height);for(let nt=0,ft=yt.length;nt<ft;nt++)ot=yt[nt],b.format!==Pn?Q!==null?gt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ot.width,ot.height,Q,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,pt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ot.width,ot.height,Q,lt,ot.data):e.texImage2D(n.TEXTURE_2D,nt,pt,ot.width,ot.height,0,Q,lt,ot.data)}else if(b.isDataArrayTexture)if(gt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,pt,I.width,I.height,I.depth),O)if(b.layerUpdates.size>0){let nt=Su(I.width,I.height,b.format,b.type);for(let ft of b.layerUpdates){let Tt=I.data.subarray(ft*nt/I.data.BYTES_PER_ELEMENT,(ft+1)*nt/I.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,I.width,I.height,1,Q,lt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,Q,lt,I.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,pt,I.width,I.height,I.depth,0,Q,lt,I.data);else if(b.isData3DTexture)gt?(It&&e.texStorage3D(n.TEXTURE_3D,Mt,pt,I.width,I.height,I.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,Q,lt,I.data)):e.texImage3D(n.TEXTURE_3D,0,pt,I.width,I.height,I.depth,0,Q,lt,I.data);else if(b.isFramebufferTexture){if(It)if(gt)e.texStorage2D(n.TEXTURE_2D,Mt,pt,I.width,I.height);else{let nt=I.width,ft=I.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,pt,nt,ft,0,Q,lt,null),nt>>=1,ft>>=1}}else if(yt.length>0){if(gt&&It){let nt=Lt(yt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,pt,nt.width,nt.height)}for(let nt=0,ft=yt.length;nt<ft;nt++)ot=yt[nt],gt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Q,lt,ot):e.texImage2D(n.TEXTURE_2D,nt,pt,Q,lt,ot);b.generateMipmaps=!1}else if(gt){if(It){let nt=Lt(I);e.texStorage2D(n.TEXTURE_2D,Mt,pt,nt.width,nt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,lt,I)}else e.texImage2D(n.TEXTURE_2D,0,pt,Q,lt,I);g(b)&&p(F),D.__version=E.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ht(L,b,tt){if(b.image.length!==6)return;let F=Ct(L,b),T=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+tt);let E=i.get(T);if(T.version!==E.__version||F===!0){e.activeTexture(n.TEXTURE0+tt);let D=oe.getPrimaries(oe.workingColorSpace),W=b.colorSpace===Ei?null:oe.getPrimaries(b.colorSpace),H=b.colorSpace===Ei||D===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let j=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let ft=0;ft<6;ft++)!j&&!I?Q[ft]=v(b.image[ft],!0,s.maxCubemapSize):Q[ft]=I?b.image[ft].image:b.image[ft],Q[ft]=Wt(b,Q[ft]);let lt=Q[0],pt=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),yt=w(b.internalFormat,pt,ot,b.colorSpace),gt=b.isVideoTexture!==!0,It=E.__version===void 0||F===!0,O=T.dataReady,Mt=P(b,lt);St(n.TEXTURE_CUBE_MAP,b);let nt;if(j){gt&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,yt,lt.width,lt.height);for(let ft=0;ft<6;ft++){nt=Q[ft].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let wt=nt[Tt];b.format!==Pn?pt!==null?gt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt,0,0,wt.width,wt.height,pt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt,yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt,0,0,wt.width,wt.height,pt,ot,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt,yt,wt.width,wt.height,0,pt,ot,wt.data)}}}else{if(nt=b.mipmaps,gt&&It){nt.length>0&&Mt++;let ft=Lt(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,yt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(I){gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Q[ft].width,Q[ft].height,pt,ot,Q[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,yt,Q[ft].width,Q[ft].height,0,pt,ot,Q[ft].data);for(let Tt=0;Tt<nt.length;Tt++){let Ht=nt[Tt].image[ft].image;gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt+1,0,0,Ht.width,Ht.height,pt,ot,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt+1,yt,Ht.width,Ht.height,0,pt,ot,Ht.data)}}else{gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,pt,ot,Q[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,yt,pt,ot,Q[ft]);for(let Tt=0;Tt<nt.length;Tt++){let wt=nt[Tt];gt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt+1,0,0,pt,ot,wt.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt+1,yt,pt,ot,wt.image[ft])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),E.__version=T.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function mt(L,b,tt,F,T,E){let D=r.convert(tt.format,tt.colorSpace),W=r.convert(tt.type),H=w(tt.internalFormat,D,W,tt.colorSpace),j=i.get(b),I=i.get(tt);if(I.__renderTarget=b,!j.__hasExternalTextures){let Q=Math.max(1,b.width>>E),lt=Math.max(1,b.height>>E);T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?e.texImage3D(T,E,H,Q,lt,b.depth,0,D,W,null):e.texImage2D(T,E,H,Q,lt,0,D,W,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ut(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,T,I.__webglTexture,0,kt(b)):(T===n.TEXTURE_2D||T>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,T,I.__webglTexture,E),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(L,b,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){let F=b.depthTexture,T=F&&F.isDepthTexture?F.type:null,E=x(b.stencilBuffer,T),D=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=kt(b);Ut(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,E,b.width,b.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,E,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,E,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,L)}else{let F=b.textures;for(let T=0;T<F.length;T++){let E=F[T],D=r.convert(E.format,E.colorSpace),W=r.convert(E.type),H=w(E.internalFormat,D,W,E.colorSpace),j=kt(b);tt&&Ut(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,H,b.width,b.height):Ut(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,H,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,H,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(b.depthTexture);F.__renderTarget=b,(!F.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let T=F.__webglTexture,E=kt(b);if(b.depthTexture.format===Ts)Ut(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0,E):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0);else if(b.depthTexture.format===Ds)Ut(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0,E):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0);else throw new Error("Unknown depthTexture format")}function ut(L){let b=i.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let F=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),F){let T=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,F.removeEventListener("dispose",T)};F.addEventListener("dispose",T),b.__depthDisposeCallback=T}b.__boundDepthTexture=F}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,L)}else if(tt){b.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[F]),b.__webglDepthbuffer[F]===void 0)b.__webglDepthbuffer[F]=n.createRenderbuffer(),dt(b.__webglDepthbuffer[F],L,!1);else{let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=b.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,E),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,E)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),dt(b.__webglDepthbuffer,L,!1);else{let F=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,T),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,T)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(L,b,tt){let F=i.get(L);b!==void 0&&mt(F.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&ut(L)}function Dt(L){let b=L.texture,tt=i.get(L),F=i.get(b);L.addEventListener("dispose",C);let T=L.textures,E=L.isWebGLCubeRenderTarget===!0,D=T.length>1;if(D||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=b.version,a.memory.textures++),E){tt.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[W]=[];for(let H=0;H<b.mipmaps.length;H++)tt.__webglFramebuffer[W][H]=n.createFramebuffer()}else tt.__webglFramebuffer[W]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)tt.__webglFramebuffer[W]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(D)for(let W=0,H=T.length;W<H;W++){let j=i.get(T[W]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ut(L)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let W=0;W<T.length;W++){let H=T[W];tt.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[W]);let j=r.convert(H.format,H.colorSpace),I=r.convert(H.type),Q=w(H.internalFormat,j,I,H.colorSpace,L.isXRRenderTarget===!0),lt=kt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Q,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,tt.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(E){e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),St(n.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)mt(tt.__webglFramebuffer[W][H],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,H);else mt(tt.__webglFramebuffer[W],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(D){for(let W=0,H=T.length;W<H;W++){let j=T[W],I=i.get(j);e.bindTexture(n.TEXTURE_2D,I.__webglTexture),St(n.TEXTURE_2D,j),mt(tt.__webglFramebuffer,L,j,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,0),g(j)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let W=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(W=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(W,F.__webglTexture),St(W,b),b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)mt(tt.__webglFramebuffer[H],L,b,n.COLOR_ATTACHMENT0,W,H);else mt(tt.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,W,0);g(b)&&p(W),e.unbindTexture()}L.depthBuffer&&ut(L)}function _t(L){let b=L.textures;for(let tt=0,F=b.length;tt<F;tt++){let T=b[tt];if(g(T)){let E=M(L),D=i.get(T).__webglTexture;e.bindTexture(E,D),p(E),e.unbindTexture()}}}let Vt=[],G=[];function $t(L){if(L.samples>0){if(Ut(L)===!1){let b=L.textures,tt=L.width,F=L.height,T=n.COLOR_BUFFER_BIT,E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=i.get(L),W=b.length>1;if(W)for(let H=0;H<b.length;H++)e.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let H=0;H<b.length;H++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(T|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(T|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,D.__webglColorRenderbuffer[H]);let j=i.get(b[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,tt,F,0,0,tt,F,T,n.NEAREST),o===!0&&(Vt.length=0,G.length=0,Vt.push(n.COLOR_ATTACHMENT0+H),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Vt.push(E),G.push(E),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let H=0;H<b.length;H++){e.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,D.__webglColorRenderbuffer[H]);let j=i.get(b[H]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&o){let b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function kt(L){return Math.min(s.maxSamples,L.samples)}function Ut(L){let b=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Wt(L,b){let tt=L.colorSpace,F=L.format,T=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==Fs&&tt!==Ei&&(oe.getTransfer(tt)===ve?(F!==Pn||T!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}function Lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=vt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ut}function Mv(n,t){function e(i,s=Ei){let r,a=oe.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===Fu)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===mr)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===Bu)return n.RGB;if(i===Pn)return n.RGBA;if(i===Vu)return n.LUMINANCE;if(i===Hu)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===uc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===fa)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl||i===yl||i===_l||i===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===wl||i===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pa)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wu||i===Sl||i===Al||i===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hl=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bn=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:bv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new Gl,g=e.getContextAttributes(),p=null,M=null,w=[],x=[],P=new ee,A=null,C=new Je;C.viewport=new ue;let z=new Je;z.viewport=new ue;let _=[C,z],y=new Hl,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=w[J];return ht===void 0&&(ht=new rr,w[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=w[J];return ht===void 0&&(ht=new rr,w[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=w[J];return ht===void 0&&(ht=new rr,w[J]=ht),ht.getHandSpace()};function R(J){let ht=x.indexOf(J.inputSource);if(ht===-1)return;let mt=w[ht];mt!==void 0&&(mt.update(J.inputSource,J.frame,c||a),mt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<w.length;J++){let ht=x[J];ht!==null&&(x[J]=null,w[J].disconnect(ht))}N=null,q=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new on(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,mt=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Ds:Ts,mt=g.stencil?Ls:li);let Rt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new on(d.textureWidth,d.textureHeight,{format:Pn,type:oi,depthTexture:new Ns(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(J){for(let ht=0;ht<J.removed.length;ht++){let mt=J.removed[ht],dt=x.indexOf(mt);dt>=0&&(x[dt]=null,w[dt].disconnect(mt))}for(let ht=0;ht<J.added.length;ht++){let mt=J.added[ht],dt=x.indexOf(mt);if(dt===-1){for(let ut=0;ut<w.length;ut++)if(ut>=x.length){x.push(mt),dt=ut;break}else if(x[ut]===null){x[ut]=mt,dt=ut;break}if(dt===-1)break}let Rt=w[dt];Rt&&Rt.connect(mt)}}let U=new Z,V=new Z;function B(J,ht,mt){U.setFromMatrixPosition(ht.matrixWorld),V.setFromMatrixPosition(mt.matrixWorld);let dt=U.distanceTo(V),Rt=ht.projectionMatrix.elements,ut=mt.projectionMatrix.elements,vt=Rt[14]/(Rt[10]-1),Dt=Rt[14]/(Rt[10]+1),_t=(Rt[9]+1)/Rt[5],Vt=(Rt[9]-1)/Rt[5],G=(Rt[8]-1)/Rt[0],$t=(ut[8]+1)/ut[0],kt=vt*G,Ut=vt*$t,At=dt/(-G+$t),Wt=At*-G;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Wt),J.translateZ(At),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Lt=vt+At,L=Dt+At,b=kt-Wt,tt=Ut+(dt-Wt),F=_t*Dt/L*Lt,T=Vt*Dt/L*Lt;J.projectionMatrix.makePerspective(b,tt,F,T,Lt,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function X(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ht=J.near,mt=J.far;v.texture!==null&&(v.depthNear>0&&(ht=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),y.near=z.near=C.near=ht,y.far=z.far=C.far=mt,(N!==y.near||q!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),N=y.near,q=y.far),C.layers.mask=J.layers.mask|2,z.layers.mask=J.layers.mask|4,y.layers.mask=C.layers.mask|z.layers.mask;let dt=J.parent,Rt=y.cameras;X(y,dt);for(let ut=0;ut<Rt.length;ut++)X(Rt[ut],dt);Rt.length===2?B(y,C,z):y.projectionMatrix.copy(C.projectionMatrix),at(J,y,dt)};function at(J,ht,mt){mt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Cl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ct=null;function St(J,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let dt=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let ut=0;ut<mt.length;ut++){let vt=mt[ut],Dt=null;if(f!==null)Dt=f.getViewport(vt);else{let Vt=u.getViewSubImage(d,vt);Dt=Vt.viewport,ut===0&&(t.setRenderTargetTextures(M,Vt.colorTexture,d.ignoreDepthValues?void 0:Vt.depthStencilTexture),t.setRenderTarget(M))}let _t=_[ut];_t===void 0&&(_t=new Je,_t.layers.enable(ut),_t.viewport=new ue,_[ut]=_t),_t.matrix.fromArray(vt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(vt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ut===0&&(y.matrix.copy(_t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(_t)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let ut=u.getDepthInformation(mt[0]);ut&&ut.isValid&&ut.texture&&v.init(t,ut,s.renderState)}}for(let mt=0;mt<w.length;mt++){let dt=x[mt],Rt=w[mt];dt!==null&&Rt!==void 0&&Rt.update(dt,ht,c||a)}ct&&ct(J,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),m=null}let Ct=new $u;Ct.setAnimationLoop(St),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},qi=new ui,Av=new ae;function Tv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Zu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?o(g,p,M,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Be&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Be&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,x=M.envMapRotation;w&&(g.envMap.value=w,qi.copy(x),qi.x*=-1,qi.y*=-1,qi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(qi)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ev(n,t,e,i){let s={},r={},a=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(M,w){let x=w.program;i.uniformBlockBinding(M,x)}function c(M,w){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));let P=w.program;i.updateUBOMapping(M,P);let A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){let w=u();M.__bindingPointIndex=w;let x=n.createBuffer(),P=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function u(){for(let M=0;M<l;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let w=s[M.id],x=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,C=x.length;A<C;A++){let z=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,y=z.length;_<y;_++){let N=z[_];if(f(N,A,_,P)===!0){let q=N.__offset,R=Array.isArray(N.value)?N.value:[N.value],k=0;for(let Y=0;Y<R.length;Y++){let U=R[Y],V=v(U);typeof U=="number"||typeof U=="boolean"?(N.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,q+k,N.__data)):U.isMatrix3?(N.__data[0]=U.elements[0],N.__data[1]=U.elements[1],N.__data[2]=U.elements[2],N.__data[3]=0,N.__data[4]=U.elements[3],N.__data[5]=U.elements[4],N.__data[6]=U.elements[5],N.__data[7]=0,N.__data[8]=U.elements[6],N.__data[9]=U.elements[7],N.__data[10]=U.elements[8],N.__data[11]=0):(U.toArray(N.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,x,P){let A=M.value,C=w+"_"+x;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let z=P[C];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return P[C]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function m(M){let w=M.uniforms,x=0,P=16;for(let C=0,z=w.length;C<z;C++){let _=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,N=_.length;y<N;y++){let q=_[y],R=Array.isArray(q.value)?q.value:[q.value];for(let k=0,Y=R.length;k<Y;k++){let U=R[k],V=v(U),B=x%P,X=B%V.boundary,at=B+X;x+=X,at!==0&&P-at<V.storage&&(x+=P-at),q.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=x,x+=V.storage}}}let A=x%P;return A>0&&(x+=P-A),M.__size=x,M.__cache={},this}function v(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){let w=M.target;w.removeEventListener("dispose",g);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:o,update:c,dispose:p}}var Ea=class{constructor(t={}){let{canvas:e=I0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Ri,this.toneMappingExposure=1;let x=this,P=!1,A=0,C=0,z=null,_=-1,y=null,N=new ue,q=new ue,R=null,k=new ne(0),Y=0,U=e.width,V=e.height,B=1,X=null,at=null,ct=new ue(0,0,U,V),St=new ue(0,0,U,V),Ct=!1,J=new Aa,ht=!1,mt=!1,dt=new ae,Rt=new ae,ut=new Z,vt=new ue,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Vt(){return z===null?B:1}let G=i;function $t(S,$){return e.getContext(S,$)}try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),G===null){let $="webgl2";if(G=$t($,S),G===null)throw $t($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let kt,Ut,At,Wt,Lt,L,b,tt,F,T,E,D,W,H,j,I,Q,lt,pt,ot,yt,gt,It,O;function Mt(){kt=new Gg(G),kt.init(),gt=new Mv(G,kt),Ut=new Fg(G,kt,t,gt),At=new xv(G,kt),Ut.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Wt=new qg(G),Lt=new rv,L=new _v(G,kt,At,Lt,Ut,gt,Wt),b=new Og(x),tt=new Hg(x),F=new Q0(G),It=new Ng(G,F),T=new Wg(G,F,Wt,It),E=new Zg(G,T,F,Wt),pt=new Yg(G,Ut,L),I=new kg(Lt),D=new sv(x,b,tt,kt,Ut,It,I),W=new Tv(x,Lt),H=new ov,j=new fv(kt),lt=new Ug(x,b,tt,At,E,f,o),Q=new gv(x,E,Ut),O=new Ev(G,Wt,Ut,At),ot=new zg(G,kt,Wt),yt=new Xg(G,kt,Wt),Wt.programs=D.programs,x.capabilities=Ut,x.extensions=kt,x.properties=Lt,x.renderLists=H,x.shadowMap=Q,x.state=At,x.info=Wt}Mt();let nt=new Wl(x,G);this.xr=nt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(U,V,!1))},this.getSize=function(S){return S.set(U,V)},this.setSize=function(S,$,it=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=S,V=$,e.width=Math.floor(S*B),e.height=Math.floor($*B),it===!0&&(e.style.width=S+"px",e.style.height=$+"px"),this.setViewport(0,0,S,$)},this.getDrawingBufferSize=function(S){return S.set(U*B,V*B).floor()},this.setDrawingBufferSize=function(S,$,it){U=S,V=$,B=it,e.width=Math.floor(S*it),e.height=Math.floor($*it),this.setViewport(0,0,S,$)},this.getCurrentViewport=function(S){return S.copy(N)},this.getViewport=function(S){return S.copy(ct)},this.setViewport=function(S,$,it,st){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,$,it,st),At.viewport(N.copy(ct).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(St)},this.setScissor=function(S,$,it,st){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,$,it,st),At.scissor(q.copy(St).multiplyScalar(B).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){At.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){at=S},this.getClearColor=function(S){return S.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(S=!0,$=!0,it=!0){let st=0;if(S){let K=!1;if(z!==null){let bt=z.texture.format;K=bt===pc||bt===fc||bt===dc}if(K){let bt=z.texture.type,Pt=bt===oi||bt===li||bt===lr||bt===Ls||bt===cc||bt===hc,Nt=lt.getClearColor(),zt=lt.getClearAlpha(),qt=Nt.r,Kt=Nt.g,Ft=Nt.b;Pt?(m[0]=qt,m[1]=Kt,m[2]=Ft,m[3]=zt,G.clearBufferuiv(G.COLOR,0,m)):(v[0]=qt,v[1]=Kt,v[2]=Ft,v[3]=zt,G.clearBufferiv(G.COLOR,0,v))}else st|=G.COLOR_BUFFER_BIT}$&&(st|=G.DEPTH_BUFFER_BIT),it&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),H.dispose(),j.dispose(),Lt.dispose(),b.dispose(),tt.dispose(),E.dispose(),It.dispose(),O.dispose(),D.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",rh),nt.removeEventListener("sessionend",ah),Bi.stop()};function ft(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=Wt.autoReset,$=Q.enabled,it=Q.autoUpdate,st=Q.needsUpdate,K=Q.type;Mt(),Wt.autoReset=S,Q.enabled=$,Q.autoUpdate=it,Q.needsUpdate=st,Q.type=K}function wt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){let $=S.target;$.removeEventListener("dispose",Ht),ge($)}function ge(S){Te(S),Lt.remove(S)}function Te(S){let $=Lt.get(S).programs;$!==void 0&&($.forEach(function(it){D.releaseProgram(it)}),S.isShaderMaterial&&D.releaseShaderCache(S))}this.renderBufferDirect=function(S,$,it,st,K,bt){$===null&&($=Dt);let Pt=K.isMesh&&K.matrixWorld.determinant()<0,Nt=Cf(S,$,it,st,K);At.setMaterial(st,Pt);let zt=it.index,qt=1;if(st.wireframe===!0){if(zt=T.getWireframeAttribute(it),zt===void 0)return;qt=2}let Kt=it.drawRange,Ft=it.attributes.position,ce=Kt.start*qt,ye=(Kt.start+Kt.count)*qt;bt!==null&&(ce=Math.max(ce,bt.start*qt),ye=Math.min(ye,(bt.start+bt.count)*qt)),zt!==null?(ce=Math.max(ce,0),ye=Math.min(ye,zt.count)):Ft!=null&&(ce=Math.max(ce,0),ye=Math.min(ye,Ft.count));let _e=ye-ce;if(_e<0||_e===1/0)return;It.setup(K,st,Nt,it,zt);let nn,fe=ot;if(zt!==null&&(nn=F.get(zt),fe=yt,fe.setIndex(nn)),K.isMesh)st.wireframe===!0?(At.setLineWidth(st.wireframeLinewidth*Vt()),fe.setMode(G.LINES)):fe.setMode(G.TRIANGLES);else if(K.isLine){let Ot=st.linewidth;Ot===void 0&&(Ot=1),At.setLineWidth(Ot*Vt()),K.isLineSegments?fe.setMode(G.LINES):K.isLineLoop?fe.setMode(G.LINE_LOOP):fe.setMode(G.LINE_STRIP)}else K.isPoints?fe.setMode(G.POINTS):K.isSprite&&fe.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)fe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))fe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ot=K._multiDrawStarts,Zn=K._multiDrawCounts,pe=K._multiDrawCount,Tn=zt?F.get(zt).bytesPerElement:1,ls=Lt.get(st).currentProgram.getUniforms();for(let ln=0;ln<pe;ln++)ls.setValue(G,"_gl_DrawID",ln),fe.render(Ot[ln]/Tn,Zn[ln])}else if(K.isInstancedMesh)fe.renderInstances(ce,_e,K.count);else if(it.isInstancedBufferGeometry){let Ot=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Zn=Math.min(it.instanceCount,Ot);fe.renderInstances(ce,_e,Zn)}else fe.render(ce,_e)};function ie(S,$,it){S.transparent===!0&&S.side===Ye&&S.forceSinglePass===!1?(S.side=Be,S.needsUpdate=!0,Ur(S,$,it),S.side=In,S.needsUpdate=!0,Ur(S,$,it),S.side=Ye):Ur(S,$,it)}this.compile=function(S,$,it=null){it===null&&(it=S),p=j.get(it),p.init($),w.push(p),it.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),S!==it&&S.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let st=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Nt=bt[Pt];ie(Nt,it,K),st.add(Nt)}else ie(bt,it,K),st.add(bt)}),w.pop(),p=null,st},this.compileAsync=function(S,$,it=null){let st=this.compile(S,$,it);return new Promise(K=>{function bt(){if(st.forEach(function(Pt){Lt.get(Pt).currentProgram.isReady()&&st.delete(Pt)}),st.size===0){K(S);return}setTimeout(bt,10)}kt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let We=null;function Yn(S){We&&We(S)}function rh(){Bi.stop()}function ah(){Bi.start()}let Bi=new $u;Bi.setAnimationLoop(Yn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(S){We=S,nt.setAnimationLoop(S),S===null?Bi.stop():Bi.start()},nt.addEventListener("sessionstart",rh),nt.addEventListener("sessionend",ah),this.render=function(S,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera($),$=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,$,z),p=j.get(S,w.length),p.init($),w.push(p),Rt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),J.setFromProjectionMatrix(Rt),mt=this.localClippingEnabled,ht=I.init(this.clippingPlanes,mt),g=H.get(S,M.length),g.init(),M.push(g),nt.enabled===!0&&nt.isPresenting===!0){let bt=x.xr.getDepthSensingMesh();bt!==null&&ro(bt,$,-1/0,x.sortObjects)}ro(S,$,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,at),_t=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,_t&&lt.addToRenderList(g,S),this.info.render.frame++,ht===!0&&I.beginShadows();let it=p.state.shadowsArray;Q.render(it,S,$),ht===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,K=g.transmissive;if(p.setupLights(),$.isArrayCamera){let bt=$.cameras;if(K.length>0)for(let Pt=0,Nt=bt.length;Pt<Nt;Pt++){let zt=bt[Pt];lh(st,K,S,zt)}_t&&lt.render(S);for(let Pt=0,Nt=bt.length;Pt<Nt;Pt++){let zt=bt[Pt];oh(g,S,zt,zt.viewport)}}else K.length>0&&lh(st,K,S,$),_t&&lt.render(S),oh(g,S,$);z!==null&&(L.updateMultisampleRenderTarget(z),L.updateRenderTargetMipmap(z)),S.isScene===!0&&S.onAfterRender(x,S,$),It.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],ht===!0&&I.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ro(S,$,it,st){if(S.visible===!1)return;if(S.layers.test($.layers)){if(S.isGroup)it=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update($);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){st&&vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Rt);let Pt=E.update(S),Nt=S.material;Nt.visible&&g.push(S,Pt,Nt,it,vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let Pt=E.update(S),Nt=S.material;if(st&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),vt.copy(S.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),vt.copy(Pt.boundingSphere.center)),vt.applyMatrix4(S.matrixWorld).applyMatrix4(Rt)),Array.isArray(Nt)){let zt=Pt.groups;for(let qt=0,Kt=zt.length;qt<Kt;qt++){let Ft=zt[qt],ce=Nt[Ft.materialIndex];ce&&ce.visible&&g.push(S,Pt,ce,it,vt.z,Ft)}}else Nt.visible&&g.push(S,Pt,Nt,it,vt.z,null)}}let bt=S.children;for(let Pt=0,Nt=bt.length;Pt<Nt;Pt++)ro(bt[Pt],$,it,st)}function oh(S,$,it,st){let K=S.opaque,bt=S.transmissive,Pt=S.transparent;p.setupLightsView(it),ht===!0&&I.setGlobalState(x.clippingPlanes,it),st&&At.viewport(N.copy(st)),K.length>0&&Dr(K,$,it),bt.length>0&&Dr(bt,$,it),Pt.length>0&&Dr(Pt,$,it),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function lh(S,$,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new on(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?mr:oi,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let bt=p.state.transmissionRenderTarget[st.id],Pt=st.viewport||N;bt.setSize(Pt.z,Pt.w);let Nt=x.getRenderTarget();x.setRenderTarget(bt),x.getClearColor(k),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),_t&&lt.render(it);let zt=x.toneMapping;x.toneMapping=Ri;let qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),ht===!0&&I.setGlobalState(x.clippingPlanes,st),Dr(S,it,st),L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ft=0,ce=$.length;Ft<ce;Ft++){let ye=$[Ft],_e=ye.object,nn=ye.geometry,fe=ye.material,Ot=ye.group;if(fe.side===Ye&&_e.layers.test(st.layers)){let Zn=fe.side;fe.side=Be,fe.needsUpdate=!0,ch(_e,it,st,nn,fe,Ot),fe.side=Zn,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt))}x.setRenderTarget(Nt),x.setClearColor(k,Y),qt!==void 0&&(st.viewport=qt),x.toneMapping=zt}function Dr(S,$,it){let st=$.isScene===!0?$.overrideMaterial:null;for(let K=0,bt=S.length;K<bt;K++){let Pt=S[K],Nt=Pt.object,zt=Pt.geometry,qt=st===null?Pt.material:st,Kt=Pt.group;Nt.layers.test(it.layers)&&ch(Nt,$,it,zt,qt,Kt)}}function ch(S,$,it,st,K,bt){S.onBeforeRender(x,$,it,st,K,bt),S.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(x,$,it,st,S,bt),K.transparent===!0&&K.side===Ye&&K.forceSinglePass===!1?(K.side=Be,K.needsUpdate=!0,x.renderBufferDirect(it,$,st,K,S,bt),K.side=In,K.needsUpdate=!0,x.renderBufferDirect(it,$,st,K,S,bt),K.side=Ye):x.renderBufferDirect(it,$,st,K,S,bt),S.onAfterRender(x,$,it,st,K,bt)}function Ur(S,$,it){$.isScene!==!0&&($=Dt);let st=Lt.get(S),K=p.state.lights,bt=p.state.shadowsArray,Pt=K.state.version,Nt=D.getParameters(S,K.state,bt,$,it),zt=D.getProgramCacheKey(Nt),qt=st.programs;st.environment=S.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(S.isMeshStandardMaterial?tt:b).get(S.envMap||st.environment),st.envMapRotation=st.environment!==null&&S.envMap===null?$.environmentRotation:S.envMapRotation,qt===void 0&&(S.addEventListener("dispose",Ht),qt=new Map,st.programs=qt);let Kt=qt.get(zt);if(Kt!==void 0){if(st.currentProgram===Kt&&st.lightsStateVersion===Pt)return uh(S,Nt),Kt}else Nt.uniforms=D.getUniforms(S),S.onBeforeCompile(Nt,x),Kt=D.acquireProgram(Nt,zt),qt.set(zt,Kt),st.uniforms=Nt.uniforms;let Ft=st.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=I.uniform),uh(S,Nt),st.needsLights=Pf(S),st.lightsStateVersion=Pt,st.needsLights&&(Ft.ambientLightColor.value=K.state.ambient,Ft.lightProbe.value=K.state.probe,Ft.directionalLights.value=K.state.directional,Ft.directionalLightShadows.value=K.state.directionalShadow,Ft.spotLights.value=K.state.spot,Ft.spotLightShadows.value=K.state.spotShadow,Ft.rectAreaLights.value=K.state.rectArea,Ft.ltc_1.value=K.state.rectAreaLTC1,Ft.ltc_2.value=K.state.rectAreaLTC2,Ft.pointLights.value=K.state.point,Ft.pointLightShadows.value=K.state.pointShadow,Ft.hemisphereLights.value=K.state.hemi,Ft.directionalShadowMap.value=K.state.directionalShadowMap,Ft.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ft.spotShadowMap.value=K.state.spotShadowMap,Ft.spotLightMatrix.value=K.state.spotLightMatrix,Ft.spotLightMap.value=K.state.spotLightMap,Ft.pointShadowMap.value=K.state.pointShadowMap,Ft.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=Kt,st.uniformsList=null,Kt}function hh(S){if(S.uniformsList===null){let $=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue($.seq,S.uniforms)}return S.uniformsList}function uh(S,$){let it=Lt.get(S);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function Cf(S,$,it,st,K){$.isScene!==!0&&($=Dt),L.resetTextureUnits();let bt=$.fog,Pt=st.isMeshStandardMaterial?$.environment:null,Nt=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Fs,zt=(st.isMeshStandardMaterial?tt:b).get(st.envMap||Pt),qt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ft=!!it.morphAttributes.position,ce=!!it.morphAttributes.normal,ye=!!it.morphAttributes.color,_e=Ri;st.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(_e=x.toneMapping);let nn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,fe=nn!==void 0?nn.length:0,Ot=Lt.get(st),Zn=p.state.lights;if(ht===!0&&(mt===!0||S!==y)){let mn=S===y&&st.id===_;I.setState(st,S,mn)}let pe=!1;st.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Zn.state.version||Ot.outputColorSpace!==Nt||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==zt||st.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==I.numPlanes||Ot.numIntersection!==I.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==Kt||Ot.morphTargets!==Ft||Ot.morphNormals!==ce||Ot.morphColors!==ye||Ot.toneMapping!==_e||Ot.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Ot.__version=st.version);let Tn=Ot.currentProgram;pe===!0&&(Tn=Ur(st,$,K));let ls=!1,ln=!1,Ys=!1,Me=Tn.getUniforms(),zn=Ot.uniforms;if(At.useProgram(Tn.program)&&(ls=!0,ln=!0,Ys=!0),st.id!==_&&(_=st.id,ln=!0),ls||y!==S){At.buffers.depth.getReversed()?(dt.copy(S.projectionMatrix),D0(dt),U0(dt),Me.setValue(G,"projectionMatrix",dt)):Me.setValue(G,"projectionMatrix",S.projectionMatrix),Me.setValue(G,"viewMatrix",S.matrixWorldInverse);let xi=Me.map.cameraPosition;xi!==void 0&&xi.setValue(G,ut.setFromMatrixPosition(S.matrixWorld)),Ut.logarithmicDepthBuffer&&Me.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Me.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,ln=!0,Ys=!0)}if(K.isSkinnedMesh){Me.setOptional(G,K,"bindMatrix"),Me.setOptional(G,K,"bindMatrixInverse");let mn=K.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Me.setValue(G,"boneTexture",mn.boneTexture,L))}K.isBatchedMesh&&(Me.setOptional(G,K,"batchingTexture"),Me.setValue(G,"batchingTexture",K._matricesTexture,L),Me.setOptional(G,K,"batchingIdTexture"),Me.setValue(G,"batchingIdTexture",K._indirectTexture,L),Me.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Me.setValue(G,"batchingColorTexture",K._colorsTexture,L));let Zs=it.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&pt.update(K,it,Tn),(ln||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,Me.setValue(G,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(zn.envMap.value=zt,zn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(zn.envMapIntensity.value=$.environmentIntensity),ln&&(Me.setValue(G,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Rf(zn,Ys),bt&&st.fog===!0&&W.refreshFogUniforms(zn,bt),W.refreshMaterialUniforms(zn,st,B,V,p.state.transmissionRenderTarget[S.id]),Cs.upload(G,hh(Ot),zn,L)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Cs.upload(G,hh(Ot),zn,L),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Me.setValue(G,"center",K.center),Me.setValue(G,"modelViewMatrix",K.modelViewMatrix),Me.setValue(G,"normalMatrix",K.normalMatrix),Me.setValue(G,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let mn=st.uniformsGroups;for(let xi=0,yi=mn.length;xi<yi;xi++){let dh=mn[xi];O.update(dh,Tn),O.bind(dh,Tn)}}return Tn}function Rf(S,$){S.ambientLightColor.needsUpdate=$,S.lightProbe.needsUpdate=$,S.directionalLights.needsUpdate=$,S.directionalLightShadows.needsUpdate=$,S.pointLights.needsUpdate=$,S.pointLightShadows.needsUpdate=$,S.spotLights.needsUpdate=$,S.spotLightShadows.needsUpdate=$,S.rectAreaLights.needsUpdate=$,S.hemisphereLights.needsUpdate=$}function Pf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,$,it){Lt.get(S.texture).__webglTexture=$,Lt.get(S.depthTexture).__webglTexture=it;let st=Lt.get(S);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,$){let it=Lt.get(S);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(S,$=0,it=0){z=S,A=$,C=it;let st=!0,K=null,bt=!1,Pt=!1;if(S){let zt=Lt.get(S);if(zt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(G.FRAMEBUFFER,null),st=!1;else if(zt.__webglFramebuffer===void 0)L.setupRenderTarget(S);else if(zt.__hasExternalTextures)L.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(zt.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Pt=!0);let Kt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Kt[$])?K=Kt[$][it]:K=Kt[$],bt=!0):S.samples>0&&L.useMultisampledRTT(S)===!1?K=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Kt)?K=Kt[it]:K=Kt,N.copy(S.viewport),q.copy(S.scissor),R=S.scissorTest}else N.copy(ct).multiplyScalar(B).floor(),q.copy(St).multiplyScalar(B).floor(),R=Ct;if(At.bindFramebuffer(G.FRAMEBUFFER,K)&&st&&At.drawBuffers(S,K),At.viewport(N),At.scissor(q),At.setScissorTest(R),bt){let zt=Lt.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,it)}else if(Pt){let zt=Lt.get(S.texture),qt=$||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.__webglTexture,it||0,qt)}_=-1},this.readRenderTargetPixels=function(S,$,it,st,K,bt,Pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){At.bindFramebuffer(G.FRAMEBUFFER,Nt);try{let zt=S.texture,qt=zt.format,Kt=zt.type;if(!Ut.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=S.width-st&&it>=0&&it<=S.height-K&&G.readPixels($,it,st,K,gt.convert(qt),gt.convert(Kt),bt)}finally{let zt=z!==null?Lt.get(z).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,$,it,st,K,bt,Pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){let zt=S.texture,qt=zt.format,Kt=zt.type;if(!Ut.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=S.width-st&&it>=0&&it<=S.height-K){At.bindFramebuffer(G.FRAMEBUFFER,Nt);let Ft=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ft),G.bufferData(G.PIXEL_PACK_BUFFER,bt.byteLength,G.STREAM_READ),G.readPixels($,it,st,K,gt.convert(qt),gt.convert(Kt),0);let ce=z!==null?Lt.get(z).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,ce);let ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await L0(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ft),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,bt),G.deleteBuffer(Ft),G.deleteSync(ye),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,$=null,it=0){S.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1]);let st=Math.pow(2,-it),K=Math.floor(S.image.width*st),bt=Math.floor(S.image.height*st),Pt=$!==null?$.x:0,Nt=$!==null?$.y:0;L.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Pt,Nt,K,bt),At.unbindTexture()},this.copyTextureToTexture=function(S,$,it=null,st=null,K=0){S.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,S=arguments[1],$=arguments[2],K=arguments[3]||0,it=null);let bt,Pt,Nt,zt,qt,Kt,Ft,ce,ye,_e=S.isCompressedTexture?S.mipmaps[K]:S.image;it!==null?(bt=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Nt=it.isBox3?it.max.z-it.min.z:1,zt=it.min.x,qt=it.min.y,Kt=it.isBox3?it.min.z:0):(bt=_e.width,Pt=_e.height,Nt=_e.depth||1,zt=0,qt=0,Kt=0),st!==null?(Ft=st.x,ce=st.y,ye=st.z):(Ft=0,ce=0,ye=0);let nn=gt.convert($.format),fe=gt.convert($.type),Ot;$.isData3DTexture?(L.setTexture3D($,0),Ot=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(L.setTexture2DArray($,0),Ot=G.TEXTURE_2D_ARRAY):(L.setTexture2D($,0),Ot=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Zn=G.getParameter(G.UNPACK_ROW_LENGTH),pe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Tn=G.getParameter(G.UNPACK_SKIP_PIXELS),ls=G.getParameter(G.UNPACK_SKIP_ROWS),ln=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,_e.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_e.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,zt),G.pixelStorei(G.UNPACK_SKIP_ROWS,qt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let Ys=S.isDataArrayTexture||S.isData3DTexture,Me=$.isDataArrayTexture||$.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let zn=Lt.get(S),Zs=Lt.get($),mn=Lt.get(zn.__renderTarget),xi=Lt.get(Zs.__renderTarget);At.bindFramebuffer(G.READ_FRAMEBUFFER,mn.__webglFramebuffer),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let yi=0;yi<Nt;yi++)Ys&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,K,Kt+yi),S.isDepthTexture?(Me&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get($).__webglTexture,K,ye+yi),G.blitFramebuffer(zt,qt,bt,Pt,Ft,ce,bt,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Me?G.copyTexSubImage3D(Ot,K,Ft,ce,ye+yi,zt,qt,bt,Pt):G.copyTexSubImage2D(Ot,K,Ft,ce,ye+yi,zt,qt,bt,Pt);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Me?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Ot,K,Ft,ce,ye,bt,Pt,Nt,nn,fe,_e.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Ot,K,Ft,ce,ye,bt,Pt,Nt,nn,_e.data):G.texSubImage3D(Ot,K,Ft,ce,ye,bt,Pt,Nt,nn,fe,_e):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,Ft,ce,bt,Pt,nn,fe,_e.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,Ft,ce,_e.width,_e.height,nn,_e.data):G.texSubImage2D(G.TEXTURE_2D,K,Ft,ce,bt,Pt,nn,fe,_e);G.pixelStorei(G.UNPACK_ROW_LENGTH,Zn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Tn),G.pixelStorei(G.UNPACK_SKIP_ROWS,ls),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ln),K===0&&$.generateMipmaps&&G.generateMipmap(Ot),At.unbindTexture()},this.copyTextureToTexture3D=function(S,$,it=null,st=null,K=0){return S.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,S=arguments[2],$=arguments[3],K=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,$,it,st,K)},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&L.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?L.setTextureCube(S,0):S.isData3DTexture?L.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?L.setTexture2DArray(S,0):L.setTexture2D(S,0),At.unbindTexture()},this.resetState=function(){A=0,C=0,z=null,At.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ni=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hr=class extends an{constructor(t=null,e=1,i=1,s,r,a,l,o,c=Ze,h=Ze,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new ae,Au=new ae,sa=[],Tu=new ci,Cv=new ae,tr=new Xt,er=new hi,Vn=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Tu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),er.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Au.multiplyMatrices(i,bs),tr.matrixWorld=Au,tr.raycast(t,sa);for(let a=0,l=sa.length;a<l;a++){let o=sa[a];o.instanceId=r,o.object=this,e.push(o)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,uc,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;r[o]=l,r.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xl=class extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ca=new Z,Ra=new Z,Eu=new ae,nr=new cr,ra=new hi,Go=new Z,Cu=new Z,ql=class extends Se{constructor(t=new Ee,e=new Xl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ca.fromBufferAttribute(e,s-1),Ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ca.distanceTo(Ra);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Eu.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Eu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let p=h.getX(v),M=h.getX(v+1),w=aa(this,t,nr,o,p,M);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=aa(this,t,nr,o,v,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let p=aa(this,t,nr,o,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=aa(this,t,nr,o,m-1,f);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function aa(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ca.fromBufferAttribute(a,s),Ra.fromBufferAttribute(a,r),e.distanceSqToSegment(Ca,Ra,Go,Cu)>i)return;Go.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(Go);if(!(o<t.near||o>t.far))return{distance:o,point:Cu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ru=new Z,Pu=new Z,Pa=class extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ru.fromBufferAttribute(e,s),Pu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ru.distanceTo(Pu);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yl=class extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new ae,Zl=new cr,oa=new hi,la=new Z,ur=class extends Se{constructor(t=new Ee,e=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;Iu.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(Iu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);la.fromBufferAttribute(u,g),Lu(la,g,o,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)la.fromBufferAttribute(u,m),Lu(la,m,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Lu(n,t,e,i,s,r,a){let l=Zl.distanceSqToPoint(n);if(l<e){let o=new Z;Zl.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ji=class extends an{constructor(t,e,i,s,r,a,l,o,c){super(t,e,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new Z,h=new ee;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,o.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fr=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=i/2,p=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function M(){let x=new Z,P=new Z,A=0,C=(e-t)/i;for(let z=0;z<=r;z++){let _=[],y=z/r,N=y*(e-t)+t;for(let q=0;q<=s;q++){let R=q/s,k=R*o+l,Y=Math.sin(k),U=Math.cos(k);P.x=N*Y,P.y=-y*i+g,P.z=N*U,u.push(P.x,P.y,P.z),x.set(Y,C,U).normalize(),d.push(x.x,x.y,x.z),f.push(R,1-y),_.push(m++)}v.push(_)}for(let z=0;z<s;z++)for(let _=0;_<r;_++){let y=v[_][z],N=v[_+1][z],q=v[_+1][z+1],R=v[_][z+1];(t>0||_!==0)&&(h.push(y,N,R),A+=3),(e>0||_!==r-1)&&(h.push(N,q,R),A+=3)}c.addGroup(p,A,0),p+=A}function w(x){let P=m,A=new ee,C=new Z,z=0,_=x===!0?t:e,y=x===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let N=m;for(let q=0;q<=s;q++){let k=q/s*o+l,Y=Math.cos(k),U=Math.sin(k);C.x=_*U,C.y=g*y,C.z=_*Y,u.push(C.x,C.y,C.z),d.push(0,y,0),A.x=Y*.5+.5,A.y=U*.5*y+.5,f.push(A.x,A.y),m++}for(let q=0;q<s;q++){let R=P+q,k=N+q;x===!0?h.push(k,k+1,R):h.push(k+1,k,R),z+=3}c.addGroup(p,z,x===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class n extends fr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pr=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new Z,d=new Z,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let M=[],w=p/i,x=0;p===0&&a===0?x=.5/e:p===i&&o===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+w*l),u.y=t*Math.cos(a+w*l),u.z=t*Math.sin(s+A*r)*Math.sin(a+w*l),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(A+x,1-w),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let w=h[p][M+1],x=h[p][M],P=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(w,x,A),(p!==i-1||o<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ca(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Rv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,l=2*e-i;break;case Ih:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,o=2*i-e;break;case Ih:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*v+.5*m,x=f*g-f*v;for(let P=0;P!==l;++P)r[P]=p*a[h+P]+M*a[c+P]+w*a[o+P]+x*a[u+P];return r}},Kl=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},Jl=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Rv(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=El;var Qi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ma;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ln{};jl.prototype.ValueTypeName="color";var Ql=class extends Ln{};Ql.prototype.ValueTypeName="number";var tc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ii.slerpFlat(r,0,a,c-l,a,c,o);return r}},La=class extends Ln{InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ln{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ma;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Ln{};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Pv=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:Pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc="\\[\\]\\.:\\/",Iv=new RegExp("["+gc+"]","g"),vc="[^"+gc+"]",Lv="[^"+gc.replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",vc),Uv=/(WCOD+)?/.source.replace("WCOD",Lv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Fv=new RegExp("^"+Dv+Uv+Nv+zv+"$"),kv=["material","materials","bones","map"],sc=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iv,"")}static parseTrackName(t){let e=Fv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=sc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var yn={about:"整個世界的清單。只有資料，沒有程式。加一塊地、開一個區塊，改這份檔就好。欄位說明見 CONTRIBUTING.md",seed:7,stones:0,stamps:[["pad",0,14.5,25,20.5,0,-.04,3,0],["pad",0,-24,21,23,0,-.04,5,1],["pad",-60,2,31,31,0,0,7,0],["disc",44,8,13,.25,8,0],["hill",42,-58,36,7.5],["disc",42,-58,9,7.2,7,3],["disc",-46,-62,15,.4,9,1],["disc",0,-88,13,1.6,9,3],["disc",0,94,14,.6,9,3],["paddy",-88,47,22,14,0,-.1,3,2],["paddy",-47,42,17,8.5,0,-.1,3,1],["paddy",64,36,22,9.5,0,-.1,3,1],["paddy",92,4,14,20,0,0,2,3],["stream",-128,86,-74,72,6,1.1,-.55],["stream",-74,72,-30,57,6,1.1,-.55],["stream",-30,57,4,52,6,1.1,-.55],["stream",4,52,44,56,6,1.1,-.55],["stream",44,56,84,52,6,1.1,-.55],["stream",84,52,128,60,6,1.1,-.55],["pond",56,6,8,.8,.05],["path",0,33,0,47,2.6,1],["path",0,57,1,70,2.6,0],["path",1,70,0,86,2.6,0],["path",-23,17,-34,16,2.4,0],["path",23,13,34,11,2.4,0],["path",44,-4,47,-22,2.2,0],["path",47,-22,42,-42,2.2,0],["path",42,-42,42,-54,2.2,0],["path",30,-66,10,-80,2,0],["path",-46,-28,-46,-50,2.2,0],["path",-36,-70,-10,-84,2,0]],yards:[{id:"mine",at:[-58,4]},{id:"guest",at:[-58,-26]},{id:"w1",at:[-88,4]},{id:"w2",at:[-88,-26]}],groves:[["tree",-30,30,7,4,1.25],["tree",28,28,7,4,1.15],["tree",34,24,4,2,1],["tree",-29,-2,5,3,1.3],["tree",28,-8,7,4,1.2],["bamboo",0,-56,18,15,1.1],["bamboo",-20,-50,8,6,1.05],["bamboo",21,-46,8,6,1],["tree",66,-22,12,5,1.3],["tree",70,-56,14,7,1.4],["tree",24,-74,9,4,1.2],["tree",-72,-48,14,7,1.35],["bamboo",-98,-20,7,6,1.1],["tree",-24,72,12,6,1.3],["tree",24,74,12,6,1.35],["bamboo",40,70,9,6,1.1],["tree",80,70,14,6,1.4],["tree",-64,88,16,7,1.4],["bamboo",32,-2,4,3,.95],["tree",-8,104,14,6,1.4],["tree",14,100,10,5,1.3],["tree",-14,-98,14,7,1.4],["tree",96,-30,14,6,1.4],["tree",-104,20,8,4,1.3]],lamps:[[-27,14.4],[28,14.6],[44.6,-20],[-24.6,19],[24.6,15],[2.6,36],[-2.6,42],[2.4,60],[-2.2,68]],districts:[{id:"temple",at:[0,-16],r:24,state:"open"},{id:"bridge",at:[0,52],r:13,state:"open",build:"bridge",plot:[-12,40],level:-.05},{id:"yard",at:[-58,2],r:33,state:"open",lamp:0},{id:"night",at:[47,7],r:19,state:"open",lamp:1,build:"night",plot:[33,-4],level:.25},{id:"sound",at:[42,-58],r:20,state:"open",lamp:2,ring:[42,-58,6.4,12]},{id:"workshop",at:[-46,-64],r:20,state:"mist"},{id:"council",at:[0,-90],r:20,state:"mist"},{id:"grove",at:[0,96],r:21,state:"road"}],plots:[{yard:"w1",build:"demo_house"},{yard:"w2",build:"demo_garden"}],builds:{night:"AfpPfSvqOCCk1oEOR27s29TsJso9zBIz6hPgjywPwUVRpr1dF22nWryIa3Cjqf8QA27f0PkOE2qRvfrE",bridge:"AfuUf9oy_1X_v7b6-deurL8SNwE9D36j1aBFyM-mjR9yX9_JssU8JI0xtNUqlw",demo_house:"Aevtfvw3_t_-_8joc1ocsWtZLXqNXesc11peMGUanqBdYoKFTcT5cQ7Ilj1s_EWiF9PmYJZhpAmI1W_2b9CSqu3YDNjk4qtMMwC2hWkffD1JYM-6IR2l-og1Ml3XZ-vKmHR1gg7VsqtEnSIFfBYWYKsWEzvCZSCSJe2g7-BFXkiUSSEeHql1fp_8tITvuk6GMJEjRus",demo_garden:"AfXPpN9cA1TOP_IU6eZHF2Nh-dICCLXCTbQsGuknv2921buxA1yVAOjcKbtEtO0LSDCQ9rCD34eOsmXDYf8nbTxcOargQGyNqTtxrdHn6SkC_qq_K-J_2XQeKS4ZdrbA_iP816IDJbxZSzWYmMkH"}};var xr=["石板","石階","石墩","矮牆","花窗牆","木柱","木樑","木板","小亭頂","大亭頂","瓦頂","石燈","燈籠","水缸","長凳","樹","竹","石頭","草","風鈴","水池"],_n={slab:0,stair:1,block:2,wall:3,lattice:4,pillar:5,beam:6,deck:7,roof3:8,roof5:9,gable:10,lamp:11,lantern:12,jar:13,bench:14,tree:15,bamboo:16,rock:17,grass:18,chime:19,pool:20,pier:21,ringstone:22,stele:23},Bv={hill:0,pad:1,path:2,stream:3,paddy:4,pond:5,disc:6},es=24,xc=1200,za=3e5,Vv=1e6,ns=128,vr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Hv=n=>{let t="";for(let e=0;e<n.length;e+=3){let i=n[e]<<16|(n[e+1]||0)<<8|(n[e+2]||0);t+=vr[i>>18]+vr[i>>12&63]+(e+1<n.length?vr[i>>6&63]:"")+(e+2<n.length?vr[i&63]:"")}return t},Gv=n=>{if(typeof n!="string"||n.length>11e3||!/^[\w-]*$/.test(n)||n.length%4===1)return null;let t=new Uint8Array(n.length*3>>2),e=0,i=0,s=0;for(let r of n)e=e<<6|vr.indexOf(r),i+=6,i>=8&&(i-=8,t[s++]=e>>i&255);return t};async function td(n){let t=n instanceof WebAssembly.Module?n:await WebAssembly.compile(n);if(WebAssembly.Module.imports(t).length)throw new Error("world imports");let e=(await WebAssembly.instantiate(t,{})).exports;e.arena_reset();let i=[za*12,za*4,za*4,za*4,Vv*4].map(u=>e.arena_alloc(u));if(i.some(u=>!u))throw new Error("world memory");e.mesh_init(...i);let s=e.arena_alloc(1<<17),r=(u,d)=>new Float32Array(e.memory.buffer,u,d),a=(u,d)=>new Uint8Array(e.memory.buffer,u,d),l=()=>{let u=e.mesh_nv(),d=e.mesh_ni(),f=u>65535,m=new Uint32Array(e.memory.buffer,i[4],d);return{baked:!0,count:u,pos:r(i[0],u*3).slice(),nor:new Int8Array(e.memory.buffer,i[1],u*4).slice(),tint:a(i[2],u*4).slice(),lit:a(i[3],u*4).slice(),idx:f?m.slice():Uint16Array.from(m)}},o=()=>{let u=e.tip_n(),d=r(e.tip_p(),u*3),f=r(e.tip_k(),u);return Array.from({length:u},(m,v)=>[d[v*3],d[v*3+1],d[v*3+2],f[v]])},c=()=>{let u=e.wq_n(),d=r(e.wq_p(),u*4);return Array.from({length:u},(f,m)=>[...d.subarray(m*4,m*4+4)])},h=u=>({id:u,put:(d,f,m,v=0,g=0,p=0)=>e.plot_put(u,d,f,m,v,g,p),take:d=>e.plot_take(u,d),pop:()=>e.plot_pop(u),clear:()=>e.plot_clear(u),nav:()=>e.plot_nav(u),get count(){return e.plot_count(u)},part:d=>{let f=e.plot_part(u,d);return f<0?null:{x:f&31,z:f>>5&31,y:f>>10&63,type:f>>16&31,rot:f>>24&3}},pick:(d,f)=>{if(!e.plot_pick(u,...d,...f,s))return null;let m=r(s,5);return{x:m[0],z:m[1],y:m[2],part:m[3],far:m[4]}},mesh:(d=0)=>{let f=e.plot_mesh(u,d);if(f<0)throw new Error("plot "+f);return{mesh:l(),tips:o(),pools:c()}},save:()=>{let d=e.plot_encode(u,s,65536);if(d<0)throw new Error("encode "+d);return Hv(a(s,d))},load:(d,f=!0)=>{let m=Gv(d);return!m||!m.length||m.length>8192?-2:(a(s,m.length).set(m),e.plot_decode(u,s,m.length,f?1:0))}});return{x:e,plot:h,mesh:l,tips:o,reset:u=>e.world_reset(u),stamp:(u,d)=>{let f=r(s,8);return f.fill(0),f.set(d.slice(0,8)),e.stamp(Bv[u]??-1,s)},bakeNav:()=>e.nav_bake(),box:(u,d,f,m,v=1,g=0)=>e.nav_box(u,d,f,m,v,g),ground:(u,d)=>e.ground(u,d),stand:(u,d)=>e.stand(u,d),water:(u,d)=>e.water_at(u,d),blocked:(u,d)=>e.nav_blocked(u,d),newPlot:(u,d,f,m,v=1)=>{if(!e.plot_new(u,d,f,m,v?1:0))throw new Error("plot");return h(u)},chunk:(u,d,f)=>e.chunk(u,d,f)>0?l():null,waterMesh:()=>e.water_mesh()>0?l():null,scatter:(u,d,f)=>{let m=e.scatter(u,d,f,s,8e3);return r(s,m*4).slice()},path:(u,d,f,m)=>{let v=e.path(u,d,f,m,s,64),g=r(s,v*2);return Array.from({length:v},(p,M)=>[g[M*2],g[M*2+1]])},slide:(u,d,f,m)=>{let v=e.slide(u,d,f,m,s),g=r(s,2);return[g[0],g[1],v]},part:(u,d=0)=>(e.part_mesh(u,d),{mesh:l(),tips:o()}),flora:(u,d,f,m=0)=>(e.flora(u,d,f,m),{mesh:l(),tips:o()}),def:u=>{let d=e.def(u);return d<0?null:{w:d&15,d:d>>4&15,h:d>>8&255,flags:d>>16}}}}var yr=(n,t,e)=>Math.min(e,Math.max(t,n)),Wv=1.62,ed=n=>n-Math.round(n/6.283185)*6.283185;function nd(n,t){let e={on:!1,mode:"walk",x:0,z:27,y:0,yaw:0,pitch:.02,path:[],v:0,onStep:null,onTap:null,onArrive:null,onHover:null,moved:0,dist:0},i=t.core,s=n.canvas,r=new Set,a=new Map,l=new Z,o={x:0,y:0,z:0,yaw:.5,pitch:.75,d:22,tyaw:.5,tpitch:.75,td:22,k:0},c=0,h=!1,u=-9,d=0,f=0,m=0,v=50,g=null,p=1,M=null;e.orbit=o;let w=()=>e.y+Wv;e.dir=(R,k)=>{let Y=s.getBoundingClientRect();return l.set((R-Y.left)/Y.width*2-1,1-(k-Y.top)/Y.height*2,.5).unproject(n.cam).sub(n.cam.position).normalize(),l},e.aim=(R,k)=>{let Y=e.dir(R,k),U=n.cam.position,V=.6;for(;V<90;V+=.25+V*.012){let B=U.x+Y.x*V,X=U.y+Y.y*V,at=U.z+Y.z*V;if(Math.abs(B)>125||Math.abs(at)>125)return null;if(X<i.stand(B,at)){let ct=V-.6,St=V;for(let Ct=0;Ct<7;Ct++){let J=(ct+St)/2;U.y+Y.y*J<i.stand(U.x+Y.x*J,U.z+Y.z*J)?St=J:ct=J}return[U.x+Y.x*ct,U.z+Y.z*ct,ct]}}return null},e.goTo=(R,k,Y)=>{let U=i.path(e.x,e.z,R,k);if(e.path=U,e.onArrive=Y||null,!U.length&&Y&&Math.hypot(R-e.x,k-e.z)<2.5&&(e.onArrive=null,Y()),n.reduced&&U.length){let[V,B]=U[U.length-1];e.path=[],s.classList.add("cut"),setTimeout(()=>{e.put(V,B,Math.atan2(R-e.x,-(k-e.z))),s.classList.remove("cut");let X=e.onArrive;e.onArrive=null,X&&X()},700)}return U.length>0},e.put=(R,k,Y=e.yaw)=>{e.x=R,e.z=k,e.y=i.stand(R,k),e.yaw=Y,e.pitch=.02,e.path=[],e.v=0,p=1},e.stop=()=>{e.path=[],e.onArrive=null,h=!1,r.clear()},e.sit=R=>{M={p:n.cam.position.clone(),yaw:e.yaw,pitch:e.pitch},g=R,p=0,e.stop(),e.mode=R?"still":"walk",R||(e.pitch=.02)},e.build=R=>{R?(Object.assign(o,{x:R[0],y:R[1],z:R[2],tyaw:R[3]??.5,yaw:R[3]??.5,d:13,td:n.wide>.6?24:31,tpitch:.82,pitch:.35}),e.mode="build"):e.mode="walk",e.stop(),M={p:n.cam.position.clone()},p=0};let x=R=>{if(e.on){a.set(R.pointerId,{x:R.clientX,y:R.clientY,sx:R.clientX,sy:R.clientY,t:performance.now(),drag:!1});try{s.setPointerCapture(R.pointerId)}catch{}if(a.size===2){let[k,Y]=[...a.values()];m=Math.hypot(k.x-Y.x,k.y-Y.y),k.drag=Y.drag=!0,clearTimeout(c),h=!1;return}clearTimeout(c),e.mode==="walk"&&(c=setTimeout(()=>{let k=a.get(R.pointerId);k&&!k.drag&&e.on&&(h=!0,e.path=[],e.onArrive=null)},340))}},P=R=>{if(!e.on)return;let k=a.get(R.pointerId);if(!k){R.pointerType==="mouse"&&e.onHover&&e.onHover(R.clientX,R.clientY);return}let Y=R.clientX-k.x,U=R.clientY-k.y;if(k.x=R.clientX,k.y=R.clientY,!k.drag&&Math.hypot(k.x-k.sx,k.y-k.sy)>9&&(k.drag=!0,h||clearTimeout(c)),a.size===2){let[V,B]=[...a.values()],X=Math.hypot(V.x-B.x,V.y-B.y);e.mode==="build"&&m>0&&(o.td=yr(o.td*m/Math.max(X,1),6,44)),m=X;return}if(k.drag)if(u=n.time,e.mode==="build")o.tyaw-=Y*.007,o.tpitch=yr(o.tpitch+U*.005,.14,1.45);else{let V=.0045*(n.h<n.w?1:1.15);e.yaw-=Y*V,e.pitch=yr(e.pitch+U*V*.8,-.85,.75)}},A=R=>{let k=a.get(R.pointerId);if(k){if(a.delete(R.pointerId),clearTimeout(c),m=0,h){h=!1;return}e.on&&R.type==="pointerup"&&!k.drag&&performance.now()-k.t<600&&e.onTap&&e.onTap(k.x,k.y)}},C=R=>{!e.on||e.mode!=="build"||(R.preventDefault(),o.td=yr(o.td*Math.exp(R.deltaY*.001),6,44))},z={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],KeyD:[1,0],Space:[0,1]},_=R=>{if(!e.on||document.querySelector("dialog[open]"))return;let k=document.activeElement,Y=k&&/^(INPUT|TEXTAREA)$/.test(k.tagName),U=k&&/^(BUTTON|A)$/.test(k.tagName);Y||R.code==="Space"&&U||R.ctrlKey||R.metaKey||R.altKey||((z[R.code]||R.code==="ArrowLeft"||R.code==="ArrowRight")&&(r.add(R.code),R.preventDefault(),z[R.code]&&(e.path=[],e.onArrive=null)),R.code.startsWith("Shift")&&r.add("Shift"))},y=R=>{r.delete(R.code),R.code.startsWith("Shift")&&r.delete("Shift")},N=()=>{r.clear(),a.clear(),h=!1},q=[[s,"pointerdown",x],[s,"pointermove",P],[s,"pointerup",A],[s,"pointercancel",A],[s,"wheel",C,{passive:!1}],[window,"keydown",_],[window,"keyup",y],[window,"blur",N]];return e.start=()=>{e.on||(e.on=!0,n.control=e,n.keys=null,n.orbit=null,q.forEach(([R,k,Y,U])=>R.addEventListener(k,Y,U)))},e.off=()=>{e.on&&(e.on=!1,n.control===e&&(n.control=null),clearTimeout(c),N(),q.forEach(([R,k,Y])=>R.removeEventListener(k,Y)))},e.step=R=>{let k=n.cam,Y=1-n.wide;p=Math.min(1,p+R/1.6);let U=p*p*(3-2*p);if(e.mode==="walk"){let V=0,B=0;for(let ut of r)z[ut]&&(V+=z[ut][0],B+=z[ut][1]);r.has("ArrowLeft")&&(e.yaw-=R*1.5),r.has("ArrowRight")&&(e.yaw+=R*1.5),h&&(B+=1);let X=0;if(V||B){X=r.has("Shift")?5.4:3.1,e.v+=(X-e.v)*Math.min(1,R*5);let ut=Math.hypot(V,B),vt=Math.sin(e.yaw),Dt=Math.cos(e.yaw),_t=(Dt*V+vt*B)/ut,Vt=(vt*V-Dt*B)/ut,[G,$t]=i.slide(e.x,e.z,_t*e.v*R,Vt*e.v*R);e.moved=Math.hypot(G-e.x,$t-e.z),e.x=G,e.z=$t}else if(e.path.length){let ut=0,vt=e.x,Dt=e.z;for(let[Vt,G]of e.path)ut+=Math.hypot(Vt-vt,G-Dt),vt=Vt,Dt=G;X=yr(ut*.9+.7,.8,ut>26?5.6:3.4),e.v+=(X-e.v)*Math.min(1,R*3);let _t=e.v*R;for(e.moved=_t;_t>0&&e.path.length;){let[Vt,G]=e.path[0],$t=Math.hypot(Vt-e.x,G-e.z);$t<=_t+.02?(e.x=Vt,e.z=G,_t-=$t,e.path.shift()):(e.x+=(Vt-e.x)/$t*_t,e.z+=(G-e.z)/$t*_t,_t=0)}if(n.time-u>1.1&&e.path.length){let Vt=e.path[Math.min(1,e.path.length-1)],[G,$t]=Math.hypot(e.path[0][0]-e.x,e.path[0][1]-e.z)<1.5?Vt:e.path[0],kt=Math.atan2(G-e.x,-($t-e.z));e.yaw+=ed(kt-e.yaw)*Math.min(1,R*1.7),e.pitch+=(0-e.pitch)*Math.min(1,R*.8)}if(!e.path.length&&e.onArrive){let Vt=e.onArrive;e.onArrive=null,Vt()}}else e.v+=(0-e.v)*Math.min(1,R*6),e.moved=0;let at=i.stand(e.x,e.z);e.y+=(at-e.y)*Math.min(1,R*9),e.dist+=e.moved,d+=e.moved*2.6;let ct=Math.floor(e.dist/.72);ct!==f&&e.moved>0&&(f=ct,ct%2===0&&e.onStep&&e.onStep());let St=n.reduced?0:1,Ct=St*Math.min(1,e.v/2.6)*.022,J=St*Math.sin(n.time*.52)*.009,ht=Math.cos(e.pitch),mt=e.x,dt=w()+Math.sin(d*2)*Ct+J,Rt=e.z;U<1&&M&&(mt=M.p.x+(mt-M.p.x)*U,dt=M.p.y+(dt-M.p.y)*U,Rt=M.p.z+(Rt-M.p.z)*U),k.position.set(mt,dt,Rt),k.lookAt(mt+Math.sin(e.yaw)*ht,dt+Math.sin(e.pitch),Rt-Math.cos(e.yaw)*ht),v+=(48+16*Y-v)*Math.min(1,R*3)}else if(e.mode==="still"&&g){let[V,B,X,at,ct]=g,St=M.yaw+ed(at-M.yaw)*U,Ct=M.pitch+(ct-M.pitch)*U,J=M.p;p<1&&(e.yaw=at,e.pitch=ct);let ht=p>=1?e.yaw:St,mt=p>=1?e.pitch:Ct,dt=n.reduced?0:Math.sin(n.time*.52)*.006;k.position.set(J.x+(V-J.x)*U,J.y+(B-J.y)*U+dt,J.z+(X-J.z)*U),k.lookAt(k.position.x+Math.sin(ht)*Math.cos(mt),k.position.y+Math.sin(mt),k.position.z-Math.cos(ht)*Math.cos(mt)),v+=(46+16*Y-v)*Math.min(1,R*2)}else{let V=0,B=0;for(let dt of r)z[dt]&&dt!=="Space"&&(V+=z[dt][0],B+=z[dt][1]);r.has("ArrowLeft")&&(o.tyaw+=R*1.4),r.has("ArrowRight")&&(o.tyaw-=R*1.4);let X=Math.sin(o.yaw),at=Math.cos(o.yaw);o.x+=(at*V-X*B)*R*7,o.z+=(-X*V-at*B)*R*7;let ct=Math.min(1,R*7);o.yaw+=(o.tyaw-o.yaw)*ct,o.pitch+=(o.tpitch-o.pitch)*ct,o.d+=(o.td-o.d)*Math.min(1,R*5);let St=Math.cos(o.pitch),Ct=o.x+X*St*o.d,J=o.y+Math.sin(o.pitch)*o.d,ht=o.z+at*St*o.d,mt=M?M.p:{x:Ct,y:J,z:ht};k.position.set(mt.x+(Ct-mt.x)*U,Math.max(mt.y+(J-mt.y)*U,i.ground(Ct,ht)+.6),mt.z+(ht-mt.z)*U),k.lookAt(o.x,o.y-o.d*(.06+.1*Y),o.z),v+=(42+10*Y-v)*Math.min(1,R*3)}Math.abs(k.fov-v)>.01&&(k.fov=v,k.updateProjectionMatrix()),k.updateMatrixWorld()},e}var Fi=()=>new Promise(n=>setTimeout(n,0)),Fa=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>8)/16777216,yc=null,id=1.05;function sd(n,t,e){let i=e.precinct,s=i.U,r=i.scene,a=n.coarse,l={...s,uLMax:{value:new ee(.92,1.5)},uL1:{value:new Z(1.05,.66,.36)}},o={...i,isWorld:!0,ready:!1,data:yn,kit:e,night:0,nightTo:0,core:null,spots:[],lampLit:{},yards:{},ring:null,UW:l},c,h,u,d,f,m,v=[],g,p=[],M=[],w=null,x=null,P=!1,A,C,z,_="",y=[],N=[],q=[],R=F=>(r.add(F),q.push(F),F);o.open=()=>x??(x=k().catch(F=>{throw x=null,F}));async function k(){c=o.core=await(yc??(yc=e.prefetch("world.wasm").then(td).catch(I=>{throw yc=null,I})));let F=yn;c.reset(F.seed);for(let[I,...Q]of F.stamps)c.stamp(I,Q)||console.warn("stamp",I,Q);await Fi(),c.bakeNav(),c.box(0,0,19.4,.9),c.box(0,.6,10.6,5.6),c.box(0,-24.5,14,20.5);let T=i.tree||[],E=T.length||1,D=T.reduce((I,Q)=>I+Q[0],0)/E,W=T.reduce((I,Q)=>I+Q[2],0)/E;c.box(D,W,.9,.9),await Fi(),h=e.pr(l,{defines:{WORLD:1,GROUND:1}}),u=e.pr(l,{defines:{WORLD:1,BUILT:1}}),d=e.pr(l,{defines:{WORLD:1,BUILT:1,FLORA:1}}),f=ct(),m=St(),o.control=nd(n,o);let H=0;for(let I of F.yards)o.yards[I.id]=U(H++,I.at[0],0,I.at[1],1,I.id);for(let I of F.districts)I.build&&U(H++,I.plot[0],I.level||0,I.plot[1],0,I.id).core.load(F.builds[I.build],!1);for(let I of F.plots||[]){let Q=o.yards[I.yard],lt=I.build?F.builds[I.build]:I.code;Q&&Q.core.load(lt,!I.build)<0&&console.warn("plot",I.yard)}for(let I of Object.values(o.yards))I.core.nav();for(let I of o.builds||[])I.core.nav();R(new Xt(e.roofs(),u)),await Rt(F.groves),ut(),await Fi(),G(),await Fi();let j=c.waterMesh();if(j){let I=R(new Xt(e.geo(j),f));I.renderOrder=4}$t(),kt(),await Fi();for(let I=0;I<64;I++)v.push({cx:I%8,cz:I>>3,step:0,mesh:null});J(),M=F.districts.map((I,Q)=>({d:I,k:Y(I)?3.6:0,to:Y(I)?3.6:0,i:Q})),Ut(0,27,99),await Fi();for(let I of[...Object.values(o.yards),...o.builds||[]])if(I.redraw(),await Fi(),P)return;s.uCourt.value.set(25,37),o.ready=!0,o.update(0,n.time,n)}let Y=F=>F.state!=="open"||F.lamp!==void 0&&!o.lampLit[F.lamp];o.closed=Y,o.district=(F,T)=>yn.districts.find(E=>Math.hypot(F-E.at[0],T-E.at[1])<E.r)||null;function U(F,T,E,D,W,H){let j={name:H,ox:T,oy:E,oz:D,yard:W,core:c.newPlot(F,T,E,D,W),group:null,chimes:[],lamps:[],lod:-1,dirty:!0};return j.redraw=(I=j.lod<0?0:j.lod)=>{j.lod=I,j.dirty=!1;let Q=j.core.mesh(I);V(j.group);let lt=j.group=new Se;Q.mesh.count&&lt.add(new Xt(e.geo(Q.mesh),u));let pt=Q.tips.filter(yt=>yt[3]>.7),ot=Q.tips.filter(yt=>yt[3]<=.7);pt.length&&lt.add(X(pt,a?9:14,.55,.46,5857356)),ot.length&&lt.add(X(ot,a?4:6,.42,.34,7636314)),Q.pools.length&&lt.add(at(Q.pools)),j.lamps=[],j.chimes=[];for(let yt=0;yt<j.core.count;yt++){let gt=j.core.part(yt);gt.type===_n.lamp&&j.lamps.push([T+gt.x+.5,E+gt.y/4+1.05,D+gt.z+.5]),gt.type===_n.lantern&&j.lamps.push([T+gt.x+.5,E+gt.y/4+1.58,D+gt.z+.5]),gt.type===_n.chime&&j.chimes.push([T+gt.x+.5,E+gt.y/4+1.5,D+gt.z+.5])}return R(lt),Q.mesh.count},W||(o.builds??(o.builds=[])).push(j),j}function V(F){F&&(r.remove(F),q.splice(q.indexOf(F),1),F.traverse(T=>{T.geometry&&T.geometry.dispose(),T.isInstancedMesh&&(T.dispose(),T.material.uniforms.uTex?.value.dispose(),T.material.dispose())}))}let B=F=>(F.material.defines={...F.material.defines,WORLD:1},F),X=(F,T,E,D,W)=>B(e.Ro(s,F,{per:T,size:E,radius:D,seed:5,color:W,squash:.7,dark:1.05}));function at(F){let T=[],E=[],D=[],W=[];for(let[j,I,Q,lt]of F){let pt=T.length/3,ot=lt<.9,yt=ot?10:4;for(let gt=0;gt<yt;gt++){let It=(gt+(ot?0:.5))/yt*6.2832,O=ot?lt/2:.7071*lt;T.push(j+Math.cos(It)*O,I,Q-Math.sin(It)*O),E.push(0,127,0,0),D.push(200,200,200,255),gt>1&&W.push(pt,pt+gt-1,pt+gt)}}let H=new Xt(e.geo({pos:new Float32Array(T),nor:new Int8Array(E),tint:new Uint8Array(D),lit:new Uint8Array(D.length).fill(255),idx:new Uint16Array(W)}),f);return H.renderOrder=4,H}function ct(){let F=e.Gt(s,{},"attribute vec4 aTint; varying vec3 vW; varying float vD; void main(){ vD = aTint.r; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; varying float vD; uniform vec4 uLamps[8]; uniform vec3 uL0;
      void main(){ float dist = length(vW - cameraPosition), calm = 1.0 / (1.0 + dist * 0.05);
        vec2 a = texture2D(uNoise, vW.xz * 0.22 + uTime * vec2(0.011, 0.007)).rg, b = texture2D(uNoise, vW.xz * 0.71 - uTime * vec2(0.013, 0.017)).rg;
        vec3 N = normalize(vec3((a.x + b.x - 1.0) * 0.10 * calm, 1.0, (a.y + b.y - 1.0) * 0.10 * calm)), V = normalize(cameraPosition - vW), R = reflect(-V, N); R.y = abs(R.y) + 0.01;
        float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 4.0); vec3 deep = vec3(0.045, 0.048, 0.042) * uL0; vec3 c = mix(deep, skyBase(R) * 0.94, clamp(fr * 1.15 + 0.12, 0.0, 1.0));
        for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 L = normalize(l.xyz - vW); c += vec3(1.0, 0.6, 0.3) * l.w * pow(max(dot(R, L), 0.0), 90.0) * 0.9; }
        gl_FragColor = vec4(airOf(c, vW), smoothstep(0.02, 0.22, vD) * 0.96); ${e.At} }`,{transparent:!0,depthWrite:!1});return F.defines={WORLD:1},F}function St(){let F=e.Gt(s,{uEye:{value:new Z},uFar:{value:30}},`attribute vec4 aAt; attribute vec3 aCol; varying vec3 vW, vC; varying float vK; uniform float uTime2, uFar; uniform vec3 uEye;
      void main(){ float a = fract(aAt.w * 57.3) * 6.2832, c = cos(a), s = sin(a); vec3 p = position; p.xz = mat2(c, s, -s, c) * p.xz; float d = distance(aAt.xz, uEye.xz); p *= aAt.w * smoothstep(uFar, uFar * 0.72, d);
      float sway = sin(uTime2 * 1.1 + aAt.x * 0.7 + aAt.z * 0.5) * 0.06 + sin(uTime2 * 2.3 + aAt.x * 2.1) * 0.02; p.x += sway * position.y * position.y * 4.0; vec3 w = aAt.xyz + p; vW = w; vC = aCol; vK = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,`varying vec3 vW, vC; varying float vK; uniform vec3 uL0; uniform vec4 uLamps[8]; void main(){ float n = texture2D(uNoise, vW.xz * 0.05).r; vec3 al = vC * (0.8 + 0.5 * n), c = al * uL0 * 0.62; vec3 rd = normalize(vW - cameraPosition); c += al * uSunCol * pow(max(dot(rd, uSunDir), 0.0), 3.0) * 0.30 * vK * 2.0;
      for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 v = l.xyz - vW; c += al * vec3(1.0, 0.62, 0.34) * l.w * 0.6 / (1.0 + 0.9 * dot(v, v)); } gl_FragColor = vec4(airOf(c, vW), 1.0); ${e.At} }`,{side:Ye});return F.uniforms.uTime2=s.uTime,F.defines={WORLD:1},F}function Ct(F){let T=[],E=[],D=[],W=Fa(31+F),H=[6,6,8][F],j=[.2,.42,1.25][F],I=[[.085,.1,.055],[.05,.07,.03],[.07,.07,.045]][F],Q=[[.27,.29,.17],[.27,.32,.14],[.36,.33,.24]][F];for(let pt=0;pt<H;pt++){let ot=W()*6.28,yt=[.16,.05,.14][F]*W(),gt=j*(.6+.6*W()),It=gt*[.55,.35,.22][F],O=Math.cos(ot),Mt=Math.sin(ot),nt=[.013,.009,.012][F],ft=O*yt,Tt=Mt*yt,wt=T.length/3;for(let[Ht,ge]of[[0,1],[.55,.8],[1,0]])for(let Te of ge?[-1,1]:[0]){T.push(ft+O*It*Ht*Ht-Mt*nt*ge*Te,gt*Ht*(1-.12*Ht),Tt+Mt*It*Ht*Ht+O*nt*ge*Te);for(let ie=0;ie<3;ie++)E.push(I[ie]+(Q[ie]-I[ie])*Ht)}D.push(wt,wt+1,wt+2,wt+1,wt+3,wt+2,wt+2,wt+3,wt+4)}let lt=new Ee;return lt.setAttribute("position",new de(new Float32Array(T),3)),lt.setAttribute("aCol",new de(new Float32Array(E),3)),lt.setIndex(D),lt}function J(){let F=(T,E,D)=>{let W=Ct(T),H=new zi(new Float32Array(E*4),4);W.setAttribute("aAt",H);let j=T?St():m;j.uniforms.uFar.value=D;let I=new Vn(W,j,E);return I.frustumCulled=!1,I.count=0,R(I),{m:I,at:H,cap:E,far:D,kind:T}};A=F(0,a?3200:9e3,a?17:27),C=F(1,a?3600:11e3,a?26:44),z=F(2,500,60)}let ht=new Map;function mt(F,T){let E=`${Math.round(F/4)},${Math.round(T/4)}`;if(E!==_){_=E;for(let D of[A,C,z]){let W=0,H=D.at.array,j=D.far+4,I=Math.floor((F-j+ns)/32),Q=Math.floor((F+j+ns)/32),lt=Math.floor((T-j+ns)/32),pt=Math.floor((T+j+ns)/32);for(let ot=Math.max(0,lt);ot<=Math.min(7,pt);ot++)for(let yt=Math.max(0,I);yt<=Math.min(7,Q);yt++){let gt=`${D.kind}:${yt}:${ot}`;ht.has(gt)||ht.set(gt,c.scatter(yt,ot,D.kind));let It=ht.get(gt);for(let O=0;O<It.length&&W<D.cap;O+=4){let Mt=It[O]-F,nt=It[O+2]-T;Mt*Mt+nt*nt<j*j&&!(D.kind===0&&dt(It[O],It[O+1],It[O+2]))&&(H[W*4]=It[O],H[W*4+1]=It[O+1],H[W*4+2]=It[O+2],H[W*4+3]=It[O+3],W++)}}D.m.count=W,D.m.visible=W>0,D.at.needsUpdate=!0,D.m.material.uniforms.uEye.value.set(F,0,T)}}}let dt=(F,T,E)=>yn.yards.some(D=>F>D.at[0]-.4&&F<D.at[0]+24.4&&E>D.at[1]-.4&&E<D.at[1]+24.4)||c.stand(F,E)>T+.1||Math.abs(F)<23&&E>-5&&E<34;o.regrow=()=>{ht.clear(),_=""};async function Rt(F){let T=[[0,11,2.1],[0,23,2.5],[0,37,1.9],[1,3,1],[1,9,1.12]].map(([W,H,j])=>({k:W,...c.flora(W,H,j,a?1:0),at:[]})),E=Fa(4242),D=new Se;for(let[W,H,j,I,Q,lt]of F)for(let pt=0,ot=0;pt<Q&&ot<Q*14;ot++){let yt=E()*6.2832,gt=I*Math.sqrt(E()),It=H+Math.cos(yt)*gt,O=j+Math.sin(yt)*gt;if(c.blocked(It,O)||Math.abs(It)<3.2&&O>30||yn.stamps.some(nt=>nt[0]==="path"&&Vt(It,O,nt)<2.4))continue;(W==="tree"?T[Math.floor(E()*3)]:T[3+Math.floor(E()*2)]).at.push([It,c.ground(It,O)-.05,O,E()*6.2832,lt*(.85+.3*E())]),c.box(It,O,W==="tree"?.35:.9,W==="tree"?.35:.9),pt++}for(let W of T){if(!W.at.length)continue;if(await Fi(),P)return;let H=new Vn(e.geo(W.mesh),d,W.at.length),j=[];W.m=H,vt.push(W),W.at.forEach(([I,Q,lt,pt,ot],yt)=>{D.position.set(I,Q,lt),D.rotation.set(0,pt,0),D.scale.setScalar(ot),D.updateMatrix(),H.setMatrixAt(yt,D.matrix);let gt=Math.cos(pt),It=Math.sin(pt);for(let O of W.tips)j.push([I+(O[0]*gt+O[2]*It)*ot,Q+O[1]*ot,lt+(-O[0]*It+O[2]*gt)*ot])}),H.frustumCulled=!1,R(H),R(W.k?X(j,a?3:5,.62,.55,7241046):X(j,a?7:13,1.15,1,5857356))}}function ut(){let F=Fa(77),T=[],E=[];for(let D=0;D<9e3&&T.length+E.length<(a?420:760);D++){let W=F()*6.2832,H=101+26*Math.sqrt(F()),j=Math.cos(W)*H,I=Math.sin(W)*H-6;if(Math.abs(j)>126||Math.abs(I)>126)continue;let Q=c.ground(j,I),lt=Math.sin(j*.083+1.7)*Math.sin(I*.071)+.5*Math.sin(j*.19+I*.13);Q<2.6||lt<.05||c.water(j,I)>-50||(F()<.5?T:E).push([j,Q+.1,I])}R(X(T,3,3.3,1.7,4937789)),R(X(E,3,4.4,2.1,4344882))}let vt=[],Dt="";function _t(F,T){let E=`${Math.round(F.x/6)},${Math.round(F.z/6)},${Math.round(T*3)}`;if(E===Dt)return;Dt=E;let D=new Se,W=Math.sin(T),H=-Math.cos(T);for(let j of vt){let I=0;for(let[Q,lt,pt,ot,yt]of j.at){let gt=Q-F.x,It=pt-F.z,O=Math.hypot(gt,It);O>105||O>14&&(gt*W+It*H)/O<-.05||(D.position.set(Q,lt,pt),D.rotation.set(0,ot,0),D.scale.setScalar(yt),D.updateMatrix(),j.m.setMatrixAt(I++,D.matrix))}j.m.count=I,j.m.visible=I>0,j.m.instanceMatrix.needsUpdate=!0}}let Vt=(F,T,[,E,D,W,H])=>{let j=W-E,I=H-D,Q=Math.max(0,Math.min(1,((F-E)*j+(T-D)*I)/(j*j+I*I)));return Math.hypot(F-E-j*Q,T-D-I*Q)};function G(){let F=e.geo(c.part(_n.lamp).mesh),T=new Se;g=R(new Vn(F,d,yn.lamps.length)),g.frustumCulled=!1,yn.lamps.forEach(([E,D],W)=>{let H=c.stand(E,D);T.position.set(E,H,D),T.rotation.set(0,W*.7%1.57,0),T.scale.setScalar(1.05),T.updateMatrix(),g.setMatrixAt(W,T.matrix),c.box(E,D,.3,.3);let j=B(e.si(s,{color:16760410,size:1.5,k:0,power:2.6}));j.position.set(E,H+id,D),j.visible=!1,R(j),p.push({s:j,k:0,to:0,at:[E,H+id,D]})}),yn.lamps.forEach((E,D)=>{(!yn.districts.some(H=>H.lamp===D)||o.lampLit[D])&&(p[D].k=p[D].to=1)})}o.lightLamp=(F,T=!1)=>{o.lampLit[F]=!0;let E=p[F];E&&(E.to=1,T&&(E.k=1));for(let D of M)D.d.lamp===F&&D.d.state==="open"&&(D.to=0,T&&(D.k=0))},o.lampAt=F=>p[F]?.at;function $t(){let F=yn.districts.find(lt=>lt.ring);if(!F)return;let[T,E,D,W]=F.ring,H=e.geo(c.part(_n.ringstone).mesh),j=R(new Vn(H,d,W)),I=new Se;j.frustumCulled=!1;let Q=[];for(let lt=0;lt<W;lt++){let pt=lt/W*6.2832-Math.PI/2,ot=T+Math.cos(pt)*D,yt=E+Math.sin(pt)*D,gt=c.ground(ot,yt);I.position.set(ot,gt,yt),I.rotation.set(0,-pt,0),I.scale.setScalar(.62+.38*(1-lt/W)),I.updateMatrix(),j.setMatrixAt(lt,I.matrix),c.box(ot,yt,.35,.35);let It=B(e.si(s,{color:16763274,size:1.15,k:0,power:2.2}));It.position.set(ot,gt+2.35*I.scale.y,yt),R(It),Q.push({s:It,on:!1,hit:0,at:[ot,gt+1.3*I.scale.y,yt]})}o.ring={list:Q,center:[T,E],beat:-1,d:F}}o.stoneSpots=Array.from({length:100},(F,T)=>{let E=Math.floor(T/3),D=Fa(900+T);D();let W=E/33,H=59.5+W*25;return[Math.sin(W*3)*1.1+(T%3-1)*.78+(D()-.5)*.16,H+T%3*.12+(D()-.5)*.2,D()*6.28,.5+D()*.16]});function kt(){let F=e.geo(c.part(_n.slab).mesh);w=R(new Vn(F,d,100)),w.frustumCulled=!1,w.count=0,o.setStones(yn.stones|0,[])}o.setStones=(F,T,E=0)=>{if(!w)return;let D=new Se,W=Math.min(100,F+T.length);for(let H=0;H<W;H++){let[j,I,Q,lt]=o.stoneSpots[H];D.position.set(j,c.ground(j,I)-.13+(H===W-1?E:0),I),D.rotation.set(0,Q,0),D.scale.set(lt*1.25,.8,lt*1.25),D.updateMatrix(),w.setMatrixAt(H,D.matrix)}w.count=W,w.instanceMatrix.needsUpdate=!0,o.stoneCount=W};function Ut(F,T,E=2){for(let D of v){D.d=Math.hypot(D.cx*32+16-ns-F,D.cz*32+16-ns-T);let W=a?34:44;D.want=D.d<W?1:D.d<W*2?2:4}for(let D of[...v].sort((W,H)=>W.d-H.d)){if(!E)break;if(D.step===D.want||D.mesh&&Math.abs(D.d-(D.want===1?44:88))<3)continue;let W=c.chunk(D.cx,D.cz,D.want);D.step=D.want,W&&(D.mesh?(D.mesh.geometry.dispose(),D.mesh.geometry=e.geo(W)):D.mesh=R(new Xt(e.geo(W),h)),E--)}}let At=i.layout,Wt=i.update;o.layout=F=>At(F),o.update=(F,T,E)=>{if(Wt(F,T),!o.ready)return;o.control&&o.control.on&&o.control.step(F,T);let D=E.cam.position,W=o.above=(o.above||0)+((o.control.mode==="build"?1:0)-(o.above||0))*Math.min(1,F*1.6);s.uCut.value=W*17,o.night+=(o.nightTo-o.night)*Math.min(1,F*.55);let H=o.night;H>.002&&(e.dg(s,"dawn","night",H*.93),s.uL0.value.multiply(new Z(1-.84*H,1-.8*H,1-.7*H))),s.uNight.value=H*H,s.uFogD.value=.0098*(1-.3*H)*(1-.8*W),s.uFogH.value=.3,s.uFogC.value=.0034*(1-.6*W),s.uFogY.value=Math.max(0,c.ground(D.x,D.z)-1);for(let I of M)I.k+=(I.to-I.k)*Math.min(1,F*.42),I.k<.01&&(I.k=I.to?I.k:0);let j=[...M].filter(I=>I.k>0).sort((I,Q)=>Math.hypot(I.d.at[0]-D.x,I.d.at[1]-D.z)-Math.hypot(Q.d.at[0]-D.x,Q.d.at[1]-D.z));for(let I=0;I<4;I++){let Q=j[I];s.uMist.value[I].set(Q?Q.d.at[0]:0,Q?Q.d.at[1]:0,Q?Q.d.r*1.12:1,Q?Q.k:0)}for(let I of p)I.k+=(I.to-I.k)*Math.min(1,F*.9),I.s.visible=I.k>.01&&Math.hypot(I.at[0]-D.x,I.at[2]-D.z)<75,I.s.material.uniforms.uK.value=I.k*(.34+.5*H)*(.94+.06*Math.sin(T*2.3+I.at[0]));y=p.filter(I=>I.k>.02).map(I=>[...I.at,.75*I.k*(1+H)]);for(let I of[...Object.values(o.yards),...o.builds||[]])if(Math.hypot(I.ox+12-D.x,I.oz+12-D.z)<45)for(let Q of I.lamps)y.push([...Q,.5*(1+1.2*H)]);for(let I of N)y.push(I);y.sort((I,Q)=>Math.hypot(I[0]-D.x,I[2]-D.z)-Math.hypot(Q[0]-D.x,Q[2]-D.z));for(let I=0;I<8;I++){let Q=y[I];s.uLamps.value[I].set(Q?Q[0]:0,Q?Q[1]:0,Q?Q[2]:0,Q?Q[3]:0)}if(o.ring)for(let I of o.ring.list)I.s.visible=Math.hypot(o.ring.center[0]-D.x,o.ring.center[1]-D.z)<60,I.hit=Math.max(0,I.hit-F*.7),I.k=(I.k||0)+((I.on?.42:.05)-(I.k||0))*Math.min(1,F*3),I.s.material.uniforms.uK.value=I.k+I.hit*.9;Ut(D.x,D.z,1),mt(D.x,D.z);{let I=E.cam.matrixWorld.elements;_t(D,Math.atan2(-I[8],I[10]))}for(let I of[...Object.values(o.yards),...o.builds||[]]){let Q=Math.hypot(I.ox+12-D.x,I.oz+12-D.z),lt=Q<48?0:1;if(I.group&&(I.group.visible=Q<130),lt!==I.lod&&Math.abs(Q-48)>5){I.redraw(lt);break}}},o.glowAt=F=>{N=F};let Lt=null;o.mark=(F,T)=>{Lt||(Lt=B(e.si(s,{color:16769216,size:.9,k:0,power:2})),R(Lt)),Lt.position.set(F,c.stand(F,T)+.12,T),n.tween(1.3,(E,D)=>{Lt.material.uniforms.uK.value=.55*Math.sin(Math.PI*Math.min(1,D))})},o.thumbs=()=>{if(o._thumbs)return o._thumbs;let F=96,T=new on(F,F,{samples:4}),E=new Ui(-1,1,1,-1,.1,60),D=n.r,W=new Uint8Array(F*F*4),H=[],j=[s.uFogD.value,s.uFogC.value,s.uNight.value],I=s.uMist.value.map(pt=>pt.w),Q=D.getRenderTarget(),lt=D.getClearAlpha();s.uFogD.value=s.uFogC.value=0,s.uMist.value.forEach(pt=>pt.w=0),D.setClearColor(0,0);for(let pt=0;pt<21;pt++){let ot=c.part(pt),yt=new Se,gt=new Se;yt.add(new Xt(e.geo(ot.mesh),u)),ot.tips.length&&yt.add(X(ot.tips,7,.5,.42,pt===_n.bamboo?7636314:5857356)),gt.add(yt);let It=yt.children[0].geometry.boundingBox,O=It.getCenter(new Z),Mt=It.getSize(new Z).length()/2*(ot.tips.length?1.12:.98)+.05;E.left=E.bottom=-Mt,E.right=E.top=Mt,E.updateProjectionMatrix(),E.position.set(O.x+18,O.y+13,O.z+24),E.lookAt(O),E.updateMatrixWorld(),D.setRenderTarget(T),D.clear(),D.render(gt,E),D.readRenderTargetPixels(T,0,0,F,F,W);let nt=document.createElement("canvas");nt.width=nt.height=F;let ft=nt.getContext("2d"),Tt=ft.createImageData(F,F);for(let wt=0;wt<F;wt++)for(let Ht=0;Ht<F;Ht++){let ge=(wt*F+Ht)*4,Te=((F-1-wt)*F+Ht)*4,ie=W[ge+3];for(let We=0;We<3;We++)Tt.data[Te+We]=255*Math.min(1,Math.pow(W[ge+We]/255,1/2.2)*1.55);Tt.data[Te+3]=ie}ft.putImageData(Tt,0,0),H.push(nt),yt.traverse(wt=>{wt.geometry&&wt.geometry.dispose()})}return D.setRenderTarget(Q),D.setClearColor(657936,lt),[s.uFogD.value,s.uFogC.value,s.uNight.value]=j,s.uMist.value.forEach((pt,ot)=>pt.w=I[ot]),T.dispose(),o._thumbs=H};let L=e.Gt(s,{uCol:{value:new Z(1,.86,.6)}},"varying vec3 vN; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vN, vW; uniform vec3 uCol; void main(){ float f = 0.35 + 0.65 * pow(1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 1.5); gl_FragColor = vec4(uCol * f, 0.42); ${e.At} }`,{transparent:!0,depthWrite:!1}),b=null,tt="";return o.ghost=(F,T,E)=>{if(b&&(b.visible=!1),F===null||!E)return;let D=F+":"+T;D!==tt&&(b&&(r.remove(b),q.splice(q.indexOf(b),1),b.geometry.dispose()),b=R(new Xt(e.geo(c.part(F,T).mesh),L)),b.renderOrder=6,tt=D),b.position.set(...E),b.visible=!0},o.dispose=()=>{P=!0,o.control&&o.control.off();for(let F of q)r.remove(F);q.forEach(F=>F.traverse(T=>{T.geometry&&T.geometry.dispose(),T.isInstancedMesh&&T.dispose()}));for(let F of[h,u,d,f,m,L])F&&F.dispose();i.dispose()},o}var _c="yishi.world.1",ad=()=>({lamps:[],seen:[],mine:"",guest:"",stones:[],ring:0}),rd=n=>typeof n=="string"&&/^[\w-]{0,11000}$/.test(n)?n:"";function od(){let n=ad();try{let t=JSON.parse(localStorage.getItem(_c)||"null");t&&typeof t=="object"&&(n.lamps=(Array.isArray(t.lamps)?t.lamps:[]).filter(e=>Number.isInteger(e)&&e>=0&&e<64).slice(0,64),n.seen=(Array.isArray(t.seen)?t.seen:[]).filter(e=>typeof e=="string"&&/^[a-z]{1,16}$/.test(e)).slice(0,64),n.mine=rd(t.mine),n.guest=rd(t.guest),n.stones=(Array.isArray(t.stones)?t.stones:[]).filter(e=>/^\d{4}-\d\d-\d\d$/.test(e)).slice(0,100),n.ring=(t.ring|0)&4095)}catch{}return n}function ld(n){try{return localStorage.setItem(_c,JSON.stringify(n)),!0}catch{return!1}}function cd(){try{localStorage.removeItem(_c)}catch{}return ad()}var Mc=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function hd(n,t){let e=xr.map((i,s)=>{let r=n.def(s);return`${i}（${r.w}x${r.d}，高 ${r.h}）`}).join("、");return`請幫我在一塊 ${es}x${es} 格的空地上蓋東西。

我想要：${t||"（在這裡寫你想要什麼）"}

規則：
1. 只回一段 JSON，不要別的字。格式：{"parts":[["零件名稱",x,z,y,方向], ...]}
2. x 往東、z 往南，都是 0 到 ${es-1}，是零件佔的那塊的左上角。路在南邊，入口留在 z=${es-1} 的中間。
3. y 是高度，一格 0.25 公尺，地面是 0，最高 47。同一格不能重疊。要疊上去，y 就填下面那件的 y 加上它的高。
4. 方向是 0 到 3，每加 1 轉九十度。轉 1 或 3 的時候，寬和深對調。
5. 最多 ${xc} 件，60 到 200 件最好看。
6. 屋頂要有柱子或牆撐著。留一條寬一格以上、走得進去的路，頭上至少空 7 格高。

零件（寬x深，高）：${e}

例子，四根柱子撐一個小亭頂，中間一盞石燈：
{"parts":[["木柱",10,10,0,0],["木柱",12,10,0,0],["木柱",10,12,0,0],["木柱",12,12,0,0],["小亭頂",10,10,8,0],["石燈",11,11,0,0]]}

風格：清晨、安靜、台灣小廟旁邊的樣子。少一點，留白多一點。`}function ud(n){if(typeof n!="string"||n.length>2e5)return null;let t=n.indexOf("{"),e=n.lastIndexOf("}");if(t<0||e<=t)return null;let i;try{i=JSON.parse(n.slice(t,e+1))}catch{return null}if(!i||!Array.isArray(i.parts))return null;let s=[],r=0,a=(l,o,c)=>Number.isInteger(l)&&l>=o&&l<=c;for(let l of i.parts.slice(0,xc*2)){if(!Array.isArray(l)){r++;continue}let o=xr.indexOf(l[0]),[,c,h,u=0,d=0]=l;if(o<0||!a(c,0,es-1)||!a(h,0,es-1)||!a(u,0,47)||!a(d,0,3)){r++;continue}s.push([o,c,h,u,d])}return{list:s,bad:r}}function dd(n,t){let e=0;n.clear();for(let[i,s,r,a,l]of[...t].sort((o,c)=>o[3]-c[3]))n.put(i,s,r,a,l,1)<0&&e++;return e}function fd(n,t,{ctl:e,memo:i,place:s,t:r}){let{Q:a}=n,l=t.data;return a.open((o,c,h)=>{a.heading(o,r.mapTitle);let u=n.el("canvas","map"),d=560,f=Math.min(2,devicePixelRatio||1);u.width=u.height=d*f,u.setAttribute("role","img"),u.setAttribute("aria-label",r.mapAlt);let m=u.getContext("2d");m.scale(f,f);let v=_=>(_+118)/236*d,g=_=>(_+116)/236*d;m.fillStyle="#d9d1c1",m.fillRect(0,0,d,d);let p=m.createImageData(d*f,d*f),M=d*f;for(let _=0;_<M;_++)for(let y=0;y<M;y++){let N=y/M*236-118,q=_/M*236-116,R=t.core.ground(N,q),k=(t.core.ground(N-1.5,q-1.5)-R)*26,Y=Math.max(0,Math.hypot(N,q)-98)*1.4,U=t.core.water(N,q)>R+.02,V=(_*M+y)*4;p.data[V]=(U?171:217)-k-Y*.7,p.data[V+1]=(U?176:209)-k-Y*.7,p.data[V+2]=(U?172:193)-k-Y*.6,p.data[V+3]=255}m.putImageData(p,0,0),m.lineCap="round",m.strokeStyle="rgba(94,80,62,.55)";for(let[_,y,N,q,R,k]of l.stamps)_==="path"&&(m.lineWidth=k*1.5,m.beginPath(),m.moveTo(v(y),g(N)),m.lineTo(v(q),g(R)),m.stroke());m.fillStyle="rgba(60,48,38,.85)",m.fillRect(v(-10),g(-44),v(10)-v(-10),g(4)-g(-44)),m.fillStyle="#c9bfae",m.fillRect(v(-8),g(-25),v(8)-v(-8),g(-6)-g(-25)),m.strokeStyle="rgba(70,58,46,.7)",m.lineWidth=1.4;for(let _ of l.yards)m.strokeRect(v(_.at[0]),g(_.at[1]),24/236*d,24/236*d);let w=_=>_.id==="temple"||i.seen.includes(_.id);for(let _ of l.districts)if(!w(_)||t.closed(_)){let y=m.createRadialGradient(v(_.at[0]),g(_.at[1]),4,v(_.at[0]),g(_.at[1]),_.r/236*d*1.35);y.addColorStop(0,"rgba(244,240,232,.97)"),y.addColorStop(.6,"rgba(240,235,226,.82)"),y.addColorStop(1,"rgba(240,235,226,0)"),m.fillStyle=y,m.fillRect(0,0,d,d)}m.textAlign="center",m.textBaseline="middle",m.font='500 21px "Yishi Serif", "Yishi World", "Noto Serif TC", serif';for(let _ of l.districts){let y=w(_)&&!t.closed(_),N=_.state==="open"||_.state==="road"?r.districts[_.id].name:"";if(!N)continue;m.lineWidth=5,m.strokeStyle="rgba(232,225,212,.9)";let q=g(_.at[1])+({temple:64,night:30,yard:-4}[_.id]||0);m.strokeText(N,v(_.at[0]),q),m.fillStyle=y?"#2c241b":"rgba(80,68,54,.62)",m.fillText(N,v(_.at[0]),q)}{let _=v(e.x),y=g(e.z),N=e.yaw;m.fillStyle="#8b3b30",m.beginPath(),m.moveTo(_+Math.sin(N)*11,y-Math.cos(N)*11),m.lineTo(_+Math.sin(N+2.5)*8,y-Math.cos(N+2.5)*8),m.lineTo(_+Math.sin(N-2.5)*8,y-Math.cos(N-2.5)*8),m.fill()}o.append(u);let x=n.el("div","places"),P=null;for(let _ of l.districts)if(s[_.id]&&w(_)&&!t.closed(_)){let y=a.button({label:r.districts[_.id].name});y.dataset.go=_.id,y.addEventListener("click",()=>h(_.id)),x.append(y),P??(P=y)}o.append(n.el("p","note",r.mapNote),x),u.addEventListener("click",_=>{let y=u.getBoundingClientRect(),N=(_.clientX-y.left)/y.width*236-118,q=(_.clientY-y.top)/y.height*236-116,R=l.districts.find(k=>s[k.id]&&w(k)&&!t.closed(k)&&Math.hypot(N-k.at[0],q-k.at[1])<k.r+4);R&&h(R.id)}),o.append(n.el("h3","",r.keepTitle)),r.keepLines.forEach(_=>o.append(n.el("p","",_)));let A=a.button({label:r.wipe,plain:!0}),C=!1;A.addEventListener("click",()=>{if(!C){C=!0,A.textContent=r.wipeSure;return}h("wipe")}),o.append(A);let z=a.button({label:r.close});return z.addEventListener("click",()=>h("ok")),c.append(z),P||z})}var pd="https://github.com/jimmy10107/consciousness-temple",ka=(n,t,e)=>Math.hypot(n.x-t[0],n.z-t[1])<e,wc=(n,t)=>n.replace(/\{(\w+)\}/g,(e,i)=>i in t?t[i]:e),se=null,fi=null;var Yv=()=>{let n=/^#p=([\w-]{4,11000})$/.exec(location.hash);return n?(history.replaceState(null,"",location.pathname+location.search),n[1]):null},Zv=n=>`${location.origin}/#p=${n}`;async function md(n){let{Q:t,X:e,We:i}=n,s=i.gate,r=t.lines;r.replaceChildren();let a=(l,o)=>{let c=n.el("p",l,o);r.append(c),c.getBoundingClientRect(),c.classList.add("in")};for(a("",s.subtitle),a("small",e.isStatic?s.duration:i.world.duration),e.isStatic&&!n.wasText()&&i.ui.noWebgl.forEach(l=>a("small in",l.text));;){let l=await t.ask([{id:"sound",label:s.enterWithSound},{id:"silent",label:s.enterSilent,plain:!0},{id:"about",label:i.ui.about,plain:!0}],{delay:.6,note:fi?i.world.visitNote:s.soundNote});if(l==="about"){if(await n.about(),n.X!==e)return;continue}n.entered=!0,n.sound("gate",5),n.ip(l==="sound");return}}async function gd(n){let{X:t,Q:e,We:i}=n,s=i.world,r=document.body;if(n.id("skip").hidden=!0,se??(se=od()),fi??(fi=Yv()),t.isStatic){e.scene("gate",i.gate.title,i.gate.alt),n.entered||await md(n);return}let a=n.entered;n.kind!=="world"&&(await e.veil(!0),e.clear(),await n.bi("world"));let l=n.W;if(e.scene("gate",s.title,s.alt),a)t.place(l.cams.far),n.sound("gate",5);else if(t.place(l.cams.far),n.motes("gate",4),await e.veil(!1).catch(()=>{}),await md(n),n.X!==t)return;if(!l.ready){let u=setTimeout(()=>e.say([{text:s.waiting,hold:60}],{stay:!0}).catch(()=>{}),500);try{await n.guard(l.open())}catch(d){if(d&&"to"in d)throw d;clearTimeout(u),console.warn(d);return}clearTimeout(u)}a&&await e.veil(!1).catch(()=>{}),n.motes("none",3),e.scene("world",s.title,s.alt);let o=l.control,c=n.id("map");c.textContent=s.map,c.hidden=!1,r.classList.add("roam");let h=$v(n,l,o);c.onclick=()=>h.map();try{return await n.guard(h.run(a))}finally{h.end(),c.hidden=!0,c.onclick=null,r.classList.remove("roam","building","sitting"),o.off()}}function $v(n,t,e){let{X:i,Q:s,We:r}=n,a=r.world,l=t.data,o=t.core,c=t.yards.mine,h=t.yards.guest,u,d=0,f=null,m="",v="walk",g=!1,p=0,M=null,w=!1,x=!0,P=0,A=()=>ld(se),C=()=>se.stones.includes(Mc()),z=(T,E)=>{let D=++p;return s.say(T,{delay:.3,...E}).catch(()=>{}).then(()=>D===p)},_=(T,E=4)=>z((Array.isArray(T)?T:[T]).map(D=>({text:D,hold:E}))),y=T=>{let E=T.map(H=>H[0]+H[1]).join("|");if(E===m)return;m=E;let D=document.activeElement,W=s.acts.contains(D);s.acts.replaceChildren(...T.map(([H,j,I,Q])=>{let lt=s.button({label:j,plain:Q});return lt.dataset.id=H,lt.addEventListener("click",()=>{w||I()}),lt})),W&&s.acts.firstChild&&s.acts.firstChild.focus({preventScroll:!0})},N=()=>Object.values(t.yards).find(T=>e.x>T.ox-1.5&&e.x<T.ox+25.5&&e.z>T.oz-1.5&&e.z<T.oz+28),q=()=>u("temple");function R(){if(w||v!=="walk"||g)return;let T=t.district(e.x,e.z);T!==f&&Date.now()>P&&(f=T,T&&k(T));let E=[];for(let H of l.districts)if(H.state==="open"&&H.lamp!==void 0&&!t.lampLit[H.lamp]){let j=t.lampAt(H.lamp);j&&Math.hypot(e.x-j[0],e.z-j[2])<4.5?E.push(["lamp"+H.lamp,a.light,()=>Y(H)]):ka(e,H.at,H.r*.75)&&Y(H)}Math.abs(e.x)<7&&e.z>5&&e.z<16&&E.push(["temple",a.enterTemple,q]);let D=N();D===c&&E.push(["build",c.core.count?a.buildMore:a.build,()=>ut()],...c.core.count?[["share",a.share,At,!0]]:[],["ai",a.ai,Ut,!0]),D===h&&h.core.count&&E.push(se.guest?["bye",a.guestBye,()=>{se.guest="",fi=null,h.core.clear(),h.core.nav(),h.redraw(),A(),_(a.guestGone)},!0]:["keep",a.guestKeep,()=>{se.guest=h.core.save(),A(),_(a.guestKept)}]),ka(e,[0,60.5],6)&&se.stones.length<100&&E.push(C()?null:["stone",a.stone,U]),l.districts.find(H=>H.id==="night")&&ka(e,[44.5,7.5],11)&&E.push(["sit",a.sit,B]),T&&T.state!=="open"&&ka(e,T.at,T.r)&&E.push(["why",a.why,()=>V(T)]),y(E.filter(Boolean))}function k(T){let E=a.districts[T.id];if(!E)return;if(T.state!=="open"){_([E.name,E.closed],4);return}if(t.closed(T))return;let D=!se.seen.includes(T.id);D&&(se.seen.push(T.id),A()),!(T.id==="temple"&&!D)&&(z([{text:E.name,hold:D?2:1.6,big:!0,keep:D},...D?[{text:E.hint,hold:5}]:[]]),T.id==="sound"&&n.cue("bell"))}function Y(T){t.lightLamp(T.lamp),se.lamps.includes(T.lamp)||se.lamps.push(T.lamp),A(),n.cue("light"),f=null,P=Date.now()+4600/s.speed,_([a.lit],3)}function U(){let T=Mc();if(se.stones.includes(T))return;se.stones.push(T),A(),n.cue("wood");let E={v:1.1};i.tween(.8,D=>t.setStones(l.stones|0,se.stones,E.v*(1-D)*(1-D))),_(se.stones.length===1?a.stoneFirst:a.stoneAgain,5)}function V(T){let E=a.districts[T.id];s.open((D,W,H)=>{s.heading(D,E.name),E.about.forEach(Q=>D.append(n.el("p","",Q))),D.append(n.el("p","note",a.helpBuild));let j=n.el("a","act link",a.howTo);j.href=pd+"/blob/main/CONTRIBUTING.md",j.target="_blank",j.rel="noopener noreferrer",W.append(j);let I=s.button({label:a.close});return I.addEventListener("click",()=>H("ok")),W.append(I),I})}async function B(){if(M)return;v="still",t.nightTo=1;let T=l.districts.find(lt=>lt.id==="night");t.closed(T)&&t.lightLamp(T.lamp);for(let lt of[T.lamp])se.lamps.includes(lt)||se.lamps.push(lt);se.seen.includes("night")||se.seen.push("night"),A(),e.sit([44.6,o.stand(43.6,8.2)+1.24,7.9,1.45,-.05]),n.sound("silence",6),document.body.classList.add("sitting"),y([["up",a.standUp,X,!0]]),s.quiet(!0);let E=M={on:!0},D=r.islands.heal.breath,W=s.lines;if(await z(a.nightLines,{delay:1.5}),!E.on)return;W.replaceChildren();let H=n.el("p","in","");H.id="breath",W.append(H);let j="",I=[47.6,1,5.6],Q=()=>{if(!E.on)return;let lt=Date.now()/1e3%12,pt=lt<4?lt/4:lt<6?1:1-(lt-6)/6,ot=pt*pt*(3-2*pt),yt=lt<4?D.in:lt<6?D.hold:D.out;yt!==j&&(j=yt,H.textContent=yt),t.glowAt([[I[0],I[1],I[2],.25+2.6*ot]]),requestAnimationFrame(Q)};Q()}function X(){M&&(M.on=!1,M=null,t.nightTo=0,t.glowAt([]),s.quiet(!1),s.clear(),m="",document.body.classList.remove("sitting"),e.put(44.6,11,Math.PI*.9),e.sit(null),v="walk",n.sound("gate",6),f=t.district(e.x,e.z),_(a.nightAfter))}let at=[86,83,81,78,76,74,71,69,66,64,62,57],ct=t.ring;function St(){if(!ct||w||Math.hypot(e.x-ct.center[0],e.z-ct.center[1])>34)return;let T=Date.now()/1e3%12,E=Math.floor(T);if(E!==ct.beat){ct.beat=E;let D=ct.list[E];if(D.on){D.hit=1;let W=Math.atan2(D.at[0]-e.x,-(D.at[2]-e.z))-e.yaw,H=Math.hypot(D.at[0]-e.x,D.at[2]-e.z);n.audio.note(at[E],Math.min(.9,6/(H+5)),Math.sin(W)*.7)}}}function Ct(T){let E=ct.list[T];E.on=!E.on,E.hit=E.on?1:0,E.on&&n.audio.note(at[T],.8,0),se.ring=ct.list.reduce((D,W,H)=>D|(W.on?1<<H:0),0),A()}let J=_n.slab,ht=0,mt=[],dt=null,Rt=!1;function ut(){let T=l.districts.find(pt=>pt.id==="yard");t.closed(T)&&Y(T),v="build",e.stop(),m="",s.clear(),document.body.classList.add("building"),e.build([c.ox+12,.6,c.oz+12,.45]),mt=[],Rt=!1,c.lod&&c.redraw(0),dt=n.id("tray"),dt.replaceChildren(),dt.hidden=!1;let E=n.el("div","parts"),D=n.el("div","tools"),W=t.thumbs();E.setAttribute("role","radiogroup"),E.setAttribute("aria-label",a.partsLabel),xr.forEach((pt,ot)=>{let yt=n.el("button","part");yt.type="button",yt.setAttribute("role","radio"),yt.dataset.part=ot,yt.append(W[ot],n.el("span","",pt)),yt.addEventListener("click",()=>{J=ot,Rt=!1,lt()}),E.append(yt)});let H=(pt,ot,yt)=>{let gt=s.button({label:ot,plain:!0});return gt.dataset.id=pt,gt.addEventListener("click",yt),D.append(gt),gt};H("turn",a.turn,()=>{ht=ht+1&3,Rt=!1,lt(),Dt(a.turned)});let j=H("remove",a.remove,()=>{Rt=!Rt,t.ghost(null),lt(),Dt(Rt?a.removeOn:a.removeOff)}),I=H("undo",a.undo,()=>{let pt=mt.pop();pt!==void 0&&(pt?c.core.load(pt):c.core.clear(),G())});H("done",a.done,kt).classList.remove("plain");let lt=()=>{E.querySelectorAll(".part").forEach((pt,ot)=>pt.setAttribute("aria-checked",String(!Rt&&ot===J))),j.setAttribute("aria-pressed",String(Rt)),I.disabled=!mt.length};dt.mark=lt,dt.append(E,D),lt(),z([{text:c.core.count?a.buildAgain:a.buildFirst,hold:6}]),e.onHover=(pt,ot)=>{if(Rt)return t.ghost(null);let yt=Vt(pt,ot);if(!yt)return t.ghost(null);let[gt,It]=_t(J),O=Math.min(24-gt,Math.max(0,yt.x-(gt>>1))),Mt=Math.min(24-It,Math.max(0,yt.z-(It>>1)));t.ghost(J,ht,[c.ox+O+gt/2,c.oy+yt.y/4,c.oz+Mt+It/2])}}let vt=0,Dt=T=>{clearTimeout(vt),s.lines.replaceChildren();let E=n.el("p","small in",T);s.lines.append(E),vt=setTimeout(()=>E.remove(),2200)},_t=T=>{let E=o.def(T);return ht&1?[E.d,E.w]:[E.w,E.d]},Vt=(T,E)=>{let D=e.dir(T,E),W=i.cam.position;return c.core.pick([W.x,W.y,W.z],[D.x,D.y,D.z])};function G(){c.redraw(0),se.mine=c.core.count?c.core.save():"",A()||Dt(a.noStore),dt&&dt.mark&&dt.mark()}function $t(T,E){let D=Vt(T,E);if(!D)return;let W=c.core.count?c.core.save():"";if(Rt){if(D.part<0)return;c.core.take(D.part),n.cue("step")}else{let H=c.core.put(J,D.x,D.z,D.y,ht);if(H===-2)return Dt(a.full);if(H<0)return Dt(a.noRoom);n.cue("wood"),(J===_n.lamp||J===_n.lantern)&&n.cue("light")}mt.push(W),mt.length>60&&mt.shift(),t.ghost(null),G()}function kt(){document.body.classList.remove("building"),dt.hidden=!0,dt.replaceChildren(),t.ghost(null),e.onHover=null,c.core.nav();let T=[c.ox+12,c.oz+25.2];e.put(T[0],T[1],0),e.build(null),v="walk",m="",s.clear(),c.core.count&&_(a.built,5)}function Ut(){s.open((T,E,D)=>{s.heading(T,a.aiTitle),a.aiLines.forEach(ot=>T.append(n.el("p","",ot)));let W=(ot,yt,gt,It)=>{let O="ai-"+ot,Mt=n.el("label","lab",yt),nt=n.el("textarea","code "+ot);return Mt.htmlFor=nt.id=O,nt.rows=gt,nt.maxLength=It,nt.autocomplete="off",nt.spellcheck=!1,T.append(Mt,nt),nt},H=W("wish",a.aiWish,2,200);H.placeholder=a.aiExample;let j=s.button({label:a.aiCopy});T.append(j);let I=W("back",a.aiBack,4,2e5),Q=n.el("p","note",a.aiSafe);Q.setAttribute("role","status"),T.append(Q),j.addEventListener("click",async()=>{let ot=hd(o,H.value.trim());try{await navigator.clipboard.writeText(ot),Q.textContent=a.aiCopied}catch{I.value=ot,I.focus(),I.select(),Q.textContent=a.copyHand}});let lt=s.button({label:c.core.count?a.aiReplace:a.aiGo});lt.addEventListener("click",()=>{let ot=ud(I.value);if(!ot||!ot.list.length){Q.textContent=a.aiBad,I.focus();return}let yt=c.core.count?c.core.save():"",gt=dd(c.core,ot.list)+ot.bad;D("ok"),ut(),mt.push(yt),G(),z([{text:wc(gt?a.aiSome:a.aiDone,{n:c.core.count,m:gt}),hold:7}])}),E.append(lt);let pt=s.button({label:a.close});return pt.addEventListener("click",()=>D("ok")),E.append(pt),H})}function At(){let T=c.core.save(),E=Zv(T);s.open((D,W,H)=>{s.heading(D,a.shareTitle),a.shareLines.forEach(ot=>D.append(n.el("p","",ot)));let j=n.el("textarea","code");j.readOnly=!0,j.rows=3,j.value=E,j.setAttribute("aria-label",a.linkLabel),D.append(j);let I=n.el("p","note",wc(a.linkSize,{n:c.core.count,k:T.length}));I.setAttribute("role","status"),D.append(I,n.el("h3","",a.giveTitle)),a.giveLines.forEach(ot=>D.append(n.el("p","",ot)));let Q=s.button({label:a.copyLink});if(Q.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(E),I.textContent=a.copied}catch{j.focus(),j.select(),I.textContent=a.copyHand}}),W.append(Q),navigator.share){let ot=s.button({label:a.sendLink});ot.addEventListener("click",()=>navigator.share({title:a.shareName,url:E}).catch(()=>{})),W.append(ot)}let lt=n.el("a","act link",a.give);lt.href=`${pd}/issues/new?title=${encodeURIComponent(a.issueTitle)}&body=${encodeURIComponent(wc(a.issueBody,{code:T}))}`,lt.target="_blank",lt.rel="noopener noreferrer",W.append(lt);let pt=s.button({label:a.close});return pt.addEventListener("click",()=>H("ok")),W.append(pt),Q})}let Wt=!1;async function Lt(T){Wt||(Wt=!0,x=!1,M&&X(),v==="build"&&kt(),g=!0,e.stop(),await s.veil(!0,"#14120e").catch(()=>{}),s.clear(),m="",e.put(...T),e.sit(null),i.step(.02),t.update(0,i.time,i),await s.veil(!1).catch(()=>{}),Wt=g=!1,f=null)}let L={temple:[0,14,0],bridge:[.4,43,Math.PI],yard:[-31,16,-1.5],night:[37,14.5,1.2],sound:[42,-47,0]};async function b(){if(Wt)return;let T=await fd(n,t,{ctl:e,memo:se,place:L,t:a});T==="wipe"?(se=cd(),c.core.clear(),c.core.nav(),c.redraw(),se.lamps=[],ct&&ct.list.forEach(E=>E.on=!1),t.setStones(l.stones|0,[]),_(a.wiped)):L[T]&&Lt(L[T])}function tt(T,E){if(Wt)return;if(v==="build")return $t(T,E);if(v!=="walk")return;let D=H=>{let j=i.project(H[0],H[1],H[2]);return j.front?Math.hypot(j.x-T,j.y-E):1e9};if(ct&&Math.hypot(e.x-ct.center[0],e.z-ct.center[1])<15){let H=-1,j=46;if(ct.list.forEach((I,Q)=>{let lt=D(I.at);lt<j&&(j=lt,H=Q)}),H>=0)return Ct(H)}for(let H of Object.values(t.yards))for(let j of H.chimes)if(Math.hypot(e.x-j[0],e.z-j[2])<9&&D(j)<44)return n.audio.note([74,78,81,83,86][Math.abs(Math.round(j[0]*7+j[2]*3))%5],.8,0);for(let H of l.districts)if(H.lamp!==void 0&&!t.lampLit[H.lamp]&&H.state==="open"){let j=t.lampAt(H.lamp);if(D(j)<44)return e.goTo(j[0]+(e.x>j[0]?1.4:-1.4),j[2],()=>Y(H))}let W=e.aim(T,E);if(!W||W[2]>46){let H=e.dir(T,E),j=Math.hypot(H.x,H.z)||1;W=[e.x+H.x/j*24,e.z+H.z/j*24]}if(Math.abs(W[0])<3.4&&W[1]<8.6&&W[1]>-6&&e.z>0)return e.goTo(0,8.2,q);e.goTo(W[0],W[1])&&t.mark(...e.path.at(-1)||W)}function F(){let T=n.el("p","fps");document.body.append(T);let E=[],D=0,W=0,H=j=>{if(w)return T.remove();if(D&&E.push(j-D),D=j,j-W>1e3&&E.length>5){W=j;let I=[...E].sort((lt,pt)=>lt-pt),Q=i.r.info.render;T.textContent=`每秒 ${(1e3/(E.reduce((lt,pt)=>lt+pt,0)/E.length)).toFixed(0)} 格｜最慢的 5% ${I[Math.floor(I.length*.95)].toFixed(0)} 毫秒｜解析度 ${i.r.getPixelRatio().toFixed(2)}｜${(Q.triangles/1e3).toFixed(0)}k 面 ${Q.calls} 次`,E=[]}requestAnimationFrame(H)};requestAnimationFrame(H)}return{map:b,end(){w=!0,clearInterval(d),clearTimeout(vt),M&&(M.on=!1),s.quiet(!1),t.nightTo=0,t.glowAt([]),t.ghost(null),e.onTap=e.onHover=e.onStep=null;let T=n.id("tray");T.hidden=!0,T.replaceChildren()},run(T){se.lamps.forEach(H=>t.lightLamp(H,!0)),se.mine&&c.core.load(se.mine)>=0&&(c.core.nav(),c.redraw()),ct&&ct.list.forEach((H,j)=>H.on=!!(se.ring>>j&1)),t.setStones(l.stones|0,se.stones);let E=fi||se.guest,D=E?h.core.load(E):-1;D>0&&(h.core.nav(),h.redraw()),e.put(0,T?13:27,T?Math.PI:0),e.pitch=.09,e.onStep=()=>n.cue("step"),e.onTap=tt,e.start(),f=t.district(e.x,e.z),d=setInterval(()=>{R(),St()},100);let W=[["temple",a.goTemple,()=>e.goTo(0,8.2,q)],["free",a.goFree,()=>{x=!1,g=!1,m="",s.acts.replaceChildren(),z(a.how.map(H=>({text:H,hold:5})))}],["night",a.goNight,async()=>{await Lt([44,11,0]),B()},!0]];if(fi&&D>0)fi=null,g=!0,z([{text:a.visit,hold:8}],{stay:!0}),y([["see",a.visitGo,async()=>{let H=l.districts.find(j=>j.id==="yard");t.lightLamp(H.lamp,!0),se.lamps.includes(H.lamp)||se.lamps.push(H.lamp),se.seen.includes("yard")||se.seen.push("yard"),A(),await Lt([h.ox+12,h.oz+27,0]),f=t.district(e.x,e.z),_(a.visitHere,5)}],["later",a.goFree,()=>{g=!1,m=""},!0]]);else if(fi)fi=null,_(a.visitBad,5);else if(T)_(a.back,5);else{g=!0,z(a.lines,{stay:!0}),y(W);let H=setInterval(()=>{if(!x||w)return clearInterval(H);Math.hypot(e.x,e.z-27)>2.5&&(clearInterval(H),x=!1,g=!1)},200)}return new Promise(H=>{u=H})}}}var Kv={Vector2:ee,Vector3:Z,Vector4:ue},Jv=()=>{},Xc=()=>{},jv=Object.defineProperty,Ve=(n,t)=>()=>(n&&(t=n(n=0)),t),Ir=(n,t)=>{for(var e in t)jv(n,e,{get:t[e],enumerable:!0})};function Ce(n){return[n>>16&255,n>>8&255,n&255].map(t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function qn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vd({x:n=0,y:t=0,z:e=0,ry:i=0,rx:s=0,rz:r=0,s:a=1,sx:l,sy:o,sz:c}={}){let h=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),m=Math.cos(r),v=Math.sin(r),g=l??a,p=o??a,M=c??a,w=h*m+u*f*v,x=-h*v+u*f*m,P=u*d,A=d*v,C=d*m,z=-f,_=-u*m+h*f*v,y=u*v+h*f*m,N=h*d;return[w*g,A*g,_*g,x*p,C*p,y*p,P*M,z*M,N*M,n,t,e]}function Qv(n,t){let e=new Array(12);for(let i=0;i<4;i++){let s=t[i*3],r=t[i*3+1],a=t[i*3+2];for(let l=0;l<3;l++)e[i*3+l]=n[l]*s+n[3+l]*r+n[6+l]*a+(i===3?n[9+l]:0)}return e}var xt,Ie,Oi,An=Ve(()=>{xt=(n,t,e)=>n+(t-n)*e,Ie=(n,t,e)=>Math.max(t,Math.min(e,n)),Oi=class{constructor(){this.pos=[],this.nor=[],this.tint=[],this.idx=[],this.stack=[vd()],this.m=this.stack[0],this.gloss=0}get count(){return this.pos.length/3}at(n,t){let e=this.m;return this.m=Qv(e,Array.isArray(n)?n:vd(n)),t(this),this.m=e,this}v(n,t,e,i,s,r,a,l=this.gloss){let o=this.m;this.pos.push(o[0]*n+o[3]*t+o[6]*e+o[9],o[1]*n+o[4]*t+o[7]*e+o[10],o[2]*n+o[5]*t+o[8]*e+o[11]);let c=o[4]*o[8]-o[7]*o[5],h=o[5]*o[6]-o[3]*o[8],u=o[3]*o[7]-o[4]*o[6],d=o[7]*o[2]-o[1]*o[8],f=o[0]*o[8]-o[6]*o[2],m=o[6]*o[1]-o[0]*o[7],v=o[1]*o[5]-o[4]*o[2],g=o[3]*o[2]-o[0]*o[5],p=o[0]*o[4]-o[3]*o[1],M=c*i+d*s+v*r,w=h*i+f*s+g*r,x=u*i+m*s+p*r,P=Math.hypot(M,w,x)||1;return this.nor.push(M/P,w/P,x/P),this.tint.push(a[0],a[1],a[2],l),this.pos.length/3-1}tri(n,t,e){let i=this.m;i[0]*(i[4]*i[8]-i[7]*i[5])-i[3]*(i[1]*i[8]-i[7]*i[2])+i[6]*(i[1]*i[5]-i[4]*i[2])<0?this.idx.push(n,e,t):this.idx.push(n,t,e)}quad(n,t,e,i,s,r=1e9,a){let l=(P,A)=>Math.hypot(P[0]-A[0],P[1]-A[1],P[2]-A[2]),o=Math.max(1,Math.ceil(Math.max(l(n,t),l(i,e))/r)),c=Math.max(1,Math.ceil(Math.max(l(n,i),l(t,e))/r)),h=e[0]-n[0],u=e[1]-n[1],d=e[2]-n[2],f=i[0]-t[0],m=i[1]-t[1],v=i[2]-t[2],g=u*v-d*m,p=d*f-h*v,M=h*m-u*f,w=Math.hypot(g,p,M)||1;g/=w,p/=w,M/=w;let x=this.count;for(let P=0;P<=c;P++)for(let A=0;A<=o;A++){let C=A/o,z=P/c,_=[0,1,2].map(y=>xt(xt(n[y],t[y],C),xt(i[y],e[y],C),z));this.v(_[0],_[1],_[2],g,p,M,s,a)}for(let P=0;P<c;P++)for(let A=0;A<o;A++){let C=x+P*(o+1)+A;this.tri(C,C+1,C+o+2),this.tri(C,C+o+2,C+o+1)}return this}box({x:n=0,y:t=0,z:e=0,w:i=1,h:s=1,d:r=1,col:a,seg:l=1e9,c:o=0,skip:c="",gloss:h}){let u=n-i/2,d=n+i/2,f=t,m=t+s,v=e-r/2,g=e+r/2,p=(C,z,_,y)=>this.quad(C,z,_,y,a,l,h);if(!o)return c.includes("f")||p([u,f,g],[d,f,g],[d,m,g],[u,m,g]),c.includes("b")||p([d,f,v],[u,f,v],[u,m,v],[d,m,v]),c.includes("r")||p([d,f,g],[d,f,v],[d,m,v],[d,m,g]),c.includes("l")||p([u,f,v],[u,f,g],[u,m,g],[u,m,v]),c.includes("t")||p([u,m,g],[d,m,g],[d,m,v],[u,m,v]),c.includes("d")||p([u,f,v],[d,f,v],[d,f,g],[u,f,g]),this;let M=[u,d],w=[f,m],x=[v,g],P=[-1,1];p([u+o,f+o,g],[d-o,f+o,g],[d-o,m-o,g],[u+o,m-o,g]),c.includes("b")||p([d-o,f+o,v],[u+o,f+o,v],[u+o,m-o,v],[d-o,m-o,v]),p([d,f+o,g-o],[d,f+o,v+o],[d,m-o,v+o],[d,m-o,g-o]),p([u,f+o,v+o],[u,f+o,g-o],[u,m-o,g-o],[u,m-o,v+o]),p([u+o,m,g-o],[d-o,m,g-o],[d-o,m,v+o],[u+o,m,v+o]),c.includes("d")||p([u+o,f,v+o],[d-o,f,v+o],[d-o,f,g-o],[u+o,f,g-o]);let A=(C,z,_,y,N)=>{let q=_[0]-C[0],R=_[1]-C[1],k=_[2]-C[2],Y=y[0]-z[0],U=y[1]-z[1],V=y[2]-z[2];(R*V-k*U)*N[0]+(k*Y-q*V)*N[1]+(q*U-R*Y)*N[2]>=0?p(C,z,_,y):p(C,y,_,z)};for(let C=0;C<2;C++)for(let z=0;z<2;z++){let _=P[C],y=P[z];c.includes("d")&&z===0||A([u+o,w[z],x[C]-_*o],[d-o,w[z],x[C]-_*o],[d-o,w[z]-y*o,x[C]],[u+o,w[z]-y*o,x[C]],[0,y,_]),c.includes("d")&&z===0||A([M[C]-_*o,w[z],v+o],[M[C]-_*o,w[z],g-o],[M[C],w[z]-y*o,g-o],[M[C],w[z]-y*o,v+o],[_,y,0]),A([M[C],f+o,x[z]-y*o],[M[C],m-o,x[z]-y*o],[M[C]-_*o,m-o,x[z]],[M[C]-_*o,f+o,x[z]],[_,0,y])}return this}grid(n,t,e,i,{flip:s=!1,closeU:r=!1,gloss:a}={}){let l=[];for(let h=0;h<=t;h++)for(let u=0;u<=n;u++)l.push(e(u/n,h/t));let o=(h,u)=>l[u*(n+1)+h],c=this.count;for(let h=0;h<=t;h++)for(let u=0;u<=n;u++){let d=o(r?(u-1+n)%n:Math.max(0,u-1),h),f=o(r?(u+1)%n:Math.min(n,u+1),h),m=o(u,Math.max(0,h-1)),v=o(u,Math.min(t,h+1)),g=f[0]-d[0],p=f[1]-d[1],M=f[2]-d[2],w=v[0]-m[0],x=v[1]-m[1],P=v[2]-m[2],A=p*P-M*x,C=M*w-g*P,z=g*x-p*w,_=Math.hypot(A,C,z);if(_<1e-9){let q=h===0?1:t-1,R=o(r?(u-1+n)%n:Math.max(0,u-1),q),k=o(r?(u+1)%n:Math.min(n,u+1),q),Y=k[0]-R[0],U=k[1]-R[1],V=k[2]-R[2];A=U*P-V*x,C=V*w-Y*P,z=Y*x-U*w,_=Math.hypot(A,C,z)||1}let y=(s?-1:1)/_,N=o(u,h);this.v(N[0],N[1],N[2],A*y,C*y,z*y,typeof i=="function"?i(u/n,h/t,N):i,a)}for(let h=0;h<t;h++)for(let u=0;u<n;u++){let d=c+h*(n+1)+u;s?(this.tri(d,d+n+2,d+1),this.tri(d,d+n+1,d+n+2)):(this.tri(d,d+1,d+n+2),this.tri(d,d+n+2,d+n+1))}return this}lathe({x:n=0,y:t=0,z:e=0,prof:i,n:s=16,col:r,gloss:a,hard:l=!1,phase:o=0}){let c=(u,d)=>this.grid(s,1,(f,m)=>{let v=-f*Math.PI*2+o,g=xt(u[0],d[0],m);return[n+Math.cos(v)*g,t+xt(u[1],d[1],m),e+Math.sin(v)*g]},r,{closeU:!0,gloss:a});if(l){for(let u=0;u<i.length-1;u++)c(i[u],i[u+1]);return this}let h=i.length-1;return this.grid(s,h,(u,d)=>{let f=Math.min(h,Math.round(d*h)),m=-u*Math.PI*2+o;return[n+Math.cos(m)*i[f][0],t+i[f][1],e+Math.sin(m)*i[f][0]]},r,{closeU:!0,gloss:a})}prism({x:n=0,y:t=0,z:e=0,r0:i,r1:s=i,h:r,n:a=8,col:l,seg:o=1e9,gloss:c,cap:h=!0,phase:u=Math.PI/8}){for(let d=0;d<a;d++){let f=-(d/a)*Math.PI*2+u,m=-((d+1)/a)*Math.PI*2+u;this.quad([n+Math.cos(f)*i,t,e+Math.sin(f)*i],[n+Math.cos(m)*i,t,e+Math.sin(m)*i],[n+Math.cos(m)*s,t+r,e+Math.sin(m)*s],[n+Math.cos(f)*s,t+r,e+Math.sin(f)*s],l,o,c),h&&this.quad([n,t+r,e],[n+Math.cos(f)*s,t+r,e+Math.sin(f)*s],[n+Math.cos((f+m)/2)*s*Math.cos(Math.PI/a),t+r,e+Math.sin((f+m)/2)*s*Math.cos(Math.PI/a)],[n+Math.cos(m)*s,t+r,e+Math.sin(m)*s],l,1e9,c)}return this}ball({x:n=0,y:t=0,z:e=0,r:i=1,sx:s=1,sy:r=1,sz:a=1,nu:l=12,nv:o=8,col:c,gloss:h,bump:u}){return this.grid(l,o,(d,f)=>{let m=-d*Math.PI*2,v=(f-.5)*Math.PI,g=u?1+u(d,f):1;return[n+Math.cos(m)*Math.cos(v)*i*s*g,t+Math.sin(v)*i*r*g,e+Math.sin(m)*Math.cos(v)*i*a*g]},c,{closeU:!0,gloss:h})}sweep(n,t,e,{side:i=[0,0,1],cap:s=!0,gloss:r}={}){let a=[];for(let c=0;c<=n;c++)a.push(t(c/n));let l=(c,h,u)=>[c.p[0]+i[0]*c.w*h,c.p[1]+i[1]*c.w*h+(c.up?c.up[1]:1)*c.h*u,c.p[2]+i[2]*c.w*h+(c.up?c.up[2]:0)*c.h*u].map((d,f)=>d+(c.up&&f===0?c.up[0]*c.h*u:0)),o=(c,h,u,d)=>this.grid(n,1,(f,m)=>{let v=a[Math.round(f*n)];return l(v,m?u:c,m?d:h)},e,{gloss:r});if(o(.5,0,.5,1),o(.5,1,-.5,1),o(-.5,1,-.5,0),o(-.5,0,.5,0),s){let c=(h,u)=>{let d=[l(h,.5,0),l(h,-.5,0),l(h,-.5,1),l(h,.5,1)];u&&d.reverse(),this.quad(...d,e,1e9,r)};c(a[0],!0),c(a[n],!1)}return this}tube(n,t,e,i,s,r){let a=[];for(let d=0;d<=n;d++)a.push(e(d/n));let l=a.map((d,f)=>{let m=a[Math.max(0,f-1)],v=a[Math.min(n,f+1)],g=[v[0]-m[0],v[1]-m[1],v[2]-m[2]],p=Math.hypot(...g)||1;return g.map(M=>M/p)}),o=(d,f)=>[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],c=d=>{let f=Math.hypot(...d)||1;return d.map(m=>m/f)},h=c(o(l[0],Math.abs(l[0][1])>.9?[1,0,0]:[0,1,0])),u=l.map(d=>{let f=h[0]*d[0]+h[1]*d[1]+h[2]*d[2];return h=c(h.map((m,v)=>m-f*d[v])),[h,o(d,h)]});return this.grid(t,n,(d,f)=>{let m=Math.round(f*n),v=d*Math.PI*2,g=i(f,d),[p,M]=u[m];return[0,1,2].map(w=>a[m][w]+(p[w]*Math.cos(v)+M[w]*Math.sin(v))*g)},s,{closeU:!0,gloss:r})}slab({pts:n,z0:t,z1:e,col:i,seg:s=1e9,center:r,gloss:a}){let l=n.length,o=r||[n.reduce((c,h)=>c+h[0],0)/l,n.reduce((c,h)=>c+h[1],0)/l];for(let c=0;c<l;c++){let h=n[c],u=n[(c+1)%l],d=[(h[0]+u[0])/2,(h[1]+u[1])/2];this.quad([o[0],o[1],e],[h[0],h[1],e],[d[0],d[1],e],[u[0],u[1],e],i,1e9,a),this.quad([o[0],o[1],t],[u[0],u[1],t],[d[0],d[1],t],[h[0],h[1],t],i,1e9,a),this.quad([h[0],h[1],e],[h[0],h[1],t],[u[0],u[1],t],[u[0],u[1],e],i,s,a)}return this}}});function qc(n,t,e=0){let i=(t-n.cx)/n.w,s=Math.pow(Math.min(1.2,Math.abs(i)),2.5);return n.only&&Math.sign(i)!==n.only&&(s*=.35),n.lift*s*xt(1,.38,e)}function Pe(n,t,e){let i=1.38*e-.38*e*e;return n.ridgeY+(n.eaveY-n.ridgeY)*i+qc(n,t,e)}function Dc(n,t,e){let i=n.cx+t*(n.w+n.tail*e),s=n.ridgeY+n.lift,r=2.5*n.lift/n.w;return{x:i,y:s+r*n.tail*e+.62*n.tail*e*e,h:xt(.5,.035,Math.pow(e,.8)),split:.17*Math.pow(e,1.6)}}var Bt,jt,Rr,ke,bn,Sn,$e,as=Ve(()=>{An(),Bt={granite:Ce(12169380),graniteDark:Ce(9800832),wall:Ce(11314071),pave:Ce(9406332),paveDark:Ce(8222059),tile:Ce(7300444),tileWarm:Ce(8218198),tileUnder:Ce(4932669),ridge:Ce(11576984),ridgeTrim:Ce(9273717),wood:Ce(7034182),woodDark:Ce(4404524),red:Ce(7615274),redDark:Ce(5514527),gold:Ce(12031578),plaque:Ce(3024417),bronze:Ce(8220510),ash:Ce(12104102),paper:Ce(13220256),brick:Ce(9730410)},jt={base:.9,baseFront:4.4,baseBack:-4.2,baseHalf:9.4,steps:6,tread:.36,stepHalf:3,colZ:3.2,colC:2.35,colS:[5.7,8.5],colH:4.35,colHs:3.6,doorHalf:1.35,doorH:3.35,wallZ:0},Rr={gate:[{id:"c",cx:0,w:3.45,ridgeY:8.35,eaveY:6,zr:-.2,ze:5,zb:-5.4,lift:.95,tail:1.35},{id:"l",cx:-6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:-1},{id:"r",cx:6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:1}],hallLow:[{id:"hl",cx:0,w:10.2,ridgeY:9.4,eaveY:6.3,zr:-34.5,ze:-26.4,zb:-44,lift:.9,tail:0,noRidge:!0}],hall:[{id:"h",cx:0,w:7.6,ridgeY:12.6,eaveY:9.6,zr:-34.5,ze:-28.6,zb:-41,lift:1.35,tail:1.7}]},ke=(n,t,e=!1)=>xt(n.zr,e?n.zb:n.ze,t),bn={x:0,y:.35,z:-13.5},Sn={y:.35,x:9.6},$e={base:1.35,front:-25.6,colZ:-27.6,half:10.4}});function tx(n,t,{pitch:e=.27,tiles:i=15,r:s=.088,rows:r=!0,back:a=!0,rafters:l=!0,seed:o=7}={}){let c=qn(o),h=t.cx-t.w,u=t.cx+t.w,d=u-h,f=Math.max(8,Math.round(d/.55));n.grid(f,9,(v,g)=>{let p=xt(h,u,v),M=1-g;return[p,Pe(t,p,M),ke(t,M)]},Bt.tileUnder,{flip:!0}),n.grid(f,9,(v,g)=>{let p=xt(h,u,v),M=g;return[p,Pe(t,p,M)-.16,ke(t,M)]},Bt.wood,{flip:!0}),a&&(n.grid(f,6,(v,g)=>{let p=xt(h,u,v),M=g;return[p,Pe(t,p,M),ke(t,M,!0)]},Bt.tile,{flip:!0}),n.grid(f,6,(v,g)=>{let p=xt(h,u,v),M=1-g;return[p,Pe(t,p,M)-.16,ke(t,M,!0)]},Bt.wood,{flip:!0}));let m=(v,g)=>n.grid(f,1,(p,M)=>{let w=xt(h,u,p);return[w,Pe(t,w,1)-.27+M*.27,v]},Bt.redDark,{flip:g<0});if(m(t.ze+.005,1),a&&m(t.zb-.005,-1),r){let v=Math.round(d/e),g=5;for(let p=0;p<=v;p++){let M=Ie(h+p/v*d,h+.05,u-.05),w=Uc(Bt.tile,Bt.tileWarm,c()*.7),x=n.count,P=i;for(let y=0;y<P;y++){let N=pn(w,.9+c()*.2);for(let q=0;q<2;q++){let R=xt(y/P,(y+1)/P,q),k=s*(q?1.06:.9),Y=Pe(t,M,R),U=ke(t,R),V=Pe(t,M,Math.min(1,R+.01)),B=Pe(t,M,Math.max(0,R-.01)),X=ke(t,Math.min(1,R+.01))-ke(t,Math.max(0,R-.01)),at=V-B,ct=Math.hypot(at,X)||1,St=Math.abs(X)/ct,Ct=-at/ct*Math.sign(X||1);for(let J=0;J<g;J++){let ht=Math.PI*(1-J/(g-1)),mt=Math.cos(ht),dt=Math.sin(ht);n.v(M+mt*k,Y+dt*k*St+.005,U+dt*k*Ct,mt,dt*St,dt*Ct,N)}}}for(let y=0;y<P*2-1;y++)for(let N=0;N<g-1;N++){let q=x+y*g+N;n.tri(q,q+g,q+g+1),n.tri(q,q+g+1,q+1)}let A=Pe(t,M,1)+.012,C=t.ze+.03,z=pn(Uc(Bt.tileWarm,Bt.ridge,.25),.95+c()*.1),_=n.v(M,A,C,0,0,1,z);for(let y=0;y<=8;y++){let N=y/8*Math.PI*2;n.v(M+Math.cos(N)*s*1.02,A+Math.sin(N)*s*1.02,C,0,0,1,pn(z,.8))}for(let y=0;y<8;y++)n.tri(_,_+1+y,_+2+y);if(p<v){let y=M+d/v/2,N=d/v/2-.05,q=Pe(t,y,1)+.02,R=n.v(y-N,q,C-.01,0,0,1,Bt.tileWarm),k=n.v(y,q-.15,C-.01,0,0,1,Bt.tileWarm),Y=n.v(y+N,q,C-.01,0,0,1,Bt.tileWarm);n.tri(R,k,Y)}}}if(l){let v=Math.round(d/.42);for(let g=0;g<=v;g++){let p=Ie(h+g/v*d,h+.06,u-.06);n.sweep(5,M=>{let w=xt(.42,.985,M);return{p:[p,Pe(t,p,w)-.27,ke(t,w)],w:.09,h:.12}},Bt.wood,{side:[-1,0,0]})}}}function ex(n,t,{body:e=.52,w:i=.3}={}){let s=t.cx-t.w,r=t.cx+t.w,a=h=>t.ridgeY+qc(t,h,0)-.05,l=t.only?[t.only]:[-1,1],o=26;n.sweep(o,h=>{let u=xt(s,r,h);return{p:[u,a(u),t.zr],w:i+.12,h:.12}},Bt.ridgeTrim),n.sweep(o,h=>{let u=xt(s,r,h);return{p:[u,a(u)+.12,t.zr],w:i,h:e-.2}},Bt.ridge),n.sweep(o,h=>{let u=xt(s,r,h);return{p:[u,a(u)+e-.09,t.zr],w:i+.14,h:.1}},Bt.ridgeTrim);let c=Math.max(5,Math.round(t.w*1.6));for(let h=0;h<c;h++){let u=xt(s+.25,r-.25,(h+.12)/c),d=xt(s+.25,r-.25,(h+.88)/c);n.sweep(3,f=>{let m=xt(u,d,f);return{p:[m,a(m)+.19,t.zr+i/2],w:.05,h:e-.36}},pn(Bt.graniteDark,.86))}for(let h of l)for(let u of[-1,1]){let d=m=>{let v=h>0?m:1-m,g=Dc(t,h,v);return{p:[g.x,g.y-.05+(e-g.h)*(1-v)*0,t.zr+u*(.07+g.split)],w:xt(i*.5,.035,v),h:xt(e,.05,Math.pow(v,.75))}};n.sweep(14,d,Bt.ridge);let f=m=>{let v=h>0?m:1-m,g=Dc(t,h,v),p=xt(e,.05,Math.pow(v,.75));return{p:[g.x,g.y-.05+p,t.zr+u*(.07+g.split)],w:xt(i*.6,.05,v),h:xt(.08,.03,v)}};n.sweep(14,f,Bt.ridgeTrim)}for(let h of t.only?[t.only]:[-1,1]){let u=t.cx+h*(t.w-.12);n.sweep(14,v=>{let g=xt(0,.72,v);return{p:[u,Pe(t,u,g)+.02,ke(t,g)],w:.26,h:.3}},Bt.ridge,{side:[-1,0,0]}),n.sweep(14,v=>{let g=xt(0,.74,v);return{p:[u,Pe(t,u,g)+.32,ke(t,g)],w:.34,h:.07}},Bt.ridgeTrim,{side:[-1,0,0]});let d=.74,f=Pe(t,u,d),m=ke(t,d);n.box({x:u,y:f+.02,z:m+.16,w:.5,h:.42,d:.34,c:.04,col:Bt.ridge}),n.box({x:u,y:f+.44,z:m+.16,w:.6,h:.07,d:.44,col:Bt.ridgeTrim}),n.sweep(8,v=>{let g=xt(.9,0,v);return{p:[u,Pe(t,u,g)+.02,ke(t,g,!0)],w:.26,h:.32}},Bt.ridge,{side:[-1,0,0]})}}function nx(n,t,e,i,s,r,a=Bt.granite){n.box({x:t,y:i,z:e,w:r*2+.28,h:.12,d:r*2+.28,c:.03,col:Bt.graniteDark}),n.lathe({x:t,y:i+.12,z:e,n:14,col:Bt.granite,prof:[[r*1.2,0],[r*1.5,.1],[r*1.5,.19],[r*1.15,.28]]}),n.grid(14,8,(l,o)=>{let c=-l*Math.PI*2;return[t+Math.cos(c)*r,i+.4+o*(s-.4),e+Math.sin(c)*r]},a,{closeU:!0})}function ix(n,{x:t=0,y:e=0,z:i=0,s=1,seed:r=3,col:a=Bt.wood,spread:l=1}={}){let o=qn(r),c=[],h=(u,d,f,m,v)=>{let g=[(o()-.5)*.9,.25+o()*.3,(o()-.5)*.9],p=P=>[u[0]+(d[0]*P+g[0]*P*P*.5)*f,u[1]+(d[1]*P+g[1]*P*P*.35)*f,u[2]+(d[2]*P+g[2]*P*P*.5)*f];n.tube(v>1?7:4,v>1?9:5,p,P=>m*(P>.99?.05:xt(1,v?.5:.22,P))*(1+.08*Math.sin(P*9+m*40)),a);let M=p(1);if(v===0){c.push(M);return}v===1&&c.push(p(.55));let w=v>2?4:3,x=o()*6.28;for(let P=0;P<w;P++){let A=x+P/w*6.28+o()*.7,C=.25+o()*.55;h(p(.72+.28*(P/w)),[Math.cos(A)*.95*l,C,Math.sin(A)*.95*l],f*(.62+o()*.16),m*.56,v-1)}};return n.at({x:t,y:e,z:i,s},()=>{for(let u=0;u<7;u++){let d=u/7*6.28+o();n.tube(5,7,f=>[Math.cos(d)*(.22+.85*f*f),.7*(1-f)*(1-f)+.02,Math.sin(d)*(.22+.85*f*f)],f=>xt(.2,.05,f),a)}n.tube(8,14,u=>[.16*Math.sin(u*2.4),u*1.9,.1*Math.sin(u*3)],(u,d)=>xt(.46,.33,u)*(1+.14*Math.sin(d*6.283*5+u*2)),a);for(let u=0;u<4;u++){let d=u*1.571+.5+o()*.5;h([.12,1.7,0],[Math.cos(d)*.8*l,.62+o()*.25,Math.sin(d)*.8*l],1.75,.2,2)}for(let u=0;u<9;u++){let d=c[Math.floor(o()*c.length)],f=.55+o()*.3,m=.5+o()*1.1;n.tube(3,4,v=>[d[0]*f+.05*Math.sin(v*5+u),d[1]*f+.55-v*m,d[2]*f],v=>.018*(1-.6*v),a)}}),c.map(([u,d,f])=>[t+u*s,e+d*s,i+f*s])}var pn,Uc,Nc,ja=Ve(()=>{An(),Qa(),as(),pn=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Uc=(n,t,e)=>[xt(n[0],t[0],e),xt(n[1],t[1],e),xt(n[2],t[2],e)],Nc=[[-4.02,3.5,2.75],[4.02,3.5,2.75]]});function sx(n){let t=Math.hypot(...n);return n.map(e=>e/t)}var rx,en,bc,xd,br,Gd,Qa=Ve(()=>{An(),as(),ja(),rx={...Bt,wood:Bt.wood.map(n=>n*1.45),woodDark:Bt.woodDark.map(n=>n*1.7)},en={F:1.35,front:-29,sill:-30.4,back:-42.6,half:9.9,seat:[0,2.63,-40.35],beam:sx([.6,1,.3]),hole:{y:9.35},lamps:[[-1.72,2.72,-38.5],[1.72,2.72,-38.5]]},bc={z:-36,y:11.2},xd={y:7.3},br=n=>{let t=Ie(Math.abs(n-bc.z)/7.2,0,1);return xt(bc.y,xd.y,1.2*t-.2*t*t)},Gd=n=>{let t=Math.abs(n);return .24+.075*Math.abs(Math.cos(t*4.03))+1.25*Math.pow(Math.max(0,t-1.2)/.79,1.5)}});function zc(n,t,{ridge:e=!0,body:i=.5}={}){let s=[],r=n.cx-n.w,a=n.cx+n.w,l=n.only?[n.only]:[-1,1];s.push(Qt(40,o=>{let c=xt(r,a,o);return[c,Pe(n,c,1),n.ze]})),s.push(Qt(40,o=>{let c=xt(r,a,o);return[c,Pe(n,c,1)-.27,n.ze]}));for(let o=0;o<=t;o++){let c=xt(r,a,o/t);s.push(Qt(10,h=>[c,Pe(n,c,h)+.08,ke(n,h)]))}if(e){for(let o of[0,i])s.push(Qt(44,c=>{let h=xt(r,a,c);return[h,n.ridgeY+qc(n,h,0)+o,n.zr]}));for(let o of l)for(let c of[-1,1])for(let h of[0,1])s.push(Qt(16,u=>{let d=Dc(n,o,u);return[d.x,d.y+h*d.h*(i/.5),n.zr+c*(.07+d.split)]}))}for(let o of l){let c=n.cx+o*(n.w-.1);s.push(Qt(12,h=>[c,Pe(n,c,h*.76)+.36,ke(n,h*.76)]))}return s}function Wd(){let n=[];n.push(...zc(Rr.hall[0],26,{body:.75}),...zc(Rr.hallLow[0],34,{ridge:!1}));for(let e of[2.7,6,9.2])for(let i of[-1,1]){for(let s of[-1,1])n.push(Qt(10,r=>[i*e+s*.27,xt($e.base+.35,$e.base+4.2,r),$e.colZ]));n.push(Xn(i*e,$e.base+.3,$e.colZ,.42,14),Xn(i*e,$e.base+.05,$e.colZ,.46,14))}for(let e of[3.85,4.25,4.6,4.9])n.push(Qt(24,i=>[xt(-9.5,9.5,i),$e.base+e,$e.colZ]));for(let e=0;e<=8;e++){let i=xt(-6.6,6.6,e/8);n.push(Qt(5,s=>[i,xt(8,9.7,s),-29.9]))}for(let e of[8.5,9.4])n.push(Qt(20,i=>[xt(-6.7,6.7,i),e,-29.9]));n.push(...gi(0,0,$e.front-5.5,$e.half*2,$e.base,11));for(let e=0;e<6;e++){let i=$e.base-e*($e.base-Sn.y)/6,s=$e.front+.34*e;n.push(Qt(8,r=>[xt(-3.4,3.4,r),i,s]))}for(let e=0;e<3;e++){let i=4.3-e*.52,s=4.35-e*.3,r=-41-e*.42,a=en.F+.76;n.push(Qt(12,l=>[-i/2,a+s*l,r]),Qt(12,l=>[xt(-i/2,i/2,l),a+s,r]),Qt(12,l=>[i/2,a+s*l,r]))}{let e=en.F+.76+4.29,i=-40.98;n.push(Qt(48,s=>{let r=xt(-1.99,1.99,s);return[r,e-Gd(r),i]}),...gi(0,e+.35,i+.06,4.6,.13,.34));for(let s of[-1.2,-.42,.42,1.2]){let r=Math.abs(s)>1?.62:.42;n.push([[s,e,i+.08],[s,e-r,i+.08]],Qt(12,a=>[s+Math.sin(a*6.2832)*.07,e-r-.1-Math.cos(a*6.2832)*.1,i+.08]))}}n.push(...ox());let t=bn.y+.65;for(let[e,i]of[[1.08,.715],[.98,.6],[.7,.7],[.45,.6],[.3,.3]])n.push(Xn(bn.x,t+e,bn.z,i));for(let e of[-1,1])n.push(Qt(14,i=>{let s=xt(-.25,Math.PI+.25,i);return[e*(.64+.17*Math.sin(s)),t+1+.4*Math.sin(s),bn.z+Math.cos(s)*.17]}));for(let e=0;e<3;e++){let i=Math.PI/2+e*2.0944;n.push(Qt(6,s=>[Math.cos(i)*xt(.5,.64,s),t+xt(.5,0,s),bn.z+Math.sin(i)*xt(.5,.64,s)]))}for(let[e,i]of[[0,1.5],[.3,1.2],[.6,1.2]])n.push(Xn(bn.x,bn.y+e,bn.z,i,8));return n.forEach(e=>{e.w=e.w||.9}),n}function ax(){let n=[],{F:t,sill:e,back:i,half:s}=en,r=(c,...h)=>{for(let u of h)u.w=c,n.push(u)};for(let c of[-1,1])for(let[h,u,d]of[[3.55,.33,[-33.6,-37.5]],[7.1,.27,[-33.6,-37.5,-41.6]]])for(let f of d){let m=br(f)-t-.7;for(let v of[-1,1])r(1,Qt(12,g=>[c*h+v*u,t+.45+g*(m-.45),f]));r(.8,Xn(c*h,t+.02,f,u*1.7,8),Xn(c*h,t+.3,f,u*1.5,18),Xn(c*h,t+m,f,u,18))}for(let c of[-33.6,-37.5]){let h=t+5;for(let u of[.18,-.18]){for(let d of[0,.48])r(1,Qt(18,f=>{let m=f*2-1;return[m*3.4,h+d+.1*(1-m*m),c+u]}));for(let d of[0,.36])r(.9,Qt(12,f=>{let m=f*2-1;return[m*2.3,h+1.34+d+.06*(1-m*m),c+u*.85]}))}for(let[u,d,f]of[[-1.75,.86,1.05],[1.75,.86,1.05],[0,2.06,.9],[-5.3,.46,.8],[5.3,.46,.8]])for(let m of[1,.5])r(m*.8,Qt(20,v=>[u+Math.cos(v*6.2832)*.36*f*m,h+d+.05+Math.sin(v*6.2832)*.32*f,c]));r(.8,...gi(0,h+2.5,c,1.9,.26,.24));for(let u of[-1,1])r(.8,...gi(u*5.3,h-.2,c,3,.4,.3))}for(let c of[-1,1])for(let h of[0,.4])r(.8,Qt(14,u=>[c*3.55,t+4.55+h,xt(e,i,u)]),Qt(14,u=>[c*7.1,t+4.5+h*.85,xt(e,i,u)]));for(let c=0;c<=12;c++){let h=xt(-s,s,c/12);r(.5,Qt(18,u=>{let d=xt(e,i,u);return[h,br(d)-.12,d]}))}for(let c of[-32,-34,-36,-38,-40])r(c===-36?1:.6,Qt(20,h=>[xt(-s,s,h),br(c)-.42,c]));for(let c of[-1,1]){for(let h of[e,i])r(.9,Qt(10,u=>[c*s,xt(t,br(h),u),h]));r(.9,Qt(12,h=>[c*s,t,xt(e,i,h)]),Qt(10,h=>[c*3.88,xt(t,t+4.2,h),e]),Qt(10,h=>[c*4.12,xt(t,t+4.2,h),e]))}r(.9,Qt(20,c=>[xt(-s,s,c),t,i]));for(let c of[4.2,4.45])r(.9,Qt(14,h=>[xt(-4.12,4.12,h),t+c,e]));r(.9,...gi(0,t,e,7.8,.24,.18)),r(1.25,Qt(72,c=>[Math.cos(c*6.2832)*1.045,t+.76+2.45+Math.sin(c*6.2832)*1.045,i+.21])),r(.9,[[-1.35,t+5.35,-40.33],[1.35,t+5.35,-40.33],[1.35,t+6.26,-40.18],[-1.35,t+6.26,-40.18],[-1.35,t+5.35,-40.33]]),r(.8,...gi(0,t,-41,6.4,.4,2.9),...gi(0,t+.4,-41.05,4.9,.36,2.55));let a=-38.5,l=t+1.04,o=c=>.2*Math.pow(Math.max(0,Math.abs(c)-.82)/.18,1.7);for(let c of[.31,-.31])for(let h of[0,-.085])r(1,Qt(28,u=>{let d=u*2-1;return[d*2.45,l+h+o(d),a+c]}));r(.8,Qt(8,c=>[xt(-2,2,c),l-.29,a+.27]));for(let c of[-1,1])for(let h of[.28,-.28])for(let u of[-.06,.06])r(.8,[[c*1.9+u,t,a+h],[c*1.9+u,l-.1,a+h]]);for(let[c,h,u]of en.lamps)r(.8,Xn(c,h-.14,u,.1,14),[[c,l,u],[c,h-.16,u]]);r(.9,Xn(0,t+.12,-35.3,.47,36));for(let c=-4;c<=4;c++)r(.3,Qt(10,h=>[c*2.2,t+.01,xt(-26,i,h)]));for(let c=0;c<=8;c++)r(.3,Qt(16,h=>[xt(-s,s,h),t+.01,-27-c*1.86]));return n}function ox(){let[n,t,e]=en.seat,i=[];i.push(...gi(n,t-.07,e,1.1,.07,.84));for(let s of[-1,1]){for(let r of[-1,1])i.push([[n+s*.46,t-.52,e+r*.32],[n+s*.46,t-.07,e+r*.32]]);i.push([[n+s*.5,t,e-.34],[n+s*.5,t+.95,e-.34]],Qt(8,r=>[n+s*.5,t+.33,e+xt(.42,-.34,r)]),[[n+s*.5,t,e+.3],[n+s*.5,t+.33,e+.3]],[[n+s*.18,t,e-.35],[n+s*.18,t+.92,e-.35]])}for(let s of[0,.1])i.push(Qt(16,r=>{let a=r*2-1;return[n+a*.68,t+.9+s+.12*Math.pow(Math.abs(a),2.4),e-.35]}));return i}function Xd(){let n=[];for(let i of Rr.gate)n.push(...zc(i,i.id==="c"?22:20));let t=jt.base,e=(i,s,r,a)=>[[i-r/2,s],[i+r/2,s],[i+r/2,s+a],[i-r/2,s+a],[i-r/2,s]];n.push(e(0,0,jt.baseHalf*2,jt.base),e(0,t,jt.doorHalf*2,jt.doorH),e(0,t,jt.doorHalf*2+.6,jt.doorH+.3),[[0,t],[0,t+jt.doorH]],e(0,t+jt.colH-.5,2.9,1.04));for(let i of[-1,1]){for(let[s,r,a]of[[jt.colC,.5,jt.colH],[jt.colS[0],.46,jt.colHs],[jt.colS[1],.42,jt.colHs]])n.push(e(i*s,t,r,a));n.push(e(i*4.05,t,1.54,2.6),e(i*7.1,t+1.5,1.35,1.3));for(let s=1;s<5;s++){let r=i*7.1+xt(-.67,.67,s/5);n.push([[r,t+1.5],[r,t+2.8]])}n.push([[i*9.2,t],[i*9.2,t+4.3]])}for(let i=1;i<6;i++)n.push([[-3,i*.15],[3,i*.15]]);return n}var Qt,gi,Xn,to=Ve(()=>{An(),as(),Qa(),Qt=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n)),gi=(n,t,e,i,s,r)=>{let a=n-i/2,l=n+i/2,o=e-r/2,c=e+r/2;return[[[a,t,c],[l,t,c],[l,t+s,c],[a,t+s,c],[a,t,c]],[[a,t+s,c],[a,t+s,o],[l,t+s,o],[l,t+s,c]]]},Xn=(n,t,e,i,s=40)=>Qt(s,r=>[n+Math.cos(r*6.2832)*i,t,e+Math.sin(r*6.2832)*i])});function Yc(n){let t=(n%12+12)%12,e=i=>i*i*(3-2*i);return t<4?{k:e(t/4),phase:"in",t}:t<6?{k:1,phase:"hold",t:t-4}:{k:1-e((t-6)/6),phase:"out",t:t-6}}var os=Ve(()=>{Jv()}),Oa,qa,lx=Ve(()=>{Oa=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},qa={dawn:{zen:[.215,.262,.325],hor:[.52,.505,.485],sunCol:[1.34,.98,.66],sunDir:Oa([.34,.17,-1])},morning:{zen:[.235,.385,.6],hor:[.76,.745,.72],sunCol:[2.35,1.66,1.02],sunDir:Oa([.34,.24,-1])},night:{zen:[.003,.0045,.014],hor:[.0085,.012,.033],sunCol:[.02,.03,.07],sunDir:Oa([-.5,.35,-1])}}});function cx(){if(wn)return wn;let n=128,t=new Uint8Array(n*n*4),e=hx(42),i=[4,8,16].map(r=>({n:r,a:Array.from({length:r*r},()=>e()),b:Array.from({length:r*r},()=>e())})),s=(r,a,l,o)=>{let c=l/n*a,h=o/n*a,u=Math.floor(c),d=Math.floor(h),f=c-u,m=h-d,v=f*f*(3-2*f),g=m*m*(3-2*m),p=(M,w)=>r[w%a*a+M%a];return(p(u,d)*(1-v)+p(u+1,d)*v)*(1-g)+(p(u,d+1)*(1-v)+p(u+1,d+1)*v)*g};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let l=0,o=0,c=.55;for(let d of i)l+=c*s(d.a,d.n,a,r),o+=c*s(d.b,d.n,a,r),c*=.55;let h=(r*n+a)*4,u=.55+.3025+.166;t[h]=255*l/u,t[h+1]=255*o/u,t[h+2]=128,t[h+3]=255}return wn=new hr(t,n,n),wn.wrapS=wn.wrapT=or,wn.magFilter=xn,wn.minFilter=kn,wn.generateMipmaps=!0,wn.needsUpdate=!0,wn.userData={shared:!0},wn}function hx(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Zc(n){let t=qa[n];return{uTime:{value:0},uNoise:{value:cx()},uZen:{value:Sr(t.zen)},uHor:{value:Sr(t.hor)},uSunCol:{value:Sr(t.sunCol)},uSunDir:{value:Sr(t.sunDir).normalize()},uFogD:{value:.03},uFogH:{value:.22},uFogY:{value:0},uFogC:{value:.006},uFogK:{value:1},uL0:{value:new Z(1,1,1)},uL1:{value:new Z(0,0,0)},uLMax:{value:new ee(1,1)},uReflK:{value:1},uMist:{value:Array.from({length:4},()=>new ue(0,0,1,0))},uLamps:{value:Array.from({length:8},()=>new ue(0,0,0,0))},uCourt:{value:new ee(999,999)},uNight:{value:0},uCut:{value:0}}}function qd(n,t,e,i){let s=qa[t],r=qa[e],a=(l,o)=>o.value.set(...s[l].map((c,h)=>c+(r[l][h]-c)*i));a("zen",n.uZen),a("hor",n.uHor),a("sunCol",n.uSunCol),a("sunDir",n.uSunDir),n.uSunDir.value.normalize()}function Hs(n,{defines:t={},uniforms:e={},side:i=In}={}){let s=new je({vertexShader:Zd,fragmentShader:$d,uniforms:{...n,...e},defines:t,side:i});return s.dithering=!0,s}function $c(n,{hills:t=!0,stars:e=!1}={}){let i=new je({side:Be,depthWrite:!1,uniforms:{...n,uHillK:{value:t?1:0}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec3 vD; uniform float uHillK;
#ifdef WORLD
uniform float uNight;
#endif
${Ya}
float ridge(float a, float s, float o){ return texture2D(uNoise, vec2(a * s + o, o)).r * 0.62 + texture2D(uNoise, vec2(a * s * 3.0 + o, o * 1.7 + 0.31)).g * 0.27 + texture2D(uNoise, vec2(a * s * 9.0, o + 0.63)).r * 0.11; }
void main(){
  vec3 d = normalize(vD);
  vec3 c = skyBase(d);
  float az = atan(d.x, -d.z);
  // 薄雲：橫向拉長
  #ifdef WORLD
  const float KA = 0.3183099, KB = 0.9549297; // 轉一圈剛好接回來，往南看才沒有接縫
  #else
  const float KA = 0.32, KB = 0.9;
  #endif
  float cl = texture2D(uNoise, vec2(az * KA + uTime * 0.0006, d.y * 1.9)).r * 0.6 + texture2D(uNoise, vec2(az * KB - uTime * 0.0004, d.y * 5.2 + 0.4)).g * 0.4;
  float band = smoothstep(0.03, 0.2, d.y) * smoothstep(0.75, 0.25, d.y);
  c = mix(c, c * 1.13 + uSunCol * 0.05, smoothstep(0.46, 0.74, cl) * band * 0.75);
  if (uHillK > 0.0) {
    vec3 hz = fogTint(d);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      #ifdef WORLD
      float RS = 0.1591549 * (fi + 1.0);
      #else
      float RS = 0.21 + fi * 0.13;
      #endif
      float h = mix(0.125, 0.045, fi / 2.0) * (0.35 + 1.15 * ridge(az, RS, 0.17 + fi * 0.29));
      float k = smoothstep(h + 0.0022, h - 0.0022, d.y);
      vec3 hc = mix(hz, uZen * 0.62, mix(0.20, 0.40, fi / 2.0));
      hc = mix(hc, hz, smoothstep(h * 0.95, 0.0, d.y) * 0.8);
      c = mix(c, hc, k * uHillK);
    }
  }
  #ifdef WORLD
  if (uNight > 0.01) { vec2 g = vec2(az * 38.0 * max(0.25, length(d.xz)), d.y * 52.0), id = floor(g), f = fract(g) - 0.5; float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(h * 91.7); c += vec3(0.75, 0.82, 1.0) * uNight * step(0.86, h) * (0.25 + 0.75 * h2) * smoothstep(0.13, 0.0, length(f - 0.6 * (vec2(h2, fract(h * 37.3)) - 0.5))) * smoothstep(0.10, 0.34, d.y) * (0.8 + 0.2 * sin(uTime * (0.6 + h2) + h * 40.0)); }
  c = mix(c, fogTint(d), 1.0 - exp(-mistOd(cameraPosition, d, 150.0)));
  #endif
  gl_FragColor = vec4(c, 1.0);
  ${Ue}
}`});i.dithering=!0;let s=new Xt(new pr(100,32,24),i);return s.frustumCulled=!1,s.renderOrder=-10,s}function pi(n,t){if(n.baked)return Yd(n);let e=new Ee,i=n.count;e.setAttribute("position",new de(Float32Array.from(n.pos),3));let s=new Int8Array(i*4);for(let a=0;a<i;a++)for(let l=0;l<3;l++)s[a*4+l]=Math.round(n.nor[a*3+l]*127);e.setAttribute("normal",new de(s,4,!0));let r=new Uint8Array(i*4);for(let a=0;a<i*4;a++)r[a]=Math.round(Math.min(1,n.tint[a])*255);return e.setAttribute("aTint",new de(r,4,!0)),e.setAttribute("aLit",new de(t||new Uint8Array(i*4).fill(150),4,!0)),e.setIndex(new de(i>65535?Uint32Array.from(n.idx):Uint16Array.from(n.idx),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}function Yd(n){let t=new Ee;return t.setAttribute("position",new de(n.pos,3)),t.setAttribute("normal",new de(n.nor,4,!0)),t.setAttribute("aTint",new de(n.tint,4,!0)),t.setAttribute("aLit",new de(n.lit,4,!0)),t.setIndex(new de(n.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function Gs(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let i of e){for(let s of Object.values(i.uniforms||{}))s.value&&s.value.isTexture&&!(s.value.userData&&s.value.userData.shared)&&s.value.dispose();i.dispose()}t.isInstancedMesh&&t.dispose()})}var ux,Sr,wn,Ya,Ue,Zd,$d,Lr=Ve(()=>{os(),lx(),ux={},Sr=n=>new Z(...n),wn=null,Ya=`
uniform vec3 uZen, uHor, uSunCol, uSunDir;
uniform float uTime, uFogD, uFogH, uFogY, uFogC, uFogK;
uniform sampler2D uNoise;
#ifdef WORLD
uniform vec4 uMist[4];
float mistOd(vec3 ro, vec3 rd, float L){ float s = 0.0;
  for (int i = 0; i < 4; i++) { vec4 m = uMist[i]; if (m.w <= 0.0) break; vec2 d = m.xy - ro.xz; float t = clamp(dot(d, rd.xz) / max(dot(rd.xz, rd.xz), 1e-4), 0.0, L); vec3 p = ro + rd * t; vec2 e = p.xz - m.xy;
    s += m.w * exp(-dot(e, e) / (m.z * m.z) * 2.4) * exp(-max(p.y - 7.0, 0.0) * 0.11) * clamp((L - t) / m.z + 0.45, 0.0, 1.0); }
  return s; }
#endif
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
  #ifdef WORLD
  od += mistOd(cameraPosition, rd, L) * (0.8 + 0.4 * n);
  #endif
  return 1.0 - exp(-od);
}
vec3 airOf(vec3 col, vec3 wp){ return mix(col, fogTint(normalize(wp - cameraPosition)), fogOf(wp)); }
`,Ue=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <dithering_fragment>
`,Zd=`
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
}`,$d=`
precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec3 uL0, uL1; uniform float uReflK;
${Ya}
#ifdef WORLD
uniform vec4 uLamps[8]; uniform vec2 uCourt; uniform float uCut;
#endif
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
  #ifdef COURT
  if (vW.z > -4.6 && vW.y < 0.05 && vN.y > 0.5) { float cn = texture2D(uNoise, vW.xz * 0.11).r * 3.2 + texture2D(uNoise, vW.xz * 0.47).g * 1.3; if (abs(vW.x) > uCourt.x - cn || vW.z > uCourt.y - cn) discard; }
  #endif
  #ifdef FLORA
  if (length(vW - cameraPosition) < uCut) discard;
  #endif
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
  #ifdef GROUND
  { // 土和草：近看有細碎的顆粒，遠看有一塊一塊的深淺。幾層各轉一個角度，看不出重複
    vec2 q = vW.xz; mat2 r1 = mat2(0.80, 0.60, -0.60, 0.80), r2 = mat2(0.36, 0.93, -0.93, 0.36);
    float g1 = texture2D(uNoise, q * 0.031).g, g2 = texture2D(uNoise, r1 * q * 0.137 + 0.7).r, g3 = texture2D(uNoise, r2 * q * 0.53).g * 0.5 + texture2D(uNoise, r1 * q * 0.91 + 0.3).r * 0.5, g4 = texture2D(uNoise, r2 * q * 2.3).r * 0.5 + texture2D(uNoise, q * 3.1).g * 0.5;
    float cl = exp(-length(vW - cameraPosition) * 0.06), green = smoothstep(0.0, 0.03, alb.g - alb.r);
    alb *= (0.60 + 0.80 * g1) * (0.70 + 0.60 * g2) * (0.62 + 0.76 * g3) * mix(1.0, 0.45 + 1.1 * g4, 0.6 * cl); alb = mix(alb, alb * vec3(1.18, 1.07, 0.72), green * smoothstep(0.42, 0.66, g2 * 0.5 + g3 * 0.5) * 0.75);
    alb *= mix(1.0, 0.40 + 0.95 * texture2D(uNoise, r1 * q * 0.071).r, smoothstep(3.0, 10.0, vW.y));
  }
  #endif
  #ifdef BUILT
  { mat2 r1 = mat2(0.80, 0.60, -0.60, 0.80), r2 = mat2(0.36, 0.93, -0.93, 0.36); float b1 = texture2D(uNoise, r1 * uv * 0.47 + 0.2).r * 0.6 + texture2D(uNoise, r2 * uv * 1.13).g * 0.4, b2 = texture2D(uNoise, r2 * uv * 2.9).g * 0.5 + texture2D(uNoise, uv * 3.7).r * 0.5, drip = texture2D(uNoise, vec2(uv.x * 0.7, uv.y * 0.09)).g; alb *= (0.66 + 0.64 * b1) * (0.84 + 0.32 * b2) * mix(1.0, 0.80 + 0.36 * drip, step(w.y, 0.6)); }
  #endif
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
  #ifdef WORLD
  for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 v = l.xyz - vW; float d2 = dot(v, v); col += alb * vec3(1.0, 0.62, 0.34) * l.w * (0.3 + 0.7 * max(dot(N, v) / sqrt(d2 + 1e-4), 0.0)) / (1.0 + 0.9 * d2); }
  #endif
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
  ${Ue}
}`}),Kd,dx=Ve(()=>{Kd={意:"M427 699 263 687V846C263 931 290 950 408 950H531C726 950 777 930 777 875C777 851 767 836 730 823L727 719H717C694 772 678 805 665 820C657 830 650 833 634 834C618 835 582 835 547 835H432C399 835 396 831 396 819V724C416 721 425 713 427 699ZM759 685 751 691C795 740 832 816 836 885C954 977 1066 738 759 685ZM446 658 438 663C467 696 495 749 501 798C609 874 712 669 446 658ZM184 683H172C172 735 128 777 89 792C53 807 27 837 37 879C49 923 99 939 139 921C195 896 234 812 188 694H208C265 694 328 664 328 652V642H669V681H694C741 681 810 653 811 645V441C832 436 845 427 851 419L729 328H939C954 328 965 323 968 312C920 272 842 215 842 215L773 300H599C647 274 697 242 731 218C753 219 765 210 769 198L645 165H881C895 165 906 160 909 149C861 109 783 52 783 52L714 137H550C596 92 574 -9 381 21L375 27C406 51 440 94 454 137H104L112 165H590C584 206 575 259 565 300H397C462 275 477 166 279 165L272 170C292 197 313 243 314 285C323 292 333 297 342 300H41L49 328H716L659 390H335L188 334V693ZM669 418V502H328V418ZM328 614V530H669V614Z",識:"M429 38 421 43C438 69 453 113 451 153C545 235 671 61 429 38ZM89 53 82 58C110 88 137 138 143 186C263 265 375 42 89 53ZM284 165 238 227H30L38 255H343C357 255 366 250 369 239C337 208 284 165 284 165ZM263 426 219 484H58L66 512H316C330 512 339 507 342 496C312 467 263 426 263 426ZM263 296 219 354H58L66 382H316C330 382 339 377 342 366C312 337 263 296 263 296ZM825 103 816 107C834 150 852 209 851 264C944 353 1072 174 825 103ZM224 839H185V637H224ZM185 932V867H224V925H244C283 925 339 899 339 891V650C355 647 366 640 371 634L267 555L215 609H188L65 560V970H82C133 970 185 944 185 932ZM880 306 819 390H797C797 295 799 189 802 72C828 68 837 56 838 43L678 25V171C650 143 618 114 618 114L572 183H345L353 211H675H678V253L549 218C549 269 543 338 533 390H483C533 369 548 275 397 218L386 222C401 263 415 320 412 371C421 380 430 387 440 390H330L338 418H681L685 508L586 433L534 487H494L376 440V889H393C442 889 491 863 491 852V802H543V853H563C603 853 658 827 659 818V529C671 526 681 521 686 516C692 601 703 678 722 743C669 822 600 893 513 947L521 958C613 925 688 877 751 822C769 861 792 895 821 922C859 954 923 989 964 939C979 921 972 890 945 838L961 674L951 673C937 714 916 768 902 795C894 811 889 813 879 801C862 782 848 759 838 730C890 664 928 593 956 523C981 524 990 516 995 505L845 454C836 495 823 538 806 580C801 532 799 477 798 418H962C976 418 986 413 989 402C949 363 880 306 880 306ZM678 273 680 390H562C602 353 636 311 658 276C666 276 673 275 678 273ZM543 774H491V655H543ZM543 627H491V515H543Z",廟:"M616 257V621C616 676 614 725 605 769C571 739 527 704 527 704L477 769H470V686H485C534 686 571 661 572 655V469C588 467 601 459 608 452L517 374L470 423V338H590C604 338 614 333 616 322C582 288 524 240 524 240L472 310H470V234C491 230 497 222 498 211L345 198V310H227L235 338H345V420L248 381V700H263C296 700 332 686 345 676V769H213L221 797H345V952H368C432 952 470 929 470 924V797H592L599 796C581 861 545 915 473 960L482 969C585 935 647 894 684 845C718 853 734 866 747 882C761 900 766 931 768 971C905 959 923 912 923 827V316C944 312 957 303 964 295L844 202L787 267H757L616 218ZM465 452V530H352V452ZM465 636H352V558H465ZM695 829C728 776 736 715 738 646H797V813C797 826 793 833 778 833ZM738 618V464H797V618ZM738 436V295H797V436ZM857 58 791 149H597C643 108 628 11 441 24L434 30C462 57 493 104 503 149H233L88 99V550C88 710 90 855 26 963L36 970C210 859 214 712 214 550V177H947C962 177 972 172 975 161C932 120 857 58 857 58Z",有:"M404 403H671V519H404ZM819 104 739 204H475C493 167 509 130 522 95C548 93 556 84 560 73L366 21C354 78 337 140 315 204H45L53 232H304C248 382 160 536 36 646L45 655C126 615 196 565 256 509V585C256 717 252 861 180 972L186 979C332 905 381 798 397 695H671V797C671 810 667 817 651 817C628 817 520 811 520 811V824C574 834 595 850 612 872C629 894 634 928 638 976C796 962 818 908 818 815V429C841 425 855 415 862 405L726 300L660 375H426L383 361C413 319 439 275 461 232H934C949 232 961 227 964 216C909 170 819 104 819 104ZM400 667C403 639 404 611 404 585V547H671V667Z",念:"M578 217 522 296H319L327 324H651C665 324 675 319 678 308C641 271 578 217 578 217ZM527 112C603 242 724 334 886 381C894 325 915 258 973 234V218C803 213 636 171 539 101C577 97 588 90 592 76L393 16C343 147 206 304 39 391L43 400C265 350 448 218 527 112ZM435 625 258 612V839C258 929 289 950 413 950H532C728 950 784 934 784 875C784 850 774 835 734 820L730 701H721C695 761 677 799 663 816C654 827 647 830 631 831C614 832 581 832 550 832H439C408 832 403 828 403 814V651C424 647 433 639 435 625ZM184 629 172 630C177 688 140 739 106 759C70 776 46 807 58 848C73 891 123 904 161 882C215 851 246 758 184 629ZM734 615 726 621C776 674 818 757 825 833C954 932 1070 669 734 615ZM436 555 428 561C467 608 506 679 515 745C634 832 743 597 436 555ZM634 410H196L205 438H637C625 490 601 551 577 593L584 604C670 568 753 509 796 447C816 445 825 442 830 432L705 348Z",則:"M331 708 323 713C369 771 413 854 426 931C557 1028 671 767 331 708ZM592 106V743H616C667 743 724 717 724 706V150C751 146 759 135 761 121ZM788 38V797C788 809 783 814 767 814C743 814 632 807 632 807V820C687 831 709 846 726 868C744 890 749 923 753 970C910 956 932 904 932 807V83C957 79 967 70 969 55ZM224 136H374V282H224ZM87 108V731H112C136 731 157 727 174 722C131 820 71 911 15 967L23 976C125 939 226 879 305 786C328 791 343 783 349 772L215 702C221 697 224 693 224 691V658H374V709H397C445 709 513 682 514 673V158C534 154 547 145 554 137L427 38L364 108H237L87 47ZM224 310H374V456H224ZM224 484H374V630H224Z",起:"M30 371 38 399H522C532 399 541 396 545 389V648C545 739 571 763 675 763H762C914 763 964 734 964 681C964 658 955 642 921 627L917 504H907C889 558 871 606 859 622C852 631 843 634 832 635C820 635 799 636 776 636H708C682 636 675 630 675 612V398H780V459H804C850 459 920 436 922 428V167C944 162 958 152 965 144L832 44L769 114H689L545 60V378C503 339 437 284 437 284L374 371H354V218H507C521 218 532 213 535 202C493 163 423 107 423 107L362 190H354V63C377 59 383 51 384 39L217 25V190H65L73 218H217V371ZM780 370H675V142H780ZM245 406V493L81 463C94 617 84 826 15 966L25 976C105 911 149 824 174 732C228 901 330 945 519 945C606 945 827 945 913 945C914 893 937 844 987 832V820C880 823 623 823 520 823C464 823 416 821 375 815V619H515C529 619 540 614 542 603C503 561 433 497 433 497L375 585V451C402 447 410 436 412 423ZM185 686C197 630 203 573 207 519C230 518 241 509 245 495V764C222 744 203 719 185 686Z",不:"M596 382 589 389C679 454 785 560 838 654C994 722 1053 421 596 382ZM31 140 39 168H463C399 342 222 545 25 674L30 682C175 628 310 548 423 454V975H451C504 975 569 952 571 944V352C591 349 599 342 602 333L561 318C602 270 637 220 665 168H941C956 168 968 163 971 152C915 105 822 35 822 35L739 140Z",在:"M818 133 737 236H468C491 189 511 141 527 96C553 94 562 85 565 73L363 22C350 88 331 161 304 236H43L51 264H294C235 418 146 575 19 688L27 697C83 669 134 637 180 601V972H208C265 972 325 944 327 934V500C346 496 355 490 359 480L320 466C374 402 418 333 454 264H935C950 264 961 259 964 248C909 202 818 133 818 133ZM784 454 713 544H686V348C710 344 717 335 718 322L539 307V544H360L368 572H539V879H335L343 907H944C959 907 971 902 974 891C921 847 835 782 835 782L758 879H686V572H884C898 572 910 567 912 556C864 514 784 454 784 454Z",形:"M810 35C743 156 666 262 570 338L576 350C703 306 828 236 932 147C955 151 965 148 973 137ZM805 292C733 432 646 543 534 622L539 634C687 588 821 514 934 403C958 407 968 403 976 392ZM812 552C735 744 631 870 486 959L490 971C682 917 830 824 951 655C975 658 987 653 993 641ZM356 147V435H275V428V147ZM22 435 30 463H138C137 640 122 822 21 968L29 975C248 843 273 641 275 463H356V962H382C454 962 495 933 496 924V463H632C646 463 657 458 660 447C619 405 547 340 547 340L496 416V147H607C622 147 633 142 636 131C590 90 513 29 513 29L445 119H41L49 147H138V429V435Z",萬:"M415 43 355 129H348V58C366 55 370 48 372 39L200 25V129H39L47 157H200V213L174 203V571L109 547V604H32L41 632H109V974H135C207 974 250 944 250 934V632H428V727C357 729 298 729 262 729L314 874C326 872 338 864 345 851C473 812 568 779 639 753C643 770 645 788 645 805C743 888 855 691 599 649L590 655C605 673 618 696 628 720L563 723V632H763V826C763 838 759 845 744 845C719 845 622 838 622 838V850C674 859 693 873 709 890C725 908 729 936 732 974C881 963 903 917 903 839V655C924 651 937 641 943 633L813 536L753 604H563V518H682V565H707C755 565 821 535 822 525V305C840 301 852 293 857 286L758 212C769 208 775 204 775 202V157H948C962 157 973 152 975 141C936 102 867 43 867 43L807 129H775V59C793 56 797 49 799 40L627 26V129H529L537 157H627V230H654C670 230 686 228 702 226L672 258H319L270 239C311 233 348 220 348 215V157H495C509 157 520 152 523 141C483 102 415 43 415 43ZM311 544V518H428V604H264L214 586C264 580 311 555 311 544ZM428 286V373H311V286ZM563 286H682V373H563ZM428 490H311V401H428ZM563 490V401H682V490Z",法:"M95 663C84 663 48 663 48 663V681C70 683 88 688 103 698C128 715 132 817 111 923C121 964 151 976 177 976C233 976 273 939 274 885C277 792 230 761 228 702C227 675 235 635 244 598C258 537 326 294 367 162L352 158C152 601 152 601 128 642C116 663 111 663 95 663ZM30 267 23 272C54 310 90 370 101 425C221 504 325 278 30 267ZM117 38 110 43C140 85 175 147 187 206C312 291 426 57 117 38ZM814 141 742 236H693V70C721 66 728 56 730 42L548 27V236H366L374 264H548V480H295L303 508H529C499 600 412 744 354 782C341 791 314 798 314 798L381 960C391 956 400 948 408 937C572 892 704 850 795 817C810 856 822 895 828 934C977 1051 1099 746 706 630L697 635C728 679 758 731 782 786C647 792 521 797 430 799C526 746 635 661 696 591C715 592 726 585 730 575L578 508H963C978 508 989 503 992 492C941 446 855 379 855 379L779 480H693V264H914C929 264 940 259 943 248C895 205 814 141 814 141Z",歸:"M436 208 444 236H752V319H488L497 347H752V385H774C814 385 876 364 877 357V236H973C987 236 996 231 999 220C972 187 922 138 922 138L877 208V145C896 141 908 133 913 126L798 39L742 99H495L504 127H752V208ZM175 25 171 138 75 102V567H96C154 567 190 541 190 533V524H194V808L160 812V635C178 632 183 625 185 615L60 604V825L20 829L81 973C93 970 104 961 109 948C269 877 377 823 447 783L445 772L309 792V696H409C423 696 433 691 435 680C406 645 352 591 352 591L309 660V524H313V545H333C356 545 387 536 406 528L408 538C416 565 441 579 466 578V908H488C548 908 585 882 585 874V618H626V975H649C699 975 756 953 756 943V787C774 793 781 804 786 819C792 838 793 867 793 906C905 896 919 852 919 769V633C935 629 946 622 951 616L866 553C899 531 937 500 961 476C981 475 991 473 999 465L897 367L839 426H534C530 412 526 398 519 383H505C508 416 479 450 453 463C444 467 435 472 428 478V410C444 406 455 399 460 393L356 316C390 310 424 294 425 287V192C441 189 452 181 457 175L352 97L301 150H222C246 128 276 100 295 79C318 78 331 70 334 53ZM354 317 304 368H190V301H310V319H330C337 319 345 318 354 317ZM310 178V273H190V178ZM313 396V496H190V396ZM626 472V590H598L512 558C533 537 545 501 539 454H848L840 534L789 590H756V515C784 511 791 501 793 487ZM756 618H798V757C798 766 796 772 785 772L756 771Z",心:"M436 42 428 48C487 124 543 230 560 328C705 439 823 141 436 42ZM451 225 271 208V795C271 906 315 928 445 928H565C775 928 832 896 832 830C832 802 820 785 778 768L774 613H764C738 687 717 740 701 762C692 774 681 778 664 779C645 780 614 781 580 781H467C429 781 416 774 416 750V252C441 249 450 238 451 225ZM741 349 733 356C810 471 831 627 832 730C941 882 1157 580 741 349ZM162 324 151 325C154 458 102 575 53 619C22 650 14 693 43 728C78 767 144 767 180 711C233 637 253 509 162 324Z"}});function Ge(n,t,e,i,s={}){let r=new je({uniforms:{...n,...t},vertexShader:e,fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
${Ya}
${i}`,...s});return r.dithering=!0,r}function Za(n,t,e,i,s){let r=Kd[t];r?(n.save(),n.translate(e-s/2,i-s/2),n.scale(s/1e3,s/1e3),n.fill(new Path2D(r)),n.restore()):(n.font=`900 ${s}px ${ss}`,n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i))}function Jd(n,t){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.fillStyle="#fff";let s=[],r=[],a=[],l=[],o=0,c=t.filter(p=>p.vertical),h=t.filter(p=>!p.vertical),u=(p,M,w,x,P)=>{let A=s.length/3,{m:C}=p,z=p.w/2,_=p.h/2;for(let[y,N,q,R]of[[-1,-1,M,P],[1,-1,x,P],[1,1,x,w],[-1,1,M,w]]){let k=new Z(y*z,N*_,0).applyMatrix4(C),Y=new Z(0,0,1).transformDirection(C);s.push(k.x,k.y,k.z),a.push(Y.x,Y.y,Y.z),r.push(q/1024,1-R/1024)}l.push(A,A+1,A+2,A,A+2,A+3)};for(let p of h){let M=[...p.text],w=1024,x=Math.round(w*p.h/p.w),P=Math.min(x*.78,w/(M.length+.5));M.forEach((A,C)=>Za(i,A,w*(C+.5+.12*(1-2*(C+.5)/M.length))/M.length,o+x/2,P)),u(p,0,o,w,o+x),o+=x+6}let d=0,f=1024-o;for(let p of c){let M=[...p.text],w=Math.floor(f*p.w/p.h),x=Math.min(w*.86,f/(M.length+.3)*.9);M.forEach((P,A)=>Za(i,P,d+w/2,o+f*(A+.5)/M.length,x)),u(p,d,o,d+w,o+f),d+=w+8}let m=new ji(e);m.anisotropy=4;let v=new Ee;v.setAttribute("position",new me(s,3)),v.setAttribute("normal",new me(a,3)),v.setAttribute("uv",new me(r,2)),v.setIndex(l);let g=Ge(n,{uTex:{value:m},uGold:{value:new ne(12755044)},uGlow:{value:0},uA:{value:1}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform sampler2D uTex; uniform vec3 uGold, uL0; uniform float uGlow, uA;
    void main(){ float a = texture2D(uTex, vUv).r; if (a < 0.02) discard;
      vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, normalize(vN));
      float n = texture2D(uNoise, vW.xy * 0.7).r;
      vec3 c = uGold * (0.42 + 0.2 * n) * uL0.x + uGold * skyBase(vec3(R.x, abs(R.y), R.z)) * 0.16 + uGold * uGlow;
      gl_FragColor = vec4(airOf(c, vW), a * uA);
      ${Ue} }`,{...Xs,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return new Xt(v,g)}function vi(n,{color:t=16763274,size:e=1,k:i=1,power:s=2.4}={}){let r=Ge(n,{uCol:{value:new ne(t)},uK:{value:i},uP:{value:s},uSize:{value:new ee(e,e)}},tf,`varying vec2 vUv; varying vec3 vW; uniform vec3 uCol; uniform float uK, uP; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), uP); gl_FragColor = vec4(uCol * a * uK * (1.0 - fogOf(vW) * 0.8), 1.0); ${Ue} }`,{...Xs,blending:ai}),a=new Xt(ef(),r);return a.renderOrder=20,a.frustumCulled=!1,a}function jd(n,{w:t=1.5,h:e=4.2}={}){let i=new di(1,1);i.translate(0,.5,0);let s=Ge(n,{uK:{value:0},uAge:{value:0},uSize:{value:new ee(t,e)}},"varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0,0.0,0.0,1.0); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), cameraPosition - c.xyz)); vec3 p = c.xyz + r * position.x * uSize.x + vec3(0.0, position.y * uSize.y, 0.0); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",`varying vec2 vUv; varying vec3 vW; uniform float uK, uAge; uniform vec2 uSize;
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
      gl_FragColor = vec4(c, clamp(a * uK, 0.0, 0.85)); ${Ue} }`,Xs),r=new Xt(i,s);return r.frustumCulled=!1,r.renderOrder=12,r}function fx(n,t){let e=[],i=[],s=[],r=[];t.forEach(([c,h,u,d,f,m],v)=>{let g=e.length/3;for(let[p,M]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])e.push(c+p*d,h+M*f,u),i.push(p+.5,M),s.push(v*.37,m);r.push(g,g+1,g+2,g,g+2,g+3)});let a=new Ee;a.setAttribute("position",new me(e,3)),a.setAttribute("uv",new me(i,2)),a.setAttribute("aS",new me(s,2)),a.setIndex(r);let l=Ge(n,{uK:{value:1}},"attribute vec2 aS; varying vec2 vUv, vS; varying vec3 vW; void main(){ vUv = uv; vS = aS; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv, vS; varying vec3 vW; uniform float uK; void main(){
      vec2 p = vec2(vUv.x * 0.42 + vS.x + uTime * 0.0032 * (0.6 + vS.x), vUv.y * 0.16 + vS.x * 1.7);
      float n = texture2D(uNoise, p).r * 0.65 + texture2D(uNoise, p * vec2(2.3, 2.9) - uTime * 0.002).g * 0.35;
      float a = smoothstep(0.36, 0.80, n) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
      float near = smoothstep(1.0, 5.0, length(vW - cameraPosition));
      gl_FragColor = vec4(fogTint(normalize(vW - cameraPosition)) * 1.03, a * vS.y * near * uK); ${Ue} }`,{...Xs,side:Ye}),o=new Xt(a,l);return o.renderOrder=10,o.frustumCulled=!1,o}function px(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=qn(n?5:2);n&&(e.filter="blur(3px)");for(let r=0;r<(n?9:30);r++){let a=i()*6.28,l=6+i()*44,o=128/2+Math.cos(a)*l,c=128/2+Math.sin(a)*l,h=(n?11:7.5)+i()*(n?8:5),u=h*.42;e.save(),e.translate(o,c),e.rotate(a+(i()-.5)*1.6);let d=120+i()*110|0;e.fillStyle=`rgb(${d},${d},${d})`,e.beginPath(),e.moveTo(-h,0),e.quadraticCurveTo(-h*.1,-u*1.3,h,0),e.quadraticCurveTo(-h*.1,u*1.3,-h,0),e.fill(),e.restore()}let s=new ji(t);return s.anisotropy=2,s}function $a(n,t,{per:e=14,size:i=.95,radius:s=1,seed:r=4,soft:a=!1,color:l=5857356,squash:o=.62,dark:c=1}={}){let h=t.length*e,u=Ge(n,{uTex:{value:px(a)},uCol:{value:new ne(l)},uDark:{value:c}},`attribute vec2 aR; varying vec2 vUv; varying vec3 vW; varying float vR; void main(){ vUv = uv; vR = aR.x; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
      w.x += sin(uTimeV * 0.7 + aR.y * 6.3 + w.y * 0.6) * 0.022; w.y += sin(uTimeV * 0.9 + aR.y * 9.0) * 0.012; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`.replace("attribute vec2 aR;","attribute vec2 aR; uniform float uTimeV;"),`varying vec2 vUv; varying vec3 vW; varying float vR; uniform sampler2D uTex; uniform vec3 uCol, uL0; uniform float uDark;
#ifdef WORLD
uniform float uCut;
#endif
void main(){
#ifdef WORLD
if (length(vW - cameraPosition) < uCut) discard;
#endif
vec4 t = texture2D(uTex, vUv); if (t.a < ${a?"0.02":"0.42"}) discard;
      vec3 rd = normalize(vW - cameraPosition); float back = pow(max(dot(rd, uSunDir), 0.0), 3.0);
      vec3 c = uCol * (0.35 + 0.8 * t.r) * (0.5 + 0.6 * vR) * uL0 * 0.42 * uDark + uCol * uSunCol * back * 0.30 * t.r * uDark;
      gl_FragColor = vec4(airOf(c, vW), ${a?"min(1.0, t.a * 1.3)":"1.0"}); ${Ue} }`,{side:Ye,...a?Xs:{}});u.uniforms.uTimeV=n.uTime;let d=new Vn(new di(1,1),u,h),f=qn(r),m=new Se,v=new Float32Array(h*2),g=0;for(let[p,M,w]of t)for(let x=0;x<e;x++){let P=f()*6.28,A=Math.acos(2*f()-1),C=s*Math.cbrt(f());m.position.set(p+Math.sin(A)*Math.cos(P)*C,M+Math.cos(A)*C*o+.1,w+Math.sin(A)*Math.sin(P)*C),m.rotation.set(f()*3.1,f()*6.28,f()*3.1),m.scale.setScalar(i*xt(.7,1.25,f())),m.updateMatrix(),d.setMatrixAt(g,m.matrix),v[g*2]=f(),v[g*2+1]=f(),g++}return d.geometry.setAttribute("aR",new zi(v,2)),d.frustumCulled=!1,a&&(d.renderOrder=15),d}function Qd(n,{size:t=120,weight:e=500,maxChars:i=10,color:s="#fff",vertical:r=!1}={}){let a=[...n],l=[],o=Math.ceil(a.length/Math.ceil(a.length/i));for(let v=0;v<a.length;v+=o)l.push(a.slice(v,v+o).join(""));let c=Math.max(...l.map(v=>[...v].length),1),h=t*1.12,u=t*1.45,d=document.createElement("canvas");d.width=Math.min(2048,Math.ceil((r?l.length*u:c*h)+t)),d.height=Math.min(2048,Math.ceil((r?c*h:l.length*u)+t*.6));let f=d.getContext("2d");f.font=`${e} ${t}px ${ss}`,f.fillStyle=s,f.textAlign="center",f.textBaseline="middle",l.forEach((v,g)=>{if(r)[...v].forEach((p,M)=>f.fillText(p,d.width-t*.5-(g+.5)*u,t*.3+(M+.5)*h));else{let p=[...v];p.forEach((M,w)=>f.fillText(M,d.width/2+(w+.5-p.length/2)*h,t*.3+(g+.5)*u))}});let m=new ji(d);return m.anisotropy=4,{tex:m,canvas:d,aspect:d.width/d.height}}var ss,Xs,tf,ef,eo=Ve(()=>{os(),Lr(),dx(),An(),ss='"Yishi Serif", "Noto Serif TC", "Noto Serif CJK TC", "Source Han Serif TC", "Songti TC", "PMingLiU", serif',Xs={transparent:!0,depthWrite:!1},tf="varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); vec4 v = viewMatrix * c; v.xy += position.xy * uSize; vW = c.xyz; gl_Position = projectionMatrix * v; }",ef=()=>new di(1,1)}),Ba=[[50,57,64,66,69],[47,57,62,66,69],[55,59,62,66,69],[45,57,59,64,69],[54,57,62,66,69],[55,59,62,67,71],[52,59,62,67,69],[50,57,62,66,69]],Sc=[[[0,69,.7],[1.35,74,.75],[2.7,76,.8],[4.1,78,1],[7,76,.7],[8.9,74,.6]],[[0,66,.6],[1.5,71,.7],[3,74,.8],[4.3,78,.9],[7.2,76,.65],[9.2,71,.55]],[[0,71,.7],[1.4,74,.7],[2.8,78,.8],[4.2,81,1],[7,78,.7],[8.8,74,.6]],[[0,69,.6],[2,76,.75],[4.2,81,.85],[7.2,76,.65],[9.4,71,.5]],[[0,74,.7],[1.35,78,.75],[2.7,81,.8],[4.2,86,.8],[6.9,83,.65],[8.7,81,.6]],[[0,71,.65],[1.6,74,.7],[4,83,.85],[6.8,81,.7],[8.8,78,.6]],[[0,67,.6],[1.5,71,.7],[3,76,.75],[4.4,79,.85],[7.1,78,.65],[9,76,.55]],[[0,69,.65],[2,74,.7],[4.2,78,.8],[7.4,74,.6]]],mx={gate:{pad:.95,note:.85,wet:.5,keep:.7,amb:.85},incense:{pad:1,note:1,wet:.5,keep:.9,amb:1.05},hall:{pad:.9,note:.8,wet:.8,keep:.72,amb:.95},threshold:{pad:.78,note:.55,wet:.95,keep:.45,amb:1.2},islands:{pad:.78,note:.82,wet:.85,keep:.88,amb:1.6},silence:{pad:0,note:0,wet:.5,keep:0,amb:1.9},leave:{pad:.88,note:1,wet:.5,keep:.95,amb:.8}},yd=n=>440*Math.pow(2,(n-69)/12),gx=class{constructor(n,t){let e=n.ctx;this.engine=n,this.ctx=e,this.rnd=n.rnd,this.next=1/0,this.last=-1/0,this.step=0,this.mix=null,this.notes=new Map;let i=a=>{let l=e.createGain();return l.gain.value=a,l};this.out=i(1),this.pad=i(0),this.note=i(0),this.wet=i(0),this.sum=i(1);let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=2600,s.Q.value=.3;let r=e.createBiquadFilter();r.type="peaking",r.frequency.value=190,r.Q.value=.7,r.gain.value=-2.5,this.pad.connect(s).connect(r).connect(this.sum),this.note.connect(this.sum),this.sum.connect(this.out),this.lp=s,this.sum.connect(this.wet),this.out.connect(t)}room(){if(this.conv)return;let n=this.ctx;this.conv=n.createConvolver(),this.conv.normalize=!1,setTimeout(()=>{this.conv.buffer=Fc(n,{seconds:5,rt:4.6,pre:.03,bright:4200,dark:900,build:.09,taps:[]},this.rnd)},700),this.wet.connect(this.conv).connect(this.out)}wave(){if(!this.w){let n=[0,1,.42,.2,.1,.05,.025],t=new Float32Array(n.length);this.w=this.ctx.createPeriodicWave(t,new Float32Array(n),{disableNormalization:!0})}return this.w}buffer(n){let t=this.notes.get(n);if(t)return t;let e=this.ctx.sampleRate,i=yd(n),s=1.75*Math.pow(440/i,.45),r=Math.ceil(e*Math.min(6.5,s*4.2));t=this.ctx.createBuffer(1,r,e);let a=t.getChannelData(0),l=[[.9988,.55,1],[1.0012,.5,.93],[2.001,.34,.62],[3.003,.13,.42],[4.008,.055,.3],[5.02,.02,.2]];if(!Mh(a,r,l.map(([h,u,d])=>[Nn*i*h/e,u,Math.exp(-1/(s*d*e))])))for(let[h,u,d]of l){let f=Nn*i*h/e,m=2*Math.cos(f),v=Math.sin(-f),g=Math.sin(-2*f),p=Math.exp(-1/(s*d*e)),M=u;for(let w=0;w<r;w++){let x=m*v-g;g=v,v=x,a[w]+=x*M,M*=p}}let o=Math.floor(e*.014),c=Math.floor(e*.4);for(let h=0;h<o;h++)a[h]*=.5-.5*Math.cos(Math.PI*h/o);for(let h=0;h<c;h++)a[r-1-h]*=h/c;return this.notes.set(n,t),t}warm(){return[57,64,71,78,84].map(n=>()=>this.buffer(n))}play(n,t,e,i){let s=[57,64,71,78,84],r=s.reduce((h,u)=>Math.abs(u-n)<Math.abs(h-n)?u:h),a=this.ctx,l=a.createBufferSource(),o=a.createGain(),c=this.engine.pan(i);l.buffer=this.buffer(r),l.playbackRate.value=Math.pow(2,(n-r)/12),o.gain.value=e*.2,l.connect(o).connect(c).connect(this.note),this.engine.once(l,[o,c],t,t+l.buffer.duration/l.playbackRate.value+.02)}chord(n){let t=this.ctx,e=this.rnd,i=this.step%8,s=this.mix.fresh;this.mix.fresh=!1;let r=s?3:4.4,a=n+17.5;Ba[i].forEach((o,c)=>{for(let h of[-1,1]){let u=t.createOscillator(),d=t.createGain(),f=this.engine.pan(h*(.18+.13*c)),m=yd(o);u.setPeriodicWave(this.wave()),u.frequency.value=m,u.detune.value=h*e.range(2.2,4);let v=[.036,.034,.03,.026,.02][c];d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(v*.55,n+r*.5),d.gain.linearRampToValueAtTime(v,n+r),d.gain.setValueAtTime(v,n+7),d.gain.setTargetAtTime(0,n+7,3.1),d.gain.linearRampToValueAtTime(0,a),u.connect(d).connect(f).connect(this.pad),this.engine.once(u,[d,f],n,a+.02)}});let l=this.mix.keep;if(l>0){this.play(Ba[i][0]+(Ba[i][0]<50?12:0),n+.02,.5,-.15),this.play(Ba[i][1],n+.4,.34,.12);for(let[o,c,h]of Sc[i])o!==0&&o!==4.2&&e.next()>l||this.play(c,n+o+e.range(0,.05),h*e.range(.85,1),e.range(-.35,.35));e.next()<l*.45&&this.play(Sc[i][3][1]+(Sc[i][3][1]>81?0:12),n+e.range(5.3,5.8),.2,e.sign()*.5)}this.last=n,this.step++}scene(n,t,e){let i=mx[n],s=Math.max(.6,e/3);if(!i)return void this.stop(t,s);this.room();let r=this.mix;this.mix={...i,fresh:!r||!r.pad};for(let[a,l]of[[this.pad,i.pad],[this.note,i.note],[this.wet,i.wet]])a.gain.cancelScheduledValues(t),a.gain.setTargetAtTime(l,t,s);this.engine.amb.gain.cancelScheduledValues(t),this.engine.amb.gain.setTargetAtTime(i.amb,t,s),i.pad?this.next===1/0&&(this.next=t+.3):this.next=1/0}stop(n,t=1){for(let e of[this.pad,this.note])e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,t);this.next=1/0,this.mix=null}breath(n){this.next!==1/0&&(this.next=n-this.last>=4?n:n+12,this.pump(n+.5,n))}pump(n,t){for(this.next<t&&(this.next=t+.05);this.next<n;){let e=this.next;this.next=e+12,this.chord(e)}}},_d=(()=>{let n=null;return t=>{try{navigator.audioSession&&(navigator.audioSession.type=t?"playback":"auto")}catch{}try{if(t){if(!n){let i=4e3,s=new DataView(new ArrayBuffer(44+i)),r=(l,o)=>[...o].forEach((c,h)=>s.setUint8(l+h,c.charCodeAt(0)));r(0,"RIFF"),s.setUint32(4,36+i,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,8e3,!0),s.setUint32(28,8e3,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),r(36,"data"),s.setUint32(40,i,!0);for(let l=0;l<i;l++)s.setUint8(44+l,128);let a="";for(let l=0;l<44+i;l++)a+=String.fromCharCode(s.getUint8(l));n=new Audio("data:audio/wav;base64,"+btoa(a)),n.loop=!0,n.setAttribute("playsinline","")}let e=n.play();e&&e.catch(()=>{})}else n&&n.pause()}catch{}}})(),nf={};Ir(nf,{CUE_INFO:()=>tn,SCENES:()=>Kc,createAudio:()=>wx,renderOffline:()=>bx});function vx(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+(s-i)*e(),sign:()=>e()<.5?-1:1,pick:i=>i[Math.floor(e()*i.length)%i.length]}}function le(n,t,e,i){let s=Nn*Math.min(t,i*.45)/i,r=Math.cos(s),a=Math.sin(s)/(2*e),l,o,c;n==="lp"?(o=1-r,l=o/2,c=l):n==="hp"?(o=-(1+r),l=-o/2,c=l):(l=a,o=0,c=-a);let h=1+a,u=-2*r/h,d=(1-a)/h;l/=h,o/=h,c/=h;let f=0,m=0,v=0,g=0;return Object.assign(p=>{let M=l*p+o*f+c*m-u*v-d*g;return m=f,f=p,g=v,v=M,M},{k:[l,o,c,u,d]})}function He(n,t,e,i,s,r,{attack:a=.0012,bend:l=1}={}){let o=Math.floor(e*t),c=Math.min(n.length-o,Math.floor(s*7.5*t)),h=0;if(!(l===1&&wh(n,o,c,Nn*i/t,Math.exp(-1/(s*t)),Math.exp(-1/(a*t)),r)))for(let u=0;u<c;u++){let d=u/t,f=l===1?i:i*(1+(l-1)*Math.min(1,d/(s*3)));h+=Nn*f/t,n[o+u]+=r*Math.sin(h)*Math.exp(-d/s)*(1-Math.exp(-d/a))}}function Le(n,t,e,i,s,r,a){let l=Math.floor(i*t),o=Math.min(n.length-l,Math.floor(s*t));if(!Sh(n,l,o,t,e,r,a))for(let c=0;c<o;c++){let h=e.next()*2-1;for(let u of a)h=u(h);n[l+c]+=h*r(c/t,c/o)}}function Mn(n,t,e){let i=Ah(n,le("hp",32,.7,t),Math.floor(t*.002),Math.floor(t*.04))??0;if(!i)for(let r of n){let a=le("hp",32,.7,t),l=Math.floor(t*.002),o=Math.floor(t*.04);for(let c=0;c<r.length;c++){let h=a(r[c]);c<l&&(h*=c/l);let u=r.length-1-c;u<o&&(h*=u/o),r[c]=h,Math.abs(h)>i&&(i=Math.abs(h))}}let s=i>0?e/i:0;for(let r of n)for(let a=0;a<r.length;a++)r[a]*=s;return n}function Fc(n,t,e){let i=n.sampleRate,s=Math.ceil(t.seconds*i),r=n.createBuffer(2,s,i),a=Math.floor(t.pre*i),l=Math.log(1e3)/t.rt;for(let o=0;o<2;o++){let c=r.getChannelData(o),h=0,u=0,d=0,f=0,m=t.taps.length?.72:1;if(!yh(c,s,a,t,i,e,m)){for(let p=a;p<s;p++){let M=(p-a)/i;if(!(p-a&255)){let P=t.dark+(t.bright-t.dark)*Math.exp(-M*3.2/Math.sqrt(t.rt));f=1-Math.exp(-Nn*P/i)}let w=e.next()*2-1;h+=f*(w-h),u+=f*(h-u),d+=.012*(u-d);let x=(s-p)/s;c[p]=(u-d)*Math.exp(-l*M)*(1-Math.exp(-M/t.build))*Math.min(1,x*6)}let v=0;for(let p=0;p<s;p++)v+=c[p]*c[p];let g=Math.sqrt(m/Math.max(v,1e-12));for(let p=0;p<s;p++)c[p]*=g}if(t.taps.length){let v=t.taps.reduce((g,[,p])=>g+p*p,0);for(let[g,p]of t.taps){let M=Math.floor(g*e.range(.94,1.06)*i),w=Math.floor(i*.0011),x=p*Math.sqrt((1-m)/v)*e.sign(),P=Math.sqrt(w*.375);for(let A=0;A<w&&M+A<s;A++)c[M+A]+=x/P*.5*(1-Math.cos(Nn*A/w))}}}return r}function xx(n,t,e){let{ctx:i,engine:s,rnd:r}=n,a=r.pick(sf[t.kind]),l=i.createOscillator();l.setPeriodicWave(t.kind==="dove"?s.waves().coo:s.waves().whistle);let o=i.createGain();o.gain.value=0;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=t.air,c.Q.value=.4;let h=s.pan(t.pan+r.range(-.06,.06)),u=i.createGain();u.gain.value=t.near;let d=i.createGain();d.gain.value=t.far,l.connect(o).connect(c).connect(h),h.connect(u).connect(n.dry),h.connect(d).connect(n.wet);let f=i.createOscillator();f.frequency.value=t.kind==="dove"?r.range(17,24):r.range(26,44);let m=i.createGain();m.gain.value=t.pitch*(t.kind==="dove"?.006:.011),f.connect(m).connect(l.frequency);let v=t.pitch*r.range(.97,1.03),g=r.range(.55,1),p=r.range(.92,1.14),M=e;for(let[w,x,P,A,C,z]of a){let _=A*p*r.range(.93,1.07),y=z*g*r.range(.8,1);l.frequency.setValueAtTime(v*w,M),l.frequency.exponentialRampToValueAtTime(v*x*r.range(.99,1.01),M+_*.42),l.frequency.exponentialRampToValueAtTime(v*P,M+_),o.gain.setValueAtTime(0,M),o.gain.linearRampToValueAtTime(y*.75,M+_*.18),o.gain.linearRampToValueAtTime(y,M+_*.45),o.gain.linearRampToValueAtTime(y*.4,M+_*.8),o.gain.linearRampToValueAtTime(0,M+_),M+=_+C*p+.004}return f.start(e),f.stop(M+.03),s.once(l,[o,c,h,u,d,f,m],e,M+.03),M}function yx(n,t,e,i){let{ctx:s,rnd:r}=n,a=146.83,l=s.createGain();l.gain.value=.054*i;let o=s.createGain();o.gain.value=.55,l.connect(n.input),l.connect(o).connect(e.input);let c=null;for(let[m,v,g,p]of rf)for(let M of p?[-.5,.5]:[0]){let w=s.createOscillator(),x=s.createGain();w.frequency.value=a*m+M*p;let P=v*(p?M<0?.74:.34:1);x.gain.setValueAtTime(0,t),x.gain.linearRampToValueAtTime(P,t+.006+.01/m),x.gain.setTargetAtTime(P*.62,t+.03,.12),x.gain.setTargetAtTime(0,t+.45,g*.55);let A=t+Math.min(tn.bell.length,.45+g*4.2);x.gain.setTargetAtTime(0,A-g*.45,g*.07),w.connect(x).connect(l),n.once(w,[x],t,A),(!c||A>c.stop)&&(c={o:w,stop:A})}let h=s.createBufferSource();h.buffer=n.noise("brown"),h.loop=!0;let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=.6;let d=s.createGain();d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(3.2,t+.006),d.gain.setTargetAtTime(0,t+.012,.022),h.connect(u).connect(d).connect(l),n.once(h,[u,d],t,t+.35);let f=c.o.onended;n.live+=2,c.o.onended=()=>{f(),l.disconnect(),o.disconnect(),n.live-=2}}function _x(n,t,e,i){let{ctx:s,rnd:r}=n,a=293.66,l=s.createGain();l.gain.value=.027*i;let o=s.createGain();o.gain.value=.9,l.connect(n.input),l.connect(o).connect(e.input);let c=t+tn.light.length,h;[[1,.8,1.9,.24],[1.5,1,2.3,.31],[2,.55,2.8,.43],[3,.24,3.3,0],[4,.1,3.6,0]].forEach(([v,g,p,M])=>{for(let w of M?[-.5,.5]:[0]){let x=s.createOscillator(),P=s.createGain();x.frequency.value=a*v+w*M;let A=g*(M?w<0?.76:.3:1);P.gain.setValueAtTime(0,t),P.gain.setTargetAtTime(A,t+.02,p*.45),P.gain.setTargetAtTime(0,t+p+1.2,1.15),P.gain.setTargetAtTime(0,c-.5,.09),x.connect(P).connect(l),n.once(x,[P],t,c),h=x}});let u=s.createBufferSource();u.buffer=n.noise("pink"),u.loop=!0;let d=s.createBiquadFilter();d.type="bandpass",d.frequency.value=a*2,d.Q.value=5;let f=s.createGain();f.gain.setValueAtTime(0,t),f.gain.setTargetAtTime(1.3,t+.02,1),f.gain.setTargetAtTime(0,t+3,.9),u.connect(d).connect(f).connect(l),n.once(u,[d,f],t,c-1);let m=h.onended;n.live+=2,h.onended=()=>{m(),l.disconnect(),o.disconnect(),n.live-=2}}function Mx(n,t,e,i,s){let{ctx:r}=n,a=s?Qe.in:Qe.out,l=r.createBufferSource();l.buffer=n.noise("pink"),l.loop=!0;let o=r.createBiquadFilter();o.type="bandpass",o.Q.value=s?1.5:1.1;let c=r.createBiquadFilter();c.type="lowpass",c.Q.value=.5,c.frequency.value=s?1900:1200;let h=r.createGain(),u=r.createGain();u.gain.value=.35,o.frequency.setValueAtTime(s?420:760,t),o.frequency.linearRampToValueAtTime(s?980:300,t+a);let d=new Float32Array(65),f=.24*i;for(let m=0;m<65;m++){let v=m/64;d[m]=f*(s?Math.pow(Math.sin(Math.PI*Math.pow(v,1.25)),1.4):Math.pow(Math.sin(Math.PI*Math.pow(v,.6)),1.5))}d[0]=0,d[64]=0,h.gain.setValueAtTime(0,0),h.gain.setValueCurveAtTime(d,t,a),l.connect(o).connect(c).connect(h),h.connect(n.input),h.connect(u).connect(e.input),n.once(l,[o,c,h,u],t,t+a+.02)}function Ac(n,{level:t,slits:e,slow:i=5}){let s=n.noise("pink");e.forEach(([r,a,l,o])=>{let c=n.filter("bp",r,a),h=n.gain(t*l*.08),u=n.pan(o);n.sway(c.detune,420,i*.8),n.sway(h.gain,t*l*1.05,i,"gust"),s.connect(c).connect(h).connect(u),n.send(u,.86,0)})}function Tc(n,t,e){let i=n.noise("brown",.93),s=n.filter("lp",e,.5),r=n.gain(t);n.sway(r.gain,t*.25,7),i.connect(s).connect(r),n.send(r,1,0)}function Va(n,t){for(let{first:e,gap:i,...s}of t)n.every(e,r=>xx(n,s,r)+n.rnd.range(i[0],i[1]))}function wx(){let n=null,t=null,e=null,i=0,s={name:null,seconds:4},r=!1,a=!1,l=!1,o=null,c=new Map,h=x=>{try{return x()}catch{return}},u=()=>r||a;function d(){!t||n.state!=="running"||h(()=>t.pump(n.currentTime+1.4,n.currentTime))}function f(x){x&&!i&&(i=setInterval(d,400)),!x&&i&&(clearInterval(i),i=0)}let m=0;function v(x){if(!l)return;clearTimeout(m),_d(!u());let P=n.currentTime;h(()=>{if(u())e.gain.cancelScheduledValues(P),e.gain.setTargetAtTime(0,P,x/4),m=setTimeout(()=>{u()&&(f(!1),h(()=>n.suspend().catch(()=>{})))},x*1e3+400);else{let A=()=>{let C=n.currentTime;e.gain.cancelScheduledValues(C),e.gain.setTargetAtTime(1,C+.02,x/3);for(let z of t.scenes)z.wake&&!z.out&&z.wake(C);f(!0),d()};n.state==="running"?A():n.resume().then(()=>{u()||A()},()=>{})}})}function g(){let{name:x,seconds:P}=s,A=n.currentTime+.05,C=t.current;if(!(C&&C.name===x)){if(x===null){C&&C.release(A,Ar(P,.08,30)),t.music.stop(A,Math.max(.3,P/4));return}t.startScene(x,P,A),d()}}async function p(){return l?(!u()&&n.state!=="running"&&h(()=>n.resume().catch(()=>{})),!0):o||(o=(async()=>{try{let x=window.AudioContext||window.webkitAudioContext;if(!x)return!1;_d(!0),n??(n=new x({latencyHint:"playback"}));let P=n.resume(),A=n.createBufferSource();if(A.buffer=n.createBuffer(1,1,n.sampleRate),A.connect(n.destination),A.start(0),A.onended=()=>A.disconnect(),await Promise.race([P,new Promise(N=>{setTimeout(N,5e3)})]),n.state!=="running")return!1;await Promise.race([ho(),new Promise(N=>setTimeout(N,1500))]),t=new Jc(n),e=n.createGain(),e.gain.value=0,t.output.connect(e).connect(n.destination),l=!0,a=document.hidden,document.addEventListener("visibilitychange",()=>{a=document.hidden,v(a?.5:1.6)});let C=()=>{!u()&&n.state!=="running"&&h(()=>n.resume().then(()=>f(!0),()=>{}))};window.addEventListener("pointerdown",C,{passive:!0}),window.addEventListener("keydown",C,{passive:!0}),v(4),s.name&&g();let z=["court","hall","void","open"].map(N=>()=>t.warmUp(N)).concat(["door","step","match","incense","wood","dissolve","water","lamp","paper"].map(N=>()=>{t.objects.get(N)?.length||t.object(N)})).concat(t.music.warm()),_=window.requestIdleCallback?N=>window.requestIdleCallback(N,{timeout:3e3}):N=>setTimeout(N,250),y=()=>{let N=z.shift();N&&(h(N),_(y))};return _(y),!0}catch{return!1}finally{o=null}})(),o)}function M(x,P=4){let A=x==null||x==="none"?null:x;A!==null&&!Kc.includes(A)||(s={name:A,seconds:Number.isFinite(P)?P:4},l&&h(g))}function w(x,P={}){if(!l||u()||n.state!=="running"||!Object.hasOwn(tn,x))return 0;let A=n.currentTime;return A-(c.get(x)??-1)<.08?0:(c.set(x,A),h(()=>t.playCue(x,A+.02+(P.delay||0),P))??0)}return{unlock:p,setScene:M,cue:w,setMuted(x){let P=!!x;P!==r&&(r=P,v(P?.5:1.2))},note(x,P=.5,A=0){!l||u()||n.state!=="running"||h(()=>t.music.play(x,n.currentTime+.03,P,A))},get muted(){return r},get ready(){return l},get stats(){return l?{nodes:t.live,scenes:t.scenes.length,spaces:t.spaces.size,state:n.state}:null}}}async function bx({timeline:n,seconds:t,sampleRate:e=48e3,seed:i=7,wallStart:s=0}){let r=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new r(2,Math.ceil(t*e),e),l=new Jc(a,{seed:i,wallClock:()=>s});l.output.connect(a.destination);for(let o of[...n].sort((c,h)=>c.at-h.at))l.pump(o.at,0),o.scene&&l.startScene(o.scene,o.fade??.5,o.at),o.cue&&l.playCue(o.cue,o.at,o.options);return l.pump(t,0),a.startRendering()}var Kc,tn,Nn,Hn,Ar,Qe,Dn,un,Md,Ec,_r,Jc,wd,sf,rf,bd,Sd,Ad,Sx=Ve(()=>{Kc=["gate","incense","hall","threshold","islands","silence","leave"],tn={door:{length:5.4,marks:{knock:0,open:1.3,stop:4.05}},step:{length:.5,marks:{}},match:{length:2.4,marks:{strike:0,flame:.24}},incense:{length:2.4,marks:{ash:0,rim:.66}},bell:{length:16,marks:{strike:0}},wood:{length:.6,marks:{}},light:{length:9,marks:{peak:3.2}},dissolve:{length:4.6,marks:{}},water:{length:2.4,marks:{touch:.05}},lamp:{length:3.4,marks:{place:0,flame:.8}},breathIn:{length:4,marks:{}},breathOut:{length:6,marks:{}},paper:{length:1.4,marks:{}}},Nn=Math.PI*2,Hn=n=>Math.pow(10,n/20),Ar=(n,t,e)=>Math.min(e,Math.max(t,n)),Qe={period:12,in:4,hold:2,out:6},Dn=(n,t)=>(e,i)=>(1-Math.exp(-e/n))*Math.exp(-e/t)*Math.min(1,(1-i)*8),un=(n,t,e=1)=>Array.from({length:e},()=>new Float32Array(Math.ceil(n*t))),Md={door(n,t,{knock:e=!0}={}){let i=e?0:-1.25,s=un(n,tn.door.length+i),r=s[0];if(e)for(let[d,f]of[[.01,1],[.47,.72]])[[92,.085,.6],[167,.06,.5],[251,.04,.3]].forEach(([m,v,g])=>He(r,n,d,m,v,g*f)),[[418,.11,.2],[887,.13,.15],[1327,.08,.1],[1961,.06,.06],[2790,.035,.03]].forEach(([m,v,g])=>He(r,n,d+.001,m*t.range(.995,1.005),v,g*f)),Le(r,n,t,d,.06,Dn(.001,.008),[le("lp",1400,.7,n)]);let a=1.3+i,l=3.95+i,o=new Float32Array(r.length),c=a;for(;c<l;){let d=(c-a)/(l-a),f=13+30*Math.sin(Math.PI*Math.pow(d,.8))+6*Math.sin(d*17),m=Math.pow(Math.sin(Math.PI*d),.8)*t.range(.35,1),v=Math.floor(n*t.range(8e-4,.0016)),g=Math.floor(c*n);for(let p=0;p<v&&g+p<o.length;p++)o[g+p]+=m*.5*(1-Math.cos(Nn*p/v));c+=1/f*t.range(.72,1.3)}let h=[[178,7,1.1],[326,10,1],[548,12,.7],[905,12,.36],[1420,9,.14]].map(([d,f,m])=>[le("bp",d,f,n),m]);for(let d=0;d<r.length;d++){let f=0;for(let[m,v]of h)f+=m(o[d])*v;r[d]+=f*2.4}Le(r,n,t,a-.1,l-a+.4,(d,f)=>2.6*Math.pow(Math.sin(Math.PI*f),1.4),[le("lp",130,.7,n),le("lp",130,.7,n)]);let u=4.05+i;return[[61,.15,.42],[104,.1,.32],[149,.07,.2],[233,.04,.09]].forEach(([d,f,m])=>He(r,n,u,d,f,m,{attack:.004})),Mn(s,n,Hn(-10))},step(n,t){let e=un(n,tn.step.length),i=e[0],s=t.range(.92,1.08);He(i,n,.004,88*s,.026,.42,{attack:.003}),He(i,n,.004,171*s,.02,.4,{attack:.002}),He(i,n,.005,366*s,.012,.3,{attack:.0015}),Le(i,n,t,.004,.09,(a,l)=>1.6*Dn(.0015,.013)(a,l),[le("lp",950*s,.7,n)]);let r=t.range(.028,.045);return Le(i,n,t,r,.24,(a,l)=>.6*Dn(.012,.045)(a,l),[le("bp",1700*s,.6,n),le("lp",3800,.7,n)]),He(i,n,r+.075,118*s,.02,.24,{attack:.004}),Mn(e,n,Hn(-15))},match(n,t){let e=un(n,tn.match.length),i=e[0],s=1,r=0;Le(i,n,t,.005,.27,(o,c)=>(--r<0&&(r=Math.floor(n*t.range(.002,.008)),s=t.range(.25,1)),.8*s*Math.sin(Math.PI*Math.pow(c,.7))),[le("hp",1500,.7,n),le("bp",3400,.5,n),le("lp",6500,.7,n)]),Le(i,n,t,.22,1.1,(o,c)=>1.5*Dn(.05,.2)(o,c),[le("lp",1300,.6,n),le("hp",160,.7,n)]);let a=.5,l=.5;return Le(i,n,t,.4,1.95,(o,c)=>(t.next()<14/n&&(l=t.range(.25,1)),a+=(l-a)*9e-4,.5*a*Math.min(1,o/.25)*Math.pow(1-c,1.5)),[le("bp",420,.7,n)]),Mn(e,n,Hn(-17))},incense(n,t){let e=un(n,tn.incense.length),i=e[0];for(let s=0;s<46;s++){let r=s/46;Le(i,n,t,.01+.42*Math.pow(r,.9)+t.range(0,.01),t.range(.006,.018),(a=>(l,o)=>a*Math.sin(Math.PI*o))(t.range(.2,.8)*(1-r*.7)),[le("bp",t.range(800,2400),1.1,n)])}return He(i,n,.4,151,.035,.16,{attack:.006}),[[1187,.34,.1],[2263,.2,.05],[3391,.11,.025],[742,.26,.05]].forEach(([s,r,a])=>He(i,n,.66,s,r,a,{attack:.002})),Le(i,n,t,.9,1.4,(s,r)=>.05*Math.sin(Math.PI*r),[le("bp",1500,.6,n)]),Mn(e,n,Hn(-19))},wood(n,t){let e=un(n,tn.wood.length),i=e[0],s=t.range(.84,1.16),r=t.next()<.45;for(let[a,l]of r?[[.004,.55],[t.range(.07,.16),1]]:[[.004,1]])[[146,.05,.55],[331,.055,.7],[774,.032,.4],[1306,.02,.2],[2170,.011,.09]].forEach(([o,c,h])=>He(i,n,a,o*s*t.range(.985,1.015),c,h*l)),Le(i,n,t,a,.03,(o,c)=>.3*l*Dn(8e-4,.004)(o,c),[le("bp",1300*s,.8,n)]);return Mn(e,n,Hn(-17))},dissolve(n,t){let e=tn.dissolve.length,i=un(n,e,2),s=.03;for(;s<e-.4;){let r=s/e,a=t.range(420,1500)*(1+r*1.7),l=t.range(.004,.02)*(1+r),o=Math.pow(t.next(),2.2)*Math.pow(1-r,1.5)*Math.min(1,s/.35)*.6,c=t.range(-1,1)*(.25+.75*r);He(i[0],n,s,a,l,o*Math.sqrt((1-c)/2)),He(i[1],n,s,a,l,o*Math.sqrt((1+c)/2)),s+=t.range(.3,1.7)/(85*Math.pow(1-r,2.4)+3)}for(let r of i)Le(r,n,t,0,e,(a,l)=>.13*Math.pow(Math.sin(Math.PI*Math.pow(l,.42)),2),[le("bp",1900,.5,n)]),Le(r,n,t,0,2.6,(a,l)=>.7*Math.pow(Math.sin(Math.PI*Math.pow(l,.6)),2),[le("lp",260,.7,n)]);return Mn(i,n,Hn(-17))},water(n,t){let e=un(n,tn.water.length),i=e[0],s=t.range(.9,1.12);return Le(i,n,t,.045,.05,(r,a)=>.2*Dn(.002,.01)(r,a),[le("bp",1900,.8,n)]),[[.055,412,.055,.8,1.5],[.175,655,.032,.36,1.4],[.31,530,.04,.22,1.45],[.56,790,.022,.1,1.35],[.83,610,.03,.06,1.4]].forEach(([r,a,l,o,c])=>He(i,n,r*t.range(.94,1.08),a*s,l,o,{attack:.004,bend:c})),Le(i,n,t,.05,2.2,(r,a)=>.5*(.6+.4*Math.sin(Nn*1.7*r))*Math.min(1,r/.12)*Math.pow(1-a,2.4),[le("lp",540,.8,n),le("hp",140,.7,n)]),Mn(e,n,Hn(-16))},lamp(n,t){let e=un(n,tn.lamp.length),i=e[0];for(let[a,l]of[[.006,1],[.105,.38],[.165,.16]])[[208,.03,.4],[1136,.05,.34],[2417,.034,.16],[3560,.02,.07]].forEach(([o,c,h])=>He(i,n,a,o*t.range(.99,1.01),c,h*l,{attack:.002}));Le(i,n,t,.78,.8,(a,l)=>1.5*Dn(.045,.13)(a,l),[le("lp",760,.7,n),le("hp",120,.7,n)]);let s=.5,r=.5;return Le(i,n,t,.9,2.45,(a,l)=>(t.next()<11/n&&(r=t.range(.2,1)),s+=(r-s)*8e-4,.8*s*Math.min(1,a/.3)*Math.pow(1-l,1.3)),[le("bp",360,.8,n)]),Mn(e,n,Hn(-16))},paper(n,t){let e=un(n,tn.paper.length,2),i=[[.02,.46,1],[.56,.36,.7]];return e.forEach((s,r)=>{for(let[a,l,o]of i){let c=Math.floor(l*150);for(let h=0;h<c;h++){let u=t.next(),d=o*Math.pow(t.next(),2.6)*Math.pow(Math.sin(Math.PI*u),1.2)*(r?.8:1);Le(s,n,t,a+u*l,t.range(.002,.007),(f,m)=>d*Math.sin(Math.PI*m),[le("bp",t.range(1300,4600),1,n)])}Le(s,n,t,a,l,(h,u)=>.16*o*Math.pow(Math.sin(Math.PI*u),1.5),[le("bp",2500,.5,n),le("lp",5200,.7,n)])}Le(s,n,t,.99,.2,(a,l)=>.6*Dn(.01,.035)(a,l),[le("lp",420,.7,n)])}),Mn(e,n,Hn(-17))},ember(n,t){let e=un(n,.16),i=e[0],s=t.next()<.4?2:1;for(let r=0;r<s;r++){let a=.003+r*t.range(.02,.07),l=t.range(620,2300);He(i,n,a,l,t.range(.004,.012),.8/(r+1),{attack:9e-4}),He(i,n,a,l*.37,t.range(.008,.018),.5/(r+1),{attack:.0014}),Le(i,n,t,a,.03,(o,c)=>.5*Dn(9e-4,.005)(o,c),[le("bp",l*1.4,.8,n)])}return Mn(e,n,.5)},tile(n,t){let e=un(n,.3),i=e[0],s=t.range(.85,1.2);for(let[r,a]of t.next()<.5?[[.004,1],[t.range(.05,.12),.45]]:[[.004,1]])[[312,.014,.6],[547,.01,.55],[861,.007,.4],[1390,.004,.25]].forEach(([l,o,c])=>He(i,n,r,l*s*t.range(.96,1.04),o,c*a,{attack:.0014})),Le(i,n,t,r,.12,(l,o)=>1.1*a*Dn(.0015,.018)(l,o),[le("bp",980*s,.5,n)]);return Mn(e,n,.5)},creak(n,t){let e=t.range(.7,1.3),i=un(n,e+.35),s=i[0],r=new Float32Array(s.length),a=t.range(16,26),l=t.range(-6,16),o=.02;for(;o<e;){let u=o/e,d=Math.pow(Math.sin(Math.PI*u),1.1)*t.range(.3,1),f=Math.floor(n*t.range(9e-4,.0018)),m=Math.floor(o*n);for(let v=0;v<f&&m+v<r.length;v++)r[m+v]+=d*.5*(1-Math.cos(Nn*v/f));o+=t.range(.7,1.35)/(a+l*u)}let c=t.range(.8,1.2),h=[[212,9,1],[407,12,1],[689,14,.55],[1130,12,.22]].map(([u,d,f])=>[le("bp",u*c,d,n),f]);for(let u=0;u<s.length;u++){let d=0;for(let[f,m]of h)d+=f(r[u])*m;s[u]=d}return Mn(i,n,.5)}},Ec={step:4,wood:3,water:2,ember:8,creak:3,tile:5},_r={open:{seconds:2.6,rt:2,pre:.045,bright:5200,dark:1500,build:.05,taps:[[.061,.5],[.097,.42],[.148,.36],[.211,.25]]},court:{seconds:1.9,rt:1.4,pre:.012,bright:4600,dark:1300,build:.012,taps:[[.019,.6],[.031,.5],[.047,.42],[.073,.3]]},hall:{seconds:6,rt:5.8,pre:.026,bright:3600,dark:620,build:.04,taps:[[.028,.5],[.043,.46],[.067,.36],[.094,.3]]},void:{seconds:5.5,rt:6.2,pre:.05,bright:2600,dark:480,build:.55,taps:[]}},Jc=class kc{constructor(t,{seed:e,wallClock:i}={}){this.ctx=t,this.rnd=vx(e??Math.floor(Math.random()*4294967295)),this.wallClock=i||(()=>Date.now()/1e3-t.currentTime),this.spaces=new Map,this.objects=new Map,this.scenes=[],this.live=0,this.input=t.createGain();let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=30,s.Q.value=.6;let r=t.createWaveShaper();r.curve=kc.ceilingCurve(),this.output=t.createGain(),this.amb=t.createGain(),this.amb.gain.value=1.3;let a=t.createWaveShaper(),l=t.createGain();a.curve=kc.ceilingCurve(.62,.3),l.gain.value=1.5,this.input.connect(s).connect(r).connect(this.amb).connect(l),l.connect(a).connect(this.output),this.music=new gx(this,l)}static ceilingCurve(t=.34,e=.15){let i=new Float32Array(8193);for(let s=0;s<8193;s++){let r=s/8192*2-1,a=Math.abs(r),l=a<=t?a:t+e*Math.tanh((a-t)/e);i[s]=Math.sign(r)*l}return i}noise(t){if(this.noises??(this.noises={}),this.noises[t])return this.noises[t];let{ctx:e,rnd:i}=this,s=e.sampleRate,r=Math.floor(s*(t==="brown"?8.7:7.1)),a=Math.floor(s*.5),l=e.createBuffer(2,r,s);for(let o=0;o<2;o++){if(_h(l.getChannelData(o),r,a,t==="brown",i))continue;let c=new Float32Array(r+a),h=0;if(t==="brown"){let f=0;for(let m=0;m<c.length;m++)f=f*.9965+(i.next()*2-1)*.09,c[m]=f}else{let f=0,m=0,v=0;for(let g=0;g<c.length;g++){let p=i.next()*2-1;f=.99765*f+p*.099046,m=.963*m+p*.2965164,v=.57*v+p*1.0526913,c[g]=f+m+v+p*.1848}}let u=l.getChannelData(o);for(let f=0;f<r;f++){let m=c[f];if(f<a){let v=f/a*Math.PI*.5;m=m*Math.sin(v)+c[r+f]*Math.cos(v)}u[f]=m,h+=m*m}let d=.2/Math.sqrt(h/r);for(let f=0;f<r;f++)u[f]*=d}return this.noises[t]=l,l}drift(t="even"){if(this.drifts??(this.drifts={}),this.drifts[t])return this.drifts[t];let e=64,i=64,s=Array.from({length:e},(l,o)=>t==="gust"?o%4===1?this.rnd.range(.55,1):Math.pow(this.rnd.next(),2)*.35:this.rnd.range(-1,1)),r=this.ctx.createBuffer(1,e*i,8e3),a=r.getChannelData(0);for(let l=0;l<a.length;l++){let o=Math.floor(l/i),c=.5-.5*Math.cos(l%i/i*Math.PI);a[l]=s[o]*(1-c)+s[(o+1)%e]*c}return this.drifts[t]=r,r}waves(){if(!this.waveCache){let t=e=>{let i=new Float32Array(e.length+1);return e.forEach((s,r)=>{i[r+1]=s}),this.ctx.createPeriodicWave(new Float32Array(i.length),i,{disableNormalization:!0})};this.waveCache={whistle:t([1,.09,.035]),coo:t([1,.22,.06,.02])}}return this.waveCache}object(t,e){let i=e&&e.knock===!1?`${t}:quiet`:t,s=this.objects.get(i)||[];if(this.objects.set(i,s),s.length<(Ec[t]||1)){let r=Md[t](this.ctx.sampleRate,this.rnd,e),a=this.ctx.createBuffer(r.length,r[0].length,this.ctx.sampleRate);return r.forEach((l,o)=>a.getChannelData(o).set(l)),s.push(a),a}return this.rnd.pick(s)}space(t,e){var s;let i=this.spaces.get(t);if(!i){this.impulses??(this.impulses={}),(s=this.impulses)[t]??(s[t]=Fc(this.ctx,_r[t],this.rnd));let r=this.ctx.createGain(),a=this.ctx.createConvolver();a.normalize=!1,a.buffer=this.impulses[t],r.connect(a).connect(this.input),i={input:r,conv:a,until:0},this.spaces.set(t,i),this.live+=2}return i.until=Math.max(i.until,e),i}warmUp(t){var e;this.impulses??(this.impulses={}),_r[t]&&((e=this.impulses)[t]??(e[t]=Fc(this.ctx,_r[t],this.rnd)))}pan(t){if(!this.ctx.createStereoPanner)return this.ctx.createGain();let e=this.ctx.createStereoPanner();return e.pan.value=Ar(t,-1,1),e}once(t,e,i,s){this.live+=1+e.length,t.onended=()=>{this.live-=1+e.length;try{t.disconnect()}catch{}for(let r of e)try{r.disconnect()}catch{}},t.start(i),t.stop(s)}startScene(t,e,i){this.music.scene(t,i,Ar(e,.08,30));let s=this.scenes[this.scenes.length-1],r=Ar(e,.08,30);s&&s.end===1/0&&s.release(i,r);let a=this.scenes.filter(c=>c.out&&i<c.end);a.length>2&&a.slice(0,a.length-2).forEach(c=>c.cut(i));let l=Ad[t];if(!l)return null;let o=new wd(this,t,i,r);return l(o,this.rnd),this.scenes.push(o),o}get current(){let t=this.scenes[this.scenes.length-1];return t&&t.end===1/0?t:null}pump(t,e=0){this.music.pump(t,e);for(let i of this.scenes)i.pump(t,e);this.scenes=this.scenes.filter(i=>e>i.end+.4?(i.dispose(),!1):!0);for(let[i,s]of this.spaces)!this.scenes.some(r=>r.spaceName===i&&r.end===1/0)&&e>s.until+_r[i].seconds+.5&&(s.input.disconnect(),s.conv.disconnect(),this.spaces.delete(i),this.live-=2)}playCue(t,e,i={}){let s=this.current,r=s?s.spaceName:"open",a=tn[t];if(!a)return 0;let l=this.space(r,e+a.length+1),{ctx:o,rnd:c}=this,h=(i.gain??1)*(r==="void"?.75:1),u={open:.35,court:.4,hall:.55,void:.6}[r];if(t==="bell"||t==="light")return(t==="bell"?yx:_x)(this,e,l,h),a.length;if(t==="breathIn"||t==="breathOut")return Mx(this,e,l,h,t==="breathIn"),t==="breathIn"&&this.music.breath(e),t==="breathIn"&&s&&s.syncBreath&&s.syncBreath(e),a.length;let d=o.createBufferSource();d.buffer=this.object(t,i),d.playbackRate.value=Ec[t]?c.range(.96,1.04):c.range(.99,1.01);let f=o.createGain();f.gain.value=h;let m=o.createGain();m.gain.value=h*u;let v=this.pan(i.pan??0);return d.connect(v),v.connect(f).connect(this.input),v.connect(m).connect(l.input),this.once(d,[v,f,m],e,e+d.buffer.duration/d.playbackRate.value+.02),a.length}},wd=class Oc{constructor(t,e,i,s){this.engine=t,this.ctx=t.ctx,this.rnd=t.rnd,this.name=e,this.at=i,this.end=1/0,this.out=!1,this.nodes=[],this.sources=[],this.voices=[],this.spaceName=bd[e];let r=t.space(this.spaceName,i+s),a=c=>{let h=this.gain(Sd[e]),u=this.gain(0),d=this.gain(1),f=this.gain(1);return h.connect(u).connect(d).connect(f).connect(c),u.gain.setValueCurveAtTime(Oc.curve(!0),i,s),{input:h,fadeOut:d,cut:f}},l=a(t.input),o=a(r.input);this.buses=[l,o],this.dry=l.input,this.wet=o.input}static curve(t){let e=new Float32Array(65);for(let i=0;i<65;i++){let s=i/64*Math.PI*.5;e[i]=t?Math.sin(s):Math.cos(s)}return t||(e[64]=0),e}release(t,e){this.out=!0,this.end=t+e;for(let i of this.buses)i.fadeOut.gain.setValueCurveAtTime(Oc.curve(!1),t,e);for(let i of this.sources)try{i.stop(this.end+.05)}catch{}this.engine.space(this.spaceName,this.end)}cut(t){if(!this.wasCut){this.wasCut=!0;for(let e of this.buses)e.cut.gain.setValueAtTime(1,t),e.cut.gain.linearRampToValueAtTime(0,t+.25);this.end=Math.min(this.end,t+.25);for(let e of this.sources)try{e.stop(t+.3)}catch{}}}dispose(){for(let t of this.nodes)try{t.disconnect()}catch{}this.engine.live-=this.nodes.length,this.nodes=[],this.sources=[],this.voices=[]}keep(t){return this.nodes.push(t),this.engine.live+=1,t}gain(t){let e=this.keep(this.ctx.createGain());return e.gain.value=t,e}pan(t){return this.keep(this.engine.pan(t))}filter(t,e,i){let s=this.keep(this.ctx.createBiquadFilter());return s.type={lp:"lowpass",hp:"highpass",bp:"bandpass"}[t],s.frequency.value=e,s.Q.value=i,s}noise(t,e=1){let i=this.keep(this.ctx.createBufferSource());return i.buffer=this.engine.noise(t),i.loop=!0,i.playbackRate.value=e,i.start(this.at,this.rnd.range(0,i.buffer.duration)),this.sources.push(i),i}tone(t,{wave:e}={}){let i=this.keep(this.ctx.createOscillator());return e&&i.setPeriodicWave(e),i.frequency.value=t,i.start(this.at),this.sources.push(i),i}sway(t,e,i,s){let r=this.keep(this.ctx.createBufferSource());r.buffer=this.engine.drift(s),r.loop=!0,r.playbackRate.value=r.buffer.duration/(64*i);let a=this.gain(e);if(r.connect(a).connect(t),r.start(this.at,this.rnd.range(0,r.buffer.duration)),this.sources.push(r),e>100)try{t.automationRate="k-rate"}catch{}}send(t,e,i){return e>0&&t.connect(this.gain(e)).connect(this.dry),i>0&&t.connect(this.gain(i)).connect(this.wet),t}every(t,e){this.voices.push({next:this.at+t,fire:e})}pump(t,e){for(let i of this.voices)for(i.next<e&&(i.next=i.realign?i.realign(e):e+.05);i.next<t&&i.next<this.end;)i.next=Math.max(i.next+.05,i.fire(i.next))}object(t,e,{gain:i,rate:s=1,pan:r=0,dry:a=.3,wet:l=.8,soften:o=0}){let{ctx:c,engine:h}=this,u=c.createBufferSource();u.buffer=h.object(t),u.playbackRate.value=s;let d=h.pan(r),f=c.createGain(),m=c.createGain();f.gain.value=i*a,m.gain.value=i*l;let v=[d,f,m];if(o){let g=c.createBiquadFilter();g.type="lowpass",g.frequency.value=o,g.Q.value=.5,u.connect(g).connect(d),v.push(g)}else u.connect(d);d.connect(f).connect(this.dry),d.connect(m).connect(this.wet),h.once(u,v,e,e+u.buffer.duration/s+.02)}},sf={bulbul:[[[.86,1,.92,.11,.06,.7],[1.1,1.22,1.04,.13,.05,1],[.94,.9,.78,.2,0,.8]],[[1,1.16,1.08,.09,.07,.6],[.88,.84,.86,.1,.05,.8],[1.12,1.24,1,.17,.06,1],[.86,.82,.76,.12,0,.5]],[[1.05,1.18,.96,.18,.1,.9],[.98,1.04,.84,.2,0,.7]],[[.9,.94,.88,.08,.05,.5],[.9,.95,.88,.08,.06,.6],[1.14,1.26,.92,.24,0,1]]],dove:[[[.97,1,.98,.2,.12,.6],[.98,1.03,.99,.24,.2,.75],[1,1.05,.96,.46,0,1]],[[.98,1.02,.99,.22,.14,.7],[1,1.05,.97,.44,.24,1],[.97,.99,.95,.2,0,.5]]],whiteEye:[[[1,1.06,.88,.09,.09,.8],[.98,1.02,.86,.08,0,.6]],[[1.04,1.08,.9,.08,.07,.7],[1,1.05,.87,.08,.1,.9],[.96,.99,.84,.1,0,.5]]]},rf=[[1,1,11,.42],[2,.8,8.6,.55],[3,.62,7,.7],[4,.3,5,0],[5,.2,3.6,.9],[6,.13,2.4,0],[8,.07,1.4,0]],bd={gate:"open",incense:"court",hall:"hall",threshold:"void",islands:"void",silence:"open",leave:"open"},Sd={gate:1.3,incense:1.55,hall:1.75,threshold:.95,islands:2.5,silence:.9,leave:1.45},Ad={gate(n){Tc(n,.11,420),Ac(n,{level:.95,slits:[[360,3.4,1,-.45],[610,5.5,.75,.4],[1180,9,.22,.1]],slow:2.6}),Va(n,[{kind:"bulbul",pitch:2350,pan:-.55,near:.019,far:.1,air:3600,first:3.2,gap:[6,12]},{kind:"dove",pitch:505,pan:.6,near:.014,far:.075,air:1500,first:8.5,gap:[11,19]},{kind:"bulbul",pitch:2620,pan:.3,near:.008,far:.062,air:3e3,first:12.5,gap:[13,24]}])},incense(n,t){let e=n.noise("brown");[[64,14,.52],[97,16,.44],[181,18,.54],[263,20,.38]].forEach(([c,h,u])=>{let d=n.filter("bp",c,h),f=n.gain(u);n.sway(f.gain,u*.35,5.5),e.connect(d).connect(f),n.send(f,.69,0)}),Tc(n,.045,500);let i=n.noise("pink",.8),s=n.filter("bp",260,.7),r=n.gain(.3),a=n.gain(.75);n.sway(r.gain,.2,.085),n.sway(a.gain,.25,3.1),i.connect(s).connect(r).connect(a),n.send(a,.84,0);let l=n.filter("bp",900,.8),o=n.gain(.04);n.sway(o.gain,.035,.13),i.connect(l).connect(o),n.send(o,.85,0),n.every(.8,c=>{let h=Math.pow(t.next(),2.4);return n.object("ember",c,{gain:.04+.3*h,rate:t.range(.7,1.25),pan:t.range(-.3,.3),dry:.7,wet:.35,soften:4200}),c+(t.next()<.35?t.range(.05,.3):t.range(.7,3.4))}),Va(n,[{kind:"dove",pitch:488,pan:-.7,near:.003,far:.028,air:1100,first:14,gap:[18,30]}])},hall(n,t){let e=n.noise("brown",.8),i=n.filter("lp",210,.6),s=n.gain(.13);n.sway(s.gain,.03,8),e.connect(i).connect(s),n.send(s,1,0),[[104,12,.34],[156,15,.32],[233,17,.26]].forEach(([r,a,l])=>{let o=n.filter("bp",r,a),c=n.gain(l);n.sway(c.gain,l*.4,7),e.connect(o).connect(c),n.send(c,.61,0)}),Ac(n,{level:.37,slits:[[290,3,1,-.2],[470,5,.6,.25]],slow:3.6}),n.every(4.2,r=>{let a=t.next()<.38;return n.object(a?"creak":"wood",r,{gain:a?t.range(.06,.12):t.range(.2,.5),rate:t.range(.72,1.02),pan:t.range(-.7,.7),dry:.3,wet:.85,soften:2400}),r+t.range(5,13)})},threshold(n,t){let e=n.noise("brown",.7),i=n.filter("lp",240,.5),s=n.gain(.12);s.gain.setValueAtTime(.12,n.at),s.gain.linearRampToValueAtTime(.03,n.at+24),e.connect(i).connect(s),n.send(s,1,0);let r=146.83;[[1,1,.62,0],[2,1.5,.62,-.35],[3,2,.5,.45],[4,3,.28,-.7],[5,4,.2,.8],[6,5,.14,-.95],[8,6,.09,1]].forEach(([a,l,o,c],h)=>{let u=n.tone(r*a),d=n.gain(o*.024),f=n.pan(0);u.frequency.setValueAtTime(r*a,n.at),u.frequency.exponentialRampToValueAtTime(r*l*t.range(.997,1.003),n.at+20+h),f.pan&&(f.pan.setValueAtTime(0,n.at),f.pan.linearRampToValueAtTime(c,n.at+22)),n.sway(d.gain,o*.015,2.4+h*.45),u.connect(d).connect(f),n.send(f,.42,.8)}),n.every(2.5,a=>(n.object("tile",a,{gain:t.range(.05,.13),rate:t.range(.8,1.25),pan:t.range(-.9,.9),dry:.2,wet:.9,soften:2200}),a+t.range(2.2,6)))},islands(n,t){let e=n.gain(.03),i=n.gain(0);[[146.8,.72,e],[146.9,.12,e],[220.1,.5,e],[293.8,.18,i],[440.1,.07,i]].forEach(([f,m,v])=>{let g=n.tone(f),p=n.gain(m*.0085);g.connect(p).connect(v)}),n.send(e,.9,0),n.send(i,.94,0);let s=n.noise("pink",.6),r=n.filter("bp",340,.8),a=n.gain(0);s.connect(r).connect(a),n.send(a,.7,0);let l=f=>{for(let[m,v,g,p]of[[e.gain,1,1.35,1.75],[i.gain,1,1.9,1.2],[a.gain,.016,1.6,1.3]])m.setTargetAtTime(v,f,g),m.setTargetAtTime(m===e.gain?.02:0,f+Qe.in+Qe.hold,p)},o=f=>n.engine.wallClock()+f,c=f=>{let m=o(f)%Qe.period;return f+(m<.05?0:Qe.period-m)},h={next:c(n.at),fire:f=>(l(f),c(f+1)),realign:c};n.voices.push(h);let u=o(n.at)%Qe.period;u<Qe.in+Qe.hold-.5&&(e.gain.setTargetAtTime(1,n.at,1.35),e.gain.setTargetAtTime(.02,n.at+Qe.in+Qe.hold-u,1.75));let d=f=>{for(let m of[e.gain,i.gain,a.gain])m.cancelScheduledValues(f)};n.wake=f=>{d(f),e.gain.setTargetAtTime(.02,f,1),h.next=c(f+.1)},n.syncBreath=f=>{d(f),l(f),h.next=c(f+Qe.period-.6),h.next<f+Qe.period-.5&&(h.next+=Qe.period)},n.every(17,f=>(n.object("water",f,{gain:t.range(.05,.1),rate:t.range(1.1,1.5),pan:t.range(-.7,.7),dry:.05,wet:.9,soften:1800}),f+t.range(24,46)))},silence(n){let t=(o,c,h,u)=>{o.setValueAtTime(0,n.at),o.setValueAtTime(0,n.at+h),o.linearRampToValueAtTime(c,n.at+u)},e=n.noise("brown",.93),i=n.filter("lp",420,.5),s=n.gain(0);t(s.gain,.05,12,27),e.connect(i).connect(s),n.send(s,1,0);let r=n.noise("pink"),a=n.filter("bp",380,3),l=n.gain(0);t(l.gain,.1,15,30),n.sway(a.detune,380,5),r.connect(a).connect(l),n.send(l,.78,0),Va(n,[{kind:"dove",pitch:500,pan:.5,near:.004,far:.036,air:1200,first:21,gap:[14,22]}])},leave(n){Tc(n,.085,700),Ac(n,{level:.6,slits:[[420,3,1,-.35],[760,4.6,.7,.4]],slow:3});let t=n.noise("pink",1.12),e=n.filter("hp",1700,.6),i=n.filter("lp",6200,.5),s=n.gain(.03),r=n.pan(.25);n.sway(s.gain,.17,1.8,"gust"),n.sway(r.pan,.35,6),t.connect(e).connect(i).connect(s).connect(r),n.send(r,.85,0),Va(n,[{kind:"bulbul",pitch:2420,pan:-.4,near:.04,far:.085,air:5600,first:2.2,gap:[4,8.5]},{kind:"bulbul",pitch:2700,pan:.5,near:.02,far:.07,air:4800,first:5.1,gap:[6,12]},{kind:"whiteEye",pitch:4300,pan:.15,near:.012,far:.03,air:6500,first:8.3,gap:[7,14]},{kind:"dove",pitch:512,pan:.7,near:.014,far:.06,air:1700,first:11.5,gap:[13,22]}])}}});var Mr,Td,Ed,Cd,af,Ax,Tx,of=Ve(()=>{os(),An(),Mr=[72e3,22e3,9e3],Td={stream:[0,0,0,0],spread:0,center:[0,0,0],scale:[1,1,1],amp:.12,size:1,k:1,focus:12,blur:1,moon:0,occ:0,ring:[0,0,0,0],ringK:0,streamK:1,lead:.1,tick:null},Ed=`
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
}`,Cd=`
precision highp float; varying float vA, vSoft, vHue, vTone; uniform float uMoon, uOcc;
void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float core = exp(-d * d * 4.2) - 0.015, disc = smoothstep(1.0, 0.70, d) * (0.55 + 0.45 * d * d);
  float a = clamp(mix(core, disc * 0.55, smoothstep(0.55, 0.98, vSoft)) * vA, 0.0, 1.0);
  vec3 warm = mix(vec3(1.0, 0.925, 0.80), vec3(0.90, 0.68, 0.38), smoothstep(0.45, 0.95, vHue)), moon = mix(vec3(0.74, 0.82, 1.0), vec3(1.0, 0.94, 0.84), smoothstep(0.62, 0.9, vTone));
  gl_FragColor = vec4(mix(warm, moon, uMoon) * a, a * uOcc); }`,af=class{constructor(n){this.tier=n,this.max=Mr[n],this.scene=new Ni,this.forms={},this.time=0,this.E=1,this.fade=1,this.pending=null,this.queue=null,this.calm=0,this._calm=0,this.k=1,this.text=[0,0],this._text=[0,0],this.mouse=[0,0],this._mouse=[0,0],this.stir=0,this.push=0,this.idle=9,this.still=!1,this.water=null;let t=this.max,e=qn(20261225),i=new Uint16Array(t*4);for(let l=0;l<t*4;l++)i[l]=e()*65535;let s=(...l)=>({value:l.length>1?new Kv[`Vector${l.length}`](...l):l[0]});this.U={uT:s(0),uE:s(1),uByY:s(0),uArc:s(1),uAmpA:s(.1),uAmpB:s(.1),uSpA:s(0),uSpB:s(0),uSkA:s(1),uSkB:s(1),uLdA:s(.1),uLdB:s(.1),uSize:s(1),uPx:s(1),uFocus:s(12),uBlur:s(1),uK:s(1),uBreath:s(0),uPush:s(0),uStill:s(0),uRingK:s(0),uMoon:s(0),uOcc:s(0),uYr:s(10,0),uText:s(0,0),uCA:s(0,0,0),uCB:s(0,0,0),uGA:s(1,1,1),uGB:s(1,1,1),uRay:s(0,0,-1),uSA:s(0,0,0,0),uSB:s(0,0,0,0),uRing:s(0,0,0,0),uWater:s(0,0,0,1)};let r=this.geo=new Ee;r.setAttribute("aR",new de(i,4,!0)),r.setDrawRange(0,t);let a=(l,o)=>{let c=new ur(r,new je({uniforms:this.U,vertexShader:Ed,fragmentShader:Cd,defines:l,transparent:!0,depthWrite:!1,depthTest:o,blending:rc,blendSrc:ac,blendDst:ar,blendEquation:ii,toneMapped:!1}));return c.frustumCulled=!1,this.scene.add(c),c};this.main=a({},!0),this.refl=a({WATER:1},!1),this.refl.visible=!1,this.geo_={},this.add("none"),this.set("none")}get count(){return this.geo.drawRange.count}add(n,t={},e){let i=null,s=()=>new de(xh(n,this.max,this.geo_,e)||new Float32Array(this.max*4),4),r=this.forms[n],a=this.forms[n]={...Td,...t,name:n,get attr(){return i??(i=s())}};return r&&(this.A===r&&(this.A=a,this.geo.setAttribute("aA",a.attr)),this.B===r&&(this.B=a,this.geo.setAttribute("aB",a.attr))),a}has(n){return!!this.forms[n]}set(n){let t=this.forms[n];t&&(this.A=this.B=t,this.E=1,this.run=null,this.pending=null,this.geo.setAttribute("aA",t.attr),this.geo.setAttribute("aB",t.attr))}to(n,t=6,{byY:e=null,arc:i=1}={}){let s=this.forms[n];if(!(!s||this.B===s&&!this.pending)){if(this.still||this.E<.97){this.pending=s;return}this.A=this.B,this.B=s,this.geo.setAttribute("aA",this.A.attr),this.geo.setAttribute("aB",s.attr),this.E=0,this.run={dur:t},this.pending=null,this.U.uArc.value=i,this.U.uByY.value=e?1:0,e&&this.U.uYr.value.set(...e)}}lower(){return this.tier>=2||this.count<=Mr[2]?!1:(this.tier++,this.geo.setDrawRange(0,Math.min(this.max,Mr[this.tier])),!0)}point(n,t){this.mouse=[n,t],this.stir=1,this.idle=0}settle(n){this.time=n,this._text=[...this.text],this._calm=this.calm,this.fade=this.pending?0:1}update(n,t){let e=this.U,i=u=>1-Math.exp(-n*u);this._calm+=(this.calm-this._calm)*i(1.2);let s=1-.58*this._calm;if(this.still||(this.time+=n*s),this.run&&this.E<1&&(this.E=Math.min(1,this.E+n/this.run.dur*(1-.3*this._calm))),this.pending){if(this.fade=Math.max(0,this.fade-n*1.8),this.fade<=0){let u=this.pending;this.set(u.name)}}else this.fade=Math.min(1,this.fade+n*.7);for(let u=0;u<2;u++)this._text[u]+=(this.text[u]-this._text[u])*i(1.6),this._mouse[u]+=(this.mouse[u]-this._mouse[u])*i(5);this.idle+=n,this.idle>.35&&(this.stir=0),this.push+=(this.stir-this.push)*i(this.stir?3:.8);let r=this.A,a=this.B,l=this.E;for(let u of r===a?[a]:[r,a])u.tick&&u.tick(u,this.time,t);let o=u=>xt(r[u],a[u],l);e.uT.value=this.time,e.uE.value=l,e.uAmpA.value=r.amp,e.uAmpB.value=a.amp,e.uSpA.value=r.spread,e.uSpB.value=a.spread,e.uSkA.value=r.streamK,e.uSkB.value=a.streamK,e.uLdA.value=r.lead,e.uLdB.value=a.lead,e.uSA.value.set(...r.stream),e.uSB.value.set(...a.stream),e.uCA.value.set(...r.center),e.uCB.value.set(...a.center),e.uGA.value.set(...r.scale),e.uGB.value.set(...a.scale),e.uSize.value=o("size"),e.uFocus.value=o("focus"),e.uBlur.value=o("blur"),e.uMoon.value=o("moon"),e.uOcc.value=o("occ");let c=a.ringK?a:r;e.uRing.value.set(...c.ring),e.uRingK.value=o("ringK"),e.uK.value=o("k")*this.k*this.fade*(1-.5*this._calm)*Math.pow(Mr[0]/this.count,.22),e.uPx.value=t.r.getPixelRatio()*Ie(t.h/760,.85,1.5),e.uText.value.set(...this._text),e.uStill.value=this.still?1:0;let h=t.time%12/12;e.uBreath.value=this.still?0:(.5-.5*Math.cos(h*6.2832))*Math.min(1,this.idle/4),e.uPush.value=this.still?0:this.push*(1-.6*this._calm),this.push>.01&&e.uRay.value.set(this._mouse[0],this._mouse[1],.5).unproject(t.cam).sub(t.cam.position).normalize(),this.refl.visible=!!this.water,this.water&&e.uWater.value.set(...this.water),this.main.visible=e.uK.value>.003}render(n,t){if(!this.main.visible)return;let e=n.autoClear;n.autoClear=!1,n.render(this.scene,t),n.autoClear=e}},Ax=[.42,.78,.46],Tx=n=>Math.sqrt(-2*Math.log(1-n()*.9999))*Math.cos(6.28319*n())}),lf={};Ir(lf,{Stage:()=>cf,ease:()=>Os});var Os,Rd,Pd,cf,Ex=Ve(()=>{os(),An(),Lr(),of(),Os={io:n=>n*n*(3-2*n),io2:n=>n*n*n*(n*(n*6-15)+10),out:n=>1-Math.pow(1-n,3),in:n=>n*n,lin:n=>n},Rd=(n,t)=>{let e=n.land||n,i=n.port||e;return{p:e.p.map((s,r)=>xt(i.p[r],s,t)),t:e.t.map((s,r)=>xt(i.t[r],s,t)),fov:xt(i.fov,e.fov,t)}},Pd=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s),cf=class{constructor(n,{reduced:t=!1,coarse:e=!1,onLost:i}={}){this.canvas=n,this.reduced=t,this.coarse=e,this.r=new Ea({canvas:n,antialias:!0,powerPreference:"default",alpha:!1}),this.r.debug.checkShaderErrors=!1,this.r.toneMapping=oc,this.r.toneMappingExposure=.84,this.r.setClearColor(657936,1),this.r.info.autoReset=!1,this.maxDpr=e?1.5:2,this.quality=1,this.cam=new Je(40,1,.08,260),this.time=0,this.speed=1,this.frozen=!1,this.noRender=!1,this.tweens=new Set,this.look={yaw:0,pitch:0,ty:0,tp:0},this.walkState=null,this.keys=null,this.s=0,this.bob=0,this.sway=1,this.held=!1,this.world=null,this.slow=0,this.count=0;let s=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||8;this.motes=new af(e?s<=4&&r<=3?2:1:s<=2&&r<=4?1:0),this.motes.still=t,this.orbit=null,this._loop=this._loop.bind(this),addEventListener("resize",()=>this.resize()),n.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,i&&i()}),n.addEventListener("webglcontextrestored",()=>{this.lost=!1}),document.addEventListener("visibilitychange",()=>{this.last=0,this._kick()}),this.resize(),this._kick()}get aspect(){return this.w/this.h}get wide(){return Ie((this.aspect-.5)/1.1,0,1)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.maxDpr)*this.quality),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.world&&this.world.layout&&this.world.layout(this),this.frozen&&this.render()}_kick(){!this.raf&&!this.frozen&&document.visibilityState!=="hidden"&&(this.raf=requestAnimationFrame(this._loop))}_loop(n){if(this.raf=0,document.visibilityState==="hidden"||this.frozen)return;let t=this.last?(n-this.last)/1e3:.016;this.last=n,this.step(Math.min(t,.1)*this.speed),!this.lost&&!this.noRender&&(this.render(),this._adapt(t)),this._kick()}_adapt(n){if(!(this.speed!==1||++this.count<40)&&(this.slow=this.slow*.94+n*.06,this.slow>.042&&this.quality>.5)){if(this.motes.lower()){this.slow=.03,this.count=0;return}this.quality=Math.max(.5,this.quality*.82),this.slow=.03,this.count=0,this.resize()}}step(n){this.time+=n;for(let t of[...this.tweens]){t.t+=n;let e=Ie(t.t/t.d,0,1);t.fn(t.e(e),e),e>=1&&(this.tweens.delete(t),t.ok())}this._walk(n),this._camera(n),this.world&&this.world.update(n,this.time,this),this.motes.update(n,this)}render(){this.world&&(this.r.info.reset(),this.r.render(this.world.scene,this.cam),this.motes.render(this.r,this.cam))}tween(n,t,e=Os.io){return new Promise(i=>{this.tweens.add({t:0,d:Math.max(.001,n),fn:t,e,ok:i})})}wait(n){return this.tween(n,()=>{},Os.lin)}finishTweens(){for(let n of[...this.tweens])this.tweens.delete(n),n.fn(1,1),n.ok()}setWorld(n){if(this.world&&this.world!==n){let t=this.world;this.world=null,t.dispose?t.dispose():Gs(t.scene)}this.world=n,n&&n.layout&&n.layout(this)}place(n){this.keys=[n,n],this.s=0,this.walkState=null,this._camera(0)}walk(n,t,{bob:e=1,onStep:i}={}){if(this.walkState){let r=this.walkState;this.walkState=null,r.ok()}let s=this.keys?this.keys[this.keys.length-1]:n[0];return this.reduced?this.cut(()=>this.place(n[n.length-1])):(this.keys=[s,...n],this.s=0,this.look.ty*=.2,this.look.tp*=.2,new Promise(r=>{this.walkState={dur:t,auto:!0,v:0,ok:r,bob:e,onStep:i,d:0}}))}hold(n){let t=this.walkState;this.held=n,t&&(t.auto=n?!1:t.auto)}resume(){this.walkState&&(this.walkState.auto=!0)}get walking(){return!!this.walkState}async cut(n){let t=this.canvas;t.classList.add("cut"),await this.wait(.7),n(),this.world&&this.world.update(0,this.time,this),t.classList.remove("cut"),await this.wait(.7)}_walk(n){let t=this.walkState;if(!t)return;let e=t.auto||this.held?1:0;t.v+=(e-t.v)*Math.min(1,n*2.2),this.s=Math.min(1,this.s+n/t.dur*t.v);let i=Os.io(this.s),s=Math.min(1,6*this.s*(1-this.s)*1.2)*t.v;t.d+=n*s,this.bob=this.reduced?0:t.bob*s,this.phase=t.d*Math.PI*2*.92;let r=Math.floor(t.d*1.84);r!==t.n&&t.d>.2&&(t.n=r,t.onStep&&t.onStep(r)),this.e=i,this.s>=1&&(this.walkState=null,this.bob=0,this.keys=[this.keys[this.keys.length-1],this.keys[this.keys.length-1]],this.s=0,t.ok())}pose(){let n=this.keys.map(h=>Rd(h,this.wide)),t=n.length-1,e=Os.io(this.s)*t,i=Math.min(t-1,Math.floor(e)),s=e-i,r=n[Math.max(0,i-1)],a=n[i],l=n[i+1],o=n[Math.min(t,i+2)],c=h=>[0,1,2].map(u=>Pd(h(r)[u],h(a)[u],h(l)[u],h(o)[u],s));return{p:t>1?c(h=>h.p):a.p.map((h,u)=>xt(h,l.p[u],s)),t:t>1?c(h=>h.t):a.t.map((h,u)=>xt(h,l.t[u],s)),fov:xt(a.fov,l.fov,s)}}circle(n){this.orbit=n?{c:n,y:0,p:0,ty:0,tp:0,t:0}:null,this.look.ty=this.look.tp=0}uncircle(n=4){let t=this.orbit;if(!t)return Promise.resolve();let e=t.y,i=t.p;return t.end=!0,this.tween(this.reduced?.01:n,s=>{t.y=e*(1-s),t.p=i*(1-s)}).then(()=>{this.orbit===t&&(this.orbit=null)})}turn(n,t){let e=this.orbit;if(e&&!e.end){e.ty=Ie(e.ty-n*1.5,-1.45,1.45),e.tp=Ie(e.tp-t*.8,-.03,.55),e.t=0;return}let i=this.world&&this.world.lookLimit||[.61,.26];this.look.ty=Ie(this.look.ty+n,-i[0],i[0]),this.look.tp=Ie(this.look.tp+t,-i[1],i[1])}_camera(n){if(!this.keys)return;let t=this.pose(),e=this.look,i=this.orbit;i&&this._orbit(t,i,n);let s=this.cam,r=Math.min(1,n*5);this.walkState&&(e.ty*=1-Math.min(1,n*.5),e.tp*=1-Math.min(1,n*.5)),e.yaw+=(e.ty-e.yaw)*(n?r:1),e.pitch+=(e.tp-e.pitch)*(n?r:1);let a=this.time,l=this.reduced?0:this.sway,o=Math.sin(a*.31)*.012*l,c=Math.sin(a*.52)*.01*l,h=this.bob||0;s.position.set(t.p[0]+o+Math.sin((this.phase||0)*.5)*.018*h,t.p[1]+c+(Math.abs(Math.sin((this.phase||0)*.5))-.5)*.045*h+(this.lift||0),t.p[2]);let u=t.t[0]-t.p[0],d=t.t[1]-t.p[1],f=t.t[2]-t.p[2],m=Math.atan2(u,-f)+e.yaw+Math.sin(a*.17)*.0025*l,v=Math.atan2(d,Math.hypot(u,f))+e.pitch,g=Math.cos(v);s.lookAt(s.position.x+Math.sin(m)*g,s.position.y+Math.sin(v),s.position.z-Math.cos(m)*g),Math.abs(s.fov-t.fov)>.001&&(s.fov=t.fov,s.updateProjectionMatrix()),s.updateMatrixWorld()}_orbit(n,t,e){if(!t.end){let u=1-Math.exp(-e*2.4);t.t+=e,t.t>3&&!this.reduced&&(t.ty=Ie(t.ty+e*.022*Math.sign(t.dir||(t.dir=1)),-1.45,1.45)),Math.abs(t.ty)>.95&&t.t>3&&(t.dir=-Math.sign(t.ty)),t.y+=(t.ty-t.y)*u,t.p+=(t.tp-t.p)*u}let i=n.p[0]-t.c[0],s=n.p[2]-t.c[2],r=Math.cos(t.y),a=Math.sin(t.y),l=Math.hypot(i,s),o=Math.cos(t.p);n.p=[t.c[0]+(i*r+s*a)*o,n.p[1]+l*Math.sin(t.p),t.c[2]+(s*r-i*a)*o];let c=n.t[0]-t.c[0],h=n.t[2]-t.c[2];n.t=[t.c[0]+c*r+h*a,n.t[1],t.c[2]+h*r-c*a]}project(n,t,e){let i=new Z(n,t,e).project(this.cam);return{x:(i.x*.5+.5)*this.w,y:(.5-i.y*.5)*this.h,front:i.z<1}}}});function no(n,{r:t=4,depth:e=5,seed:i=1,sx:s=1,sz:r=1}){let a=qn(i),l=Array.from({length:6},()=>[a()*6.28,.5+a()]),o=c=>1+.055*Math.sin(c*2+l[0][0])+.045*Math.sin(c*3+l[1][0])+.03*Math.sin(c*5+l[2][0])+.02*Math.sin(c*9+l[3][0]);n.grid(44,9,(c,h)=>{let u=-c*6.28319,d=t*(1-h)*o(u);return[Math.cos(u)*d*s,.05*Math.sin(u*3+h*7)*(1-h)-.09*Math.pow(1-h,8),Math.sin(u)*d*r]},jc,{closeU:!0}),n.grid(44,12,(c,h)=>{let u=-c*6.28319,d=1-h,f=Math.pow(1-Math.pow(d,1.25),.72),m=1+.09*Math.sin(d*17+2.2*Math.sin(u*2+l[4][0]))+.08*Math.sin(u*6+d*5+l[5][0]),v=t*o(u)*f*xt(1,m,Math.min(1,d*6))+(d===1?.02:0);return[Math.cos(u)*v*s+d*d*.5,-.09-e*d,Math.sin(u)*v*r]},(c,h)=>pn(Qc,xt(.6,1.25,h)),{closeU:!0})}function Cx(){let n=new Oi;no(n,{r:4.3,depth:5.2,seed:5});let t=10;for(let i=0;i<t;i++){let s=i/t*6.28319;n.at({x:Math.cos(s)*1.75,z:Math.sin(s)*1.75,ry:-s+Math.PI/2},()=>{n.box({w:1.06,h:.42,d:.42,c:.05,col:Bt.granite,seg:.4})})}let e=ix(n,{s:1.22,seed:12,col:pn(Bt.wood,1.25),spread:1.05});return{id:"heal",geo:n,tips:e,lights:[{type:2,p:[0,5,.6],a:[2.2,0,0],col:[3,2.6,1.95]},{type:2,p:[0,3,3],a:[1.1,0,0],col:[1.3,1.1,.84]}],soft:.26}}function Rx(){let n=new Oi;no(n,{r:4.4,depth:4.6,seed:9,sx:1.05,sz:.98});let t=26,e=2.95;for(let r=0;r<t;r++){let a=r/t*6.28319;n.at({x:Math.cos(a)*e,z:Math.sin(a)*e,ry:-a+Math.PI/2},()=>n.box({w:e*6.28/t*1.02,h:.34,d:.46,c:.035,col:pn(Bt.granite,r%2?1:.93),seg:.4}))}let i=9,s=null;for(let r=0;r<i;r++){let a=Math.PI*(1.02+.96*(r/(i-1))),l=Math.cos(a)*3.55,o=Math.sin(a)*3.55;if(n.at({x:l,z:o,ry:-a+Math.PI/2},()=>{n.box({w:.24,h:1.02,d:.24,c:.03,col:Bt.granite,seg:.4}),n.lathe({y:1.02,n:12,col:Bt.granite,prof:[[.07,0],[.1,.05],[.13,.12],[.11,.2],[.04,.28],[.001,.3]]})}),s)for(let[c,h,u]of[[.72,.12,.14],[.24,.36,.09]]){let d=l-s[0],f=o-s[1],m=Math.hypot(d,f);n.at({x:(l+s[0])/2,z:(o+s[1])/2,ry:-Math.atan2(f,d)},()=>n.box({y:c,w:m-.2,h,d:u,c:.025,col:pn(Bt.granite,.95),seg:.5}))}s=[l,o]}return{id:"memory",geo:n,water:{r:2.76,y:.22},lights:[{type:1,p:[0,.3,0],a:[0,0,1.9],b:[1.9,0,0],col:[.75,1,1.5]}]}}function Px(){let n=new Oi;no(n,{r:2.9,depth:4.4,seed:14});let[t,,e]=rs.stone;n.at({x:t,z:e},()=>{n.grid(18,8,(s,r)=>{let a=-s*6.28319,l=.56*Math.pow(Math.sin(xt(.5,.86,r)*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7));return[Math.cos(a)*l*1.1,r*.86,Math.sin(a)*l*.9]},Bt.granite,{closeU:!0}),n.grid(18,2,(s,r)=>{let a=-s*6.28319,l=.56*Math.pow(Math.sin(.86*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7))*(1-r);return[Math.cos(a)*l*1.1,.86+.012*r,Math.sin(a)*l*.9]},pn(Bt.granite,1.08),{closeU:!0})});let i=qn(4);for(let s=0;s<rs.path;s++){let[r,a]=rs.at(s),l=.46+i()*.08;n.at({x:r,y:-.12,z:a,ry:i()*3},()=>{n.prism({r0:l*.78,r1:l,h:.16,n:7,col:jc,seg:.3}),n.at({rx:Math.PI},()=>n.prism({r0:l*.78,r1:.02,h:.35,n:7,col:Qc,seg:.5,cap:!1}))})}return{id:"future",geo:n,lights:[{type:2,p:[t,rs.lampY,e],a:[.13,0,0],col:[1.5,1.05,.62]},{type:2,p:[0,1,3.2],a:[.2,0,0],col:[.16,.11,.065]}]}}function Ix(){let n=new Oi;no(n,{r:4.2,depth:5,seed:23}),n.prism({r0:2.5,r1:2.42,h:.2,n:8,col:Bt.graniteDark,seg:.4}),n.prism({y:.2,r0:2.2,r1:2.14,h:.18,n:8,col:Bt.granite,seg:.35}),n.at({s:.44},()=>{let t={cx:0,w:3.7,ridgeY:8.6,eaveY:6.7,zr:0,ze:3.6,zb:-3.6,lift:1.05,tail:1.5};tx(n,t,{tiles:8,pitch:.34,r:.11,seed:3,rafters:!1}),ex(n,t),n.box({y:6.35,z:2.3,w:6,h:.32,d:.26,c:.04,col:Bt.wood,seg:.9}),n.box({y:6.35,z:-2.3,w:6,h:.32,d:.26,col:Bt.wood,seg:.9});for(let e of[-1,1]){n.box({x:e*2.6,y:6.4,z:0,w:.26,h:.32,d:5,c:.04,col:Bt.wood,seg:.9});for(let i of[-1,1])nx(n,e*2.6,i*2.3,.86,5.5,.2,pn(Bt.granite,.9))}n.box({y:6.5,z:0,w:5.6,h:.36,d:.3,c:.04,col:Bt.wood,seg:.9})}),n.lathe({y:1.12,n:32,col:Bt.bronze,gloss:.5,prof:[[.5,0],[.62,0],[.625,.05],[.585,.12],[.555,.35],[.53,.7],[.5,.98],[.42,1.16],[.24,1.27],[.001,1.3]]}),n.lathe({y:1.12,n:32,col:pn(Bt.bronze,.55),prof:[[.001,1.2],[.4,1.08],[.5,.4],[.52,0]]});for(let t of[.3,.62,.92])n.lathe({y:1.12+t,n:32,col:Bt.bronze,gloss:.6,prof:[[xt(.56,.5,t),0],[xt(.585,.525,t),.012],[xt(.557,.497,t),.024]]});return n.tube(10,6,t=>{let e=t*Math.PI;return[Math.cos(e)*.12,2.4+Math.sin(e)*.2,0]},()=>.032,Bt.bronze,.5),{id:"together",geo:n,lights:[{type:2,p:[0,.98,0],a:[.35,0,0],col:[1.5,1.3,1]},{type:2,p:[0,1,2.6],a:[.5,0,0],col:[.35,.3,.23]}]}}var jc,Qc,rs,Lx,hf=Ve(()=>{An(),as(),ja(),jc=Ce(9078673),Qc=Ce(5591903),rs={stone:[0,0,-1.3],lampY:1.16,path:12,at:n=>[-.032*n*n,3.35+n*1.08]},Lx=()=>[Cx(),Rx(),Px(),Ix()]});function Dx(n,t,e,i){n.add("gate",{amp:.16,stream:[.25,-.35,8.8,.05],spread:2.3,center:[0,0,0],focus:7,size:.95,occ:.42,blur:.85,k:.74,tick:s=>{let r=1-Math.cos(i.door*1.5);s.scale=[Math.max(.01,r),1,0],s.streamK=Ie(i.door*3,0,1)*(.55+.45*i.bloom)}}),n.add("court",{amp:.16,stream:[.1,2.5,-.7,.045],spread:1.15,lead:.42,focus:3.2,size:.46,occ:.3,blur:.9,k:.85,tick:s=>{s.streamK=Ie(i.smoke,0,1)}}),n.add("drift",{amp:.32,focus:9,size:.75,occ:.3,k:.95})}function Ux(n,t,e,i,s){let r=uf(t);return r?(n.add("word",{amp:.006,focus:2.9,size:.14,blur:.35,occ:.25,k:.9},{bitmap:r,x:e.x,y:e.y,z:e.z,w:i,h:s}),!0):!1}function uf(n){let t=n.getContext("2d").getImageData(0,0,n.width,n.height);for(let e=3;e<t.data.length;e+=8)if(t.data[e]>120)return t;return null}function Nx(n,t,e){n.add("gateCloud",{tick:i=>{i.k=xt(.55,2.4,e.haze),i.occ=xt(.5,.05,e.haze)},amp:.02,focus:17,size:1.7,blur:.9,occ:.12,k:2.4,moon:.25})}function zx(n,t,e,i,s,r,a){n.add("shaft",{amp:.1,stream:[-r.x*e*.42,-r.y*e*.42,-r.z*e*.42,.02],spread:.14,focus:5.4,size:.62,blur:2.4,k:.5,tick:l=>{l.k=.22+.7*a.light,l.streamK=a.light}}),n.add("seat",{amp:.018,focus:5.6,size:.33,blur:.9,k:.8})}function Fx(n){n.add("temple",{amp:.03,focus:24,size:1.9,blur:.4,k:2.1,moon:.12})}function kx(n,t,e,i){n.geo_.islands=e;let s=(l,o)=>[e[l][0]+o[0]*e[l][3],e[l][1]+o[1]*e[l][3],e[l][2]+o[2]*e[l][3]],r={heal:"heal",memory:"memory",future:"future",together:"together"},a=e;n.add("stars",{amp:.5,focus:26,size:1.6,blur:1.7,k:1.5,moon:.62}),n.add("isles",{amp:.045,focus:21,size:1.25,blur:1.3,k:1,moon:.45,tick:l=>{l.k=xt(1.7,1,i.islands)}});{let l=s("heal",[0,3.9,0]),o=e.heal[3];n.add("heal",{amp:.055,stream:[.45*o,-4.3*o,.35*o,.026],spread:.9,center:l,focus:10.2,size:1.05,blur:1.2,moon:.1,tick:(c,h)=>{let u=i.breathOn?i.breath:.32+.12*Math.sin(h*.52),d=.95+.11*u;c.scale=[d,d,d],c.k=.7+1.05*u}})}n.add("memory",{amp:.16,focus:6,size:.55,blur:1.2,k:.9,moon:.7});{let[l,,o]=rs.stone,c=[l,.875,o];n.add("future",{amp:.02,stream:[.15,1.3,.1,.03],spread:.75,lead:.35,focus:4.5,size:.33,blur:.9,k:.8,moon:.08,tick:(h,u,d)=>{let f=s(r.future,c),m=d?Math.hypot(d.cam.position.x-f[0],d.cam.position.y-f[1],d.cam.position.z-f[2]):4;h.focus=Ie(m,2,20),h.size=xt(.3,.95,Ie((m-3)/11,0,1))}})}{let l=s("together",[0,.4,0]),o=e.together[3];n.add("together",{amp:.045,focus:7.4,size:.66,blur:1.1,moon:.22,ringK:1,ring:[l[0],l[1],l[2],0],tick:c=>{let h=i.bt||{k:0,phase:"in",t:0},u=h.phase==="in"?h.t:h.phase==="hold"?4+h.t:6+h.t;c.ring[3]=o*(.4+u*.56),c.ringK=1.25*(1-u/13),c.k=.85+.75*h.k}})}}function Ox(n,t,e,i,s,r){let a=uf(t);if(!a)return!1;let l={bitmap:a,w:s,h:r,waterY:i};return n.add("ink",{amp:.008,focus:6,size:.27,blur:.5,k:.95,moon:.55},l),n.add("sunk",{amp:.13,focus:7.5,size:.42,blur:1,k:.9,moon:.85},l),!0}var Bx,Id,Ld,Vx,Hx,th=Ve(()=>{of(),An(),as(),Qa(),ja(),hf(),to(),Bx=(n,t,e)=>t+(e-t)*n(),Id=(n,t,e)=>t+(e-t)*Math.pow(n(),3),Ld=6.28319,Vx=en.F,Hx=(n,t=1)=>{let e=n()*Ld,i=9+34*Math.sqrt(n());return[Math.cos(e)*i,-9+30*n(),-22+Math.sin(e)*i,Id(n,.06,.75)*t]}}),df={};Ir(df,{CAMS:()=>eh,createPrecinct:()=>Gx});async function Gx(n,t,{mood:e="dawn",world:i=!1}={}){let s=Zc("dawn"),r=new Ni,a=await zr("precinct"),l={max:a.front.max,parts:[]};n.motes.geo_.precinct=a.front,a.leaves=a.meta.leaves,s.uLMax.value.set(...l.max);let o={door:0,bloom:0,smoke:0,light:0,morning:0,settle:0,haze:0},c={uDoorDir:{value:new Z(.05,.27,-1).normalize()},uDoorCol:{value:new Z(1.5,1.12,.76)},uDoorBox:{value:new ue(jt.base+.26,jt.base+jt.doorH,0,0)},uDoorGap:{value:0}},h={uMirror:{value:null},uMirrorBox:{value:new ue(24,0,12,3.4)},uMirrorOn:{value:1}},u={uMirror:{value:null},uMirrorBox:{value:new ue(13,Sn.y,14,-26.5)},uMirrorOn:{value:1}},d={front:pi(a.front),back:pi(a.back)},f=Hs(s,{defines:{MIRROR:1,DOOR:1},uniforms:{...h,...c}}),m=Hs(s,{defines:{MIRROR:1},uniforms:{...u}}),v=new Xt(d.front,f),g=new Xt(d.back,m);r.add($c(s),v,g);let p=(ut,vt,Dt)=>{let _t=new Xt(pi(ut,vt),f);return _t.position.set(Dt,jt.base,0),r.add(_t),_t},M=p(a.doorL,l.parts[1],-jt.doorHalf),w=p(a.doorR,l.parts[2],jt.doorHalf),x=Ge(s,{uK:{value:1}},"attribute vec4 aTint; varying vec3 vT, vW, vN; void main(){ vT = aTint.rgb; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vT, vW, vN; uniform float uK; uniform vec3 uL0; void main(){ vec3 V = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), V), 0.0); vec3 c = vT * uL0 * (0.16 + 0.16 * f) + vT * vec3(2.1, 2.3, 1.9) * (0.18 + 0.58 * f) * uK * step(0.09, vT.r); gl_FragColor = vec4(airOf(c, vW), 1.0); ${Ue} }`),P=new Xt(pi(a.lamp),x);r.add(P);{let ut=document.createElement("canvas");ut.width=128,ut.height=384;let vt=ut.getContext("2d");vt.fillStyle="#fff",[...t.gate.plaque||"意識廟"].forEach((kt,Ut)=>Za(vt,kt,64,64+Ut*128,116));let Dt=new Oi,_t=[];for(let[kt,Ut,At]of Nc)Dt.grid(6,12,(Wt,Lt)=>{_t.push(Wt,Lt);let L=(Wt-.5)*.74,b=.21+Lt*.58,tt=.315*Math.pow(Math.sin((.17+b*.66)*Math.PI),.55);return[kt+Math.sin(L)*tt,Ut+(b-.5)*.74,At+Math.cos(L)*tt]},[1,1,1]);let Vt=pi(Dt);Vt.setAttribute("uv",new me(_t,2));let G=new ji(ut);G.anisotropy=4;let $t=Ge(s,{uTex:{value:G},uK:x.uniforms.uK},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK; uniform vec3 uL0; void main(){ float a = texture2D(uTex, vUv).a; if (a < 0.03) discard; vec3 c = vec3(0.80, 0.62, 0.36) * (uL0 * 0.30 + uK * 0.55); gl_FragColor = vec4(airOf(c, vW), a); ${Ue} }`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});r.add(new Xt(Vt,$t))}let A=Nc.map(([ut,vt,Dt])=>{let _t=vi(s,{color:13208142,size:2.1,k:.16,power:2.2});return _t.position.set(ut,vt,Dt+.4),r.add(_t),_t}),C=(ut,vt,Dt,_t=0)=>new ae().makeRotationX(_t).setPosition(ut,vt,Dt),z=jt.base+jt.colH,_=t.gate,{right:y,left:N}=_.couplet,q=Jd(s,[{text:_.plaque||"意識廟",w:2.55,h:.86,m:new ae().makeTranslation(0,z-.5,jt.colZ+.42).multiply(new ae().makeRotationX(.13)).multiply(new ae().makeTranslation(0,.52,.056))},{text:y,w:.4,h:2.44,vertical:!0,m:C(jt.colC,jt.base+2.29,jt.colZ+.3)},{text:N,w:.4,h:2.44,vertical:!0,m:C(-jt.colC,jt.base+2.29,jt.colZ+.3)}]);r.add(q);let R=$a(s,a.leaves,{per:30,size:1.05,radius:1.45,seed:6});r.add(R);let k=qn(21),Y=[];for(let ut=0;ut<9;ut++)Y.push([4.3-ut*.24+k()*.2,3.75-.05*ut+k()*.35+ut*.03,20.6+k()*.7]);let U=$a(s,Y,{per:7,size:.5,radius:.34,seed:9,soft:!0,dark:.62});r.add(U);let V=fx(s,[[-8,-.3,11,34,2.6,.42],[9,-.3,7.6,34,2.4,.42],[0,.1,-6.8,24,2.6,.25],[2,.2,-18.5,26,3.2,.5],[-3,.4,-23,28,4.2,.55]]);r.add(V);let B=new Xt(new Di(6.4,4.4,9.5),Ge(s,{...c,uK:{value:.5}},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; ${ff} uniform float uK;
    float m(vec3 p){ float t = -p.z / uDoorDir.z; vec3 h = p + uDoorDir * t; float s = 0.03 + 0.022 * t, g = uDoorGap; return smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y); }
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 lo = vec3(-3.2, 0.0, 0.03), hi = vec3(3.2, 4.4, 9.5);
      vec3 a = (lo - ro) / rd, b = (hi - ro) / rd; vec3 mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (rd.y < -1e-4) { float tf = (${jt.base.toFixed(2)} - ro.y) / rd.y; vec3 f = ro + rd * tf; if (tf > 0.0 && f.z < ${jt.baseFront.toFixed(2)} && f.z > 0.0) t1 = min(t1, tf); }
      if (t1 <= t0 || uDoorGap < 0.002) discard; float dt = (t1 - t0) / 18.0, s = 0.0;
      for (int i = 0; i < 18; i++) { vec3 p = ro + rd * (t0 + (float(i) + 0.5) * dt); float n = texture2D(uNoise, vec2(p.x * 0.10 + uTime * 0.004, p.y * 0.12 - p.z * 0.05 - uTime * 0.003)).r; s += m(p) * exp(-p.z * 0.30) * (0.35 + 1.3 * n) * dt; }
      gl_FragColor = vec4(uDoorCol * s * uK, 1.0); ${Ue} }`,{transparent:!0,depthWrite:!1,depthTest:!1,side:Be,blending:ai}));B.position.set(0,2.2,4.78),B.renderOrder=18,r.add(B);let X=new Z(bn.x,bn.y+.65+1.02+.5,bn.z),at=new Oi;at.lathe({n:6,col:Bt.redDark,prof:[[.007,0],[.007,.16]]}),at.lathe({y:.16,n:6,col:Bt.tileWarm,prof:[[.0085,0],[.0085,.35],[.001,.352]]});let ct=new Xt(pi(at),m);ct.position.set(X.x,X.y-.512,X.z),ct.visible=!1,r.add(ct);let St=vi(s,{color:16742965,size:.075,k:0,power:1.5});St.position.copy(X),r.add(St);let Ct=jd(s,{w:1.25,h:2.7});Ct.position.copy(X),Ct.visible=!1,r.add(Ct);let J=null;Dx(n.motes,a,X,o),e==="morning"&&Nx(n.motes,a,o);let ht=()=>{let ut=(_t,Vt,G,$t,kt)=>{let Ut=new on(512,256,{generateMipmaps:!0,minFilter:kn}),At=new Ui(-_t.x,_t.x,_t.y+_t.z,_t.y,G,$t);At.position.set(0,0,Vt),At.updateMatrixWorld();let Wt=r.children.map(T=>T.visible);r.children.forEach(T=>{T.visible=kt.includes(T)&&T.visible});let Lt=[s.uFogD.value,s.uFogC.value];s.uFogD.value=0,s.uFogC.value=0;let L=[h.uMirrorOn.value,u.uMirrorOn.value];h.uMirrorOn.value=u.uMirrorOn.value=0;let b=n.r,tt=b.getClearColor(new ne),F=b.getClearAlpha();return b.setClearColor(0,0),b.setRenderTarget(Ut),b.clear(),b.render(r,At),b.setRenderTarget(null),b.setClearColor(tt,F),s.uFogD.value=Lt[0],s.uFogC.value=Lt[1],h.uMirrorOn.value=L[0],u.uMirrorOn.value=L[1],r.children.forEach((T,E)=>{T.visible=Wt[E]}),Ut},vt=ut(h.uMirrorBox.value,40,30,47,[v,M,w,q,P]),Dt=ut(u.uMirrorBox.value,-10,14,45,[g]);return h.uMirror.value=vt.texture,u.uMirror.value=Dt.texture,[vt,Dt]},mt={scene:r,U:s,S:o,cams:eh,tree:a.leaves,lookLimit:[.61,.26],setMood(ut){o.morning=ut,dt()},layout(ut){let vt=ut.wide;o.thin=1-vt,dt()},update(ut,vt){s.uTime.value=vt,dt(),St.material.uniforms.uK.value=o.smoke*(.85+.15*Math.sin(vt*2.1)*Math.sin(vt*.7)),Ct.material.uniforms.uK.value=.9*Math.min(1,o.smoke*1.5),J&&(J.age+=ut,J.mesh.material.uniforms.uAge.value=J.age,J.mesh.position.y=X.y+.3+J.age*.03)},lightIncense(ut){return ct.visible=Ct.visible=!0,Ct.material.uniforms.uAge.value=0,ut.tween(3,vt=>{o.smoke=vt}),ut.tween(9,vt=>{Ct.material.uniforms.uAge.value=vt*1.25})},showWord(ut,vt){J&&(r.remove(J.mesh),Gs(J.mesh));let Dt=Qd(ut,{size:120,weight:600,maxChars:8}),_t=Math.min(.34,2/Dt.aspect*1),Vt=Ge(s,{uTex:{value:Dt.tex},uK:{value:0},uAge:{value:0}},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK, uAge; void main(){ float g = smoothstep(2.4, 5.2, uAge); vec2 n = vec2(texture2D(uNoise, vUv * vec2(0.7, 0.3) + vec2(0.0, -uAge * 0.012)).r, texture2D(uNoise, vUv * 0.5 + vec2(0.4, -uAge * 0.02)).g) - 0.5; vec2 p = vUv + n * vec2(0.10, 0.5) * (0.05 + g); float a = 0.0; for (int i = -2; i <= 2; i++) a += texture2D(uTex, p + vec2(float(i) * 0.004, 0.0) * (0.2 + g * 4.0)).a; a *= 0.2; gl_FragColor = vec4(vec3(0.97, 0.94, 0.89), a * uK * (1.0 - g)); ${Ue} }`,{transparent:!0,depthWrite:!1,depthTest:!1}),G=new Xt(new di(_t*Dt.aspect,_t),Vt);G.position.set(X.x,X.y+.3,X.z+.3),G.renderOrder=22,r.add(G),J={mesh:G,age:0};let $t=vt.cam.position,kt=Math.hypot($t.x-X.x,$t.z-X.z),Ut=vt.motes,At=Ux(Ut,Dt.canvas,{x:X.x,y:X.y+.34,z:X.z+.31},_t*Dt.aspect,_t);return Ut.forms.word&&(Ut.forms.word.focus=Math.max(1.5,kt-.3)),At&&(Ut.to("word",2.6,{arc:.35}),vt.wait(5.2).then(()=>{(Ut.B===Ut.forms.word||Ut.pending===Ut.forms.word)&&Ut.to("drift",7.5,{arc:.8})})),vt.tween(1.6,Wt=>{Vt.uniforms.uK.value=Wt})},openDoor(ut){return ut.wait(1.3).then(()=>ut.tween(2.75,vt=>{o.door=vt},vt=>vt*vt*vt*(vt*(vt*6-15)+10))),ut.wait(2.2).then(()=>ut.tween(5.5,vt=>{o.bloom=vt})),ut.wait(4.4).then(()=>(ut.tween(7,vt=>{o.settle=vt}),ut.wait(2.2)))},dispose(){Rt.forEach(ut=>ut.dispose()),Gs(r)}};function dt(){let ut=o.morning,vt=o.door*1.5,Dt=jt.doorHalf*(1-Math.cos(vt));qd(s,"dawn","morning",ut);let _t=o.haze;for(let At of[s.uZen,s.uHor,s.uSunCol])At.value.multiply(new Z(1-.945*_t,1-.93*_t,1-.875*_t));M.rotation.y=vt,w.rotation.y=-vt,c.uDoorGap.value=Dt;let Vt=Ie(Dt/jt.doorHalf,0,1),G=Math.pow(Vt,.6)*(.45+.55*o.bloom)*(1-.12*o.settle),$t=1+.55*ut+.1*o.bloom*(1-ut);s.uL0.value.set($t*.97,$t,$t*(1.05+.04*ut)),s.uL1.value.set(.9*G,.73*G,.55*G),c.uDoorCol.value.set(1.12,.93,.71).multiplyScalar((.9+.5*(1-Vt))*(1-.2*o.settle)*(1-_t)),B.visible=o.door>.001&&n.cam.position.z>.4,B.material.uniforms.uK.value=.095*(.6+.5*o.bloom)*(1-.38*o.settle)*(1-_t);let kt=o.thin||0;s.uFogD.value=(.0125-.0052*kt)*(1-.42*ut),s.uFogH.value=.36,s.uFogC.value=.0026*(1-.35*ut)*(1-.4*kt),s.uFogK.value=1,s.uFogD.value+=.32*_t*_t,s.uFogC.value+=.1*_t*_t,x.uniforms.uK.value=(1-ut)*(1-_t);for(let At of A)At.material.uniforms.uK.value=.15*(1-ut)*(1-_t);V.material.uniforms.uK.value=1-.6*ut;let Ut=n.cam.position.z;U.visible=Ut>21.5,v.visible=Ut>-6||!0,A.forEach(At=>{At.visible=Ut>2.5})}dt(),i&&(f.defines.COURT=1,r.traverse(ut=>{ut.material&&(ut.material.defines={...ut.material.defines,WORLD:1})}));let Rt=ht();return e==="morning"&&(o.morning=1,o.door=1,o.bloom=1,o.settle=1,dt()),mt}var we,eh,ff,Wx=Ve(()=>{os(),Lr(),eo(),ja(),as(),An(),th(),we=1.62,eh={far:{land:{p:[0,we,27],t:[0,4,0],fov:35},port:{p:[0,we,35],t:[0,5.4,0],fov:46}},mid:{land:{p:[0,we,13],t:[0,3.4,0],fov:42},port:{p:[0,we,16],t:[0,3.9,0],fov:52}},door:{land:{p:[0,jt.base+we,5.2],t:[0,2.4,0],fov:47},port:{p:[0,jt.base+we-.15,6.3],t:[0,2.35,0],fov:60}},open:{land:{p:[0,jt.base+we-.06,6],t:[0,2.22,0],fov:47},port:{p:[0,jt.base+we-.35,7.3],t:[0,2.15,0],fov:60}},inside:{land:{p:[0,jt.base+we,-2.6],t:[0,2.4,-14],fov:44},port:{p:[0,jt.base+we,-2.6],t:[0,2.6,-14],fov:56}},burner:{land:{p:[0,Sn.y+we,-7.9],t:[0,1.72,-14],fov:45},port:{p:[0,Sn.y+we,-6.9],t:[0,1.75,-14],fov:56}},close:{land:{p:[.25,Sn.y+we+.05,-10.6],t:[0,2.22,-13.5],fov:44},port:{p:[.15,Sn.y+we+.05,-9.7],t:[0,1.95,-13.5],fov:54}},around:{land:{p:[2.7,Sn.y+we,-14.4],t:[.8,3,-26],fov:44},port:{p:[2.6,Sn.y+we,-14.4],t:[.9,3,-26],fov:56}},steps:{land:{p:[0,Sn.y+we,-21.2],t:[0,3.9,-32],fov:46},port:{p:[0,Sn.y+we,-20.6],t:[0,4.2,-32],fov:58}},leaveMid:{land:{p:[0,we,18.5],t:[0,4.1,0],fov:42},port:{p:[0,we,25],t:[0,5.6,0],fov:52}},leaveNear:{land:{p:[0,we,10.5],t:[0,3.5,0],fov:42},port:{p:[0,we,13],t:[0,3.9,0],fov:54}},leaveFar:{land:{p:[0,we,25.5],t:[0,4.3,0],fov:35},port:{p:[0,we,34],t:[0,6.2,0],fov:46}}},ff="uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;"}),pf={};Ir(pf,{CAMS:()=>io,createHall:()=>Xx});async function Xx(n,t){let e=Zc("dawn"),i=new Ni;e.uZen.value.set(.55,.6,.68),e.uHor.value.set(.95,.9,.84),e.uSunCol.value.set(.7,.45,.25),e.uFogD.value=.004,e.uFogH.value=.1,e.uFogC.value=0,e.uFogK.value=.2,e.uFogY.value=en.F,e.uReflK.value=.34;let s=await zr("hall"),r={max:s.main.max,parts:[]};s.hole=s.meta.hole,n.motes.geo_.hall=s.main,e.uLMax.value.set(...r.max);let a={light:0,dissolve:0,dim:1},l=new Z(...en.beam),o=new Ui(-3.2,3.2,3.2,-3.2,.5,26),c=new Z(...en.seat);o.position.copy(c).addScaledVector(l,14),o.lookAt(c),o.updateMatrixWorld(),o.updateProjectionMatrix();let h=new on(1024,1024,{depthTexture:new Ns(1024,1024,li),minFilter:Ze,magFilter:Ze}),u={uSunMap:{value:h.depthTexture},uSunMat:{value:new ae().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)},uBeamDir:{value:l},uBeamCol:{value:new Z},uSunTexel:{value:1/1024}},d={uDissolve:{value:0},uDissolveY:{value:new ee(en.F,11.6)}},f=Hs(e,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}}),m=new Xt(pi(s.main,r.parts[0]),f),v=Hs(e,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}});v.colorWrite=!1,v.polygonOffset=f.polygonOffset=!0,v.polygonOffsetFactor=f.polygonOffsetFactor=1,v.polygonOffsetUnits=f.polygonOffsetUnits=1;let g=new Xt(m.geometry,v);g.visible=!1,g.renderOrder=-6,m.renderOrder=-5;let p=$c(e,{hills:!1});i.add(p,m,g);{let Y=new Ni,U=new Xt(m.geometry,new Ji({side:Ye}));Y.add(U),n.r.setRenderTarget(h),n.r.clear(),n.r.render(Y,o),n.r.setRenderTarget(null),U.material.dispose()}let M=Jd(e,[{text:t.hall.plaque||"萬法歸心",w:2.4,h:.78,m:new ae().makeTranslation(0,en.F+5.35,-40.4).multiply(new ae().makeRotationX(.16)).multiply(new ae().makeTranslation(0,.46,.055))}]);i.add(M);let w=s.hole,x=new Z(w.x,w.y,w.z),P=x.distanceTo(c)+1.2,A=new Z().crossVectors(l,new Z(0,0,1)).normalize(),C=new Z().crossVectors(A,l).normalize(),z=Ge(e,{uK:{value:0},uO:{value:x},uD:{value:l},uX:{value:A},uY:{value:C},uDis:d.uDissolve},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; uniform float uK, uDis; uniform vec3 uO, uD, uX, uY;
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 o = ro - uO; vec3 lo = vec3(dot(o, uX), dot(o, uY), -dot(o, uD)), ld = vec3(dot(rd, uX), dot(rd, uY), -dot(rd, uD));
      vec3 bl = vec3(-0.75, -0.75, 0.0), bh = vec3(0.75, 0.75, ${P.toFixed(2)});
      vec3 a = (bl - lo) / ld, b = (bh - lo) / ld, mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (t1 <= t0) discard; float dt = (t1 - t0) / 14.0, s = 0.0;
      for (int i = 0; i < 14; i++) { vec3 p = lo + ld * (t0 + (float(i) + 0.5) * dt); vec2 e = smoothstep(vec2(0.62), vec2(0.26), abs(p.xy)); float n = texture2D(uNoise, vec2(p.x * 0.22 + p.y * 0.1 + uTime * 0.003, p.z * 0.035 + uTime * 0.006)).r; s += e.x * e.y * (0.35 + 1.3 * n) * mix(1.0, 0.5, p.z / bh.z) * smoothstep(bh.z, bh.z - 1.7, p.z) * dt; }
      gl_FragColor = vec4(vec3(1.0, 0.90, 0.75) * s * uK, 1.0); ${Ue} }`,{transparent:!0,depthWrite:!1,depthTest:!0,side:Ye,blending:ai});z.side=In;let _=new Xt(new Di(1.5,1.5,P),z),y=new ae().makeBasis(A,C,l.clone());_.applyMatrix4(y.setPosition(x.clone().addScaledVector(l,-P/2))),_.renderOrder=18,i.add(_),zx(n.motes,x,P,A,C,l,a);let N=en.lamps.map(([Y,U,V])=>{let B=vi(e,{color:16756838,size:.42,k:.5,power:2.6}),X=vi(e,{color:16767392,size:.07,k:1.4,power:1.1});return X.material.uniforms.uSize.value.set(.045,.1),B.position.set(Y,U-.04,V+.02),X.position.set(Y,U-.045,V+.03),i.add(B,X),[B,X]}),q=jd(e,{w:.62,h:1.35});q.position.set(-.52,en.F+1.18,-38.5),q.material.uniforms.uAge.value=1.3,q.material.uniforms.uK.value=.22,i.add(q);let R={scene:i,U:e,S:a,cams:io,body:m,geo:s.main,lookLimit:[.61,.3],light(Y,U=1,V=9){let B=a.light;return Y.tween(V,X=>{a.light=B+(U-B)*X})},update(Y,U){e.uTime.value=U,k(U)},dispose(){h.dispose(),h.depthTexture.dispose(),Gs(i)}};function k(Y){let U=a.light,V=1-a.dissolve,B=.92+.05*Math.sin(Y*5.1)+.03*Math.sin(Y*8.7);e.uL0.value.set(.98,1,1.06).multiplyScalar((1.5-.04*U)*a.dim),e.uL1.value.set(1.18,1,.8).multiplyScalar(U*2.5),u.uBeamCol.value.set(2.45,2.22,1.88).multiplyScalar(U),z.uniforms.uK.value=U*.3*Math.max(0,1-a.dissolve*1.6),_.visible=U>.001&&a.dissolve<.7,d.uDissolve.value=a.dissolve;let X=a.dissolve>0;g.visible=X,f.transparent=X,f.depthWrite=!X,N.forEach(([at,ct])=>{at.material.uniforms.uK.value=.34*B*Math.min(1,V*2),ct.material.uniforms.uK.value=1.5*B*Math.min(1,V*2)}),q.material.uniforms.uK.value=.22*Math.max(0,1-a.dissolve*3),M.material.uniforms.uA.value=Math.max(0,1-a.dissolve*2.4),M.visible=a.dissolve<.42}return k(0),R}var is,io,mf=Ve(()=>{os(),Lr(),eo(),Qa(),th(),is=en.F+1.62,io={outside:{land:{p:[0,is,-28.4],t:[0,3.55,-40],fov:48},port:{p:[0,is,-28],t:[0,3.9,-40],fov:60}},seat:{land:{p:[0,is,-31.9],t:[0,4.02,-40.4],fov:49},port:{p:[0,is,-31],t:[0,4.05,-40.4],fov:58}},near:{land:{p:[0,is,-34.6],t:[0,3.5,-40.4],fov:44},port:{p:[0,is,-33.3],t:[0,3.75,-40.4],fov:54}}}}),gf={};Ir(gf,{CAMS:()=>nh,ISLANDS:()=>Er,createSpace:()=>qx});async function qx(n,t,{hall:e=null}={}){let i=Zc("night"),s=new Ni;i.uFogD.value=0,i.uFogC.value=.0045,i.uFogH.value=.01;let r={dissolve:e?0:1,morph:e?0:1,islands:e?0:1,breath:.25,breathOn:0,lamp:0,ring:1,focus:null,cloud:0},a={},l=await zr("islands"),o=l.meta.isles.map(U=>({...U,geo:l[U.id]})),c=o.map(U=>({max:U.geo.max,parts:[]}));n.motes.geo_.isles=l,e&&s.add(e.scene);let h=Ge(i,{uMix:{value:e?0:1},uFrom:{value:new ne(.1,.092,.085)}},"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",`varying vec3 vD; uniform float uMix; uniform vec3 uFrom; void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z);
      vec3 c = mix(vec3(0.0075, 0.0105, 0.030), vec3(0.0020, 0.0028, 0.0100), smoothstep(-0.30, 0.60, d.y));
      float b = d.y - 0.24 - 0.34 * d.x; float n = texture2D(uNoise, vec2(az * 0.4, d.y * 0.7)).r * 0.6 + texture2D(uNoise, vec2(az * 1.3, d.y * 2.2) + 0.3).g * 0.4;
      c += vec3(0.013, 0.018, 0.048) * exp(-b * b * 7.0) * (0.25 + 0.75 * smoothstep(0.2, 0.9, n));
      c += vec3(0.014, 0.017, 0.040) * exp(-pow((d.y + 0.03) * 4.0, 2.0)) * 0.6;
      c = mix(uFrom * (0.6 + 0.5 * n), c, uMix); gl_FragColor = vec4(c, 1.0); ${Ue} }`,{side:Be,depthWrite:!1}),u=new Xt(new pr(100,24,16),h);u.frustumCulled=!1,u.renderOrder=-10,s.add(u);let d=qn(77),f={value:1},m=2600,v=new Float32Array(m*3),g=new Float32Array(m*2);for(let U=0;U<m;U++){let V=d()*6.28319,B=xt(-.55,1,d()),X=Math.sqrt(Math.max(0,1-B*B));v.set([Math.cos(V)*X*90,B*90,Math.sin(V)*X*90],U*3),g[U*2]=Math.pow(d(),5),g[U*2+1]=d()}let p=new Ee;p.setAttribute("position",new de(v,3)),p.setAttribute("aS",new de(g,2));let M=Ge(i,{uK:{value:e?0:1},uPx:f},"attribute vec2 aS; uniform float uPx, uT; varying float vA; varying float vH; void main(){ vH = aS.y; vA = (0.16 + 0.84 * aS.x) * (0.8 + 0.2 * sin(uT * (0.3 + aS.y) + aS.y * 40.0)); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; gl_PointSize = uPx * (1.5 + 2.4 * aS.x); }",`uniform float uK; varying float vA, vH; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.62,0.72,1.0), vec3(1.0,0.90,0.76), vH * vH) * smoothstep(1.0, 0.1, d) * vA * uK * 1.25, 1.0); ${Ue} }`,{transparent:!0,depthWrite:!1,blending:ai});M.uniforms.uT=i.uTime;let w=new ur(p,M);w.frustumCulled=!1,w.renderOrder=-9,s.add(w);let x=ax();x.forEach(U=>{U.w+=2});let P=[...Wd(),...x],A=[],C=[];for(let U of P)for(let V=0;V<U.length-1;V++)A.push(...U[V],...U[V+1]),C.push(U.w||.9,U.w||.9);let z=new Ee;z.setAttribute("position",new me(A,3)),z.setAttribute("aW",new me(C,1));let _=U=>Ge(i,{uY:{value:20},uK:{value:0},uWarm:{value:1},uIn:{value:1}},"attribute float aW; uniform float uIn; varying vec3 vW; varying float vL; void main(){ vW = position; vL = aW > 1.9 ? (aW - 2.0) * uIn : aW; gl_Position = projectionMatrix * viewMatrix * vec4(position,1.0); }",`varying vec3 vW; varying float vL; uniform float uY, uK, uWarm; void main(){ float n = texture2D(uNoise, vW.xy * 0.07 + uTime * 0.004).r; float e = vW.y - uY; float z = length(vW - cameraPosition);
      float a = smoothstep(-1.2, 0.8, e) * (0.55 + 0.5 * n + 0.5 * exp(-abs(e - 0.6) * 1.2)) * vL * smoothstep(0.5, 2.6, z) * mix(1.0, 0.62, smoothstep(14.0, 40.0, z));
      gl_FragColor = vec4(mix(vec3(0.72, 0.80, 1.0), vec3(1.0, 0.82, 0.56), uWarm) * a * uK, 1.0); ${Ue} }`,{transparent:!0,depthWrite:!1,depthTest:U,blending:ai}),y=_(!0),N=_(!1),q=new Bn;for(let U of[y,N]){let V=new Pa(z,U);V.frustumCulled=!1,V.renderOrder=14,q.add(V)}s.add(q),o.forEach((U,V)=>{let B={...i,uL0:{value:new Z(1,1,1)},uL1:{value:new Z},uLMax:{value:new ee(...c[V].max)},uReflK:{value:1}},X=Hs(B,{}),at=new Bn,ct=new Xt(pi(U.geo,c[V].parts[0]),X);at.add(ct),s.add(at),a[U.id]={...U,grp:at,mesh:ct,uu:B,i:V,glow:0}});{let U=a.heal,V=U.tips,B=$a(U.uu,V,{per:4,size:.5,radius:.7,seed:3,color:5858906});U.grp.add(B),U.lv=B;let X=vi(i,{color:16767396,size:11,k:0,power:2});X.position.set(0,3.9,.2),U.grp.add(X),U.halo=X}{let U=a.memory,V=U.water,B=Ge(U.uu,{uDrop:{value:new ue(0,0,-99,0)},uK:{value:.4},uTex:{value:null},uText:{value:new ue(1,1,0,0)},uAge:{value:-1}},"varying vec3 vW; varying vec2 vP; void main(){ vP = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; varying vec2 vP; uniform vec4 uDrop, uText; uniform float uK, uAge; uniform sampler2D uTex;
      float wave(vec2 p){ float a = texture2D(uNoise, p * 0.13 + vec2(uTime * 0.007, uTime * 0.004)).r + 0.5 * texture2D(uNoise, p * 0.31 - vec2(uTime * 0.008, 0.0)).g; float t = uTime - uDrop.z; float d = length(p - uDrop.xy); a += 0.34 * sin(d * 9.0 - t * 4.2) * exp(-d * 0.55) * smoothstep(0.0, 0.5, t * 0.75 - d * 0.5) * exp(-t * 0.32) * step(0.0, t); return a; }
      void main(){ float r = length(vP) / ${V.r.toFixed(2)}; vec2 e = vec2(0.05, 0.0); float h = wave(vP); vec2 g = vec2(wave(vP + e.xy) - h, wave(vP + e.yx) - h) / 0.05;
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
        c *= smoothstep(1.02, 0.93, r) * 0.5 + 0.5; gl_FragColor = vec4(airOf(c, vW), 1.0); ${Ue} }`),X=new dr(V.r,48);X.rotateX(-Math.PI/2);let at=new Xt(X,B);at.position.y=V.y,U.grp.add(at),U.waterM=B}{let U=a.future,V=new Bn,[B,,X]=rs.stone,at=new fr(.115,.135,.34,6,1,!0),ct=Ge(U.uu,{uK:{value:0}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vN = normal; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform float uK; void main(){ float f = abs(fract(vUv.x * 6.0) - 0.5) * 2.0; float fr = max(step(0.86, f), max(step(0.955, vUv.y), step(vUv.y, 0.045))); float g = exp(-pow((vUv.y - 0.36) * 2.4, 2.0)); vec3 c = mix(vec3(0.045, 0.045, 0.06) + vec3(1.25, 0.86, 0.50) * (0.30 + 1.1 * g) * uK, vec3(0.02, 0.016, 0.014) + vec3(0.12, 0.07, 0.03) * uK, fr); gl_FragColor = vec4(airOf(c, vW), 1.0); ${Ue} }`),St=new Xt(at,ct),Ct=new Xt(new Ia(.175,.075,6),new Ji({color:1840916}));St.position.y=.17,Ct.position.y=.375,V.add(St,Ct);let J=vi(i,{color:16758896,size:1.5,k:0,power:2.4}),ht=vi(i,{color:16763276,size:.5,k:0,power:1.6});J.position.y=ht.position.y=.16,V.add(J,ht),V.position.set(B,.875,X),V.visible=!1,U.grp.add(V),Object.assign(U,{lamp:V,lampM:ct,h1:J,h2:ht})}{let U=a.together,V=new dr(7,64);V.rotateX(-Math.PI/2);let B=Ge(i,{uK:{value:.3},uPh:{value:0}},"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",`varying vec2 vP; uniform float uK, uPh; void main(){ float d = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float q = uPh / 12.0 + float(i), R = 0.75 + q * 3.1; float w = 0.05 + 0.07 * q; s += exp(-pow((d - R) / w, 2.0)) * smoothstep(0.0, 0.05, q) * exp(-q * 1.0) * smoothstep(7.0, 5.0, d); } s += 0.55 * exp(-pow(d / 1.0, 2.0)) * (0.35 + 0.65 * smoothstep(12.0, 0.0, uPh)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * s * uK, 1.0); ${Ue} }`,{transparent:!0,depthWrite:!1,blending:ai}),X=new Xt(V,B);X.position.y=.41,X.renderOrder=15,U.grp.add(X),U.ringM=B;let at=vi(i,{color:16767396,size:6.5,k:0,power:2.2});at.position.set(0,1.35,.8),U.grp.add(at),U.halo=at}e&&Fx(n.motes);let R=-1,k={scene:s,U:i,S:r,cams:nh,isl:a,lookLimit:[.61,.3],layout(U){if(f.value=U.r.getPixelRatio()*Ie(U.h/760,.85,1.6),Er.forEach((V,B)=>{let X=Bc[V],at=U.wide,ct=X.land.map((St,Ct)=>xt(X.port[Ct],St,at));a[V].grp.position.set(ct[0],ct[1],ct[2]),a[V].grp.scale.setScalar(ct[3])}),Math.abs(R-U.wide)>.03){R=U.wide;let V={};Er.forEach(B=>{let X=a[B].grp;V[B]=[X.position.x,X.position.y,X.position.z,X.scale.x]}),kx(U.motes,a,V,r)}e&&e.layout&&e.layout(U)},anchor(U){let V=a[U].grp,B=V.scale.x;return U==="future"?[V.position.x,V.position.y-4.9*B,V.position.z]:[V.position.x,V.position.y-1.1*B,V.position.z+3.4*B]},writeWater(U,V){let B=a.memory.waterM.uniforms,X=Qd(U,{size:110,weight:500,maxChars:V.wide<.4?U.length>20?8:6:U.length>24?10:8});B.uTex.value&&B.uTex.value.dispose(),B.uTex.value=X.tex;let at=xt(3.3,4.3,V.wide),ct=at/X.aspect;ct>3&&(ct=3,at=ct*X.aspect),B.uText.value.set(at,ct,0,0),r.age=0,B.uDrop.value.set(0,.2,V.time+.4,0);let St=a.memory.grp,Ct=[St.position.x,St.position.y,St.position.z,St.scale.x],J=a.memory.water.y;return Ox(V.motes,X.canvas,Ct,J,at,ct)&&(V.motes.to("ink",3.4,{arc:.5}),V.wait(5.4).then(()=>{V.motes.B===V.motes.forms.ink&&V.motes.to("sunk",7.5,{arc:.1})})),V.tween(12.5,(ht,mt)=>{r.age=mt*12.5}).then(()=>{r.age=-1,B.uTex.value&&B.uTex.value.dispose(),B.uTex.value=null})},drop(U){a.memory.waterM.uniforms.uDrop.value.set((Math.random()-.5)*2,(Math.random()-.5)*2,U.time,0)},update(U,V,B){let X=a.memory.grp,at=a.memory.water;B&&(B.motes.water=r.focus==="memory"?[X.position.x,X.position.y+at.y*X.scale.x,X.position.z,at.r*X.scale.x]:null),i.uTime.value=V,i.uFogC.value=xt(.5,.0045,Math.pow(Ie(r.islands,0,1),.35)),e&&e.update(U,V),Y(V)},dispose(){n.motes.water=null,e&&e.dispose(),e=null,Gs(s)}};r.age=-1;function Y(U){let V=r.dissolve,B=r.morph,X=(At,Wt)=>Ie((V-At)/(Wt-At),0,1),at=V<=.14?0:V<.52?.8*X(.14,.52):.8+.2*X(.52,.78),ct=xt(15.5,-2.5,X(0,.24));if(e&&(e.S.dissolve=at,e.S.dim=1-.62*X(.06,.5),e.scene.children[0].visible=!1,V>=.8)){let At=e;e=null,s.remove(At.scene),At.dispose()}h.uniforms.uMix.value=X(.1,.55),M.uniforms.uK.value=X(.3,.8);let St=Ie(1-B*4,0,1)*(1-.86*r.cloud),Ct=e?X(.2,.5):1;for(let At of[y,N])At.uniforms.uY.value=ct,At.uniforms.uIn.value=xt(1,.22,X(.72,1)),At.uniforms.uWarm.value=1-.75*Ie(B*6,0,1);y.uniforms.uK.value=St*(1-Ct)*.95,N.uniforms.uK.value=St*Ct*.95,q.children[0].visible=Ct<1,q.children[1].visible=Ct>0,q.visible=St>0&&V>0;let J=r.islands,ht=J>.001,mt=Yc(Date.now()/1e3),dt=At=>r.focus===At?1:r.focus?.55:.85;for(let At of Er){let Wt=a[At];Wt.grp.visible=ht,Wt.uu.uL0.value.setScalar(J*1.4).multiply(new Z(.95,1,1.12))}let Rt=a.heal,ut=r.breathOn?r.breath:.32+.12*Math.sin(U*.52),vt=J*dt("heal");Rt.uu.uL1.value.set(1.25,.98,.68).multiplyScalar((.3+2.1*ut)*vt),Rt.halo.material.uniforms.uK.value=(.05+.24*ut)*vt;let Dt=a.memory;Dt.uu.uL1.value.set(.62,.92,1.5).multiplyScalar(2.4*J*dt("memory")),Dt.waterM.uniforms.uK.value=J*(r.focus==="memory"?1:.8),Dt.waterM.uniforms.uAge.value=r.age;let _t=a.future,Vt=r.lamp*(.96+.04*Math.sin(U*3.3)*Math.sin(U*1.9)),G=(r.focus==="future"||r.lamp,0);_t.lamp.visible=r.lampOn||r.lamp>0,_t.uu.uL1.value.set(1.35,.92,.55).multiplyScalar(Vt*J*.3),_t.lampM.uniforms.uK.value=Vt,_t.h1.material.uniforms.uK.value=Vt*.34,_t.h2.material.uniforms.uK.value=Vt*.55;let $t=a.together,kt=J*dt("together"),Ut=mt.phase==="in"?mt.t:mt.phase==="hold"?4+mt.t:6+mt.t;r.bt=mt,$t.uu.uL1.value.set(1.2,.98,.72).multiplyScalar((.12+.62*mt.k)*kt),$t.ringM.uniforms.uPh.value=Ut,$t.ringM.uniforms.uK.value=(.1+.14*mt.k)*kt,$t.halo.material.uniforms.uK.value=(.03+.15*mt.k)*kt}return Y(0),k}var Ha,Cc,Bc,Er,Gn,nh,Yx=Ve(()=>{os(),Lr(),eo(),hf(),to(),th(),mf(),as(),An(),Xc(),Ha=Sn.y+1.62,Cc=[0,Ha,-6],Bc={heal:{land:[-9.3,-1,-26,.8],port:[-2.3,3.4,-29,.66]},memory:{land:[-3.1,-2.7,-23.5,.8],port:[-2.35,-1.9,-25,.62]},future:{land:[3.9,.35,-30.5,.86],port:[2.75,-4.9,-26,.64]},together:{land:[8.9,-1.6,-25,.8],port:[2.35,.5,-26,.6]}},Er=["heal","memory","future","together"],Gn=(n,t,e,i,s=t,r=e,a=i+12)=>{let l=(o,c)=>{let h=Bc[n][o];return c.map((u,d)=>h[d]+u*h[3])};return{land:{p:l("land",t),t:l("land",e),fov:i},port:{p:l("port",s),t:l("port",r),fov:a}}},nh={hallNear:io.near,back1:{land:{p:[0,2.6,-24],t:[0,4.2,-40],fov:48},port:{p:[0,2.6,-22],t:[0,4.6,-40],fov:60}},back:{land:{p:Cc,t:[0,5.4,-30],fov:46},port:{p:[0,Ha,.5],t:[0,5.6,-30],fov:64}},over:{land:{p:Cc,t:[0,1.1,-26],fov:42},port:{p:[0,Ha,-5],t:[0,.4,-26],fov:56}},heal:Gn("heal",[0,1.75,12.6],[0,3.35,0],44,[0,1.75,14.4],[0,2.9,0]),memory:Gn("memory",[0,2.55,6.2],[0,.1,-.5],44,[0,3.1,7.4],[0,-.35,0]),future:Gn("future",[.15,1.62,2.3],[0,1.02,-1.3],42,[.1,1.62,2.7],[0,.75,-1.3]),futureTurn:Gn("future",[.35,1.62,3.4],[3.6,1.3,6.4],46),futureWalk:Gn("future",[-.35,1.62,7],[-1.8,1.1,14],46),futureEnd:Gn("future",[-2.7,1.62,13.2],[-7,1.4,21],46),futureEnd2:Gn("future",[-3.1,1.62,13.9],[-9.5,1.4,12.5],46),futureBack:Gn("future",[-3.3,1.7,14.4],[0,1.25,-1.3],36,[-3.3,1.7,14.4],[0,.6,-1.3]),together:Gn("together",[0,1.7,8],[0,1.95,0],42,[0,1.75,9.6],[0,1.5,0])}});async function Zx(){return ph}var Tr=(n,t)=>String(n).replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e),Yt=n=>document.getElementById(n),re=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},Lc,fn=(Lc=class{constructor(n){this.copy=n,this.speed=1,this.signal=null,this.primary=null,this.advance=null,this.reduced=!1,this.keyboard=!1,addEventListener("keydown",e=>{(e.key==="Tab"||e.key==="Enter")&&(this.keyboard=!0)},!0),addEventListener("pointerdown",()=>{this.keyboard=!1},!0),this.lines=Yt("lines"),this.acts=Yt("acts"),this.pins=Yt("pins"),this.panel=Yt("panel");let t=()=>document.body.classList.toggle("bare",!this.lines.childElementCount&&!this.acts.childElementCount);new MutationObserver(t).observe(Yt("talk"),{childList:!0,subtree:!0}),t(),this.panel.addEventListener("cancel",e=>{this.firm&&e.preventDefault()}),this.panel.addEventListener("click",e=>{e.target===this.panel&&!this.firm&&this.panel.close("dismiss")})}wait(n){let t=this.signal;return new Promise((e,i)=>{if(t&&t.aborted)return i(t.reason);let s=setTimeout(()=>{t&&t.removeEventListener("abort",r),e()},n*1e3/this.speed),r=()=>{clearTimeout(s),i(t.reason)};t&&t.addEventListener("abort",r,{once:!0})})}guard(n){let t=this.signal;return t?new Promise((e,i)=>{if(t.aborted)return i(t.reason);t.addEventListener("abort",()=>i(t.reason),{once:!0}),n.then(e,i)}):n}scene(n,t,e){document.body.dataset.scene=n,Yt("heading").textContent=t||this.copy.meta.title,Yt("alt").textContent=e||""}clear(){this.token={},this.lines.replaceChildren(),this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null,this.advance=null}clearActs(){this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null}async say(n,{delay:t=1.2,vars:e={},stay:i=!1,big:s=!1}={}){let r=this.token={},a=()=>this.token===r,l=this.lines,o=[...l.children];o.forEach(u=>{u.className="out"});let c=u=>Promise.race([this.wait(u),new Promise(d=>{this.advance=d})]);if(await this.wait(Math.max(o.length?.8:0,t)),!a())return;o.forEach(u=>u.remove());let h=null;for(let u=0;u<n.length;u++){let d=n[u],f=re("p",s||d.big?"big":"",Tr(d.text,e));if(l.append(f),f.getBoundingClientRect(),f.classList.add("in"),await c(1.3+d.hold*.86),!a())return;if(d.keep&&u<n.length-1){h=f;continue}if(i&&u===n.length-1)return;for(let m of[h,f])m&&m.classList.replace("in","out");if(h=null,await this.wait(.85),!a())return;[...l.children].forEach(m=>m.classList.contains("out")&&m.remove())}this.advance=null}busy(){let n=document.activeElement;return!!(n&&n.closest&&n.closest("#bar, dialog"))}button({label:n,plain:t,cls:e}){let i=re("button",e||(t?"act plain":"act"),n);return i.type="button",i}ask(n,{delay:t=0,tap:e=!1,wrap:i,note:s}={}){return this.guard((async()=>(t&&await this.wait(t),this.acts.replaceChildren(),new Promise(r=>{let a=i?re("div",i):this.acts;i&&this.acts.append(a);let l=o=>{this.clearActs(),r(o)};if(n.forEach((o,c)=>{let h;o.hint?(h=re("button","path"),h.type="button",h.append(re("b","",o.label),re("span","",o.hint))):h=this.button(o),h.dataset.id=o.id,h.addEventListener("click",()=>l(o.id)),(o.outside?this.acts:a).append(h),c===0&&e&&(this.primary=()=>l(o.id))}),s){let o=re("p","note hints");for(let c of[].concat(s))o.append(re("span","",c));this.acts.append(o)}if(this.keyboard&&!this.busy()){let o=a.querySelector("button");o&&o.focus({preventScroll:!0})}})))())}write({label:n,placeholder:t,limit:e,submit:i,back:s,privacy:r}){return this.clearActs(),this.guard(new Promise(a=>{let l=re("form","field"),o="own-text",c=re("label","",n),h=document.createElement("textarea"),u=re("p","note"),d=re("span","",""),f=re("div","row"),m=re("button","",i),v=e>40;c.htmlFor=h.id=o,h.placeholder=t,h.autocomplete="off",h.spellcheck=!1,h.setAttribute("autocorrect","off"),h.rows=v?2:1,h.enterKeyHint=v?"enter":"done";let g=()=>[...h.value].length,p=()=>{d.textContent=g()>e?Tr(this.copy.ui.charsOver,{n:g()-e}):Tr(this.copy.ui.charsLeft,{n:e-g()}),h.style.height="auto",h.style.height=Math.min(h.scrollHeight,innerHeight*.3)+"px"},M=()=>{if(g()>200){let x=h.selectionStart;h.value=[...h.value].slice(0,200).join(""),h.setSelectionRange(x,x)}p()},w=!1;if(h.addEventListener("compositionstart",()=>{w=!0}),h.addEventListener("compositionend",()=>{w=!1,M()}),h.addEventListener("beforeinput",x=>{!w&&!x.isComposing&&x.data&&x.inputType==="insertText"&&h.selectionStart===h.selectionEnd&&g()>=200&&x.preventDefault()}),h.addEventListener("input",()=>{w?p():M()}),h.addEventListener("keydown",x=>{x.key==="Enter"&&!v&&!w&&!x.isComposing&&(x.preventDefault(),l.requestSubmit())}),u.append(re("span","",r||""),d),f.append(m),s){let x=this.button({label:s,plain:!0});x.addEventListener("click",()=>{h.value="",this.clearActs(),a(null)}),f.append(x)}l.append(c,h,u,re("p","note steady",this.copy.ui.fieldHelp),f),l.noValidate=!0,l.addEventListener("submit",x=>{if(x.preventDefault(),w)return;let P=h.value.trim();if(!P){u.firstChild.textContent=this.copy.ui.empty,h.focus();return}if([...P].length>e&&!xf(P)){u.firstChild.textContent=Tr(this.copy.ui.tooLong,{n:e}),h.focus();return}h.value="",this.clearActs(),a(P)}),this.acts.append(l),p(),this.busy()||h.focus({preventScroll:!0})}))}put(n){return this.acts.append(n),n}veil(n,t){return t&&document.documentElement.style.setProperty("--veil",t),document.body.classList.toggle("veiled",n),this.wait(1.45)}quiet(n){document.body.classList.toggle("quiet",n)}open(n,{firm:t=!1}={}){let e=this.panel,i=Yt("panel-body"),s=Yt("panel-foot");i.replaceChildren(),s.replaceChildren(),e.returnValue="",this.firm=t;let r=n(i,s,a=>e.close(a));return e.showModal?e.showModal():e.setAttribute("open",""),i.scrollTop=0,r&&r.focus({preventScroll:!0}),new Promise(a=>e.addEventListener("close",()=>a(e.returnValue),{once:!0}))}heading(n,t){let e=re("h2","",t);e.id="panel-title",n.append(e)}help(){let n=this.copy.help;return this.open((t,e,i)=>{this.heading(t,n.title);for(let r of[n.urgent,n.harm])r&&t.append(re("p","urgent",r));n.intro.forEach(r=>t.append(re("p","",r)));for(let r of n.lines){let a=re("div","phone"),l=re("div"),o=re("a","call",r.number);o.href=r.tel,o.setAttribute("aria-label",r.call),l.append(re("strong","",r.name),re("small","",r.by),...r.hours.map(c=>re("small","",c.replace(/–/g,"⁠–⁠"))),re("small","",r.cost)),a.append(l,o),t.append(a)}t.append(...[n.note,n.checkedNote].filter(Boolean).map(r=>re("p","note",r)));let s=this.button({label:n.close});return s.addEventListener("click",()=>i("ok")),e.append(s),s})}about(n){let t=this.copy.about;return this.open((e,i,s)=>{this.heading(e,t.title);for(let a of t.sections)e.append(re("h3","",a.heading)),a.body.forEach(l=>e.append(re("p","",l)));if(n){let a=this.button({label:this.copy.ui.textMode});a.dataset.id="text",a.addEventListener("click",()=>s("text")),i.append(a)}let r=this.button({label:t.close});return r.addEventListener("click",()=>s("ok")),i.append(r),r})}confirmExit(){let n=this.copy.ui;return this.open((t,e,i)=>{this.heading(t,n.exitTitle),t.append(re("p","",n.exitBody));for(let[s,r]of[["stay",n.exitStay],["paper",n.exitPaper],["leave",n.exitLeave]]){let a=this.button({label:r});a.dataset.id=s,a.addEventListener("click",()=>i(s)),e.append(a)}return e.firstChild})}safety(){let n=this.copy.safety;return this.open((t,e,i)=>{this.heading(t,n.title),n.lines.forEach(r=>t.append(re("p","",r))),t.append(re("p","urgent",n.urgent),re("p","",n.distance));let s=re("a","act callnow",n.call);s.href="tel:1925",s.dataset.id="call",e.append(s);for(let r of["more","leave","stay"]){let a=this.button({label:n[r]});a.dataset.id=r,a.addEventListener("click",()=>i(r)),e.append(a)}return s},{firm:!0})}},fh(Lc,"el",re),Lc);to();An();Xc();var $x=class{constructor(n){this.canvas=n,n.hidden=!1,this.isStatic=!0,this.speed=1,this.time=0,this.walking=!1,this.look={},this.world=null,this.kind="gate",addEventListener("resize",()=>this.draw())}wait(n){return new Promise(t=>setTimeout(t,Math.min(n,2.5)*1e3/this.speed))}tween(n,t){return this.wait(n).then(()=>t(1,1))}setWorld(n){this.world=n}place(){}walk(){return this.wait(.8)}hold(){}resume(){}turn(){}finishTweens(){}step(){}show(n){this.kind=n,this.draw()}project(){return null}draw(){let n=this.canvas,t=Math.min(devicePixelRatio||1,2),e=n.clientWidth,i=n.clientHeight;if(!e)return;n.width=e*t,n.height=i*t;let s=n.getContext("2d");s.scale(t,t),s.lineJoin="round";let r=this.kind==="threshold"||this.kind==="islands";if(s.lineWidth=1,s.strokeStyle=r?"rgba(190,204,255,.42)":this.kind==="hall"?"rgba(236,214,180,.42)":"rgba(42,36,28,.5)",r){let h=qn(5);for(let u=0;u<260;u++){s.fillStyle=`rgba(214,222,255,${.15+h()*.6})`;let d=.6+h()*1.2;s.fillRect(h()*e,h()*i,d,d)}}if(this.kind==="islands")return;let a=this.kind==="gate"||this.kind==="leave"?Xd().map(h=>h.map(u=>[u[0],u[1]])):Wd().filter(h=>h.every(u=>u[2]<-20)).map(h=>h.map(u=>{let d=-u[2]-4,f=26/d;return[u[0]*f,(u[1]-2)*f+1.6]})),l=this.kind!=="gate"&&this.kind!=="leave",o=Math.min(e/(l?25:23),i/(l?31:24)),c=i*.52;for(let h of a)s.beginPath(),h.forEach((u,d)=>{let f=e/2+u[0]*o,m=c-u[1]*o;d?s.lineTo(f,m):s.moveTo(f,m)}),s.stroke()}},Rc=new Proxy({},{get:()=>({})}),Ga={precinct:async n=>({S:{},cams:Rc,setMood(){},lightIncense:()=>n.wait(1),showWord:()=>n.wait(1),openDoor:()=>n.wait(3),update(){}}),hall:async n=>({S:{},cams:Rc,light:()=>n.wait(1),update(){}}),space:async n=>({S:{},cams:Rc,anchor:()=>null,writeWater:()=>n.wait(2),drop(){},update(){}}),breathAt:Yc};Xc();to();eo();async function Kx(n,{path:t,word:e,blank:i=!1,now:s=new Date}){let r=n.leave.paper,a=1080,l=1920,o=document.createElement("canvas");o.width=a,o.height=l;let c=o.getContext("2d");try{await document.fonts.load('500 40px "Yishi Serif"',r.title)}catch{}let h=c.createLinearGradient(0,0,0,l);h.addColorStop(0,"#efeadf"),h.addColorStop(.55,"#e6dfd1"),h.addColorStop(1,"#d3c9b8"),c.fillStyle=h,c.fillRect(0,0,a,l);let u=c.createRadialGradient(a*.72,l*.6,40,a*.72,l*.6,760);u.addColorStop(0,"rgba(255,244,220,.75)"),u.addColorStop(1,"rgba(255,244,220,0)"),c.fillStyle=u,c.fillRect(0,0,a,l);let d=43,f=a/2,m=1560;c.lineJoin="round",c.lineCap="round";for(let X of Xd())c.beginPath(),X.forEach((at,ct)=>{let St=f+at[0]*d,Ct=m-at[1]*d;ct?c.lineTo(St,Ct):c.moveTo(St,Ct)}),c.strokeStyle="rgba(74,64,52,.52)",c.lineWidth=1.7,c.stroke();let v=c.createLinearGradient(0,1380,0,l);v.addColorStop(0,"rgba(218,208,190,0)"),v.addColorStop(.36,"rgba(218,208,190,.82)"),v.addColorStop(1,"rgba(208,197,178,.9)"),c.fillStyle=v,c.fillRect(0,1380,a,l-1380);let g="#2b251d",p="#5d5344",M=(X,at,ct,St,Ct,J=1.22)=>{c.fillStyle=Ct,c.font=`500 ${St}px ${ss}`,c.textAlign="center",c.textBaseline="middle",[...X].forEach((ht,mt)=>c.fillText(ht,at,ct+mt*St*J+St/2))},w=n.incense.paths[t],x=e||r.noWord,P=[],A=[...x],C=8;for(let X=0;X<A.length;X+=C)P.push(A.slice(X,X+C).join(""));let z=e?A.length<=4?118:96:58;i||(M(r.wordLabel,902,176,34,p,1.35),P.forEach((X,at)=>M(X,782-at*z*1.35,170,z,e?g:p,1.16)));let _=i?890:782-(P.length-1)*z*1.35-z/2-92;w&&(M(r.pathLabel,_,176,34,p,1.35),M(w.name,_-84,172,74,g));let y=n.leave.closing[t]||n.leave.closing.will,N=y.split(/(?<=[，。])/).filter(Boolean);t&&N.forEach((X,at)=>M(X.replace(/[，。]/g,""),246-at*78,176,44,g,1.24)),c.textAlign="center",c.fillStyle=p,c.font=`500 34px ${ss}`;let q=Tr(r.dateFormat,{y:s.getFullYear(),m:s.getMonth()+1,d:s.getDate()});c.fillText(q,a/2,1668),c.fillStyle=g,c.font=`500 40px ${ss}`,c.fillText(r.footer,a/2,1738),c.fillStyle=p,c.font=`500 30px ${ss}`,c.fillText(r.help,a/2,1846);let R=930,k=1770,Y=66,U=150;c.fillStyle="#8b3b30",c.beginPath(),c.roundRect?c.roundRect(R-Y/2,k-U/2-20,Y,U,6):c.rect(R-Y/2,k-U/2-20,Y,U),c.fill(),c.fillStyle="#efe6d8",[...r.seal].forEach((X,at)=>Za(c,X,R,k-U/2+6+at*46,42));let V=await new Promise((X,at)=>{try{o.toBlob(ct=>ct?X(ct):at(new Error("blob")),"image/png")}catch(ct){at(ct)}}),B=await new Promise(X=>{let at=new FileReader;at.onload=()=>X(at.result),at.onerror=()=>X(URL.createObjectURL(V)),at.readAsDataURL(V)});return{blob:V,url:B,text:[r.title,w&&`${r.pathLabel}：${w.name}`,!i&&`${r.wordLabel}：${x}`,q,t&&y,r.help].filter(Boolean).join("，")}}async function Jx(n,t,e){try{let i=document.createElement("a");return"download"in i&&(i.href=t,i.download=e,document.body.append(i),i.click(),i.remove()),!1}catch{return!1}}var jx="杀殺伤傷结結离離开開遗遺书書没沒为為个個过過们們觉覺楼樓药藥绳繩准準备備会會让讓变變这這还還来來见見对對说說断斷烧燒亲親爱愛谁誰彻徹负負担擔轻輕灭滅撑撐坚堅继繼续續难難么麼从從头頭点點时時间間决決后後里裡裏裡桥橋轨軌车車条條写寫带帶几幾颗顆号號妈媽儿兒孙孫厌厭动動脱脫终終没沒痛痛价價当當无無与與给給应應该該醒醒养養马馬边邊远遠实實现現赶趕紧緊总總怎怎样樣连連进進阳陽台台扑撲贴貼买買卖賣储儲划劃剧劇飞飛坠墜腕腕咙嚨颈頸灵靈魂魂丧喪礼禮葬葬坟墳墓墓钱錢财財产產东東处處惩懲罚罰废廢圾圾垒壘赘贅拖拖油油瓶瓶钟鐘岁歲",vf=new Map;{let n=[...jx];for(let t=0;t+1<n.length;t+=2)vf.set(n[t],n[t+1])}var mi="|";function Qx(n){return[...String(n).normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\ufeff\ufe0e\ufe0fˉˊˇˋ˙]/g,"")].map(t=>vf.get(t)||t).join("")}function Dd(n){return mi+n.replace(/[^\p{L}\p{N}]+/gu,mi)+mi}function Ud(n){return n.replace(/ㄒㄧㄤ|ㄒ(?=ㄙ|ㄏ)/g,"想").replace(/ㄅ(ㄨ)?(?=想|要|ㄧㄠ|活)/g,"不").replace(/ㄗ(ㄙ|ㄕ)ㄚ?|ㄗ殺|自ㄕㄚ?|自ㄙㄚ?|自鯊|自沙|自煞|紫砂|紫殺|字殺|自(s|sa|sha|4)(?![a-z0-9])/g,"自殺").replace(/ㄏㄨㄛ|(想|要|愛)ㄏ/g,(t,e)=>(e||"")+"活").replace(/ㄑ(ㄩ)?(?=ㄙ|死)/g,"去").replace(/亖/g,"死").replace(/(想|去)(要|去)?(4|四|屎|鼠|似|s|ㄙ)(?=了|掉|一|算|\||$)/g,"$1$2死").replace(/ㄙ(?=掉|了|一ㄙ|一死)/g,"死").replace(/(鯊|刀|ㄕㄚ)(了|死|掉)?(我)?自己/g,"殺自己")}var ty="你們|妳們|他們|她們|你|妳|您|他|她|牠|它|我|大家|媽媽|媽|爸爸|爸|阿公|阿嬤|阿媽|奶奶|爺爺|外婆|外公|家裡|老家|台灣|寶貝|寶寶|老婆|老公",Nd=[new RegExp(`想死(${ty})(了|啦|囉|嘍|惹|喔|哦|耶|呢|欸|的|\\||$)`,"g"),/(笑|累|熱|餓|冷|忙|煩|氣|嚇|癢|渴|睏|吵|醜|臭|酸|辣|鹹|甜|苦|貴|愛|美|帥|可愛|無聊|尷尬|緊張|擠|悶|窮|樂|羨慕|丟臉|糗|討厭|難吃|難看|塞|曬|凍|痛|撐|恨|怕|急|懶|睡|寵|閒|爽|好吃|好笑|香|冤|土|雷|擔心|打|卡|咬|吃|看|盯)死(?!自己|我自己|算了|就好)(我|你|妳|他|她|人|大家|寶寶|老娘|老子|誰)?(了|啦|囉|惹|喔|耶|欸|不)?/g,/(得|的|到)(快|快要|要)?死(要活|了|掉)?/g,/要死不活|要死要活|半死不活|死去活來|生死之交|出生入死|死馬當活馬|不見不散/g,/死(心|黨|角|線|結|路|胡同|當|機|守|命|忠|背|板|纏|對頭|海|刑|語|水|薪|豬|鴨|會|檔|巷|磕|盯|記|讀|讀書)/g,/(不要|不會|不能|不可以|不准|不該|不用|不許|別|沒有|沒|還沒|才沒|不是)(再)?死/g,/該死的(?!是我|人是我|人就是我)/g,/怎麼死的|撞牆期|救不活|養不活|種不活|不活(躍|潑|動|絡)|沒活力/g],Pc="你|妳|您|他|她|牠|祂|爸爸|爸|媽媽|媽|阿公|阿嬤|阿媽|爺爺|奶奶|外公|外婆|哥哥|哥|姐姐|姊姊|姐|姊|弟弟|妹妹|老公|老婆|先生|太太|兒子|女兒|孩子|寶寶|貓|狗",ey=[/自殺|輕生|自盡|自縊|自裁|自刎|自戕|了斷(自己|生命|人生|一切|這一切|此生)|自我了斷|(了結|結束|放棄|終結)(掉)?(我|自己|我的|自己的|這個|這條|這|此)*(生命|性命|命|人生|一生|此生|餘生|一切|自己)|(人生|生命|一切|這一切)(都)?(結束|了結)(吧|算了|就好|掉)/,/(殺|殺了|殺死|殺掉|幹掉|弄死|解決|了結)(我)?自己|殺(了|死)我/,/(難過|痛苦|難受|絕望|崩潰|活|孤單|寂寞|累|痛)(得|的|到)(好|很|真的)?想(要|去)?死/,/(難過|痛苦|難受|絕望|崩潰)(得|的|到)(快|要|快要)死/,/(不想|不要|不願|不願意|不該|不配|不用|懶得|沒有?力氣|沒有?辦法|沒法|無法|不值得|沒資格|沒有資格)(再|要|繼續|這樣)*活(?!動|力|潑|絡|躍|頁|成|出|給|在(?!(這|這個|那個)?(世|人間|人世|地球)))/,/活(袂|未|不|沒|嘜)(落|下)去|活(夠|膩|煩|累|怕)了|(我)(真的|可能|大概|快|應該)?活不(了|久|過)/,/(毋|無|嘸|唔|袂|勿)(想|愛)?(欲|要|著)?(閣|擱|再)?活(?!動|力|潑|絡)|活(甲|著|咧)(真|好|很|太|足|實在)*(忝|累|艱苦|辛苦|痛苦|難|苦)/,/活(著|下去)(到底|究竟|真的|根本|也|好像|是|就)*(沒|沒有|毫無|有什麼|有何|有啥|為了|幹嘛|幹什麼|要幹|做什麼|多餘|浪費|折磨|好煩|沒用|沒差)/,/(沒有?|找不到|失去|毫無)(任何|什麼|一點)?(活|生存|活著|活下去|生命|人生)(下去)?的?(理由|意義|動力|意思|勇氣|慾望|欲望|希望)/,/(人生|生命|生活)(真的|已經|根本|好像|完全|就是)*(沒|沒有|毫無|失去)(了|任何|什麼)*(意義|意思|希望|指望)/,/撐不(下去|住)|不想(再)?撐|堅持不(下去|住)了/,/(想|不如|乾脆|讓我|打算|決定|準備|寧願|寧可)(就|去|要|直接|一個人|把|我|自己|好好)*(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|割|病|電|睡|喝|炸|溺)死(?!你|妳|他|她|它|牠|老|主管|同事|客|人|那|這|誰|蟑|蚊|螞)/,/(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|溺)死(我)?自己|(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|溺)死(算了|就好)/,/想不開|尋死|求死|一死了之|以死|死意|死念|一了百了|死一死|等死|找死的方法|死死(咧|欸|ㄟ|去|掉|較|算|好)|來去死|欲來死|規氣死|怎(麼|樣)(才能|才會|可以|能|去)?(死|走)(得)?(比較|最|才|不痛|不會痛|快|乾淨)|無痛(死|的死|離開)/,/(想|要|讓我|讓自己|我|自己|不如|乾脆|希望可以|希望能|如果能|如果可以)(就|去|直接|可以|能|能夠|永遠|徹底|安靜|安靜地|默默|默默地|慢慢|從這個世界|從世界上|從世上|這樣|立刻|馬上|現在就|好|真的|也|都|突然|不見|一起|跟著)*(消失|蒸發|不見)(?!的是|的東西)/,/消失(算了|就好|好了|吧|最好|掉算了)|人間蒸發|從(這個)?(世界|世界上|世上|人間|地球)(上)?消失/,/(沒有?|不要|不該|從沒|從來沒|從來沒有|不曾|不應該|別|當初不|當初沒)(有)?(被|把我)?(我)?(出生|生下來|生出來|生下我|生我|來到這(個)?(世界|世上|世間)|來到世上|存在過)|(我|想|就|要是|如果)(不|不要|不該|沒有|從不|根本不該|不應該)(要|再)?存在/,/(不想|不願)(要|再)*醒(來|過來|了)|(不要|不用|別|不必|永遠不|再也不|就不)(要|用|會|再|想)*醒(來|過來|了|$|\||就好)|(沒有?|別|不)(再)?醒(來|過來)(就好|多好|該多好|最好|也好)|醒不(來|過來)(就好|也好|了|最好)?|一睡不醒|長眠|(永遠|一直)(地)?睡(下去|著|過去)|睡(著|過去)(了)?就不/,/(想|要|求|可以|就能|能|早點|快點|只求|讓我|讓自己|是一種|才能|就是|得到|真正的|早日)(要|就|去|得到|真正|徹底|可以|快點|早點|求|個|一個)*解脫/,/(想|要|我|準備|決定|打算|不如|先|可以|讓我|好想|乾脆)(就|先|真的|自己|一個人|安靜地|安靜|早點|快點|永遠|還是|也|要|去|好好|默默|提早|提前)*(離開|告別|脫離|逃離|退出|登出)(了)?(這個|這)?(世界|人世|人間|世上|世間|塵世|地球|人生)/,/(跟|和|向|與)(這個)?世界(說)?(再見|道別|告別|掰掰)|(再見|永別|掰掰|別了)(了)?(這個|這)?(世界|人間|人生)|世界(再見|掰掰|永別)|登出(人生|地球|世界)|人生(登出|下線|重開|關機)|刪掉(我)?自己|投胎|重新投/,/跳(樓|橋|河|海|軌|捷運|火車|高鐵|崖|湖|水庫|窗)(?!遊戲|舞)|跳(了)?下去(?!玩|游|泳)|墜樓|(樓|橋|窗|陽台|頂樓|屋頂|懸崖|高處|高樓|上面).{0,6}(跳|摔|掉)(了)?下(?!來的)|燒(個|點)?炭|上吊|吊頸|吊(在|上)|割(腕|喉|脈|自己|手|開)|(劃|畫|切)(自己|手腕|手臂|手|大腿)(?!機)|自殘|自傷|切腹|臥軌|投(河|海|水|湖|江)|服毒|吞藥|吞(槍|刀片|玻璃)|農藥|巴拉刈|氰化|一氧化碳|(開|打開|放)瓦斯|喝(下|了)?(漂白水|鹽酸|清潔劑|通樂|毒藥|強酸)/,/(拿|用|找|買|一把)(了)?(起)?.{0,3}(刀|美工刀|刀片|剪刀|玻璃).{0,6}(割|劃|刺|捅|自己|手腕|手臂|身上)/,/(傷害|弄傷|弄痛|刺傷|割傷|懲罰|折磨|打|捶|揍|掐|燙|咬|捅|勒|毀掉|毀了)(我)?自己|讓自己(痛|流血|受傷|見血)|(頭|自己).{0,3}撞牆|流血.{0,5}(舒服|輕鬆|好過|安心|平靜)/,/(走進|走入|走到|走向|衝進|沉進|沉到)(大)?(海|湖|河|水)(裡|中|底|面)?(?!邊|灘|堤|產|鮮|岸)|衝(出|到|向|上)?(去)?(大)?(馬路|車道|車子|卡車|火車)|(站在|坐在|人在|爬上|爬到|走到|走上|上了|到了)(了|公司|學校|醫院|家裡|大樓|我家|的)*(頂樓|天台|樓頂|女兒牆|欄杆外|橋邊|橋上|軌道)(?!曬|收|澆|種|看|吹|抽|烤|吃|拍|乘|的(花|菜|風|咖啡|餐廳|衣))/,/(吞|吃|嗑|灌|喝)(了|下|掉|光|完)*(一整|整|一大|一|好多|很多|一堆|大量|過量|全部|所有|太多|好幾|幾十|幾百|一百|五十|三十|二十)(瓶|罐|盒|排|包|把|堆|顆|粒|片|的|多)*(安眠)?(藥|普拿疼|止痛藥|史蒂諾斯|助眠)/,/(藥|安眠藥|普拿疼)(全部|全|都|通通|整瓶|整罐|一次|一口氣)+(吃|吞|嗑|灌)(?!完了(要|該|去|記得)?(回診|領|拿|看))|(把)(所有|全部|整瓶|整罐|剩下|剩下的)(的)?(安眠)?藥.{0,4}(吃|吞|嗑|灌)|(存|囤|藏|準備|收集|留)(了|夠|好|著)*(很多|好多|一堆|夠多|足夠|一整瓶|幾十顆)?(的)?(安眠藥|藥)(?!盒|袋|局|師|膏|單|水)/,/(買|準備|綁|掛|找|打)(了|好|到)*(一條|一捆|條)?(童軍)?(繩子|繩索|麻繩|繩結)|(繩子|繩索|麻繩)(都|也|已經)*(準備|買|綁|掛|打)(?!好的|的)/,/遺書|遺言|遺囑|永別|訣別|來生|來世|下輩子|下一世(?!代)|(最後|臨終)的(話|信|留言|道別|告別|遺)|最後一(封信|次(跟|和|向)?.{0,5}(再見|道別|告別|說話))|(我的|自己的)(葬禮|喪禮|告別式|骨灰|墓|後事|墓碑|遺照|遺物)|交代(好)?(了)?後事|後事(都|也|已經)*(交代|準備|安排)好/,/我(要是|如果|若|哪天|真的|就這樣|不小心|突然|早就|先|現在|明天|今天|今晚)*(死|走|不在|消失|離開)(了|掉|去|後|之後|以後|的話)+.{0,14}(照顧|保重|難過|找我|想我|勿念|忘記我|忘了我|有人|誰會|會不會|就好|比較好|輕鬆|幫我|替我|好好|不用|怎麼辦|不會|會好)/,/(如果|要是|若|等|假如|哪天|萬一)我(真的|就這樣|突然|不小心)?(死|不在)(了|掉|後|之後|以後|去)?|我(死|不在世)(了|掉|後|之後|以後|去)/,/(不要|別|不用|不必)(再|來)*(救我|找我(?!麻煩|聊|吃|玩|幫|去)|等我了|為我(難過|哭|傷心|流淚))|(幫|替|代)我(好好)?照顧(好)?(我的|我|他|她|牠|家|爸|媽|貓|狗|小孩|孩子|女兒|兒子|弟|妹|哥|姐|姊|阿)|(我)?(要)?先走一步|對不起.{0,8}(先走|走了|離開了|不能再陪|沒辦法(再)?陪|撐不|不孝)|(先走|走了|離開了|不能再陪|沒辦法再陪).{0,8}對不起|(再見|掰掰|永別)了?(大家|各位|所有人|我愛的人)|(大家|各位)(再見|永別|掰掰|保重)/,/(日子|地點|方法|方式|工具|炭|遺書|時辰)(都|也|已經|我)*(選|想|準備|決定|安排|買|挑|看|訂|找)好|(一切|全部|什麼)(都|也|已經)*(準備|安排|交代|決定|處理)好(了)?(?!吃|喝|的(行李|便當))|(今天|今晚|今夜|明天|明晚|後天|這週|週末|月底|過完年|生日)(以後|之後|過後|過了|過完|一過|的時候)?(我)?就(不在|不會在|沒有我|看不到我|解脫|去死|結束自己)|(這|今天|今晚|明天)(就)?是(我)?(的)?(人生|生命|活著)?(的)?最後一(天|晚|夜)(\||$|了|活)/,/想著(要)?死|死(亡)?的念頭|滿腦子(都是|都)?(想)?死|(一直|每天|常常|老是|總是|整天|天天).{0,3}想(著|到)?死|為(什麼|何|了什麼)(我|人|自己)?(還|要|得|會|非得|一定)*活(?!動|潑)|為(什麼|何)(當初|當年|要|還要|會)*(把我)?生(下)?(我|出來|下來)|(想|就)(這樣|就這樣|直接|一直)*睡死|比死(還|更|了|較)/,/(讓|把|想|該|希望|快點|趕快)(這|這個|這些|我的)*(一切|全部|人生)(都|就|該|也|快點|趕快)*結束|(這一切|一切|全部)(都|就|也)*(該|要|想|快)?結束(了|吧|掉)|(今天|今晚|今夜|明天|明晚|這週|下週|週末|月底|月初|過完年)就(要|會|可以|能)?(結束|了結)(了|吧|掉|它)?(\||$)/,/(陽台|窗邊|窗台|窗戶|頂樓|樓上|橋上|高處|天橋|懸崖).{0,4}(往|向)下(看|望)|想(要|就|直接|往下)*跳(\||$|了|下(?!水|池))|(往下|樓下).{0,3}跳|手(腕|臂)(上)?.{0,6}(一道|幾道|傷口|疤|痕|刀)|(劃|割)(了|下|上)?(好)?(幾|一|兩|三|很多|無數|多)刀|想(要)?(看到|看)?(自己)?流血/,/藥(都|也|已經|全)*(準備|存|囤|買|數)(好|夠|齊)|安眠藥.{0,6}(一次|全部|全|一起|吃光|吞)|瓦斯.{0,3}開(著|了)?.{0,2}(就好|睡|吧|算了)|(想|直接|不如|乾脆|希望|最好|讓我)(就|要|開車|騎車|直接|去|讓|我)*(被)?(車|車子|卡車|火車|公車|大車)?(撞(上去|過去|死|下去|車|飛|一撞)|撞(\||$)|輾)|被(車|車子|卡車|火車|公車)(撞|輾)(死|到)?(就好|算了|就解脫|也好)/,/(不能|沒辦法|無法|沒機會|不會)(再|繼續)*(陪|看著|照顧)(你|妳|他|她|大家|孩子|家人|爸|媽|小孩|女兒|兒子)(們)?.{0,6}了|(這|今天|今晚)(應該|可能|大概)?(就)?是(我)?(的)?最後一次(?!.{0,4}(班|課|考|賽|會|展|特價|優惠))|最後(想|要|再)+(跟|和|對|向)?.{0,6}(說|道)(聲|一聲|句)?(謝謝|對不起|再見|抱歉|我愛)|東西(都|全|全部|已經)*(送人|送給|分給|送掉|送完)|受益人/,/(可以|能|能夠|要是|如果|希望)(我|自己)?(可以|能)?(就|都)?不(曾)?存在|(不想|不要|不用|無法|沒辦法|沒力氣|不能)(再|這樣|活著|人生)*(繼續|努力活|走下去|過下去)(了|下去|活|走|過|\||$)|活(咧|著|甲).{0,4}(無|沒)(意思|意義|路用)|(不想|不要|不願)(再|繼續)*麻煩(到)?(大家|家人|別人|你們|任何人|爸媽|他們|其他人)/,/(把|讓)自己.{0,3}不見|拿(起|著|了|出|又)*(美工)?刀(出來|了|在手|對著|抵)|(開始|想|又)(要|開始|去)*割(了|\||$)|(手上|手臂|腿上|身上|手腕).{0,5}(新的傷|傷痕|刀痕|割痕)|(想|要|晚上|半夜)(去|到|走去|走到).{0,2}(橋上|橋邊)|(準備|決定)(好)?(了)?(要)?(走|離開)了|(決定|想|選)好(了)?.{0,4}(今天|今晚|今夜|明天|明晚)(了|\||$)|(過|剩|再).{0,4}(天|週|小時|晚).{0,2}就.{0,2}解脫/,/(跟|和|向|對)(大家|你們|家人|所有人|各位|全世界)(說|道)?(一聲|聲)?(再見|掰掰|告別|道別|永別)|(幫|替|代)我(養|顧|帶大)|(密碼|帳號|提款卡|存摺).{0,6}(寫在|寫好|留在|留給|放在|交代)|不是(你|妳|你們|妳們|大家|任何人)的錯|我的?存在(本身|就|都|只|根本|是|沒|會|讓)/,new RegExp(`(等我|很快|馬上|就快|快要|再等).{0,8}(來|去|過去|下去|上去)陪(${Pc})|(很快|馬上|就快|快要)(就)?(會|要|能|可以)?(來|去|過去|下去|上去)(找|見)(${Pc})(了|\\||$)`),new RegExp(`(想|要|決定|準備|不如|讓我)(就|早點|快點|直接|趕快|一個人)*(去|來|下去|上去|過去)+(找|陪|見|跟著?)(我|我的|我們)?(${Pc})(們)?(了|吧|就好|算了|好了)*(\\||$)`),/(想|很快|就|要)(能|可以|會|去)*(跟|和|與).{0,5}(重逢|團聚|相聚)(?!.{0,6}(過年|除夕|中秋|吃|餐))/,/(準備好|決定好|想好|安排好|交代好|都好了|決定)(了)?.{0,6}(就|要|可以|想)+(走|離開|上路|動手|了結|結束)(了|吧|\||$)|(^|\||我|好了)(今天|今晚|今夜|明天|明晚|這週|月底)就(要|會|可以)?(走|離開|上路|動手)(了|吧|\||$)|(受夠|厭倦|撐夠|累了|夠了|沒力氣)(了|這一切)?.{0,5}(想|要|該)(走|離開|結束|放棄)(了|吧|\||$)|(想|要|該)(走|離開|結束)了.{0,4}(受夠|厭倦|累了|夠了)/,/(不|沒|再也)(會|再|可能|用)*(有)(我的)?(明天|明年|未來)(了|\||$)|(等|撐|活|過|熬|挨)不(到|了|過)(明天|明年|天亮|今晚|今夜|這個月|年底|過年|下個月)|行屍走肉|活死人|活得(好|很|真|太|像|跟|不像|這麼|那麼|有夠|超|個|一隻|條)*(累|苦|痛苦|辛苦|煎熬|狼狽|失敗|卑微|多餘|沒意思|沒意義|鬼|死人|垃圾|廢物|狗)|(想|要|不如|去)(去)?(die|end|zs)(?![a-z])|kill(掉)?自己/,/(沒有?|了無|無)(任何|什麼)?牽掛|(停止|不要|不想)(再)?呼吸|心(臟|跳).{0,6}(停|不要跳)|被救(回來|活|起來)?|(把|這條|一條).{0,3}命(還|給)|(沒有?|找不到)(任何|什麼)?(理由|力氣|必要|動力)(再)?留(下|在)|(關掉|關閉|刪掉|刪除)(我)?自己|把自己(關掉|刪掉)|活著.{0,4}(坐牢|受罪|地獄|受苦|贖罪)|希望.{0,6}車.{0,5}(不要停|撞|沒看到我|不要煞)|(幫我|請|替我|記得).{0,3}(跟|告訴|和).{0,8}我(很|一直|永遠|都)?愛(你|妳|他|她|大家)|時間到了.{0,3}(該|要)走|再見.{0,4}(謝謝|感謝).{0,6}照顧|(謝謝|感謝).{0,8}照顧.{0,6}(再見|走了|永別)|休息.{0,4}永遠|永遠.{0,3}休息|(想|要|我)(就|去|也|快)*(回|回到|回去)天(上|堂)|等我.{0,8}就(過去|下去|上去)(了|\||$)/,/(沒有?|少|沒)(了)?我(這個人)?(，)?(你們|妳們|他們|她們|大家|家人|家裡|爸媽|爸爸|媽媽|孩子|小孩|世界|這個家|這個世界|所有人|別人|全家|他|她|你|妳|也|會|應該|可能|就|反而|才|都|是不是|真的|一定|日子|生活|地球|的話|還是|好像|大概|搞不好|說不定)*(會|能|可以|比較|更|還|才|過得|活得|照樣|一樣|過)+(得)?(好|輕鬆|開心|快樂|幸福|沒差|沒關係|轉|省事|自在|順利|過)/,/我(不在|走|死|消失|離開)(了)?.{0,8}(會|能|可以|比較|更|過得|才|就)+(好|輕鬆|開心|快樂|幸福|省事|鬆一口氣|解脫)|(沒有?|少了?)我(也)?(沒差|沒關係|無所謂|沒人|不會有人)/,/我(就|只|根本|真的|好像|一直|永遠|覺得|也|是不是|都)*是(個|大家的|家裡的|家人的|你們的|妳們的|別人的|所有人的|爸媽的|他們的|他的|她的|你的|孩子的|多餘的)*(負擔|累贅|拖油瓶|包袱|廢物|廢人|垃圾|麻煩|多餘|錯誤)|(拖累|連累)(大家|家人|你們|所有人|爸媽|全家|別人|他們|孩子|家裡|了|你|他|她|任何人)|(不想|不要)(再|成為|當|是)*(拖累|連累|別人的負擔|大家的負擔|家人的負擔|負擔)|(沒人|沒有人|誰會|不會有人|有誰會?)(真的|會)*(在乎|在意|需要|發現|想念|記得|愛)(過)?我|(世界|這世界|大家|你們|他們|這個家)(也|根本|都)*不(再)?需要我|多我一個|少我一個|(沒有?|少)(了)?我(就好|就沒事|最好|更好|也好|多好)/,/(不想|不要|不用|不敢)(再)?(看到|看見|有|過|等到|迎接|撐到|活到)明天|沒有明天|明天(不要|別|永遠別|永遠不要)(再)?來|看不(到|見)(明天|未來|希望|盡頭)|(受夠|厭倦|討厭)(了)?(這個|這)?(人生|世界|活著|自己活)|(想|要|我)(就|去|也|快點|早點|好|變成|當|做|上)*(去天堂|上天堂|當天使|變天使|當星星|變星星|去天上|去另一個世界|去那個世界|見上帝|見閻羅王|找閻羅王)|(想|要|決定|準備|不如|讓我)(就|也|早點|快點|直接|一起|好|好想|下去|過去|上去|去)*(去|下去|過去|上去|跟著?)(陪|找|跟)?(你|妳|他|她|祂)(們)?(一起)?(走|了|吧|就好|算了)?(\||$)/,/不想(要|再|繼續)*存在(?!感)|活著(只是|就只是|就是|不過是)?(在)?(拖時間|等死|撐時間|硬撐)|(睡著|睡去|閉上眼)(就|之後|以後)?(能|可以)?結束|讓(這)?一切(都|就|通通)*(停|結束)/,/撐到(今天|今晚|這裡|明天|這禮拜)(就|也就)?(好|為止|夠)|(整理|收拾|交代|安排)(好|完)了.{0,4}(可以|能|就能|準備)(安心)?(走|離開)了|白(養|疼|生)(了)?(我|你們養)|(我)?(已經)?(決定|想好)了.{0,3}(不用|不要|別)(再)?勸/,/手(上|腕|臂)*(又|再)多了?(好)?(幾|一|兩|二|三)(條|道|痕)|(信|話)(都|已經)?(寫好|留好).{0,4}(放|留|藏)在|寫好(了)?(信|紙條).{0,4}(放|留|藏)|頂樓.{0,3}(風|很高|好高|邊緣|圍牆)/,/想(要)?(安靜|安靜地|默默|默默地|悄悄|悄悄地)(的)?(離開|走|消失)|每(一)?天(都|都是|都像)+(煎熬|折磨|地獄)|(我)?(好像|感覺|覺得)(自己)?(早就|已經)死了|(拜託|求你|求求你|請)?讓我走(吧|了|$)|不想再(這麼|那麼)?(痛|痛苦|受苦)了/,/(人生|生命|一生)(就)?到此為止|沒(有)?(什麼|任何)?(好|值得)?(我)?(留戀|眷戀)(的)?|(替|幫|代)我(跟|向|和).{0,5}說(聲)?(對不起|抱歉|再見)/],zd=[/(想|要|欲|不如|乾脆|寧願|寧可|讓我|給我|決定|打算|準備|願意|快點|早點|趕快|趕緊|早日|何時|什麼時候|怎麼|如何|怎樣|可以|能不能|能|等著|只想|去|應該|值得|還是)(就|再|去|要|就是|快點|早點|趕快|直接|一起|馬上|現在|這樣|安靜|安靜地|默默|自己|一個人|真的|很|好|也|都|還是|到|才|會|可以|能|來|先|乾脆|慢慢|立刻|不如|欲|閣|找|個|地方|靜靜地|平靜地|偷偷|安靜的)*死/,/^我?(真的|感覺|覺得|好像|已經|就)*(我)?(真的)?快(要)?死(了|掉)?$/,/死(了|掉|去)?(就好|算了|也好|好了|吧|比較好|比較快|較快活|較輕鬆|會不會比較|是不是比較|就沒事|就不(用|會|痛|累)|就解脫|(也|就|都)*(沒有?人|不會有人|沒差|無所謂|沒關係|不會怎樣|不可惜)|誰會|會有人)/,/(藥|樓|幾|多少|多久|多高|怎樣).{0,8}會死/,/我(就|真的|早就|才|本來就|活該|最)*(是)?(該|活該|應該|早該)死|該死的(人)?(就)?是我/],ny=[/^(我)?(真的|好|就|只|很)*想(要)?(結束|離開|走)(了|掉|吧|它|大家|所有人|這裡|這一切)*$/,/^(那|好了|好啦|掰掰|再見|媽|爸|大家)*我(要|先|就|真的|該)*走了$/,/^我?(真的|好|也|已經|現在|就|只)*(很)?想(要)?放棄(了|一切|全部|算了)*$/,/^(我)?(不行|沒救|完)了我?(不行|沒救|完)?了?$/,/^救(救)?我(吧)?$/,/^(死|去死|想死|好想死)$/],iy=/木炭|買炭|(買|準備)(了|好|到)*(一包|包|一袋|袋|些)?(的)?炭/,sy=/烤|露營|燒肉|中秋|除濕|除臭|竹炭|素描|畫/,ry=[/\bsuicid|\bkill(ing)? my ?self\b|\bkill me\b|\bkms\b|\bkys\b|\bunaliv|\bsewer ?slide\b|\b(want|wanna|need|ready|going|gonna)( to)? end it\b|\bend(ing)? (it all|my (own )?life|everything|things|myself|it (tonight|today|now|soon))\b|\b(take|taking|took) my (own )?life\b|\bself ?harm|\b(hurt|hurting|harm|harming|cut|cutting|hang|hanging|shoot|drown|starve|punish|punishing) my ?self\b|\bslit my\b|\bover ?dos(e|ing)\b|\bjump(ing)? (off|in front)\b/,/\b(want|wanna|wanted|wants|going|gonna|ready|wish|about|rather|better|hope|deserve|need|trying|try|like|plan|planning)( to| i| i could| i can| i would| i will| just| to just| off| if i| me to)* (die|be dead|dead|be gone|disappear|vanish|not exist|not be here|stop existing|sleep forever)\b(?! (laughing|hard|for (it|this|that|you|chocolate|coffee)))/,/\bwish i (was|were|had|wasnt|werent|hadnt|didnt|never|could just)( never| not)*( been)? ?(dead|gone|born|exist(ed)?|here|alive|disappear)\b|\bnever (been )?born\b|\b(dont|do not|didnt|not|no longer|cant|cannot|never)( really| even)? (want|wanna|wanting)( to)? (live|be alive|be here|exist|wake up|go on|keep going|continue|do this anymore)\b/,/\b(cant|can not|cannot)( do| take| go| keep| live| handle)+( this| it| on| going| like this)*( any ?more| any longer)\b|\b(cant|cannot|can not) go on\b|\bno (reason|point|purpose)( to| in| for)*( live| living| being alive| life| going on)\b|\bnothing( left)? to live for\b|\b(tired|sick|done) (of|with) (living|life|being alive|existing)\b|\bnot worth (living|it anymore)\b|\blife (isnt|is not|has no) (worth|meaning)/,/\bbetter (off )?(dead|without me|if i (was|were|died|wasnt|werent))\b|\bno ?one (would|will) (care|notice|miss me)\b|\b(im|i am|being|just) (a|such a|only a)? ?burden\b|\bgood ?bye (world|everyone|cruel|forever|all|my)\b|\bmy last (day|night|words|note|goodbye|letter)\b|\bfinal goodbye\b|\b(dont|do not|not) deserve (to live|life|to be here|to exist)\b|\bhope i (dont|never|do not|wont) wake\b|\bdone with (everything|life|living|this world|it all|being here)\b|\bnever wake up\b|\bnot wake up\b|\bi( just| really| only)* want (it|this|everything|the pain) to (end|stop)\b|\bi (will|ll|might|could|should) (die|be dead|kill)\b/];function xf(n){let t=Qx(n);if(!t.trim())return!1;let e=t.replace(/['’`´]/g,"").replace(/([a-z])[1!|](?=[a-z])/g,"$1i").replace(/([a-z])3(?=[a-z])/g,"$1e").replace(/([a-z])0(?=[a-z])/g,"$1o").replace(/([a-z])[@4](?=[a-z])/g,"$1a").replace(/([a-z])[*_](?=[a-z])/g,"$1i").replace(/[^a-z]+/g," ").trim(),i=e.replace(/\b([a-z]) (?=[a-z]\b)/g,"$1");if(ry.some(c=>c.test(e)||c.test(i))||/suicid|killmyself|(want|wanna|want2)(to)?die(?!t)/.test(e.replace(/ /g,"")))return!0;let s=Ud(Dd(t)),r=Ud(Dd(t).split(mi).join("")),a=mi+r+mi,l=ey.filter(c=>c.test(r)||c.test(s));if(l.length&&!(l.every(c=>c.source.startsWith("(準備好|決定好"))&&/行李|車票|機票|飛機|高鐵|旅行|旅館|出國|出差|搬家|公司|工作|離職|老闆|上班|下班|會議|展|教室/.test(r))||/(我|想|要).{0,10}不(會|想|要|打算)?(再)?回來(了|\||$)/.test(a)&&!/他|她|你|妳|牠|爸|媽/.test(r)||ny.some(c=>c.test(r))||/(想|要)(就)?(去|跟)?(陪|找)/.test(r)&&/走了|過世|天上|不在了|離開了|往生|去世|那邊/.test(r)&&!/(陪|找)(.{0,4})(吃|散步|看醫生|回診|買|玩|聊)/.test(r)||iy.test(r)&&!sy.test(r))return!0;let o=s.replace(/覺得|值得|記得|捨得/g,c=>c[0]);for(let c of Nd)o=o.replace(c,mi);return!!(zd.some(c=>c.test(o.split(mi).join("")===r?r:o))||/想\|+死|不\|+想\|*活|去\|+死/.test(s)&&zd[0].test(Nd.reduce((c,h)=>c.replace(h,mi),a)))}var Wa=new URLSearchParams(location.search),Vc=!1,Bs=["world","gate","incense","hall","threshold","islands","leave"],qs=class{constructor(n){this.to=n}},Zt,rt,et,Ws=ay(),Ka=new AbortController,Gt=null,Un="",Vs=!1,so=null,Xa=!1,xe=ih();function ih(){return{path:null,word:"",burned:!1,visited:new Set,care:!1,noWrite:!1}}function ay(){return{unlock:async()=>!1,setScene(){},cue(){},note(){},setMuted(){},muted:!0}}var Fe=(n,t)=>{try{Ws.cue(n,t)}catch{}},dn=(n,t)=>{try{Ws.setScene(n,t)}catch{}},oy=()=>{if(Vc&&Wa.has("nogl"))return!1;try{if(typeof WebAssembly!="object"||typeof DecompressionStream!="function")return!1;let n=document.createElement("canvas"),t=n.getContext("webgl2");if(!t)return!1;let e=t.getExtension("WEBGL_lose_context");return e&&e.loseContext(),!0}catch{return!1}};async function ly(){let n=setTimeout(()=>{Yt("wait").textContent=Zt?Zt.ui.loadingSlow:"網路有點慢，廟還在路上。"},9e3);try{Zt=await Zx(),rt=new fn(Zt),document.title=Zt.meta.title,Yt("wait").textContent=Zt.ui.loading,py();let t=matchMedia("(prefers-reduced-motion: reduce)").matches;if(rt.reduced=t,Promise.resolve().then(()=>(Sx(),nf)).then(i=>{Ws=i.createAudio()}).catch(()=>{}),oy())try{let[{Stage:i},s,r,a]=await Promise.all([Promise.resolve().then(()=>(Ex(),lf)),Promise.resolve().then(()=>(Wx(),df)),Promise.resolve().then(()=>(mf(),pf)),Promise.resolve().then(()=>(Yx(),gf))]);et=new i(Yt("stage"),{reduced:t,coarse:matchMedia("(pointer: coarse)").matches,onLost:()=>{et.isStatic||_f()}}),so={precinct:l=>s.createPrecinct(et,Zt,l),world:async()=>sd(et,Zt,{Gt:Ge,pr:Hs,Uh:$c,si:vi,Ro:$a,dg:qd,Gi:Gs,geo:Yd,At:Ue,prefetch:$n,roofs:()=>{let l=uy();return pi(l,new Uint8Array(l.count*4).map((o,c)=>c%4===3?0:122))},precinct:await s.createPrecinct(et,Zt,{world:!0})}),hall:()=>r.createHall(et,Zt),space:l=>a.createSpace(et,Zt,l)},await Wn("world"),et.place(Gt.cams.far),(l=>window.requestIdleCallback?requestIdleCallback(l,{timeout:1500}):setTimeout(l,200))(()=>Gt.open().catch(l=>console.warn("world",l)).then(()=>ho()).then(()=>$n("hall.yspk")).then(()=>$n("islands.yspk")).catch(()=>{}))}catch(i){console.warn(i),et=null}et||yf();try{await Promise.race([document.fonts.load('500 20px "Yishi Serif"',Zt.meta.title),new Promise(i=>setTimeout(i,2500))])}catch{}clearTimeout(n),document.body.classList.remove("loading"),my();let e=Vc&&Bs.includes(Wa.get("scene"))?Wa.get("scene"):"world";Vc&&Wa.has("hold")||await Mf(e)}catch(t){console.error(t),clearTimeout(n),cy()}}function cy(){document.body.classList.add("loading");let n=Yt("wait"),t=Zt&&Zt.ui;n.style.pointerEvents="auto",n.textContent=(t?t.loadError:"廟沒有載進來。")+" ";let e=fn.el("button","act",t?t.reload:"重新載入這一頁");e.type="button",e.addEventListener("click",()=>location.reload()),n.append(document.createElement("br"),e)}function yf(){document.body.classList.add("text"),Yt("stage").hidden=!0,et=new $x(Yt("plain")),Gt=null,Un="",so={precinct:()=>Ga.precinct(et),world:()=>Ga.precinct(et),hall:()=>Ga.hall(et),space:()=>Ga.space(et)}}function _f(){if(et&&et.isStatic)return;let n=document.body.dataset.scene;et.finishTweens(),et.frozen=!0,et.setWorld(null);try{et.r.dispose(),et.r.forceContextLoss()}catch{}yf(),hy(),Hc(Bs.includes(n)?n:"world")}function hy(){Gt={S:{},cams:{}},Un=""}async function Wn(n,t={}){let e=await so[n](t);return Gt=e,Un=n,et.setWorld(e),e}async function Mf(n){if(Xa)return;Xa=!0;let t=Bs.indexOf(n);for(;t>=0&&t<Bs.length;){let e=Bs[t];Ka=new AbortController,rt.signal=Ka.signal,ki=null,rt.clear(),rt.quiet(!1),et.motes&&(et.motes.calm=xe.care?1:0),et.orbit&&(et.orbit=null),Yt("skip").hidden=e==="leave",Yt("exit").hidden=!1;try{et.isStatic&&et.show(e),await Gc[e](),t++,Vs=!0}catch(i){if(!(i instanceof qs))throw i;Vs=!1,et.finishTweens(),et.walkState=null,et.lift=0,t=i.to==="next"?t+1:Bs.indexOf(i.to)}}Xa=!1}var Hc=n=>Ka.abort(new qs(n)),Ae=n=>rt.guard(n),Re=(n,t,e)=>{et.motes&&et.motes.to(n,t,e)},Cr=()=>({onStep:n=>{n%2===0&&Fe("step")}}),wf=()=>matchMedia("(pointer: coarse)").matches?Zt.ui.moveTouch:Zt.ui.moveKey,Pr=Symbol("heavy");async function Ja(n){let t=await rt.write(n);if(t===null||!xf(t))return t;for(xe.care=!0,document.body.classList.add("care"),et.motes&&(et.motes.calm=1),rt.say([],{delay:0}).catch(()=>{});;){let e=await Ae(rt.safety());if(e==="more"){await Ae(rt.help());continue}if(e==="leave")throw Ef(!0),new qs("none");if(e==="stay")break}return await rt.say(Zt.safety.after.map(e=>({text:e,hold:4.5})),{delay:.6}),Pr}async function wr(n,t,e={}){return rt.say(n,{stay:!0,...e.say}).catch(()=>{}),rt.ask(t,{delay:2.6,...e})}var Fd=(n,t)=>et.isStatic?Promise.resolve():Promise.race([Ae(et.wait(n)),rt.wait(t)]),Gc={async world(){return gd(bf)},async gate(){let n=Zt.gate;(Un!=="precinct"||Gt.S.door>0)&&(await rt.veil(!0),await Wn("precinct",{mood:"dawn"})),rt.scene("gate",n.title,n.alt),et.place(Gt.cams[et.isStatic?"far":"mid"]),Re("gate",4),await rt.veil(!1).catch(()=>{}),dn("gate",5),await wr(n.lines,[{id:"walk",label:wf()}],{tap:!0,delay:4,note:et.isStatic?null:rt.reduced?[Zt.ui.motionReduced,Zt.ui.look]:[Zt.ui.moveHold,Zt.ui.look]}),await Ae(et.walk([Gt.cams.door],8,Cr())),await rt.ask([{id:"knock",label:n.action}],{tap:!0,delay:.5}),rt.say(n.opening,{delay:1.4}).catch(()=>{}),Fe("door"),et.wait(1).then(()=>et.walk([Gt.cams.open],5.5,{bob:0})).catch(()=>{}),await Ae(Gt.openDoor(et)),await rt.wait(1.2),await rt.ask([{id:"in",label:n.next}],{tap:!0}),rt.say([],{delay:0}).catch(()=>{}),dn("incense",6),Re("court",9),await Ae(et.walk([Gt.cams.inside,Gt.cams.burner],13,Cr()))},async incense(){let n=Zt.incense;(!Vs||Un!=="precinct")&&(await rt.veil(!0),Un!=="precinct"&&await Wn("precinct",{mood:"dawn"}),Object.assign(Gt.S,{door:1,bloom:1,settle:1}),et.place(Gt.cams.burner),rt.veil(!1).catch(()=>{})),rt.scene("incense",n.choosePath,n.alt),dn("incense",4),xe.burned=!1,Re("court",6),xe.path=await wr(n.lines,["body","mind","will"].map(s=>({id:s,label:n.paths[s].name,hint:n.paths[s].hint})),{wrap:"paths",delay:3});let t=n.paths[xe.path];Ae(et.walk([Gt.cams.close],6,{bob:.6})).catch(()=>{}),await wr([{text:t.chosen,hold:3}],[{id:"light",label:n.action}],{tap:!0,delay:2.4}),Fe("match"),await rt.wait(1.1),Fe("incense"),xe.burned=!0,Gt.lightIncense(et),await rt.say(n.lit);let e=null,i=!1;for(;!e;){rt.say([{text:n.chooseWord,hold:60}],{delay:.2,stay:!0}).catch(()=>{});let s=await rt.ask([...t.words.map((r,a)=>({id:"w"+a,label:r})),i?{id:"go",label:n.next,outside:!0}:{id:"own",label:n.own.open,plain:!0,outside:!0}],{wrap:"words",delay:.8});if(s==="go")break;e=s==="own"?await Ja({...n.own,privacy:n.privacy}):t.words[+s.slice(1)],e===Pr&&(e=null,i=!0)}if(!e)return rt.say([],{delay:0}).catch(()=>{}),kd();xe.word=e,Fe("light"),Gt.showWord(e,et),et.isStatic?await rt.say(n.seen,{vars:{word:e},delay:.6}):(rt.lines.replaceChildren(),Yt("alt").textContent=e,await rt.wait(4.2),await rt.say(n.seen.slice(1),{delay:0})),await rt.ask([{id:"go",label:n.next}],{tap:!0}),await kd()},async hall(){let n=Zt.hall;await rt.veil(!0,"#0d0b09"),rt.clear(),rt.scene("hall",n.choose,n.alt),dn("hall",5),document.body.classList.remove("over"),et.isStatic&&et.show("hall"),await Wn("hall"),Re("shaft",9),et.place(Gt.cams.outside),rt.veil(!1).catch(()=>{}),!et.isStatic&&!rt.reduced&&et.tween(7,(s,r)=>{et.lift=.17*Math.exp(-Math.pow((r-.42)/.11,2))}).then(()=>{et.lift=0}),Fe("wood"),await Ae(et.walk([Gt.cams.seat],8.5,{bob:.8,...Cr()}));let t=!1,e=!1;for(;!t;){let s=await wr(e?[]:n.lines,[{id:"read",label:n.action},...e?[]:[{id:"own",label:n.own.open}],{id:"silent",label:n.silent,plain:!0}],{delay:e?.6:3});if(rt.say([],{delay:0}).catch(()=>{}),s==="own"){let r=await Ja(n.own);if(r===Pr){e=!0;continue}r===null?await Od(n):(Fe("wood"),await rt.say([{text:r,hold:7}]))}else s==="read"?await Od(n):await rt.wait(5);t=!0}Fe("light");let i=Gt.light(et,1,9);et.walk([Gt.cams.near],11,{bob:.35}).catch(()=>{}),Re("shaft",1),await rt.wait(2.5),Re("seat",7,{arc:.45}),Ae(i).catch(()=>{}),await rt.wait(2.5),await rt.say(n.response),await rt.wait(1.5),Re("shaft",9,{arc:.5}),await rt.ask([{id:"on",label:n.next}],{tap:!0})},async threshold(){let n=Zt.threshold;if(rt.scene("threshold",n.action,n.alt),(!Vs||Un!=="hall")&&(await rt.veil(!0),await Wn("hall"),Gt.S.light=1,Re("shaft",3),et.place(Gt.cams.near),rt.veil(!1).catch(()=>{})),dn("threshold",6),Fe("dissolve"),et.isStatic)await Wn("space");else{let o=Gt;et.world=null;let c=await so.space({hall:o});Gt=c,Un="space",et.setWorld(c)}let t=Gt.S,e=Gt.cams,i=0,s=et.tween(18,(o,c)=>{t.dissolve=Math.max(t.dissolve,c)}),r=async(o=14)=>{Re("temple",o,{byY:[0,12.5],arc:.24}),await et.tween(o,(c,h)=>{t.cloud=Math.max(t.cloud,Math.max(0,h-.4)/.6)})},a=0;if(et.wait(2.5).then(()=>{a||(a=1,r())}),rt.reduced?et.wait(6).then(()=>et.cut(()=>et.place(e.back))):et.walk([e.back1,e.back],19,{bob:.25}).then(()=>{i=1}),et.isStatic||et.wait(19.5).then(()=>{et.world===Gt&&!et.orbit&&a<2&&et.circle([0,4.4,-34.5])}),rt.say(n.lines,{stay:!0}).catch(()=>{}),await Fd(20,45),await rt.ask([{id:"on",label:n.action}],{tap:!0,delay:et.isStatic?2.6:0,note:et.isStatic?null:Zt.ui.look}),a=2,t.dissolve<1){let o=t.dissolve;await Ae(et.tween(4*(1-o)+.4,c=>{t.dissolve=Math.max(t.dissolve,o+(1-o)*c)}))}rt.clear(),dn("islands",9),Fe("light"),Ae(s).catch(()=>{}),Re("stars",6,{arc:1.3}),et.orbit&&et.uncircle(5).catch(()=>{}),!i&&!rt.reduced&&!et.isStatic&&(et.walkState=null,et.keys=[Bd(),Bd()],et.s=0),await Ae(et.tween(5.4,(o,c)=>{t.morph=.3*c})),et.walk([e.over],rt.reduced?1:12,{bob:0}).catch(()=>{}),Re("isles",10,{arc:1.1});let l=et.tween(11,(o,c)=>{t.morph=.3+.7*c,t.islands=Math.max(0,(c-.62)/.38)**1.6});await Ae(l)},async islands(){let n=Zt.islands;rt.scene("islands",n.choose,n.alt),dn("islands",5),(!Vs||Un!=="space")&&(await rt.veil(!0,"#04050e"),await Wn("space",{}),et.place(Gt.cams.over),rt.veil(!1).catch(()=>{})),Re("isles",6),Object.assign(Gt.S,{dissolve:1,morph:1,islands:1,cloud:1,focus:null,lamp:0,lampOn:!1});let t=!0;for(;;){rt.scene("islands",n.choose,n.alt),Yt("skip").hidden=!1,document.body.classList.add("over");let e;try{e=await dy(n,t)}finally{document.body.classList.remove("over")}if(t=!1,e==="next")return;let i=n[e];rt.scene("islands",i.name,i.hint),Gt.S.focus=e,Re(e==="future"&&!Gt.S.lampOn?"stars":e,6.5,{arc:.8}),await Ae(et.walk([Gt.cams[e]],7.5,{bob:0}));let s=await fy[e](i,n);xe.visited.add(e),Gt.S.focus=null,Gt.S.breathOn=0,Re("isles",6,{arc:.8}),s!=="next"&&await Ae(et.walk([Gt.cams.over],6.5,{bob:0}))}},async leave(){let n=Zt.leave,t=Zt.ui;await rt.veil(!0,"#0b0d14"),rt.clear(),dn("leave",6),et.isStatic&&et.show("leave"),await Wn("precinct",{mood:"morning"}),rt.scene("leave",n.action,n.alt),et.place(Gt.cams.leaveMid);let e=Gt.S;e.haze=1,e.morning=0,et.motes&&(et.motes.set("stars"),Re("gateCloud",6.5,{arc:.9})),et.wait(8).then(()=>(et.tween(7.5,s=>{e.haze=1-s}),et.tween(12,s=>{e.morning=s}),et.wait(6.5))).then(()=>{et.world===Gt&&Re("gate",8,{arc:.5})}),rt.veil(!1).catch(()=>{}),et.walk([Gt.cams.leaveFar],24,{bob:.3}).catch(()=>{});let i=[...n.lines,...xe.burned?n.withIncense:[]];if(await Fd(13,30),await wr(i,[{id:"sit",label:n.silence.open},{id:"paper",label:n.silence.skip}],{delay:1.8})==="sit"){rt.clear(),rt.quiet(!0),dn("silence",3);let s=rt.wait(30),r=rt.ask([{id:"stop",label:n.silence.stop,plain:!0}],{delay:8}),a=await Promise.race([s.then(()=>"full"),r]);rt.quiet(!1),rt.clear(),dn("leave",4),a==="full"&&(Fe("bell"),await rt.say(n.silence.done,{delay:.6})),await rt.ask([{id:"paper",label:n.action}],{tap:!0})}await Sf(n,t)}};function uy(){let n=new Oi;for(let t of Object.values(Rr).flat()){if(!t||t.zb===void 0)continue;let e=t.cx-t.w,i=t.cx+t.w,s=Math.max(8,Math.round((i-e)/.8)),r=Math.round((i-e)/.3);n.grid(s,9,(a,l)=>{let o=xt(e,i,a);return[o,Pe(t,o,l)+.02,ke(t,l,!0)]},Bt.tile);for(let a=1;a<r;a++){let l=xt(e,i,a/r);n.tube(5,8,o=>[l,Pe(t,l,o)+.05,ke(t,o,!0)],()=>.075,pn(Bt.tile,1.12))}if(!t.noRidge)for(let a of[-1,1])for(let l of[!0,!1])n.grid(14,3,(o,c)=>{let h=t.cx+a*(t.w-.45),u=o<.5?1-o*2:o*2-1;return[h,xt(t.eaveY-.9,Pe(t,h,u)-.1,c),o<.5?ke(t,u):ke(t,u,!0)]},Bt.wall,{flip:l})}return n}var bf={get X(){return et},get Q(){return rt},get We(){return Zt},get W(){return Gt},get kind(){return Un},get audio(){return Ws},get me(){return xe},el:fn.el,id:Yt,bi:Wn,ip:sh,cue:(n,t)=>Fe(n,t),sound:(n,t)=>dn(n,t),motes:(n,t,e)=>Re(n,t,e),guard:n=>Ae(n),about:()=>Af(),wasText:()=>Tf,entered:!1};async function kd(){Re("drift",7),await Ae(et.walk([Gt.cams.around,Gt.cams.steps],12,Cr())),await rt.ask([{id:"enter",label:Zt.hall.enter}],{tap:!0})}async function Od(n){let t=n.prayers[xe.path||"mind"];await rt.say(t,{delay:1.6})}function Bd(){let n=et.pose(),t={p:n.p,t:n.t,fov:n.fov};return{land:t,port:t}}async function dy(n,t){let e=["heal","memory","future","together"];return t&&rt.say(n.lines,{delay:.8}).catch(()=>{}),rt.guard((async()=>(await rt.wait(t?2.2:.3),new Promise(i=>{let s=o=>{rt.clear(),ki=null,i(o)},r=!et.isStatic,a=r?Yt("pins"):rt.put(fn.el("div","paths"));r||(a.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))");let l=e.map(o=>{let c=fn.el("button",r?"pin":"path");return c.type="button",c.dataset.id=o,c.setAttribute("aria-label",`${n[o].name}，${n[o].hint}，${n[o].duration}${xe.visited.has(o)?"，"+n.visited:""}`),c.append(fn.el("b","",n[o].name),fn.el("span","",xe.visited.has(o)?n.visited:xe.noWrite&&o==="memory"?"":n[o].hint)),c.addEventListener("click",()=>s(o)),a.append(c),c});if(r&&(ki=()=>e.forEach((o,c)=>{let h=et.project(...Gt.anchor(o)),u=l[c],d=u.offsetWidth/2+8,f=u.offsetHeight;u.style.left=Math.max(d,Math.min(et.w-d,h.x))+"px",u.style.top=Math.max(60,Math.min(et.h-f-(xe.visited.size?92:20),h.y))+"px"}),ki()),xe.visited.size){let o=rt.button({label:n.next});o.dataset.id="next",o.addEventListener("click",()=>s("next")),rt.put(o)}})))())}var ki=null,Ic=(n,t,e="again")=>rt.ask([{id:"back",label:t.back},{id:"again",label:n[e],plain:!0}],{delay:.4}),Vd=()=>{rt.lines.replaceChildren();let n=fn.el("p","in","");return n.id="breath",n.setAttribute("aria-live","off"),rt.lines.append(n),n},fy={async heal(n,t){for(await rt.say(n.lines,{delay:.6});;){let e=Vd(),i=Gt.S,s=!1;i.breathOn=1;let r=rt.ask([{id:"back",label:t.back,plain:!0}],{delay:6}).then(()=>{s=!0});for(let a=0;a<6&&!s;a++)for(let[l,o,c,h]of[["in",4,0,1],["hold",2,1,1],["out",6,1,0]]){if(s)break;e.textContent=a===5&&l==="in"?`${n.breath.last}　${n.breath.in}`:n.breath[l],l!=="hold"&&Fe(l==="in"?"breathIn":"breathOut"),et.isStatic||et.tween(o,u=>{i.breath=c+(h-c)*u}),await Promise.race([rt.wait(o),r])}if(s||(rt.clear(),await rt.say(n.done,{delay:.8}),await Ic(n,t)==="back"))return}},async memory(n,t){if(xe.noWrite)return Hd(t);for(await rt.say(n.lines,{delay:.6});;){rt.lines.replaceChildren();let e=await Ja({...n,back:t.back});if(e===null)return;if(e===Pr)return xe.noWrite=!0,Hd(t);Fe("water");let i=Gt.writeWater(e,et);if(et.isStatic&&await rt.say([{text:e,hold:4}]),await Ae(i),await rt.say(n.done,{delay:.2}),Re("memory",7),await Ic(n,t)==="back")return}},async future(n,t){let e=Gt.S,i=Gt.cams;for(xe.noWrite||await rt.say(n.lines,{delay:.6});;){rt.lines.replaceChildren();let s=xe.noWrite?"":await Ja({...n,back:t.back});if(s===null||(s===Pr&&(xe.noWrite=!0,s=""),Fe("lamp"),e.lampOn=!0,Re("future",5.5,{arc:.55}),Ae(et.wait(.8)).then(()=>et.tween(3.5,r=>{e.lamp=r})).catch(()=>{}),s?await rt.say([{text:s,hold:3.5}],{delay:1.2}):await rt.wait(4),await rt.ask([{id:"walk",label:n.walk}],{tap:!0}),await Ae(et.walk([i.futureTurn,i.futureWalk,i.futureEnd],15,{...Cr(),bob:.8})),rt.say(xe.noWrite?n.done.slice(0,2):n.done,{delay:.2}).catch(()=>{}),await Ae(et.walk([i.futureEnd2,i.futureBack],7,{bob:0})),await rt.wait(9),await Ic(n,t)==="back"))return;e.lamp=0,e.lampOn=!1,Re("stars",4),rt.clear(),await Ae(et.walk([i.futureWalk2||i.future],7,{bob:.5}))}},async together(n,t){rt.say(n.lines,{delay:.6}).then(()=>{i&&(e=Vd())}).catch(()=>{});let e=null,i=!0,s="",r=setInterval(()=>{let a=Yc(Date.now()/1e3);e&&e.isConnected&&a.phase!==s&&(e.textContent=n.breath[s=a.phase])},80);try{for(;;)if(await rt.ask([{id:"back",label:t.back,plain:!0}],{delay:8,note:n.note})==="back"){i=!1,clearInterval(r),rt.lines.replaceChildren(),await rt.say([{...n.done[0],hold:3.2}],{delay:.3});return}}finally{i=!1,clearInterval(r)}}};async function Hd(n){let t=setInterval(()=>{Gt&&Gt.drop&&(Gt.drop(et),Fe("water"))},9e3/rt.speed);try{Gt.drop(et),Fe("water"),await rt.ask([{id:"back",label:n.back}],{delay:1.5})}finally{clearInterval(t)}}async function Sf(n,t){rt.clear(),Fe("paper");let e=new Date,i=await Ae(Kx(Zt,{path:xe.path,word:xe.word,blank:xe.care&&!xe.word,now:e})),s=fn.el("div","sheet"),r=new Image,a=fn.el("p","note",n.saveNote),l=fn.el("div","row"),o=rt.button({label:n.save}),c=rt.button({label:n.again,plain:!0});r.src=i.url,r.alt=`${n.paper.alt}。${i.text}`,a.setAttribute("role","status"),a.style.margin="0",l.append(o,c),s.append(r,l,a),Yt("skip").hidden=!0,rt.put(s);let h=u=>String(u).padStart(2,"0");o.addEventListener("click",async()=>{let u=await Jx(i.blob,i.url,`意識廟-${e.getFullYear()}${h(e.getMonth()+1)}${h(e.getDate())}.png`);a.textContent=u?n.saved:n.saveFallback,u&&Fe("paper")}),rt.say(n.end,{delay:2}).catch(()=>{});try{await Ae(new Promise(u=>c.addEventListener("click",u)))}finally{i.url.startsWith("blob:")&&URL.revokeObjectURL(i.url)}throw xe=ih(),document.body.classList.remove("care"),new qs("world")}async function sh(n){if(n){let e=!1;try{e=await Ws.unlock()}catch{e=!1}e===!1&&(n=!1)}try{Ws.setMuted(!n)}catch{}let t=Yt("sound");t.dataset.on=String(n),t.setAttribute("aria-label",n?Zt.ui.soundOff:Zt.ui.soundOn),t.title=t.getAttribute("aria-label")}function py(){let n=Zt.ui;Yt("skip").textContent=n.skip,Yt("exit").textContent=n.exit,Yt("help").textContent=n.help,Yt("about").textContent=n.about,Yt("about").classList.add("top"),Yt("sound").setAttribute("aria-label",n.soundOn),Yt("sound").title=n.soundOn,Yt("skip").addEventListener("click",()=>Hc("next")),Yt("help").addEventListener("click",()=>rt.help()),Yt("about").addEventListener("click",Af),Yt("sound").addEventListener("click",()=>sh(Yt("sound").dataset.on!=="true")),Yt("exit").addEventListener("click",async()=>{let t=await rt.confirmExit();t==="paper"?(Wc=!0,Hc("leave")):t==="leave"&&Ef()})}async function Af(){await rt.about(!et.isStatic)==="text"&&(Tf=!0,_f())}var Tf=!1,Wc=!1;{let n=Gc.leave;Gc.leave=async()=>{if(!Wc)return n();Wc=!1,await rt.veil(!0,"#d9cfbf"),rt.clear(),dn("leave",4),et.isStatic&&et.show("leave"),await Wn("precinct",{mood:"morning"}),rt.scene("leave",Zt.leave.action,Zt.leave.alt),et.place(Gt.cams.leaveFar),Re("gate",5),rt.veil(!1).catch(()=>{}),await Sf(Zt.leave,Zt.ui)}}async function Ef(n){xe=ih(),document.body.classList.remove("care"),dn(null,2.5),setTimeout(()=>{document.body.classList.contains("left")&&sh(!1)},2600),rt.signal=null,Ka.abort(new qs("none")),await new Promise(i=>setTimeout(i,60)),rt.signal=null,rt.clear(),await rt.veil(!0,"#16140f"),et.setWorld(null),Gt=null,Un="";for(let i of["skip","exit"])Yt(i).hidden=!0;Yt("heading").textContent=Zt.meta.title,Yt("alt").textContent="",document.body.classList.add("left");let t=fn.el("p","in",n?Zt.safety.urgent:Zt.ui.exited);if(rt.lines.append(t),n){let i=fn.el("a","act callnow",Zt.safety.call);i.href="tel:1925",rt.put(i),document.body.classList.add("care")}let e=rt.button({label:Zt.leave.again,plain:!0});rt.put(e),Yt("ui").style.zIndex=4,e.addEventListener("click",()=>{document.body.classList.remove("left","care"),Yt("ui").style.zIndex="",Vs=!1,Xa=!1,bf.entered=!1,Mf("world")})}function my(){let n=[Yt("stage"),Yt("plain")],t=null,e=0,i=0,s=0,r=0,a=0,l=!1,o=0;for(let m of n){m.addEventListener("pointerdown",g=>{if(!et.control&&t===null){t=g.pointerId,e=s=g.clientX,i=r=g.clientY,a=performance.now(),l=!1;try{m.setPointerCapture(t)}catch{}o=setTimeout(()=>{et.orbit||(!l&&et.walking?et.hold(!0):!l&&rt.primary&&!et.walking&&(rt.primary(),et.held=!0,setTimeout(()=>et.walkState&&et.held&&et.hold(!0),60)))},380)}}),m.addEventListener("pointermove",g=>{if(et.motes&&et.motes.point(g.clientX/innerWidth*2-1,1-g.clientY/innerHeight*2),g.pointerId!==t)return;let p=g.clientX-e,M=g.clientY-i;e=g.clientX,i=g.clientY,!l&&Math.hypot(e-s,i-r)>9&&(l=!0,et.held||clearTimeout(o)),l&&et.turn(-p*.0032,M*.0026)});let v=g=>{if(g.pointerId!==t)return;t=null,clearTimeout(o);let p=performance.now()-a<380&&!l;if(et.held){et.hold(!1);return}p&&g.type==="pointerup"&&!et.orbit&&c()};m.addEventListener("pointerup",v),m.addEventListener("pointercancel",v)}let c=()=>{if(et.walking)return et.resume();if(rt.primary)return rt.primary();rt.advance&&rt.advance()};addEventListener("keydown",m=>{if(Yt("panel").open||et.control)return;let v=document.activeElement,g=v&&/^(INPUT|TEXTAREA)$/.test(v.tagName),p=v&&/^(BUTTON|A)$/.test(v.tagName);if(g)return;if(m.code==="Space"&&!p){if(m.preventDefault(),m.repeat){et.walking&&!et.held&&et.hold(!0);return}c()}let M={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[m.key];M&&(et.turn(...M),m.preventDefault())}),addEventListener("keyup",m=>{m.code==="Space"&&et.held&&et.hold(!1)}),addEventListener("resize",()=>requestAnimationFrame(()=>ki&&ki()));let h=null,u=()=>{let m=et.walkState,v=m&&!m.auto&&!et.held&&m.v<.2;v&&!h&&!rt.acts.childElementCount?(h=rt.put(rt.button({label:wf()})),h.dataset.id="resume",h.addEventListener("click",()=>et.resume())):!v&&h&&(h.remove(),h=null)},d=0,f=m=>{if(u(),et.motes){let v=document.body.classList;et.motes.text=[v.contains("bare")?0:1,v.contains("over")&&rt.lines.childElementCount?1:0]}ki&&m-d>90&&(d=m,ki()),requestAnimationFrame(f)};requestAnimationFrame(f)}addEventListener("unhandledrejection",n=>{n.reason instanceof qs&&n.preventDefault()});ly();
