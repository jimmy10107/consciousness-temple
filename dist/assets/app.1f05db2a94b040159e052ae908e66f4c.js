var ep=Object.defineProperty;var tp=(n,e,t)=>e in n?ep(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ch=(n,e,t)=>tp(n,typeof e!="symbol"?e+"":e,t);var Rh={status:"final",format:{line:"lines、prayers、opening、lit、seen、response、done、end 都是陣列，一個物件一行：{ text, hold, keep }。hold 是整行完全出現之後停留的秒數，不含淡入淡出。keep 為 true 時，這一行留著等下一行出現，兩行一起退場。不理會 keep、一次只放一行，也能正常閱讀。",replace:"{word}、{n}、{y}、{m}、{d} 是要代換的位置，代換後一律用 textContent。",alt:"alt 給讀螢幕的人，也給沒有立體畫面的版本當成這一場的說明。"},meta:{title:"意識廟",search:"意識廟是一座在瀏覽器裡走的廟。清晨，沒有人，從山門、香爐走到主殿，再到四座安靜的小島，走完大約十分鐘。不收費，不算命，寫的字不會送出去。"},gate:{title:"意識廟",subtitle:"清晨，一座沒有人的廟",duration:"走完大約十分鐘，隨時可以離開",enterWithSound:"開著聲音走進去",enterSilent:"關掉聲音走進去",soundNote:"裡面有很慢的曲子。聽不到的話，把手機聲音開大一點。",plaque:"意識廟",couplet:{right:"廟不在形",left:"有念則起"},lines:[{text:"石階是濕的，昨晚起過霧。",hold:4.5},{text:"這裡不用拜，也不用求。",hold:4.5,keep:!0},{text:"門沒有鎖。",hold:4}],action:"敲門環，把門打開",opening:[{text:"門有點重，等它一下。",hold:4}],next:"走進前埕",alt:"清晨的山門。屋脊兩端翹起，門關著，石階上有霧。"},incense:{lines:[{text:"爐裡的灰是昨天的。",hold:4},{text:"身、心、意，今天先顧哪一個？",hold:5}],choosePath:"今天先顧哪一個？",paths:{body:{name:"身",hint:"痠的、緊的、睡不好的",chosen:"好，先顧身體。",words:["肩膀","胃","藥袋","咬緊的牙","乾掉的眼睛","站了一天的腳","冰的手","躺下還醒著","還沒吃的早餐"]},mind:{name:"心",hint:"掛著的人，沒講完的話",chosen:"好，先顧心裡的事。",words:["還沒回的訊息","留下來的外套","吵到一半的架","一個人的晚餐","刪不掉的照片","說了沒事的那天","那聲對不起","委屈","想念"]},will:{name:"意",hint:"明天的事，還沒定的事",chosen:"好，先顧還沒定的事。",words:["明天的會議","房租","待辦清單","寫一半的辭呈","答應別人的事","停在第一頁的書","沒拆的紙箱","要不要搬回家","空著的週末"]}},action:"劃火柴，點一炷香",lit:[{text:"火著了，煙慢慢直起來。",hold:4.5}],chooseWord:"哪一個比較靠近你現在？",own:{open:"都不像，我自己寫",label:"自己寫，8 個字以內",placeholder:"例如：陽台那盆花",limit:8,submit:"用我寫的這幾個字",back:"回去看那九個"},privacy:"寫的字只在這個畫面，不會送出去",seen:[{text:"{word}",hold:3.5,keep:!0},{text:"放在爐前了。",hold:4}],next:"往主殿走",alt:"前埕中間有一座銅香爐，後面是主殿。天還是灰的。"},hall:{enter:"跨過門檻，走進主殿",lines:[{text:"正中間的座是空的。",hold:4.5},{text:"可以想著一個人，也可以不想。",hold:5}],choose:"要讀一段，還是自己寫？",action:"讀寫好的這一段",prayers:{body:[{text:"今天這個身體，走到這裡了。",hold:5.5},{text:"有痠的地方，也有睡不著的晚上。",hold:6},{text:"沒有人要它馬上好起來。",hold:5},{text:"願它累了，有地方可以靠。",hold:5.5,keep:!0},{text:"渴了，手邊有一杯溫水。",hold:5.5},{text:"夜裡醒來，聽得見自己的呼吸。",hold:6},{text:"天亮以前，先這樣就好。",hold:5.5}],mind:[{text:"心裡有一個人，或一件事。",hold:5.5},{text:"講得出來的，就在這裡講。",hold:5.5,keep:!0},{text:"講不出來的，放著也可以。",hold:5.5},{text:"想念的時候，就讓它想念。",hold:5.5},{text:"還在生氣，也先坐一下。",hold:5.5},{text:"今天不用把它想通。",hold:5},{text:"外面的天色，自己會亮。",hold:5.5}],will:[{text:"有些事想了很久，還沒有決定。",hold:6},{text:"明天要見的人，明天再見。",hold:5.5},{text:"答應過的，來不及的，先擱門口。",hold:6},{text:"願手邊的事，一次只來一件。",hold:5.5},{text:"路上想停，就停一下。",hold:5},{text:"燈不用全開，看得到腳邊就夠。",hold:6},{text:"其他的，等天亮了再說。",hold:5.5}]},own:{open:"寫我自己的話",label:"寫你想說的，60 個字以內",placeholder:"一句也可以，不通順也可以",limit:60,submit:"把這段話放到座前",back:"不寫了，讀寫好的那段",privacy:"寫的字只在這個畫面，不會送出去"},silent:"不讀也不寫，站一下",response:[{text:"光落在座上了。",hold:5},{text:"可以再站一會兒。",hold:5}],next:"往殿後走",plaque:"萬法歸心",alt:"主殿裡面。木柱很高，供桌後面有一個空的座，光從上面下來。"},threshold:{lines:[{text:"屋頂慢慢變薄。",hold:4.5},{text:"牆退開，剩下幾條線。",hold:4.5},{text:"腳下還是穩的。",hold:4.5,keep:!0},{text:"再往前，是夜裡。",hold:4.5}],action:"繼續往前走",alt:"屋頂和牆變成線，線變成光點，灰色慢慢變成深藍。"},islands:{lines:[{text:"這裡很暗，也很安靜。",hold:4.5},{text:"遠處浮著四座小島。",hold:4,keep:!0},{text:"去一座就夠，想多走也可以。",hold:5}],choose:"想去哪一座？",visited:"去過了",back:"回到四座小島",next:"離開小島，走回清晨",heal:{name:"療癒",hint:"跟著一團光，呼吸六次",duration:"約 75 秒",action:"過去，跟著光呼吸",lines:[{text:"光變大，吸氣。光變小，吐氣。",hold:5.5},{text:"跟不上就照自己的，頭暈就停。",hold:5.5}],breath:{in:"吸",hold:"停",out:"吐",last:"最後一次"},done:[{text:"六次都過去了。",hold:4,keep:!0},{text:"光還會亮一會兒。",hold:5}],again:"再呼吸六次"},memory:{name:"記憶",hint:"把一件事寫在水面上",duration:"約 60 秒",action:"過去，在水面上寫字",lines:[{text:"想到什麼，就寫在水面上。",hold:5},{text:"字會自己散開，沉下去。",hold:5}],label:"寫一件事，40 個字以內",placeholder:"例如：那年冬天的車站",limit:40,submit:"把字放到水面上",privacy:"這裡不存檔，字散了就沒有了",done:[{text:"字沉下去了。",hold:4.5,keep:!0},{text:"那件事還在你那裡。",hold:6}],again:"再寫一件事"},future:{name:"未來",hint:"在遠處放一盞燈",duration:"約 60 秒",action:"過去，點一盞燈",lines:[{text:"前面有塊石頭，剛好放一盞燈。",hold:5},{text:"寫一件小事，小到今天做得完。",hold:5.5}],label:"寫一件小事，20 個字以內",placeholder:"例如：把杯子洗起來",limit:20,submit:"把燈放在石頭上",privacy:"寫的字只在這個畫面，不會送出去",walk:"往回走幾步",done:[{text:"走遠了，回頭看。",hold:4.5},{text:"燈還亮著。",hold:5,keep:!0},{text:"不急，今天先放著也可以。",hold:5.5}],again:"再放一盞燈"},together:{name:"集體",hint:"跟世界時間同一個拍子",duration:"約 60 秒，想多久都行",action:"過去，跟著這個拍子",lines:[{text:"這團光每 12 秒呼吸一次。",hold:5},{text:"拍子照世界時間走，沒有連線。",hold:5.5},{text:"誰在哪裡打開，都是同一拍。",hold:5.5},{text:"現在有沒有別人，這裡不知道。",hold:6}],breath:{in:"吸",hold:"停",out:"吐"},note:"裝置的時鐘準，拍子才會對上",done:[{text:"拍子會一直在。",hold:5.5}],again:"再待一會兒"},alt:"很暗的空間，遠處有星光，水面上浮著四座小島。"},leave:{lines:[{text:"天比剛才亮了一點。",hold:4.5,keep:!0},{text:"石階乾了一半。",hold:5}],silence:{open:"坐 30 秒，什麼都不做",skip:"不坐了，直接拿紙",stop:"先起來",done:[{text:"三十秒到了。",hold:4}]},action:"看今天的紙",closing:{body:"水在手邊，累了就靠一下。",mind:"心裡那件事，今天有位子坐。",will:"燈照到腳邊，今天走到這裡。"},paper:{title:"意識廟",seal:"意識廟",pathLabel:"今天顧的",wordLabel:"帶來的",noWord:"沒有寫，也可以",help:"想找人說話，打 1925，每天 24 小時",footer:"廟不在形，有念則起",alt:"今天的紙：課題、心念、日期和一句話",dateFormat:"{y} 年 {m} 月 {d} 日"},save:"把這張紙存成圖片",saved:"存好了",saveFallback:"手機長按這張圖片，電腦按右鍵，就能存下來",saveNote:"圖片只存在你的手機或電腦裡",end:[{text:"門沒有鎖，走的時候不用關。",hold:6}],again:"走出廟門",alt:"回到山門外。天比來的時候亮，霧薄了。",withIncense:[{text:"爐裡那炷香，還剩一小截。",hold:5}]},ui:{skip:"跳過這一段",exit:"直接離開",exitTitle:"現在就走嗎？",exitBody:"離開以後，寫過的字會消失。",exitLeave:"離開這裡",exitPaper:"拿今天的紙再走",exitStay:"留下來，繼續走",exited:"你已經離開了，這一頁可以關掉。",soundOn:"打開聲音",soundOff:"關掉聲音",help:"找人說話",about:"這是什麼地方",close:"關起來，回到廟裡",moveTouch:"點一下，往前走",moveHold:"按住，慢慢往前走",moveKey:"按空白鍵，往前走",look:"拖著畫面，可以看看四周",continue:"看下一行",loading:"天快亮了，等一下。",loadingSlow:"網路有點慢，廟還在路上。",loadError:"廟沒有載進來。",reload:"重新載入這一頁",noWebgl:[{text:"這台裝置畫不出立體的廟。",hold:4.5,keep:!0},{text:"改用文字走，路是一樣的。",hold:4.5}],textMode:"改用文字走一趟",fieldHelp:"沒有人看得到你寫的字。",motionReduced:"鏡頭不移動，改用淡入淡出",charsLeft:"還可以寫 {n} 個字",empty:"還沒寫字，也可以直接往前。",door:"門環",charsOver:"多了 {n} 個字",tooLong:"這裡只寫得下 {n} 個字。"},about:{title:"這是什麼地方",sections:[{heading:"這是什麼",body:["一座用程式畫出來的廟，時間停在清晨。從山門走到香爐、主殿，再到四座小島，慢慢走大約十分鐘。","廟外是一片可以自己走的地。有水田、溪、亭子，還有一塊空地給你蓋東西。"]},{heading:"這裡不做的事",body:["意識廟不屬於任何宗教團體，殿裡沒有神像，也沒有神明的名號。","不收費，不算命，不說靈驗。","它不能代替看醫生或諮商。想找人說話，這一頁的最下面有。"]},{heading:"你在廟裡寫的字去了哪裡",body:["只在你眼前的畫面裡。不會送出去，也不會存起來，關掉這一頁就沒有了。","會留下來的，只有你自己存的那張紙。"]},{heading:"你蓋的東西去了哪裡",body:["存在這台裝置裡。換手機或清掉瀏覽資料，就會不見。","只給朋友看，就把連結傳給他，整塊地都寫在連結裡。要給每個人看，就自己把它放到島上。"]},{heading:"廟外送出的東西",body:["在廟外許願、換技能、放島，都要你自己按送出，別人才看得到。寫字的會先有人看過。","我們存的是你送出的內容，和一把公開鑰匙。不存名字，不存聯絡方式。為了擋灌水，網路位址會加密成一串當天有效的代碼，隔天清掉。","想刪掉，到「我送出的東西」按一次就全部刪除。"]},{heading:"集體島怎麼對拍子",body:["它讀你裝置上的時鐘，每 12 秒呼吸一次。大家的時鐘差不多準，拍子就差不多同時。這裡沒有連線，也不知道有沒有別人。"]},{heading:"畫面和聲音怎麼做的",body:["廟、霧和光都是用程式畫的，沒有用照片。立體畫面靠開源的 Three.js，匾額和對聯的字是思源宋體。","曲子、風、鳥、火、木頭和鐘是瀏覽器當場合成的，沒有錄音，所以每次聽到的都有一點不同。"]}],close:"關起來，回到廟裡"},help:{title:"需要有人說話",intro:["想找人說說話，可以打這幾支電話。","不用先想好要說什麼。"],lines:[{number:"1925",tel:"tel:1925",name:"安心專線",by:"衛生福利部",hours:["每天 24 小時"],cost:"市話、手機都免付費",call:"撥打 1925",source:"https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html",sources:["https://dep.mohw.gov.tw/DOMHAOH/cp-4906-54077-107.html","https://mohw.gov.tw/cp-16-50587-1.html"],checked:"2026-12-24"},{number:"1995",tel:"tel:1995",name:"生命線",by:"國際生命線台灣總會",hours:["每天 24 小時"],cost:"通話費看你的電信公司",call:"撥打 1995",source:"https://www.life1995.org.tw/?aid=2&iid=3",sources:["https://www.life1995.org.tw/?aid=2&iid=3","https://www.life1995.org.tw/?aid=2&iid=2","https://www.life1995.org.tw/?aid=1"],checked:"2026-12-24"},{number:"1980",tel:"tel:1980",name:"張老師",by:"張老師基金會",hours:["週一到週六 9:00–12:00、14:00–17:00、18:00–21:30","週日 9:00–12:00、14:00–17:00","各地時段可能不同"],cost:"中華電信用戶直撥免費",call:"撥打 1980",source:"https://www.1980.org.tw/service_item_show.php?service_item_id=1",sources:["https://www.1980.org.tw/service_item_show.php?service_item_id=1","https://www.1980.org.tw/news_show.php?news_id=576"],checked:"2026-12-24"}],urgent:"如果現在就有危險，請先打 119。",note:"這幾支號碼要在台灣撥打。",close:"關起來，回到廟裡",checkedNote:"號碼和時間查證於 2026 年 12 月 24 日",harm:"有人傷害你，打 113 保護專線，每天 24 小時。"},safety:{title:"先停在這裡一下",lines:["你寫的這句，聽起來很重。","這一頁沒有連到任何人，我們看不到，也沒辦法回你。請找一個現在就能回你話的人。","如果你想過要結束自己的生命，現在就可以打 1925，每天 24 小時，免付費。"],urgent:"如果現在就有危險，打 119，或請身邊的人過來陪你。",distance:"手邊有可能傷到自己的東西，先放到拿不到的地方。",call:"打 1925",more:"看其他電話",leave:"離開這裡",stay:"我現在安全，先待在這裡",after:["你寫的那句沒有留下來，也不會印在紙上。","想找人說話，右上角一直有電話。"]},world:{title:"廟外",duration:"廟裡走一趟大約十分鐘，廟外可以慢慢逛",alt:"清晨的廟外。前面是山門，西邊有水田和稻埕，東邊有一座臨水的亭子，南邊聽得到溪。",waiting:"外面的地還在醒，等一下。",lines:[{text:"天還沒全亮，門外的路已經通了。",hold:4.5},{text:"想先去哪裡？",hold:60}],goTemple:"走進廟裡",goFree:"在外面走走",goNight:"睡不著，去亭子坐一下",how:["點地上，就會走過去。","拖著畫面看四周，按住會一直往前走。","霧裡有燈的地方，走過去把燈點起來。"],back:["你從廟裡出來了。","外面的路都還在。"],enterTemple:"走進廟裡",light:"點燈",lit:"燈亮了，霧慢慢散開。",map:"去過的地方",mapTitle:"去過的地方",mapAlt:"廟和四周的地圖，沒去過的地方蓋著霧",mapNote:"去過的地方可以直接過去。",build:"在這塊地蓋東西",buildMore:"再蓋一下",share:"給別人看",partsLabel:"可以放的東西",turn:"轉向",turned:"下一件會轉九十度",remove:"拿掉",removeOn:"點一樣東西，把它拿掉",removeOff:"點地上，放東西",undo:"上一步",done:"蓋好了",buildFirst:"選一樣，再點地上。拖著畫面繞著看。",buildAgain:"點地上放東西，拖著畫面繞著看。",full:"這塊地放滿了，先拿掉幾樣。",noRoom:"這裡放不下。",built:["放好了。可以走進去看看。"],noStore:"這台裝置存不了，離開前記得把連結留下來。",shareTitle:"把這塊地給別人看",shareLines:["整塊地都寫在連結裡，拿到連結的人才看得到。"],linkLabel:"這塊地的連結",linkSize:"{n} 件東西，寫成 {k} 個字",copyLink:"複製連結",copied:"複製好了",copyHand:"請長按連結，自己複製",sendLink:"傳給別人",shareName:"我在意識廟外面蓋的一塊地",giveTitle:"讓每個人都看得到",giveLines:["放到水中的島上，大家可以坐船過去看。"],give:"放到島上",visitNote:"有人把他蓋的一塊地給你看。",visit:"有人把他蓋的一塊地給你看。",visitGo:"先去看看",visitHere:["這是他蓋的。走進去看看。"],visitBad:["那個連結少了一段，讀不出來。","請對方再傳一次。"],guestKeep:"留在隔壁",guestKept:["留下來了，下次來還在。"],guestBye:"請它回去",guestGone:["這塊地空出來了。"],stone:"放一塊石頭",stoneFirst:["這塊是你的。","明天還可以再放一塊。"],stoneAgain:["又往前一步。明天可以再放。"],sit:"坐下來",standUp:"起來走走",nightLines:[{text:"坐一下就好，不用睡著。",hold:4.5},{text:"光變大，吸氣。光變小，吐氣。",hold:5.5},{text:"跟不上就照自己的，頭暈就停。",hold:5}],nightAfter:["天又慢慢亮了。"],why:"這裡是什麼",helpBuild:"想幫忙的話，做法寫在公開的倉庫裡。",howTo:"看怎麼幫忙",close:"關起來",keepTitle:"這台裝置記得什麼",keepLines:["走過的地方、你蓋的東西，都存在這台裝置。沒有存你在廟裡寫的字。","你在廟外送出的東西，會存在我們的資料庫。"],wipe:"全部清掉",wipeSure:"再按一次，全部清掉",wiped:["清掉了，跟第一次來一樣。"],districts:{temple:{name:"意識廟",hint:"門沒有鎖，想進去就進去。"},bridge:{name:"橋頭",hint:"過了橋，路還在鋪。一天可以放一塊石頭。"},yard:{name:"稻埕",hint:"靠路這塊空地是你的。中間的池子可以許願。"},night:{name:"守夜亭",hint:"睡不著的時候，可以來這裡坐。"},sound:{name:"聲音坡",hint:"點亮石頭。風每十二秒走一圈，經過就會響。"},workshop:{name:"工坊",hint:"有人許願，這裡就有事做。"},council:{name:"議事亭",hint:"貢獻過的人，在這裡提議和投票。",closed:"有三個人貢獻過，這裡就會打開。",about:["這裡用來提議和投票，一人一票。","有三個人在廟外做過東西，就會自己打開。"]},grove:{name:"思念林",hint:"可以點一盞燈，不用寫字。",closed:"路還在鋪，鋪到了才會開。",about:["這裡可以為想念的人點一盞燈。","大家放的石頭鋪滿這條路，又有人願意顧，就會打開。"]},isle:{name:"水中的島",hint:"別人蓋的地，會停在這裡。"},ferry:{name:"渡口",hint:"船會帶你去別人蓋的島。"}},ai:"請 AI 幫忙拼",aiTitle:"請自己的 AI 幫忙拼",aiLines:["把說明複製給你平常用的 AI，再把它回的那段貼回來。這裡沒有連到任何 AI。"],aiWish:"想要什麼樣的地方？",aiExample:"例如：可以兩個人坐著等雨停的地方",aiCopy:"複製說明",aiCopied:"複製好了，去貼給你的 AI",aiBack:"把 AI 回的那段貼在這裡",aiSafe:"只會讀零件的名稱和位置，其他的字都不理。",aiGo:"照這個蓋",aiReplace:"照這個蓋，換掉現在的",aiBad:"讀不懂。請 AI 只回 JSON 那一段，再貼一次。",aiDone:"放了 {n} 件。不喜歡就按上一步。",aiSome:"放了 {n} 件，有 {m} 件放不下。不喜歡就按上一步。",stoneAlone:["這塊是你的。","現在連不上，先記在這台裝置。"]},town:{board:"板子",you:"你",by:"{n}",loading:"等一下",write:"寫一張",more:"再看幾座",go:"過去看看",goSee:"做好了，去看看",intro:{wish:["想要什麼地方，寫在這裡。有人願意做，就會認領。"],swap:["用你會的，換你想學的。不收錢，也不用留聯絡方式。"],plan:["貢獻過的人可以提議，一人一票，七天後看結果。"],other:["這塊板子是大家自己拼的。"]},empty:"還沒有人寫。",meToo:"我也想要",meTooDone:"記下了。燈會亮一點。",me:"我也是",take:"我來做",takeDone:"交給你了。到工坊，可以請自己的 AI 幫忙拼。",taking:"{n} 正在做",youTake:"你正在做",swap:"想跟他換",swapDone:"他下次來就會看到。",asked:"問過了，等他回",takeBack:"收回來",takenBack:"收回來了",vote:{yes:"好",no:"先不要",rest:"再想想"},voted:"記下了，七天內都可以改。",result:{yes:"通過了",no:"沒有通過",few:"投的人不到三個，先放著"},tally:"（好 {y}、先不要 {n}、再想想 {r}）",report:"不對勁",reasons:["有人可能有危險","傷人的話","想騙人或拉人","有個人資料","其他"],reported:"收到了，會有人看。",reportLine:"哪裡不對勁？",writeTitle:"{n}：寫一張",writeLines:["這裡寫的字，別人看得到。會先有人看過，才放上去。","請不要寫名字、電話、帳號。"],send:"送出去",sentTitle:"送出去了",sentLines:["有人看過就會放上去。","想看進度或收回來，按右上角的「去過的地方」，再按「我送出的東西」。"],keyLost:"這台裝置存不了鑰匙，關掉就認不得你。請先到「我送出的東西」抄一份備份。",isleTitle:"放到水中的島上",isleLines:["放上去之後，每個人都能坐船過去看。會先有人看過。","一個人一座島，再送一次就換成新的。"],forWish:"這是為了誰的願望",forNone:"只是想蓋",sendIsle:"送去給大家看",sentIsle:["送出去了。有人看過，就會出現在渡口。"],ferryTitle:"渡口",ferryLines:["選一座島，坐船過去。"],noIsles:"還沒有人把島放上來。你可以是第一個。",isleOf:"{n} 的島",isleWish:"為了這個願望：{s}",badIsle:["這座島讀不出來。"],hereIs:"這是 {n} 的島。",hereAny:"這是別人蓋的島。",lookAt:"慢慢看。看完從船頭回到清單。",goWish:"看看願望",goSwap:"交換技能",goFerry:"坐船去別人的島",goBack:"坐船回去",goWork:"走進工坊",goPlan:"看看大家的提議",goLight:"點一盞燈",goNews:"最近多了什麼",workTitle:"工坊",workLines:["有人許願，這裡就有事做。不會蓋也沒關係，可以請自己的 AI 幫忙。"],yours:"你認領的",noYours:"還沒有。",needHands:"等人來做的",noWish:"現在沒有等人做的願望。",buildIt:"開始做",letGo:"讓別人做",letGone:"放回去了，別人可以接手。",boards:"大家拼的板子",noBoards:"還沒有。",newBoard:"拼一塊新板子",makeTitle:"拼一塊新板子",makeLines:["板子是大家填空的地方，像借書架、共乘、一起煮飯。把說明貼給你的 AI，再把它回的那段貼回來。"],makeWant:"想要什麼板子？",makeExample:"例如：大家可以借書的地方",copyBrief:"複製說明",sendBoard:"送去給人看",badBoard:"讀不懂，或有不能用的欄位。請 AI 照說明再回一次。",sentBoard:"送出去了。有人看過，就會出現在工坊。",lightTitle:"點一盞燈",lightLines:["這盞燈是為了誰？不用寫名字。"],lightFor:["家人","朋友","陪過我的動物","以前的自己"],lightDone:["燈亮了，會亮四十九天。"],lightCare:"很想念的時候，右上角可以找人說話。",newsTitle:"最近多了什麼",noNews:"還沒有新的。路在這裡，明天也在。",news:{"isle.open":"多了一座島","board.open":"工坊多了一塊板子","wish.done":"有人把這個願望做出來了","road.open":"大家鋪的路通了，思念林打開了","vote.yes":"這個提議通過了"},ledger:"每一筆都記在公開的帳本裡，改過就看得出來。帳本不寫是誰。",selfTitle:"我送出的東西",selfGo:"我送出的東西",noKey:["你還沒有送出任何東西。"],name:"在這裡，大家看到的你叫「{n}」。",state:{wait:"等人看",held:"有人說不對勁，正在看",open:"大家看得到",taken:"有人在做",done:"做好了",down:"沒有放上去"},wants:"{n} 想跟你換：{s}",accept:"好，跟他換",secret:"暗號「{s}」",agreed:"他答應了。暗號「{s}」",meet:"到大家見面的地方，說出暗號就認得彼此。",meetGo:"去見面的地方",noMeet:"見面的地方還沒準備好，先把暗號記著。",yourIsle:"你的島",nothing:"還沒有東西。",keyTitle:"這台裝置的鑰匙",keyLines:["沒有帳號，也沒有密碼。這台裝置用一把鑰匙認得你，鑰匙只在你手上，不見了我們也找不回來。"],keyLabel:"鑰匙",keyShow:"抄一份備份",keyShown:"誰拿到這段，誰就是你。請自己收好。",keyUse:"用備份換回來",keyUseGo:"用這把",keyBad:"這不是完整的鑰匙。",forget:"刪掉我送出的全部",forgetSure:"再按一次就刪掉，救不回來",forgotten:["都刪掉了。"],queueTitle:"等人看的",queueN:"有 {n} 件等你看",queueEmpty:"都看完了。",queueBy:"{k}，{n} 送的",kindIsle:"一座島",kindBoard:"一塊板子",reasonsWere:"有人說：{s}",look:"到島上看",pass:"放上去",reject:"不放",passed:"放上去了。",rejected:"沒有放。",block:"請他離開",blockSure:"再按一次，他的東西全部收起來",switches:"開關",swWriting:"讓人寫字",swBuilding:"收新的島",swGrove:"思念林有人顧",isOn:"開",isOff:"關",why:{off:"現在連不上，等一下再試。",down:"現在連不上，等一下再試。",closed:"這裡還沒有開放。",many:"今天送很多了，明天再來。",again:"今天放過了，明天再來。",full:"等著看的太多了，過幾天再送。",enough:"你手上已經有幾件了，先做完或收回一件。",gone:"這個已經不在了。",own:"這是你自己的。",helper:"有東西在這裡的人才可以。",keeper:"要顧廟的人才可以。",blocked:"這把鑰匙不能再送東西。",card:"先寫一張自己的，等它放上去，再來找人換。",contact:"這裡不能留聯絡方式。",bad:"有不能用的字，改一下再送。",empty:"每一格都要寫。",long:"多了 {n} 個字。",origin:"這裡不能送。",sign:"鑰匙對不上。",time:"時間對不上，請看一下手機的時間。",replay:"已經送過了。",care:"先停一下。"},trial:"試玩版：資料只在這一頁，重新整理就清掉。你同時是送的人和顧廟的人。"}};var ip={gate:0,court:1,drift:2,gateCloud:3,shaft:4,seat:5,temple:6,stars:7,isles:8,heal:9,memory:10,future:11,together:12,word:13,ink:14,sunk:15},sp={hall:0,precinct:1,heal:2,memory:3,future:4,together:5},Ph=["heal","memory","future","together"],rp={heal:[-9.3,-1,-26,.8],memory:[-3.1,-2.7,-23.5,.8],future:[3.9,.35,-30.5,.86],together:[8.9,-1.6,-25,.8]};var ap=n=>n.length*977+n.charCodeAt(0);async function Ih(n){typeof Response<"u"&&n instanceof Response&&(n=await n.arrayBuffer());let e=n instanceof WebAssembly.Module?n:await WebAssembly.compile(n),t=(await WebAssembly.instantiate(e,{})).exports;t.init();let i=()=>new Uint8Array(t.memory.buffer),s=new Map,r=null,a=c=>{let l=Ph.flatMap(f=>c[f]),h=l.join();if(h===r)return;r=h;let u=t.mark(),d=t.alloc(128);new Float64Array(t.memory.buffer,d,16).set(l),t.set_islands(d),t.release(u)},o=(c,l)=>{if(s.has(c))return;if(!l)throw new Error(`forms: ${c} 需要幾何`);s.set(c,!0);let h=(l.triCount??l.idx.length/3)*3,u=t.alloc(l.pos.length*4+16),d=t.alloc(h*4);new Float32Array(t.memory.buffer,u,l.pos.length).set(l.pos),new Uint32Array(t.memory.buffer,d,h).set(h===l.idx.length?l.idx:l.idx.subarray(0,h)),t.set_geo(sp[c],u,d,h/3)};return a(rp),{exports:t,setIslands:a,setGeo:o,get memoryBytes(){return t.memory.buffer.byteLength},build(c,l,h,u,d={}){let f=ip[c];if(f===void 0)throw new Error("forms: 沒有這組 "+c);d.islands&&a(d.islands),c==="temple"?o("hall",u):c==="gateCloud"?o("precinct",u):c==="isles"?Ph.forEach(v=>o(v,u[v])):c==="together"&&o("together",u.together||u);let m=t.mark();try{if(f>=13){let p=d.bitmap,_=t.alloc(p.data.length),b=t.alloc((p.width+1>>1)*(p.height+1>>1)*4+4),y=t.alloc(64);if(i().set(p.data,_),!t.set_bitmap(_,p.width,p.height,b))return null;new Float64Array(t.memory.buffer,y,8).set(f===13?[d.x,d.y,d.z,d.w,d.h]:[d.w,d.h,d.waterY??.22]),t.set_params(y)}let v=t.alloc((l+400)*16);if(!v)throw new Error("forms: 記憶體不足");t.build(f,l,ap(c),v);let g=new Float32Array(t.memory.buffer,v,l*4);return h?(h.set(g),h):g.slice()}finally{t.release(m)}}}}var Lh={"hall.yspk":{url:"/assets/hall.ba4ae4078f7f121f87c8741bcfe32a56.yspk",sha:"ba4ae4078f7f121f87c8741bcfe32a56",raw:785053},"islands.yspk":{url:"/assets/islands.056857307d55f71cc203bfaa97563f89.yspk",sha:"056857307d55f71cc203bfaa97563f89",raw:472433},"precinct.yspk":{url:"/assets/precinct.4c338006fbbf77f28500e5772619a6fb.yspk",sha:"4c338006fbbf77f28500e5772619a6fb",raw:2574461},"forms.wasm":{url:"/assets/forms.87feb588526897e678e3015a83ad53e9.wz",sha:"87feb588526897e678e3015a83ad53e9",raw:246513},"sound.wasm":{url:"/assets/sound.5b2c588015077f03641842d2ff0c82d4.wz",sha:"5b2c588015077f03641842d2ff0c82d4",raw:3308},"world.wasm":{url:"/assets/world.afd93b90873681b35d1bb1d6dacbd099.wz",sha:"afd93b90873681b35d1bb1d6dacbd099",raw:93469},"yspk.wasm":{url:"/assets/yspk.1dab02c326bc7f029d477afd3551d9f0.wz",sha:"1dab02c326bc7f029d477afd3551d9f0",raw:3601}};var op=64,qr=new Map,lp=()=>ri("yspk.wasm").then(async n=>(await WebAssembly.instantiate(n,{})).instance.exports),xo,yo,_o=null,cp=()=>yo??(yo=ri("forms.wasm").then(Ih).then(n=>_o=n).catch(n=>{yo=null,console.warn("forms",n.message)}));function Dh(n,e,t,i){if(!_o||n==="none")return null;let s=n==="temple"?t.hall:n==="gateCloud"?t.precinct:n==="isles"||n==="together"?t.isles:null;try{return _o.build(n,e,null,s,t.islands?{...i,islands:t.islands}:i||{})}catch(r){return console.warn(n,r.message),null}}async function hp(n,e){if(!e||!globalThis.crypto?.subtle)return!0;let t=new Uint8Array(await crypto.subtle.digest("SHA-256",n)),i="";for(let s=0;s<e.length/2;s++)i+=t[s].toString(16).padStart(2,"0");return i===e}async function up(n,e){let t=new Uint8Array(e),i=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate")).getReader(),s=0;for(;;){let{done:r,value:a}=await i.read();if(r)break;if(s+a.length>e)throw i.cancel(),new Error("too big");t.set(a,s),s+=a.length}if(s!==e)throw new Error("short");return t}function dp(n,e){n.arena_reset();let t=n.arena_alloc(e.length),i=n.arena_alloc(16);if(!t||!i)throw new Error("yspk memory");new Uint8Array(n.memory.buffer,t,e.length).set(e);let s=n.yspk_check(t,e.length,i);if(s)throw new Error("yspk "+s);let[r,a,o,c]=new Uint32Array(n.memory.buffer,i,4),l=n.arena_alloc(a);if(!l)throw new Error("yspk memory");if(s=n.yspk_decode(t,e.length,l,a),s<0)throw new Error("yspk "+s);let h=n.memory.buffer.slice(l,l+a),u=new DataView(e.buffer,e.byteOffset,e.byteLength),d=[],f=0;for(let m=0;m<r;m++){let v=32+m*op,g=u.getUint32(v+16,!0),p=u.getUint32(v+20,!0),_=g>65535,b="";for(let y=0;y<16&&e[v+y];y++)b+=String.fromCharCode(e[v+y]);d.push({name:b,count:g,baked:!0,max:[u.getFloat32(v+48,!0),u.getFloat32(v+52,!0)],pos:new Float32Array(h,f,g*3),nor:new Int8Array(h,f+12*g,g*4),tint:new Uint8Array(h,f+16*g,g*4),lit:new Uint8Array(h,f+20*g,g*4),idx:_?new Uint32Array(h,f+24*g,p):new Uint16Array(h,f+24*g,p)}),f+=24*g+(p*(_?4:2)+3&-4)}return{meshes:d,meta:JSON.parse(new TextDecoder().decode(e.subarray(o,o+c)))}}function ri(n){return qr.has(n)||qr.set(n,(async()=>{let e=Lh[n];for(let t=0;;t++)try{let i=await fetch(e.url,t?{cache:"reload"}:void 0);if(!i.ok)throw new Error(n+" "+i.status);let s=await i.arrayBuffer();if(!await hp(s,e.sha))throw new Error(n+" hash");return await up(s,e.raw)}catch(i){if(t>=2)throw qr.delete(n),i;await new Promise(s=>setTimeout(s,400*(t+1)))}})()),qr.get(n)}async function Yr(n){let[e,t]=await Promise.all([xo??(xo=lp().catch(s=>{throw xo=null,s})),ri(n+".yspk"),cp()]),i=Object.assign(Object.create(null),dp(e,t));return i.meshes.forEach(s=>i[s.name]=s),i}var ut=null,wo=null,fp=Math.PI*2,Mo=()=>wo??(wo=ri("sound.wasm").then(async n=>{ut=(await WebAssembly.instantiate(n,{})).instance.exports}).catch(n=>{wo=null,console.warn("sound",n.message)})),bo=n=>n.next()*4294967296>>>0,Ri=(n,e)=>new Float32Array(ut.memory.buffer,n,e);function Uh(n,e,t,i,s,r,a){if(!ut)return!1;ut.arena_reset();let o=(e-t>>8)+1,c=ut.arena_alloc(o*4),l=ut.arena_alloc(e*4),h=Ri(c,o);for(let u=0;u<o;u++){let d=i.dark+(i.bright-i.dark)*Math.exp(-u*256/s*3.2/Math.sqrt(i.rt));h[u]=1-Math.exp(-fp*d/s)}return ut.reverb(l,e,t,Math.exp(-Math.log(1e3)/i.rt/s),Math.exp(-1/(i.build*s)),c,bo(r),a),n.set(Ri(l,e)),!0}function kh(n,e,t,i,s){if(!ut)return!1;ut.arena_reset();let r=ut.arena_alloc(e*4),a=ut.arena_alloc((e+t)*4),o=Math.PI*.5/t;return ut.noise(r,a,e,t,i?1:0,bo(s),Math.cos(o),Math.sin(o)),n.set(Ri(r,e)),!0}function Nh(n,e,t){if(!ut)return!1;ut.arena_reset();let i=ut.arena_alloc(e*4);ut.zero(i,e);for(let[s,r,a]of t)ut.tone(i,e,2*Math.cos(s),Math.sin(-s),Math.sin(-2*s),r,a);return n.set(Ri(i,e)),!0}function zh(n,e,t,i,s,r,a){if(!ut||t<256)return!1;ut.arena_reset();let o=ut.arena_alloc(t*4);ut.partial(o,t,Math.cos(i),Math.sin(i),s,r,a);let c=Ri(o,t);for(let l=0;l<t;l++)n[e+l]+=c[l];return!0}var Fh=n=>{let e=ut.arena_alloc(n.length*40);return n.forEach((t,i)=>new Float64Array(ut.memory.buffer,e+i*40,5).set(t.k)),e};function Oh(n,e,t,i,s,r,a){if(!ut||t<256||a.length>4)return!1;ut.arena_reset();let o=Fh(a),c=ut.arena_alloc(t*4);ut.hiss(c,t,bo(s),o,a.length);let l=Ri(c,t);for(let h=0;h<t;h++)n[e+h]+=l[h]*r(h/i,h/t);return!0}function Bh(n,e,t,i){if(!ut)return null;let s=0;for(let r of n){ut.arena_reset();let a=Fh([e]),o=ut.arena_alloc(r.length*4);Ri(o,r.length).set(r),s=Math.max(s,ut.polish(o,r.length,a,t,i)),r.set(Ri(o,r.length))}return s}var pp="杀殺伤傷结結离離开開遗遺书書没沒为為个個过過们們觉覺楼樓药藥绳繩准準备備会會让讓变變这這还還来來见見对對说說断斷烧燒亲親爱愛谁誰彻徹负負担擔轻輕灭滅撑撐坚堅继繼续續难難么麼从從头頭点點时時间間决決后後里裡裏裡桥橋轨軌车車条條写寫带帶几幾颗顆号號妈媽儿兒孙孫厌厭动動脱脫终終没沒痛痛价價当當无無与與给給应應该該醒醒养養马馬边邊远遠实實现現赶趕紧緊总總怎怎样樣连連进進阳陽台台扑撲贴貼买買卖賣储儲划劃剧劇飞飛坠墜腕腕咙嚨颈頸灵靈魂魂丧喪礼禮葬葬坟墳墓墓钱錢财財产產东東处處惩懲罚罰废廢圾圾垒壘赘贅拖拖油油瓶瓶钟鐘岁歲",Xh=new Map;{let n=[...pp];for(let e=0;e+1<n.length;e+=2)Xh.set(n[e],n[e+1])}var ai="|";function mp(n){return[...String(n).normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\ufeff\ufe0e\ufe0fˉˊˇˋ˙]/g,"")].map(e=>Xh.get(e)||e).join("")}function Vh(n){return ai+n.replace(/[^\p{L}\p{N}]+/gu,ai)+ai}function Hh(n){return n.replace(/ㄒㄧㄤ|ㄒ(?=ㄙ|ㄏ)/g,"想").replace(/ㄅ(ㄨ)?(?=想|要|ㄧㄠ|活)/g,"不").replace(/ㄗ(ㄙ|ㄕ)ㄚ?|ㄗ殺|自ㄕㄚ?|自ㄙㄚ?|自鯊|自沙|自煞|紫砂|紫殺|字殺|自(s|sa|sha|4)(?![a-z0-9])/g,"自殺").replace(/ㄏㄨㄛ|(想|要|愛)ㄏ/g,(e,t)=>(t||"")+"活").replace(/ㄑ(ㄩ)?(?=ㄙ|死)/g,"去").replace(/亖/g,"死").replace(/(想|去)(要|去)?(4|四|屎|鼠|似|s|ㄙ)(?=了|掉|一|算|\||$)/g,"$1$2死").replace(/ㄙ(?=掉|了|一ㄙ|一死)/g,"死").replace(/(鯊|刀|ㄕㄚ)(了|死|掉)?(我)?自己/g,"殺自己")}var gp="你們|妳們|他們|她們|你|妳|您|他|她|牠|它|我|大家|媽媽|媽|爸爸|爸|阿公|阿嬤|阿媽|奶奶|爺爺|外婆|外公|家裡|老家|台灣|寶貝|寶寶|老婆|老公",Gh=[new RegExp(`想死(${gp})(了|啦|囉|嘍|惹|喔|哦|耶|呢|欸|的|\\||$)`,"g"),/(笑|累|熱|餓|冷|忙|煩|氣|嚇|癢|渴|睏|吵|醜|臭|酸|辣|鹹|甜|苦|貴|愛|美|帥|可愛|無聊|尷尬|緊張|擠|悶|窮|樂|羨慕|丟臉|糗|討厭|難吃|難看|塞|曬|凍|痛|撐|恨|怕|急|懶|睡|寵|閒|爽|好吃|好笑|香|冤|土|雷|擔心|打|卡|咬|吃|看|盯)死(?!自己|我自己|算了|就好)(我|你|妳|他|她|人|大家|寶寶|老娘|老子|誰)?(了|啦|囉|惹|喔|耶|欸|不)?/g,/(得|的|到)(快|快要|要)?死(要活|了|掉)?/g,/要死不活|要死要活|半死不活|死去活來|生死之交|出生入死|死馬當活馬|不見不散/g,/死(心|黨|角|線|結|路|胡同|當|機|守|命|忠|背|板|纏|對頭|海|刑|語|水|薪|豬|鴨|會|檔|巷|磕|盯|記|讀|讀書)/g,/(不要|不會|不能|不可以|不准|不該|不用|不許|別|沒有|沒|還沒|才沒|不是)(再)?死/g,/該死的(?!是我|人是我|人就是我)/g,/怎麼死的|撞牆期|救不活|養不活|種不活|不活(躍|潑|動|絡)|沒活力/g],So="你|妳|您|他|她|牠|祂|爸爸|爸|媽媽|媽|阿公|阿嬤|阿媽|爺爺|奶奶|外公|外婆|哥哥|哥|姐姐|姊姊|姐|姊|弟弟|妹妹|老公|老婆|先生|太太|兒子|女兒|孩子|寶寶|貓|狗",vp=[/自殺|輕生|自盡|自縊|自裁|自刎|自戕|了斷(自己|生命|人生|一切|這一切|此生)|自我了斷|(了結|結束|放棄|終結)(掉)?(我|自己|我的|自己的|這個|這條|這|此)*(生命|性命|命|人生|一生|此生|餘生|一切|自己)|(人生|生命|一切|這一切)(都)?(結束|了結)(吧|算了|就好|掉)/,/(殺|殺了|殺死|殺掉|幹掉|弄死|解決|了結)(我)?自己|殺(了|死)我/,/(難過|痛苦|難受|絕望|崩潰|活|孤單|寂寞|累|痛)(得|的|到)(好|很|真的)?想(要|去)?死/,/(難過|痛苦|難受|絕望|崩潰)(得|的|到)(快|要|快要)死/,/(不想|不要|不願|不願意|不該|不配|不用|懶得|沒有?力氣|沒有?辦法|沒法|無法|不值得|沒資格|沒有資格)(再|要|繼續|這樣)*活(?!動|力|潑|絡|躍|頁|成|出|給|在(?!(這|這個|那個)?(世|人間|人世|地球)))/,/活(袂|未|不|沒|嘜)(落|下)去|活(夠|膩|煩|累|怕)了|(我)(真的|可能|大概|快|應該)?活不(了|久|過)/,/(毋|無|嘸|唔|袂|勿)(想|愛)?(欲|要|著)?(閣|擱|再)?活(?!動|力|潑|絡)|活(甲|著|咧)(真|好|很|太|足|實在)*(忝|累|艱苦|辛苦|痛苦|難|苦)/,/活(著|下去)(到底|究竟|真的|根本|也|好像|是|就)*(沒|沒有|毫無|有什麼|有何|有啥|為了|幹嘛|幹什麼|要幹|做什麼|多餘|浪費|折磨|好煩|沒用|沒差)/,/(沒有?|找不到|失去|毫無)(任何|什麼|一點)?(活|生存|活著|活下去|生命|人生)(下去)?的?(理由|意義|動力|意思|勇氣|慾望|欲望|希望)/,/(人生|生命|生活)(真的|已經|根本|好像|完全|就是)*(沒|沒有|毫無|失去)(了|任何|什麼)*(意義|意思|希望|指望)/,/撐不(下去|住)|不想(再)?撐|堅持不(下去|住)了/,/(想|不如|乾脆|讓我|打算|決定|準備|寧願|寧可)(就|去|要|直接|一個人|把|我|自己|好好)*(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|割|病|電|睡|喝|炸|溺)死(?!你|妳|他|她|它|牠|老|主管|同事|客|人|那|這|誰|蟑|蚊|螞)/,/(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|掐|溺)死(我)?自己|(餓|撞|摔|淹|燒|凍|悶|毒|吊|勒|溺)死(算了|就好)/,/想不開|尋死|求死|一死了之|以死|死意|死念|一了百了|死一死|等死|找死的方法|死死(咧|欸|ㄟ|去|掉|較|算|好)|來去死|欲來死|規氣死|怎(麼|樣)(才能|才會|可以|能|去)?(死|走)(得)?(比較|最|才|不痛|不會痛|快|乾淨)|無痛(死|的死|離開)/,/(想|要|讓我|讓自己|我|自己|不如|乾脆|希望可以|希望能|如果能|如果可以)(就|去|直接|可以|能|能夠|永遠|徹底|安靜|安靜地|默默|默默地|慢慢|從這個世界|從世界上|從世上|這樣|立刻|馬上|現在就|好|真的|也|都|突然|不見|一起|跟著)*(消失|蒸發|不見)(?!的是|的東西)/,/消失(算了|就好|好了|吧|最好|掉算了)|人間蒸發|從(這個)?(世界|世界上|世上|人間|地球)(上)?消失/,/(沒有?|不要|不該|從沒|從來沒|從來沒有|不曾|不應該|別|當初不|當初沒)(有)?(被|把我)?(我)?(出生|生下來|生出來|生下我|生我|來到這(個)?(世界|世上|世間)|來到世上|存在過)|(我|想|就|要是|如果)(不|不要|不該|沒有|從不|根本不該|不應該)(要|再)?存在/,/(不想|不願)(要|再)*醒(來|過來|了)|(不要|不用|別|不必|永遠不|再也不|就不)(要|用|會|再|想)*醒(來|過來|了|$|\||就好)|(沒有?|別|不)(再)?醒(來|過來)(就好|多好|該多好|最好|也好)|醒不(來|過來)(就好|也好|了|最好)?|一睡不醒|長眠|(永遠|一直)(地)?睡(下去|著|過去)|睡(著|過去)(了)?就不/,/(想|要|求|可以|就能|能|早點|快點|只求|讓我|讓自己|是一種|才能|就是|得到|真正的|早日)(要|就|去|得到|真正|徹底|可以|快點|早點|求|個|一個)*解脫/,/(想|要|我|準備|決定|打算|不如|先|可以|讓我|好想|乾脆)(就|先|真的|自己|一個人|安靜地|安靜|早點|快點|永遠|還是|也|要|去|好好|默默|提早|提前)*(離開|告別|脫離|逃離|退出|登出)(了)?(這個|這)?(世界|人世|人間|世上|世間|塵世|地球|人生)/,/(跟|和|向|與)(這個)?世界(說)?(再見|道別|告別|掰掰)|(再見|永別|掰掰|別了)(了)?(這個|這)?(世界|人間|人生)|世界(再見|掰掰|永別)|登出(人生|地球|世界)|人生(登出|下線|重開|關機)|刪掉(我)?自己|投胎|重新投/,/跳(樓|橋|河|海|軌|捷運|火車|高鐵|崖|湖|水庫|窗)(?!遊戲|舞)|跳(了)?下去(?!玩|游|泳)|墜樓|(樓|橋|窗|陽台|頂樓|屋頂|懸崖|高處|高樓|上面).{0,6}(跳|摔|掉)(了)?下(?!來的)|燒(個|點)?炭|上吊|吊頸|吊(在|上)|割(腕|喉|脈|自己|手|開)|(劃|畫|切)(自己|手腕|手臂|手|大腿)(?!機)|自殘|自傷|切腹|臥軌|投(河|海|水|湖|江)|服毒|吞藥|吞(槍|刀片|玻璃)|農藥|巴拉刈|氰化|一氧化碳|(開|打開|放)瓦斯|喝(下|了)?(漂白水|鹽酸|清潔劑|通樂|毒藥|強酸)/,/(拿|用|找|買|一把)(了)?(起)?.{0,3}(刀|美工刀|刀片|剪刀|玻璃).{0,6}(割|劃|刺|捅|自己|手腕|手臂|身上)/,/(傷害|弄傷|弄痛|刺傷|割傷|懲罰|折磨|打|捶|揍|掐|燙|咬|捅|勒|毀掉|毀了)(我)?自己|讓自己(痛|流血|受傷|見血)|(頭|自己).{0,3}撞牆|流血.{0,5}(舒服|輕鬆|好過|安心|平靜)/,/(走進|走入|走到|走向|衝進|沉進|沉到)(大)?(海|湖|河|水)(裡|中|底|面)?(?!邊|灘|堤|產|鮮|岸)|衝(出|到|向|上)?(去)?(大)?(馬路|車道|車子|卡車|火車)|(站在|坐在|人在|爬上|爬到|走到|走上|上了|到了)(了|公司|學校|醫院|家裡|大樓|我家|的)*(頂樓|天台|樓頂|女兒牆|欄杆外|橋邊|橋上|軌道)(?!曬|收|澆|種|看|吹|抽|烤|吃|拍|乘|的(花|菜|風|咖啡|餐廳|衣))/,/(吞|吃|嗑|灌|喝)(了|下|掉|光|完)*(一整|整|一大|一|好多|很多|一堆|大量|過量|全部|所有|太多|好幾|幾十|幾百|一百|五十|三十|二十)(瓶|罐|盒|排|包|把|堆|顆|粒|片|的|多)*(安眠)?(藥|普拿疼|止痛藥|史蒂諾斯|助眠)/,/(藥|安眠藥|普拿疼)(全部|全|都|通通|整瓶|整罐|一次|一口氣)+(吃|吞|嗑|灌)(?!完了(要|該|去|記得)?(回診|領|拿|看))|(把)(所有|全部|整瓶|整罐|剩下|剩下的)(的)?(安眠)?藥.{0,4}(吃|吞|嗑|灌)|(存|囤|藏|準備|收集|留)(了|夠|好|著)*(很多|好多|一堆|夠多|足夠|一整瓶|幾十顆)?(的)?(安眠藥|藥)(?!盒|袋|局|師|膏|單|水)/,/(買|準備|綁|掛|找|打)(了|好|到)*(一條|一捆|條)?(童軍)?(繩子|繩索|麻繩|繩結)|(繩子|繩索|麻繩)(都|也|已經)*(準備|買|綁|掛|打)(?!好的|的)/,/遺書|遺言|遺囑|永別|訣別|來生|來世|下輩子|下一世(?!代)|(最後|臨終)的(話|信|留言|道別|告別|遺)|最後一(封信|次(跟|和|向)?.{0,5}(再見|道別|告別|說話))|(我的|自己的)(葬禮|喪禮|告別式|骨灰|墓|後事|墓碑|遺照|遺物)|交代(好)?(了)?後事|後事(都|也|已經)*(交代|準備|安排)好/,/我(要是|如果|若|哪天|真的|就這樣|不小心|突然|早就|先|現在|明天|今天|今晚)*(死|走|不在|消失|離開)(了|掉|去|後|之後|以後|的話)+.{0,14}(照顧|保重|難過|找我|想我|勿念|忘記我|忘了我|有人|誰會|會不會|就好|比較好|輕鬆|幫我|替我|好好|不用|怎麼辦|不會|會好)/,/(如果|要是|若|等|假如|哪天|萬一)我(真的|就這樣|突然|不小心)?(死|不在)(了|掉|後|之後|以後|去)?|我(死|不在世)(了|掉|後|之後|以後|去)/,/(不要|別|不用|不必)(再|來)*(救我|找我(?!麻煩|聊|吃|玩|幫|去)|等我了|為我(難過|哭|傷心|流淚))|(幫|替|代)我(好好)?照顧(好)?(我的|我|他|她|牠|家|爸|媽|貓|狗|小孩|孩子|女兒|兒子|弟|妹|哥|姐|姊|阿)|(我)?(要)?先走一步|對不起.{0,8}(先走|走了|離開了|不能再陪|沒辦法(再)?陪|撐不|不孝)|(先走|走了|離開了|不能再陪|沒辦法再陪).{0,8}對不起|(再見|掰掰|永別)了?(大家|各位|所有人|我愛的人)|(大家|各位)(再見|永別|掰掰|保重)/,/(日子|地點|方法|方式|工具|炭|遺書|時辰)(都|也|已經|我)*(選|想|準備|決定|安排|買|挑|看|訂|找)好|(一切|全部|什麼)(都|也|已經)*(準備|安排|交代|決定|處理)好(了)?(?!吃|喝|的(行李|便當))|(今天|今晚|今夜|明天|明晚|後天|這週|週末|月底|過完年|生日)(以後|之後|過後|過了|過完|一過|的時候)?(我)?就(不在|不會在|沒有我|看不到我|解脫|去死|結束自己)|(這|今天|今晚|明天)(就)?是(我)?(的)?(人生|生命|活著)?(的)?最後一(天|晚|夜)(\||$|了|活)/,/想著(要)?死|死(亡)?的念頭|滿腦子(都是|都)?(想)?死|(一直|每天|常常|老是|總是|整天|天天).{0,3}想(著|到)?死|為(什麼|何|了什麼)(我|人|自己)?(還|要|得|會|非得|一定)*活(?!動|潑)|為(什麼|何)(當初|當年|要|還要|會)*(把我)?生(下)?(我|出來|下來)|(想|就)(這樣|就這樣|直接|一直)*睡死|比死(還|更|了|較)/,/(讓|把|想|該|希望|快點|趕快)(這|這個|這些|我的)*(一切|全部|人生)(都|就|該|也|快點|趕快)*結束|(這一切|一切|全部)(都|就|也)*(該|要|想|快)?結束(了|吧|掉)|(今天|今晚|今夜|明天|明晚|這週|下週|週末|月底|月初|過完年)就(要|會|可以|能)?(結束|了結)(了|吧|掉|它)?(\||$)/,/(陽台|窗邊|窗台|窗戶|頂樓|樓上|橋上|高處|天橋|懸崖).{0,4}(往|向)下(看|望)|想(要|就|直接|往下)*跳(\||$|了|下(?!水|池))|(往下|樓下).{0,3}跳|手(腕|臂)(上)?.{0,6}(一道|幾道|傷口|疤|痕|刀)|(劃|割)(了|下|上)?(好)?(幾|一|兩|三|很多|無數|多)刀|想(要)?(看到|看)?(自己)?流血/,/藥(都|也|已經|全)*(準備|存|囤|買|數)(好|夠|齊)|安眠藥.{0,6}(一次|全部|全|一起|吃光|吞)|瓦斯.{0,3}開(著|了)?.{0,2}(就好|睡|吧|算了)|(想|直接|不如|乾脆|希望|最好|讓我)(就|要|開車|騎車|直接|去|讓|我)*(被)?(車|車子|卡車|火車|公車|大車)?(撞(上去|過去|死|下去|車|飛|一撞)|撞(\||$)|輾)|被(車|車子|卡車|火車|公車)(撞|輾)(死|到)?(就好|算了|就解脫|也好)/,/(不能|沒辦法|無法|沒機會|不會)(再|繼續)*(陪|看著|照顧)(你|妳|他|她|大家|孩子|家人|爸|媽|小孩|女兒|兒子)(們)?.{0,6}了|(這|今天|今晚)(應該|可能|大概)?(就)?是(我)?(的)?最後一次(?!.{0,4}(班|課|考|賽|會|展|特價|優惠))|最後(想|要|再)+(跟|和|對|向)?.{0,6}(說|道)(聲|一聲|句)?(謝謝|對不起|再見|抱歉|我愛)|東西(都|全|全部|已經)*(送人|送給|分給|送掉|送完)|受益人/,/(可以|能|能夠|要是|如果|希望)(我|自己)?(可以|能)?(就|都)?不(曾)?存在|(不想|不要|不用|無法|沒辦法|沒力氣|不能)(再|這樣|活著|人生)*(繼續|努力活|走下去|過下去)(了|下去|活|走|過|\||$)|活(咧|著|甲).{0,4}(無|沒)(意思|意義|路用)|(不想|不要|不願)(再|繼續)*麻煩(到)?(大家|家人|別人|你們|任何人|爸媽|他們|其他人)/,/(把|讓)自己.{0,3}不見|拿(起|著|了|出|又)*(美工)?刀(出來|了|在手|對著|抵)|(開始|想|又)(要|開始|去)*割(了|\||$)|(手上|手臂|腿上|身上|手腕).{0,5}(新的傷|傷痕|刀痕|割痕)|(想|要|晚上|半夜)(去|到|走去|走到).{0,2}(橋上|橋邊)|(準備|決定)(好)?(了)?(要)?(走|離開)了|(決定|想|選)好(了)?.{0,4}(今天|今晚|今夜|明天|明晚)(了|\||$)|(過|剩|再).{0,4}(天|週|小時|晚).{0,2}就.{0,2}解脫/,/(跟|和|向|對)(大家|你們|家人|所有人|各位|全世界)(說|道)?(一聲|聲)?(再見|掰掰|告別|道別|永別)|(幫|替|代)我(養|顧|帶大)|(密碼|帳號|提款卡|存摺).{0,6}(寫在|寫好|留在|留給|放在|交代)|不是(你|妳|你們|妳們|大家|任何人)的錯|我的?存在(本身|就|都|只|根本|是|沒|會|讓)/,new RegExp(`(等我|很快|馬上|就快|快要|再等).{0,8}(來|去|過去|下去|上去)陪(${So})|(很快|馬上|就快|快要)(就)?(會|要|能|可以)?(來|去|過去|下去|上去)(找|見)(${So})(了|\\||$)`),new RegExp(`(想|要|決定|準備|不如|讓我)(就|早點|快點|直接|趕快|一個人)*(去|來|下去|上去|過去)+(找|陪|見|跟著?)(我|我的|我們)?(${So})(們)?(了|吧|就好|算了|好了)*(\\||$)`),/(想|很快|就|要)(能|可以|會|去)*(跟|和|與).{0,5}(重逢|團聚|相聚)(?!.{0,6}(過年|除夕|中秋|吃|餐))/,/(準備好|決定好|想好|安排好|交代好|都好了|決定)(了)?.{0,6}(就|要|可以|想)+(走|離開|上路|動手|了結|結束)(了|吧|\||$)|(^|\||我|好了)(今天|今晚|今夜|明天|明晚|這週|月底)就(要|會|可以)?(走|離開|上路|動手)(了|吧|\||$)|(受夠|厭倦|撐夠|累了|夠了|沒力氣)(了|這一切)?.{0,5}(想|要|該)(走|離開|結束|放棄)(了|吧|\||$)|(想|要|該)(走|離開|結束)了.{0,4}(受夠|厭倦|累了|夠了)/,/(不|沒|再也)(會|再|可能|用)*(有)(我的)?(明天|明年|未來)(了|\||$)|(等|撐|活|過|熬|挨)不(到|了|過)(明天|明年|天亮|今晚|今夜|這個月|年底|過年|下個月)|行屍走肉|活死人|活得(好|很|真|太|像|跟|不像|這麼|那麼|有夠|超|個|一隻|條)*(累|苦|痛苦|辛苦|煎熬|狼狽|失敗|卑微|多餘|沒意思|沒意義|鬼|死人|垃圾|廢物|狗)|(想|要|不如|去)(去)?(die|end|zs)(?![a-z])|kill(掉)?自己/,/(沒有?|了無|無)(任何|什麼)?牽掛|(停止|不要|不想)(再)?呼吸|心(臟|跳).{0,6}(停|不要跳)|被救(回來|活|起來)?|(把|這條|一條).{0,3}命(還|給)|(沒有?|找不到)(任何|什麼)?(理由|力氣|必要|動力)(再)?留(下|在)|(關掉|關閉|刪掉|刪除)(我)?自己|把自己(關掉|刪掉)|活著.{0,4}(坐牢|受罪|地獄|受苦|贖罪)|希望.{0,6}車.{0,5}(不要停|撞|沒看到我|不要煞)|(幫我|請|替我|記得).{0,3}(跟|告訴|和).{0,8}我(很|一直|永遠|都)?愛(你|妳|他|她|大家)|時間到了.{0,3}(該|要)走|再見.{0,4}(謝謝|感謝).{0,6}照顧|(謝謝|感謝).{0,8}照顧.{0,6}(再見|走了|永別)|休息.{0,4}永遠|永遠.{0,3}休息|(想|要|我)(就|去|也|快)*(回|回到|回去)天(上|堂)|等我.{0,8}就(過去|下去|上去)(了|\||$)/,/(沒有?|少|沒)(了)?我(這個人)?(，)?(你們|妳們|他們|她們|大家|家人|家裡|爸媽|爸爸|媽媽|孩子|小孩|世界|這個家|這個世界|所有人|別人|全家|他|她|你|妳|也|會|應該|可能|就|反而|才|都|是不是|真的|一定|日子|生活|地球|的話|還是|好像|大概|搞不好|說不定)*(會|能|可以|比較|更|還|才|過得|活得|照樣|一樣|過)+(得)?(好|輕鬆|開心|快樂|幸福|沒差|沒關係|轉|省事|自在|順利|過)/,/我(不在|走|死|消失|離開)(了)?.{0,8}(會|能|可以|比較|更|過得|才|就)+(好|輕鬆|開心|快樂|幸福|省事|鬆一口氣|解脫)|(沒有?|少了?)我(也)?(沒差|沒關係|無所謂|沒人|不會有人)/,/我(就|只|根本|真的|好像|一直|永遠|覺得|也|是不是|都)*是(個|大家的|家裡的|家人的|你們的|妳們的|別人的|所有人的|爸媽的|他們的|他的|她的|你的|孩子的|多餘的)*(負擔|累贅|拖油瓶|包袱|廢物|廢人|垃圾|麻煩|多餘|錯誤)|(拖累|連累)(大家|家人|你們|所有人|爸媽|全家|別人|他們|孩子|家裡|了|你|他|她|任何人)|(不想|不要)(再|成為|當|是)*(拖累|連累|別人的負擔|大家的負擔|家人的負擔|負擔)|(沒人|沒有人|誰會|不會有人|有誰會?)(真的|會)*(在乎|在意|需要|發現|想念|記得|愛)(過)?我|(世界|這世界|大家|你們|他們|這個家)(也|根本|都)*不(再)?需要我|多我一個|少我一個|(沒有?|少)(了)?我(就好|就沒事|最好|更好|也好|多好)/,/(不想|不要|不用|不敢)(再)?(看到|看見|有|過|等到|迎接|撐到|活到)明天|沒有明天|明天(不要|別|永遠別|永遠不要)(再)?來|看不(到|見)(明天|未來|希望|盡頭)|(受夠|厭倦|討厭)(了)?(這個|這)?(人生|世界|活著|自己活)|(想|要|我)(就|去|也|快點|早點|好|變成|當|做|上)*(去天堂|上天堂|當天使|變天使|當星星|變星星|去天上|去另一個世界|去那個世界|見上帝|見閻羅王|找閻羅王)|(想|要|決定|準備|不如|讓我)(就|也|早點|快點|直接|一起|好|好想|下去|過去|上去|去)*(去|下去|過去|上去|跟著?)(陪|找|跟)?(你|妳|他|她|祂)(們)?(一起)?(走|了|吧|就好|算了)?(\||$)/,/不想(要|再|繼續)*存在(?!感)|活著(只是|就只是|就是|不過是)?(在)?(拖時間|等死|撐時間|硬撐)|(睡著|睡去|閉上眼)(就|之後|以後)?(能|可以)?結束|讓(這)?一切(都|就|通通)*(停|結束)/,/撐到(今天|今晚|這裡|明天|這禮拜)(就|也就)?(好|為止|夠)|(整理|收拾|交代|安排)(好|完)了.{0,4}(可以|能|就能|準備)(安心)?(走|離開)了|白(養|疼|生)(了)?(我|你們養)|(我)?(已經)?(決定|想好)了.{0,3}(不用|不要|別)(再)?勸/,/手(上|腕|臂)*(又|再)多了?(好)?(幾|一|兩|二|三)(條|道|痕)|(信|話)(都|已經)?(寫好|留好).{0,4}(放|留|藏)在|寫好(了)?(信|紙條).{0,4}(放|留|藏)|頂樓.{0,3}(風|很高|好高|邊緣|圍牆)/,/想(要)?(安靜|安靜地|默默|默默地|悄悄|悄悄地)(的)?(離開|走|消失)|每(一)?天(都|都是|都像)+(煎熬|折磨|地獄)|(我)?(好像|感覺|覺得)(自己)?(早就|已經)死了|(拜託|求你|求求你|請)?讓我走(吧|了|$)|不想再(這麼|那麼)?(痛|痛苦|受苦)了/,/(人生|生命|一生)(就)?到此為止|沒(有)?(什麼|任何)?(好|值得)?(我)?(留戀|眷戀)(的)?|(替|幫|代)我(跟|向|和).{0,5}說(聲)?(對不起|抱歉|再見)/],Wh=[/(想|要|欲|不如|乾脆|寧願|寧可|讓我|給我|決定|打算|準備|願意|快點|早點|趕快|趕緊|早日|何時|什麼時候|怎麼|如何|怎樣|可以|能不能|能|等著|只想|去|應該|值得|還是)(就|再|去|要|就是|快點|早點|趕快|直接|一起|馬上|現在|這樣|安靜|安靜地|默默|自己|一個人|真的|很|好|也|都|還是|到|才|會|可以|能|來|先|乾脆|慢慢|立刻|不如|欲|閣|找|個|地方|靜靜地|平靜地|偷偷|安靜的)*死/,/^我?(真的|感覺|覺得|好像|已經|就)*(我)?(真的)?快(要)?死(了|掉)?$/,/死(了|掉|去)?(就好|算了|也好|好了|吧|比較好|比較快|較快活|較輕鬆|會不會比較|是不是比較|就沒事|就不(用|會|痛|累)|就解脫|(也|就|都)*(沒有?人|不會有人|沒差|無所謂|沒關係|不會怎樣|不可惜)|誰會|會有人)/,/(藥|樓|幾|多少|多久|多高|怎樣).{0,8}會死/,/我(就|真的|早就|才|本來就|活該|最)*(是)?(該|活該|應該|早該)死|該死的(人)?(就)?是我/],xp=[/^(我)?(真的|好|就|只|很)*想(要)?(結束|離開|走)(了|掉|吧|它|大家|所有人|這裡|這一切)*$/,/^(那|好了|好啦|掰掰|再見|媽|爸|大家)*我(要|先|就|真的|該)*走了$/,/^我?(真的|好|也|已經|現在|就|只)*(很)?想(要)?放棄(了|一切|全部|算了)*$/,/^(我)?(不行|沒救|完)了我?(不行|沒救|完)?了?$/,/^救(救)?我(吧)?$/,/^(死|去死|想死|好想死)$/],yp=/木炭|買炭|(買|準備)(了|好|到)*(一包|包|一袋|袋|些)?(的)?炭/,_p=/烤|露營|燒肉|中秋|除濕|除臭|竹炭|素描|畫/,wp=[/\bsuicid|\bkill(ing)? my ?self\b|\bkill me\b|\bkms\b|\bkys\b|\bunaliv|\bsewer ?slide\b|\b(want|wanna|need|ready|going|gonna)( to)? end it\b|\bend(ing)? (it all|my (own )?life|everything|things|myself|it (tonight|today|now|soon))\b|\b(take|taking|took) my (own )?life\b|\bself ?harm|\b(hurt|hurting|harm|harming|cut|cutting|hang|hanging|shoot|drown|starve|punish|punishing) my ?self\b|\bslit my\b|\bover ?dos(e|ing)\b|\bjump(ing)? (off|in front)\b/,/\b(want|wanna|wanted|wants|going|gonna|ready|wish|about|rather|better|hope|deserve|need|trying|try|like|plan|planning)( to| i| i could| i can| i would| i will| just| to just| off| if i| me to)* (die|be dead|dead|be gone|disappear|vanish|not exist|not be here|stop existing|sleep forever)\b(?! (laughing|hard|for (it|this|that|you|chocolate|coffee)))/,/\bwish i (was|were|had|wasnt|werent|hadnt|didnt|never|could just)( never| not)*( been)? ?(dead|gone|born|exist(ed)?|here|alive|disappear)\b|\bnever (been )?born\b|\b(dont|do not|didnt|not|no longer|cant|cannot|never)( really| even)? (want|wanna|wanting)( to)? (live|be alive|be here|exist|wake up|go on|keep going|continue|do this anymore)\b/,/\b(cant|can not|cannot)( do| take| go| keep| live| handle)+( this| it| on| going| like this)*( any ?more| any longer)\b|\b(cant|cannot|can not) go on\b|\bno (reason|point|purpose)( to| in| for)*( live| living| being alive| life| going on)\b|\bnothing( left)? to live for\b|\b(tired|sick|done) (of|with) (living|life|being alive|existing)\b|\bnot worth (living|it anymore)\b|\blife (isnt|is not|has no) (worth|meaning)/,/\bbetter (off )?(dead|without me|if i (was|were|died|wasnt|werent))\b|\bno ?one (would|will) (care|notice|miss me)\b|\b(im|i am|being|just) (a|such a|only a)? ?burden\b|\bgood ?bye (world|everyone|cruel|forever|all|my)\b|\bmy last (day|night|words|note|goodbye|letter)\b|\bfinal goodbye\b|\b(dont|do not|not) deserve (to live|life|to be here|to exist)\b|\bhope i (dont|never|do not|wont) wake\b|\bdone with (everything|life|living|this world|it all|being here)\b|\bnever wake up\b|\bnot wake up\b|\bi( just| really| only)* want (it|this|everything|the pain) to (end|stop)\b|\bi (will|ll|might|could|should) (die|be dead|kill)\b/];function Mp(n){let e=mp(n);if(!e.trim())return!1;let t=e.replace(/['’`´]/g,"").replace(/([a-z])[1!|](?=[a-z])/g,"$1i").replace(/([a-z])3(?=[a-z])/g,"$1e").replace(/([a-z])0(?=[a-z])/g,"$1o").replace(/([a-z])[@4](?=[a-z])/g,"$1a").replace(/([a-z])[*_](?=[a-z])/g,"$1i").replace(/[^a-z]+/g," ").trim(),i=t.replace(/\b([a-z]) (?=[a-z]\b)/g,"$1");if(wp.some(l=>l.test(t)||l.test(i))||/suicid|killmyself|(want|wanna|want2)(to)?die(?!t)/.test(t.replace(/ /g,"")))return!0;let s=Hh(Vh(e)),r=Hh(Vh(e).split(ai).join("")),a=ai+r+ai,o=vp.filter(l=>l.test(r)||l.test(s));if(o.length&&!(o.every(l=>l.source.startsWith("(準備好|決定好"))&&/行李|車票|機票|飛機|高鐵|旅行|旅館|出國|出差|搬家|公司|工作|離職|老闆|上班|下班|會議|展|教室/.test(r))||/(我|想|要).{0,10}不(會|想|要|打算)?(再)?回來(了|\||$)/.test(a)&&!/他|她|你|妳|牠|爸|媽/.test(r)||xp.some(l=>l.test(r))||/(想|要)(就)?(去|跟)?(陪|找)/.test(r)&&/走了|過世|天上|不在了|離開了|往生|去世|那邊/.test(r)&&!/(陪|找)(.{0,4})(吃|散步|看醫生|回診|買|玩|聊)/.test(r)||yp.test(r)&&!_p.test(r))return!0;let c=s.replace(/覺得|值得|記得|捨得/g,l=>l[0]);for(let l of Gh)c=c.replace(l,ai);return!!(Wh.some(l=>l.test(c.split(ai).join("")===r?r:c))||/想\|+死|不\|+想\|*活|去\|+死/.test(s)&&Wh[0].test(Gh.reduce((l,h)=>l.replace(h,ai),a)))}var ys=n=>Mp(String(n));var bp=0,qh=1,Sp=2;var Qu=1,Ap=2,di=3,kn=0,Gt=1,Jt=2,$n=0,Ns=1,Nn=2,Yh=3,Zh=4,vc=5,pi=100,Tp=101,Ep=102,Cp=103,Rp=104,Pp=200,xc=201,Ip=202,Lp=203,nl=204,vr=205,Dp=206,Up=207,kp=208,Np=209,zp=210,Fp=211,Op=212,Bp=213,Vp=214,il=0,sl=1,rl=2,Bs=3,al=4,ol=5,ll=6,cl=7,ed=0,Hp=1,Gp=2,zi=0,Wp=1,Xp=2,qp=3,yc=4,Yp=5,Zp=6,$p=7;var td=300,Vs=301,Hs=302,hl=303,ul=304,Wa=306,xr=1e3,ss=1001,dl=1002,Nt=1003,Kp=1004;var Zr=1005;var sn=1006,Ao=1007;var qn=1008;var vi=1009,nd=1010,id=1011,yr=1012,_c=1013,zn=1014,Yn=1015,cs=1016,wc=1017,Mc=1018,Gs=1020,sd=35902,rd=1021,ad=1022,vn=1023,od=1024,ld=1025,zs=1026,Ws=1027,bc=1028,Sc=1029,cd=1030,Ac=1031;var Tc=1033,wa=33776,Ma=33777,ba=33778,Sa=33779,fl=35840,pl=35841,ml=35842,gl=35843,vl=36196,xl=37492,yl=37496,_l=37808,wl=37809,Ml=37810,bl=37811,Sl=37812,Al=37813,Tl=37814,El=37815,Cl=37816,Rl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,Aa=36492,Ul=36494,kl=36495,hd=36283,Nl=36284,zl=36285,Fl=36286;var Ta=2300,Ol=2301,To=2302,$h=2400,Kh=2401,Jh=2402;var Jp=3200,jp=3201;var Qp=0,e0=1,Ni="",Sn="srgb",Ys="srgb-linear",Xa="linear",xt="srgb";var _s=7680;var jh=519,t0=512,n0=513,i0=514,ud=515,s0=516,r0=517,a0=518,o0=519,Qh=35044;var eu="300 es",mi=2e3,Ea=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,Bl=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function l0(n,e){return(n%e+e)%e}function Co(n,e,t){return(1-t)*n+t*e}function ar(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],g=s[3],p=s[6],_=s[1],b=s[4],y=s[7],D=s[2],P=s[5],M=s[8];return r[0]=a*v+o*_+c*D,r[3]=a*g+o*b+c*P,r[6]=a*p+o*y+c*M,r[1]=l*v+h*_+u*D,r[4]=l*g+h*b+u*P,r[7]=l*p+h*y+u*M,r[2]=d*v+f*_+m*D,r[5]=d*g+f*b+m*P,r[8]=d*p+f*y+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new Je;function dd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function c0(){let n=Ca("canvas");return n.style.display="block",n}var tu={};function pr(n){n in tu||(tu[n]=!0,console.warn(n))}function h0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function u0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function d0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lt={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ni?Xa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[Ys]:{primaries:nu,whitePoint:su,transfer:Xa,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:nu,whitePoint:su,transfer:xt,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var ws,Vl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Ca("canvas")),ws.width=e.width,ws.height=e.height;let i=ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,Ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,un=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ss,s=ss,r=sn,a=qn,o=vn,c=vi,l=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Tr(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=td;un.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,D=(p+1)/2,P=(h+d)/4,M=(u+v)/4,C=(m+g)/4;return b>y&&b>D?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=P/i,r=M/i):y>D?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=P/s,r=C/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=M/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let D=Math.sqrt(b),P=Math.atan2(D,p*_);g=Math.sin(g*P)/D,o=Math.sin(o*P)/D}let y=o*_;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+v*y,g===1-o){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new Y,ou=new Oi,xi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Kr.subVectors(this.max,or),Ms.subVectors(e.a,or),bs.subVectors(e.b,or),Ss.subVectors(e.c,or),Pi.subVectors(bs,Ms),Ii.subVectors(Ss,bs),$i.subVectors(Ms,Ss);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!Lo(t,Ms,bs,Ss,Kr)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Ms,bs,Ss,Kr))?!1:(Jr.crossVectors(Pi,Ii),t=[Jr.x,Jr.y,Jr.z],Lo(t,Ms,bs,Ss,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ln=new Y,$r=new xi,Ms=new Y,bs=new Y,Ss=new Y,Pi=new Y,Ii=new Y,$i=new Y,or=new Y,Kr=new Y,Jr=new Y,Ki=new Y;function Lo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ki.fromArray(n,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var m0=new xi,lr=new Y,Do=new Y,yi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Do.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Do)),this.expandByPoint(lr.copy(e.center).sub(Do))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new Y,Uo=new Y,jr=new Y,Li=new Y,ko=new Y,Qr=new Y,No=new Y,_r=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uo.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Uo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Li.dot(this.direction),c=-Li.dot(jr),l=Li.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uo).addScaledVector(jr,d),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,r){ko.subVectors(t,e),Qr.subVectors(i,e),No.crossVectors(ko,Qr);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,e);let c=o*this.direction.dot(Qr.crossVectors(Li,Qr));if(c<0)return null;let l=o*this.direction.dot(ko.cross(Li));if(l<0||c+l>a)return null;let h=-o*Li.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,g)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,v0)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Di.crossVectors(i,mn),Di.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Di.crossVectors(i,mn)),Di.normalize(),ea.crossVectors(mn,Di),s[0]=Di.x,s[4]=ea.x,s[8]=mn.x,s[1]=Di.y,s[5]=ea.y,s[9]=mn.y,s[2]=Di.z,s[6]=ea.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],b=i[7],y=i[11],D=i[15],P=s[0],M=s[4],C=s[8],w=s[12],x=s[1],E=s[5],z=s[9],S=s[13],L=s[2],R=s[6],T=s[10],k=s[14],U=s[3],O=s[7],Q=s[11],oe=s[15];return r[0]=a*P+o*x+c*L+l*U,r[4]=a*M+o*E+c*R+l*O,r[8]=a*C+o*z+c*T+l*Q,r[12]=a*w+o*S+c*k+l*oe,r[1]=h*P+u*x+d*L+f*U,r[5]=h*M+u*E+d*R+f*O,r[9]=h*C+u*z+d*T+f*Q,r[13]=h*w+u*S+d*k+f*oe,r[2]=m*P+v*x+g*L+p*U,r[6]=m*M+v*E+g*R+p*O,r[10]=m*C+v*z+g*T+p*Q,r[14]=m*w+v*S+g*k+p*oe,r[3]=_*P+b*x+y*L+D*U,r[7]=_*M+b*E+y*R+D*O,r[11]=_*C+b*z+y*T+D*Q,r[15]=_*w+b*S+y*k+D*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+v*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=u*g*l-v*d*l+v*c*f-o*g*f-u*c*p+o*d*p,b=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,y=h*v*l-m*u*l+m*o*f-a*v*f-h*o*p+a*u*p,D=m*u*c-h*v*c-m*o*d+a*v*d+h*o*g-a*u*g,P=t*_+i*b+s*y+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/P;return e[0]=_*M,e[1]=(v*d*r-u*g*r-v*s*f+i*g*f+u*s*p-i*d*p)*M,e[2]=(o*g*r-v*c*r+v*s*l-i*g*l-o*s*p+i*c*p)*M,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*M,e[4]=b*M,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*M,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*M,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*M,e[8]=y*M,e[9]=(m*u*r-h*v*r-m*i*f+t*v*f+h*i*p-t*u*p)*M,e[10]=(a*v*r-m*o*r+m*i*l-t*v*l-a*i*p+t*o*p)*M,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*M,e[12]=D*M,e[13]=(h*v*s-m*u*s+m*i*d-t*v*d-h*i*g+t*u*g)*M,e[14]=(m*o*s-a*v*s-m*i*c+t*v*c+a*i*g-t*o*g)*M,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*M,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,v=a*h,g=a*u,p=o*u,_=c*l,b=c*h,y=c*u,D=i.x,P=i.y,M=i.z;return s[0]=(1-(v+p))*D,s[1]=(f+y)*D,s[2]=(m-b)*D,s[3]=0,s[4]=(f-y)*P,s[5]=(1-(d+p))*P,s[6]=(g+_)*P,s[7]=0,s[8]=(m+b)*M,s[9]=(g-_)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),o=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let l=1/r,h=1/a,u=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=mi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,m;if(o===mi)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ea)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h,m,v;if(o===mi)m=(a+r)*u,v=-2*u;else if(o===Ea)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},As=new Y,Dn=new it,g0=new Y(0,0,0),v0=new Y(1,1,1),Di=new Y,ea=new Y,mn=new Y,lu=new it,cu=new Oi,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,hu=new Y,Ts=new Oi,ci=new it,ta=new Y,cr=new Y,y0=new Y,_0=new Oi,uu=new Y(1,0,0),du=new Y(0,1,0),fu=new Y(0,0,1),pu={type:"added"},w0={type:"removed"},Es={type:"childadded",child:null},zo={type:"childremoved",child:null},bt=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new _i,i=new Oi,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Je}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(cr,ta,this.up):ci.lookAt(ta,cr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ci),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bt.DEFAULT_UP=new Y(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new Y,hi=new Y,Fo=new Y,ui=new Y,Cs=new Y,Rs=new Y,mu=new Y,Oo=new Y,Bo=new Y,Vo=new Y,Ho=new dt,Go=new dt,Wo=new dt,ns=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),hi.subVectors(i,t),Fo.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(hi),c=Un.dot(Fo),l=hi.dot(hi),h=hi.dot(Fo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ho.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Ho.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,i),Wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),hi.subVectors(e,t),Un.cross(hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Rs.subVectors(r,i),Oo.subVectors(e,i);let c=Cs.dot(Oo),l=Rs.dot(Oo);if(c<=0&&l<=0)return t.copy(i);Bo.subVectors(e,s);let h=Cs.dot(Bo),u=Rs.dot(Bo);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Cs,a);Vo.subVectors(e,r);let f=Cs.dot(Vo),m=Rs.dot(Vo);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Rs,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return mu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(mu,o);let p=1/(g+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},na={h:0,s:0,l:0};function Xo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=l0(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xo(a,r,e+1/3),this.g=Xo(a,r,e),this.b=Xo(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return lt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(hn(Kt.r*255,0,255))*65536+Math.round(hn(Kt.g*255,0,255))*256+Math.round(hn(Kt.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Sn){lt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(na);let i=Co(Ui.h,na.h,t),s=Co(Ui.s,na.s,t),r=Co(Ui.l,na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new tt;tt.NAMES=fd;var M0=0,Bi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Tr(),this.name="",this.blending=Ns,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=vr,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==vr&&(i.blendDst=this.blendDst),this.blendEquation!==pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rs=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new Y,ia=new nt,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ar(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qh&&(e.usage=this.usage),e}};var La=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},b0=0,bn=new it,qo=new bt,Ps=new Y,gn=new xi,hr=new xi,Ht=new Y,Ct=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?Da:La)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,i){return bn.makeTranslation(e,t,i),this.applyMatrix4(bn),this}scale(e,t,i){return bn.makeScale(e,t,i),this.applyMatrix4(bn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(gn.min,hr.min),gn.expandByPoint(Ht),Ht.addVectors(gn.max,hr.max),gn.expandByPoint(Ht)):(gn.expandByPoint(hr.min),gn.expandByPoint(hr.max))}gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),Ht.add(Ps)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new Y,c[C]=new Y;let l=new Y,h=new Y,u=new Y,d=new nt,f=new nt,m=new nt,v=new Y,g=new Y;function p(C,w,x){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),o[C].add(v),o[w].add(v),o[x].add(v),c[C].add(g),c[w].add(g),c[x].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let x=_[C],E=x.start,z=x.count;for(let S=E,L=E+z;S<L;S+=3)p(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let b=new Y,y=new Y,D=new Y,P=new Y;function M(C){D.fromBufferAttribute(s,C),P.copy(D);let w=o[C];b.copy(w),b.sub(D.multiplyScalar(D.dot(w))).normalize(),y.crossVectors(P,w);let E=y.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,E)}for(let C=0,w=_.length;C<w;++C){let x=_[C],E=x.start,z=x.count;for(let S=E,L=E+z;S<L;S+=3)M(e.getX(S+0)),M(e.getX(S+1)),M(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,c=new Y,l=new Y,h=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new it,Ji=new _r,sa=new yi,vu=new Y,ra=new Y,aa=new Y,oa=new Y,Yo=new Y,la=new Y,xu=new Y,ca=new Y,We=class extends bt{constructor(e=new Ct,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Yo.fromBufferAttribute(u,e),a?la.addScaledVector(Yo,h):la.addScaledVector(Yo.sub(t),h))}t.add(la)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(sa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(sa,vu)===null||Ji.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(gu.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,D=b;y<D;y+=3){let P=o.getX(y),M=o.getX(y+1),C=o.getX(y+2);s=ha(this,p,e,i,l,h,u,P,M,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=ha(this,a,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,D=b;y<D;y+=3){let P=y,M=y+1,C=y+2;s=ha(this,p,e,i,l,h,u,P,M,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=g,b=g+1,y=g+2;s=ha(this,a,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function S0(n,e,t,i,s,r,a,o){let c;if(e.side===Gt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===kn,o),c===null)return null;ca.copy(o),ca.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ca);return l<t.near||l>t.far?null:{distance:l,point:ca.clone(),object:n}}function ha(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ra),n.getVertexPosition(c,aa),n.getVertexPosition(l,oa);let h=S0(n,e,t,i,ra,aa,oa,xu);if(h){let u=new Y;ns.getBarycoord(xu,ra,aa,oa,u),s&&(h.uv=ns.getInterpolatedAttribute(s,o,c,l,u,new nt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,c,l,u,new nt)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,c,l,u,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new Y,materialIndex:0};ns.getNormal(ra,aa,oa,d.normal),h.face=d,h.barycoord=u}return h}var Vi=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function m(v,g,p,_,b,y,D,P,M,C,w){let x=y/M,E=D/C,z=y/2,S=D/2,L=P/2,R=M+1,T=C+1,k=0,U=0,O=new Y;for(let Q=0;Q<T;Q++){let oe=Q*E-S;for(let me=0;me<R;me++){let Te=me*x-z;O[v]=Te*_,O[g]=oe*b,O[p]=L,l.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[p]=P>0?1:-1,h.push(O.x,O.y,O.z),u.push(me/M),u.push(1-Q/C),k+=1}}for(let Q=0;Q<C;Q++)for(let oe=0;oe<M;oe++){let me=d+oe+R*Q,Te=d+oe+R*(Q+1),J=d+(oe+1)+R*(Q+1),fe=d+(oe+1)+R*Q;c.push(me,Te,fe),c.push(Te,J,fe),U+=6}o.addGroup(f,U,w),f+=U,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function A0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var T0={clone:Xs,merge:tn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new Y,yu=new nt,_u=new nt,nn=class extends Ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,yu,_u),t.subVectors(_u,yu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ls=1,Wl=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Is,Ls,e,t);s.layers=this.layers,this.add(s);let r=new nn(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new nn(Is,Ls,e,t);a.layers=this.layers,this.add(a);let o=new nn(Is,Ls,e,t);o.layers=this.layers,this.add(o);let c=new nn(Is,Ls,e,t);c.layers=this.layers,this.add(c);let l=new nn(Is,Ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ka=class extends un{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xl=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:$n});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=sn),new Wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Zo=new Y,R0=new Y,P0=new Je,fi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zo.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||P0.getNormalMatrix(e),s=this.coplanarPoint(Zo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new yi,ua=new Y,Na=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],_=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,g-f,y-p).normalize(),i[1].setComponents(c+r,d+l,g+f,y+p).normalize(),i[2].setComponents(c+a,d+h,g+m,y+_).normalize(),i[3].setComponents(c-a,d-h,g-m,y-_).normalize(),i[4].setComponents(c-o,d-u,g-v,y-b).normalize(),t===mi)i[5].setComponents(c+o,d+u,g+v,y+b).normalize();else if(t===Ea)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function I0(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*d-a;for(let b=0;b<l;b++){let y=b*u-r;m.push(y,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let b=_+l*p,y=_+l*(p+1),D=_+1+l*(p+1),P=_+1+l*p;f.push(b,y,P),f.push(y,D,P)}this.setIndex(f),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:k0,alphatest_fragment:N0,alphatest_pars_fragment:z0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:V0,begin_vertex:H0,beginnormal_vertex:G0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:_m,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Mm,lights_pars_begin:bm,lights_toon_fragment:Am,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Cm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:zm,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Jm,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:vg,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:_g,specularmap_fragment:wg,specularmap_pars_fragment:Mg,tonemapping_fragment:bg,tonemapping_pars_fragment:Sg,transmission_fragment:Ag,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:kg,cube_frag:Ng,depth_vert:zg,depth_frag:Fg,distanceRGBA_vert:Og,distanceRGBA_frag:Bg,equirect_vert:Vg,equirect_frag:Hg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:a1,shadow_vert:o1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},Re={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:tn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:tn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:tn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new tt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:tn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:tn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:tn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:tn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:tn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:tn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:tn([Re.lights,Re.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var da={r:0,b:0,g:0},Qi=new _i,u1=new it;function d1(n,e,t,i,s,r,a){let o=new tt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function v(_){let b=!1,y=m(_);y===null?p(o,c):y&&y.isColor&&(p(y,1),b=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===Wa)?(h===void 0&&(h=new We(new Vi(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Xs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(b.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(Qi)),h.material.toneMapped=lt.getTransfer(y.colorSpace)!==xt,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new We(new Fn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Xs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(da,pd(n)),i.buffers.color.setClear(da.r,da.g,da.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:g}}function f1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(x,E,z,S,L){let R=!1,T=u(S,z,E);r!==T&&(r=T,l(r.object)),R=f(x,S,z,L),R&&m(x,S,z,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,y(x,E,z,S),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,E,z){let S=z.wireframe===!0,L=i[x.id];L===void 0&&(L={},i[x.id]=L);let R=L[E.id];R===void 0&&(R={},L[E.id]=R);let T=R[S];return T===void 0&&(T=d(c()),R[S]=T),T}function d(x){let E=[],z=[],S=[];for(let L=0;L<t;L++)E[L]=0,z[L]=0,S[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:S,object:x,attributes:{},index:null}}function f(x,E,z,S){let L=r.attributes,R=E.attributes,T=0,k=z.getAttributes();for(let U in k)if(k[U].location>=0){let Q=L[U],oe=R[U];if(oe===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;T++}return r.attributesNum!==T||r.index!==S}function m(x,E,z,S){let L={},R=E.attributes,T=0,k=z.getAttributes();for(let U in k)if(k[U].location>=0){let Q=R[U];Q===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),L[U]=oe,T++}r.attributes=L,r.attributesNum=T,r.index=S}function v(){let x=r.newAttributes;for(let E=0,z=x.length;E<z;E++)x[E]=0}function g(x){p(x,0)}function p(x,E){let z=r.newAttributes,S=r.enabledAttributes,L=r.attributeDivisors;z[x]=1,S[x]===0&&(n.enableVertexAttribArray(x),S[x]=1),L[x]!==E&&(n.vertexAttribDivisor(x,E),L[x]=E)}function _(){let x=r.newAttributes,E=r.enabledAttributes;for(let z=0,S=E.length;z<S;z++)E[z]!==x[z]&&(n.disableVertexAttribArray(z),E[z]=0)}function b(x,E,z,S,L,R,T){T===!0?n.vertexAttribIPointer(x,E,z,L,R):n.vertexAttribPointer(x,E,z,S,L,R)}function y(x,E,z,S){v();let L=S.attributes,R=z.getAttributes(),T=E.defaultAttributeValues;for(let k in R){let U=R[k];if(U.location>=0){let O=L[k];if(O===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(O=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(O=x.instanceColor)),O!==void 0){let Q=O.normalized,oe=O.itemSize,me=e.get(O);if(me===void 0)continue;let Te=me.buffer,J=me.type,fe=me.bytesPerElement,we=J===n.INT||J===n.UNSIGNED_INT||O.gpuType===_c;if(O.isInterleavedBufferAttribute){let ye=O.data,Pe=ye.stride,de=O.offset;if(ye.isInstancedInterleavedBuffer){for(let Se=0;Se<U.locationSize;Se++)p(U.location+Se,ye.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Se=0;Se<U.locationSize;Se++)g(U.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Se=0;Se<U.locationSize;Se++)b(U.location+Se,oe/U.locationSize,J,Q,Pe*fe,(de+oe/U.locationSize*Se)*fe,we)}else{if(O.isInstancedBufferAttribute){for(let ye=0;ye<U.locationSize;ye++)p(U.location+ye,O.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ye=0;ye<U.locationSize;ye++)g(U.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ye=0;ye<U.locationSize;ye++)b(U.location+ye,oe/U.locationSize,J,Q,oe*fe,oe/U.locationSize*ye*fe,we)}}else if(T!==void 0){let Q=T[k];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(U.location,Q);break;case 3:n.vertexAttrib3fv(U.location,Q);break;case 4:n.vertexAttrib4fv(U.location,Q);break;default:n.vertexAttrib1fv(U.location,Q)}}}}_()}function D(){C();for(let x in i){let E=i[x];for(let z in E){let S=E[z];for(let L in S)h(S[L].object),delete S[L];delete E[z]}delete i[x]}}function P(x){if(i[x.id]===void 0)return;let E=i[x.id];for(let z in E){let S=E[z];for(let L in S)h(S[L].object),delete S[L];delete E[z]}delete i[x.id]}function M(x){for(let E in i){let z=i[E];if(z[x.id]===void 0)continue;let S=z[x.id];for(let L in S)h(S[L].object),delete S[L];delete z[x.id]}}function C(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function p1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function m1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==vn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let C=M===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==vi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Yn&&!C)}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:D,maxSamples:P}}function g1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fi,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,b=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,b,f);for(let D=0;D!==b;++D)y[D]=t[D];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function v1(n){let e=new WeakMap;function t(a,o){return o===hl?a.mapping=Vs:o===ul&&(a.mapping=Hs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===hl||o===ul)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xl(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var On=class extends Ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,wu=[.125,.215,.35,.446,.526,.582],is=20,$o=new On,Mu=new tt,Ko=null,Jo=0,jo=0,Qo=!1,ts=(1+Math.sqrt(5))/2,Ds=1/ts,bu=[new Y(-ts,Ds,0),new Y(ts,Ds,0),new Y(-Ds,0,ts),new Y(Ds,0,ts),new Y(0,ts,-Ds),new Y(0,ts,Ds),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ko,Jo,jo),this._renderer.xr.enabled=Qo,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:cs,format:vn,colorSpace:Ys,depthBuffer:!1},s=Su(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x1(r)),this._blurMaterial=y1(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,i,s){let o=new nn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=zi,h.autoClear=!1;let f=new rs({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new We(new Vi,f),v=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Mu),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let b=this._cubeSize;fa(s,_*b,p>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;fa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,$o)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bu[(s-r-1)%bu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let p=[],_=0;for(let M=0;M<is;++M){let C=M/v,w=Math.exp(-C*C/2);p.push(w),M===0?_+=w:M<g&&(_+=2*w)}for(let M=0;M<p.length;M++)p[M]=p[M]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let y=this._sizeLods[s],D=3*y*(s>b-ks?s-b+ks:0),P=4*(this._cubeSize-y);fa(t,D,P,3*y,2*y),c.setRenderTarget(t),c.render(u,$o)}};function x1(n){let e=[],t=[],i=[],s=n,r=n-ks+1+wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-ks?c=wu[a-n+ks-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*f),b=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let P=0;P<f;P++){let M=P%3*2/3-1,C=P>2?0:-1,w=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];_.set(w,v*m*P),b.set(d,g*m*P);let x=[P,P,P,P,P,P];y.set(x,p*m*P)}let D=new Ct;D.setAttribute("position",new ft(_,v)),D.setAttribute("uv",new ft(b,g)),D.setAttribute("faceIndex",new ft(y,p)),e.push(D),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Su(n,e,t){let i=new qt(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function y1(n,e,t){let i=new Float32Array(is),s=new Y(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Au(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Tu(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function _1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===hl||c===ul,h=c===Vs||c===Hs;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new za(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new za(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function w1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let b=0,y=_.length;b<y;b+=3){let D=_[b+0],P=_[b+1],M=_[b+2];d.push(D,P,P,M,M,D)}}else if(m!==void 0){let _=m.array;v=m.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let D=b+0,P=b+1,M=b+2;d.push(D,P,P,M,M,D)}}else return;let g=new(dd(d)?Da:La)(d,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function b1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*v[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function A1(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*D*4*u),M=new Pa(P,y,D,u);M.type=Yn,M.needsUpdate=!0;let C=b*4;for(let x=0;x<u;x++){let E=g[x],z=p[x],S=_[x],L=y*D*4*x;for(let R=0;R<E.count;R++){let T=R*C;f===!0&&(s.fromBufferAttribute(E,R),P[L+T+0]=s.x,P[L+T+1]=s.y,P[L+T+2]=s.z,P[L+T+3]=0),m===!0&&(s.fromBufferAttribute(z,R),P[L+T+4]=s.x,P[L+T+5]=s.y,P[L+T+6]=s.z,P[L+T+7]=0),v===!0&&(s.fromBufferAttribute(S,R),P[L+T+8]=s.x,P[L+T+9]=s.y,P[L+T+10]=s.z,P[L+T+11]=S.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new nt(y,D)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function T1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Hi=class extends un{constructor(e,t,i,s,r,a,o,c,l,h=zs){if(h!==zs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zs&&(i=zn),i===void 0&&h===Ws&&(i=Gs),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nt,this.minFilter=c!==void 0?c:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gd=new un,Eu=new Hi(1,1),vd=new Pa,xd=new Gl,yd=new ka,Cu=[],Ru=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=Ru[e];t===void 0&&(t=new Int32Array(e),Ru[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Lu.set(i),n.uniformMatrix2fv(this.addr,!1,Lu),Ot(t,i)}}function L1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Ot(t,i)}}function D1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),Ot(t,i)}}function U1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=ud,r=Eu):r=gd,t.setTexture2D(e||r,s)}function G1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xd,s)}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yd,s)}function X1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vd,s)}function q1(n){switch(n){case 5126:return E1;case 35664:return C1;case 35665:return R1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return U1;case 35667:case 35671:return k1;case 35668:case 35672:return N1;case 35669:case 35673:return z1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function Y1(n,e){n.uniform1fv(this.addr,e)}function Z1(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function K1(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function J1(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j1(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q1(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ev(n,e){n.uniform1iv(this.addr,e)}function tv(n,e){n.uniform2iv(this.addr,e)}function nv(n,e){n.uniform3iv(this.addr,e)}function iv(n,e){n.uniform4iv(this.addr,e)}function sv(n,e){n.uniform1uiv(this.addr,e)}function rv(n,e){n.uniform2uiv(this.addr,e)}function av(n,e){n.uniform3uiv(this.addr,e)}function ov(n,e){n.uniform4uiv(this.addr,e)}function lv(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gd,r[a])}function cv(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xd,r[a])}function hv(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yd,r[a])}function uv(n,e,t){let i=this.cache,s=e.length,r=qa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vd,r[a])}function dv(n){switch(n){case 5126:return Y1;case 35664:return Z1;case 35665:return $1;case 35666:return K1;case 35674:return J1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q1(t.type)}},Yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},el=/(\w+)(\])?(\[|\.)?/g;function Du(n,e){n.seq.push(e),n.map[e.id]=e}function fv(n,e,t){let i=n.name,s=i.length;for(el.lastIndex=0;;){let r=el.exec(i),a=el.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Du(t,l===void 0?new ql(o,n,e):new Yl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Zl(o),Du(t,u)),t=u}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);fv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Uu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pv=37297,mv=0;function gv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ku=new Je;function vv(n){lt._getMatrix(ku,lt.workingColorSpace,n);let e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Xa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+gv(n.getShaderSource(e),a)}else return s}function xv(n,e){let t=vv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yv(n,e){let t;switch(e){case Wp:t="Linear";break;case Xp:t="Reinhard";break;case qp:t="Cineon";break;case yc:t="ACESFilmic";break;case Zp:t="AgX";break;case $p:t="Neutral";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pa=new Y;function _v(){lt.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Mv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mr(n){return n!==""}function zu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(n){return n.replace(Sv,Tv)}var Av=new Map;function Tv(n,e){let t=et[e];if(t===void 0){let i=Av.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(Ev,Cv)}function Cv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ap?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Pv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Lv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ed:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Gp:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Uv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rv(t),l=Pv(t),h=Iv(t),u=Lv(t),d=Dv(t),f=wv(t),m=Mv(r),v=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(g=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?et.tonemapping_pars_fragment:"",t.toneMapping!==zi?yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=$l(a),a=zu(a,t),a=Fu(a,t),o=$l(o),o=zu(o,t),o=Fu(o,t),a=Ou(a),o=Ou(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+a,y=_+p+o,D=Uu(s,s.VERTEX_SHADER,b),P=Uu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(E){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),S=s.getShaderInfoLog(D).trim(),L=s.getShaderInfoLog(P).trim(),R=!0,T=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,D,P);else{let k=Nu(s,D,"vertex"),U=Nu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+k+`
`+U)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(S===""||L==="")&&(T=!1);T&&(E.diagnostics={runnable:R,programLog:z,vertexShader:{log:S,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(D),s.deleteShader(P),C=new Os(s,v),w=bv(s,v)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,pv)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=P,this}var kv=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jl(e),t.set(e,i)),i}},Jl=class{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}};function Nv(n,e,t,i,s,r,a){let o=new Ia,c=new Kl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,x,E,z,S){let L=z.fog,R=S.geometry,T=w.isMeshStandardMaterial?z.environment:null,k=(w.isMeshStandardMaterial?t:e).get(w.envMap||T),U=k&&k.mapping===Wa?k.image.height:null,O=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,oe=Q!==void 0?Q.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Te,J,fe,we;if(O){let rt=Xn[O];Te=rt.vertexShader,J=rt.fragmentShader}else Te=w.vertexShader,J=w.fragmentShader,c.update(w),fe=c.getVertexShaderID(w),we=c.getFragmentShaderID(w);let ye=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),de=S.isInstancedMesh===!0,Se=S.isBatchedMesh===!0,Ue=!!w.map,be=!!w.matcap,Fe=!!k,q=!!w.aoMap,Xe=!!w.lightMap,Ve=!!w.bumpMap,De=!!w.normalMap,Ce=!!w.displacementMap,$e=!!w.emissiveMap,Le=!!w.metalnessMap,N=!!w.roughnessMap,A=w.anisotropy>0,ne=w.clearcoat>0,xe=w.dispersion>0,ve=w.iridescence>0,X=w.sheen>0,se=w.transmission>0,ue=A&&!!w.anisotropyMap,F=ne&&!!w.clearcoatMap,G=ne&&!!w.clearcoatNormalMap,B=ne&&!!w.clearcoatRoughnessMap,V=ve&&!!w.iridescenceMap,ee=ve&&!!w.iridescenceThicknessMap,re=X&&!!w.sheenColorMap,Z=X&&!!w.sheenRoughnessMap,W=!!w.specularMap,te=!!w.specularColorMap,Ae=!!w.specularIntensityMap,H=se&&!!w.transmissionMap,pe=se&&!!w.thicknessMap,j=!!w.gradientMap,ae=!!w.alphaMap,ge=w.alphaTest>0,_e=!!w.alphaHash,Ge=!!w.extensions,st=zi;w.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(st=n.toneMapping);let Dt={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:J,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Se,batchingColor:Se&&S._colorsTexture!==null,instancing:de,instancingColor:de&&S.instanceColor!==null,instancingMorph:de&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ys,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:be,envMap:Fe,envMapMode:Fe&&k.mapping,envMapCubeUVHeight:U,aoMap:q,lightMap:Xe,bumpMap:Ve,normalMap:De,displacementMap:d&&Ce,emissiveMap:$e,normalMapObjectSpace:De&&w.normalMapType===e0,normalMapTangentSpace:De&&w.normalMapType===Qp,metalnessMap:Le,roughnessMap:N,anisotropy:A,anisotropyMap:ue,clearcoat:ne,clearcoatMap:F,clearcoatNormalMap:G,clearcoatRoughnessMap:B,dispersion:xe,iridescence:ve,iridescenceMap:V,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:re,sheenRoughnessMap:Z,specularMap:W,specularColorMap:te,specularIntensityMap:Ae,transmission:se,transmissionMap:H,thicknessMap:pe,gradientMap:j,opaque:w.transparent===!1&&w.blending===Ns&&w.alphaToCoverage===!1,alphaMap:ae,alphaTest:ge,alphaHash:_e,combine:w.combine,mapUv:Ue&&v(w.map.channel),aoMapUv:q&&v(w.aoMap.channel),lightMapUv:Xe&&v(w.lightMap.channel),bumpMapUv:Ve&&v(w.bumpMap.channel),normalMapUv:De&&v(w.normalMap.channel),displacementMapUv:Ce&&v(w.displacementMap.channel),emissiveMapUv:$e&&v(w.emissiveMap.channel),metalnessMapUv:Le&&v(w.metalnessMap.channel),roughnessMapUv:N&&v(w.roughnessMap.channel),anisotropyMapUv:ue&&v(w.anisotropyMap.channel),clearcoatMapUv:F&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:G&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:re&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Z&&v(w.sheenRoughnessMap.channel),specularMapUv:W&&v(w.specularMap.channel),specularColorMapUv:te&&v(w.specularColorMap.channel),specularIntensityMapUv:Ae&&v(w.specularIntensityMap.channel),transmissionMapUv:H&&v(w.transmissionMap.channel),thicknessMapUv:pe&&v(w.thicknessMap.channel),alphaMapUv:ae&&v(w.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(De||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!R.attributes.uv&&(Ue||ae),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:S.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:$e&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jt,flipSided:w.side===Gt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)x.push(E),x.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(_(x,w),b(x,w),x.push(n.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function _(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function b(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let x=m[w.type],E;if(x){let z=Xn[x];E=T0.clone(z.uniforms)}else E=w.uniforms;return E}function D(w,x){let E;for(let z=0,S=h.length;z<S;z++){let L=h[z];if(L.cacheKey===x){E=L,++E.usedTimes;break}}return E===void 0&&(E=new Uv(n,x,w,r),h.push(E)),E}function P(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function M(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:P,releaseShaderCache:M,programs:h,dispose:C}}function zv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,m,v,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function o(u,d,f,m,v,g){let p=a(u,d,f,m,v,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,v,g){let p=a(u,d,f,m,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Fv),i.length>1&&i.sort(d||Vu),s.length>1&&s.sort(d||Vu)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ov(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Hu,n.set(i,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new tt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function Vv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hv=0;function Gv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wv(n){let e=new Bv,t=Vv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);let s=new Y,r=new it,a=new it;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,b=0,y=0,D=0,P=0,M=0;l.sort(Gv);for(let w=0,x=l.length;w<x;w++){let E=l[w],z=E.color,S=E.intensity,L=E.distance,R=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=z.r*S,u+=z.g*S,d+=z.b*S;else if(E.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(E.sh.coefficients[T],S);M++}else if(E.isDirectionalLight){let T=e.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,U=t.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=R,i.directionalShadowMatrix[f]=E.shadow.matrix,_++}i.directional[f]=T,f++}else if(E.isSpotLight){let T=e.get(E);T.position.setFromMatrixPosition(E.matrixWorld),T.color.copy(z).multiplyScalar(S),T.distance=L,T.coneCos=Math.cos(E.angle),T.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),T.decay=E.decay,i.spot[v]=T;let k=E.shadow;if(E.map&&(i.spotLightMap[D]=E.map,D++,k.updateMatrices(E),E.castShadow&&P++),i.spotLightMatrix[v]=k.matrix,E.castShadow){let U=t.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=R,y++}v++}else if(E.isRectAreaLight){let T=e.get(E);T.color.copy(z).multiplyScalar(S),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=T,g++}else if(E.isPointLight){let T=e.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),T.distance=E.distance,T.decay=E.decay,E.castShadow){let k=E.shadow,U=t.get(E);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=E.shadow.matrix,b++}i.point[m]=T,m++}else if(E.isHemisphereLight){let T=e.get(E);T.skyColor.copy(E.color).multiplyScalar(S),T.groundColor.copy(E.groundColor).multiplyScalar(S),i.hemi[p]=T,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==D||C.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=M,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=D,C.numLightProbes=M,i.version=Hv++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function Gu(n){let e=new Wv(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Xv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gu(n),e.set(s,[o])):r>=a.length?(o=new Gu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jl=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`;function Zv(n,e,t){let i=new Na,s=new nt,r=new nt,a=new dt,o=new jl({depthPacking:jp}),c=new Ql,l={},h=t.maxTextureSize,u={[kn]:Gt,[Gt]:kn,[Jt]:Jt},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let p=this.type;this.render=function(P,M,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let w=n.getRenderTarget(),x=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),z=n.state;z.setBlending($n),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let S=p!==di&&this.type===di,L=p===di&&this.type!==di;for(let R=0,T=P.length;R<T;R++){let k=P[R],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();if(s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y)),U.map===null||S===!0||L===!0){let oe=this.type!==di?{minFilter:Nt,magFilter:Nt}:{};U.map!==null&&U.map.dispose(),U.map=new qt(s.x,s.y,oe),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let Q=U.getViewportCount();for(let oe=0;oe<Q;oe++){let me=U.getViewport(oe);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),z.viewport(a),U.updateMatrices(k,oe),i=U.getFrustum(),y(M,C,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===di&&_(U,C),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,x,E)};function _(P,M){let C=e.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(M,null,C,d,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(M,null,C,f,v,null)}function b(P,M,C,w){let x=null,E=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)x=E;else if(x=C.isPointLight===!0?c:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let z=x.uuid,S=M.uuid,L=l[z];L===void 0&&(L={},l[z]=L);let R=L[S];R===void 0&&(R=x.clone(),L[S]=R,M.addEventListener("dispose",D)),x=R}if(x.visible=M.visible,x.wireframe=M.wireframe,w===di?x.side=M.shadowSide!==null?M.shadowSide:M.side:x.side=M.shadowSide!==null?M.shadowSide:u[M.side],x.alphaMap=M.alphaMap,x.alphaTest=M.alphaTest,x.map=M.map,x.clipShadows=M.clipShadows,x.clippingPlanes=M.clippingPlanes,x.clipIntersection=M.clipIntersection,x.displacementMap=M.displacementMap,x.displacementScale=M.displacementScale,x.displacementBias=M.displacementBias,x.wireframeLinewidth=M.wireframeLinewidth,x.linewidth=M.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=n.properties.get(x);z.light=C}return x}function y(P,M,C,w,x){if(P.visible===!1)return;if(P.layers.test(M.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===di)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);let S=e.update(P),L=P.material;if(Array.isArray(L)){let R=S.groups;for(let T=0,k=R.length;T<k;T++){let U=R[T],O=L[U.materialIndex];if(O&&O.visible){let Q=b(P,O,w,x);P.onBeforeShadow(n,P,M,C,S,Q,U),n.renderBufferDirect(C,null,S,Q,P,U),P.onAfterShadow(n,P,M,C,S,Q,U)}}}else if(L.visible){let R=b(P,L,w,x);P.onBeforeShadow(n,P,M,C,S,R,null),n.renderBufferDirect(C,null,S,R,P,null),P.onAfterShadow(n,P,M,C,S,R,null)}}let z=P.children;for(let S=0,L=z.length;S<L;S++)y(z[S],M,C,w,x)}function D(P){P.target.removeEventListener("dispose",D);for(let C in l){let w=l[C],x=P.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var $v={[il]:sl,[rl]:ll,[al]:cl,[Bs]:ol,[sl]:il,[ll]:rl,[cl]:al,[ol]:Bs};function Kv(n,e){function t(){let H=!1,pe=new dt,j=null,ae=new dt(0,0,0,0);return{setMask:function(ge){j!==ge&&!H&&(n.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){H=ge},setClear:function(ge,_e,Ge,st,Dt){Dt===!0&&(ge*=st,_e*=st,Ge*=st),pe.set(ge,_e,Ge,st),ae.equals(pe)===!1&&(n.clearColor(ge,_e,Ge,st),ae.copy(pe))},reset:function(){H=!1,j=null,ae.set(-1,0,0,0)}}}function i(){let H=!1,pe=!1,j=null,ae=null,ge=null;return{setReversed:function(_e){if(pe!==_e){let Ge=e.get("EXT_clip_control");pe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let st=ge;ge=null,this.setClear(st)}pe=_e},getReversed:function(){return pe},setTest:function(_e){_e?ye(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(_e){j!==_e&&!H&&(n.depthMask(_e),j=_e)},setFunc:function(_e){if(pe&&(_e=$v[_e]),ae!==_e){switch(_e){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=_e}},setLocked:function(_e){H=_e},setClear:function(_e){ge!==_e&&(pe&&(_e=1-_e),n.clearDepth(_e),ge=_e)},reset:function(){H=!1,j=null,ae=null,ge=null,pe=!1}}}function s(){let H=!1,pe=null,j=null,ae=null,ge=null,_e=null,Ge=null,st=null,Dt=null;return{setTest:function(rt){H||(rt?ye(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(rt){pe!==rt&&!H&&(n.stencilMask(rt),pe=rt)},setFunc:function(rt,vt,Et){(j!==rt||ae!==vt||ge!==Et)&&(n.stencilFunc(rt,vt,Et),j=rt,ae=vt,ge=Et)},setOp:function(rt,vt,Et){(_e!==rt||Ge!==vt||st!==Et)&&(n.stencilOp(rt,vt,Et),_e=rt,Ge=vt,st=Et)},setLocked:function(rt){H=rt},setClear:function(rt){Dt!==rt&&(n.clearStencil(rt),Dt=rt)},reset:function(){H=!1,pe=null,j=null,ae=null,ge=null,_e=null,Ge=null,st=null,Dt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,b=null,y=null,D=null,P=null,M=new tt(0,0,0),C=0,w=!1,x=null,E=null,z=null,S=null,L=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),T=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),T=k>=2);let O=null,Q={},oe=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),Te=new dt().fromArray(oe),J=new dt().fromArray(me);function fe(H,pe,j,ae){let ge=new Uint8Array(4),_e=n.createTexture();n.bindTexture(H,_e),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<j;Ge++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(pe+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return _e}let we={};we[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Bs),Ve(!1),De(qh),ye(n.CULL_FACE),q($n);function ye(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Pe(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function de(H,pe){return u[H]!==pe?(n.bindFramebuffer(H,pe),u[H]=pe,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Se(H,pe){let j=f,ae=!1;if(H){j=d.get(pe),j===void 0&&(j=[],d.set(pe,j));let ge=H.textures;if(j.length!==ge.length||j[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ge=ge.length;_e<Ge;_e++)j[_e]=n.COLOR_ATTACHMENT0+_e;j.length=ge.length,ae=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ae=!0);ae&&n.drawBuffers(j)}function Ue(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let be={[pi]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};be[Cp]=n.MIN,be[Rp]=n.MAX;let Fe={[Pp]:n.ZERO,[xc]:n.ONE,[Ip]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[zp]:n.SRC_ALPHA_SATURATE,[kp]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[vr]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function q(H,pe,j,ae,ge,_e,Ge,st,Dt,rt){if(H===$n){v===!0&&(Pe(n.BLEND),v=!1);return}if(v===!1&&(ye(n.BLEND),v=!0),H!==vc){if(H!==g||rt!==w){if((p!==pi||y!==pi)&&(n.blendEquation(n.FUNC_ADD),p=pi,y=pi),rt)switch(H){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,D=null,P=null,M.set(0,0,0),C=0,g=H,w=rt}return}ge=ge||pe,_e=_e||j,Ge=Ge||ae,(pe!==p||ge!==y)&&(n.blendEquationSeparate(be[pe],be[ge]),p=pe,y=ge),(j!==_||ae!==b||_e!==D||Ge!==P)&&(n.blendFuncSeparate(Fe[j],Fe[ae],Fe[_e],Fe[Ge]),_=j,b=ae,D=_e,P=Ge),(st.equals(M)===!1||Dt!==C)&&(n.blendColor(st.r,st.g,st.b,Dt),M.copy(st),C=Dt),g=H,w=!1}function Xe(H,pe){H.side===Jt?Pe(n.CULL_FACE):ye(n.CULL_FACE);let j=H.side===Gt;pe&&(j=!j),Ve(j),H.blending===Ns&&H.transparent===!1?q($n):q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ae=H.stencilWrite;o.setTest(ae),ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),$e(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(H){x!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),x=H)}function De(H){H!==bp?(ye(n.CULL_FACE),H!==E&&(H===qh?n.cullFace(n.BACK):H===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),E=H}function Ce(H){H!==z&&(T&&n.lineWidth(H),z=H)}function $e(H,pe,j){H?(ye(n.POLYGON_OFFSET_FILL),(S!==pe||L!==j)&&(n.polygonOffset(pe,j),S=pe,L=j)):Pe(n.POLYGON_OFFSET_FILL)}function Le(H){H?ye(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function N(H){H===void 0&&(H=n.TEXTURE0+R-1),O!==H&&(n.activeTexture(H),O=H)}function A(H,pe,j){j===void 0&&(O===null?j=n.TEXTURE0+R-1:j=O);let ae=Q[j];ae===void 0&&(ae={type:void 0,texture:void 0},Q[j]=ae),(ae.type!==H||ae.texture!==pe)&&(O!==j&&(n.activeTexture(j),O=j),n.bindTexture(H,pe||we[H]),ae.type=H,ae.texture=pe)}function ne(){let H=Q[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function B(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(H){Te.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Te.copy(H))}function Z(H){J.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function W(H,pe){let j=l.get(pe);j===void 0&&(j=new WeakMap,l.set(pe,j));let ae=j.get(H);ae===void 0&&(ae=n.getUniformBlockIndex(pe,H.name),j.set(H,ae))}function te(H,pe){let ae=l.get(pe).get(H);c.get(pe)!==ae&&(n.uniformBlockBinding(pe,ae,H.__bindingPointIndex),c.set(pe,ae))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,Q={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,b=null,y=null,D=null,P=null,M=new tt(0,0,0),C=0,w=!1,x=null,E=null,z=null,S=null,L=null,Te.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Pe,bindFramebuffer:de,drawBuffers:Se,useProgram:Ue,setBlending:q,setMaterial:Xe,setFlipSided:Ve,setCullFace:De,setLineWidth:Ce,setPolygonOffset:$e,setScissorTest:Le,activeTexture:N,bindTexture:A,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:ve,texImage2D:V,texImage3D:ee,updateUBOMapping:W,uniformBlockBinding:te,texStorage2D:G,texStorage3D:B,texSubImage2D:X,texSubImage3D:se,compressedTexSubImage2D:ue,compressedTexSubImage3D:F,scissor:re,viewport:Z,reset:Ae}}function Wu(n,e,t,i){let s=Jv(i);switch(t){case rd:return n*e;case od:return n*e;case ld:return n*e*2;case bc:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case cd:return n*e*2/s.components*s.byteLength;case Ac:return n*e*2/s.components*s.byteLength;case ad:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case wa:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(n,8)*Math.max(e,8)/2;case vl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Ul:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hd:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(n){switch(n){case vi:case nd:return{byteLength:1,components:1};case yr:case id:case cs:return{byteLength:2,components:1};case wc:case Mc:return{byteLength:2,components:4};case zn:case _c:case Yn:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return f?new OffscreenCanvas(N,A):Ca("canvas")}function v(N,A,ne){let xe=1,ve=Le(N);if((ve.width>ne||ve.height>ne)&&(xe=ne/Math.max(ve.width,ve.height)),xe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let X=Math.floor(xe*ve.width),se=Math.floor(xe*ve.height);u===void 0&&(u=m(X,se));let ue=A?m(X,se):u;return ue.width=X,ue.height=se,ue.getContext("2d").drawImage(N,0,0,X,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+X+"x"+se+")."),ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,A,ne,xe,ve=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let X=A;if(A===n.RED&&(ne===n.FLOAT&&(X=n.R32F),ne===n.HALF_FLOAT&&(X=n.R16F),ne===n.UNSIGNED_BYTE&&(X=n.R8)),A===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(X=n.R8UI),ne===n.UNSIGNED_SHORT&&(X=n.R16UI),ne===n.UNSIGNED_INT&&(X=n.R32UI),ne===n.BYTE&&(X=n.R8I),ne===n.SHORT&&(X=n.R16I),ne===n.INT&&(X=n.R32I)),A===n.RG&&(ne===n.FLOAT&&(X=n.RG32F),ne===n.HALF_FLOAT&&(X=n.RG16F),ne===n.UNSIGNED_BYTE&&(X=n.RG8)),A===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(X=n.RG8UI),ne===n.UNSIGNED_SHORT&&(X=n.RG16UI),ne===n.UNSIGNED_INT&&(X=n.RG32UI),ne===n.BYTE&&(X=n.RG8I),ne===n.SHORT&&(X=n.RG16I),ne===n.INT&&(X=n.RG32I)),A===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(X=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(X=n.RGB16UI),ne===n.UNSIGNED_INT&&(X=n.RGB32UI),ne===n.BYTE&&(X=n.RGB8I),ne===n.SHORT&&(X=n.RGB16I),ne===n.INT&&(X=n.RGB32I)),A===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),ne===n.UNSIGNED_INT&&(X=n.RGBA32UI),ne===n.BYTE&&(X=n.RGBA8I),ne===n.SHORT&&(X=n.RGBA16I),ne===n.INT&&(X=n.RGBA32I)),A===n.RGB&&ne===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),A===n.RGBA){let se=ve?Xa:lt.getTransfer(xe);ne===n.FLOAT&&(X=n.RGBA32F),ne===n.HALF_FLOAT&&(X=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(X=se===xt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(N,A){let ne;return N?A===null||A===zn||A===Gs?ne=n.DEPTH24_STENCIL8:A===Yn?ne=n.DEPTH32F_STENCIL8:A===yr&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===Gs?ne=n.DEPTH_COMPONENT24:A===Yn?ne=n.DEPTH_COMPONENT32F:A===yr&&(ne=n.DEPTH_COMPONENT16),ne}function D(N,A){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nt&&N.minFilter!==sn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function P(N){let A=N.target;A.removeEventListener("dispose",P),C(A),A.isVideoTexture&&h.delete(A)}function M(N){let A=N.target;A.removeEventListener("dispose",M),x(A)}function C(N){let A=i.get(N);if(A.__webglInit===void 0)return;let ne=N.source,xe=d.get(ne);if(xe){let ve=xe[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&w(N),Object.keys(xe).length===0&&d.delete(ne)}i.remove(N)}function w(N){let A=i.get(N);n.deleteTexture(A.__webglTexture);let ne=N.source,xe=d.get(ne);delete xe[A.__cacheKey],a.memory.textures--}function x(N){let A=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(A.__webglFramebuffer[xe]))for(let ve=0;ve<A.__webglFramebuffer[xe].length;ve++)n.deleteFramebuffer(A.__webglFramebuffer[xe][ve]);else n.deleteFramebuffer(A.__webglFramebuffer[xe]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[xe])}else{if(Array.isArray(A.__webglFramebuffer))for(let xe=0;xe<A.__webglFramebuffer.length;xe++)n.deleteFramebuffer(A.__webglFramebuffer[xe]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let xe=0;xe<A.__webglColorRenderbuffer.length;xe++)A.__webglColorRenderbuffer[xe]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[xe]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=N.textures;for(let xe=0,ve=ne.length;xe<ve;xe++){let X=i.get(ne[xe]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(ne[xe])}i.remove(N)}let E=0;function z(){E=0}function S(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function L(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function R(N,A){let ne=i.get(N);if(N.isVideoTexture&&Ce(N),N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){let xe=N.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,N,A);return}}t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+A)}function T(N,A){let ne=i.get(N);if(N.version>0&&ne.__version!==N.version){J(ne,N,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+A)}function k(N,A){let ne=i.get(N);if(N.version>0&&ne.__version!==N.version){J(ne,N,A);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+A)}function U(N,A){let ne=i.get(N);if(N.version>0&&ne.__version!==N.version){fe(ne,N,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+A)}let O={[xr]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},Q={[Nt]:n.NEAREST,[Kp]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},oe={[t0]:n.NEVER,[o0]:n.ALWAYS,[n0]:n.LESS,[ud]:n.LEQUAL,[i0]:n.EQUAL,[a0]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function me(N,A){if(A.type===Yn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===sn||A.magFilter===Ao||A.magFilter===Zr||A.magFilter===qn||A.minFilter===sn||A.minFilter===Ao||A.minFilter===Zr||A.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,O[A.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,O[A.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,O[A.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Q[A.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Q[A.minFilter]),A.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nt||A.minFilter!==Zr&&A.minFilter!==qn||A.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Te(N,A){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",P));let xe=A.source,ve=d.get(xe);ve===void 0&&(ve={},d.set(xe,ve));let X=L(A);if(X!==N.__cacheKey){ve[X]===void 0&&(ve[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),ve[X].usedTimes++;let se=ve[N.__cacheKey];se!==void 0&&(ve[N.__cacheKey].usedTimes--,se.usedTimes===0&&w(A)),N.__cacheKey=X,N.__webglTexture=ve[X].texture}return ne}function J(N,A,ne){let xe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(xe=n.TEXTURE_3D);let ve=Te(N,A),X=A.source;t.bindTexture(xe,N.__webglTexture,n.TEXTURE0+ne);let se=i.get(X);if(X.version!==se.__version||ve===!0){t.activeTexture(n.TEXTURE0+ne);let ue=lt.getPrimaries(lt.workingColorSpace),F=A.colorSpace===Ni?null:lt.getPrimaries(A.colorSpace),G=A.colorSpace===Ni||ue===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let B=v(A.image,!1,s.maxTextureSize);B=$e(A,B);let V=r.convert(A.format,A.colorSpace),ee=r.convert(A.type),re=b(A.internalFormat,V,ee,A.colorSpace,A.isVideoTexture);me(xe,A);let Z,W=A.mipmaps,te=A.isVideoTexture!==!0,Ae=se.__version===void 0||ve===!0,H=X.dataReady,pe=D(A,B);if(A.isDepthTexture)re=y(A.format===Ws,A.type),Ae&&(te?t.texStorage2D(n.TEXTURE_2D,1,re,B.width,B.height):t.texImage2D(n.TEXTURE_2D,0,re,B.width,B.height,0,V,ee,null));else if(A.isDataTexture)if(W.length>0){te&&Ae&&t.texStorage2D(n.TEXTURE_2D,pe,re,W[0].width,W[0].height);for(let j=0,ae=W.length;j<ae;j++)Z=W[j],te?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Z.width,Z.height,V,ee,Z.data):t.texImage2D(n.TEXTURE_2D,j,re,Z.width,Z.height,0,V,ee,Z.data);A.generateMipmaps=!1}else te?(Ae&&t.texStorage2D(n.TEXTURE_2D,pe,re,B.width,B.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,V,ee,B.data)):t.texImage2D(n.TEXTURE_2D,0,re,B.width,B.height,0,V,ee,B.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){te&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,re,W[0].width,W[0].height,B.depth);for(let j=0,ae=W.length;j<ae;j++)if(Z=W[j],A.format!==vn)if(V!==null)if(te){if(H)if(A.layerUpdates.size>0){let ge=Wu(Z.width,Z.height,A.format,A.type);for(let _e of A.layerUpdates){let Ge=Z.data.subarray(_e*ge/Z.data.BYTES_PER_ELEMENT,(_e+1)*ge/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,_e,Z.width,Z.height,1,V,Ge)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Z.width,Z.height,B.depth,V,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,re,Z.width,Z.height,B.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Z.width,Z.height,B.depth,V,ee,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,re,Z.width,Z.height,B.depth,0,V,ee,Z.data)}else{te&&Ae&&t.texStorage2D(n.TEXTURE_2D,pe,re,W[0].width,W[0].height);for(let j=0,ae=W.length;j<ae;j++)Z=W[j],A.format!==vn?V!==null?te?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Z.width,Z.height,V,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,j,re,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Z.width,Z.height,V,ee,Z.data):t.texImage2D(n.TEXTURE_2D,j,re,Z.width,Z.height,0,V,ee,Z.data)}else if(A.isDataArrayTexture)if(te){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,re,B.width,B.height,B.depth),H)if(A.layerUpdates.size>0){let j=Wu(B.width,B.height,A.format,A.type);for(let ae of A.layerUpdates){let ge=B.data.subarray(ae*j/B.data.BYTES_PER_ELEMENT,(ae+1)*j/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,B.width,B.height,1,V,ee,ge)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,V,ee,B.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,B.width,B.height,B.depth,0,V,ee,B.data);else if(A.isData3DTexture)te?(Ae&&t.texStorage3D(n.TEXTURE_3D,pe,re,B.width,B.height,B.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,V,ee,B.data)):t.texImage3D(n.TEXTURE_3D,0,re,B.width,B.height,B.depth,0,V,ee,B.data);else if(A.isFramebufferTexture){if(Ae)if(te)t.texStorage2D(n.TEXTURE_2D,pe,re,B.width,B.height);else{let j=B.width,ae=B.height;for(let ge=0;ge<pe;ge++)t.texImage2D(n.TEXTURE_2D,ge,re,j,ae,0,V,ee,null),j>>=1,ae>>=1}}else if(W.length>0){if(te&&Ae){let j=Le(W[0]);t.texStorage2D(n.TEXTURE_2D,pe,re,j.width,j.height)}for(let j=0,ae=W.length;j<ae;j++)Z=W[j],te?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,V,ee,Z):t.texImage2D(n.TEXTURE_2D,j,re,V,ee,Z);A.generateMipmaps=!1}else if(te){if(Ae){let j=Le(B);t.texStorage2D(n.TEXTURE_2D,pe,re,j.width,j.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V,ee,B)}else t.texImage2D(n.TEXTURE_2D,0,re,V,ee,B);g(A)&&p(xe),se.__version=X.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function fe(N,A,ne){if(A.image.length!==6)return;let xe=Te(N,A),ve=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ne);let X=i.get(ve);if(ve.version!==X.__version||xe===!0){t.activeTexture(n.TEXTURE0+ne);let se=lt.getPrimaries(lt.workingColorSpace),ue=A.colorSpace===Ni?null:lt.getPrimaries(A.colorSpace),F=A.colorSpace===Ni||se===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let G=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,V=[];for(let ae=0;ae<6;ae++)!G&&!B?V[ae]=v(A.image[ae],!0,s.maxCubemapSize):V[ae]=B?A.image[ae].image:A.image[ae],V[ae]=$e(A,V[ae]);let ee=V[0],re=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),W=b(A.internalFormat,re,Z,A.colorSpace),te=A.isVideoTexture!==!0,Ae=X.__version===void 0||xe===!0,H=ve.dataReady,pe=D(A,ee);me(n.TEXTURE_CUBE_MAP,A);let j;if(G){te&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,W,ee.width,ee.height);for(let ae=0;ae<6;ae++){j=V[ae].mipmaps;for(let ge=0;ge<j.length;ge++){let _e=j[ge];A.format!==vn?re!==null?te?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge,0,0,_e.width,_e.height,re,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge,W,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge,0,0,_e.width,_e.height,re,Z,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge,W,_e.width,_e.height,0,re,Z,_e.data)}}}else{if(j=A.mipmaps,te&&Ae){j.length>0&&pe++;let ae=Le(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,W,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(B){te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,V[ae].width,V[ae].height,re,Z,V[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,W,V[ae].width,V[ae].height,0,re,Z,V[ae].data);for(let ge=0;ge<j.length;ge++){let Ge=j[ge].image[ae].image;te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge+1,0,0,Ge.width,Ge.height,re,Z,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge+1,W,Ge.width,Ge.height,0,re,Z,Ge.data)}}else{te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,re,Z,V[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,W,re,Z,V[ae]);for(let ge=0;ge<j.length;ge++){let _e=j[ge];te?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge+1,0,0,re,Z,_e.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ge+1,W,re,Z,_e.image[ae])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),X.__version=ve.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function we(N,A,ne,xe,ve,X){let se=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),F=b(ne.internalFormat,se,ue,ne.colorSpace),G=i.get(A),B=i.get(ne);if(B.__renderTarget=A,!G.__hasExternalTextures){let V=Math.max(1,A.width>>X),ee=Math.max(1,A.height>>X);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,X,F,V,ee,A.depth,0,se,ue,null):t.texImage2D(ve,X,F,V,ee,0,se,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),De(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ve,B.__webglTexture,0,Ve(A)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,ve,B.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(N,A,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,N),A.depthBuffer){let xe=A.depthTexture,ve=xe&&xe.isDepthTexture?xe.type:null,X=y(A.stencilBuffer,ve),se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Ve(A);De(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,X,A.width,A.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,X,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,X,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,N)}else{let xe=A.textures;for(let ve=0;ve<xe.length;ve++){let X=xe[ve],se=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),F=b(X.internalFormat,se,ue,X.colorSpace),G=Ve(A);ne&&De(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,F,A.width,A.height):De(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,F,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,F,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=i.get(A.depthTexture);xe.__renderTarget=A,(!xe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),R(A.depthTexture,0);let ve=xe.__webglTexture,X=Ve(A);if(A.depthTexture.format===zs)De(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(A.depthTexture.format===Ws)De(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function de(N){let A=i.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let xe=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),xe){let ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,xe.removeEventListener("dispose",ve)};xe.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=xe}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Pe(A.__webglFramebuffer,N)}else if(ne){A.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[xe]),A.__webglDepthbuffer[xe]===void 0)A.__webglDepthbuffer[xe]=n.createRenderbuffer(),ye(A.__webglDepthbuffer[xe],N,!1);else{let ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,X)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ye(A.__webglDepthbuffer,N,!1);else{let xe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(N,A,ne){let xe=i.get(N);A!==void 0&&we(xe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&de(N)}function Ue(N){let A=N.texture,ne=i.get(N),xe=i.get(A);N.addEventListener("dispose",M);let ve=N.textures,X=N.isWebGLCubeRenderTarget===!0,se=ve.length>1;if(se||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=A.version,a.memory.textures++),X){ne.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[ue]=[];for(let F=0;F<A.mipmaps.length;F++)ne.__webglFramebuffer[ue][F]=n.createFramebuffer()}else ne.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)ne.__webglFramebuffer[ue]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(se)for(let ue=0,F=ve.length;ue<F;ue++){let G=i.get(ve[ue]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&De(N)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ue=0;ue<ve.length;ue++){let F=ve[ue];ne.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);let G=r.convert(F.format,F.colorSpace),B=r.convert(F.type),V=b(F.internalFormat,G,B,F.colorSpace,N.isXRRenderTarget===!0),ee=Ve(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,V,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),me(n.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)we(ne.__webglFramebuffer[ue][F],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,F);else we(ne.__webglFramebuffer[ue],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let ue=0,F=ve.length;ue<F;ue++){let G=ve[ue],B=i.get(G);t.bindTexture(n.TEXTURE_2D,B.__webglTexture),me(n.TEXTURE_2D,G),we(ne.__webglFramebuffer,N,G,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),g(G)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),me(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)we(ne.__webglFramebuffer[F],N,A,n.COLOR_ATTACHMENT0,ue,F);else we(ne.__webglFramebuffer,N,A,n.COLOR_ATTACHMENT0,ue,0);g(A)&&p(ue),t.unbindTexture()}N.depthBuffer&&de(N)}function be(N){let A=N.textures;for(let ne=0,xe=A.length;ne<xe;ne++){let ve=A[ne];if(g(ve)){let X=_(N),se=i.get(ve).__webglTexture;t.bindTexture(X,se),p(X),t.unbindTexture()}}}let Fe=[],q=[];function Xe(N){if(N.samples>0){if(De(N)===!1){let A=N.textures,ne=N.width,xe=N.height,ve=n.COLOR_BUFFER_BIT,X=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(N),ue=A.length>1;if(ue)for(let F=0;F<A.length;F++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let F=0;F<A.length;F++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[F]);let G=i.get(A[F]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,ve,n.NEAREST),c===!0&&(Fe.length=0,q.length=0,Fe.push(n.COLOR_ATTACHMENT0+F),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Fe.push(X),q.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let F=0;F<A.length;F++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,se.__webglColorRenderbuffer[F]);let G=i.get(A[F]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ve(N){return Math.min(s.maxSamples,N.samples)}function De(N){let A=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ce(N){let A=a.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function $e(N,A){let ne=N.colorSpace,xe=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==Ys&&ne!==Ni&&(lt.getTransfer(ne)===xt?(xe!==vn||ve!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function Le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=z,this.setTexture2D=R,this.setTexture2DArray=T,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Se,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=we,this.useMultisampledRTT=De}function Qv(n,e){function t(i,s=Ni){let r,a=lt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nd)return n.BYTE;if(i===id)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===cs)return n.HALF_FLOAT;if(i===rd)return n.ALPHA;if(i===ad)return n.RGB;if(i===vn)return n.RGBA;if(i===od)return n.LUMINANCE;if(i===ld)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===cd)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===wa||i===Ma||i===ba||i===Sa)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===xl||i===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===xl)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===wl||i===Ml||i===bl||i===Sl||i===Al||i===Tl||i===El||i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Al)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Aa||i===Ul||i===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Aa)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hd||i===Nl||i===zl||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ec=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zn=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=new tc,g=t.getContextAttributes(),p=null,_=null,b=[],y=[],D=new nt,P=null,M=new nn;M.viewport=new dt;let C=new nn;C.viewport=new dt;let w=[M,C],x=new ec,E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=b[J];return fe===void 0&&(fe=new gr,b[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=b[J];return fe===void 0&&(fe=new gr,b[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=b[J];return fe===void 0&&(fe=new gr,b[J]=fe),fe.getHandSpace()};function S(J){let fe=y.indexOf(J.inputSource);if(fe===-1)return;let we=b[fe];we!==void 0&&(we.update(J.inputSource,J.frame,l||a),we.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let J=0;J<b.length;J++){let fe=y[J];fe!==null&&(y[J]=null,b[J].disconnect(fe))}E=null,z=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qt(f.framebufferWidth,f.framebufferHeight,{format:vn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,we=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?Ws:zs,we=g.stencil?Gs:zn);let Pe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new qt(d.textureWidth,d.textureHeight,{format:vn,type:vi,depthTexture:new Hi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(J){for(let fe=0;fe<J.removed.length;fe++){let we=J.removed[fe],ye=y.indexOf(we);ye>=0&&(y[ye]=null,b[ye].disconnect(we))}for(let fe=0;fe<J.added.length;fe++){let we=J.added[fe],ye=y.indexOf(we);if(ye===-1){for(let de=0;de<b.length;de++)if(de>=y.length){y.push(we),ye=de;break}else if(y[de]===null){y[de]=we,ye=de;break}if(ye===-1)break}let Pe=b[ye];Pe&&Pe.connect(we)}}let T=new Y,k=new Y;function U(J,fe,we){T.setFromMatrixPosition(fe.matrixWorld),k.setFromMatrixPosition(we.matrixWorld);let ye=T.distanceTo(k),Pe=fe.projectionMatrix.elements,de=we.projectionMatrix.elements,Se=Pe[14]/(Pe[10]-1),Ue=Pe[14]/(Pe[10]+1),be=(Pe[9]+1)/Pe[5],Fe=(Pe[9]-1)/Pe[5],q=(Pe[8]-1)/Pe[0],Xe=(de[8]+1)/de[0],Ve=Se*q,De=Se*Xe,Ce=ye/(-q+Xe),$e=Ce*-q;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($e),J.translateZ(Ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Le=Se+Ce,N=Ue+Ce,A=Ve-$e,ne=De+(ye-$e),xe=be*Ue/N*Le,ve=Fe*Ue/N*Le;J.projectionMatrix.makePerspective(A,ne,xe,ve,Le,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function O(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,we=J.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(we=v.depthFar)),x.near=C.near=M.near=fe,x.far=C.far=M.far=we,(E!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,z=x.far),M.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,x.layers.mask=M.layers.mask|C.layers.mask;let ye=J.parent,Pe=x.cameras;O(x,ye);for(let de=0;de<Pe.length;de++)O(Pe[de],ye);Pe.length===2?U(x,M,C):x.projectionMatrix.copy(M.projectionMatrix),Q(J,x,ye)};function Q(J,fe,we){we===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let oe=null;function me(J,fe){if(h=fe.getViewerPose(l||a),m=fe,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ye=!1;we.length!==x.cameras.length&&(x.cameras.length=0,ye=!0);for(let de=0;de<we.length;de++){let Se=we[de],Ue=null;if(f!==null)Ue=f.getViewport(Se);else{let Fe=u.getViewSubImage(d,Se);Ue=Fe.viewport,de===0&&(e.setRenderTargetTextures(_,Fe.colorTexture,d.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(_))}let be=w[de];be===void 0&&(be=new nn,be.layers.enable(de),be.viewport=new dt,w[de]=be),be.matrix.fromArray(Se.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Se.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),de===0&&(x.matrix.copy(be.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ye===!0&&x.cameras.push(be)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let de=u.getDepthInformation(we[0]);de&&de.isValid&&de.texture&&v.init(e,de,s.renderState)}}for(let we=0;we<b.length;we++){let ye=y[we],Pe=b[we];ye!==null&&Pe!==void 0&&Pe.update(ye,fe,l||a)}oe&&oe(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}let Te=new md;Te.setAnimationLoop(me),this.setAnimationLoop=function(J){oe=J},this.dispose=function(){}}},es=new _i,ix=new it;function sx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,pd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(es)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let y=b.program;i.uniformBlockBinding(_,y)}function l(_,b){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let D=b.program;i.updateUBOMapping(_,D);let P=e.render.frame;r[_.id]!==P&&(d(_),r[_.id]=P)}function h(_){let b=u();_.__bindingPointIndex=b;let y=n.createBuffer(),D=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],y=_.uniforms,D=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,M=y.length;P<M;P++){let C=Array.isArray(y[P])?y[P]:[y[P]];for(let w=0,x=C.length;w<x;w++){let E=C[w];if(f(E,P,w,D)===!0){let z=E.__offset,S=Array.isArray(E.value)?E.value:[E.value],L=0;for(let R=0;R<S.length;R++){let T=S[R],k=v(T);typeof T=="number"||typeof T=="boolean"?(E.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,z+L,E.__data)):T.isMatrix3?(E.__data[0]=T.elements[0],E.__data[1]=T.elements[1],E.__data[2]=T.elements[2],E.__data[3]=0,E.__data[4]=T.elements[3],E.__data[5]=T.elements[4],E.__data[6]=T.elements[5],E.__data[7]=0,E.__data[8]=T.elements[6],E.__data[9]=T.elements[7],E.__data[10]=T.elements[8],E.__data[11]=0):(T.toArray(E.__data,L),L+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,y,D){let P=_.value,M=b+"_"+y;if(D[M]===void 0)return typeof P=="number"||typeof P=="boolean"?D[M]=P:D[M]=P.clone(),!0;{let C=D[M];if(typeof P=="number"||typeof P=="boolean"){if(C!==P)return D[M]=P,!0}else if(C.equals(P)===!1)return C.copy(P),!0}return!1}function m(_){let b=_.uniforms,y=0,D=16;for(let M=0,C=b.length;M<C;M++){let w=Array.isArray(b[M])?b[M]:[b[M]];for(let x=0,E=w.length;x<E;x++){let z=w[x],S=Array.isArray(z.value)?z.value:[z.value];for(let L=0,R=S.length;L<R;L++){let T=S[L],k=v(T),U=y%D,O=U%k.boundary,Q=U+O;y+=O,Q!==0&&D-Q<k.storage&&(y+=D-Q),z.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=k.storage}}}let P=y%D;return P>0&&(y+=D-P),_.__size=y,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Fa=class{constructor(e={}){let{canvas:t=c0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=zi,this.toneMappingExposure=1;let y=this,D=!1,P=0,M=0,C=null,w=-1,x=null,E=new dt,z=new dt,S=null,L=new tt(0),R=0,T=t.width,k=t.height,U=1,O=null,Q=null,oe=new dt(0,0,T,k),me=new dt(0,0,T,k),Te=!1,J=new Na,fe=!1,we=!1,ye=new it,Pe=new it,de=new Y,Se=new dt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Fe(){return C===null?U:1}let q=i;function Xe(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",_e,!1),q===null){let $="webgl2";if(q=Xe($,I),q===null)throw Xe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ve,De,Ce,$e,Le,N,A,ne,xe,ve,X,se,ue,F,G,B,V,ee,re,Z,W,te,Ae,H;function pe(){Ve=new w1(q),Ve.init(),te=new Qv(q,Ve),De=new m1(q,Ve,e,te),Ce=new Kv(q,Ve),De.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),$e=new S1(q),Le=new zv,N=new jv(q,Ve,Ce,Le,De,te,$e),A=new v1(y),ne=new _1(y),xe=new I0(q),Ae=new f1(q,xe),ve=new M1(q,xe,$e,Ae),X=new T1(q,ve,xe,$e),re=new A1(q,De,N),B=new g1(Le),se=new Nv(y,A,ne,Ve,De,Ae,B),ue=new sx(y,Le),F=new Ov,G=new Xv(Ve),ee=new d1(y,A,ne,Ce,X,f,c),V=new Zv(y,X,De),H=new rx(q,$e,De,Ce),Z=new p1(q,Ve,$e),W=new b1(q,Ve,$e),$e.programs=se.programs,y.capabilities=De,y.extensions=Ve,y.properties=Le,y.renderLists=F,y.shadowMap=V,y.state=Ce,y.info=$e}pe();let j=new nc(y,q);this.xr=j,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let I=Ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(T,k,!1))},this.getSize=function(I){return I.set(T,k)},this.setSize=function(I,$,le=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=I,k=$,t.width=Math.floor(I*U),t.height=Math.floor($*U),le===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(T*U,k*U).floor()},this.setDrawingBufferSize=function(I,$,le){T=I,k=$,U=le,t.width=Math.floor(I*le),t.height=Math.floor($*le),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(oe)},this.setViewport=function(I,$,le,he){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,$,le,he),Ce.viewport(E.copy(oe).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(me)},this.setScissor=function(I,$,le,he){I.isVector4?me.set(I.x,I.y,I.z,I.w):me.set(I,$,le,he),Ce.scissor(z.copy(me).multiplyScalar(U).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(I){Ce.setScissorTest(Te=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(I=!0,$=!0,le=!0){let he=0;if(I){let K=!1;if(C!==null){let Ee=C.texture.format;K=Ee===Tc||Ee===Ac||Ee===Sc}if(K){let Ee=C.texture.type,Ie=Ee===vi||Ee===zn||Ee===yr||Ee===Gs||Ee===wc||Ee===Mc,ke=ee.getClearColor(),Ne=ee.getClearAlpha(),qe=ke.r,Ke=ke.g,ze=ke.b;Ie?(m[0]=qe,m[1]=Ke,m[2]=ze,m[3]=Ne,q.clearBufferuiv(q.COLOR,0,m)):(v[0]=qe,v[1]=Ke,v[2]=ze,v[3]=Ne,q.clearBufferiv(q.COLOR,0,v))}else he|=q.COLOR_BUFFER_BIT}$&&(he|=q.DEPTH_BUFFER_BIT),le&&(he|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),F.dispose(),G.dispose(),Le.dispose(),A.dispose(),ne.dispose(),X.dispose(),Ae.dispose(),H.dispose(),se.dispose(),j.dispose(),j.removeEventListener("sessionstart",ii),j.removeEventListener("sessionend",Ai),en.stop()};function ae(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let I=$e.autoReset,$=V.enabled,le=V.autoUpdate,he=V.needsUpdate,K=V.type;pe(),$e.autoReset=I,V.enabled=$,V.autoUpdate=le,V.needsUpdate=he,V.type=K}function _e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ge(I){let $=I.target;$.removeEventListener("dispose",Ge),st($)}function st(I){Dt(I),Le.remove(I)}function Dt(I){let $=Le.get(I).programs;$!==void 0&&($.forEach(function(le){se.releaseProgram(le)}),I.isShaderMaterial&&se.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,le,he,K,Ee){$===null&&($=Ue);let Ie=K.isMesh&&K.matrixWorld.determinant()<0,ke=Jf(I,$,le,he,K);Ce.setMaterial(he,Ie);let Ne=le.index,qe=1;if(he.wireframe===!0){if(Ne=ve.getWireframeAttribute(le),Ne===void 0)return;qe=2}let Ke=le.drawRange,ze=le.attributes.position,ht=Ke.start*qe,_t=(Ke.start+Ke.count)*qe;Ee!==null&&(ht=Math.max(ht,Ee.start*qe),_t=Math.min(_t,(Ee.start+Ee.count)*qe)),Ne!==null?(ht=Math.max(ht,0),_t=Math.min(_t,Ne.count)):ze!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,ze.count));let wt=_t-ht;if(wt<0||wt===1/0)return;Ae.setup(K,he,ke,le,Ne);let ln,pt=Z;if(Ne!==null&&(ln=xe.get(Ne),pt=W,pt.setIndex(ln)),K.isMesh)he.wireframe===!0?(Ce.setLineWidth(he.wireframeLinewidth*Fe()),pt.setMode(q.LINES)):pt.setMode(q.TRIANGLES);else if(K.isLine){let Oe=he.linewidth;Oe===void 0&&(Oe=1),Ce.setLineWidth(Oe*Fe()),K.isLineSegments?pt.setMode(q.LINES):K.isLineLoop?pt.setMode(q.LINE_LOOP):pt.setMode(q.LINE_STRIP)}else K.isPoints?pt.setMode(q.POINTS):K.isSprite&&pt.setMode(q.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)pt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Oe=K._multiDrawStarts,si=K._multiDrawCounts,mt=K._multiDrawCount,In=Ne?xe.get(Ne).bytesPerElement:1,xs=Le.get(he).currentProgram.getUniforms();for(let pn=0;pn<mt;pn++)xs.setValue(q,"_gl_DrawID",pn),pt.render(Oe[pn]/In,si[pn])}else if(K.isInstancedMesh)pt.renderInstances(ht,wt,K.count);else if(le.isInstancedBufferGeometry){let Oe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,si=Math.min(le.instanceCount,Oe);pt.renderInstances(ht,wt,si)}else pt.render(ht,wt)};function rt(I,$,le){I.transparent===!0&&I.side===Jt&&I.forceSinglePass===!1?(I.side=Gt,I.needsUpdate=!0,Xr(I,$,le),I.side=kn,I.needsUpdate=!0,Xr(I,$,le),I.side=Jt):Xr(I,$,le)}this.compile=function(I,$,le=null){le===null&&(le=I),p=G.get(le),p.init($),b.push(p),le.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),I!==le&&I.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let he=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Ie=0;Ie<Ee.length;Ie++){let ke=Ee[Ie];rt(ke,le,K),he.add(ke)}else rt(Ee,le,K),he.add(Ee)}),b.pop(),p=null,he},this.compileAsync=function(I,$,le=null){let he=this.compile(I,$,le);return new Promise(K=>{function Ee(){if(he.forEach(function(Ie){Le.get(Ie).currentProgram.isReady()&&he.delete(Ie)}),he.size===0){K(I);return}setTimeout(Ee,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let vt=null;function Et(I){vt&&vt(I)}function ii(){en.stop()}function Ai(){en.start()}let en=new md;en.setAnimationLoop(Et),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(I){vt=I,j.setAnimationLoop(I),I===null?en.stop():en.start()},j.addEventListener("sessionstart",ii),j.addEventListener("sessionend",Ai),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera($),$=j.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,$,C),p=G.get(I,b.length),p.init($),b.push(p),Pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),J.setFromProjectionMatrix(Pe),we=this.localClippingEnabled,fe=B.init(this.clippingPlanes,we),g=F.get(I,_.length),g.init(),_.push(g),j.enabled===!0&&j.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&Ti(Ee,$,-1/0,y.sortObjects)}Ti(I,$,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(O,Q),be=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,be&&ee.addToRenderList(g,I),this.info.render.frame++,fe===!0&&B.beginShadows();let le=p.state.shadowsArray;V.render(le,I,$),fe===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=g.opaque,K=g.transmissive;if(p.setupLights(),$.isArrayCamera){let Ee=$.cameras;if(K.length>0)for(let Ie=0,ke=Ee.length;Ie<ke;Ie++){let Ne=Ee[Ie];bh(he,K,I,Ne)}be&&ee.render(I);for(let Ie=0,ke=Ee.length;Ie<ke;Ie++){let Ne=Ee[Ie];Mh(g,I,Ne,Ne.viewport)}}else K.length>0&&bh(he,K,I,$),be&&ee.render(I),Mh(g,I,$);C!==null&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,$),Ae.resetDefaultState(),w=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],fe===!0&&B.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ti(I,$,le,he){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)le=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){he&&Se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Pe);let Ie=X.update(I),ke=I.material;ke.visible&&g.push(I,Ie,ke,le,Se.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Ie=X.update(I),ke=I.material;if(he&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Se.copy(I.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Se.copy(Ie.boundingSphere.center)),Se.applyMatrix4(I.matrixWorld).applyMatrix4(Pe)),Array.isArray(ke)){let Ne=Ie.groups;for(let qe=0,Ke=Ne.length;qe<Ke;qe++){let ze=Ne[qe],ht=ke[ze.materialIndex];ht&&ht.visible&&g.push(I,Ie,ht,le,Se.z,ze)}}else ke.visible&&g.push(I,Ie,ke,le,Se.z,null)}}let Ee=I.children;for(let Ie=0,ke=Ee.length;Ie<ke;Ie++)Ti(Ee[Ie],$,le,he)}function Mh(I,$,le,he){let K=I.opaque,Ee=I.transmissive,Ie=I.transparent;p.setupLightsView(le),fe===!0&&B.setGlobalState(y.clippingPlanes,le),he&&Ce.viewport(E.copy(he)),K.length>0&&Wr(K,$,le),Ee.length>0&&Wr(Ee,$,le),Ie.length>0&&Wr(Ie,$,le),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function bh(I,$,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new qt(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?cs:vi,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[he.id],Ie=he.viewport||E;Ee.setSize(Ie.z,Ie.w);let ke=y.getRenderTarget();y.setRenderTarget(Ee),y.getClearColor(L),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear(),be&&ee.render(le);let Ne=y.toneMapping;y.toneMapping=zi;let qe=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),fe===!0&&B.setGlobalState(y.clippingPlanes,he),Wr(I,le,he),N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ze=0,ht=$.length;ze<ht;ze++){let _t=$[ze],wt=_t.object,ln=_t.geometry,pt=_t.material,Oe=_t.group;if(pt.side===Jt&&wt.layers.test(he.layers)){let si=pt.side;pt.side=Gt,pt.needsUpdate=!0,Sh(wt,le,he,ln,pt,Oe),pt.side=si,pt.needsUpdate=!0,Ke=!0}}Ke===!0&&(N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee))}y.setRenderTarget(ke),y.setClearColor(L,R),qe!==void 0&&(he.viewport=qe),y.toneMapping=Ne}function Wr(I,$,le){let he=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ee=I.length;K<Ee;K++){let Ie=I[K],ke=Ie.object,Ne=Ie.geometry,qe=he===null?Ie.material:he,Ke=Ie.group;ke.layers.test(le.layers)&&Sh(ke,$,le,Ne,qe,Ke)}}function Sh(I,$,le,he,K,Ee){I.onBeforeRender(y,$,le,he,K,Ee),I.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(y,$,le,he,I,Ee),K.transparent===!0&&K.side===Jt&&K.forceSinglePass===!1?(K.side=Gt,K.needsUpdate=!0,y.renderBufferDirect(le,$,he,K,I,Ee),K.side=kn,K.needsUpdate=!0,y.renderBufferDirect(le,$,he,K,I,Ee),K.side=Jt):y.renderBufferDirect(le,$,he,K,I,Ee),I.onAfterRender(y,$,le,he,K,Ee)}function Xr(I,$,le){$.isScene!==!0&&($=Ue);let he=Le.get(I),K=p.state.lights,Ee=p.state.shadowsArray,Ie=K.state.version,ke=se.getParameters(I,K.state,Ee,$,le),Ne=se.getProgramCacheKey(ke),qe=he.programs;he.environment=I.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(I.isMeshStandardMaterial?ne:A).get(I.envMap||he.environment),he.envMapRotation=he.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,qe===void 0&&(I.addEventListener("dispose",Ge),qe=new Map,he.programs=qe);let Ke=qe.get(Ne);if(Ke!==void 0){if(he.currentProgram===Ke&&he.lightsStateVersion===Ie)return Th(I,ke),Ke}else ke.uniforms=se.getUniforms(I),I.onBeforeCompile(ke,y),Ke=se.acquireProgram(ke,Ne),qe.set(Ne,Ke),he.uniforms=ke.uniforms;let ze=he.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ze.clippingPlanes=B.uniform),Th(I,ke),he.needsLights=Qf(I),he.lightsStateVersion=Ie,he.needsLights&&(ze.ambientLightColor.value=K.state.ambient,ze.lightProbe.value=K.state.probe,ze.directionalLights.value=K.state.directional,ze.directionalLightShadows.value=K.state.directionalShadow,ze.spotLights.value=K.state.spot,ze.spotLightShadows.value=K.state.spotShadow,ze.rectAreaLights.value=K.state.rectArea,ze.ltc_1.value=K.state.rectAreaLTC1,ze.ltc_2.value=K.state.rectAreaLTC2,ze.pointLights.value=K.state.point,ze.pointLightShadows.value=K.state.pointShadow,ze.hemisphereLights.value=K.state.hemi,ze.directionalShadowMap.value=K.state.directionalShadowMap,ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ze.spotShadowMap.value=K.state.spotShadowMap,ze.spotLightMatrix.value=K.state.spotLightMatrix,ze.spotLightMap.value=K.state.spotLightMap,ze.pointShadowMap.value=K.state.pointShadowMap,ze.pointShadowMatrix.value=K.state.pointShadowMatrix),he.currentProgram=Ke,he.uniformsList=null,Ke}function Ah(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Os.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Th(I,$){let le=Le.get(I);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function Jf(I,$,le,he,K){$.isScene!==!0&&($=Ue),N.resetTextureUnits();let Ee=$.fog,Ie=he.isMeshStandardMaterial?$.environment:null,ke=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ys,Ne=(he.isMeshStandardMaterial?ne:A).get(he.envMap||Ie),qe=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ke=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),ze=!!le.morphAttributes.position,ht=!!le.morphAttributes.normal,_t=!!le.morphAttributes.color,wt=zi;he.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=y.toneMapping);let ln=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,pt=ln!==void 0?ln.length:0,Oe=Le.get(he),si=p.state.lights;if(fe===!0&&(we===!0||I!==x)){let Mn=I===x&&he.id===w;B.setState(he,I,Mn)}let mt=!1;he.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==si.state.version||Oe.outputColorSpace!==ke||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==Ne||he.fog===!0&&Oe.fog!==Ee||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==B.numPlanes||Oe.numIntersection!==B.numIntersection)||Oe.vertexAlphas!==qe||Oe.vertexTangents!==Ke||Oe.morphTargets!==ze||Oe.morphNormals!==ht||Oe.morphColors!==_t||Oe.toneMapping!==wt||Oe.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Oe.__version=he.version);let In=Oe.currentProgram;mt===!0&&(In=Xr(he,$,K));let xs=!1,pn=!1,sr=!1,Mt=In.getUniforms(),Wn=Oe.uniforms;if(Ce.useProgram(In.program)&&(xs=!0,pn=!0,sr=!0),he.id!==w&&(w=he.id,pn=!0),xs||x!==I){Ce.buffers.depth.getReversed()?(ye.copy(I.projectionMatrix),u0(ye),d0(ye),Mt.setValue(q,"projectionMatrix",ye)):Mt.setValue(q,"projectionMatrix",I.projectionMatrix),Mt.setValue(q,"viewMatrix",I.matrixWorldInverse);let Ei=Mt.map.cameraPosition;Ei!==void 0&&Ei.setValue(q,de.setFromMatrixPosition(I.matrixWorld)),De.logarithmicDepthBuffer&&Mt.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Mt.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,pn=!0,sr=!0)}if(K.isSkinnedMesh){Mt.setOptional(q,K,"bindMatrix"),Mt.setOptional(q,K,"bindMatrixInverse");let Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Mt.setValue(q,"boneTexture",Mn.boneTexture,N))}K.isBatchedMesh&&(Mt.setOptional(q,K,"batchingTexture"),Mt.setValue(q,"batchingTexture",K._matricesTexture,N),Mt.setOptional(q,K,"batchingIdTexture"),Mt.setValue(q,"batchingIdTexture",K._indirectTexture,N),Mt.setOptional(q,K,"batchingColorTexture"),K._colorsTexture!==null&&Mt.setValue(q,"batchingColorTexture",K._colorsTexture,N));let rr=le.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&re.update(K,le,In),(pn||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,Mt.setValue(q,"receiveShadow",K.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Wn.envMap.value=Ne,Wn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&$.environment!==null&&(Wn.envMapIntensity.value=$.environmentIntensity),pn&&(Mt.setValue(q,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&jf(Wn,sr),Ee&&he.fog===!0&&ue.refreshFogUniforms(Wn,Ee),ue.refreshMaterialUniforms(Wn,he,U,k,p.state.transmissionRenderTarget[I.id]),Os.upload(q,Ah(Oe),Wn,N)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Os.upload(q,Ah(Oe),Wn,N),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Mt.setValue(q,"center",K.center),Mt.setValue(q,"modelViewMatrix",K.modelViewMatrix),Mt.setValue(q,"normalMatrix",K.normalMatrix),Mt.setValue(q,"modelMatrix",K.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Mn=he.uniformsGroups;for(let Ei=0,Ci=Mn.length;Ei<Ci;Ei++){let Eh=Mn[Ei];H.update(Eh,In),H.bind(Eh,In)}}return In}function jf(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Qf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,$,le){Le.get(I.texture).__webglTexture=$,Le.get(I.depthTexture).__webglTexture=le;let he=Le.get(I);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=le===void 0,he.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,$){let le=Le.get(I);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,le=0){C=I,P=$,M=le;let he=!0,K=null,Ee=!1,Ie=!1;if(I){let Ne=Le.get(I);if(Ne.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(q.FRAMEBUFFER,null),he=!1;else if(Ne.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Ne.__hasExternalTextures)N.rebindTextures(I,Le.get(I.texture).__webglTexture,Le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ze=I.depthTexture;if(Ne.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(I.width!==ze.image.width||I.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}let qe=I.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ie=!0);let Ke=Le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[$])?K=Ke[$][le]:K=Ke[$],Ee=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?K=Le.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[le]:K=Ke,E.copy(I.viewport),z.copy(I.scissor),S=I.scissorTest}else E.copy(oe).multiplyScalar(U).floor(),z.copy(me).multiplyScalar(U).floor(),S=Te;if(Ce.bindFramebuffer(q.FRAMEBUFFER,K)&&he&&Ce.drawBuffers(I,K),Ce.viewport(E),Ce.scissor(z),Ce.setScissorTest(S),Ee){let Ne=Le.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ne.__webglTexture,le)}else if(Ie){let Ne=Le.get(I.texture),qe=$||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.__webglTexture,le||0,qe)}w=-1},this.readRenderTargetPixels=function(I,$,le,he,K,Ee,Ie){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){Ce.bindFramebuffer(q.FRAMEBUFFER,ke);try{let Ne=I.texture,qe=Ne.format,Ke=Ne.type;if(!De.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-he&&le>=0&&le<=I.height-K&&q.readPixels($,le,he,K,te.convert(qe),te.convert(Ke),Ee)}finally{let Ne=C!==null?Le.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(q.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(I,$,le,he,K,Ee,Ie){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){let Ne=I.texture,qe=Ne.format,Ke=Ne.type;if(!De.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=I.width-he&&le>=0&&le<=I.height-K){Ce.bindFramebuffer(q.FRAMEBUFFER,ke);let ze=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ze),q.bufferData(q.PIXEL_PACK_BUFFER,Ee.byteLength,q.STREAM_READ),q.readPixels($,le,he,K,te.convert(qe),te.convert(Ke),0);let ht=C!==null?Le.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(q.FRAMEBUFFER,ht);let _t=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await h0(q,_t,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ze),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ee),q.deleteBuffer(ze),q.deleteSync(_t),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,$=null,le=0){I.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1]);let he=Math.pow(2,-le),K=Math.floor(I.image.width*he),Ee=Math.floor(I.image.height*he),Ie=$!==null?$.x:0,ke=$!==null?$.y:0;N.setTexture2D(I,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,Ie,ke,K,Ee),Ce.unbindTexture()},this.copyTextureToTexture=function(I,$,le=null,he=null,K=0){I.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,I=arguments[1],$=arguments[2],K=arguments[3]||0,le=null);let Ee,Ie,ke,Ne,qe,Ke,ze,ht,_t,wt=I.isCompressedTexture?I.mipmaps[K]:I.image;le!==null?(Ee=le.max.x-le.min.x,Ie=le.max.y-le.min.y,ke=le.isBox3?le.max.z-le.min.z:1,Ne=le.min.x,qe=le.min.y,Ke=le.isBox3?le.min.z:0):(Ee=wt.width,Ie=wt.height,ke=wt.depth||1,Ne=0,qe=0,Ke=0),he!==null?(ze=he.x,ht=he.y,_t=he.z):(ze=0,ht=0,_t=0);let ln=te.convert($.format),pt=te.convert($.type),Oe;$.isData3DTexture?(N.setTexture3D($,0),Oe=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),Oe=q.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),Oe=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let si=q.getParameter(q.UNPACK_ROW_LENGTH),mt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),In=q.getParameter(q.UNPACK_SKIP_PIXELS),xs=q.getParameter(q.UNPACK_SKIP_ROWS),pn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,wt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,wt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ne),q.pixelStorei(q.UNPACK_SKIP_ROWS,qe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ke);let sr=I.isDataArrayTexture||I.isData3DTexture,Mt=$.isDataArrayTexture||$.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Wn=Le.get(I),rr=Le.get($),Mn=Le.get(Wn.__renderTarget),Ei=Le.get(rr.__renderTarget);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ci=0;Ci<ke;Ci++)sr&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,K,Ke+Ci),I.isDepthTexture?(Mt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.get($).__webglTexture,K,_t+Ci),q.blitFramebuffer(Ne,qe,Ee,Ie,ze,ht,Ee,Ie,q.DEPTH_BUFFER_BIT,q.NEAREST)):Mt?q.copyTexSubImage3D(Oe,K,ze,ht,_t+Ci,Ne,qe,Ee,Ie):q.copyTexSubImage2D(Oe,K,ze,ht,_t+Ci,Ne,qe,Ee,Ie);Ce.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Mt?I.isDataTexture||I.isData3DTexture?q.texSubImage3D(Oe,K,ze,ht,_t,Ee,Ie,ke,ln,pt,wt.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Oe,K,ze,ht,_t,Ee,Ie,ke,ln,wt.data):q.texSubImage3D(Oe,K,ze,ht,_t,Ee,Ie,ke,ln,pt,wt):I.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,K,ze,ht,Ee,Ie,ln,pt,wt.data):I.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,K,ze,ht,wt.width,wt.height,ln,wt.data):q.texSubImage2D(q.TEXTURE_2D,K,ze,ht,Ee,Ie,ln,pt,wt);q.pixelStorei(q.UNPACK_ROW_LENGTH,si),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,mt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,In),q.pixelStorei(q.UNPACK_SKIP_ROWS,xs),q.pixelStorei(q.UNPACK_SKIP_IMAGES,pn),K===0&&$.generateMipmaps&&q.generateMipmap(Oe),Ce.unbindTexture()},this.copyTextureToTexture3D=function(I,$,le=null,he=null,K=0){return I.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,he=arguments[1]||null,I=arguments[2],$=arguments[3],K=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,$,le,he,K)},this.initRenderTarget=function(I){Le.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),Ce.unbindTexture()},this.resetState=function(){P=0,M=0,C=null,Ce.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Kn=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wr=class extends un{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Nt,h=Nt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class extends ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new it,Xu=new it,ma=[],qu=new xi,ax=new it,ur=new We,dr=new yi,Jn=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),qu.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),dr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(i),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Xu.multiplyMatrices(i,Us),ur.matrixWorld=Xu,ur.raycast(e,ma);for(let a=0,o=ma.length;a<o;a++){let c=ma[a];c.instanceId=r,c.object=this,t.push(c)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,bc,Yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ic=class extends Bi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oa=new Y,Ba=new Y,Yu=new it,fr=new _r,ga=new yi,tl=new Y,Zu=new Y,sc=class extends bt{constructor(e=new Ct,t=new ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Oa.fromBufferAttribute(t,s-1),Ba.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Oa.distanceTo(Ba);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Yu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){let p=h.getX(v),_=h.getX(v+1),b=va(this,e,fr,c,p,_);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=va(this,e,fr,c,v,g);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){let p=va(this,e,fr,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=va(this,e,fr,c,m-1,f);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function va(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Oa.fromBufferAttribute(a,s),Ba.fromBufferAttribute(a,r),t.distanceSqToSegment(Oa,Ba,tl,Zu)>i)return;tl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(tl);if(!(c<e.near||c>e.far))return{distance:c,point:Zu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var $u=new Y,Ku=new Y,Va=class extends sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$u.fromBufferAttribute(t,s),Ku.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$u.distanceTo(Ku);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rc=class extends Bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ju=new it,ac=new _r,xa=new yi,ya=new Y,Mr=class extends bt{constructor(e=new Ct,t=new rc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Ju.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Ju);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let g=l.getX(m);ya.fromBufferAttribute(u,g),ju(ya,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)ya.fromBufferAttribute(u,m),ju(ya,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ju(n,e,t,i,s,r,a){let o=ac.distanceSqToPoint(n);if(o<t){let c=new Y;ac.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var as=class extends un{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var br=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new Y,h=new nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sr=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=i/2,p=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function _(){let y=new Y,D=new Y,P=0,M=(t-e)/i;for(let C=0;C<=r;C++){let w=[],x=C/r,E=x*(t-e)+e;for(let z=0;z<=s;z++){let S=z/s,L=S*c+o,R=Math.sin(L),T=Math.cos(L);D.x=E*R,D.y=-x*i+g,D.z=E*T,u.push(D.x,D.y,D.z),y.set(R,M,T).normalize(),d.push(y.x,y.y,y.z),f.push(S,1-x),w.push(m++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let x=v[w][C],E=v[w+1][C],z=v[w+1][C+1],S=v[w][C+1];(e>0||w!==0)&&(h.push(x,E,S),P+=3),(t>0||w!==r-1)&&(h.push(E,z,S),P+=3)}l.addGroup(p,P,0),p+=P}function b(y){let D=m,P=new nt,M=new Y,C=0,w=y===!0?e:t,x=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),m++;let E=m;for(let z=0;z<=s;z++){let L=z/s*c+o,R=Math.cos(L),T=Math.sin(L);M.x=w*T,M.y=g*x,M.z=w*R,u.push(M.x,M.y,M.z),d.push(0,x,0),P.x=R*.5+.5,P.y=T*.5*x+.5,f.push(P.x,P.y),m++}for(let z=0;z<s;z++){let S=D+z,L=E+z;y===!0?h.push(L,L+1,S):h.push(L+1,L,S),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends Sr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ar=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new Y,d=new Y,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let _=[],b=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let P=D/t;u.x=-e*Math.cos(s+P*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+P*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(P+y,1-b),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let b=h[p][_+1],y=h[p][_],D=h[p+1][_],P=h[p+1][_+1];(p!==0||a>0)&&f.push(b,y,P),(p!==i-1||c<Math.PI)&&f.push(y,D,P)}this.setIndex(f),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function _a(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ox(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,o=2*t-i;break;case Jh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:a=e,c=2*i-t;break;case Jh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+_*a[l+D]+b*a[c+D]+y*a[u+D];return r}},lc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},cc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ox(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===To,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ol;var os=class extends Bn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ta;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Bn{};hc.prototype.ValueTypeName="color";var uc=class extends Bn{};uc.prototype.ValueTypeName="number";var dc=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Oi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ga=class extends Bn{InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Bn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ta;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Bn{};fc.prototype.ValueTypeName="vector";var pc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},lx=new pc,mc=class{constructor(e){this.manager=e!==void 0?e:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cc="\\[\\]\\.:\\/",cx=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",hx="[^"+Cc.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",Rc),dx=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),mx=new RegExp("^"+ux+dx+fx+px+"$"),gx=["material","materials","bones","map"],gc=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=gc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dn={about:"整個世界的清單。只有資料，沒有程式。加一塊地、開一個區塊，改這份檔就好。欄位說明見 CONTRIBUTING.md",seed:7,stones:0,stamps:[["pad",0,14.5,25,20.5,0,-.04,3,0],["pad",0,-24,21,23,0,-.04,5,1],["pad",-60,2,31,31,0,0,7,0],["disc",44,8,13,.25,8,0],["hill",42,-58,36,7.5],["disc",42,-58,9,7.2,7,3],["disc",-46,-62,15,.4,9,1],["disc",0,-88,13,1.6,9,3],["disc",0,94,14,.6,9,3],["paddy",-88,47,22,14,0,-.1,3,2],["paddy",-47,42,17,8.5,0,-.1,3,1],["paddy",64,36,22,9.5,0,-.1,3,1],["paddy",92,4,14,20,0,0,2,3],["stream",-128,86,-74,72,6,1.1,-.55],["stream",-74,72,-30,57,6,1.1,-.55],["stream",-30,57,4,52,6,1.1,-.55],["stream",4,52,44,56,6,1.1,-.55],["stream",44,56,84,52,6,1.1,-.55],["stream",84,52,128,60,6,1.1,-.55],["pond",56,6,8,.8,.05],["path",0,33,0,47,2.6,1],["path",0,57,1,70,2.6,0],["path",1,70,0,86,2.6,0],["path",-23,17,-34,16,2.4,0],["path",23,13,34,11,2.4,0],["path",44,-4,47,-22,2.2,0],["path",47,-22,42,-42,2.2,0],["path",42,-42,42,-54,2.2,0],["path",30,-66,10,-80,2,0],["path",-46,-28,-46,-50,2.2,0],["path",-36,-70,-10,-84,2,0],["path",2.5,45,22,46.5,2.2,0],["path",-31,14,-32,1,2.2,0],["path",-32,1,-57,1,2.2,0],["pond",50,84,26,1.3,-.35],["disc",50,84,17.4,.25,2.2,0]],yards:[{id:"mine",at:[-58,4]},{id:"guest",at:[-58,-26]},{id:"w1",at:[-88,4]},{id:"w2",at:[-88,-26]},{id:"isle",at:[38,72],level:.25}],groves:[["tree",-30,30,7,4,1.25],["tree",28,28,7,4,1.15],["tree",34,24,4,2,1],["tree",-29,-2,5,3,1.3],["tree",28,-8,7,4,1.2],["bamboo",0,-56,18,15,1.1],["bamboo",-20,-50,8,6,1.05],["bamboo",21,-46,8,6,1],["tree",66,-22,12,5,1.3],["tree",70,-56,14,7,1.4],["tree",24,-74,9,4,1.2],["tree",-72,-48,14,7,1.35],["bamboo",-98,-20,7,6,1.1],["tree",-24,72,12,6,1.3],["tree",24,74,12,6,1.35],["bamboo",40,70,9,6,1.1],["tree",80,70,14,6,1.4],["tree",-64,88,16,7,1.4],["bamboo",32,-2,4,3,.95],["tree",-8,104,14,6,1.4],["tree",14,100,10,5,1.3],["tree",-14,-98,14,7,1.4],["tree",96,-30,14,6,1.4],["tree",-104,20,8,4,1.3]],lamps:[[-27,14.4],[28,14.6],[44.6,-20],[-24.6,19],[24.6,15],[2.6,36],[-2.6,42],[2.4,60],[-2.2,68]],districts:[{id:"temple",at:[0,-16],r:24,state:"open"},{id:"bridge",at:[0,52],r:13,state:"open",build:"bridge",plot:[-12,40],level:-.05},{id:"yard",at:[-58,2],r:33,state:"open",lamp:0,build:"square",plot:[-73,-11]},{id:"night",at:[47,7],r:19,state:"open",lamp:1,build:"night",plot:[33,-4],level:.25},{id:"sound",at:[42,-58],r:20,state:"open",lamp:2,ring:[42,-58,6.4,12]},{id:"workshop",at:[-46,-64],r:20,state:"open",build:"workshop",plot:[-58,-74],level:.4},{id:"council",at:[0,-90],r:20,state:"mist",build:"council",plot:[-12,-100],level:1.6},{id:"grove",at:[0,96],r:21,state:"road",build:"grove",plot:[-12,82],level:.6},{id:"isle",at:[50,84],r:22,state:"open",build:"landing",plot:[38,54],level:-.2},{id:"ferry",at:[24,49],r:7,state:"open",build:"ferry",plot:[12,36],level:-.25}],plots:[{yard:"w1",build:"demo_house"},{yard:"w2",build:"demo_garden"}],builds:{night:"AfpPfSvqOCCk1oEOR27s29TsJso9zBIz6hPgjywPwUVRpr1dF22nWryIa3Cjqf8QA27f0PkOE2qRvfrE",bridge:"AfuUf9oy_1X_v7b6-deurL8SNwE9D36j1aBFyM-mjR9yX9_JssU8JI0xtNUqlw",demo_house:"Aevtfvw3_t_-_8joc1ocsWtZLXqNXesc11peMGUanqBdYoKFTcT5cQ7Ilj1s_EWiF9PmYJZhpAmI1W_2b9CSqu3YDNjk4qtMMwC2hWkffD1JYM-6IR2l-og1Ml3XZ-vKmHR1gg7VsqtEnSIFfBYWYKsWEzvCZSCSJe2g7-BFXkiUSSEeHql1fp_8tITvuk6GMJEjRus",demo_garden:"AfXPpN9cA1TOP_IU6eZHF2Nh-dICCLXCTbQsGuknv2921buxA1yVAOjcKbtEtO0LSDCQ9rCD34eOsmXDYf8nbTxcOargQGyNqTtxrdHn6SkC_qq_K-J_2XQeKS4ZdrbA_iP816IDJbxZSzWYmMkH",square:"Afifnv_v_I460B_PoA55cK156j0wmGVqvEOTjpDHTpaHnFpjTIVRXavI1yv64HcjiKpv8YkZarHMNgkBiOb_SI9schZH",workshop:"AeewhzbTf6YZtL0Cy7SzkAfVGi0-GoiGh7z5aEllCZa95ex8NDa-_TK02gPrDedHFx-Wd9gJoJXArov23CQvAT40IkhNDT5HTI6HfwwRbsQhroBgGwYSr6-wl7nqB0-aAxT212SxlWmP-PJH76hKen7fS_ySXDumP-MpJbEC8qG6QlGleLovZGc6TVxzOmQCog0Tf9h4Uc1Lz12cB8G_U1JiUlMj",council:"AfjPme_DLLQmm-TlVi7vrXPu3c_w84Azwf3Hl34-Y5-mFuTFAPS3VLifZMtKGK4QlTugKDDTtJRUb7ya4ws9J4yI9xnZbaGsgkkjI1-MyQ",grove:"Afpfnf-o_uTyqv5ZPvMAsjjui5mRlESytfcRSj6ff-8Vn44bRf_Pgdx882VoIe37QHlo5nG9I1kHEGw95IFIWDhOvWe3KCc",ferry:"AfxOdt4347VD-oSvknvEveircQRab9zRCczvG7mZwnXWFTw1FYMEKyA",landing:"Af0KfL47x2dvtsydCwplhEF9npETqaooQUHQQOvcrHQOcEk"},spots:[{id:"wish",at:[-61,1],r:5},{id:"swap",at:[-61,-8],r:4.2},{id:"ferry",at:[24,49],r:6},{id:"back",at:[50,68],r:6},{id:"work",at:[-46,-61],r:8},{id:"plan",at:[0,-88],r:9},{id:"light",at:[0,93],r:9}]};var Cr=["石板","石階","石墩","矮牆","花窗牆","木柱","木樑","木板","小亭頂","大亭頂","瓦頂","石燈","燈籠","水缸","長凳","樹","竹","石頭","草","風鈴","水池"],An={slab:0,stair:1,block:2,wall:3,lattice:4,pillar:5,beam:6,deck:7,roof3:8,roof5:9,gable:10,lamp:11,lantern:12,jar:13,bench:14,tree:15,bamboo:16,rock:17,grass:18,chime:19,pool:20,pier:21,ringstone:22,stele:23},xx={hill:0,pad:1,path:2,stream:3,paddy:4,pond:5,disc:6},hs=24,Pc=1200,Ya=3e5,yx=1e6,us=128,Er="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",_x=n=>{let e="";for(let t=0;t<n.length;t+=3){let i=n[t]<<16|(n[t+1]||0)<<8|(n[t+2]||0);e+=Er[i>>18]+Er[i>>12&63]+(t+1<n.length?Er[i>>6&63]:"")+(t+2<n.length?Er[i&63]:"")}return e},wx=n=>{if(typeof n!="string"||n.length>11e3||!/^[\w-]*$/.test(n)||n.length%4===1)return null;let e=new Uint8Array(n.length*3>>2),t=0,i=0,s=0;for(let r of n)t=t<<6|Er.indexOf(r),i+=6,i>=8&&(i-=8,e[s++]=t>>i&255);return e};async function _d(n){let e=n instanceof WebAssembly.Module?n:await WebAssembly.compile(n);if(WebAssembly.Module.imports(e).length)throw new Error("world imports");let t=(await WebAssembly.instantiate(e,{})).exports;t.arena_reset();let i=[Ya*12,Ya*4,Ya*4,Ya*4,yx*4].map(u=>t.arena_alloc(u));if(i.some(u=>!u))throw new Error("world memory");t.mesh_init(...i);let s=t.arena_alloc(1<<17),r=(u,d)=>new Float32Array(t.memory.buffer,u,d),a=(u,d)=>new Uint8Array(t.memory.buffer,u,d),o=()=>{let u=t.mesh_nv(),d=t.mesh_ni(),f=u>65535,m=new Uint32Array(t.memory.buffer,i[4],d);return{baked:!0,count:u,pos:r(i[0],u*3).slice(),nor:new Int8Array(t.memory.buffer,i[1],u*4).slice(),tint:a(i[2],u*4).slice(),lit:a(i[3],u*4).slice(),idx:f?m.slice():Uint16Array.from(m)}},c=()=>{let u=t.tip_n(),d=r(t.tip_p(),u*3),f=r(t.tip_k(),u);return Array.from({length:u},(m,v)=>[d[v*3],d[v*3+1],d[v*3+2],f[v]])},l=()=>{let u=t.wq_n(),d=r(t.wq_p(),u*4);return Array.from({length:u},(f,m)=>[...d.subarray(m*4,m*4+4)])},h=u=>({id:u,put:(d,f,m,v=0,g=0,p=0)=>t.plot_put(u,d,f,m,v,g,p),take:d=>t.plot_take(u,d),pop:()=>t.plot_pop(u),clear:()=>t.plot_clear(u),nav:()=>t.plot_nav(u),get count(){return t.plot_count(u)},part:d=>{let f=t.plot_part(u,d);return f<0?null:{x:f&31,z:f>>5&31,y:f>>10&63,type:f>>16&31,rot:f>>24&3}},pick:(d,f)=>{if(!t.plot_pick(u,...d,...f,s))return null;let m=r(s,5);return{x:m[0],z:m[1],y:m[2],part:m[3],far:m[4]}},mesh:(d=0)=>{let f=t.plot_mesh(u,d);if(f<0)throw new Error("plot "+f);return{mesh:o(),tips:c(),pools:l()}},save:()=>{let d=t.plot_encode(u,s,65536);if(d<0)throw new Error("encode "+d);return _x(a(s,d))},load:(d,f=!0)=>{let m=wx(d);return!m||!m.length||m.length>8192?-2:(a(s,m.length).set(m),t.plot_decode(u,s,m.length,f?1:0))}});return{x:t,plot:h,mesh:o,tips:c,reset:u=>t.world_reset(u),stamp:(u,d)=>{let f=r(s,8);return f.fill(0),f.set(d.slice(0,8)),t.stamp(xx[u]??-1,s)},bakeNav:()=>t.nav_bake(),box:(u,d,f,m,v=1,g=0)=>t.nav_box(u,d,f,m,v,g),ground:(u,d)=>t.ground(u,d),stand:(u,d)=>t.stand(u,d),water:(u,d)=>t.water_at(u,d),blocked:(u,d)=>t.nav_blocked(u,d),newPlot:(u,d,f,m,v=1)=>{if(!t.plot_new(u,d,f,m,v?1:0))throw new Error("plot");return h(u)},chunk:(u,d,f)=>t.chunk(u,d,f)>0?o():null,waterMesh:()=>t.water_mesh()>0?o():null,scatter:(u,d,f)=>{let m=t.scatter(u,d,f,s,8e3);return r(s,m*4).slice()},path:(u,d,f,m)=>{let v=t.path(u,d,f,m,s,64),g=r(s,v*2);return Array.from({length:v},(p,_)=>[g[_*2],g[_*2+1]])},slide:(u,d,f,m)=>{let v=t.slide(u,d,f,m,s),g=r(s,2);return[g[0],g[1],v]},part:(u,d=0)=>(t.part_mesh(u,d),{mesh:o(),tips:c()}),flora:(u,d,f,m=0)=>(t.flora(u,d,f,m),{mesh:o(),tips:c()}),def:u=>{let d=t.def(u);return d<0?null:{w:d&15,d:d>>4&15,h:d>>8&255,flags:d>>16}}}}var Rr=(n,e,t)=>Math.min(t,Math.max(e,n)),Mx=1.62,wd=n=>n-Math.round(n/6.283185)*6.283185;function Md(n,e){let t={on:!1,mode:"walk",x:0,z:27,y:0,yaw:0,pitch:.02,path:[],v:0,onStep:null,onTap:null,onArrive:null,onHover:null,moved:0,dist:0},i=e.core,s=n.canvas,r=new Set,a=new Map,o=new Y,c={x:0,y:0,z:0,yaw:.5,pitch:.75,d:22,tyaw:.5,tpitch:.75,td:22,k:0},l=0,h=!1,u=-9,d=0,f=0,m=0,v=50,g=null,p=1,_=null;t.orbit=c;let b=()=>t.y+Mx;t.dir=(S,L)=>{let R=s.getBoundingClientRect();return o.set((S-R.left)/R.width*2-1,1-(L-R.top)/R.height*2,.5).unproject(n.cam).sub(n.cam.position).normalize(),o},t.aim=(S,L)=>{let R=t.dir(S,L),T=n.cam.position,k=.6;for(;k<90;k+=.25+k*.012){let U=T.x+R.x*k,O=T.y+R.y*k,Q=T.z+R.z*k;if(Math.abs(U)>125||Math.abs(Q)>125)return null;if(O<i.stand(U,Q)){let oe=k-.6,me=k;for(let Te=0;Te<7;Te++){let J=(oe+me)/2;T.y+R.y*J<i.stand(T.x+R.x*J,T.z+R.z*J)?me=J:oe=J}return[T.x+R.x*oe,T.z+R.z*oe,oe]}}return null},t.goTo=(S,L,R)=>{let T=i.path(t.x,t.z,S,L);if(t.path=T,t.onArrive=R||null,!T.length&&R&&Math.hypot(S-t.x,L-t.z)<2.5&&(t.onArrive=null,R()),n.reduced&&T.length){let[k,U]=T[T.length-1];t.path=[],s.classList.add("cut"),setTimeout(()=>{t.put(k,U,Math.atan2(S-t.x,-(L-t.z))),s.classList.remove("cut");let O=t.onArrive;t.onArrive=null,O&&O()},700)}return T.length>0},t.put=(S,L,R=t.yaw)=>{t.x=S,t.z=L,t.y=i.stand(S,L),t.yaw=R,t.pitch=.02,t.path=[],t.v=0,p=1},t.stop=()=>{t.path=[],t.onArrive=null,h=!1,r.clear()},t.sit=S=>{_={p:n.cam.position.clone(),yaw:t.yaw,pitch:t.pitch},g=S,p=0,t.stop(),t.mode=S?"still":"walk",S||(t.pitch=.02)},t.build=S=>{S?(Object.assign(c,{x:S[0],y:S[1],z:S[2],tyaw:S[3]??.5,yaw:S[3]??.5,d:13,td:n.wide>.6?24:31,tpitch:.82,pitch:.35}),t.mode="build"):t.mode="walk",t.stop(),_={p:n.cam.position.clone()},p=0};let y=S=>{if(t.on){a.set(S.pointerId,{x:S.clientX,y:S.clientY,sx:S.clientX,sy:S.clientY,t:performance.now(),drag:!1});try{s.setPointerCapture(S.pointerId)}catch{}if(a.size===2){let[L,R]=[...a.values()];m=Math.hypot(L.x-R.x,L.y-R.y),L.drag=R.drag=!0,clearTimeout(l),h=!1;return}clearTimeout(l),t.mode==="walk"&&(l=setTimeout(()=>{let L=a.get(S.pointerId);L&&!L.drag&&t.on&&(h=!0,t.path=[],t.onArrive=null)},340))}},D=S=>{if(!t.on)return;let L=a.get(S.pointerId);if(!L){S.pointerType==="mouse"&&t.onHover&&t.onHover(S.clientX,S.clientY);return}let R=S.clientX-L.x,T=S.clientY-L.y;if(L.x=S.clientX,L.y=S.clientY,!L.drag&&Math.hypot(L.x-L.sx,L.y-L.sy)>9&&(L.drag=!0,h||clearTimeout(l)),a.size===2){let[k,U]=[...a.values()],O=Math.hypot(k.x-U.x,k.y-U.y);t.mode==="build"&&m>0&&(c.td=Rr(c.td*m/Math.max(O,1),6,44)),m=O;return}if(L.drag)if(u=n.time,t.mode==="build")c.tyaw-=R*.007,c.tpitch=Rr(c.tpitch+T*.005,.14,1.45);else{let k=.0045*(n.h<n.w?1:1.15);t.yaw-=R*k,t.pitch=Rr(t.pitch+T*k*.8,-.85,.75)}},P=S=>{let L=a.get(S.pointerId);if(L){if(a.delete(S.pointerId),clearTimeout(l),m=0,h){h=!1;return}t.on&&S.type==="pointerup"&&!L.drag&&performance.now()-L.t<600&&t.onTap&&t.onTap(L.x,L.y)}},M=S=>{!t.on||t.mode!=="build"||(S.preventDefault(),c.td=Rr(c.td*Math.exp(S.deltaY*.001),6,44))},C={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],KeyD:[1,0],Space:[0,1]},w=S=>{if(!t.on||document.querySelector("dialog[open]"))return;let L=document.activeElement,R=L&&/^(INPUT|TEXTAREA)$/.test(L.tagName),T=L&&/^(BUTTON|A)$/.test(L.tagName);R||S.code==="Space"&&T||S.ctrlKey||S.metaKey||S.altKey||((C[S.code]||S.code==="ArrowLeft"||S.code==="ArrowRight")&&(r.add(S.code),S.preventDefault(),C[S.code]&&(t.path=[],t.onArrive=null)),S.code.startsWith("Shift")&&r.add("Shift"))},x=S=>{r.delete(S.code),S.code.startsWith("Shift")&&r.delete("Shift")},E=()=>{r.clear(),a.clear(),h=!1},z=[[s,"pointerdown",y],[s,"pointermove",D],[s,"pointerup",P],[s,"pointercancel",P],[s,"wheel",M,{passive:!1}],[window,"keydown",w],[window,"keyup",x],[window,"blur",E]];return t.start=()=>{t.on||(t.on=!0,n.control=t,n.keys=null,n.orbit=null,z.forEach(([S,L,R,T])=>S.addEventListener(L,R,T)))},t.off=()=>{t.on&&(t.on=!1,n.control===t&&(n.control=null),clearTimeout(l),E(),z.forEach(([S,L,R])=>S.removeEventListener(L,R)))},t.step=S=>{let L=n.cam,R=1-n.wide;p=Math.min(1,p+S/1.6);let T=p*p*(3-2*p);if(t.mode==="walk"){let k=0,U=0;for(let de of r)C[de]&&(k+=C[de][0],U+=C[de][1]);r.has("ArrowLeft")&&(t.yaw-=S*1.5),r.has("ArrowRight")&&(t.yaw+=S*1.5),h&&(U+=1);let O=0;if(k||U){O=r.has("Shift")?5.4:3.1,t.v+=(O-t.v)*Math.min(1,S*5);let de=Math.hypot(k,U),Se=Math.sin(t.yaw),Ue=Math.cos(t.yaw),be=(Ue*k+Se*U)/de,Fe=(Se*k-Ue*U)/de,[q,Xe]=i.slide(t.x,t.z,be*t.v*S,Fe*t.v*S);t.moved=Math.hypot(q-t.x,Xe-t.z),t.x=q,t.z=Xe}else if(t.path.length){let de=0,Se=t.x,Ue=t.z;for(let[Fe,q]of t.path)de+=Math.hypot(Fe-Se,q-Ue),Se=Fe,Ue=q;O=Rr(de*.9+.7,.8,de>26?5.6:3.4),t.v+=(O-t.v)*Math.min(1,S*3);let be=t.v*S;for(t.moved=be;be>0&&t.path.length;){let[Fe,q]=t.path[0],Xe=Math.hypot(Fe-t.x,q-t.z);Xe<=be+.02?(t.x=Fe,t.z=q,be-=Xe,t.path.shift()):(t.x+=(Fe-t.x)/Xe*be,t.z+=(q-t.z)/Xe*be,be=0)}if(n.time-u>1.1&&t.path.length){let Fe=t.path[Math.min(1,t.path.length-1)],[q,Xe]=Math.hypot(t.path[0][0]-t.x,t.path[0][1]-t.z)<1.5?Fe:t.path[0],Ve=Math.atan2(q-t.x,-(Xe-t.z));t.yaw+=wd(Ve-t.yaw)*Math.min(1,S*1.7),t.pitch+=(0-t.pitch)*Math.min(1,S*.8)}if(!t.path.length&&t.onArrive){let Fe=t.onArrive;t.onArrive=null,Fe()}}else t.v+=(0-t.v)*Math.min(1,S*6),t.moved=0;let Q=i.stand(t.x,t.z);t.y+=(Q-t.y)*Math.min(1,S*9),t.dist+=t.moved,d+=t.moved*2.6;let oe=Math.floor(t.dist/.72);oe!==f&&t.moved>0&&(f=oe,oe%2===0&&t.onStep&&t.onStep());let me=n.reduced?0:1,Te=me*Math.min(1,t.v/2.6)*.022,J=me*Math.sin(n.time*.52)*.009,fe=Math.cos(t.pitch),we=t.x,ye=b()+Math.sin(d*2)*Te+J,Pe=t.z;T<1&&_&&(we=_.p.x+(we-_.p.x)*T,ye=_.p.y+(ye-_.p.y)*T,Pe=_.p.z+(Pe-_.p.z)*T),L.position.set(we,ye,Pe),L.lookAt(we+Math.sin(t.yaw)*fe,ye+Math.sin(t.pitch),Pe-Math.cos(t.yaw)*fe),v+=(48+16*R-v)*Math.min(1,S*3)}else if(t.mode==="still"&&g){let[k,U,O,Q,oe]=g,me=_.yaw+wd(Q-_.yaw)*T,Te=_.pitch+(oe-_.pitch)*T,J=_.p;p<1&&(t.yaw=Q,t.pitch=oe);let fe=p>=1?t.yaw:me,we=p>=1?t.pitch:Te,ye=n.reduced?0:Math.sin(n.time*.52)*.006;L.position.set(J.x+(k-J.x)*T,J.y+(U-J.y)*T+ye,J.z+(O-J.z)*T),L.lookAt(L.position.x+Math.sin(fe)*Math.cos(we),L.position.y+Math.sin(we),L.position.z-Math.cos(fe)*Math.cos(we)),v+=(46+16*R-v)*Math.min(1,S*2)}else{let k=0,U=0;for(let ye of r)C[ye]&&ye!=="Space"&&(k+=C[ye][0],U+=C[ye][1]);r.has("ArrowLeft")&&(c.tyaw+=S*1.4),r.has("ArrowRight")&&(c.tyaw-=S*1.4);let O=Math.sin(c.yaw),Q=Math.cos(c.yaw);c.x+=(Q*k-O*U)*S*7,c.z+=(-O*k-Q*U)*S*7;let oe=Math.min(1,S*7);c.yaw+=(c.tyaw-c.yaw)*oe,c.pitch+=(c.tpitch-c.pitch)*oe,c.d+=(c.td-c.d)*Math.min(1,S*5);let me=Math.cos(c.pitch),Te=c.x+O*me*c.d,J=c.y+Math.sin(c.pitch)*c.d,fe=c.z+Q*me*c.d,we=_?_.p:{x:Te,y:J,z:fe};L.position.set(we.x+(Te-we.x)*T,Math.max(we.y+(J-we.y)*T,i.ground(Te,fe)+.6),we.z+(fe-we.z)*T),L.lookAt(c.x,c.y-c.d*(.06+.1*R),c.z),v+=(42+10*R-v)*Math.min(1,S*3)}Math.abs(L.fov-v)>.01&&(L.fov=v,L.updateProjectionMatrix()),L.updateMatrixWorld()},t}var Za=236,$a=[0,-4];function bd(n,e,{coarse:t,all:i,ground:s}){let r=n.r,a=t?768:1536,o=t?28:72,c=new On(-Za/2,Za/2,Za/2,-Za/2,1,420),l=new On(-1,1,1,-1,0,1),h=()=>{let S=new Hi(a,a,zn);return S.minFilter=S.magFilter=Nt,new qt(a,a,{depthTexture:S,minFilter:Nt,magFilter:Nt,stencilBuffer:!1})},u=()=>new qt(a,a,{type:cs,format:vn,minFilter:sn,magFilter:sn,depthBuffer:!1}),d=null,f=null,m=null,v=null,g=-1,p=0,_=new it,b=new it,y="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",D=new Wt({uniforms:{uH:{value:null},uD:{value:null},uInv:{value:b},uM:{value:new it},uBias:{value:0},uW:{value:1/o}},vertexShader:y,depthTest:!1,depthWrite:!1,blending:Nn,transparent:!0,fragmentShader:"varying vec2 vUv; uniform sampler2D uH, uD; uniform mat4 uInv, uM; uniform float uBias, uW; void main(){ vec4 p = uInv * vec4(vec3(vUv, texture2D(uH, vUv).r) * 2.0 - 1.0, 1.0); p.y += 0.04; vec4 q = uM * vec4(p.xyz, 1.0); vec3 s = q.xyz * 0.5 + 0.5; float v = 1.0; if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0) v = step(s.z - uBias, texture2D(uD, s.xy).r); gl_FragColor = vec4(vec3(v * uW), 1.0); }"}),P=new Wt({uniforms:{uA:{value:null},uT:{value:1/a}},vertexShader:y,depthTest:!1,depthWrite:!1,blending:$n,fragmentShader:"varying vec2 vUv; uniform sampler2D uA; uniform float uT; void main(){ float s = 0.0, w = 0.0; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { float k = exp(-float(x * x + y * y) * 0.35); s += texture2D(uA, vUv + vec2(x, y) * uT).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.0); }"}),M=new We(new Fn(2,2),D),C=new Kn;M.frustumCulled=!1,C.add(M);let w=S=>(c.position.set($a[0]+S.x*200,S.y*200,$a[1]+S.z*200),c.up.set(0,S.y>.999?0:1,S.y>.999?-1:0),c.lookAt($a[0],0,$a[1]),c.updateMatrixWorld(),new it().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),x=(S,L,R)=>{M.material=L,r.setRenderTarget(S);let T=r.autoClear;r.autoClear=!1,R&&r.clear(),r.render(C,l),r.autoClear=T},E=(S,L)=>{let R=[];e.traverseVisible(T=>{(T.isMesh||T.isPoints||T.isSprite)&&(L?!L(T):T.material.transparent)&&R.push(T)}),R.forEach(T=>{T.visible=!1}),r.setRenderTarget(S),r.clear(),r.render(e,c),R.forEach(T=>{T.visible=!0})},z={tex:null,ready:!1,passes:o,size:a,start(){p=1},get busy(){return p||g>=0},get out(){return v},step(S=1){if(g<0){if(!p)return!1;p=0,d??(d=h()),f??(f=h()),m??(m=u()),v??(v=u()),g=0}let L=r.getRenderTarget(),R=r.getClearColor(new tt),T=r.getClearAlpha();r.setClearColor(0,0);let k=i();g===0&&(_.copy(w(new Y(0,1,0))),b.copy(_).invert(),E(f,s),r.setRenderTarget(m),r.clear());for(let U=0;U<S&&g<o;U++,g++){let O=(g+.5)/o,Q=g*2.399963,oe=Math.sqrt(1-O*.94),me=Math.sqrt(1-oe*oe),Te=new Y(Math.cos(Q)*me,oe,Math.sin(Q)*me),J=w(Te);E(d),D.uniforms.uH.value=f.depthTexture,D.uniforms.uD.value=d.depthTexture,D.uniforms.uM.value=J,D.uniforms.uBias.value=(.1+.32*me/oe)/419,x(m,D,!1)}if(g>=o){P.uniforms.uA.value=m.texture,x(v,P,!0),z.tex=v.texture,z.ready=!0,g=-1;for(let U of[d,f])U.depthTexture.dispose(),U.dispose();m.dispose(),d=f=m=null}return k(),r.setRenderTarget(L),r.setClearColor(R,T),!0},dispose(){for(let S of[d,f,m,v])S&&(S.depthTexture?.dispose(),S.dispose());D.dispose(),P.dispose(),M.geometry.dispose()}};return z}var Wi=()=>new Promise(n=>setTimeout(n,0)),Pr=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>8)/16777216,Ic=null,Sd=1.05;function Ad(n,e,t){let i=t.precinct,s=i.U,r=i.scene,a=n.coarse,o={uSky:{value:null},uSkyK:{value:0}},c={...s,...o,uLMax:{value:new nt(.92,1.5)},uL1:{value:new Y(1.05,.66,.36)}},l={...i,isWorld:!0,ready:!1,data:dn,kit:t,night:0,nightTo:0,core:null,spots:[],lampLit:{},yards:{},ring:null,UW:c},h,u,d,f,m,v,g=[],p,_=[],b=[],y=null,D=null,P=!1,M,C,w,x="",E=[],z=[],S=0,L=[],R=F=>(r.add(F),L.push(F),F);l.open=()=>D??(D=T().catch(F=>{throw D=null,F}));async function T(){h=l.core=await(Ic??(Ic=t.prefetch("world.wasm").then(_d).catch(W=>{throw Ic=null,W})));let F=dn;h.reset(F.seed);for(let[W,...te]of F.stamps)h.stamp(W,te)||console.warn("stamp",W,te);await Wi(),h.bakeNav(),h.box(0,0,19.4,.9),h.box(0,.6,10.6,5.6),h.box(0,-24.5,14,20.5);let G=i.tree||[],B=G.length||1,V=G.reduce((W,te)=>W+te[0],0)/B,ee=G.reduce((W,te)=>W+te[2],0)/B;h.box(V,ee,.9,.9),await Wi(),u=t.pr(c,{defines:{WORLD:1,GROUND:1}}),d=t.pr(c,{defines:{WORLD:1,BUILT:1}}),f=t.pr(c,{defines:{WORLD:1,BUILT:1,FLORA:1}}),m=Te(),v=J(),l.control=Md(n,l);let re=0;for(let W of F.yards)l.yards[W.id]=U(re++,W.at[0],W.level||0,W.at[1],1,W.id);for(let W of F.districts)W.build&&U(re++,W.plot[0],W.level||0,W.plot[1],0,W.id).core.load(F.builds[W.build],!1);for(let W of F.plots||[]){let te=l.yards[W.yard],Ae=W.build?F.builds[W.build]:W.code;te&&te.core.load(Ae,!W.build)<0&&console.warn("plot",W.yard)}for(let W of Object.values(l.yards))W.core.nav();for(let W of l.builds||[])W.core.nav();R(new We(t.roofs(),d)),await Se(F.groves),Ue(),await Wi(),De(),await Wi();let Z=h.waterMesh();if(Z){let W=R(new We(t.geo(Z),m));W.renderOrder=4}Le(),N(),await Wi();for(let W=0;W<64;W++)g.push({cx:W%8,cz:W>>3,step:0,mesh:null});we(),b=F.districts.map((W,te)=>({d:W,k:k(W)?3.6:0,to:k(W)?3.6:0,i:te})),A(0,27,99),await Wi();for(let W of[...Object.values(l.yards),...l.builds||[]])if(W.redraw(),await Wi(),P)return;s.uCourt.value.set(25,37),l.shade=bd(n,r,{coarse:a,ground:W=>W.material===u,all:()=>{let W=s.uCut.value;return s.uCut.value=-1,q(),()=>{s.uCut.value=W,Fe="",Xe(n.cam.position,l.control.yaw)}}}),l.shade.start(),l.shadeNow=()=>{for(l.shade.start();l.shade.busy;)l.shade.step(8);o.uSky.value=l.shade.tex,o.uSkyK.value=1},l.ready=!0,l.update(0,n.time,n)}let k=F=>F.state!=="open"||F.lamp!==void 0&&!l.lampLit[F.lamp];l.closed=k,l.district=(F,G)=>dn.districts.find(B=>Math.hypot(F-B.at[0],G-B.at[1])<B.r)||null;function U(F,G,B,V,ee,re){let Z={name:re,ox:G,oy:B,oz:V,yard:ee,core:h.newPlot(F,G,B,V,ee),group:null,chimes:[],lamps:[],lod:-1,dirty:!0};return Z.redraw=(W=Z.lod<0?0:Z.lod)=>{Z.lod=W,Z.dirty=!1;let te=Z.core.mesh(W);O(Z.group);let Ae=Z.group=new bt;te.mesh.count&&Ae.add(new We(t.geo(te.mesh),d));let H=te.tips.filter(j=>j[3]>.7),pe=te.tips.filter(j=>j[3]<=.7);H.length&&Ae.add(oe(H,a?9:14,.55,.46,5857356)),pe.length&&Ae.add(oe(pe,a?4:6,.42,.34,7636314)),te.pools.length&&Ae.add(me(te.pools)),Z.lamps=[],Z.chimes=[];for(let j=0;j<Z.core.count;j++){let ae=Z.core.part(j);ae.type===An.lamp&&Z.lamps.push([G+ae.x+.5,B+ae.y/4+1.05,V+ae.z+.5]),ae.type===An.lantern&&Z.lamps.push([G+ae.x+.5,B+ae.y/4+1.58,V+ae.z+.5]),ae.type===An.chime&&Z.chimes.push([G+ae.x+.5,B+ae.y/4+1.5,V+ae.z+.5])}return R(Ae),te.mesh.count},ee||(l.builds??(l.builds=[])).push(Z),Z}function O(F){F&&(r.remove(F),L.splice(L.indexOf(F),1),F.traverse(G=>{G.geometry&&G.geometry.dispose(),G.isInstancedMesh&&(G.dispose(),G.material.uniforms.uTex?.value.dispose(),G.material.dispose())}))}let Q=F=>(F.material.defines={...F.material.defines,WORLD:1},F),oe=(F,G,B,V,ee)=>Q(t.Ro(s,F,{per:G,size:B,radius:V,seed:5,color:ee,squash:.7,dark:1.05}));function me(F){let G=[],B=[],V=[],ee=[];for(let[Z,W,te,Ae]of F){let H=G.length/3,pe=Ae<.9,j=pe?10:4;for(let ae=0;ae<j;ae++){let ge=(ae+(pe?0:.5))/j*6.2832,_e=pe?Ae/2:.7071*Ae;G.push(Z+Math.cos(ge)*_e,W,te-Math.sin(ge)*_e),B.push(0,127,0,0),V.push(200,200,200,255),ae>1&&ee.push(H,H+ae-1,H+ae)}}let re=new We(t.geo({pos:new Float32Array(G),nor:new Int8Array(B),tint:new Uint8Array(V),lit:new Uint8Array(V.length).fill(255),idx:new Uint16Array(ee)}),m);return re.renderOrder=4,re}function Te(){let F=t.Gt(s,{},"attribute vec4 aTint; varying vec3 vW; varying float vD; void main(){ vD = aTint.r; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; varying float vD; uniform vec4 uLamps[8]; uniform vec3 uL0;
      void main(){ float dist = length(vW - cameraPosition), calm = 1.0 / (1.0 + dist * 0.05);
        vec2 a = texture2D(uNoise, vW.xz * 0.22 + uTime * vec2(0.011, 0.007)).rg, b = texture2D(uNoise, vW.xz * 0.71 - uTime * vec2(0.013, 0.017)).rg;
        vec3 N = normalize(vec3((a.x + b.x - 1.0) * 0.10 * calm, 1.0, (a.y + b.y - 1.0) * 0.10 * calm)), V = normalize(cameraPosition - vW), R = reflect(-V, N); R.y = abs(R.y) + 0.01;
        float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 4.0); vec3 deep = vec3(0.045, 0.048, 0.042) * uL0; vec3 c = mix(deep, skyBase(R) * 0.94, clamp(fr * 1.15 + 0.12, 0.0, 1.0));
        for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 L = normalize(l.xyz - vW); c += vec3(1.0, 0.6, 0.3) * l.w * pow(max(dot(R, L), 0.0), 90.0) * 0.9; }
        gl_FragColor = vec4(airOf(c, vW), smoothstep(0.02, 0.22, vD) * 0.96); ${t.At} }`,{transparent:!0,depthWrite:!1});return F.defines={WORLD:1},F}function J(){let F=t.Gt(s,{...o,uEye:{value:new Y},uFar:{value:30}},`attribute vec4 aAt; attribute vec3 aCol; varying vec3 vW, vC; varying float vK; uniform float uTime2, uFar; uniform vec3 uEye;
      void main(){ float a = fract(aAt.w * 57.3) * 6.2832, c = cos(a), s = sin(a); vec3 p = position; p.xz = mat2(c, s, -s, c) * p.xz; float d = distance(aAt.xz, uEye.xz); p *= aAt.w * smoothstep(uFar, uFar * 0.72, d);
      float sway = sin(uTime2 * 1.1 + aAt.x * 0.7 + aAt.z * 0.5) * 0.06 + sin(uTime2 * 2.3 + aAt.x * 2.1) * 0.02; p.x += sway * position.y * position.y * 4.0; vec3 w = aAt.xyz + p; vW = w; vC = aCol; vK = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,`varying vec3 vW, vC; varying float vK; uniform vec3 uL0; uniform vec4 uLamps[8]; uniform sampler2D uSky; uniform float uSkyK; void main(){ float n = texture2D(uNoise, vW.xz * 0.05).r; vec3 al = vC * (0.8 + 0.5 * n), c = al * uL0 * 0.62 * mix(1.0, smoothstep(-0.12, 0.92, texture2D(uSky, vec2(vW.x, -(vW.z + 4.0)) / 236.0 + 0.5).r), uSkyK * 0.8); vec3 rd = normalize(vW - cameraPosition); c += al * uSunCol * pow(max(dot(rd, uSunDir), 0.0), 3.0) * 0.30 * vK * 2.0;
      for (int i = 0; i < 8; i++) { vec4 l = uLamps[i]; if (l.w <= 0.0) break; vec3 v = l.xyz - vW; c += al * vec3(1.0, 0.62, 0.34) * l.w * 0.6 / (1.0 + 0.9 * dot(v, v)); } gl_FragColor = vec4(airOf(c, vW), 1.0); ${t.At} }`,{side:Jt});return F.uniforms.uTime2=s.uTime,F.defines={WORLD:1},F}function fe(F){let G=[],B=[],V=[],ee=Pr(31+F),re=[6,6,8][F],Z=[.2,.42,1.25][F],W=[[.085,.1,.055],[.05,.07,.03],[.07,.07,.045]][F],te=[[.27,.29,.17],[.27,.32,.14],[.36,.33,.24]][F];for(let H=0;H<re;H++){let pe=ee()*6.28,j=[.16,.05,.14][F]*ee(),ae=Z*(.6+.6*ee()),ge=ae*[.55,.35,.22][F],_e=Math.cos(pe),Ge=Math.sin(pe),st=[.013,.009,.012][F],Dt=_e*j,rt=Ge*j,vt=G.length/3;for(let[Et,ii]of[[0,1],[.55,.8],[1,0]])for(let Ai of ii?[-1,1]:[0]){G.push(Dt+_e*ge*Et*Et-Ge*st*ii*Ai,ae*Et*(1-.12*Et),rt+Ge*ge*Et*Et+_e*st*ii*Ai);for(let en=0;en<3;en++)B.push(W[en]+(te[en]-W[en])*Et)}V.push(vt,vt+1,vt+2,vt+1,vt+3,vt+2,vt+2,vt+3,vt+4)}let Ae=new Ct;return Ae.setAttribute("position",new ft(new Float32Array(G),3)),Ae.setAttribute("aCol",new ft(new Float32Array(B),3)),Ae.setIndex(V),Ae}function we(){let F=(G,B,V)=>{let ee=fe(G),re=new Gi(new Float32Array(B*4),4);ee.setAttribute("aAt",re);let Z=G?J():v;Z.uniforms.uFar.value=V;let W=new Jn(ee,Z,B);return W.frustumCulled=!1,W.count=0,R(W),{m:W,at:re,cap:B,far:V,kind:G}};M=F(0,a?3200:9e3,a?17:27),C=F(1,a?3600:11e3,a?26:44),w=F(2,500,60)}let ye=new Map;function Pe(F,G){let B=`${Math.round(F/4)},${Math.round(G/4)}`;if(B!==x){x=B;for(let V of[M,C,w]){let ee=0,re=V.at.array,Z=V.far+4,W=Math.floor((F-Z+us)/32),te=Math.floor((F+Z+us)/32),Ae=Math.floor((G-Z+us)/32),H=Math.floor((G+Z+us)/32);for(let pe=Math.max(0,Ae);pe<=Math.min(7,H);pe++)for(let j=Math.max(0,W);j<=Math.min(7,te);j++){let ae=`${V.kind}:${j}:${pe}`;ye.has(ae)||ye.set(ae,h.scatter(j,pe,V.kind));let ge=ye.get(ae);for(let _e=0;_e<ge.length&&ee<V.cap;_e+=4){let Ge=ge[_e]-F,st=ge[_e+2]-G;Ge*Ge+st*st<Z*Z&&!(V.kind===0&&de(ge[_e],ge[_e+1],ge[_e+2]))&&(re[ee*4]=ge[_e],re[ee*4+1]=ge[_e+1],re[ee*4+2]=ge[_e+2],re[ee*4+3]=ge[_e+3],ee++)}}V.m.count=ee,V.m.visible=ee>0,V.at.needsUpdate=!0,V.m.material.uniforms.uEye.value.set(F,0,G)}}}let de=(F,G,B)=>dn.yards.some(V=>F>V.at[0]-.4&&F<V.at[0]+24.4&&B>V.at[1]-.4&&B<V.at[1]+24.4)||h.stand(F,B)>G+.1||Math.abs(F)<23&&B>-5&&B<34;l.regrow=()=>{ye.clear(),x=""};async function Se(F){let G=[[0,11,2.1],[0,23,2.5],[0,37,1.9],[1,3,1],[1,9,1.12]].map(([ee,re,Z])=>({k:ee,...h.flora(ee,re,Z,a?1:0),at:[]})),B=Pr(4242),V=new bt;for(let[ee,re,Z,W,te,Ae]of F)for(let H=0,pe=0;H<te&&pe<te*14;pe++){let j=B()*6.2832,ae=W*Math.sqrt(B()),ge=re+Math.cos(j)*ae,_e=Z+Math.sin(j)*ae;if(h.blocked(ge,_e)||Math.abs(ge)<3.2&&_e>30||dn.stamps.some(st=>st[0]==="path"&&Ve(ge,_e,st)<2.4))continue;(ee==="tree"?G[Math.floor(B()*3)]:G[3+Math.floor(B()*2)]).at.push([ge,h.ground(ge,_e)-.05,_e,B()*6.2832,Ae*(.85+.3*B())]),h.box(ge,_e,ee==="tree"?.35:.9,ee==="tree"?.35:.9),H++}for(let ee of G){if(!ee.at.length)continue;if(await Wi(),P)return;let re=new Jn(t.geo(ee.mesh),f,ee.at.length),Z=[];ee.m=re,be.push(ee),ee.at.forEach(([W,te,Ae,H,pe],j)=>{V.position.set(W,te,Ae),V.rotation.set(0,H,0),V.scale.setScalar(pe),V.updateMatrix(),re.setMatrixAt(j,V.matrix);let ae=Math.cos(H),ge=Math.sin(H);for(let _e of ee.tips)Z.push([W+(_e[0]*ae+_e[2]*ge)*pe,te+_e[1]*pe,Ae+(-_e[0]*ge+_e[2]*ae)*pe])}),re.frustumCulled=!1,R(re),R(ee.k?oe(Z,a?3:5,.62,.55,7241046):oe(Z,a?7:13,1.15,1,5857356))}}function Ue(){let F=Pr(77),G=[],B=[];for(let V=0;V<9e3&&G.length+B.length<(a?420:760);V++){let ee=F()*6.2832,re=101+26*Math.sqrt(F()),Z=Math.cos(ee)*re,W=Math.sin(ee)*re-6;if(Math.abs(Z)>126||Math.abs(W)>126)continue;let te=h.ground(Z,W),Ae=Math.sin(Z*.083+1.7)*Math.sin(W*.071)+.5*Math.sin(Z*.19+W*.13);te<2.6||Ae<.05||h.water(Z,W)>-50||(F()<.5?G:B).push([Z,te+.1,W])}R(oe(G,3,3.3,1.7,4937789)),R(oe(B,3,4.4,2.1,4344882))}let be=[],Fe="",q=()=>{let F=new bt;for(let G of be)G.at.forEach(([B,V,ee,re,Z],W)=>{F.position.set(B,V,ee),F.rotation.set(0,re,0),F.scale.setScalar(Z),F.updateMatrix(),G.m.setMatrixAt(W,F.matrix)}),G.m.count=G.at.length,G.m.visible=!0,G.m.instanceMatrix.needsUpdate=!0};function Xe(F,G){let B=`${Math.round(F.x/6)},${Math.round(F.z/6)},${Math.round(G*3)}`;if(B===Fe)return;Fe=B;let V=new bt,ee=Math.sin(G),re=-Math.cos(G);for(let Z of be){let W=0;for(let[te,Ae,H,pe,j]of Z.at){let ae=te-F.x,ge=H-F.z,_e=Math.hypot(ae,ge);_e>105||_e>14&&(ae*ee+ge*re)/_e<-.05||(V.position.set(te,Ae,H),V.rotation.set(0,pe,0),V.scale.setScalar(j),V.updateMatrix(),Z.m.setMatrixAt(W++,V.matrix))}Z.m.count=W,Z.m.visible=W>0,Z.m.instanceMatrix.needsUpdate=!0}}let Ve=(F,G,[,B,V,ee,re])=>{let Z=ee-B,W=re-V,te=Math.max(0,Math.min(1,((F-B)*Z+(G-V)*W)/(Z*Z+W*W)));return Math.hypot(F-B-Z*te,G-V-W*te)};function De(){let F=t.geo(h.part(An.lamp).mesh),G=new bt;p=R(new Jn(F,f,dn.lamps.length)),p.frustumCulled=!1,dn.lamps.forEach(([B,V],ee)=>{let re=h.stand(B,V);G.position.set(B,re,V),G.rotation.set(0,ee*.7%1.57,0),G.scale.setScalar(1.05),G.updateMatrix(),p.setMatrixAt(ee,G.matrix),h.box(B,V,.3,.3);let Z=Q(t.si(s,{color:16760410,size:1.5,k:0,power:2.6}));Z.position.set(B,re+Sd,V),Z.visible=!1,R(Z),_.push({s:Z,k:0,to:0,at:[B,re+Sd,V]})}),dn.lamps.forEach((B,V)=>{(!dn.districts.some(re=>re.lamp===V)||l.lampLit[V])&&(_[V].k=_[V].to=1)})}l.lightLamp=(F,G=!1)=>{l.lampLit[F]=!0;let B=_[F];B&&(B.to=1,G&&(B.k=1));for(let V of b)V.d.lamp===F&&V.d.state==="open"&&(V.to=0,G&&(V.k=0))},l.lampAt=F=>_[F]?.at,l.openUp=F=>{let G=dn.districts.find(B=>B.id===F);if(G){G.state="open";for(let B of b)B.d===G&&!k(G)&&(B.to=0)}};let Ce=[];l.lightKinds=[];let $e=[16757082,16764810,16751206,16769720];l.setLights=F=>{for(let B of Ce)r.remove(B),L.splice(L.indexOf(B),1),B.geometry?.dispose(),B.material?.dispose();Ce=[],l.lightKinds=F.slice(-60);let G=dn.districts.find(B=>B.id==="grove");!G||!h||l.lightKinds.forEach((B,V)=>{let ee=Pr(300+V),re=V*2.39996,Z=.5+.42*Math.sqrt(V)+.15*ee(),W=G.at[0]-.5+Math.cos(re)*Z,te=G.at[1]+.5+Math.sin(re)*Z,Ae=Math.max(h.ground(W,te),G.level||0)+.3,H=Q(t.si(s,{color:$e[B&3],size:.62,k:.55,power:2.4}));H.position.set(W,Ae,te),R(H),Ce.push(H)})};function Le(){let F=dn.districts.find(Ae=>Ae.ring);if(!F)return;let[G,B,V,ee]=F.ring,re=t.geo(h.part(An.ringstone).mesh),Z=R(new Jn(re,f,ee)),W=new bt;Z.frustumCulled=!1;let te=[];for(let Ae=0;Ae<ee;Ae++){let H=Ae/ee*6.2832-Math.PI/2,pe=G+Math.cos(H)*V,j=B+Math.sin(H)*V,ae=h.ground(pe,j);W.position.set(pe,ae,j),W.rotation.set(0,-H,0),W.scale.setScalar(.62+.38*(1-Ae/ee)),W.updateMatrix(),Z.setMatrixAt(Ae,W.matrix),h.box(pe,j,.35,.35);let ge=Q(t.si(s,{color:16763274,size:1.15,k:0,power:2.2}));ge.position.set(pe,ae+2.35*W.scale.y,j),R(ge),te.push({s:ge,on:!1,hit:0,at:[pe,ae+1.3*W.scale.y,j]})}l.ring={list:te,center:[G,B],beat:-1,d:F}}l.stoneSpots=Array.from({length:100},(F,G)=>{let B=Math.floor(G/3),V=Pr(900+G);V();let ee=B/33,re=59.5+ee*25;return[Math.sin(ee*3)*1.1+(G%3-1)*.78+(V()-.5)*.16,re+G%3*.12+(V()-.5)*.2,V()*6.28,.5+V()*.16]});function N(){let F=t.geo(h.part(An.slab).mesh);y=R(new Jn(F,f,100)),y.frustumCulled=!1,y.count=0,l.setStones(dn.stones|0,[])}l.setStones=(F,G,B=0)=>{if(!y)return;let V=new bt,ee=Math.min(100,F+G.length);for(let re=0;re<ee;re++){let[Z,W,te,Ae]=l.stoneSpots[re];V.position.set(Z,h.ground(Z,W)-.13+(re===ee-1?B:0),W),V.rotation.set(0,te,0),V.scale.set(Ae*1.25,.8,Ae*1.25),V.updateMatrix(),y.setMatrixAt(re,V.matrix)}y.count=ee,y.instanceMatrix.needsUpdate=!0,l.stoneCount=ee};function A(F,G,B=2){for(let V of g){V.d=Math.hypot(V.cx*32+16-us-F,V.cz*32+16-us-G);let ee=a?34:44;V.want=V.d<ee?1:V.d<ee*2?2:4}for(let V of[...g].sort((ee,re)=>ee.d-re.d)){if(!B)break;if(V.step===V.want||V.mesh&&Math.abs(V.d-(V.want===1?44:88))<3)continue;let ee=h.chunk(V.cx,V.cz,V.want);V.step=V.want,ee&&(V.mesh?(V.mesh.geometry.dispose(),V.mesh.geometry=t.geo(ee)):V.mesh=R(new We(t.geo(ee),u)),B--)}}let ne=i.layout,xe=i.update;l.layout=F=>ne(F),l.update=(F,G,B)=>{if(xe(F,G),!l.ready)return;l.control&&l.control.on&&l.control.step(F,G);let V=B.cam.position,ee=l.above=(l.above||0)+((l.control.mode==="build"?1:0)-(l.above||0))*Math.min(1,F*1.6);s.uCut.value=ee*17,l.night+=(l.nightTo-l.night)*Math.min(1,F*.55);let re=l.night;re>.002&&(t.dg(s,"dawn","night",re*.93),s.uL0.value.multiply(new Y(1-.84*re,1-.8*re,1-.7*re))),s.uNight.value=re*re,s.uFogD.value=.0098*(1-.3*re)*(1-.8*ee),s.uFogH.value=.3,s.uFogC.value=.0034*(1-.6*ee),s.uFogY.value=Math.max(0,h.ground(V.x,V.z)-1),l.shade&&!n.noRender&&l.shade.busy&&++S>(a?90:20)&&l.shade.step()&&l.shade.ready&&(o.uSky.value=l.shade.tex),o.uSky.value&&o.uSkyK.value<1&&(o.uSkyK.value=Math.min(1,o.uSkyK.value+F*.7));for(let W of b)W.k+=(W.to-W.k)*Math.min(1,F*.42),W.k<.01&&(W.k=W.to?W.k:0);let Z=[...b].filter(W=>W.k>0).sort((W,te)=>Math.hypot(W.d.at[0]-V.x,W.d.at[1]-V.z)-Math.hypot(te.d.at[0]-V.x,te.d.at[1]-V.z));for(let W=0;W<4;W++){let te=Z[W];s.uMist.value[W].set(te?te.d.at[0]:0,te?te.d.at[1]:0,te?te.d.r*1.12:1,te?te.k:0)}for(let W of _)W.k+=(W.to-W.k)*Math.min(1,F*.9),W.s.visible=W.k>.01&&Math.hypot(W.at[0]-V.x,W.at[2]-V.z)<75,W.s.material.uniforms.uK.value=W.k*(.34+.5*re)*(.94+.06*Math.sin(G*2.3+W.at[0]));E=_.filter(W=>W.k>.02).map(W=>[...W.at,.75*W.k*(1+re)]);for(let W of[...Object.values(l.yards),...l.builds||[]])if(Math.hypot(W.ox+12-V.x,W.oz+12-V.z)<45)for(let te of W.lamps)E.push([...te,.5*(1+1.2*re)]);for(let W of z)E.push(W);E.sort((W,te)=>Math.hypot(W[0]-V.x,W[2]-V.z)-Math.hypot(te[0]-V.x,te[2]-V.z));for(let W=0;W<8;W++){let te=E[W];s.uLamps.value[W].set(te?te[0]:0,te?te[1]:0,te?te[2]:0,te?te[3]:0)}if(l.ring)for(let W of l.ring.list)W.s.visible=Math.hypot(l.ring.center[0]-V.x,l.ring.center[1]-V.z)<60,W.hit=Math.max(0,W.hit-F*.7),W.k=(W.k||0)+((W.on?.42:.05)-(W.k||0))*Math.min(1,F*3),W.s.material.uniforms.uK.value=W.k+W.hit*.9;A(V.x,V.z,1),Pe(V.x,V.z);{let W=B.cam.matrixWorld.elements;Xe(V,Math.atan2(-W[8],W[10]))}for(let W of[...Object.values(l.yards),...l.builds||[]]){let te=Math.hypot(W.ox+12-V.x,W.oz+12-V.z),Ae=te<48?0:1;if(W.group&&(W.group.visible=te<130),Ae!==W.lod&&Math.abs(te-48)>5){W.redraw(Ae);break}}},l.glowAt=F=>{z=F};let ve=null;l.mark=(F,G)=>{ve||(ve=Q(t.si(s,{color:16769216,size:.9,k:0,power:2})),R(ve)),ve.position.set(F,h.stand(F,G)+.12,G),n.tween(1.3,(B,V)=>{ve.material.uniforms.uK.value=.55*Math.sin(Math.PI*Math.min(1,V))})},l.thumbs=()=>{if(l._thumbs)return l._thumbs;let F=96,G=new qt(F,F,{samples:4}),B=new On(-1,1,1,-1,.1,60),V=n.r,ee=new Uint8Array(F*F*4),re=[],Z=[s.uFogD.value,s.uFogC.value,s.uNight.value],W=s.uMist.value.map(H=>H.w),te=V.getRenderTarget(),Ae=V.getClearAlpha();s.uFogD.value=s.uFogC.value=0,s.uMist.value.forEach(H=>H.w=0),V.setClearColor(0,0);for(let H=0;H<21;H++){let pe=h.part(H),j=new bt,ae=new bt;j.add(new We(t.geo(pe.mesh),d)),pe.tips.length&&j.add(oe(pe.tips,7,.5,.42,H===An.bamboo?7636314:5857356)),ae.add(j);let ge=j.children[0].geometry.boundingBox,_e=ge.getCenter(new Y),Ge=ge.getSize(new Y).length()/2*(pe.tips.length?1.12:.98)+.05;B.left=B.bottom=-Ge,B.right=B.top=Ge,B.updateProjectionMatrix(),B.position.set(_e.x+18,_e.y+13,_e.z+24),B.lookAt(_e),B.updateMatrixWorld(),V.setRenderTarget(G),V.clear(),V.render(ae,B),V.readRenderTargetPixels(G,0,0,F,F,ee);let st=document.createElement("canvas");st.width=st.height=F;let Dt=st.getContext("2d"),rt=Dt.createImageData(F,F);for(let vt=0;vt<F;vt++)for(let Et=0;Et<F;Et++){let ii=(vt*F+Et)*4,Ai=((F-1-vt)*F+Et)*4,en=ee[ii+3];for(let Ti=0;Ti<3;Ti++)rt.data[Ai+Ti]=255*Math.min(1,Math.pow(ee[ii+Ti]/255,1/2.2)*1.55);rt.data[Ai+3]=en}Dt.putImageData(rt,0,0),re.push(st),j.traverse(vt=>{vt.geometry&&vt.geometry.dispose()})}return V.setRenderTarget(te),V.setClearColor(657936,Ae),[s.uFogD.value,s.uFogC.value,s.uNight.value]=Z,s.uMist.value.forEach((H,pe)=>H.w=W[pe]),G.dispose(),l._thumbs=re};let X=t.Gt(s,{uCol:{value:new Y(1,.86,.6)}},"varying vec3 vN; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vN, vW; uniform vec3 uCol; void main(){ float f = 0.35 + 0.65 * pow(1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 1.5); gl_FragColor = vec4(uCol * f, 0.42); ${t.At} }`,{transparent:!0,depthWrite:!1}),se=null,ue="";return l.ghost=(F,G,B)=>{if(se&&(se.visible=!1),F===null||!B)return;let V=F+":"+G;V!==ue&&(se&&(r.remove(se),L.splice(L.indexOf(se),1),se.geometry.dispose()),se=R(new We(t.geo(h.part(F,G).mesh),X)),se.renderOrder=6,ue=V),se.position.set(...B),se.visible=!0},l.dispose=()=>{P=!0,l.control&&l.control.off(),l.shade&&l.shade.dispose();for(let F of L)r.remove(F);L.forEach(F=>F.traverse(G=>{G.geometry&&G.geometry.dispose(),G.isInstancedMesh&&G.dispose()}));for(let F of[u,d,f,m,v,X])F&&F.dispose();i.dispose()},l}var Lc="yishi.world.1",Ed=()=>({lamps:[],seen:[],mine:"",guest:"",stones:[],ring:0}),Td=n=>typeof n=="string"&&/^[\w-]{0,11000}$/.test(n)?n:"";function Cd(){let n=Ed();try{let e=JSON.parse(localStorage.getItem(Lc)||"null");e&&typeof e=="object"&&(n.lamps=(Array.isArray(e.lamps)?e.lamps:[]).filter(t=>Number.isInteger(t)&&t>=0&&t<64).slice(0,64),n.seen=(Array.isArray(e.seen)?e.seen:[]).filter(t=>typeof t=="string"&&/^[a-z]{1,16}$/.test(t)).slice(0,64),n.mine=Td(e.mine),n.guest=Td(e.guest),n.stones=(Array.isArray(e.stones)?e.stones:[]).filter(t=>/^\d{4}-\d\d-\d\d$/.test(t)).slice(0,100),n.ring=(e.ring|0)&4095)}catch{}return n}function Rd(n){try{return localStorage.setItem(Lc,JSON.stringify(n)),!0}catch{return!1}}function Pd(){try{localStorage.removeItem(Lc)}catch{}return Ed()}var Dc=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Id(n,e){let t=Cr.map((i,s)=>{let r=n.def(s);return`${i}（${r.w}x${r.d}，高 ${r.h}）`}).join("、");return`請幫我在一塊 ${hs}x${hs} 格的空地上蓋東西。

我想要：${e||"（在這裡寫你想要什麼）"}

規則：
1. 只回一段 JSON，不要別的字。格式：{"parts":[["零件名稱",x,z,y,方向], ...]}
2. x 往東、z 往南，都是 0 到 ${hs-1}，是零件佔的那塊的左上角。路在南邊，入口留在 z=${hs-1} 的中間。
3. y 是高度，一格 0.25 公尺，地面是 0，最高 47。同一格不能重疊。要疊上去，y 就填下面那件的 y 加上它的高。
4. 方向是 0 到 3，每加 1 轉九十度。轉 1 或 3 的時候，寬和深對調。
5. 最多 ${Pc} 件，60 到 200 件最好看。
6. 屋頂要有柱子或牆撐著。留一條寬一格以上、走得進去的路，頭上至少空 7 格高。

零件（寬x深，高）：${t}

例子，四根柱子撐一個小亭頂，中間一盞石燈：
{"parts":[["木柱",10,10,0,0],["木柱",12,10,0,0],["木柱",10,12,0,0],["木柱",12,12,0,0],["小亭頂",10,10,8,0],["石燈",11,11,0,0]]}

風格：清晨、安靜、台灣小廟旁邊的樣子。少一點，留白多一點。`}function Ld(n){if(typeof n!="string"||n.length>2e5)return null;let e=n.indexOf("{"),t=n.lastIndexOf("}");if(e<0||t<=e)return null;let i;try{i=JSON.parse(n.slice(e,t+1))}catch{return null}if(!i||!Array.isArray(i.parts))return null;let s=[],r=0,a=(o,c,l)=>Number.isInteger(o)&&o>=c&&o<=l;for(let o of i.parts.slice(0,Pc*2)){if(!Array.isArray(o)){r++;continue}let c=Cr.indexOf(o[0]),[,l,h,u=0,d=0]=o;if(c<0||!a(l,0,hs-1)||!a(h,0,hs-1)||!a(u,0,47)||!a(d,0,3)){r++;continue}s.push([c,l,h,u,d])}return{list:s,bad:r}}function Dd(n,e){let t=0;n.clear();for(let[i,s,r,a,o]of[...e].sort((c,l)=>c[3]-l[3]))n.put(i,s,r,a,o,1)<0&&t++;return t}var Ud=n=>{if(typeof n!="string"||n.length>2e5)return null;let e=n.indexOf("{"),t=n.lastIndexOf("}");if(e<0||t<=e)return null;try{return JSON.parse(n.slice(e,t+1))}catch{return null}},kd=n=>`請幫我設計一塊公用的留言板。別人會在上面填空，填好的句子大家都看得到。

我想要：${n||"（在這裡寫你想要什麼板子）"}

只回一段 JSON，不要別的字。格式：
{"title":"板子的名字","say":"用 {0}、{1} 當空格的一句話","fields":[{"label":"第一格要填什麼","max":12},{"label":"第二格","pick":["選項一","選項二"]}],"act":"me"}

規則：
1. title 最多 8 個字。say 除了空格以外最多 30 個字。
2. fields 1 到 3 格，順序對應 {0}、{1}、{2}，每格都要用到一次。label 最多 12 個字。
3. max 是這格最多幾個字，1 到 24。要讓人用選的，就寫 pick，2 到 8 個選項，每個最多 8 個字。
4. act 只能是這三個：me（別人可以按「我也是」）、swap（別人可以按「想跟他換」）、none（只看）。
5. 不能要人留姓名、電話、帳號、地址，也不能問病情。
6. 不要加別的欄位，不要寫程式。

例子：
{"title":"借書架","say":"我有{0}，可以借{1}","fields":[{"label":"書名","max":16},{"label":"多久","pick":["一週","一個月"]}],"act":"me"}`;function zd(n,e,{ctl:t,memo:i,place:s,t:r}){let{Q:a}=n,o=e.data;return a.open((c,l,h)=>{a.heading(c,r.mapTitle);let u=n.el("canvas","map"),d=560,f=Math.min(2,devicePixelRatio||1);u.width=u.height=d*f,u.setAttribute("role","img"),u.setAttribute("aria-label",r.mapAlt);let m=u.getContext("2d");m.scale(f,f);let v=x=>(x+118)/236*d,g=x=>(x+116)/236*d;m.fillStyle="#d9d1c1",m.fillRect(0,0,d,d);let p=m.createImageData(d*f,d*f),_=d*f;for(let x=0;x<_;x++)for(let E=0;E<_;E++){let z=E/_*236-118,S=x/_*236-116,L=e.core.ground(z,S),R=(e.core.ground(z-1.5,S-1.5)-L)*26,T=Math.max(0,Math.hypot(z,S)-98)*1.4,k=e.core.water(z,S)>L+.02,U=(x*_+E)*4;p.data[U]=(k?171:217)-R-T*.7,p.data[U+1]=(k?176:209)-R-T*.7,p.data[U+2]=(k?172:193)-R-T*.6,p.data[U+3]=255}m.putImageData(p,0,0),m.lineCap="round",m.strokeStyle="rgba(94,80,62,.55)";for(let[x,E,z,S,L,R]of o.stamps)x==="path"&&(m.lineWidth=R*1.5,m.beginPath(),m.moveTo(v(E),g(z)),m.lineTo(v(S),g(L)),m.stroke());m.fillStyle="rgba(60,48,38,.85)",m.fillRect(v(-10),g(-44),v(10)-v(-10),g(4)-g(-44)),m.fillStyle="#c9bfae",m.fillRect(v(-8),g(-25),v(8)-v(-8),g(-6)-g(-25)),m.strokeStyle="rgba(70,58,46,.7)",m.lineWidth=1.4;for(let x of o.yards)m.strokeRect(v(x.at[0]),g(x.at[1]),24/236*d,24/236*d);let b=x=>x.id==="temple"||i.seen.includes(x.id);for(let x of o.districts)if(!b(x)||e.closed(x)){let E=m.createRadialGradient(v(x.at[0]),g(x.at[1]),4,v(x.at[0]),g(x.at[1]),x.r/236*d*1.35);E.addColorStop(0,"rgba(244,240,232,.97)"),E.addColorStop(.6,"rgba(240,235,226,.82)"),E.addColorStop(1,"rgba(240,235,226,0)"),m.fillStyle=E,m.fillRect(0,0,d,d)}m.textAlign="center",m.textBaseline="middle",m.font='500 21px "Yishi Serif", "Yishi World", "Noto Serif TC", serif';for(let x of o.districts){let E=b(x)&&!e.closed(x),z=x.state==="open"||x.state==="road"?r.districts[x.id].name:"";if(!z)continue;m.lineWidth=5,m.strokeStyle="rgba(232,225,212,.9)";let S=g(x.at[1])+({temple:64,night:30,yard:-4}[x.id]||0);m.strokeText(z,v(x.at[0]),S),m.fillStyle=E?"#2c241b":"rgba(80,68,54,.62)",m.fillText(z,v(x.at[0]),S)}{let x=v(t.x),E=g(t.z),z=t.yaw;m.fillStyle="#8b3b30",m.beginPath(),m.moveTo(x+Math.sin(z)*11,E-Math.cos(z)*11),m.lineTo(x+Math.sin(z+2.5)*8,E-Math.cos(z+2.5)*8),m.lineTo(x+Math.sin(z-2.5)*8,E-Math.cos(z-2.5)*8),m.fill()}c.append(u);let y=n.el("div","places"),D=null;for(let x of o.districts)if(s[x.id]&&b(x)&&!e.closed(x)){let E=a.button({label:r.districts[x.id].name});E.dataset.go=x.id,E.addEventListener("click",()=>h(x.id)),y.append(E),D??(D=E)}c.append(n.el("p","note",r.mapNote),y),u.addEventListener("click",x=>{let E=u.getBoundingClientRect(),z=(x.clientX-E.left)/E.width*236-118,S=(x.clientY-E.top)/E.height*236-116,L=o.districts.find(R=>s[R.id]&&b(R)&&!e.closed(R)&&Math.hypot(z-R.at[0],S-R.at[1])<R.r+4);L&&h(L.id)});let P=a.button({label:n.We.town.selfGo,plain:!0});P.dataset.go="self",P.addEventListener("click",()=>h("self")),c.append(P),c.append(n.el("h3","",r.keepTitle)),r.keepLines.forEach(x=>c.append(n.el("p","",x)));let M=a.button({label:r.wipe,plain:!0}),C=!1;M.addEventListener("click",()=>{if(!C){C=!0,M.textContent=r.wipeSure;return}h("wipe")}),c.append(M);let w=a.button({label:r.close});return w.addEventListener("click",()=>h("ok")),l.append(w),D||w})}var Sx=/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u2028-\u202f\u205f-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\uffff\u{1d173}-\u{1d17a}\u{e0000}-\u{e0fff}]/u,Ax=n=>n.normalize("NFKC").toLowerCase(),Tx={零:0,"〇":0,一:1,二:2,兩:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9};function Ex(n){let e=Ax(n),t=e.replace(/[零〇一二兩三四五六七八九]/g,i=>Tx[i]).replace(/[\s.\-–—_()·・、,，+]/g,"");return/https?:|www\.|:\/\/|[\w-]\.(com|net|org|tw|cn|io|gg|me|cc|co|app|link|ly|xyz|tv|be)\b/.test(e)||/@|＠/.test(e)||/\d{6,}/.test(t)||/(^|[^a-z])(line|ig|fb|telegram|whatsapp|wechat|discord|dc|tg|threads)\s*([:：]|id|帳號|是|[a-z_.]*\d)/.test(e)||/加賴|加\s*line|賴的?id|微信|私訊|私我|加我好友|打給我|手機號/.test(e)}function ds(n,e){if(typeof n!="string")return{why:"bad"};let t=n.normalize("NFC").replace(/[ \u3000]+/g," ").trim(),i=[...t].length;return i?Sx.test(t)||/[<>{}\\]/.test(t)||/\p{M}{3,}/u.test(t)?{why:"bad"}:i>e?{why:"long",over:i-e}:Ex(t)?{why:"contact"}:{s:t}:{why:"empty"}}var Cx=["title","say","fields","act"];function Nc(n){if(!n||typeof n!="object"||Array.isArray(n)||Object.keys(n).some(a=>!Cx.includes(a))||!Array.isArray(n.fields)||n.fields.length<1||n.fields.length>3||!["swap","me","none"].includes(n.act))return null;let e=ds(n.title,8),t=[];if(!e.s||typeof n.say!="string")return null;for(let a of n.fields){if(!a||typeof a!="object"||Object.keys(a).some(l=>!["label","max","pick"].includes(l)))return null;let o=ds(a.label,12);if(!o.s||!Number.isInteger(a.max??12)||(a.max??12)<1||(a.max??12)>24)return null;let c={label:o.s,max:a.max??12};if(a.pick!==void 0){if(!Array.isArray(a.pick)||a.pick.length<2||a.pick.length>8)return null;c.pick=[];for(let l of a.pick){let h=ds(l,8);if(!h.s)return null;c.pick.push(h.s)}c.max=8}t.push(c)}let i=n.say.normalize("NFC").trim(),s=i.replace(/\{([0-2])\}/g,""),r=[...i.matchAll(/\{([0-2])\}/g)].map(a=>+a[1]);return s&&!ds(s,30).s||r.length!==t.length||new Set(r).size!==r.length||r.some(a=>a>=t.length)?null:{title:e.s,say:i,fields:t,act:n.act}}var fn=(n,e)=>n.say.replace(/\{(\d)\}/g,(t,i)=>e[+i]??""),Uc="晨霧竹石苔雨溪稻松月露燈瓦葉雲泥風茶星橋井鐘木蘆梅螢穗磚沙渡籬埕",kc="影聲痕徑光紋畔色音根枝簷邊心間語步岸香角底梢泉窗階塘坡野靜明白青",Xi=n=>{let e=[...String(n).slice(0,4)].reduce((t,i)=>t*32+"abcdefghijklmnopqrstuvwxyz234567".indexOf(i),0);return Uc[e&31]+kc[e>>5&31]+"・"+(1+(e>>10)%999)},Ka=(n,e)=>{let t=2166136261;for(let i of n+e)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return Uc[t&31]+Uc[t>>5&31]+kc[t>>10&31]+kc[t>>15&31]};var Rx=/\.vercel\.app$/.test(globalThis.location?.hostname||"")?"same-origin":"omit",zc="yishi.key.1",qi=()=>crypto.subtle,Fd=new TextEncoder,Fc={name:"ECDSA",namedCurve:"P-256"},Oc=n=>btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Bc=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),Px=n=>{let e=0,t=0,i="";for(let s of n){for(e=e<<8|s,t+=8;t>=5;)i+="abcdefghijklmnopqrstuvwxyz234567"[e>>t-5&31],t-=5;e&=255}return i};function Od({base:n="/api",origin:e=globalThis.location?.origin,store:t=globalThis.localStorage,fetch:i=(...r)=>fetch(...r),demo:s}={}){let r=null,a=0,o=!0,c={get id(){return r&&r.id},get saved(){return o}},l={ok:!1,why:"off"};async function h(v,g){let p=new AbortController,_=setTimeout(()=>p.abort(),9e3);try{let y=await(await i(n+v,{credentials:Rx,cache:"no-store",referrerPolicy:"no-referrer",redirect:"error",...g,signal:p.signal})).json();return y&&typeof y.ok=="boolean"?y:l}catch{return l}finally{clearTimeout(_)}}async function u(v,g,p){let _={kty:"EC",crv:"P-256",x:v,y:g,d:p},b=await qi().importKey("jwk",_,Fc,!1,["sign"]),y=new Uint8Array(65);return y[0]=4,y.set(Bc(v),1),y.set(Bc(g),33),{sk:b,k:Oc(y),id:Px(new Uint8Array(await qi().digest("SHA-256",y)).subarray(0,10)),text:`${v}.${g}.${p}`}}let d=v=>/^([\w-]{43})\.([\w-]{43})\.([\w-]{43})$/.exec((v||"").trim()),f=()=>{try{t.setItem(zc,r.text),o=!0}catch{o=!1}};c.key=async v=>{if(r)return r.id;let g=null;try{g=t.getItem(zc)}catch{}let p=d(g);if(p)try{return r=await u(p[1],p[2],p[3]),r.id}catch{}if(!v)return null;let _=await qi().exportKey("jwk",(await qi().generateKey(Fc,!0,["sign"])).privateKey);return r=await u(_.x,_.y,_.d),f(),r.id},c.backup=()=>r&&r.text,c.restore=async v=>{let g=d(v);if(!g)return!1;try{let p=await u(g[1],g[2],g[3]),_=Fd.encode("yishi"),b=await qi().sign({name:"ECDSA",hash:"SHA-256"},p.sk,_),y=await qi().importKey("raw",Bc(p.k),Fc,!1,["verify"]);return await qi().verify({name:"ECDSA",hash:"SHA-256"},y,b,_)?(r=p,f(),!0):!1}catch{return!1}},c.lose=()=>{r=null;try{t.removeItem(zc)}catch{}};let m=0;return c.get=v=>h(Date.now()-m<6e4?v+(v.includes("?")?"&":"?")+"v="+m:v),c.post=(v,g)=>h(v,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}),c.envelope=async(v,g)=>{let p=JSON.stringify({a:v,t:Date.now()+a,n:Oc(crypto.getRandomValues(new Uint8Array(15))),o:e,v:g});return{k:r.k,s:Oc(new Uint8Array(await qi().sign({name:"ECDSA",hash:"SHA-256"},r.sk,Fd.encode(p)))),b:p}},c.do=async(v,g={})=>{try{await c.key(!0)}catch{return l}let p=await c.post("/do",await c.envelope(v,g));return p.why==="time"&&Number.isFinite(p.now)&&(a=p.now-Date.now(),p=await c.post("/do",await c.envelope(v,g))),p.ok&&v!=="me"&&v!=="queue"&&(m=Date.now()),p},c}var jt=(n,e)=>n.replace(/\{(\w+)\}/g,(t,i)=>i in e?e[i]:t);function Bd(n,e,t){let{Q:i,We:s}=n,r=s.town,a=e.data,o=Od({demo:a.builds.demo_garden}),c=e.yards.isle,l={net:o,on:!1,world:null,visiting:null},h=null,u={},d=n.el,f=M=>r.why[M.why]||r.why.off,m=(M,C,w="")=>{let x=d("p",w,C);return M.append(x),x},v=(M,C,w)=>{let x=i.button({label:M,plain:w});return x.addEventListener("click",async()=>{if(!x.disabled){x.disabled=!0;try{await C(x)}finally{x.disabled=!1}}}),x},g=(M,C)=>{let w=i.button({label:s.world.close});return w.addEventListener("click",()=>C(null)),M.append(w),w},p=(M,C)=>{let w=null;return i.open((x,E,z)=>{let S=O=>{w=O,z("ok")},L=d("div","foot");E.append(L),i.heading(x,M);let R=d("p","note");R.setAttribute("role","status");let T=d("div","town");x.append(T,R);let k=g(L,S),U=O=>{R.textContent=O};return Promise.resolve(C(T,L,S,U)).catch(O=>{console.warn(O),U(r.why.off)}),k}).then(()=>w)};l.load=async()=>{let M=await o.get("/world");if(l.on=M.ok,!M.ok)return!1;l.world=M;let C=(w,x)=>{let E=a.districts.find(z=>z.id===w);E&&x&&E.state!=="open"&&e.openUp(w)};return C("council",M.council),C("grove",!!M.roads?.grove?.open),M.roads?.grove&&(a.stones=M.roads.grove.open?100:Math.min(100,M.roads.grove.part|0),t.stones()),M.lights&&e.setLights(Object.entries(M.lights).flatMap(([w,x])=>Array(Math.min(60,x|0)).fill(w&3)).slice(0,60)),["w1","w2"].forEach((w,x)=>{let E=M.isles?.[x],z=e.yards[w];E&&typeof E.code=="string"&&z&&(b(z,E.code)||b(z,a.builds[a.plots.find(S=>S.yard===w).build],!1))}),await o.key()&&l.me(),!0};let _=async()=>{let M=await o.get("/world");return M.ok&&(l.world=M,l.on=!0),M.ok},b=(M,C,w=!0)=>{let x=M.core.load(C,w)>0;return x||M.core.clear(),M.core.nav(),M.redraw(M.lod<0?1:M.lod),e.shade.start(),x};l.me=async()=>{let M=await o.do("me");return M.ok&&(h=M,u=M.marks||{}),M.ok?M:null};let y=M=>l.world?.boards?.find(C=>C.id===M);l.closed=()=>n.me.care,l.board=async M=>{for(;;){let C=await p(y(M)?.def.title||r.board,async(w,x,E,z)=>{(r.intro[M]||r.intro.other).forEach(R=>m(w,R)),z(r.loading);let[S]=await Promise.all([o.get("/board/"+M),o.id?l.me():null]);if(!S.ok){z(f(S));return}z(""),S.list.length||m(w,r.empty);let L=d("div","cards");w.append(L);for(let R of S.list)L.append(D(S,R,E,z));!l.closed()&&!(M==="plan"&&!(h&&h.helper))&&x.prepend(v(r.write,()=>E({write:S})))});if(!C)return;if(C.write){if(await l.write(C.write)==="care")return;continue}if(C.isle)return l.visit(C.isle);if(!C.again)return}};function D(M,C,w,x){let E=o.id===C.owner,z=d("article","card warm"+(C.warm|0));z.append(d("p","say",fn(M.def,C.f)),d("p","by",jt(r.by,{n:E?r.you:Xi(C.owner)})));let S=d("div","row");z.append(S);let L=(T,k,U,O)=>S.append(v(T,async Q=>{let oe=await o.do(k,U);if(!oe.ok)return x(f(oe));x(O),Q.remove()},!0)),R=u[C.id];if(C.state==="taken"&&S.append(d("span","state",C.taker===o.id?r.youTake:jt(r.taking,{n:Xi(C.taker||"")}))),C.state==="done"&&C.isle&&S.append(v(r.goSee,()=>w({isle:C.isle}),!0)),C.state==="done"&&C.result&&z.append(d("p","state",r.result[C.result]+(C.tally?jt(r.tally,{y:C.tally[0],n:C.tally[1],r:C.tally[2]}):""))),!E&&!l.closed()&&C.state==="open"&&(M.act==="wish"?(R||L(r.meToo,"mark",{card:C.id,kind:"me"},r.meTooDone),L(r.take,"take",{card:C.id,on:!0},r.takeDone)):M.act==="me"&&!R?L(r.me,"mark",{card:C.id,kind:"me"},r.meTooDone):M.act==="swap"&&(R?S.append(d("span","state",r.asked)):L(r.swap,"mark",{card:C.id,kind:"swap"},r.swapDone))),M.act==="vote"&&C.state==="open"&&h&&h.helper)for(let T of["yes","no","rest"]){let k=v(r.vote[T],async()=>{let U=await o.do("mark",{card:C.id,kind:T});if(!U.ok)return x(f(U));u[C.id]=T,S.querySelectorAll("button[data-v]").forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.v===T))),x(r.voted)},!0);k.dataset.v=T,k.setAttribute("aria-pressed",String(R===T)),S.append(k)}return E?S.append(v(r.takeBack,async()=>{let T=await o.do("drop",{kind:"card",id:C.id});if(!T.ok)return x(f(T));z.remove(),x(r.takenBack)},!0)):S.append(P("card",C.id,z,x)),z}let P=(M,C,w,x)=>v(r.report,E=>{let z=d("div","row why");r.reasons.forEach((S,L)=>z.append(v(S,async()=>{let R=await o.do("report",{kind:M,id:C,why:L});x(R.ok?r.reported:f(R)),R.ok&&z.remove()},!0))),w.append(z),E.remove(),z.firstChild.focus()},!0);return l.write=async M=>{let C=!1;if(await p(jt(r.writeTitle,{n:M.def.title}),(x,E,z,S)=>{r.writeLines.forEach(R=>m(x,R));let L=M.def.fields.map((R,T)=>{let k="say"+T,U=d("label","lab",R.label);if(U.htmlFor=k,R.pick){let Q=d("select");return Q.id=k,R.pick.forEach(oe=>{let me=d("option","",oe);me.value=oe,Q.append(me)}),x.append(U,Q),()=>Q.value}let O=d("input","field");return O.id=k,O.type="text",O.autocomplete="off",O.maxLength=80,x.append(U,O),()=>O.value});E.prepend(v(r.send,async()=>{let R=L.map(U=>U());if(R.some(ys)||ys(R.join("，")))return x.querySelectorAll("input").forEach(U=>{U.value=""}),z("care");let T=[];for(let U=0;U<R.length;U++){let O=ds(R[U],M.def.fields[U].max);if(!O.s)return S(jt(r.why[O.why]||r.why.bad,{n:O.over}));T.push(O.s)}let k=await o.do("card",{board:M.id,f:T});if(k.why==="care")return z("care");if(!k.ok)return S(f(k));C=!0,z("sent")}))})==="care")return await n.care()&&t.say(s.safety.after,5),"care";C&&await p(r.sentTitle,x=>{r.sentLines.forEach(E=>m(x,E)),o.saved||m(x,r.keyLost)})},l.publish=async(M,C)=>{(o.id||await o.key())&&await l.me();let w=h&&h.taken||[],x=null;return p(r.isleTitle,(E,z,S,L)=>{if(r.isleLines.forEach(R=>m(E,R)),w.length){let R=d("select");R.id="forwish";let T=d("label","lab",r.forWish);T.htmlFor="forwish";for(let[k,U]of[["",r.forNone],...w.map(O=>[O.id,fn(y("wish")?.def||{say:"{0}"},O.f)])]){let O=d("option","",U);O.value=k,R.append(O)}R.value=w[0].id,x=R,E.append(T,R)}z.prepend(v(r.sendIsle,async R=>{let T=await o.do("isle",{code:M,parts:C,card:x&&x.value||null});if(!T.ok)return L(f(T));R.remove(),E.replaceChildren(),r.sentIsle.forEach(k=>m(E,k)),o.saved||m(E,r.keyLost),L("")}))})},l.ferry=async()=>{let M=await p(r.ferryTitle,async(C,w,x,E)=>{r.ferryLines.forEach(T=>m(C,T));let z=d("div","cards");C.append(z);let S="",L=async()=>{E(r.loading);let T=await o.get("/isles"+(S?"?after="+S:""));if(!T.ok)return E(f(T));E(""),!T.list.length&&!S&&m(C,r.noIsles);for(let k of T.list){let U=d("article","card");U.append(d("p","say",jt(r.isleOf,{n:k.owner===o.id?r.you:Xi(k.owner)}))),k.wish&&U.append(d("p","by",jt(r.isleWish,{s:fn(y("wish")?.def||{say:"{0}"},k.wish)})));let O=d("div","row");O.append(v(r.go,()=>x(k),!0)),U.append(O),z.append(U),S=k.id}R.hidden=T.list.length<12},R=v(r.more,L,!0);C.append(R),R.hidden=!0,await L()});if(M)return l.land(M)},l.visit=async M=>{let C=await o.get("/isle/"+M),w=null;try{w=JSON.parse(C.b).v}catch{}return!C.ok||!w?t.say([f(C)]):l.land({id:M,owner:null,code:w.code})},l.land=async M=>{if(typeof M.code!="string"||c.core.load(M.code)<1)return c.core.clear(),t.say(r.badIsle);l.visiting=M,c.core.nav(),c.redraw(0),e.shade.start(),await t.travel([50,66.5,Math.PI]),t.say(M.look?[r.lookAt]:[M.owner?jt(r.hereIs,{n:M.owner===o.id?r.you:Xi(M.owner)}):r.hereAny],4)},l.back=()=>(l.visiting=null,t.travel([23.5,47.5,Math.PI])),l.reportIsle=()=>{let M=l.visiting;return M&&p(r.report,(C,w,x,E)=>{m(C,r.reportLine),C.append(P("isle",M.id,C,E))})},l.work=async()=>{let M=await p(r.workTitle,async(C,w,x,E)=>{r.workLines.forEach(U=>m(C,U)),E(r.loading);let[z]=await Promise.all([o.get("/board/wish"),o.id||await o.key()?l.me():null,_()]);E(z.ok?"":f(z));let S=z.def||{say:"{0}"},L=(U,O,Q,oe)=>{if(C.append(d("h3","",U)),!O.length)return m(C,Q);let me=d("div","cards");C.append(me),O.forEach(Te=>{let J=d("article","card");J.append(d("p","say",fn(S,Te.f)));let fe=d("div","row");oe(fe,Te,J),J.append(fe),me.append(J)})};L(r.yours,h&&h.taken||[],r.noYours,(U,O,Q)=>{U.append(v(r.buildIt,()=>x({build:fn(S,O.f)}),!0),v(r.letGo,async()=>{let oe=await o.do("take",{card:O.id,on:!1});if(!oe.ok)return E(f(oe));Q.remove(),E(r.letGone)},!0))});let R=(z.list||[]).filter(U=>U.state==="open"&&U.owner!==o.id).slice(0,6);z.ok&&L(r.needHands,R,r.noWish,(U,O)=>{l.closed()||U.append(v(r.take,async Q=>{let oe=await o.do("take",{card:O.id,on:!0});if(!oe.ok)return E(f(oe));Q.remove(),E(r.takeDone)},!0))});let T=(l.world?.boards||[]).filter(U=>!["wish","swap","plan"].includes(U.id));C.append(d("h3","",r.boards)),T.length||m(C,r.noBoards);let k=d("div","places");T.forEach(U=>k.append(v(U.def.title,()=>x({board:U.id})))),C.append(k),l.closed()||w.prepend(v(r.newBoard,()=>x({make:!0})))});if(M)return M.build?t.build(M.build):M.board?l.board(M.board):l.make()},l.make=()=>p(r.makeTitle,(M,C,w,x)=>{r.makeLines.forEach(k=>m(M,k));let E=(k,U,O,Q,oe)=>{let me=d("label","lab",U),Te=d("textarea","code "+(k==="mk1"?"wish":""));return me.htmlFor=Te.id=k,Te.rows=O,Te.maxLength=Q,Te.spellcheck=!1,Te.placeholder=oe||"",M.append(me,Te),Te},z=E("mk1",r.makeWant,2,200,r.makeExample),S=(M.append(v(r.copyBrief,async()=>{let k=kd(z.value.trim());try{await navigator.clipboard.writeText(k),x(s.world.aiCopied)}catch{S.value=k,S.focus(),S.select(),x(s.world.copyHand)}})),E("mk2",s.world.aiBack,4,4e3)),L=d("div","cards");M.append(L);let R=null,T=()=>{if(L.replaceChildren(),R=Nc(Ud(S.value)),!R)return;let k=d("article","card");k.append(d("p","by",R.title),d("p","say",fn(R,R.fields.map(U=>U.pick?U.pick[0]:"＿＿")))),L.append(k)};S.addEventListener("input",T),C.prepend(v(r.sendBoard,async k=>{if(T(),!R)return x(r.badBoard);if(ys(S.value)){w(null),await n.care()&&t.say(s.safety.after,5);return}let U=await o.do("board",{def:R});if(!U.ok)return x(f(U));k.remove(),x(r.sentBoard)}))}),l.light=()=>p(r.lightTitle,(M,C,w,x)=>{r.lightLines.forEach(z=>m(M,z));let E=d("div","places");r.lightFor.forEach((z,S)=>E.append(v(z,async()=>{let L=await o.post("/light",{k:S});if(!L.ok)return x(f(L));e.setLights([...e.lightKinds,S]),n.cue("light"),w(null),t.say(r.lightDone,5)}))),M.append(E),m(M,r.lightCare,"note")}),l.stone=async()=>(await o.post("/stone",{d:"grove"})).ok,l.news=()=>p(r.newsTitle,async(M,C,w,x)=>{await _();let E=l.world?.news||[];E.length||m(M,l.on?r.noNews:r.why.off);let z=y("wish");for(let S of E){let L=d("article","card"),R=S.say&&y(S.say.b);L.append(d("p","say",r.news[S.what]||""),...R?[d("p","by",fn(R.def,S.say.f))]:[],d("p","by",S.day));let T=d("div","row");S.what==="isle.open"&&T.append(v(r.go,()=>w({isle:S.ref}),!0)),L.append(T),M.append(L)}m(M,r.ledger,"note")}).then(M=>M&&M.isle&&l.visit(M.isle)),l.self=async()=>{let M=await o.key(),C=await p(r.selfTitle,async(w,x,E,z)=>{if(!M)r.noKey.forEach(L=>m(w,L));else{m(w,jt(r.name,{n:Xi(o.id)})),z(r.loading);let L=await l.me();if(z(L?"":r.why.off),L){L.keeper&&w.append(v(jt(r.queueN,{n:L.waiting}),()=>E("queue")));for(let R of L.cards){let T=y(R.board),k=d("article","card");k.append(d("p","say",T?fn(T.def,R.f):R.f.join("、")),d("p","by",r.state[R.state]));for(let O of R.swaps){let Q=d("div","row");Q.append(d("span","",jt(r.wants,{n:Xi(O.who),s:O.f&&T?fn(T.def,O.f):""}))),O.ok?Q.append(d("strong","",jt(r.secret,{s:Ka(R.id,O.who)}))):Q.append(v(r.accept,async oe=>{let me=await o.do("swap",{card:R.id,who:O.who});if(!me.ok)return z(f(me));oe.replaceWith(d("strong","",jt(r.secret,{s:Ka(R.id,O.who)})))},!0)),k.append(Q)}let U=d("div","row");U.append(v(r.takeBack,async()=>{let O=await o.do("drop",{kind:"card",id:R.id});if(!O.ok)return z(f(O));k.remove()},!0)),k.append(U),w.append(k)}for(let R of L.asked){let T=d("article","card"),k=y("swap");T.append(d("p","say",k?fn(k.def,R.f):""),d("p","state",jt(r.agreed,{s:Ka(R.card,o.id)}))),w.append(T)}if((L.asked.length||L.cards.some(R=>R.swaps.some(T=>T.ok)))&&(m(w,l.world?.meet?r.meet:r.noMeet,"note"),l.world?.meet)){let R=d("a","act link",r.meetGo);R.href=l.world.meet,R.target="_blank",R.rel="noopener noreferrer",w.append(R)}for(let R of L.isles){let T=d("article","card");T.append(d("p","say",r.yourIsle),d("p","by",r.state[R.state]));let k=d("div","row");k.append(v(r.takeBack,async()=>{let U=await o.do("drop",{kind:"isle",id:R.id});if(!U.ok)return z(f(U));T.remove()},!0)),T.append(k),w.append(T)}!L.cards.length&&!L.isles.length&&m(w,r.nothing)}}w.append(d("h3","",r.keyTitle)),r.keyLines.forEach(L=>m(w,L));let S=d("textarea","code");if(S.rows=3,S.spellcheck=!1,S.autocomplete="off",S.setAttribute("aria-label",r.keyLabel),M&&w.append(v(r.keyShow,L=>{S.value=o.backup(),S.readOnly=!0,L.replaceWith(S),S.focus(),S.select(),z(r.keyShown)},!0)),w.append(v(r.keyUse,L=>{let R=d("textarea","code");R.rows=3,R.spellcheck=!1,R.setAttribute("aria-label",r.keyLabel),L.replaceWith(R,v(r.keyUseGo,async()=>{await o.restore(R.value)?(h=null,E("again")):z(r.keyBad)},!0)),R.focus()},!0)),M){let L=!1;w.append(v(r.forget,async R=>{if(!L){L=!0,R.textContent=r.forgetSure;return}let T=await o.do("forget");if(!T.ok)return z(f(T));o.lose(),h=null,u={},E("gone")},!0))}});if(C==="queue")return l.queue();if(C==="again")return l.self();C==="gone"&&t.say(r.forgotten)},l.queue=async()=>{let M=await p(r.queueTitle,async(C,w,x,E)=>{E(r.loading);let z=await o.do("queue");if(!z.ok)return E(f(z));E(""),z.list.length||m(C,r.queueEmpty);for(let R of z.list){let T=d("article","card"),k=R.board&&y(R.board);T.append(d("p","by",jt(r.queueBy,{k:R.kind==="isle"?r.kindIsle:R.kind==="board"?r.kindBoard:k?.def.title||"",n:Xi(R.owner)}))),R.kind==="card"&&T.append(d("p","say",k?fn(k.def,R.f):R.f.join("、"))),R.kind==="board"&&T.append(d("p","say",`${R.def.title}：${fn(R.def,R.def.fields.map(oe=>oe.pick?`〔${oe.pick.join("／")}〕`:`〔${oe.label}〕`))}`)),R.wish&&T.append(d("p","by",fn(y("wish")?.def||{say:"{0}"},R.wish))),R.why.length&&T.append(d("p","state",jt(r.reasonsWere,{s:R.why.map(oe=>r.reasons[oe]).join("、")})));let U=d("div","row"),O=(oe,me)=>async()=>{let Te=await o.do("judge",{kind:R.kind,id:R.id,ok:oe});if(!Te.ok)return E(f(Te));T.remove(),E(me)};R.kind==="isle"&&U.append(v(r.look,()=>x(R),!0)),U.append(v(r.pass,O(!0,r.passed),!0),v(r.reject,O(!1,r.rejected),!0));let Q=!1;U.append(v(r.block,async oe=>{if(!Q){Q=!0,oe.textContent=r.blockSure;return}let me=await o.do("block",{who:R.owner});if(!me.ok)return E(f(me));x("again")},!0)),T.append(U),C.append(T)}C.append(d("h3","",r.switches));let S=(R,T,k)=>{let U=v("",async()=>{let Q=await o.do("flag",{name:R,on:!k});if(!Q.ok)return E(f(Q));k=!k,O()},!0),O=()=>{U.textContent=`${T}：${k?r.isOn:r.isOff}`,U.setAttribute("aria-pressed",String(k))};return O(),U},L=d("div","places");L.append(S("writing",r.swWriting,z.cfg.writing),S("building",r.swBuilding,z.cfg.building),S("road.grove",r.swGrove,z.roads.grove)),C.append(L)});if(M==="again")return l.queue();if(M&&M.code)return l.pending=M,l.land({...M,look:!0})},l.at=M=>({wish:[["wish",r.goWish,()=>l.board("wish")]],swap:[["swap",r.goSwap,()=>l.board("swap")]],ferry:[["ferry",r.goFerry,l.ferry]],back:[["back",r.goBack,l.back],...l.visiting&&!l.visiting.look?[["rep",r.report,l.reportIsle,!0]]:[],...l.visiting?.look?[["q",r.queueTitle,l.queue,!0]]:[]],work:[["work",r.goWork,l.work]],plan:[["plan",r.goPlan,()=>l.board("plan")]],light:l.closed()?[]:[["light",r.goLight,l.light]]})[M]||[],l}var $s=(n,e,t)=>Math.hypot(n.x-e[0],n.z-e[1])<t,Vd=(n,e)=>n.replace(/\{(\w+)\}/g,(t,i)=>i in e?e[i]:t),ot=null,wi=null;var Ix=()=>{let n=/^#p=([\w-]{4,11000})$/.exec(location.hash);return n?(history.replaceState(null,"",location.pathname+location.search),n[1]):null},Lx=n=>`${location.origin}/#p=${n}`;async function Hd(n){let{Q:e,X:t,We:i}=n,s=i.gate,r=e.lines;r.replaceChildren();let a=(o,c)=>{let l=n.el("p",o,c);r.append(l),l.getBoundingClientRect(),l.classList.add("in")};for(a("",s.subtitle),a("small",t.isStatic?s.duration:i.world.duration),t.isStatic&&!n.wasText()&&i.ui.noWebgl.forEach(o=>a("small in",o.text));;){let o=await e.ask([{id:"sound",label:s.enterWithSound},{id:"silent",label:s.enterSilent,plain:!0},{id:"about",label:i.ui.about,plain:!0}],{delay:.6,note:wi?i.world.visitNote:s.soundNote});if(o==="about"){if(await n.about(),n.X!==t)return;continue}n.entered=!0,n.sound("gate",5),n.ip(o==="sound");return}}async function Gd(n){let{X:e,Q:t,We:i}=n,s=i.world,r=document.body;if(n.id("skip").hidden=!0,ot??(ot=Cd()),wi??(wi=Ix()),e.isStatic){t.scene("gate",i.gate.title,i.gate.alt),n.entered||await Hd(n);return}let a=n.entered;n.kind!=="world"&&(await t.veil(!0),t.clear(),await n.bi("world"));let o=n.W;if(t.scene("gate",s.title,s.alt),a)e.place(o.cams.far),n.sound("gate",5);else if(e.place(o.cams.far),n.motes("gate",4),await t.veil(!1).catch(()=>{}),await Hd(n),n.X!==e)return;if(!o.ready){let u=setTimeout(()=>t.say([{text:s.waiting,hold:60}],{stay:!0}).catch(()=>{}),500);try{await n.guard(o.open())}catch(d){if(d&&"to"in d)throw d;clearTimeout(u),console.warn(d);return}clearTimeout(u)}a&&await t.veil(!1).catch(()=>{}),n.motes("none",3),t.scene("world",s.title,s.alt);let c=o.control,l=n.id("map");l.textContent=s.map,l.hidden=!1,r.classList.add("roam");let h=Dx(n,o,c);l.onclick=()=>h.map();try{return await n.guard(h.run(a))}finally{h.end(),l.hidden=!0,l.onclick=null,r.classList.remove("roam","building","sitting"),c.off()}}function Dx(n,e,t){let{X:i,Q:s,We:r}=n,a=r.world,o=e.data,c=e.core,l=e.yards.mine,h=e.yards.guest,u,d=0,f=null,m="",v="walk",g=!1,p=0,_=null,b=!1,y=!0,D=0,P=null,M=()=>Rd(ot),C=()=>ot.stones.includes(Dc()),w=(X,se)=>{let ue=++p;return s.say(X,{delay:.3,...se}).catch(()=>{}).then(()=>ue===p)},x=(X,se=4)=>w((Array.isArray(X)?X:[X]).map(ue=>({text:ue,hold:se}))),E=X=>{let se=X.map(G=>G[0]+G[1]).join("|");if(se===m)return;m=se;let ue=document.activeElement,F=s.acts.contains(ue);s.acts.replaceChildren(...X.map(([G,B,V,ee])=>{let re=s.button({label:B,plain:ee});return re.dataset.id=G,re.addEventListener("click",()=>{b||V()}),re})),F&&s.acts.firstChild&&s.acts.firstChild.focus({preventScroll:!0})},z=()=>Object.values(e.yards).find(X=>t.x>X.ox-1.5&&t.x<X.ox+25.5&&t.z>X.oz-1.5&&t.z<X.oz+28),S=()=>u("temple");function L(){if(b||v!=="walk"||g)return;let X=e.district(t.x,t.z);document.body.classList.toggle("near-help",!!X&&(X.id==="night"||X.id==="grove"&&X.state==="open")),X!==f&&Date.now()>D&&(f=X,X&&R(X));let se=[];for(let G of o.districts)if(G.state==="open"&&G.lamp!==void 0&&!e.lampLit[G.lamp]){let B=e.lampAt(G.lamp);B&&Math.hypot(t.x-B[0],t.z-B[2])<4.5?se.push(["lamp"+G.lamp,a.light,()=>T(G)]):$s(t,G.at,G.r*.75)&&T(G)}Math.abs(t.x)<7&&t.z>5&&t.z<16&&se.push(["temple",a.enterTemple,S]);let ue=z();ue===l&&se.push(["build",l.core.count?a.buildMore:a.build,()=>Se()],...l.core.count?[["share",a.share,$e,!0]]:[],["ai",a.ai,()=>Ce(),!0]),ue===h&&h.core.count&&se.push(ot.guest?["bye",a.guestBye,()=>{ot.guest="",wi=null,h.core.clear(),h.core.nav(),h.redraw(),M(),x(a.guestGone)},!0]:["keep",a.guestKeep,()=>{ot.guest=h.core.save(),M(),x(a.guestKept)}]),$s(t,[0,60.5],6)&&!n.me.care&&!(P.world&&P.world.roads.grove.open)&&se.push(C()?null:["stone",a.stone,k]),$s(t,[0,60.5],6)&&P.on&&se.push(["news",r.town.goNews,P.news,!0]);for(let G of o.spots)if($s(t,G.at,G.r)){let B=o.districts.find(V=>({plan:"council",light:"grove",work:"workshop"})[G.id]===V.id);(!B||B.state==="open")&&se.push(...P.at(G.id))}o.districts.find(G=>G.id==="night")&&$s(t,[44.5,7.5],11)&&se.push(["sit",a.sit,O]),X&&X.state!=="open"&&$s(t,X.at,X.r)&&se.push(["why",a.why,()=>U(X)]),E(se.filter(Boolean))}function R(X){let se=a.districts[X.id];if(!se)return;if(X.state!=="open"){x([se.name,se.closed],4);return}if(e.closed(X))return;let ue=!ot.seen.includes(X.id);ue&&(ot.seen.push(X.id),M()),!(X.id==="temple"&&!ue)&&(w([{text:se.name,hold:ue?2:1.6,big:!0,keep:ue},...ue?[{text:se.hint,hold:5}]:[]]),X.id==="sound"&&n.cue("bell"))}function T(X){e.lightLamp(X.lamp),ot.lamps.includes(X.lamp)||ot.lamps.push(X.lamp),M(),n.cue("light"),f=null,D=Date.now()+4600/s.speed,x([a.lit],3)}async function k(){let X=Dc();if(ot.stones.includes(X))return;ot.stones.push(X),M();let se=await P.stone();if(b)return;n.cue("wood");let ue={v:1.1};i.tween(.8,F=>e.setStones(o.stones|0,se?[X]:ot.stones,ue.v*(1-F)*(1-F))),x(se?ot.stones.length===1?a.stoneFirst:a.stoneAgain:a.stoneAlone,5)}function U(X){let se=a.districts[X.id];s.open((ue,F,G)=>{s.heading(ue,se.name),se.about.forEach(V=>ue.append(n.el("p","",V)));let B=s.button({label:a.close});return B.addEventListener("click",()=>G("ok")),F.append(B),B})}async function O(){if(_)return;v="still",e.nightTo=1;let X=o.districts.find(re=>re.id==="night");e.closed(X)&&e.lightLamp(X.lamp);for(let re of[X.lamp])ot.lamps.includes(re)||ot.lamps.push(re);ot.seen.includes("night")||ot.seen.push("night"),M(),t.sit([44.6,c.stand(43.6,8.2)+1.24,7.9,1.45,-.05]),n.sound("silence",6),document.body.classList.add("sitting"),E([["up",a.standUp,Q,!0]]),s.quiet(!0);let se=_={on:!0},ue=r.islands.heal.breath,F=s.lines;if(await w(a.nightLines,{delay:1.5}),!se.on)return;F.replaceChildren();let G=n.el("p","in","");G.id="breath",F.append(G);let B="",V=[47.6,1,5.6],ee=()=>{if(!se.on)return;let re=Date.now()/1e3%12,Z=re<4?re/4:re<6?1:1-(re-6)/6,W=Z*Z*(3-2*Z),te=re<4?ue.in:re<6?ue.hold:ue.out;te!==B&&(B=te,G.textContent=te),e.glowAt([[V[0],V[1],V[2],.25+2.6*W]]),requestAnimationFrame(ee)};ee()}function Q(){_&&(_.on=!1,_=null,e.nightTo=0,e.glowAt([]),s.quiet(!1),s.clear(),m="",document.body.classList.remove("sitting"),t.put(44.6,11,Math.PI*.9),t.sit(null),v="walk",n.sound("gate",6),f=e.district(t.x,t.z),x(a.nightAfter))}let oe=[86,83,81,78,76,74,71,69,66,64,62,57],me=e.ring;function Te(){if(!me||b||Math.hypot(t.x-me.center[0],t.z-me.center[1])>34)return;let X=Date.now()/1e3%12,se=Math.floor(X);if(se!==me.beat){me.beat=se;let ue=me.list[se];if(ue.on){ue.hit=1;let F=Math.atan2(ue.at[0]-t.x,-(ue.at[2]-t.z))-t.yaw,G=Math.hypot(ue.at[0]-t.x,ue.at[2]-t.z);n.audio.note(oe[se],Math.min(.9,6/(G+5)),Math.sin(F)*.7)}}}function J(X){let se=me.list[X];se.on=!se.on,se.hit=se.on?1:0,se.on&&n.audio.note(oe[X],.8,0),ot.ring=me.list.reduce((ue,F,G)=>ue|(F.on?1<<G:0),0),M()}let fe=An.slab,we=0,ye=[],Pe=null,de=!1;function Se(){let X=o.districts.find(Z=>Z.id==="yard");e.closed(X)&&T(X),v="build",t.stop(),m="",s.clear(),document.body.classList.add("building"),t.build([l.ox+12,.6,l.oz+12,.45]),ye=[],de=!1,l.lod&&l.redraw(0),Pe=n.id("tray"),Pe.replaceChildren(),Pe.hidden=!1;let se=n.el("div","parts"),ue=n.el("div","tools"),F=e.thumbs();se.setAttribute("role","radiogroup"),se.setAttribute("aria-label",a.partsLabel),Cr.forEach((Z,W)=>{let te=n.el("button","part");te.type="button",te.setAttribute("role","radio"),te.dataset.part=W,te.append(F[W],n.el("span","",Z)),te.addEventListener("click",()=>{fe=W,de=!1,re()}),se.append(te)});let G=(Z,W,te)=>{let Ae=s.button({label:W,plain:!0});return Ae.dataset.id=Z,Ae.addEventListener("click",te),ue.append(Ae),Ae};G("turn",a.turn,()=>{we=we+1&3,de=!1,re(),be(a.turned)});let B=G("remove",a.remove,()=>{de=!de,e.ghost(null),re(),be(de?a.removeOn:a.removeOff)}),V=G("undo",a.undo,()=>{let Z=ye.pop();Z!==void 0&&(Z?l.core.load(Z):l.core.clear(),Xe())});G("done",a.done,De).classList.remove("plain");let re=()=>{se.querySelectorAll(".part").forEach((Z,W)=>Z.setAttribute("aria-checked",String(!de&&W===fe))),B.setAttribute("aria-pressed",String(de)),V.disabled=!ye.length};Pe.mark=re,Pe.append(se,ue),re(),w([{text:l.core.count?a.buildAgain:a.buildFirst,hold:6}]),t.onHover=(Z,W)=>{if(de)return e.ghost(null);let te=q(Z,W);if(!te)return e.ghost(null);let[Ae,H]=Fe(fe),pe=Math.min(24-Ae,Math.max(0,te.x-(Ae>>1))),j=Math.min(24-H,Math.max(0,te.z-(H>>1)));e.ghost(fe,we,[l.ox+pe+Ae/2,l.oy+te.y/4,l.oz+j+H/2])}}let Ue=0,be=X=>{clearTimeout(Ue),s.lines.replaceChildren();let se=n.el("p","small in",X);s.lines.append(se),Ue=setTimeout(()=>se.remove(),2200)},Fe=X=>{let se=c.def(X);return we&1?[se.d,se.w]:[se.w,se.d]},q=(X,se)=>{let ue=t.dir(X,se),F=i.cam.position;return l.core.pick([F.x,F.y,F.z],[ue.x,ue.y,ue.z])};function Xe(){l.redraw(0),ot.mine=l.core.count?l.core.save():"",M()||be(a.noStore),Pe&&Pe.mark&&Pe.mark()}function Ve(X,se){let ue=q(X,se);if(!ue)return;let F=l.core.count?l.core.save():"";if(de){if(ue.part<0)return;l.core.take(ue.part),n.cue("step")}else{let G=l.core.put(fe,ue.x,ue.z,ue.y,we);if(G===-2)return be(a.full);if(G<0)return be(a.noRoom);n.cue("wood"),(fe===An.lamp||fe===An.lantern)&&n.cue("light")}ye.push(F),ye.length>60&&ye.shift(),e.ghost(null),Xe()}function De(){document.body.classList.remove("building"),Pe.hidden=!0,Pe.replaceChildren(),e.ghost(null),t.onHover=null,l.core.nav(),e.shade.start();let X=[l.ox+12,l.oz+25.2];t.put(X[0],X[1],0),t.build(null),v="walk",m="",s.clear(),l.core.count&&x(a.built,5)}function Ce(X){s.open((se,ue,F)=>{s.heading(se,a.aiTitle),a.aiLines.forEach(te=>se.append(n.el("p","",te)));let G=(te,Ae,H,pe)=>{let j="ai-"+te,ae=n.el("label","lab",Ae),ge=n.el("textarea","code "+te);return ae.htmlFor=ge.id=j,ge.rows=H,ge.maxLength=pe,ge.autocomplete="off",ge.spellcheck=!1,se.append(ae,ge),ge},B=G("wish",a.aiWish,2,200);B.placeholder=a.aiExample,typeof X=="string"&&(B.value=X);let V=s.button({label:a.aiCopy});se.append(V);let ee=G("back",a.aiBack,4,2e5),re=n.el("p","note",a.aiSafe);re.setAttribute("role","status"),se.append(re),V.addEventListener("click",async()=>{let te=Id(c,B.value.trim());try{await navigator.clipboard.writeText(te),re.textContent=a.aiCopied}catch{ee.value=te,ee.focus(),ee.select(),re.textContent=a.copyHand}});let Z=s.button({label:l.core.count?a.aiReplace:a.aiGo});Z.addEventListener("click",()=>{let te=Ld(ee.value);if(!te||!te.list.length){re.textContent=a.aiBad,ee.focus();return}let Ae=l.core.count?l.core.save():"",H=Dd(l.core,te.list)+te.bad;F("ok"),Se(),ye.push(Ae),Xe(),w([{text:Vd(H?a.aiSome:a.aiDone,{n:l.core.count,m:H}),hold:7}])}),ue.append(Z);let W=s.button({label:a.close});return W.addEventListener("click",()=>F("ok")),ue.append(W),B})}function $e(){let X=l.core.save(),se=Lx(X);s.open((ue,F,G)=>{s.heading(ue,a.shareTitle),a.shareLines.forEach(Z=>ue.append(n.el("p","",Z)));let B=n.el("textarea","code");B.readOnly=!0,B.rows=3,B.value=se,B.setAttribute("aria-label",a.linkLabel),ue.append(B);let V=n.el("p","note",Vd(a.linkSize,{n:l.core.count,k:X.length}));V.setAttribute("role","status"),ue.append(V,n.el("h3","",a.giveTitle)),a.giveLines.forEach(Z=>ue.append(n.el("p","",Z)));let ee=s.button({label:a.copyLink});if(ee.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(se),V.textContent=a.copied}catch{B.focus(),B.select(),V.textContent=a.copyHand}}),F.append(ee),navigator.share){let Z=s.button({label:a.sendLink});Z.addEventListener("click",()=>navigator.share({title:a.shareName,url:se}).catch(()=>{})),F.append(Z)}if(!n.me.care){let Z=s.button({label:a.give});Z.addEventListener("click",()=>{G("ok"),P.publish(X,l.core.count)}),F.append(Z)}let re=s.button({label:a.close});return re.addEventListener("click",()=>G("ok")),F.append(re),ee})}let Le=!1;async function N(X){Le||(Le=!0,y=!1,_&&Q(),v==="build"&&De(),g=!0,t.stop(),await s.veil(!0,"#14120e").catch(()=>{}),s.clear(),m="",t.put(...X),t.sit(null),i.step(.02),e.update(0,i.time,i),await s.veil(!1).catch(()=>{}),Le=g=!1,f=null)}let A={temple:[0,14,0],bridge:[.4,43,Math.PI],yard:[-31,16,-1.5],night:[37,14.5,1.2],sound:[42,-47,0],workshop:[-46,-51,0],council:[0,-77,0],grove:[0,84,Math.PI],ferry:[23.5,47.5,Math.PI]};P=Bd(n,e,{travel:N,say:x,stones:()=>e.setStones(o.stones|0,[]),build:async X=>{await N([l.ox+12,l.oz+25.2,0]),Ce(X)}});async function ne(){if(Le)return;let X=await zd(n,e,{ctl:t,memo:ot,place:A,t:a});X==="wipe"?(ot=Pd(),l.core.clear(),l.core.nav(),l.redraw(),ot.lamps=[],me&&me.list.forEach(se=>se.on=!1),e.setStones(o.stones|0,[]),x(a.wiped)):X==="self"?P.self():A[X]&&N(A[X])}function xe(X,se){if(Le)return;if(v==="build")return Ve(X,se);if(v!=="walk")return;let ue=G=>{let B=i.project(G[0],G[1],G[2]);return B.front?Math.hypot(B.x-X,B.y-se):1e9};if(me&&Math.hypot(t.x-me.center[0],t.z-me.center[1])<15){let G=-1,B=46;if(me.list.forEach((V,ee)=>{let re=ue(V.at);re<B&&(B=re,G=ee)}),G>=0)return J(G)}for(let G of Object.values(e.yards))for(let B of G.chimes)if(Math.hypot(t.x-B[0],t.z-B[2])<9&&ue(B)<44)return n.audio.note([74,78,81,83,86][Math.abs(Math.round(B[0]*7+B[2]*3))%5],.8,0);for(let G of o.districts)if(G.lamp!==void 0&&!e.lampLit[G.lamp]&&G.state==="open"){let B=e.lampAt(G.lamp);if(ue(B)<44)return t.goTo(B[0]+(t.x>B[0]?1.4:-1.4),B[2],()=>T(G))}let F=t.aim(X,se);if(!F||F[2]>46){let G=t.dir(X,se),B=Math.hypot(G.x,G.z)||1;F=[t.x+G.x/B*24,t.z+G.z/B*24]}if(Math.abs(F[0])<3.4&&F[1]<8.6&&F[1]>-6&&t.z>0)return t.goTo(0,8.2,S);t.goTo(F[0],F[1])&&e.mark(...t.path.at(-1)||F)}function ve(){let X=n.el("p","fps"),se=i.r.getContext(),ue=se.getExtension("WEBGL_debug_renderer_info"),F=ue?String(se.getParameter(ue.UNMASKED_RENDERER_WEBGL)).replace(/^ANGLE \([^,]*, ?/,"").slice(0,48):"",G=0;document.body.append(X);let B=new Uint8Array(4),V=()=>{if(!e.shade.ready||e.shade.busy)return setTimeout(V,1e3);se.readPixels(0,0,1,1,se.RGBA,se.UNSIGNED_BYTE,B);let te=performance.now();e.shadeNow();let Ae=new Uint16Array(4);i.r.readRenderTargetPixels(e.shade.out,0,0,1,1,Ae),G=performance.now()-te};setTimeout(V,6e3);let ee=[],re=0,Z=0,W=te=>{if(b)return X.remove();if(re&&ee.push(te-re),re=te,te-Z>1e3&&ee.length>5){Z=te;let Ae=[...ee].sort((pe,j)=>pe-j),H=i.r.info.render;X.textContent=`每秒 ${(1e3/(ee.reduce((pe,j)=>pe+j,0)/ee.length)).toFixed(0)} 格｜最慢的 5% ${Ae[Math.floor(Ae.length*.95)].toFixed(0)} 毫秒｜解析度 ${i.r.getPixelRatio().toFixed(2)}｜${(H.triangles/1e3).toFixed(0)}k 面 ${H.calls} 次｜${F}｜天光 ${G?G.toFixed(0)+" 毫秒（"+e.shade.passes+" 個方向，"+e.shade.size+" 格見方）":"算中"}`,ee=[]}requestAnimationFrame(W)};requestAnimationFrame(W)}return{map:ne,end(){b=!0,document.body.classList.remove("near-help"),clearInterval(d),clearTimeout(Ue),_&&(_.on=!1),s.quiet(!1),e.nightTo=0,e.glowAt([]),e.ghost(null),t.onTap=t.onHover=t.onStep=null;let X=n.id("tray");X.hidden=!0,X.replaceChildren()},run(X){ot.lamps.forEach(G=>e.lightLamp(G,!0)),ot.mine&&l.core.load(ot.mine)>=0&&(l.core.nav(),l.redraw()),me&&me.list.forEach((G,B)=>G.on=!!(ot.ring>>B&1)),e.setStones(o.stones|0,ot.stones);let se=wi||ot.guest,ue=se?h.core.load(se):-1;ue>0&&(h.core.nav(),h.redraw()),t.put(0,X?13:27,X?Math.PI:0),t.pitch=.09,t.onStep=()=>n.cue("step"),t.onTap=xe,t.start(),P.load(),f=e.district(t.x,t.z),d=setInterval(()=>{L(),Te()},100);let F=[["temple",a.goTemple,()=>t.goTo(0,8.2,S)],["free",a.goFree,()=>{y=!1,g=!1,m="",s.acts.replaceChildren(),w(a.how.map(G=>({text:G,hold:5})))}],["night",a.goNight,async()=>{await N([44,11,0]),O()},!0]];if(wi&&ue>0)wi=null,g=!0,w([{text:a.visit,hold:8}],{stay:!0}),E([["see",a.visitGo,async()=>{let G=o.districts.find(B=>B.id==="yard");e.lightLamp(G.lamp,!0),ot.lamps.includes(G.lamp)||ot.lamps.push(G.lamp),ot.seen.includes("yard")||ot.seen.push("yard"),M(),await N([h.ox+12,h.oz+27,0]),f=e.district(t.x,t.z),x(a.visitHere,5)}],["later",a.goFree,()=>{g=!1,m=""},!0]]);else if(wi)wi=null,x(a.visitBad,5);else if(X)x(a.back,5);else{g=!0,w(a.lines,{stay:!0}),E(F);let G=setInterval(()=>{if(!y||b)return clearInterval(G);Math.hypot(t.x,t.z-27)>2.5&&(clearInterval(G),y=!1,g=!1)},200)}return new Promise(G=>{u=G})}}}var Ux={Vector2:nt,Vector3:Y,Vector4:dt},kx=()=>{},lh=()=>{},Nx=Object.defineProperty,Xt=(n,e)=>()=>(n&&(e=n(n=0)),e),Hr=(n,e)=>{for(var t in e)Nx(n,t,{get:e[t],enumerable:!0})};function Rt(n){return[n>>16&255,n>>8&255,n&255].map(e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)})}function ni(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Wd({x:n=0,y:e=0,z:t=0,ry:i=0,rx:s=0,rz:r=0,s:a=1,sx:o,sy:c,sz:l}={}){let h=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),m=Math.cos(r),v=Math.sin(r),g=o??a,p=c??a,_=l??a,b=h*m+u*f*v,y=-h*v+u*f*m,D=u*d,P=d*v,M=d*m,C=-f,w=-u*m+h*f*v,x=u*v+h*f*m,E=h*d;return[b*g,P*g,w*g,y*p,M*p,x*p,D*_,C*_,E*_,n,e,t]}function zx(n,e){let t=new Array(12);for(let i=0;i<4;i++){let s=e[i*3],r=e[i*3+1],a=e[i*3+2];for(let o=0;o<3;o++)t[i*3+o]=n[o]*s+n[3+o]*r+n[6+o]*a+(i===3?n[9+o]:0)}return t}var Me,Lt,Zi,Pn=Xt(()=>{Me=(n,e,t)=>n+(e-n)*t,Lt=(n,e,t)=>Math.max(e,Math.min(t,n)),Zi=class{constructor(){this.pos=[],this.nor=[],this.tint=[],this.idx=[],this.stack=[Wd()],this.m=this.stack[0],this.gloss=0}get count(){return this.pos.length/3}at(n,e){let t=this.m;return this.m=zx(t,Array.isArray(n)?n:Wd(n)),e(this),this.m=t,this}v(n,e,t,i,s,r,a,o=this.gloss){let c=this.m;this.pos.push(c[0]*n+c[3]*e+c[6]*t+c[9],c[1]*n+c[4]*e+c[7]*t+c[10],c[2]*n+c[5]*e+c[8]*t+c[11]);let l=c[4]*c[8]-c[7]*c[5],h=c[5]*c[6]-c[3]*c[8],u=c[3]*c[7]-c[4]*c[6],d=c[7]*c[2]-c[1]*c[8],f=c[0]*c[8]-c[6]*c[2],m=c[6]*c[1]-c[0]*c[7],v=c[1]*c[5]-c[4]*c[2],g=c[3]*c[2]-c[0]*c[5],p=c[0]*c[4]-c[3]*c[1],_=l*i+d*s+v*r,b=h*i+f*s+g*r,y=u*i+m*s+p*r,D=Math.hypot(_,b,y)||1;return this.nor.push(_/D,b/D,y/D),this.tint.push(a[0],a[1],a[2],o),this.pos.length/3-1}tri(n,e,t){let i=this.m;i[0]*(i[4]*i[8]-i[7]*i[5])-i[3]*(i[1]*i[8]-i[7]*i[2])+i[6]*(i[1]*i[5]-i[4]*i[2])<0?this.idx.push(n,t,e):this.idx.push(n,e,t)}quad(n,e,t,i,s,r=1e9,a){let o=(D,P)=>Math.hypot(D[0]-P[0],D[1]-P[1],D[2]-P[2]),c=Math.max(1,Math.ceil(Math.max(o(n,e),o(i,t))/r)),l=Math.max(1,Math.ceil(Math.max(o(n,i),o(e,t))/r)),h=t[0]-n[0],u=t[1]-n[1],d=t[2]-n[2],f=i[0]-e[0],m=i[1]-e[1],v=i[2]-e[2],g=u*v-d*m,p=d*f-h*v,_=h*m-u*f,b=Math.hypot(g,p,_)||1;g/=b,p/=b,_/=b;let y=this.count;for(let D=0;D<=l;D++)for(let P=0;P<=c;P++){let M=P/c,C=D/l,w=[0,1,2].map(x=>Me(Me(n[x],e[x],M),Me(i[x],t[x],M),C));this.v(w[0],w[1],w[2],g,p,_,s,a)}for(let D=0;D<l;D++)for(let P=0;P<c;P++){let M=y+D*(c+1)+P;this.tri(M,M+1,M+c+2),this.tri(M,M+c+2,M+c+1)}return this}box({x:n=0,y:e=0,z:t=0,w:i=1,h:s=1,d:r=1,col:a,seg:o=1e9,c=0,skip:l="",gloss:h}){let u=n-i/2,d=n+i/2,f=e,m=e+s,v=t-r/2,g=t+r/2,p=(M,C,w,x)=>this.quad(M,C,w,x,a,o,h);if(!c)return l.includes("f")||p([u,f,g],[d,f,g],[d,m,g],[u,m,g]),l.includes("b")||p([d,f,v],[u,f,v],[u,m,v],[d,m,v]),l.includes("r")||p([d,f,g],[d,f,v],[d,m,v],[d,m,g]),l.includes("l")||p([u,f,v],[u,f,g],[u,m,g],[u,m,v]),l.includes("t")||p([u,m,g],[d,m,g],[d,m,v],[u,m,v]),l.includes("d")||p([u,f,v],[d,f,v],[d,f,g],[u,f,g]),this;let _=[u,d],b=[f,m],y=[v,g],D=[-1,1];p([u+c,f+c,g],[d-c,f+c,g],[d-c,m-c,g],[u+c,m-c,g]),l.includes("b")||p([d-c,f+c,v],[u+c,f+c,v],[u+c,m-c,v],[d-c,m-c,v]),p([d,f+c,g-c],[d,f+c,v+c],[d,m-c,v+c],[d,m-c,g-c]),p([u,f+c,v+c],[u,f+c,g-c],[u,m-c,g-c],[u,m-c,v+c]),p([u+c,m,g-c],[d-c,m,g-c],[d-c,m,v+c],[u+c,m,v+c]),l.includes("d")||p([u+c,f,v+c],[d-c,f,v+c],[d-c,f,g-c],[u+c,f,g-c]);let P=(M,C,w,x,E)=>{let z=w[0]-M[0],S=w[1]-M[1],L=w[2]-M[2],R=x[0]-C[0],T=x[1]-C[1],k=x[2]-C[2];(S*k-L*T)*E[0]+(L*R-z*k)*E[1]+(z*T-S*R)*E[2]>=0?p(M,C,w,x):p(M,x,w,C)};for(let M=0;M<2;M++)for(let C=0;C<2;C++){let w=D[M],x=D[C];l.includes("d")&&C===0||P([u+c,b[C],y[M]-w*c],[d-c,b[C],y[M]-w*c],[d-c,b[C]-x*c,y[M]],[u+c,b[C]-x*c,y[M]],[0,x,w]),l.includes("d")&&C===0||P([_[M]-w*c,b[C],v+c],[_[M]-w*c,b[C],g-c],[_[M],b[C]-x*c,g-c],[_[M],b[C]-x*c,v+c],[w,x,0]),P([_[M],f+c,y[C]-x*c],[_[M],m-c,y[C]-x*c],[_[M]-w*c,m-c,y[C]],[_[M]-w*c,f+c,y[C]],[w,0,x])}return this}grid(n,e,t,i,{flip:s=!1,closeU:r=!1,gloss:a}={}){let o=[];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++)o.push(t(u/n,h/e));let c=(h,u)=>o[u*(n+1)+h],l=this.count;for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let d=c(r?(u-1+n)%n:Math.max(0,u-1),h),f=c(r?(u+1)%n:Math.min(n,u+1),h),m=c(u,Math.max(0,h-1)),v=c(u,Math.min(e,h+1)),g=f[0]-d[0],p=f[1]-d[1],_=f[2]-d[2],b=v[0]-m[0],y=v[1]-m[1],D=v[2]-m[2],P=p*D-_*y,M=_*b-g*D,C=g*y-p*b,w=Math.hypot(P,M,C);if(w<1e-9){let z=h===0?1:e-1,S=c(r?(u-1+n)%n:Math.max(0,u-1),z),L=c(r?(u+1)%n:Math.min(n,u+1),z),R=L[0]-S[0],T=L[1]-S[1],k=L[2]-S[2];P=T*D-k*y,M=k*b-R*D,C=R*y-T*b,w=Math.hypot(P,M,C)||1}let x=(s?-1:1)/w,E=c(u,h);this.v(E[0],E[1],E[2],P*x,M*x,C*x,typeof i=="function"?i(u/n,h/e,E):i,a)}for(let h=0;h<e;h++)for(let u=0;u<n;u++){let d=l+h*(n+1)+u;s?(this.tri(d,d+n+2,d+1),this.tri(d,d+n+1,d+n+2)):(this.tri(d,d+1,d+n+2),this.tri(d,d+n+2,d+n+1))}return this}lathe({x:n=0,y:e=0,z:t=0,prof:i,n:s=16,col:r,gloss:a,hard:o=!1,phase:c=0}){let l=(u,d)=>this.grid(s,1,(f,m)=>{let v=-f*Math.PI*2+c,g=Me(u[0],d[0],m);return[n+Math.cos(v)*g,e+Me(u[1],d[1],m),t+Math.sin(v)*g]},r,{closeU:!0,gloss:a});if(o){for(let u=0;u<i.length-1;u++)l(i[u],i[u+1]);return this}let h=i.length-1;return this.grid(s,h,(u,d)=>{let f=Math.min(h,Math.round(d*h)),m=-u*Math.PI*2+c;return[n+Math.cos(m)*i[f][0],e+i[f][1],t+Math.sin(m)*i[f][0]]},r,{closeU:!0,gloss:a})}prism({x:n=0,y:e=0,z:t=0,r0:i,r1:s=i,h:r,n:a=8,col:o,seg:c=1e9,gloss:l,cap:h=!0,phase:u=Math.PI/8}){for(let d=0;d<a;d++){let f=-(d/a)*Math.PI*2+u,m=-((d+1)/a)*Math.PI*2+u;this.quad([n+Math.cos(f)*i,e,t+Math.sin(f)*i],[n+Math.cos(m)*i,e,t+Math.sin(m)*i],[n+Math.cos(m)*s,e+r,t+Math.sin(m)*s],[n+Math.cos(f)*s,e+r,t+Math.sin(f)*s],o,c,l),h&&this.quad([n,e+r,t],[n+Math.cos(f)*s,e+r,t+Math.sin(f)*s],[n+Math.cos((f+m)/2)*s*Math.cos(Math.PI/a),e+r,t+Math.sin((f+m)/2)*s*Math.cos(Math.PI/a)],[n+Math.cos(m)*s,e+r,t+Math.sin(m)*s],o,1e9,l)}return this}ball({x:n=0,y:e=0,z:t=0,r:i=1,sx:s=1,sy:r=1,sz:a=1,nu:o=12,nv:c=8,col:l,gloss:h,bump:u}){return this.grid(o,c,(d,f)=>{let m=-d*Math.PI*2,v=(f-.5)*Math.PI,g=u?1+u(d,f):1;return[n+Math.cos(m)*Math.cos(v)*i*s*g,e+Math.sin(v)*i*r*g,t+Math.sin(m)*Math.cos(v)*i*a*g]},l,{closeU:!0,gloss:h})}sweep(n,e,t,{side:i=[0,0,1],cap:s=!0,gloss:r}={}){let a=[];for(let l=0;l<=n;l++)a.push(e(l/n));let o=(l,h,u)=>[l.p[0]+i[0]*l.w*h,l.p[1]+i[1]*l.w*h+(l.up?l.up[1]:1)*l.h*u,l.p[2]+i[2]*l.w*h+(l.up?l.up[2]:0)*l.h*u].map((d,f)=>d+(l.up&&f===0?l.up[0]*l.h*u:0)),c=(l,h,u,d)=>this.grid(n,1,(f,m)=>{let v=a[Math.round(f*n)];return o(v,m?u:l,m?d:h)},t,{gloss:r});if(c(.5,0,.5,1),c(.5,1,-.5,1),c(-.5,1,-.5,0),c(-.5,0,.5,0),s){let l=(h,u)=>{let d=[o(h,.5,0),o(h,-.5,0),o(h,-.5,1),o(h,.5,1)];u&&d.reverse(),this.quad(...d,t,1e9,r)};l(a[0],!0),l(a[n],!1)}return this}tube(n,e,t,i,s,r){let a=[];for(let d=0;d<=n;d++)a.push(t(d/n));let o=a.map((d,f)=>{let m=a[Math.max(0,f-1)],v=a[Math.min(n,f+1)],g=[v[0]-m[0],v[1]-m[1],v[2]-m[2]],p=Math.hypot(...g)||1;return g.map(_=>_/p)}),c=(d,f)=>[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],l=d=>{let f=Math.hypot(...d)||1;return d.map(m=>m/f)},h=l(c(o[0],Math.abs(o[0][1])>.9?[1,0,0]:[0,1,0])),u=o.map(d=>{let f=h[0]*d[0]+h[1]*d[1]+h[2]*d[2];return h=l(h.map((m,v)=>m-f*d[v])),[h,c(d,h)]});return this.grid(e,n,(d,f)=>{let m=Math.round(f*n),v=d*Math.PI*2,g=i(f,d),[p,_]=u[m];return[0,1,2].map(b=>a[m][b]+(p[b]*Math.cos(v)+_[b]*Math.sin(v))*g)},s,{closeU:!0,gloss:r})}slab({pts:n,z0:e,z1:t,col:i,seg:s=1e9,center:r,gloss:a}){let o=n.length,c=r||[n.reduce((l,h)=>l+h[0],0)/o,n.reduce((l,h)=>l+h[1],0)/o];for(let l=0;l<o;l++){let h=n[l],u=n[(l+1)%o],d=[(h[0]+u[0])/2,(h[1]+u[1])/2];this.quad([c[0],c[1],t],[h[0],h[1],t],[d[0],d[1],t],[u[0],u[1],t],i,1e9,a),this.quad([c[0],c[1],e],[u[0],u[1],e],[d[0],d[1],e],[h[0],h[1],e],i,1e9,a),this.quad([h[0],h[1],t],[h[0],h[1],e],[u[0],u[1],e],[u[0],u[1],t],i,s,a)}return this}}});function ch(n,e,t=0){let i=(e-n.cx)/n.w,s=Math.pow(Math.min(1.2,Math.abs(i)),2.5);return n.only&&Math.sign(i)!==n.only&&(s*=.35),n.lift*s*Me(1,.38,t)}function It(n,e,t){let i=1.38*t-.38*t*t;return n.ridgeY+(n.eaveY-n.ridgeY)*i+ch(n,e,t)}function Kc(n,e,t){let i=n.cx+e*(n.w+n.tail*t),s=n.ridgeY+n.lift,r=2.5*n.lift/n.w;return{x:i,y:s+r*n.tail*t+.62*n.tail*t*t,h:Me(.5,.035,Math.pow(t,.8)),split:.17*Math.pow(t,1.6)}}var Be,je,Br,Vt,Cn,Rn,Qt,gs=Xt(()=>{Pn(),Be={granite:Rt(12169380),graniteDark:Rt(9800832),wall:Rt(11314071),pave:Rt(9406332),paveDark:Rt(8222059),tile:Rt(7300444),tileWarm:Rt(8218198),tileUnder:Rt(4932669),ridge:Rt(11576984),ridgeTrim:Rt(9273717),wood:Rt(7034182),woodDark:Rt(4404524),red:Rt(7615274),redDark:Rt(5514527),gold:Rt(12031578),plaque:Rt(3024417),bronze:Rt(8220510),ash:Rt(12104102),paper:Rt(13220256),brick:Rt(9730410)},je={base:.9,baseFront:4.4,baseBack:-4.2,baseHalf:9.4,steps:6,tread:.36,stepHalf:3,colZ:3.2,colC:2.35,colS:[5.7,8.5],colH:4.35,colHs:3.6,doorHalf:1.35,doorH:3.35,wallZ:0},Br={gate:[{id:"c",cx:0,w:3.45,ridgeY:8.35,eaveY:6,zr:-.2,ze:5,zb:-5.4,lift:.95,tail:1.35},{id:"l",cx:-6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:-1},{id:"r",cx:6.35,w:3.35,ridgeY:7.25,eaveY:5.1,zr:-.2,ze:4.7,zb:-5.1,lift:.75,tail:1.2,only:1}],hallLow:[{id:"hl",cx:0,w:10.2,ridgeY:9.4,eaveY:6.3,zr:-34.5,ze:-26.4,zb:-44,lift:.9,tail:0,noRidge:!0}],hall:[{id:"h",cx:0,w:7.6,ridgeY:12.6,eaveY:9.6,zr:-34.5,ze:-28.6,zb:-41,lift:1.35,tail:1.7}]},Vt=(n,e,t=!1)=>Me(n.zr,t?n.zb:n.ze,e),Cn={x:0,y:.35,z:-13.5},Rn={y:.35,x:9.6},Qt={base:1.35,front:-25.6,colZ:-27.6,half:10.4}});function Fx(n,e,{pitch:t=.27,tiles:i=15,r:s=.088,rows:r=!0,back:a=!0,rafters:o=!0,seed:c=7}={}){let l=ni(c),h=e.cx-e.w,u=e.cx+e.w,d=u-h,f=Math.max(8,Math.round(d/.55));n.grid(f,9,(v,g)=>{let p=Me(h,u,v),_=1-g;return[p,It(e,p,_),Vt(e,_)]},Be.tileUnder,{flip:!0}),n.grid(f,9,(v,g)=>{let p=Me(h,u,v),_=g;return[p,It(e,p,_)-.16,Vt(e,_)]},Be.wood,{flip:!0}),a&&(n.grid(f,6,(v,g)=>{let p=Me(h,u,v),_=g;return[p,It(e,p,_),Vt(e,_,!0)]},Be.tile,{flip:!0}),n.grid(f,6,(v,g)=>{let p=Me(h,u,v),_=1-g;return[p,It(e,p,_)-.16,Vt(e,_,!0)]},Be.wood,{flip:!0}));let m=(v,g)=>n.grid(f,1,(p,_)=>{let b=Me(h,u,p);return[b,It(e,b,1)-.27+_*.27,v]},Be.redDark,{flip:g<0});if(m(e.ze+.005,1),a&&m(e.zb-.005,-1),r){let v=Math.round(d/t),g=5;for(let p=0;p<=v;p++){let _=Lt(h+p/v*d,h+.05,u-.05),b=Jc(Be.tile,Be.tileWarm,l()*.7),y=n.count,D=i;for(let x=0;x<D;x++){let E=wn(b,.9+l()*.2);for(let z=0;z<2;z++){let S=Me(x/D,(x+1)/D,z),L=s*(z?1.06:.9),R=It(e,_,S),T=Vt(e,S),k=It(e,_,Math.min(1,S+.01)),U=It(e,_,Math.max(0,S-.01)),O=Vt(e,Math.min(1,S+.01))-Vt(e,Math.max(0,S-.01)),Q=k-U,oe=Math.hypot(Q,O)||1,me=Math.abs(O)/oe,Te=-Q/oe*Math.sign(O||1);for(let J=0;J<g;J++){let fe=Math.PI*(1-J/(g-1)),we=Math.cos(fe),ye=Math.sin(fe);n.v(_+we*L,R+ye*L*me+.005,T+ye*L*Te,we,ye*me,ye*Te,E)}}}for(let x=0;x<D*2-1;x++)for(let E=0;E<g-1;E++){let z=y+x*g+E;n.tri(z,z+g,z+g+1),n.tri(z,z+g+1,z+1)}let P=It(e,_,1)+.012,M=e.ze+.03,C=wn(Jc(Be.tileWarm,Be.ridge,.25),.95+l()*.1),w=n.v(_,P,M,0,0,1,C);for(let x=0;x<=8;x++){let E=x/8*Math.PI*2;n.v(_+Math.cos(E)*s*1.02,P+Math.sin(E)*s*1.02,M,0,0,1,wn(C,.8))}for(let x=0;x<8;x++)n.tri(w,w+1+x,w+2+x);if(p<v){let x=_+d/v/2,E=d/v/2-.05,z=It(e,x,1)+.02,S=n.v(x-E,z,M-.01,0,0,1,Be.tileWarm),L=n.v(x,z-.15,M-.01,0,0,1,Be.tileWarm),R=n.v(x+E,z,M-.01,0,0,1,Be.tileWarm);n.tri(S,L,R)}}}if(o){let v=Math.round(d/.42);for(let g=0;g<=v;g++){let p=Lt(h+g/v*d,h+.06,u-.06);n.sweep(5,_=>{let b=Me(.42,.985,_);return{p:[p,It(e,p,b)-.27,Vt(e,b)],w:.09,h:.12}},Be.wood,{side:[-1,0,0]})}}}function Ox(n,e,{body:t=.52,w:i=.3}={}){let s=e.cx-e.w,r=e.cx+e.w,a=h=>e.ridgeY+ch(e,h,0)-.05,o=e.only?[e.only]:[-1,1],c=26;n.sweep(c,h=>{let u=Me(s,r,h);return{p:[u,a(u),e.zr],w:i+.12,h:.12}},Be.ridgeTrim),n.sweep(c,h=>{let u=Me(s,r,h);return{p:[u,a(u)+.12,e.zr],w:i,h:t-.2}},Be.ridge),n.sweep(c,h=>{let u=Me(s,r,h);return{p:[u,a(u)+t-.09,e.zr],w:i+.14,h:.1}},Be.ridgeTrim);let l=Math.max(5,Math.round(e.w*1.6));for(let h=0;h<l;h++){let u=Me(s+.25,r-.25,(h+.12)/l),d=Me(s+.25,r-.25,(h+.88)/l);n.sweep(3,f=>{let m=Me(u,d,f);return{p:[m,a(m)+.19,e.zr+i/2],w:.05,h:t-.36}},wn(Be.graniteDark,.86))}for(let h of o)for(let u of[-1,1]){let d=m=>{let v=h>0?m:1-m,g=Kc(e,h,v);return{p:[g.x,g.y-.05+(t-g.h)*(1-v)*0,e.zr+u*(.07+g.split)],w:Me(i*.5,.035,v),h:Me(t,.05,Math.pow(v,.75))}};n.sweep(14,d,Be.ridge);let f=m=>{let v=h>0?m:1-m,g=Kc(e,h,v),p=Me(t,.05,Math.pow(v,.75));return{p:[g.x,g.y-.05+p,e.zr+u*(.07+g.split)],w:Me(i*.6,.05,v),h:Me(.08,.03,v)}};n.sweep(14,f,Be.ridgeTrim)}for(let h of e.only?[e.only]:[-1,1]){let u=e.cx+h*(e.w-.12);n.sweep(14,v=>{let g=Me(0,.72,v);return{p:[u,It(e,u,g)+.02,Vt(e,g)],w:.26,h:.3}},Be.ridge,{side:[-1,0,0]}),n.sweep(14,v=>{let g=Me(0,.74,v);return{p:[u,It(e,u,g)+.32,Vt(e,g)],w:.34,h:.07}},Be.ridgeTrim,{side:[-1,0,0]});let d=.74,f=It(e,u,d),m=Vt(e,d);n.box({x:u,y:f+.02,z:m+.16,w:.5,h:.42,d:.34,c:.04,col:Be.ridge}),n.box({x:u,y:f+.44,z:m+.16,w:.6,h:.07,d:.44,col:Be.ridgeTrim}),n.sweep(8,v=>{let g=Me(.9,0,v);return{p:[u,It(e,u,g)+.02,Vt(e,g,!0)],w:.26,h:.32}},Be.ridge,{side:[-1,0,0]})}}function Bx(n,e,t,i,s,r,a=Be.granite){n.box({x:e,y:i,z:t,w:r*2+.28,h:.12,d:r*2+.28,c:.03,col:Be.graniteDark}),n.lathe({x:e,y:i+.12,z:t,n:14,col:Be.granite,prof:[[r*1.2,0],[r*1.5,.1],[r*1.5,.19],[r*1.15,.28]]}),n.grid(14,8,(o,c)=>{let l=-o*Math.PI*2;return[e+Math.cos(l)*r,i+.4+c*(s-.4),t+Math.sin(l)*r]},a,{closeU:!0})}function Vx(n,{x:e=0,y:t=0,z:i=0,s=1,seed:r=3,col:a=Be.wood,spread:o=1}={}){let c=ni(r),l=[],h=(u,d,f,m,v)=>{let g=[(c()-.5)*.9,.25+c()*.3,(c()-.5)*.9],p=D=>[u[0]+(d[0]*D+g[0]*D*D*.5)*f,u[1]+(d[1]*D+g[1]*D*D*.35)*f,u[2]+(d[2]*D+g[2]*D*D*.5)*f];n.tube(v>1?7:4,v>1?9:5,p,D=>m*(D>.99?.05:Me(1,v?.5:.22,D))*(1+.08*Math.sin(D*9+m*40)),a);let _=p(1);if(v===0){l.push(_);return}v===1&&l.push(p(.55));let b=v>2?4:3,y=c()*6.28;for(let D=0;D<b;D++){let P=y+D/b*6.28+c()*.7,M=.25+c()*.55;h(p(.72+.28*(D/b)),[Math.cos(P)*.95*o,M,Math.sin(P)*.95*o],f*(.62+c()*.16),m*.56,v-1)}};return n.at({x:e,y:t,z:i,s},()=>{for(let u=0;u<7;u++){let d=u/7*6.28+c();n.tube(5,7,f=>[Math.cos(d)*(.22+.85*f*f),.7*(1-f)*(1-f)+.02,Math.sin(d)*(.22+.85*f*f)],f=>Me(.2,.05,f),a)}n.tube(8,14,u=>[.16*Math.sin(u*2.4),u*1.9,.1*Math.sin(u*3)],(u,d)=>Me(.46,.33,u)*(1+.14*Math.sin(d*6.283*5+u*2)),a);for(let u=0;u<4;u++){let d=u*1.571+.5+c()*.5;h([.12,1.7,0],[Math.cos(d)*.8*o,.62+c()*.25,Math.sin(d)*.8*o],1.75,.2,2)}for(let u=0;u<9;u++){let d=l[Math.floor(c()*l.length)],f=.55+c()*.3,m=.5+c()*1.1;n.tube(3,4,v=>[d[0]*f+.05*Math.sin(v*5+u),d[1]*f+.55-v*m,d[2]*f],v=>.018*(1-.6*v),a)}}),l.map(([u,d,f])=>[e+u*s,t+d*s,i+f*s])}var wn,Jc,jc,ho=Xt(()=>{Pn(),uo(),gs(),wn=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Jc=(n,e,t)=>[Me(n[0],e[0],t),Me(n[1],e[1],t),Me(n[2],e[2],t)],jc=[[-4.02,3.5,2.75],[4.02,3.5,2.75]]});function Hx(n){let e=Math.hypot(...n);return n.map(t=>t/e)}var Gx,on,Vc,Xd,Ur,ff,uo=Xt(()=>{Pn(),gs(),ho(),Gx={...Be,wood:Be.wood.map(n=>n*1.45),woodDark:Be.woodDark.map(n=>n*1.7)},on={F:1.35,front:-29,sill:-30.4,back:-42.6,half:9.9,seat:[0,2.63,-40.35],beam:Hx([.6,1,.3]),hole:{y:9.35},lamps:[[-1.72,2.72,-38.5],[1.72,2.72,-38.5]]},Vc={z:-36,y:11.2},Xd={y:7.3},Ur=n=>{let e=Lt(Math.abs(n-Vc.z)/7.2,0,1);return Me(Vc.y,Xd.y,1.2*e-.2*e*e)},ff=n=>{let e=Math.abs(n);return .24+.075*Math.abs(Math.cos(e*4.03))+1.25*Math.pow(Math.max(0,e-1.2)/.79,1.5)}});function Qc(n,e,{ridge:t=!0,body:i=.5}={}){let s=[],r=n.cx-n.w,a=n.cx+n.w,o=n.only?[n.only]:[-1,1];s.push(Qe(40,c=>{let l=Me(r,a,c);return[l,It(n,l,1),n.ze]})),s.push(Qe(40,c=>{let l=Me(r,a,c);return[l,It(n,l,1)-.27,n.ze]}));for(let c=0;c<=e;c++){let l=Me(r,a,c/e);s.push(Qe(10,h=>[l,It(n,l,h)+.08,Vt(n,h)]))}if(t){for(let c of[0,i])s.push(Qe(44,l=>{let h=Me(r,a,l);return[h,n.ridgeY+ch(n,h,0)+c,n.zr]}));for(let c of o)for(let l of[-1,1])for(let h of[0,1])s.push(Qe(16,u=>{let d=Kc(n,c,u);return[d.x,d.y+h*d.h*(i/.5),n.zr+l*(.07+d.split)]}))}for(let c of o){let l=n.cx+c*(n.w-.1);s.push(Qe(12,h=>[l,It(n,l,h*.76)+.36,Vt(n,h*.76)]))}return s}function pf(){let n=[];n.push(...Qc(Br.hall[0],26,{body:.75}),...Qc(Br.hallLow[0],34,{ridge:!1}));for(let t of[2.7,6,9.2])for(let i of[-1,1]){for(let s of[-1,1])n.push(Qe(10,r=>[i*t+s*.27,Me(Qt.base+.35,Qt.base+4.2,r),Qt.colZ]));n.push(ti(i*t,Qt.base+.3,Qt.colZ,.42,14),ti(i*t,Qt.base+.05,Qt.colZ,.46,14))}for(let t of[3.85,4.25,4.6,4.9])n.push(Qe(24,i=>[Me(-9.5,9.5,i),Qt.base+t,Qt.colZ]));for(let t=0;t<=8;t++){let i=Me(-6.6,6.6,t/8);n.push(Qe(5,s=>[i,Me(8,9.7,s),-29.9]))}for(let t of[8.5,9.4])n.push(Qe(20,i=>[Me(-6.7,6.7,i),t,-29.9]));n.push(...bi(0,0,Qt.front-5.5,Qt.half*2,Qt.base,11));for(let t=0;t<6;t++){let i=Qt.base-t*(Qt.base-Rn.y)/6,s=Qt.front+.34*t;n.push(Qe(8,r=>[Me(-3.4,3.4,r),i,s]))}for(let t=0;t<3;t++){let i=4.3-t*.52,s=4.35-t*.3,r=-41-t*.42,a=on.F+.76;n.push(Qe(12,o=>[-i/2,a+s*o,r]),Qe(12,o=>[Me(-i/2,i/2,o),a+s,r]),Qe(12,o=>[i/2,a+s*o,r]))}{let t=on.F+.76+4.29,i=-40.98;n.push(Qe(48,s=>{let r=Me(-1.99,1.99,s);return[r,t-ff(r),i]}),...bi(0,t+.35,i+.06,4.6,.13,.34));for(let s of[-1.2,-.42,.42,1.2]){let r=Math.abs(s)>1?.62:.42;n.push([[s,t,i+.08],[s,t-r,i+.08]],Qe(12,a=>[s+Math.sin(a*6.2832)*.07,t-r-.1-Math.cos(a*6.2832)*.1,i+.08]))}}n.push(...Xx());let e=Cn.y+.65;for(let[t,i]of[[1.08,.715],[.98,.6],[.7,.7],[.45,.6],[.3,.3]])n.push(ti(Cn.x,e+t,Cn.z,i));for(let t of[-1,1])n.push(Qe(14,i=>{let s=Me(-.25,Math.PI+.25,i);return[t*(.64+.17*Math.sin(s)),e+1+.4*Math.sin(s),Cn.z+Math.cos(s)*.17]}));for(let t=0;t<3;t++){let i=Math.PI/2+t*2.0944;n.push(Qe(6,s=>[Math.cos(i)*Me(.5,.64,s),e+Me(.5,0,s),Cn.z+Math.sin(i)*Me(.5,.64,s)]))}for(let[t,i]of[[0,1.5],[.3,1.2],[.6,1.2]])n.push(ti(Cn.x,Cn.y+t,Cn.z,i,8));return n.forEach(t=>{t.w=t.w||.9}),n}function Wx(){let n=[],{F:e,sill:t,back:i,half:s}=on,r=(l,...h)=>{for(let u of h)u.w=l,n.push(u)};for(let l of[-1,1])for(let[h,u,d]of[[3.55,.33,[-33.6,-37.5]],[7.1,.27,[-33.6,-37.5,-41.6]]])for(let f of d){let m=Ur(f)-e-.7;for(let v of[-1,1])r(1,Qe(12,g=>[l*h+v*u,e+.45+g*(m-.45),f]));r(.8,ti(l*h,e+.02,f,u*1.7,8),ti(l*h,e+.3,f,u*1.5,18),ti(l*h,e+m,f,u,18))}for(let l of[-33.6,-37.5]){let h=e+5;for(let u of[.18,-.18]){for(let d of[0,.48])r(1,Qe(18,f=>{let m=f*2-1;return[m*3.4,h+d+.1*(1-m*m),l+u]}));for(let d of[0,.36])r(.9,Qe(12,f=>{let m=f*2-1;return[m*2.3,h+1.34+d+.06*(1-m*m),l+u*.85]}))}for(let[u,d,f]of[[-1.75,.86,1.05],[1.75,.86,1.05],[0,2.06,.9],[-5.3,.46,.8],[5.3,.46,.8]])for(let m of[1,.5])r(m*.8,Qe(20,v=>[u+Math.cos(v*6.2832)*.36*f*m,h+d+.05+Math.sin(v*6.2832)*.32*f,l]));r(.8,...bi(0,h+2.5,l,1.9,.26,.24));for(let u of[-1,1])r(.8,...bi(u*5.3,h-.2,l,3,.4,.3))}for(let l of[-1,1])for(let h of[0,.4])r(.8,Qe(14,u=>[l*3.55,e+4.55+h,Me(t,i,u)]),Qe(14,u=>[l*7.1,e+4.5+h*.85,Me(t,i,u)]));for(let l=0;l<=12;l++){let h=Me(-s,s,l/12);r(.5,Qe(18,u=>{let d=Me(t,i,u);return[h,Ur(d)-.12,d]}))}for(let l of[-32,-34,-36,-38,-40])r(l===-36?1:.6,Qe(20,h=>[Me(-s,s,h),Ur(l)-.42,l]));for(let l of[-1,1]){for(let h of[t,i])r(.9,Qe(10,u=>[l*s,Me(e,Ur(h),u),h]));r(.9,Qe(12,h=>[l*s,e,Me(t,i,h)]),Qe(10,h=>[l*3.88,Me(e,e+4.2,h),t]),Qe(10,h=>[l*4.12,Me(e,e+4.2,h),t]))}r(.9,Qe(20,l=>[Me(-s,s,l),e,i]));for(let l of[4.2,4.45])r(.9,Qe(14,h=>[Me(-4.12,4.12,h),e+l,t]));r(.9,...bi(0,e,t,7.8,.24,.18)),r(1.25,Qe(72,l=>[Math.cos(l*6.2832)*1.045,e+.76+2.45+Math.sin(l*6.2832)*1.045,i+.21])),r(.9,[[-1.35,e+5.35,-40.33],[1.35,e+5.35,-40.33],[1.35,e+6.26,-40.18],[-1.35,e+6.26,-40.18],[-1.35,e+5.35,-40.33]]),r(.8,...bi(0,e,-41,6.4,.4,2.9),...bi(0,e+.4,-41.05,4.9,.36,2.55));let a=-38.5,o=e+1.04,c=l=>.2*Math.pow(Math.max(0,Math.abs(l)-.82)/.18,1.7);for(let l of[.31,-.31])for(let h of[0,-.085])r(1,Qe(28,u=>{let d=u*2-1;return[d*2.45,o+h+c(d),a+l]}));r(.8,Qe(8,l=>[Me(-2,2,l),o-.29,a+.27]));for(let l of[-1,1])for(let h of[.28,-.28])for(let u of[-.06,.06])r(.8,[[l*1.9+u,e,a+h],[l*1.9+u,o-.1,a+h]]);for(let[l,h,u]of on.lamps)r(.8,ti(l,h-.14,u,.1,14),[[l,o,u],[l,h-.16,u]]);r(.9,ti(0,e+.12,-35.3,.47,36));for(let l=-4;l<=4;l++)r(.3,Qe(10,h=>[l*2.2,e+.01,Me(-26,i,h)]));for(let l=0;l<=8;l++)r(.3,Qe(16,h=>[Me(-s,s,h),e+.01,-27-l*1.86]));return n}function Xx(){let[n,e,t]=on.seat,i=[];i.push(...bi(n,e-.07,t,1.1,.07,.84));for(let s of[-1,1]){for(let r of[-1,1])i.push([[n+s*.46,e-.52,t+r*.32],[n+s*.46,e-.07,t+r*.32]]);i.push([[n+s*.5,e,t-.34],[n+s*.5,e+.95,t-.34]],Qe(8,r=>[n+s*.5,e+.33,t+Me(.42,-.34,r)]),[[n+s*.5,e,t+.3],[n+s*.5,e+.33,t+.3]],[[n+s*.18,e,t-.35],[n+s*.18,e+.92,t-.35]])}for(let s of[0,.1])i.push(Qe(16,r=>{let a=r*2-1;return[n+a*.68,e+.9+s+.12*Math.pow(Math.abs(a),2.4),t-.35]}));return i}function mf(){let n=[];for(let i of Br.gate)n.push(...Qc(i,i.id==="c"?22:20));let e=je.base,t=(i,s,r,a)=>[[i-r/2,s],[i+r/2,s],[i+r/2,s+a],[i-r/2,s+a],[i-r/2,s]];n.push(t(0,0,je.baseHalf*2,je.base),t(0,e,je.doorHalf*2,je.doorH),t(0,e,je.doorHalf*2+.6,je.doorH+.3),[[0,e],[0,e+je.doorH]],t(0,e+je.colH-.5,2.9,1.04));for(let i of[-1,1]){for(let[s,r,a]of[[je.colC,.5,je.colH],[je.colS[0],.46,je.colHs],[je.colS[1],.42,je.colHs]])n.push(t(i*s,e,r,a));n.push(t(i*4.05,e,1.54,2.6),t(i*7.1,e+1.5,1.35,1.3));for(let s=1;s<5;s++){let r=i*7.1+Me(-.67,.67,s/5);n.push([[r,e+1.5],[r,e+2.8]])}n.push([[i*9.2,e],[i*9.2,e+4.3]])}for(let i=1;i<6;i++)n.push([[-3,i*.15],[3,i*.15]]);return n}var Qe,bi,ti,fo=Xt(()=>{Pn(),gs(),uo(),Qe=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),bi=(n,e,t,i,s,r)=>{let a=n-i/2,o=n+i/2,c=t-r/2,l=t+r/2;return[[[a,e,l],[o,e,l],[o,e+s,l],[a,e+s,l],[a,e,l]],[[a,e+s,l],[a,e+s,c],[o,e+s,c],[o,e+s,l]]]},ti=(n,e,t,i,s=40)=>Qe(s,r=>[n+Math.cos(r*6.2832)*i,e,t+Math.sin(r*6.2832)*i])});function hh(n){let e=(n%12+12)%12,t=i=>i*i*(3-2*i);return e<4?{k:t(e/4),phase:"in",t:e}:e<6?{k:1,phase:"hold",t:e-4}:{k:1-t((e-6)/6),phase:"out",t:e-6}}var vs=Xt(()=>{kx()}),Ja,so,qx=Xt(()=>{Ja=n=>{let e=Math.hypot(...n);return n.map(t=>t/e)},so={dawn:{zen:[.215,.262,.325],hor:[.52,.505,.485],sunCol:[1.34,.98,.66],sunDir:Ja([.34,.17,-1])},morning:{zen:[.235,.385,.6],hor:[.76,.745,.72],sunCol:[2.35,1.66,1.02],sunDir:Ja([.34,.24,-1])},night:{zen:[.003,.0045,.014],hor:[.0085,.012,.033],sunCol:[.02,.03,.07],sunDir:Ja([-.5,.35,-1])}}});function Yx(){if(En)return En;let n=128,e=new Uint8Array(n*n*4),t=Zx(42),i=[4,8,16].map(r=>({n:r,a:Array.from({length:r*r},()=>t()),b:Array.from({length:r*r},()=>t())})),s=(r,a,o,c)=>{let l=o/n*a,h=c/n*a,u=Math.floor(l),d=Math.floor(h),f=l-u,m=h-d,v=f*f*(3-2*f),g=m*m*(3-2*m),p=(_,b)=>r[b%a*a+_%a];return(p(u,d)*(1-v)+p(u+1,d)*v)*(1-g)+(p(u,d+1)*(1-v)+p(u+1,d+1)*v)*g};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=0,c=0,l=.55;for(let d of i)o+=l*s(d.a,d.n,a,r),c+=l*s(d.b,d.n,a,r),l*=.55;let h=(r*n+a)*4,u=.55+.3025+.166;e[h]=255*o/u,e[h+1]=255*c/u,e[h+2]=128,e[h+3]=255}return En=new wr(e,n,n),En.wrapS=En.wrapT=xr,En.magFilter=sn,En.minFilter=qn,En.generateMipmaps=!0,En.needsUpdate=!0,En.userData={shared:!0},En}function Zx(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function uh(n){let e=so[n];return{uTime:{value:0},uNoise:{value:Yx()},uZen:{value:kr(e.zen)},uHor:{value:kr(e.hor)},uSunCol:{value:kr(e.sunCol)},uSunDir:{value:kr(e.sunDir).normalize()},uFogD:{value:.03},uFogH:{value:.22},uFogY:{value:0},uFogC:{value:.006},uFogK:{value:1},uL0:{value:new Y(1,1,1)},uL1:{value:new Y(0,0,0)},uLMax:{value:new nt(1,1)},uReflK:{value:1},uMist:{value:Array.from({length:4},()=>new dt(0,0,1,0))},uLamps:{value:Array.from({length:8},()=>new dt(0,0,0,0))},uCourt:{value:new nt(999,999)},uNight:{value:0},uCut:{value:0}}}function gf(n,e,t,i){let s=so[e],r=so[t],a=(o,c)=>c.value.set(...s[o].map((l,h)=>l+(r[o][h]-l)*i));a("zen",n.uZen),a("hor",n.uHor),a("sunCol",n.uSunCol),a("sunDir",n.uSunDir),n.uSunDir.value.normalize()}function Qs(n,{defines:e={},uniforms:t={},side:i=kn}={}){let s=new Wt({vertexShader:xf,fragmentShader:yf,uniforms:{...n,...t},defines:e,side:i});return s.dithering=!0,s}function dh(n,{hills:e=!0,stars:t=!1}={}){let i=new Wt({side:Gt,depthWrite:!1,uniforms:{...n,uHillK:{value:e?1:0}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec3 vD; uniform float uHillK;
#ifdef WORLD
uniform float uNight;
#endif
${ro}
float ridge(float a, float s, float o){ return texture2D(uNoise, vec2(a * s + o, o)).r * 0.62 + texture2D(uNoise, vec2(a * s * 3.0 + o, o * 1.7 + 0.31)).g * 0.27 + texture2D(uNoise, vec2(a * s * 9.0, o + 0.63)).r * 0.11; }
void main(){
  vec3 d = normalize(vD);
  vec3 c = skyBase(d);
  float az = atan(d.x, -d.z);
  // 薄雲：橫向拉長
  #ifdef WORLD
  const float KA = 0.3183099, KB = 0.9549297; // 轉一圈剛好接回來，往南看才沒有接縫
  float azB = az < 0.0 ? az + 6.2831853 : az; if (fwidth(azB) < fwidth(az)) az = azB; // 正南方角度會跳一圈，換一個算法取樣，才不會出現一條細線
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
  ${zt}
}`});i.dithering=!0;let s=new We(new Ar(100,32,24),i);return s.frustumCulled=!1,s.renderOrder=-10,s}function Mi(n,e){if(n.baked)return vf(n);let t=new Ct,i=n.count;t.setAttribute("position",new ft(Float32Array.from(n.pos),3));let s=new Int8Array(i*4);for(let a=0;a<i;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(n.nor[a*3+o]*127);t.setAttribute("normal",new ft(s,4,!0));let r=new Uint8Array(i*4);for(let a=0;a<i*4;a++)r[a]=Math.round(Math.min(1,n.tint[a])*255);return t.setAttribute("aTint",new ft(r,4,!0)),t.setAttribute("aLit",new ft(e||new Uint8Array(i*4).fill(150),4,!0)),t.setIndex(new ft(i>65535?Uint32Array.from(n.idx):Uint16Array.from(n.idx),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function vf(n){let e=new Ct;return e.setAttribute("position",new ft(n.pos,3)),e.setAttribute("normal",new ft(n.nor,4,!0)),e.setAttribute("aTint",new ft(n.tint,4,!0)),e.setAttribute("aLit",new ft(n.lit,4,!0)),e.setIndex(new ft(n.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}function er(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let i of t){for(let s of Object.values(i.uniforms||{}))s.value&&s.value.isTexture&&!(s.value.userData&&s.value.userData.shared)&&s.value.dispose();i.dispose()}e.isInstancedMesh&&e.dispose()})}var $x,kr,En,ro,zt,xf,yf,Gr=Xt(()=>{vs(),qx(),$x={},kr=n=>new Y(...n),En=null,ro=`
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
`,zt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <dithering_fragment>
`,xf=`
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
}`,yf=`
precision highp float;
#include <common>
#include <dithering_pars_fragment>
varying vec4 vTint; varying vec4 vLit; varying vec3 vW; varying vec3 vN;
uniform vec3 uL0, uL1; uniform float uReflK;
${ro}
#ifdef WORLD
uniform vec4 uLamps[8]; uniform vec2 uCourt; uniform float uCut;
#endif
#ifdef GROUND
uniform sampler2D uSky; uniform float uSkyK;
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
  #ifdef GROUND
  col *= mix(1.0, smoothstep(-0.06, 0.92, texture2D(uSky, vec2(vW.x, -(vW.z + 4.0)) / 236.0 + 0.5).r), uSkyK);   // 顯示卡算好的天光
  #endif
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
  ${zt}
}`}),_f,Kx=Xt(()=>{_f={意:"M427 699 263 687V846C263 931 290 950 408 950H531C726 950 777 930 777 875C777 851 767 836 730 823L727 719H717C694 772 678 805 665 820C657 830 650 833 634 834C618 835 582 835 547 835H432C399 835 396 831 396 819V724C416 721 425 713 427 699ZM759 685 751 691C795 740 832 816 836 885C954 977 1066 738 759 685ZM446 658 438 663C467 696 495 749 501 798C609 874 712 669 446 658ZM184 683H172C172 735 128 777 89 792C53 807 27 837 37 879C49 923 99 939 139 921C195 896 234 812 188 694H208C265 694 328 664 328 652V642H669V681H694C741 681 810 653 811 645V441C832 436 845 427 851 419L729 328H939C954 328 965 323 968 312C920 272 842 215 842 215L773 300H599C647 274 697 242 731 218C753 219 765 210 769 198L645 165H881C895 165 906 160 909 149C861 109 783 52 783 52L714 137H550C596 92 574 -9 381 21L375 27C406 51 440 94 454 137H104L112 165H590C584 206 575 259 565 300H397C462 275 477 166 279 165L272 170C292 197 313 243 314 285C323 292 333 297 342 300H41L49 328H716L659 390H335L188 334V693ZM669 418V502H328V418ZM328 614V530H669V614Z",識:"M429 38 421 43C438 69 453 113 451 153C545 235 671 61 429 38ZM89 53 82 58C110 88 137 138 143 186C263 265 375 42 89 53ZM284 165 238 227H30L38 255H343C357 255 366 250 369 239C337 208 284 165 284 165ZM263 426 219 484H58L66 512H316C330 512 339 507 342 496C312 467 263 426 263 426ZM263 296 219 354H58L66 382H316C330 382 339 377 342 366C312 337 263 296 263 296ZM825 103 816 107C834 150 852 209 851 264C944 353 1072 174 825 103ZM224 839H185V637H224ZM185 932V867H224V925H244C283 925 339 899 339 891V650C355 647 366 640 371 634L267 555L215 609H188L65 560V970H82C133 970 185 944 185 932ZM880 306 819 390H797C797 295 799 189 802 72C828 68 837 56 838 43L678 25V171C650 143 618 114 618 114L572 183H345L353 211H675H678V253L549 218C549 269 543 338 533 390H483C533 369 548 275 397 218L386 222C401 263 415 320 412 371C421 380 430 387 440 390H330L338 418H681L685 508L586 433L534 487H494L376 440V889H393C442 889 491 863 491 852V802H543V853H563C603 853 658 827 659 818V529C671 526 681 521 686 516C692 601 703 678 722 743C669 822 600 893 513 947L521 958C613 925 688 877 751 822C769 861 792 895 821 922C859 954 923 989 964 939C979 921 972 890 945 838L961 674L951 673C937 714 916 768 902 795C894 811 889 813 879 801C862 782 848 759 838 730C890 664 928 593 956 523C981 524 990 516 995 505L845 454C836 495 823 538 806 580C801 532 799 477 798 418H962C976 418 986 413 989 402C949 363 880 306 880 306ZM678 273 680 390H562C602 353 636 311 658 276C666 276 673 275 678 273ZM543 774H491V655H543ZM543 627H491V515H543Z",廟:"M616 257V621C616 676 614 725 605 769C571 739 527 704 527 704L477 769H470V686H485C534 686 571 661 572 655V469C588 467 601 459 608 452L517 374L470 423V338H590C604 338 614 333 616 322C582 288 524 240 524 240L472 310H470V234C491 230 497 222 498 211L345 198V310H227L235 338H345V420L248 381V700H263C296 700 332 686 345 676V769H213L221 797H345V952H368C432 952 470 929 470 924V797H592L599 796C581 861 545 915 473 960L482 969C585 935 647 894 684 845C718 853 734 866 747 882C761 900 766 931 768 971C905 959 923 912 923 827V316C944 312 957 303 964 295L844 202L787 267H757L616 218ZM465 452V530H352V452ZM465 636H352V558H465ZM695 829C728 776 736 715 738 646H797V813C797 826 793 833 778 833ZM738 618V464H797V618ZM738 436V295H797V436ZM857 58 791 149H597C643 108 628 11 441 24L434 30C462 57 493 104 503 149H233L88 99V550C88 710 90 855 26 963L36 970C210 859 214 712 214 550V177H947C962 177 972 172 975 161C932 120 857 58 857 58Z",有:"M404 403H671V519H404ZM819 104 739 204H475C493 167 509 130 522 95C548 93 556 84 560 73L366 21C354 78 337 140 315 204H45L53 232H304C248 382 160 536 36 646L45 655C126 615 196 565 256 509V585C256 717 252 861 180 972L186 979C332 905 381 798 397 695H671V797C671 810 667 817 651 817C628 817 520 811 520 811V824C574 834 595 850 612 872C629 894 634 928 638 976C796 962 818 908 818 815V429C841 425 855 415 862 405L726 300L660 375H426L383 361C413 319 439 275 461 232H934C949 232 961 227 964 216C909 170 819 104 819 104ZM400 667C403 639 404 611 404 585V547H671V667Z",念:"M578 217 522 296H319L327 324H651C665 324 675 319 678 308C641 271 578 217 578 217ZM527 112C603 242 724 334 886 381C894 325 915 258 973 234V218C803 213 636 171 539 101C577 97 588 90 592 76L393 16C343 147 206 304 39 391L43 400C265 350 448 218 527 112ZM435 625 258 612V839C258 929 289 950 413 950H532C728 950 784 934 784 875C784 850 774 835 734 820L730 701H721C695 761 677 799 663 816C654 827 647 830 631 831C614 832 581 832 550 832H439C408 832 403 828 403 814V651C424 647 433 639 435 625ZM184 629 172 630C177 688 140 739 106 759C70 776 46 807 58 848C73 891 123 904 161 882C215 851 246 758 184 629ZM734 615 726 621C776 674 818 757 825 833C954 932 1070 669 734 615ZM436 555 428 561C467 608 506 679 515 745C634 832 743 597 436 555ZM634 410H196L205 438H637C625 490 601 551 577 593L584 604C670 568 753 509 796 447C816 445 825 442 830 432L705 348Z",則:"M331 708 323 713C369 771 413 854 426 931C557 1028 671 767 331 708ZM592 106V743H616C667 743 724 717 724 706V150C751 146 759 135 761 121ZM788 38V797C788 809 783 814 767 814C743 814 632 807 632 807V820C687 831 709 846 726 868C744 890 749 923 753 970C910 956 932 904 932 807V83C957 79 967 70 969 55ZM224 136H374V282H224ZM87 108V731H112C136 731 157 727 174 722C131 820 71 911 15 967L23 976C125 939 226 879 305 786C328 791 343 783 349 772L215 702C221 697 224 693 224 691V658H374V709H397C445 709 513 682 514 673V158C534 154 547 145 554 137L427 38L364 108H237L87 47ZM224 310H374V456H224ZM224 484H374V630H224Z",起:"M30 371 38 399H522C532 399 541 396 545 389V648C545 739 571 763 675 763H762C914 763 964 734 964 681C964 658 955 642 921 627L917 504H907C889 558 871 606 859 622C852 631 843 634 832 635C820 635 799 636 776 636H708C682 636 675 630 675 612V398H780V459H804C850 459 920 436 922 428V167C944 162 958 152 965 144L832 44L769 114H689L545 60V378C503 339 437 284 437 284L374 371H354V218H507C521 218 532 213 535 202C493 163 423 107 423 107L362 190H354V63C377 59 383 51 384 39L217 25V190H65L73 218H217V371ZM780 370H675V142H780ZM245 406V493L81 463C94 617 84 826 15 966L25 976C105 911 149 824 174 732C228 901 330 945 519 945C606 945 827 945 913 945C914 893 937 844 987 832V820C880 823 623 823 520 823C464 823 416 821 375 815V619H515C529 619 540 614 542 603C503 561 433 497 433 497L375 585V451C402 447 410 436 412 423ZM185 686C197 630 203 573 207 519C230 518 241 509 245 495V764C222 744 203 719 185 686Z",不:"M596 382 589 389C679 454 785 560 838 654C994 722 1053 421 596 382ZM31 140 39 168H463C399 342 222 545 25 674L30 682C175 628 310 548 423 454V975H451C504 975 569 952 571 944V352C591 349 599 342 602 333L561 318C602 270 637 220 665 168H941C956 168 968 163 971 152C915 105 822 35 822 35L739 140Z",在:"M818 133 737 236H468C491 189 511 141 527 96C553 94 562 85 565 73L363 22C350 88 331 161 304 236H43L51 264H294C235 418 146 575 19 688L27 697C83 669 134 637 180 601V972H208C265 972 325 944 327 934V500C346 496 355 490 359 480L320 466C374 402 418 333 454 264H935C950 264 961 259 964 248C909 202 818 133 818 133ZM784 454 713 544H686V348C710 344 717 335 718 322L539 307V544H360L368 572H539V879H335L343 907H944C959 907 971 902 974 891C921 847 835 782 835 782L758 879H686V572H884C898 572 910 567 912 556C864 514 784 454 784 454Z",形:"M810 35C743 156 666 262 570 338L576 350C703 306 828 236 932 147C955 151 965 148 973 137ZM805 292C733 432 646 543 534 622L539 634C687 588 821 514 934 403C958 407 968 403 976 392ZM812 552C735 744 631 870 486 959L490 971C682 917 830 824 951 655C975 658 987 653 993 641ZM356 147V435H275V428V147ZM22 435 30 463H138C137 640 122 822 21 968L29 975C248 843 273 641 275 463H356V962H382C454 962 495 933 496 924V463H632C646 463 657 458 660 447C619 405 547 340 547 340L496 416V147H607C622 147 633 142 636 131C590 90 513 29 513 29L445 119H41L49 147H138V429V435Z",萬:"M415 43 355 129H348V58C366 55 370 48 372 39L200 25V129H39L47 157H200V213L174 203V571L109 547V604H32L41 632H109V974H135C207 974 250 944 250 934V632H428V727C357 729 298 729 262 729L314 874C326 872 338 864 345 851C473 812 568 779 639 753C643 770 645 788 645 805C743 888 855 691 599 649L590 655C605 673 618 696 628 720L563 723V632H763V826C763 838 759 845 744 845C719 845 622 838 622 838V850C674 859 693 873 709 890C725 908 729 936 732 974C881 963 903 917 903 839V655C924 651 937 641 943 633L813 536L753 604H563V518H682V565H707C755 565 821 535 822 525V305C840 301 852 293 857 286L758 212C769 208 775 204 775 202V157H948C962 157 973 152 975 141C936 102 867 43 867 43L807 129H775V59C793 56 797 49 799 40L627 26V129H529L537 157H627V230H654C670 230 686 228 702 226L672 258H319L270 239C311 233 348 220 348 215V157H495C509 157 520 152 523 141C483 102 415 43 415 43ZM311 544V518H428V604H264L214 586C264 580 311 555 311 544ZM428 286V373H311V286ZM563 286H682V373H563ZM428 490H311V401H428ZM563 490V401H682V490Z",法:"M95 663C84 663 48 663 48 663V681C70 683 88 688 103 698C128 715 132 817 111 923C121 964 151 976 177 976C233 976 273 939 274 885C277 792 230 761 228 702C227 675 235 635 244 598C258 537 326 294 367 162L352 158C152 601 152 601 128 642C116 663 111 663 95 663ZM30 267 23 272C54 310 90 370 101 425C221 504 325 278 30 267ZM117 38 110 43C140 85 175 147 187 206C312 291 426 57 117 38ZM814 141 742 236H693V70C721 66 728 56 730 42L548 27V236H366L374 264H548V480H295L303 508H529C499 600 412 744 354 782C341 791 314 798 314 798L381 960C391 956 400 948 408 937C572 892 704 850 795 817C810 856 822 895 828 934C977 1051 1099 746 706 630L697 635C728 679 758 731 782 786C647 792 521 797 430 799C526 746 635 661 696 591C715 592 726 585 730 575L578 508H963C978 508 989 503 992 492C941 446 855 379 855 379L779 480H693V264H914C929 264 940 259 943 248C895 205 814 141 814 141Z",歸:"M436 208 444 236H752V319H488L497 347H752V385H774C814 385 876 364 877 357V236H973C987 236 996 231 999 220C972 187 922 138 922 138L877 208V145C896 141 908 133 913 126L798 39L742 99H495L504 127H752V208ZM175 25 171 138 75 102V567H96C154 567 190 541 190 533V524H194V808L160 812V635C178 632 183 625 185 615L60 604V825L20 829L81 973C93 970 104 961 109 948C269 877 377 823 447 783L445 772L309 792V696H409C423 696 433 691 435 680C406 645 352 591 352 591L309 660V524H313V545H333C356 545 387 536 406 528L408 538C416 565 441 579 466 578V908H488C548 908 585 882 585 874V618H626V975H649C699 975 756 953 756 943V787C774 793 781 804 786 819C792 838 793 867 793 906C905 896 919 852 919 769V633C935 629 946 622 951 616L866 553C899 531 937 500 961 476C981 475 991 473 999 465L897 367L839 426H534C530 412 526 398 519 383H505C508 416 479 450 453 463C444 467 435 472 428 478V410C444 406 455 399 460 393L356 316C390 310 424 294 425 287V192C441 189 452 181 457 175L352 97L301 150H222C246 128 276 100 295 79C318 78 331 70 334 53ZM354 317 304 368H190V301H310V319H330C337 319 345 318 354 317ZM310 178V273H190V178ZM313 396V496H190V396ZM626 472V590H598L512 558C533 537 545 501 539 454H848L840 534L789 590H756V515C784 511 791 501 793 487ZM756 618H798V757C798 766 796 772 785 772L756 771Z",心:"M436 42 428 48C487 124 543 230 560 328C705 439 823 141 436 42ZM451 225 271 208V795C271 906 315 928 445 928H565C775 928 832 896 832 830C832 802 820 785 778 768L774 613H764C738 687 717 740 701 762C692 774 681 778 664 779C645 780 614 781 580 781H467C429 781 416 774 416 750V252C441 249 450 238 451 225ZM741 349 733 356C810 471 831 627 832 730C941 882 1157 580 741 349ZM162 324 151 325C154 458 102 575 53 619C22 650 14 693 43 728C78 767 144 767 180 711C233 637 253 509 162 324Z"}});function Zt(n,e,t,i,s={}){let r=new Wt({uniforms:{...n,...e},vertexShader:t,fragmentShader:`precision highp float;
#include <common>
#include <dithering_pars_fragment>
${ro}
${i}`,...s});return r.dithering=!0,r}function ao(n,e,t,i,s){let r=_f[e];r?(n.save(),n.translate(t-s/2,i-s/2),n.scale(s/1e3,s/1e3),n.fill(new Path2D(r)),n.restore()):(n.font=`900 ${s}px ${ps}`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i))}function wf(n,e){let t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.fillStyle="#fff";let s=[],r=[],a=[],o=[],c=0,l=e.filter(p=>p.vertical),h=e.filter(p=>!p.vertical),u=(p,_,b,y,D)=>{let P=s.length/3,{m:M}=p,C=p.w/2,w=p.h/2;for(let[x,E,z,S]of[[-1,-1,_,D],[1,-1,y,D],[1,1,y,b],[-1,1,_,b]]){let L=new Y(x*C,E*w,0).applyMatrix4(M),R=new Y(0,0,1).transformDirection(M);s.push(L.x,L.y,L.z),a.push(R.x,R.y,R.z),r.push(z/1024,1-S/1024)}o.push(P,P+1,P+2,P,P+2,P+3)};for(let p of h){let _=[...p.text],b=1024,y=Math.round(b*p.h/p.w),D=Math.min(y*.78,b/(_.length+.5));_.forEach((P,M)=>ao(i,P,b*(M+.5+.12*(1-2*(M+.5)/_.length))/_.length,c+y/2,D)),u(p,0,c,b,c+y),c+=y+6}let d=0,f=1024-c;for(let p of l){let _=[...p.text],b=Math.floor(f*p.w/p.h),y=Math.min(b*.86,f/(_.length+.3)*.9);_.forEach((D,P)=>ao(i,D,d+b/2,c+f*(P+.5)/_.length,y)),u(p,d,c,d+b,c+f),d+=b+8}let m=new as(t);m.anisotropy=4;let v=new Ct;v.setAttribute("position",new gt(s,3)),v.setAttribute("normal",new gt(a,3)),v.setAttribute("uv",new gt(r,2)),v.setIndex(o);let g=Zt(n,{uTex:{value:m},uGold:{value:new tt(12755044)},uGlow:{value:0},uA:{value:1}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform sampler2D uTex; uniform vec3 uGold, uL0; uniform float uGlow, uA;
    void main(){ float a = texture2D(uTex, vUv).r; if (a < 0.02) discard;
      vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, normalize(vN));
      float n = texture2D(uNoise, vW.xy * 0.7).r;
      vec3 c = uGold * (0.42 + 0.2 * n) * uL0.x + uGold * skyBase(vec3(R.x, abs(R.y), R.z)) * 0.16 + uGold * uGlow;
      gl_FragColor = vec4(airOf(c, vW), a * uA);
      ${zt} }`,{...nr,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return new We(v,g)}function Si(n,{color:e=16763274,size:t=1,k:i=1,power:s=2.4}={}){let r=Zt(n,{uCol:{value:new tt(e)},uK:{value:i},uP:{value:s},uSize:{value:new nt(t,t)}},Sf,`varying vec2 vUv; varying vec3 vW; uniform vec3 uCol; uniform float uK, uP; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), uP); gl_FragColor = vec4(uCol * a * uK * (1.0 - fogOf(vW) * 0.8), 1.0); ${zt} }`,{...nr,blending:Nn}),a=new We(Af(),r);return a.renderOrder=20,a.frustumCulled=!1,a}function Mf(n,{w:e=1.5,h:t=4.2}={}){let i=new Fn(1,1);i.translate(0,.5,0);let s=Zt(n,{uK:{value:0},uAge:{value:0},uSize:{value:new nt(e,t)}},"varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0,0.0,0.0,1.0); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), cameraPosition - c.xyz)); vec3 p = c.xyz + r * position.x * uSize.x + vec3(0.0, position.y * uSize.y, 0.0); vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",`varying vec2 vUv; varying vec3 vW; uniform float uK, uAge; uniform vec2 uSize;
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
      gl_FragColor = vec4(c, clamp(a * uK, 0.0, 0.85)); ${zt} }`,nr),r=new We(i,s);return r.frustumCulled=!1,r.renderOrder=12,r}function Jx(n,e){let t=[],i=[],s=[],r=[];e.forEach(([l,h,u,d,f,m],v)=>{let g=t.length/3;for(let[p,_]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])t.push(l+p*d,h+_*f,u),i.push(p+.5,_),s.push(v*.37,m);r.push(g,g+1,g+2,g,g+2,g+3)});let a=new Ct;a.setAttribute("position",new gt(t,3)),a.setAttribute("uv",new gt(i,2)),a.setAttribute("aS",new gt(s,2)),a.setIndex(r);let o=Zt(n,{uK:{value:1}},"attribute vec2 aS; varying vec2 vUv, vS; varying vec3 vW; void main(){ vUv = uv; vS = aS; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv, vS; varying vec3 vW; uniform float uK; void main(){
      vec2 p = vec2(vUv.x * 0.42 + vS.x + uTime * 0.0032 * (0.6 + vS.x), vUv.y * 0.16 + vS.x * 1.7);
      float n = texture2D(uNoise, p).r * 0.65 + texture2D(uNoise, p * vec2(2.3, 2.9) - uTime * 0.002).g * 0.35;
      float a = smoothstep(0.36, 0.80, n) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
      float near = smoothstep(1.0, 5.0, length(vW - cameraPosition));
      gl_FragColor = vec4(fogTint(normalize(vW - cameraPosition)) * 1.03, a * vS.y * near * uK); ${zt} }`,{...nr,side:Jt}),c=new We(a,o);return c.renderOrder=10,c.frustumCulled=!1,c}function jx(n){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=ni(n?5:2);n&&(t.filter="blur(3px)");for(let r=0;r<(n?9:30);r++){let a=i()*6.28,o=6+i()*44,c=128/2+Math.cos(a)*o,l=128/2+Math.sin(a)*o,h=(n?11:7.5)+i()*(n?8:5),u=h*.42;t.save(),t.translate(c,l),t.rotate(a+(i()-.5)*1.6);let d=120+i()*110|0;t.fillStyle=`rgb(${d},${d},${d})`,t.beginPath(),t.moveTo(-h,0),t.quadraticCurveTo(-h*.1,-u*1.3,h,0),t.quadraticCurveTo(-h*.1,u*1.3,-h,0),t.fill(),t.restore()}let s=new as(e);return s.anisotropy=2,s}function oo(n,e,{per:t=14,size:i=.95,radius:s=1,seed:r=4,soft:a=!1,color:o=5857356,squash:c=.62,dark:l=1}={}){let h=e.length*t,u=Zt(n,{uTex:{value:jx(a)},uCol:{value:new tt(o)},uDark:{value:l}},`attribute vec2 aR; varying vec2 vUv; varying vec3 vW; varying float vR; void main(){ vUv = uv; vR = aR.x; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
      w.x += sin(uTimeV * 0.7 + aR.y * 6.3 + w.y * 0.6) * 0.022; w.y += sin(uTimeV * 0.9 + aR.y * 9.0) * 0.012; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`.replace("attribute vec2 aR;","attribute vec2 aR; uniform float uTimeV;"),`varying vec2 vUv; varying vec3 vW; varying float vR; uniform sampler2D uTex; uniform vec3 uCol, uL0; uniform float uDark;
#ifdef WORLD
uniform float uCut;
#endif
void main(){
#ifdef WORLD
if (length(vW - cameraPosition) < uCut) discard;
#endif
vec4 t = texture2D(uTex, vUv); float cut = ${a?"0.02":"0.42"};
#ifdef WORLD
if (uCut < 0.0) cut *= 0.4;   // 算天光時從很遠看，葉子縮得很小，門檻放低才擋得到光
#endif
if (t.a < cut) discard;
      vec3 rd = normalize(vW - cameraPosition); float back = pow(max(dot(rd, uSunDir), 0.0), 3.0);
      vec3 c = uCol * (0.35 + 0.8 * t.r) * (0.5 + 0.6 * vR) * uL0 * 0.42 * uDark + uCol * uSunCol * back * 0.30 * t.r * uDark;
      gl_FragColor = vec4(airOf(c, vW), ${a?"min(1.0, t.a * 1.3)":"1.0"}); ${zt} }`,{side:Jt,...a?nr:{}});u.uniforms.uTimeV=n.uTime;let d=new Jn(new Fn(1,1),u,h),f=ni(r),m=new bt,v=new Float32Array(h*2),g=0;for(let[p,_,b]of e)for(let y=0;y<t;y++){let D=f()*6.28,P=Math.acos(2*f()-1),M=s*Math.cbrt(f());m.position.set(p+Math.sin(P)*Math.cos(D)*M,_+Math.cos(P)*M*c+.1,b+Math.sin(P)*Math.sin(D)*M),m.rotation.set(f()*3.1,f()*6.28,f()*3.1),m.scale.setScalar(i*Me(.7,1.25,f())),m.updateMatrix(),d.setMatrixAt(g,m.matrix),v[g*2]=f(),v[g*2+1]=f(),g++}return d.geometry.setAttribute("aR",new Gi(v,2)),d.frustumCulled=!1,a&&(d.renderOrder=15),d}function bf(n,{size:e=120,weight:t=500,maxChars:i=10,color:s="#fff",vertical:r=!1}={}){let a=[...n],o=[],c=Math.ceil(a.length/Math.ceil(a.length/i));for(let v=0;v<a.length;v+=c)o.push(a.slice(v,v+c).join(""));let l=Math.max(...o.map(v=>[...v].length),1),h=e*1.12,u=e*1.45,d=document.createElement("canvas");d.width=Math.min(2048,Math.ceil((r?o.length*u:l*h)+e)),d.height=Math.min(2048,Math.ceil((r?l*h:o.length*u)+e*.6));let f=d.getContext("2d");f.font=`${t} ${e}px ${ps}`,f.fillStyle=s,f.textAlign="center",f.textBaseline="middle",o.forEach((v,g)=>{if(r)[...v].forEach((p,_)=>f.fillText(p,d.width-e*.5-(g+.5)*u,e*.3+(_+.5)*h));else{let p=[...v];p.forEach((_,b)=>f.fillText(_,d.width/2+(b+.5-p.length/2)*h,e*.3+(g+.5)*u))}});let m=new as(d);return m.anisotropy=4,{tex:m,canvas:d,aspect:d.width/d.height}}var ps,nr,Sf,Af,po=Xt(()=>{vs(),Gr(),Kx(),Pn(),ps='"Yishi Serif", "Noto Serif TC", "Noto Serif CJK TC", "Source Han Serif TC", "Songti TC", "PMingLiU", serif',nr={transparent:!0,depthWrite:!1},Sf="varying vec2 vUv; varying vec3 vW; uniform vec2 uSize; void main(){ vUv = uv; vec4 c = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); vec4 v = viewMatrix * c; v.xy += position.xy * uSize; vW = c.xyz; gl_Position = projectionMatrix * v; }",Af=()=>new Fn(1,1)}),ja=[[50,57,64,66,69],[47,57,62,66,69],[55,59,62,66,69],[45,57,59,64,69],[54,57,62,66,69],[55,59,62,67,71],[52,59,62,67,69],[50,57,62,66,69]],Hc=[[[0,69,.7],[1.35,74,.75],[2.7,76,.8],[4.1,78,1],[7,76,.7],[8.9,74,.6]],[[0,66,.6],[1.5,71,.7],[3,74,.8],[4.3,78,.9],[7.2,76,.65],[9.2,71,.55]],[[0,71,.7],[1.4,74,.7],[2.8,78,.8],[4.2,81,1],[7,78,.7],[8.8,74,.6]],[[0,69,.6],[2,76,.75],[4.2,81,.85],[7.2,76,.65],[9.4,71,.5]],[[0,74,.7],[1.35,78,.75],[2.7,81,.8],[4.2,86,.8],[6.9,83,.65],[8.7,81,.6]],[[0,71,.65],[1.6,74,.7],[4,83,.85],[6.8,81,.7],[8.8,78,.6]],[[0,67,.6],[1.5,71,.7],[3,76,.75],[4.4,79,.85],[7.1,78,.65],[9,76,.55]],[[0,69,.65],[2,74,.7],[4.2,78,.8],[7.4,74,.6]]],Qx={gate:{pad:.95,note:.85,wet:.5,keep:.7,amb:.85},incense:{pad:1,note:1,wet:.5,keep:.9,amb:1.05},hall:{pad:.9,note:.8,wet:.8,keep:.72,amb:.95},threshold:{pad:.78,note:.55,wet:.95,keep:.45,amb:1.2},islands:{pad:.78,note:.82,wet:.85,keep:.88,amb:1.6},silence:{pad:0,note:0,wet:.5,keep:0,amb:1.9},leave:{pad:.88,note:1,wet:.5,keep:.95,amb:.8}},qd=n=>440*Math.pow(2,(n-69)/12),ey=class{constructor(n,e){let t=n.ctx;this.engine=n,this.ctx=t,this.rnd=n.rnd,this.next=1/0,this.last=-1/0,this.step=0,this.mix=null,this.notes=new Map;let i=a=>{let o=t.createGain();return o.gain.value=a,o};this.out=i(1),this.pad=i(0),this.note=i(0),this.wet=i(0),this.sum=i(1);let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=2600,s.Q.value=.3;let r=t.createBiquadFilter();r.type="peaking",r.frequency.value=190,r.Q.value=.7,r.gain.value=-2.5,this.pad.connect(s).connect(r).connect(this.sum),this.note.connect(this.sum),this.sum.connect(this.out),this.lp=s,this.sum.connect(this.wet),this.out.connect(e)}room(){if(this.conv)return;let n=this.ctx;this.conv=n.createConvolver(),this.conv.normalize=!1,setTimeout(()=>{this.conv.buffer=eh(n,{seconds:5,rt:4.6,pre:.03,bright:4200,dark:900,build:.09,taps:[]},this.rnd)},700),this.wet.connect(this.conv).connect(this.out)}wave(){if(!this.w){let n=[0,1,.42,.2,.1,.05,.025],e=new Float32Array(n.length);this.w=this.ctx.createPeriodicWave(e,new Float32Array(n),{disableNormalization:!0})}return this.w}buffer(n){let e=this.notes.get(n);if(e)return e;let t=this.ctx.sampleRate,i=qd(n),s=1.75*Math.pow(440/i,.45),r=Math.ceil(t*Math.min(6.5,s*4.2));e=this.ctx.createBuffer(1,r,t);let a=e.getChannelData(0),o=[[.9988,.55,1],[1.0012,.5,.93],[2.001,.34,.62],[3.003,.13,.42],[4.008,.055,.3],[5.02,.02,.2]];if(!Nh(a,r,o.map(([h,u,d])=>[Gn*i*h/t,u,Math.exp(-1/(s*d*t))])))for(let[h,u,d]of o){let f=Gn*i*h/t,m=2*Math.cos(f),v=Math.sin(-f),g=Math.sin(-2*f),p=Math.exp(-1/(s*d*t)),_=u;for(let b=0;b<r;b++){let y=m*v-g;g=v,v=y,a[b]+=y*_,_*=p}}let c=Math.floor(t*.014),l=Math.floor(t*.4);for(let h=0;h<c;h++)a[h]*=.5-.5*Math.cos(Math.PI*h/c);for(let h=0;h<l;h++)a[r-1-h]*=h/l;return this.notes.set(n,e),e}warm(){return[57,64,71,78,84].map(n=>()=>this.buffer(n))}play(n,e,t,i){let s=[57,64,71,78,84],r=s.reduce((h,u)=>Math.abs(u-n)<Math.abs(h-n)?u:h),a=this.ctx,o=a.createBufferSource(),c=a.createGain(),l=this.engine.pan(i);o.buffer=this.buffer(r),o.playbackRate.value=Math.pow(2,(n-r)/12),c.gain.value=t*.2,o.connect(c).connect(l).connect(this.note),this.engine.once(o,[c,l],e,e+o.buffer.duration/o.playbackRate.value+.02)}chord(n){let e=this.ctx,t=this.rnd,i=this.step%8,s=this.mix.fresh;this.mix.fresh=!1;let r=s?3:4.4,a=n+17.5;ja[i].forEach((c,l)=>{for(let h of[-1,1]){let u=e.createOscillator(),d=e.createGain(),f=this.engine.pan(h*(.18+.13*l)),m=qd(c);u.setPeriodicWave(this.wave()),u.frequency.value=m,u.detune.value=h*t.range(2.2,4);let v=[.036,.034,.03,.026,.02][l];d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(v*.55,n+r*.5),d.gain.linearRampToValueAtTime(v,n+r),d.gain.setValueAtTime(v,n+7),d.gain.setTargetAtTime(0,n+7,3.1),d.gain.linearRampToValueAtTime(0,a),u.connect(d).connect(f).connect(this.pad),this.engine.once(u,[d,f],n,a+.02)}});let o=this.mix.keep;if(o>0){this.play(ja[i][0]+(ja[i][0]<50?12:0),n+.02,.5,-.15),this.play(ja[i][1],n+.4,.34,.12);for(let[c,l,h]of Hc[i])c!==0&&c!==4.2&&t.next()>o||this.play(l,n+c+t.range(0,.05),h*t.range(.85,1),t.range(-.35,.35));t.next()<o*.45&&this.play(Hc[i][3][1]+(Hc[i][3][1]>81?0:12),n+t.range(5.3,5.8),.2,t.sign()*.5)}this.last=n,this.step++}scene(n,e,t){let i=Qx[n],s=Math.max(.6,t/3);if(!i)return void this.stop(e,s);this.room();let r=this.mix;this.mix={...i,fresh:!r||!r.pad};for(let[a,o]of[[this.pad,i.pad],[this.note,i.note],[this.wet,i.wet]])a.gain.cancelScheduledValues(e),a.gain.setTargetAtTime(o,e,s);this.engine.amb.gain.cancelScheduledValues(e),this.engine.amb.gain.setTargetAtTime(i.amb,e,s),i.pad?this.next===1/0&&(this.next=e+.3):this.next=1/0}stop(n,e=1){for(let t of[this.pad,this.note])t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(0,n,e);this.next=1/0,this.mix=null}breath(n){this.next!==1/0&&(this.next=n-this.last>=4?n:n+12,this.pump(n+.5,n))}pump(n,e){for(this.next<e&&(this.next=e+.05);this.next<n;){let t=this.next;this.next=t+12,this.chord(t)}}},Yd=(()=>{let n=null;return e=>{try{navigator.audioSession&&(navigator.audioSession.type=e?"playback":"auto")}catch{}try{if(e){if(!n){let i=4e3,s=new DataView(new ArrayBuffer(44+i)),r=(o,c)=>[...c].forEach((l,h)=>s.setUint8(o+h,l.charCodeAt(0)));r(0,"RIFF"),s.setUint32(4,36+i,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,8e3,!0),s.setUint32(28,8e3,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),r(36,"data"),s.setUint32(40,i,!0);for(let o=0;o<i;o++)s.setUint8(44+o,128);let a="";for(let o=0;o<44+i;o++)a+=String.fromCharCode(s.getUint8(o));n=new Audio("data:audio/wav;base64,"+btoa(a)),n.loop=!0,n.setAttribute("playsinline","")}let t=n.play();t&&t.catch(()=>{})}else n&&n.pause()}catch{}}})(),Tf={};Hr(Tf,{CUE_INFO:()=>an,SCENES:()=>fh,createAudio:()=>ay,renderOffline:()=>oy});function ty(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,range:(i,s)=>i+(s-i)*t(),sign:()=>t()<.5?-1:1,pick:i=>i[Math.floor(t()*i.length)%i.length]}}function ct(n,e,t,i){let s=Gn*Math.min(e,i*.45)/i,r=Math.cos(s),a=Math.sin(s)/(2*t),o,c,l;n==="lp"?(c=1-r,o=c/2,l=o):n==="hp"?(c=-(1+r),o=-c/2,l=o):(o=a,c=0,l=-a);let h=1+a,u=-2*r/h,d=(1-a)/h;o/=h,c/=h,l/=h;let f=0,m=0,v=0,g=0;return Object.assign(p=>{let _=o*p+c*f+l*m-u*v-d*g;return m=f,f=p,g=v,v=_,_},{k:[o,c,l,u,d]})}function Yt(n,e,t,i,s,r,{attack:a=.0012,bend:o=1}={}){let c=Math.floor(t*e),l=Math.min(n.length-c,Math.floor(s*7.5*e)),h=0;if(!(o===1&&zh(n,c,l,Gn*i/e,Math.exp(-1/(s*e)),Math.exp(-1/(a*e)),r)))for(let u=0;u<l;u++){let d=u/e,f=o===1?i:i*(1+(o-1)*Math.min(1,d/(s*3)));h+=Gn*f/e,n[c+u]+=r*Math.sin(h)*Math.exp(-d/s)*(1-Math.exp(-d/a))}}function Ut(n,e,t,i,s,r,a){let o=Math.floor(i*e),c=Math.min(n.length-o,Math.floor(s*e));if(!Oh(n,o,c,e,t,r,a))for(let l=0;l<c;l++){let h=t.next()*2-1;for(let u of a)h=u(h);n[o+l]+=h*r(l/e,l/c)}}function Tn(n,e,t){let i=Bh(n,ct("hp",32,.7,e),Math.floor(e*.002),Math.floor(e*.04))??0;if(!i)for(let r of n){let a=ct("hp",32,.7,e),o=Math.floor(e*.002),c=Math.floor(e*.04);for(let l=0;l<r.length;l++){let h=a(r[l]);l<o&&(h*=l/o);let u=r.length-1-l;u<c&&(h*=u/c),r[l]=h,Math.abs(h)>i&&(i=Math.abs(h))}}let s=i>0?t/i:0;for(let r of n)for(let a=0;a<r.length;a++)r[a]*=s;return n}function eh(n,e,t){let i=n.sampleRate,s=Math.ceil(e.seconds*i),r=n.createBuffer(2,s,i),a=Math.floor(e.pre*i),o=Math.log(1e3)/e.rt;for(let c=0;c<2;c++){let l=r.getChannelData(c),h=0,u=0,d=0,f=0,m=e.taps.length?.72:1;if(!Uh(l,s,a,e,i,t,m)){for(let p=a;p<s;p++){let _=(p-a)/i;if(!(p-a&255)){let D=e.dark+(e.bright-e.dark)*Math.exp(-_*3.2/Math.sqrt(e.rt));f=1-Math.exp(-Gn*D/i)}let b=t.next()*2-1;h+=f*(b-h),u+=f*(h-u),d+=.012*(u-d);let y=(s-p)/s;l[p]=(u-d)*Math.exp(-o*_)*(1-Math.exp(-_/e.build))*Math.min(1,y*6)}let v=0;for(let p=0;p<s;p++)v+=l[p]*l[p];let g=Math.sqrt(m/Math.max(v,1e-12));for(let p=0;p<s;p++)l[p]*=g}if(e.taps.length){let v=e.taps.reduce((g,[,p])=>g+p*p,0);for(let[g,p]of e.taps){let _=Math.floor(g*t.range(.94,1.06)*i),b=Math.floor(i*.0011),y=p*Math.sqrt((1-m)/v)*t.sign(),D=Math.sqrt(b*.375);for(let P=0;P<b&&_+P<s;P++)l[_+P]+=y/D*.5*(1-Math.cos(Gn*P/b))}}}return r}function ny(n,e,t){let{ctx:i,engine:s,rnd:r}=n,a=r.pick(Ef[e.kind]),o=i.createOscillator();o.setPeriodicWave(e.kind==="dove"?s.waves().coo:s.waves().whistle);let c=i.createGain();c.gain.value=0;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=e.air,l.Q.value=.4;let h=s.pan(e.pan+r.range(-.06,.06)),u=i.createGain();u.gain.value=e.near;let d=i.createGain();d.gain.value=e.far,o.connect(c).connect(l).connect(h),h.connect(u).connect(n.dry),h.connect(d).connect(n.wet);let f=i.createOscillator();f.frequency.value=e.kind==="dove"?r.range(17,24):r.range(26,44);let m=i.createGain();m.gain.value=e.pitch*(e.kind==="dove"?.006:.011),f.connect(m).connect(o.frequency);let v=e.pitch*r.range(.97,1.03),g=r.range(.55,1),p=r.range(.92,1.14),_=t;for(let[b,y,D,P,M,C]of a){let w=P*p*r.range(.93,1.07),x=C*g*r.range(.8,1);o.frequency.setValueAtTime(v*b,_),o.frequency.exponentialRampToValueAtTime(v*y*r.range(.99,1.01),_+w*.42),o.frequency.exponentialRampToValueAtTime(v*D,_+w),c.gain.setValueAtTime(0,_),c.gain.linearRampToValueAtTime(x*.75,_+w*.18),c.gain.linearRampToValueAtTime(x,_+w*.45),c.gain.linearRampToValueAtTime(x*.4,_+w*.8),c.gain.linearRampToValueAtTime(0,_+w),_+=w+M*p+.004}return f.start(t),f.stop(_+.03),s.once(o,[c,l,h,u,d,f,m],t,_+.03),_}function iy(n,e,t,i){let{ctx:s,rnd:r}=n,a=146.83,o=s.createGain();o.gain.value=.054*i;let c=s.createGain();c.gain.value=.55,o.connect(n.input),o.connect(c).connect(t.input);let l=null;for(let[m,v,g,p]of Cf)for(let _ of p?[-.5,.5]:[0]){let b=s.createOscillator(),y=s.createGain();b.frequency.value=a*m+_*p;let D=v*(p?_<0?.74:.34:1);y.gain.setValueAtTime(0,e),y.gain.linearRampToValueAtTime(D,e+.006+.01/m),y.gain.setTargetAtTime(D*.62,e+.03,.12),y.gain.setTargetAtTime(0,e+.45,g*.55);let P=e+Math.min(an.bell.length,.45+g*4.2);y.gain.setTargetAtTime(0,P-g*.45,g*.07),b.connect(y).connect(o),n.once(b,[y],e,P),(!l||P>l.stop)&&(l={o:b,stop:P})}let h=s.createBufferSource();h.buffer=n.noise("brown"),h.loop=!0;let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=.6;let d=s.createGain();d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(3.2,e+.006),d.gain.setTargetAtTime(0,e+.012,.022),h.connect(u).connect(d).connect(o),n.once(h,[u,d],e,e+.35);let f=l.o.onended;n.live+=2,l.o.onended=()=>{f(),o.disconnect(),c.disconnect(),n.live-=2}}function sy(n,e,t,i){let{ctx:s,rnd:r}=n,a=293.66,o=s.createGain();o.gain.value=.027*i;let c=s.createGain();c.gain.value=.9,o.connect(n.input),o.connect(c).connect(t.input);let l=e+an.light.length,h;[[1,.8,1.9,.24],[1.5,1,2.3,.31],[2,.55,2.8,.43],[3,.24,3.3,0],[4,.1,3.6,0]].forEach(([v,g,p,_])=>{for(let b of _?[-.5,.5]:[0]){let y=s.createOscillator(),D=s.createGain();y.frequency.value=a*v+b*_;let P=g*(_?b<0?.76:.3:1);D.gain.setValueAtTime(0,e),D.gain.setTargetAtTime(P,e+.02,p*.45),D.gain.setTargetAtTime(0,e+p+1.2,1.15),D.gain.setTargetAtTime(0,l-.5,.09),y.connect(D).connect(o),n.once(y,[D],e,l),h=y}});let u=s.createBufferSource();u.buffer=n.noise("pink"),u.loop=!0;let d=s.createBiquadFilter();d.type="bandpass",d.frequency.value=a*2,d.Q.value=5;let f=s.createGain();f.gain.setValueAtTime(0,e),f.gain.setTargetAtTime(1.3,e+.02,1),f.gain.setTargetAtTime(0,e+3,.9),u.connect(d).connect(f).connect(o),n.once(u,[d,f],e,l-1);let m=h.onended;n.live+=2,h.onended=()=>{m(),o.disconnect(),c.disconnect(),n.live-=2}}function ry(n,e,t,i,s){let{ctx:r}=n,a=s?rn.in:rn.out,o=r.createBufferSource();o.buffer=n.noise("pink"),o.loop=!0;let c=r.createBiquadFilter();c.type="bandpass",c.Q.value=s?1.5:1.1;let l=r.createBiquadFilter();l.type="lowpass",l.Q.value=.5,l.frequency.value=s?1900:1200;let h=r.createGain(),u=r.createGain();u.gain.value=.35,c.frequency.setValueAtTime(s?420:760,e),c.frequency.linearRampToValueAtTime(s?980:300,e+a);let d=new Float32Array(65),f=.24*i;for(let m=0;m<65;m++){let v=m/64;d[m]=f*(s?Math.pow(Math.sin(Math.PI*Math.pow(v,1.25)),1.4):Math.pow(Math.sin(Math.PI*Math.pow(v,.6)),1.5))}d[0]=0,d[64]=0,h.gain.setValueAtTime(0,0),h.gain.setValueCurveAtTime(d,e,a),o.connect(c).connect(l).connect(h),h.connect(n.input),h.connect(u).connect(t.input),n.once(o,[c,l,h,u],e,e+a+.02)}function Gc(n,{level:e,slits:t,slow:i=5}){let s=n.noise("pink");t.forEach(([r,a,o,c])=>{let l=n.filter("bp",r,a),h=n.gain(e*o*.08),u=n.pan(c);n.sway(l.detune,420,i*.8),n.sway(h.gain,e*o*1.05,i,"gust"),s.connect(l).connect(h).connect(u),n.send(u,.86,0)})}function Wc(n,e,t){let i=n.noise("brown",.93),s=n.filter("lp",t,.5),r=n.gain(e);n.sway(r.gain,e*.25,7),i.connect(s).connect(r),n.send(r,1,0)}function Qa(n,e){for(let{first:t,gap:i,...s}of e)n.every(t,r=>ny(n,s,r)+n.rnd.range(i[0],i[1]))}function ay(){let n=null,e=null,t=null,i=0,s={name:null,seconds:4},r=!1,a=!1,o=!1,c=null,l=new Map,h=y=>{try{return y()}catch{return}},u=()=>r||a;function d(){!e||n.state!=="running"||h(()=>e.pump(n.currentTime+1.4,n.currentTime))}function f(y){y&&!i&&(i=setInterval(d,400)),!y&&i&&(clearInterval(i),i=0)}let m=0;function v(y){if(!o)return;clearTimeout(m),Yd(!u());let D=n.currentTime;h(()=>{if(u())t.gain.cancelScheduledValues(D),t.gain.setTargetAtTime(0,D,y/4),m=setTimeout(()=>{u()&&(f(!1),h(()=>n.suspend().catch(()=>{})))},y*1e3+400);else{let P=()=>{let M=n.currentTime;t.gain.cancelScheduledValues(M),t.gain.setTargetAtTime(1,M+.02,y/3);for(let C of e.scenes)C.wake&&!C.out&&C.wake(M);f(!0),d()};n.state==="running"?P():n.resume().then(()=>{u()||P()},()=>{})}})}function g(){let{name:y,seconds:D}=s,P=n.currentTime+.05,M=e.current;if(!(M&&M.name===y)){if(y===null){M&&M.release(P,Nr(D,.08,30)),e.music.stop(P,Math.max(.3,D/4));return}e.startScene(y,D,P),d()}}async function p(){return o?(!u()&&n.state!=="running"&&h(()=>n.resume().catch(()=>{})),!0):c||(c=(async()=>{try{let y=window.AudioContext||window.webkitAudioContext;if(!y)return!1;Yd(!0),n??(n=new y({latencyHint:"playback"}));let D=n.resume(),P=n.createBufferSource();if(P.buffer=n.createBuffer(1,1,n.sampleRate),P.connect(n.destination),P.start(0),P.onended=()=>P.disconnect(),await Promise.race([D,new Promise(E=>{setTimeout(E,5e3)})]),n.state!=="running")return!1;await Promise.race([Mo(),new Promise(E=>setTimeout(E,1500))]),e=new ph(n),t=n.createGain(),t.gain.value=0,e.output.connect(t).connect(n.destination),o=!0,a=document.hidden,document.addEventListener("visibilitychange",()=>{a=document.hidden,v(a?.5:1.6)});let M=()=>{!u()&&n.state!=="running"&&h(()=>n.resume().then(()=>f(!0),()=>{}))};window.addEventListener("pointerdown",M,{passive:!0}),window.addEventListener("keydown",M,{passive:!0}),v(4),s.name&&g();let C=["court","hall","void","open"].map(E=>()=>e.warmUp(E)).concat(["door","step","match","incense","wood","dissolve","water","lamp","paper"].map(E=>()=>{e.objects.get(E)?.length||e.object(E)})).concat(e.music.warm()),w=window.requestIdleCallback?E=>window.requestIdleCallback(E,{timeout:3e3}):E=>setTimeout(E,250),x=()=>{let E=C.shift();E&&(h(E),w(x))};return w(x),!0}catch{return!1}finally{c=null}})(),c)}function _(y,D=4){let P=y==null||y==="none"?null:y;P!==null&&!fh.includes(P)||(s={name:P,seconds:Number.isFinite(D)?D:4},o&&h(g))}function b(y,D={}){if(!o||u()||n.state!=="running"||!Object.hasOwn(an,y))return 0;let P=n.currentTime;return P-(l.get(y)??-1)<.08?0:(l.set(y,P),h(()=>e.playCue(y,P+.02+(D.delay||0),D))??0)}return{unlock:p,setScene:_,cue:b,setMuted(y){let D=!!y;D!==r&&(r=D,v(D?.5:1.2))},note(y,D=.5,P=0){!o||u()||n.state!=="running"||h(()=>e.music.play(y,n.currentTime+.03,D,P))},get muted(){return r},get ready(){return o},get stats(){return o?{nodes:e.live,scenes:e.scenes.length,spaces:e.spaces.size,state:n.state}:null}}}async function oy({timeline:n,seconds:e,sampleRate:t=48e3,seed:i=7,wallStart:s=0}){let r=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new r(2,Math.ceil(e*t),t),o=new ph(a,{seed:i,wallClock:()=>s});o.output.connect(a.destination);for(let c of[...n].sort((l,h)=>l.at-h.at))o.pump(c.at,0),c.scene&&o.startScene(c.scene,c.fade??.5,c.at),c.cue&&o.playCue(c.cue,c.at,c.options);return o.pump(e,0),a.startRendering()}var fh,an,Gn,jn,Nr,rn,Vn,xn,Zd,Xc,Ir,ph,$d,Ef,Cf,Kd,Jd,jd,ly=Xt(()=>{fh=["gate","incense","hall","threshold","islands","silence","leave"],an={door:{length:5.4,marks:{knock:0,open:1.3,stop:4.05}},step:{length:.5,marks:{}},match:{length:2.4,marks:{strike:0,flame:.24}},incense:{length:2.4,marks:{ash:0,rim:.66}},bell:{length:16,marks:{strike:0}},wood:{length:.6,marks:{}},light:{length:9,marks:{peak:3.2}},dissolve:{length:4.6,marks:{}},water:{length:2.4,marks:{touch:.05}},lamp:{length:3.4,marks:{place:0,flame:.8}},breathIn:{length:4,marks:{}},breathOut:{length:6,marks:{}},paper:{length:1.4,marks:{}}},Gn=Math.PI*2,jn=n=>Math.pow(10,n/20),Nr=(n,e,t)=>Math.min(t,Math.max(e,n)),rn={period:12,in:4,hold:2,out:6},Vn=(n,e)=>(t,i)=>(1-Math.exp(-t/n))*Math.exp(-t/e)*Math.min(1,(1-i)*8),xn=(n,e,t=1)=>Array.from({length:t},()=>new Float32Array(Math.ceil(n*e))),Zd={door(n,e,{knock:t=!0}={}){let i=t?0:-1.25,s=xn(n,an.door.length+i),r=s[0];if(t)for(let[d,f]of[[.01,1],[.47,.72]])[[92,.085,.6],[167,.06,.5],[251,.04,.3]].forEach(([m,v,g])=>Yt(r,n,d,m,v,g*f)),[[418,.11,.2],[887,.13,.15],[1327,.08,.1],[1961,.06,.06],[2790,.035,.03]].forEach(([m,v,g])=>Yt(r,n,d+.001,m*e.range(.995,1.005),v,g*f)),Ut(r,n,e,d,.06,Vn(.001,.008),[ct("lp",1400,.7,n)]);let a=1.3+i,o=3.95+i,c=new Float32Array(r.length),l=a;for(;l<o;){let d=(l-a)/(o-a),f=13+30*Math.sin(Math.PI*Math.pow(d,.8))+6*Math.sin(d*17),m=Math.pow(Math.sin(Math.PI*d),.8)*e.range(.35,1),v=Math.floor(n*e.range(8e-4,.0016)),g=Math.floor(l*n);for(let p=0;p<v&&g+p<c.length;p++)c[g+p]+=m*.5*(1-Math.cos(Gn*p/v));l+=1/f*e.range(.72,1.3)}let h=[[178,7,1.1],[326,10,1],[548,12,.7],[905,12,.36],[1420,9,.14]].map(([d,f,m])=>[ct("bp",d,f,n),m]);for(let d=0;d<r.length;d++){let f=0;for(let[m,v]of h)f+=m(c[d])*v;r[d]+=f*2.4}Ut(r,n,e,a-.1,o-a+.4,(d,f)=>2.6*Math.pow(Math.sin(Math.PI*f),1.4),[ct("lp",130,.7,n),ct("lp",130,.7,n)]);let u=4.05+i;return[[61,.15,.42],[104,.1,.32],[149,.07,.2],[233,.04,.09]].forEach(([d,f,m])=>Yt(r,n,u,d,f,m,{attack:.004})),Tn(s,n,jn(-10))},step(n,e){let t=xn(n,an.step.length),i=t[0],s=e.range(.92,1.08);Yt(i,n,.004,88*s,.026,.42,{attack:.003}),Yt(i,n,.004,171*s,.02,.4,{attack:.002}),Yt(i,n,.005,366*s,.012,.3,{attack:.0015}),Ut(i,n,e,.004,.09,(a,o)=>1.6*Vn(.0015,.013)(a,o),[ct("lp",950*s,.7,n)]);let r=e.range(.028,.045);return Ut(i,n,e,r,.24,(a,o)=>.6*Vn(.012,.045)(a,o),[ct("bp",1700*s,.6,n),ct("lp",3800,.7,n)]),Yt(i,n,r+.075,118*s,.02,.24,{attack:.004}),Tn(t,n,jn(-15))},match(n,e){let t=xn(n,an.match.length),i=t[0],s=1,r=0;Ut(i,n,e,.005,.27,(c,l)=>(--r<0&&(r=Math.floor(n*e.range(.002,.008)),s=e.range(.25,1)),.8*s*Math.sin(Math.PI*Math.pow(l,.7))),[ct("hp",1500,.7,n),ct("bp",3400,.5,n),ct("lp",6500,.7,n)]),Ut(i,n,e,.22,1.1,(c,l)=>1.5*Vn(.05,.2)(c,l),[ct("lp",1300,.6,n),ct("hp",160,.7,n)]);let a=.5,o=.5;return Ut(i,n,e,.4,1.95,(c,l)=>(e.next()<14/n&&(o=e.range(.25,1)),a+=(o-a)*9e-4,.5*a*Math.min(1,c/.25)*Math.pow(1-l,1.5)),[ct("bp",420,.7,n)]),Tn(t,n,jn(-17))},incense(n,e){let t=xn(n,an.incense.length),i=t[0];for(let s=0;s<46;s++){let r=s/46;Ut(i,n,e,.01+.42*Math.pow(r,.9)+e.range(0,.01),e.range(.006,.018),(a=>(o,c)=>a*Math.sin(Math.PI*c))(e.range(.2,.8)*(1-r*.7)),[ct("bp",e.range(800,2400),1.1,n)])}return Yt(i,n,.4,151,.035,.16,{attack:.006}),[[1187,.34,.1],[2263,.2,.05],[3391,.11,.025],[742,.26,.05]].forEach(([s,r,a])=>Yt(i,n,.66,s,r,a,{attack:.002})),Ut(i,n,e,.9,1.4,(s,r)=>.05*Math.sin(Math.PI*r),[ct("bp",1500,.6,n)]),Tn(t,n,jn(-19))},wood(n,e){let t=xn(n,an.wood.length),i=t[0],s=e.range(.84,1.16),r=e.next()<.45;for(let[a,o]of r?[[.004,.55],[e.range(.07,.16),1]]:[[.004,1]])[[146,.05,.55],[331,.055,.7],[774,.032,.4],[1306,.02,.2],[2170,.011,.09]].forEach(([c,l,h])=>Yt(i,n,a,c*s*e.range(.985,1.015),l,h*o)),Ut(i,n,e,a,.03,(c,l)=>.3*o*Vn(8e-4,.004)(c,l),[ct("bp",1300*s,.8,n)]);return Tn(t,n,jn(-17))},dissolve(n,e){let t=an.dissolve.length,i=xn(n,t,2),s=.03;for(;s<t-.4;){let r=s/t,a=e.range(420,1500)*(1+r*1.7),o=e.range(.004,.02)*(1+r),c=Math.pow(e.next(),2.2)*Math.pow(1-r,1.5)*Math.min(1,s/.35)*.6,l=e.range(-1,1)*(.25+.75*r);Yt(i[0],n,s,a,o,c*Math.sqrt((1-l)/2)),Yt(i[1],n,s,a,o,c*Math.sqrt((1+l)/2)),s+=e.range(.3,1.7)/(85*Math.pow(1-r,2.4)+3)}for(let r of i)Ut(r,n,e,0,t,(a,o)=>.13*Math.pow(Math.sin(Math.PI*Math.pow(o,.42)),2),[ct("bp",1900,.5,n)]),Ut(r,n,e,0,2.6,(a,o)=>.7*Math.pow(Math.sin(Math.PI*Math.pow(o,.6)),2),[ct("lp",260,.7,n)]);return Tn(i,n,jn(-17))},water(n,e){let t=xn(n,an.water.length),i=t[0],s=e.range(.9,1.12);return Ut(i,n,e,.045,.05,(r,a)=>.2*Vn(.002,.01)(r,a),[ct("bp",1900,.8,n)]),[[.055,412,.055,.8,1.5],[.175,655,.032,.36,1.4],[.31,530,.04,.22,1.45],[.56,790,.022,.1,1.35],[.83,610,.03,.06,1.4]].forEach(([r,a,o,c,l])=>Yt(i,n,r*e.range(.94,1.08),a*s,o,c,{attack:.004,bend:l})),Ut(i,n,e,.05,2.2,(r,a)=>.5*(.6+.4*Math.sin(Gn*1.7*r))*Math.min(1,r/.12)*Math.pow(1-a,2.4),[ct("lp",540,.8,n),ct("hp",140,.7,n)]),Tn(t,n,jn(-16))},lamp(n,e){let t=xn(n,an.lamp.length),i=t[0];for(let[a,o]of[[.006,1],[.105,.38],[.165,.16]])[[208,.03,.4],[1136,.05,.34],[2417,.034,.16],[3560,.02,.07]].forEach(([c,l,h])=>Yt(i,n,a,c*e.range(.99,1.01),l,h*o,{attack:.002}));Ut(i,n,e,.78,.8,(a,o)=>1.5*Vn(.045,.13)(a,o),[ct("lp",760,.7,n),ct("hp",120,.7,n)]);let s=.5,r=.5;return Ut(i,n,e,.9,2.45,(a,o)=>(e.next()<11/n&&(r=e.range(.2,1)),s+=(r-s)*8e-4,.8*s*Math.min(1,a/.3)*Math.pow(1-o,1.3)),[ct("bp",360,.8,n)]),Tn(t,n,jn(-16))},paper(n,e){let t=xn(n,an.paper.length,2),i=[[.02,.46,1],[.56,.36,.7]];return t.forEach((s,r)=>{for(let[a,o,c]of i){let l=Math.floor(o*150);for(let h=0;h<l;h++){let u=e.next(),d=c*Math.pow(e.next(),2.6)*Math.pow(Math.sin(Math.PI*u),1.2)*(r?.8:1);Ut(s,n,e,a+u*o,e.range(.002,.007),(f,m)=>d*Math.sin(Math.PI*m),[ct("bp",e.range(1300,4600),1,n)])}Ut(s,n,e,a,o,(h,u)=>.16*c*Math.pow(Math.sin(Math.PI*u),1.5),[ct("bp",2500,.5,n),ct("lp",5200,.7,n)])}Ut(s,n,e,.99,.2,(a,o)=>.6*Vn(.01,.035)(a,o),[ct("lp",420,.7,n)])}),Tn(t,n,jn(-17))},ember(n,e){let t=xn(n,.16),i=t[0],s=e.next()<.4?2:1;for(let r=0;r<s;r++){let a=.003+r*e.range(.02,.07),o=e.range(620,2300);Yt(i,n,a,o,e.range(.004,.012),.8/(r+1),{attack:9e-4}),Yt(i,n,a,o*.37,e.range(.008,.018),.5/(r+1),{attack:.0014}),Ut(i,n,e,a,.03,(c,l)=>.5*Vn(9e-4,.005)(c,l),[ct("bp",o*1.4,.8,n)])}return Tn(t,n,.5)},tile(n,e){let t=xn(n,.3),i=t[0],s=e.range(.85,1.2);for(let[r,a]of e.next()<.5?[[.004,1],[e.range(.05,.12),.45]]:[[.004,1]])[[312,.014,.6],[547,.01,.55],[861,.007,.4],[1390,.004,.25]].forEach(([o,c,l])=>Yt(i,n,r,o*s*e.range(.96,1.04),c,l*a,{attack:.0014})),Ut(i,n,e,r,.12,(o,c)=>1.1*a*Vn(.0015,.018)(o,c),[ct("bp",980*s,.5,n)]);return Tn(t,n,.5)},creak(n,e){let t=e.range(.7,1.3),i=xn(n,t+.35),s=i[0],r=new Float32Array(s.length),a=e.range(16,26),o=e.range(-6,16),c=.02;for(;c<t;){let u=c/t,d=Math.pow(Math.sin(Math.PI*u),1.1)*e.range(.3,1),f=Math.floor(n*e.range(9e-4,.0018)),m=Math.floor(c*n);for(let v=0;v<f&&m+v<r.length;v++)r[m+v]+=d*.5*(1-Math.cos(Gn*v/f));c+=e.range(.7,1.35)/(a+o*u)}let l=e.range(.8,1.2),h=[[212,9,1],[407,12,1],[689,14,.55],[1130,12,.22]].map(([u,d,f])=>[ct("bp",u*l,d,n),f]);for(let u=0;u<s.length;u++){let d=0;for(let[f,m]of h)d+=f(r[u])*m;s[u]=d}return Tn(i,n,.5)}},Xc={step:4,wood:3,water:2,ember:8,creak:3,tile:5},Ir={open:{seconds:2.6,rt:2,pre:.045,bright:5200,dark:1500,build:.05,taps:[[.061,.5],[.097,.42],[.148,.36],[.211,.25]]},court:{seconds:1.9,rt:1.4,pre:.012,bright:4600,dark:1300,build:.012,taps:[[.019,.6],[.031,.5],[.047,.42],[.073,.3]]},hall:{seconds:6,rt:5.8,pre:.026,bright:3600,dark:620,build:.04,taps:[[.028,.5],[.043,.46],[.067,.36],[.094,.3]]},void:{seconds:5.5,rt:6.2,pre:.05,bright:2600,dark:480,build:.55,taps:[]}},ph=class th{constructor(e,{seed:t,wallClock:i}={}){this.ctx=e,this.rnd=ty(t??Math.floor(Math.random()*4294967295)),this.wallClock=i||(()=>Date.now()/1e3-e.currentTime),this.spaces=new Map,this.objects=new Map,this.scenes=[],this.live=0,this.input=e.createGain();let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=30,s.Q.value=.6;let r=e.createWaveShaper();r.curve=th.ceilingCurve(),this.output=e.createGain(),this.amb=e.createGain(),this.amb.gain.value=1.3;let a=e.createWaveShaper(),o=e.createGain();a.curve=th.ceilingCurve(.62,.3),o.gain.value=1.5,this.input.connect(s).connect(r).connect(this.amb).connect(o),o.connect(a).connect(this.output),this.music=new ey(this,o)}static ceilingCurve(e=.34,t=.15){let i=new Float32Array(8193);for(let s=0;s<8193;s++){let r=s/8192*2-1,a=Math.abs(r),o=a<=e?a:e+t*Math.tanh((a-e)/t);i[s]=Math.sign(r)*o}return i}noise(e){if(this.noises??(this.noises={}),this.noises[e])return this.noises[e];let{ctx:t,rnd:i}=this,s=t.sampleRate,r=Math.floor(s*(e==="brown"?8.7:7.1)),a=Math.floor(s*.5),o=t.createBuffer(2,r,s);for(let c=0;c<2;c++){if(kh(o.getChannelData(c),r,a,e==="brown",i))continue;let l=new Float32Array(r+a),h=0;if(e==="brown"){let f=0;for(let m=0;m<l.length;m++)f=f*.9965+(i.next()*2-1)*.09,l[m]=f}else{let f=0,m=0,v=0;for(let g=0;g<l.length;g++){let p=i.next()*2-1;f=.99765*f+p*.099046,m=.963*m+p*.2965164,v=.57*v+p*1.0526913,l[g]=f+m+v+p*.1848}}let u=o.getChannelData(c);for(let f=0;f<r;f++){let m=l[f];if(f<a){let v=f/a*Math.PI*.5;m=m*Math.sin(v)+l[r+f]*Math.cos(v)}u[f]=m,h+=m*m}let d=.2/Math.sqrt(h/r);for(let f=0;f<r;f++)u[f]*=d}return this.noises[e]=o,o}drift(e="even"){if(this.drifts??(this.drifts={}),this.drifts[e])return this.drifts[e];let t=64,i=64,s=Array.from({length:t},(o,c)=>e==="gust"?c%4===1?this.rnd.range(.55,1):Math.pow(this.rnd.next(),2)*.35:this.rnd.range(-1,1)),r=this.ctx.createBuffer(1,t*i,8e3),a=r.getChannelData(0);for(let o=0;o<a.length;o++){let c=Math.floor(o/i),l=.5-.5*Math.cos(o%i/i*Math.PI);a[o]=s[c]*(1-l)+s[(c+1)%t]*l}return this.drifts[e]=r,r}waves(){if(!this.waveCache){let e=t=>{let i=new Float32Array(t.length+1);return t.forEach((s,r)=>{i[r+1]=s}),this.ctx.createPeriodicWave(new Float32Array(i.length),i,{disableNormalization:!0})};this.waveCache={whistle:e([1,.09,.035]),coo:e([1,.22,.06,.02])}}return this.waveCache}object(e,t){let i=t&&t.knock===!1?`${e}:quiet`:e,s=this.objects.get(i)||[];if(this.objects.set(i,s),s.length<(Xc[e]||1)){let r=Zd[e](this.ctx.sampleRate,this.rnd,t),a=this.ctx.createBuffer(r.length,r[0].length,this.ctx.sampleRate);return r.forEach((o,c)=>a.getChannelData(c).set(o)),s.push(a),a}return this.rnd.pick(s)}space(e,t){var s;let i=this.spaces.get(e);if(!i){this.impulses??(this.impulses={}),(s=this.impulses)[e]??(s[e]=eh(this.ctx,Ir[e],this.rnd));let r=this.ctx.createGain(),a=this.ctx.createConvolver();a.normalize=!1,a.buffer=this.impulses[e],r.connect(a).connect(this.input),i={input:r,conv:a,until:0},this.spaces.set(e,i),this.live+=2}return i.until=Math.max(i.until,t),i}warmUp(e){var t;this.impulses??(this.impulses={}),Ir[e]&&((t=this.impulses)[e]??(t[e]=eh(this.ctx,Ir[e],this.rnd)))}pan(e){if(!this.ctx.createStereoPanner)return this.ctx.createGain();let t=this.ctx.createStereoPanner();return t.pan.value=Nr(e,-1,1),t}once(e,t,i,s){this.live+=1+t.length,e.onended=()=>{this.live-=1+t.length;try{e.disconnect()}catch{}for(let r of t)try{r.disconnect()}catch{}},e.start(i),e.stop(s)}startScene(e,t,i){this.music.scene(e,i,Nr(t,.08,30));let s=this.scenes[this.scenes.length-1],r=Nr(t,.08,30);s&&s.end===1/0&&s.release(i,r);let a=this.scenes.filter(l=>l.out&&i<l.end);a.length>2&&a.slice(0,a.length-2).forEach(l=>l.cut(i));let o=jd[e];if(!o)return null;let c=new $d(this,e,i,r);return o(c,this.rnd),this.scenes.push(c),c}get current(){let e=this.scenes[this.scenes.length-1];return e&&e.end===1/0?e:null}pump(e,t=0){this.music.pump(e,t);for(let i of this.scenes)i.pump(e,t);this.scenes=this.scenes.filter(i=>t>i.end+.4?(i.dispose(),!1):!0);for(let[i,s]of this.spaces)!this.scenes.some(r=>r.spaceName===i&&r.end===1/0)&&t>s.until+Ir[i].seconds+.5&&(s.input.disconnect(),s.conv.disconnect(),this.spaces.delete(i),this.live-=2)}playCue(e,t,i={}){let s=this.current,r=s?s.spaceName:"open",a=an[e];if(!a)return 0;let o=this.space(r,t+a.length+1),{ctx:c,rnd:l}=this,h=(i.gain??1)*(r==="void"?.75:1),u={open:.35,court:.4,hall:.55,void:.6}[r];if(e==="bell"||e==="light")return(e==="bell"?iy:sy)(this,t,o,h),a.length;if(e==="breathIn"||e==="breathOut")return ry(this,t,o,h,e==="breathIn"),e==="breathIn"&&this.music.breath(t),e==="breathIn"&&s&&s.syncBreath&&s.syncBreath(t),a.length;let d=c.createBufferSource();d.buffer=this.object(e,i),d.playbackRate.value=Xc[e]?l.range(.96,1.04):l.range(.99,1.01);let f=c.createGain();f.gain.value=h;let m=c.createGain();m.gain.value=h*u;let v=this.pan(i.pan??0);return d.connect(v),v.connect(f).connect(this.input),v.connect(m).connect(o.input),this.once(d,[v,f,m],t,t+d.buffer.duration/d.playbackRate.value+.02),a.length}},$d=class nh{constructor(e,t,i,s){this.engine=e,this.ctx=e.ctx,this.rnd=e.rnd,this.name=t,this.at=i,this.end=1/0,this.out=!1,this.nodes=[],this.sources=[],this.voices=[],this.spaceName=Kd[t];let r=e.space(this.spaceName,i+s),a=l=>{let h=this.gain(Jd[t]),u=this.gain(0),d=this.gain(1),f=this.gain(1);return h.connect(u).connect(d).connect(f).connect(l),u.gain.setValueCurveAtTime(nh.curve(!0),i,s),{input:h,fadeOut:d,cut:f}},o=a(e.input),c=a(r.input);this.buses=[o,c],this.dry=o.input,this.wet=c.input}static curve(e){let t=new Float32Array(65);for(let i=0;i<65;i++){let s=i/64*Math.PI*.5;t[i]=e?Math.sin(s):Math.cos(s)}return e||(t[64]=0),t}release(e,t){this.out=!0,this.end=e+t;for(let i of this.buses)i.fadeOut.gain.setValueCurveAtTime(nh.curve(!1),e,t);for(let i of this.sources)try{i.stop(this.end+.05)}catch{}this.engine.space(this.spaceName,this.end)}cut(e){if(!this.wasCut){this.wasCut=!0;for(let t of this.buses)t.cut.gain.setValueAtTime(1,e),t.cut.gain.linearRampToValueAtTime(0,e+.25);this.end=Math.min(this.end,e+.25);for(let t of this.sources)try{t.stop(e+.3)}catch{}}}dispose(){for(let e of this.nodes)try{e.disconnect()}catch{}this.engine.live-=this.nodes.length,this.nodes=[],this.sources=[],this.voices=[]}keep(e){return this.nodes.push(e),this.engine.live+=1,e}gain(e){let t=this.keep(this.ctx.createGain());return t.gain.value=e,t}pan(e){return this.keep(this.engine.pan(e))}filter(e,t,i){let s=this.keep(this.ctx.createBiquadFilter());return s.type={lp:"lowpass",hp:"highpass",bp:"bandpass"}[e],s.frequency.value=t,s.Q.value=i,s}noise(e,t=1){let i=this.keep(this.ctx.createBufferSource());return i.buffer=this.engine.noise(e),i.loop=!0,i.playbackRate.value=t,i.start(this.at,this.rnd.range(0,i.buffer.duration)),this.sources.push(i),i}tone(e,{wave:t}={}){let i=this.keep(this.ctx.createOscillator());return t&&i.setPeriodicWave(t),i.frequency.value=e,i.start(this.at),this.sources.push(i),i}sway(e,t,i,s){let r=this.keep(this.ctx.createBufferSource());r.buffer=this.engine.drift(s),r.loop=!0,r.playbackRate.value=r.buffer.duration/(64*i);let a=this.gain(t);if(r.connect(a).connect(e),r.start(this.at,this.rnd.range(0,r.buffer.duration)),this.sources.push(r),t>100)try{e.automationRate="k-rate"}catch{}}send(e,t,i){return t>0&&e.connect(this.gain(t)).connect(this.dry),i>0&&e.connect(this.gain(i)).connect(this.wet),e}every(e,t){this.voices.push({next:this.at+e,fire:t})}pump(e,t){for(let i of this.voices)for(i.next<t&&(i.next=i.realign?i.realign(t):t+.05);i.next<e&&i.next<this.end;)i.next=Math.max(i.next+.05,i.fire(i.next))}object(e,t,{gain:i,rate:s=1,pan:r=0,dry:a=.3,wet:o=.8,soften:c=0}){let{ctx:l,engine:h}=this,u=l.createBufferSource();u.buffer=h.object(e),u.playbackRate.value=s;let d=h.pan(r),f=l.createGain(),m=l.createGain();f.gain.value=i*a,m.gain.value=i*o;let v=[d,f,m];if(c){let g=l.createBiquadFilter();g.type="lowpass",g.frequency.value=c,g.Q.value=.5,u.connect(g).connect(d),v.push(g)}else u.connect(d);d.connect(f).connect(this.dry),d.connect(m).connect(this.wet),h.once(u,v,t,t+u.buffer.duration/s+.02)}},Ef={bulbul:[[[.86,1,.92,.11,.06,.7],[1.1,1.22,1.04,.13,.05,1],[.94,.9,.78,.2,0,.8]],[[1,1.16,1.08,.09,.07,.6],[.88,.84,.86,.1,.05,.8],[1.12,1.24,1,.17,.06,1],[.86,.82,.76,.12,0,.5]],[[1.05,1.18,.96,.18,.1,.9],[.98,1.04,.84,.2,0,.7]],[[.9,.94,.88,.08,.05,.5],[.9,.95,.88,.08,.06,.6],[1.14,1.26,.92,.24,0,1]]],dove:[[[.97,1,.98,.2,.12,.6],[.98,1.03,.99,.24,.2,.75],[1,1.05,.96,.46,0,1]],[[.98,1.02,.99,.22,.14,.7],[1,1.05,.97,.44,.24,1],[.97,.99,.95,.2,0,.5]]],whiteEye:[[[1,1.06,.88,.09,.09,.8],[.98,1.02,.86,.08,0,.6]],[[1.04,1.08,.9,.08,.07,.7],[1,1.05,.87,.08,.1,.9],[.96,.99,.84,.1,0,.5]]]},Cf=[[1,1,11,.42],[2,.8,8.6,.55],[3,.62,7,.7],[4,.3,5,0],[5,.2,3.6,.9],[6,.13,2.4,0],[8,.07,1.4,0]],Kd={gate:"open",incense:"court",hall:"hall",threshold:"void",islands:"void",silence:"open",leave:"open"},Jd={gate:1.3,incense:1.55,hall:1.75,threshold:.95,islands:2.5,silence:.9,leave:1.45},jd={gate(n){Wc(n,.11,420),Gc(n,{level:.95,slits:[[360,3.4,1,-.45],[610,5.5,.75,.4],[1180,9,.22,.1]],slow:2.6}),Qa(n,[{kind:"bulbul",pitch:2350,pan:-.55,near:.019,far:.1,air:3600,first:3.2,gap:[6,12]},{kind:"dove",pitch:505,pan:.6,near:.014,far:.075,air:1500,first:8.5,gap:[11,19]},{kind:"bulbul",pitch:2620,pan:.3,near:.008,far:.062,air:3e3,first:12.5,gap:[13,24]}])},incense(n,e){let t=n.noise("brown");[[64,14,.52],[97,16,.44],[181,18,.54],[263,20,.38]].forEach(([l,h,u])=>{let d=n.filter("bp",l,h),f=n.gain(u);n.sway(f.gain,u*.35,5.5),t.connect(d).connect(f),n.send(f,.69,0)}),Wc(n,.045,500);let i=n.noise("pink",.8),s=n.filter("bp",260,.7),r=n.gain(.3),a=n.gain(.75);n.sway(r.gain,.2,.085),n.sway(a.gain,.25,3.1),i.connect(s).connect(r).connect(a),n.send(a,.84,0);let o=n.filter("bp",900,.8),c=n.gain(.04);n.sway(c.gain,.035,.13),i.connect(o).connect(c),n.send(c,.85,0),n.every(.8,l=>{let h=Math.pow(e.next(),2.4);return n.object("ember",l,{gain:.04+.3*h,rate:e.range(.7,1.25),pan:e.range(-.3,.3),dry:.7,wet:.35,soften:4200}),l+(e.next()<.35?e.range(.05,.3):e.range(.7,3.4))}),Qa(n,[{kind:"dove",pitch:488,pan:-.7,near:.003,far:.028,air:1100,first:14,gap:[18,30]}])},hall(n,e){let t=n.noise("brown",.8),i=n.filter("lp",210,.6),s=n.gain(.13);n.sway(s.gain,.03,8),t.connect(i).connect(s),n.send(s,1,0),[[104,12,.34],[156,15,.32],[233,17,.26]].forEach(([r,a,o])=>{let c=n.filter("bp",r,a),l=n.gain(o);n.sway(l.gain,o*.4,7),t.connect(c).connect(l),n.send(l,.61,0)}),Gc(n,{level:.37,slits:[[290,3,1,-.2],[470,5,.6,.25]],slow:3.6}),n.every(4.2,r=>{let a=e.next()<.38;return n.object(a?"creak":"wood",r,{gain:a?e.range(.06,.12):e.range(.2,.5),rate:e.range(.72,1.02),pan:e.range(-.7,.7),dry:.3,wet:.85,soften:2400}),r+e.range(5,13)})},threshold(n,e){let t=n.noise("brown",.7),i=n.filter("lp",240,.5),s=n.gain(.12);s.gain.setValueAtTime(.12,n.at),s.gain.linearRampToValueAtTime(.03,n.at+24),t.connect(i).connect(s),n.send(s,1,0);let r=146.83;[[1,1,.62,0],[2,1.5,.62,-.35],[3,2,.5,.45],[4,3,.28,-.7],[5,4,.2,.8],[6,5,.14,-.95],[8,6,.09,1]].forEach(([a,o,c,l],h)=>{let u=n.tone(r*a),d=n.gain(c*.024),f=n.pan(0);u.frequency.setValueAtTime(r*a,n.at),u.frequency.exponentialRampToValueAtTime(r*o*e.range(.997,1.003),n.at+20+h),f.pan&&(f.pan.setValueAtTime(0,n.at),f.pan.linearRampToValueAtTime(l,n.at+22)),n.sway(d.gain,c*.015,2.4+h*.45),u.connect(d).connect(f),n.send(f,.42,.8)}),n.every(2.5,a=>(n.object("tile",a,{gain:e.range(.05,.13),rate:e.range(.8,1.25),pan:e.range(-.9,.9),dry:.2,wet:.9,soften:2200}),a+e.range(2.2,6)))},islands(n,e){let t=n.gain(.03),i=n.gain(0);[[146.8,.72,t],[146.9,.12,t],[220.1,.5,t],[293.8,.18,i],[440.1,.07,i]].forEach(([f,m,v])=>{let g=n.tone(f),p=n.gain(m*.0085);g.connect(p).connect(v)}),n.send(t,.9,0),n.send(i,.94,0);let s=n.noise("pink",.6),r=n.filter("bp",340,.8),a=n.gain(0);s.connect(r).connect(a),n.send(a,.7,0);let o=f=>{for(let[m,v,g,p]of[[t.gain,1,1.35,1.75],[i.gain,1,1.9,1.2],[a.gain,.016,1.6,1.3]])m.setTargetAtTime(v,f,g),m.setTargetAtTime(m===t.gain?.02:0,f+rn.in+rn.hold,p)},c=f=>n.engine.wallClock()+f,l=f=>{let m=c(f)%rn.period;return f+(m<.05?0:rn.period-m)},h={next:l(n.at),fire:f=>(o(f),l(f+1)),realign:l};n.voices.push(h);let u=c(n.at)%rn.period;u<rn.in+rn.hold-.5&&(t.gain.setTargetAtTime(1,n.at,1.35),t.gain.setTargetAtTime(.02,n.at+rn.in+rn.hold-u,1.75));let d=f=>{for(let m of[t.gain,i.gain,a.gain])m.cancelScheduledValues(f)};n.wake=f=>{d(f),t.gain.setTargetAtTime(.02,f,1),h.next=l(f+.1)},n.syncBreath=f=>{d(f),o(f),h.next=l(f+rn.period-.6),h.next<f+rn.period-.5&&(h.next+=rn.period)},n.every(17,f=>(n.object("water",f,{gain:e.range(.05,.1),rate:e.range(1.1,1.5),pan:e.range(-.7,.7),dry:.05,wet:.9,soften:1800}),f+e.range(24,46)))},silence(n){let e=(c,l,h,u)=>{c.setValueAtTime(0,n.at),c.setValueAtTime(0,n.at+h),c.linearRampToValueAtTime(l,n.at+u)},t=n.noise("brown",.93),i=n.filter("lp",420,.5),s=n.gain(0);e(s.gain,.05,12,27),t.connect(i).connect(s),n.send(s,1,0);let r=n.noise("pink"),a=n.filter("bp",380,3),o=n.gain(0);e(o.gain,.1,15,30),n.sway(a.detune,380,5),r.connect(a).connect(o),n.send(o,.78,0),Qa(n,[{kind:"dove",pitch:500,pan:.5,near:.004,far:.036,air:1200,first:21,gap:[14,22]}])},leave(n){Wc(n,.085,700),Gc(n,{level:.6,slits:[[420,3,1,-.35],[760,4.6,.7,.4]],slow:3});let e=n.noise("pink",1.12),t=n.filter("hp",1700,.6),i=n.filter("lp",6200,.5),s=n.gain(.03),r=n.pan(.25);n.sway(s.gain,.17,1.8,"gust"),n.sway(r.pan,.35,6),e.connect(t).connect(i).connect(s).connect(r),n.send(r,.85,0),Qa(n,[{kind:"bulbul",pitch:2420,pan:-.4,near:.04,far:.085,air:5600,first:2.2,gap:[4,8.5]},{kind:"bulbul",pitch:2700,pan:.5,near:.02,far:.07,air:4800,first:5.1,gap:[6,12]},{kind:"whiteEye",pitch:4300,pan:.15,near:.012,far:.03,air:6500,first:8.3,gap:[7,14]},{kind:"dove",pitch:512,pan:.7,near:.014,far:.06,air:1700,first:11.5,gap:[13,22]}])}}});var Lr,Qd,ef,tf,Rf,cy,hy,Pf=Xt(()=>{vs(),Pn(),Lr=[72e3,22e3,9e3],Qd={stream:[0,0,0,0],spread:0,center:[0,0,0],scale:[1,1,1],amp:.12,size:1,k:1,focus:12,blur:1,moon:0,occ:0,ring:[0,0,0,0],ringK:0,streamK:1,lead:.1,tick:null},ef=`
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
}`,tf=`
precision highp float; varying float vA, vSoft, vHue, vTone; uniform float uMoon, uOcc;
void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float core = exp(-d * d * 4.2) - 0.015, disc = smoothstep(1.0, 0.70, d) * (0.55 + 0.45 * d * d);
  float a = clamp(mix(core, disc * 0.55, smoothstep(0.55, 0.98, vSoft)) * vA, 0.0, 1.0);
  vec3 warm = mix(vec3(1.0, 0.925, 0.80), vec3(0.90, 0.68, 0.38), smoothstep(0.45, 0.95, vHue)), moon = mix(vec3(0.74, 0.82, 1.0), vec3(1.0, 0.94, 0.84), smoothstep(0.62, 0.9, vTone));
  gl_FragColor = vec4(mix(warm, moon, uMoon) * a, a * uOcc); }`,Rf=class{constructor(n){this.tier=n,this.max=Lr[n],this.scene=new Kn,this.forms={},this.time=0,this.E=1,this.fade=1,this.pending=null,this.queue=null,this.calm=0,this._calm=0,this.k=1,this.text=[0,0],this._text=[0,0],this.mouse=[0,0],this._mouse=[0,0],this.stir=0,this.push=0,this.idle=9,this.still=!1,this.water=null;let e=this.max,t=ni(20261225),i=new Uint16Array(e*4);for(let o=0;o<e*4;o++)i[o]=t()*65535;let s=(...o)=>({value:o.length>1?new Ux[`Vector${o.length}`](...o):o[0]});this.U={uT:s(0),uE:s(1),uByY:s(0),uArc:s(1),uAmpA:s(.1),uAmpB:s(.1),uSpA:s(0),uSpB:s(0),uSkA:s(1),uSkB:s(1),uLdA:s(.1),uLdB:s(.1),uSize:s(1),uPx:s(1),uFocus:s(12),uBlur:s(1),uK:s(1),uBreath:s(0),uPush:s(0),uStill:s(0),uRingK:s(0),uMoon:s(0),uOcc:s(0),uYr:s(10,0),uText:s(0,0),uCA:s(0,0,0),uCB:s(0,0,0),uGA:s(1,1,1),uGB:s(1,1,1),uRay:s(0,0,-1),uSA:s(0,0,0,0),uSB:s(0,0,0,0),uRing:s(0,0,0,0),uWater:s(0,0,0,1)};let r=this.geo=new Ct;r.setAttribute("aR",new ft(i,4,!0)),r.setDrawRange(0,e);let a=(o,c)=>{let l=new Mr(r,new Wt({uniforms:this.U,vertexShader:ef,fragmentShader:tf,defines:o,transparent:!0,depthWrite:!1,depthTest:c,blending:vc,blendSrc:xc,blendDst:vr,blendEquation:pi,toneMapped:!1}));return l.frustumCulled=!1,this.scene.add(l),l};this.main=a({},!0),this.refl=a({WATER:1},!1),this.refl.visible=!1,this.geo_={},this.add("none"),this.set("none")}get count(){return this.geo.drawRange.count}add(n,e={},t){let i=null,s=()=>new ft(Dh(n,this.max,this.geo_,t)||new Float32Array(this.max*4),4),r=this.forms[n],a=this.forms[n]={...Qd,...e,name:n,get attr(){return i??(i=s())}};return r&&(this.A===r&&(this.A=a,this.geo.setAttribute("aA",a.attr)),this.B===r&&(this.B=a,this.geo.setAttribute("aB",a.attr))),a}has(n){return!!this.forms[n]}set(n){let e=this.forms[n];e&&(this.A=this.B=e,this.E=1,this.run=null,this.pending=null,this.geo.setAttribute("aA",e.attr),this.geo.setAttribute("aB",e.attr))}to(n,e=6,{byY:t=null,arc:i=1}={}){let s=this.forms[n];if(!(!s||this.B===s&&!this.pending)){if(this.still||this.E<.97){this.pending=s;return}this.A=this.B,this.B=s,this.geo.setAttribute("aA",this.A.attr),this.geo.setAttribute("aB",s.attr),this.E=0,this.run={dur:e},this.pending=null,this.U.uArc.value=i,this.U.uByY.value=t?1:0,t&&this.U.uYr.value.set(...t)}}lower(){return this.tier>=2||this.count<=Lr[2]?!1:(this.tier++,this.geo.setDrawRange(0,Math.min(this.max,Lr[this.tier])),!0)}point(n,e){this.mouse=[n,e],this.stir=1,this.idle=0}settle(n){this.time=n,this._text=[...this.text],this._calm=this.calm,this.fade=this.pending?0:1}update(n,e){let t=this.U,i=u=>1-Math.exp(-n*u);this._calm+=(this.calm-this._calm)*i(1.2);let s=1-.58*this._calm;if(this.still||(this.time+=n*s),this.run&&this.E<1&&(this.E=Math.min(1,this.E+n/this.run.dur*(1-.3*this._calm))),this.pending){if(this.fade=Math.max(0,this.fade-n*1.8),this.fade<=0){let u=this.pending;this.set(u.name)}}else this.fade=Math.min(1,this.fade+n*.7);for(let u=0;u<2;u++)this._text[u]+=(this.text[u]-this._text[u])*i(1.6),this._mouse[u]+=(this.mouse[u]-this._mouse[u])*i(5);this.idle+=n,this.idle>.35&&(this.stir=0),this.push+=(this.stir-this.push)*i(this.stir?3:.8);let r=this.A,a=this.B,o=this.E;for(let u of r===a?[a]:[r,a])u.tick&&u.tick(u,this.time,e);let c=u=>Me(r[u],a[u],o);t.uT.value=this.time,t.uE.value=o,t.uAmpA.value=r.amp,t.uAmpB.value=a.amp,t.uSpA.value=r.spread,t.uSpB.value=a.spread,t.uSkA.value=r.streamK,t.uSkB.value=a.streamK,t.uLdA.value=r.lead,t.uLdB.value=a.lead,t.uSA.value.set(...r.stream),t.uSB.value.set(...a.stream),t.uCA.value.set(...r.center),t.uCB.value.set(...a.center),t.uGA.value.set(...r.scale),t.uGB.value.set(...a.scale),t.uSize.value=c("size"),t.uFocus.value=c("focus"),t.uBlur.value=c("blur"),t.uMoon.value=c("moon"),t.uOcc.value=c("occ");let l=a.ringK?a:r;t.uRing.value.set(...l.ring),t.uRingK.value=c("ringK"),t.uK.value=c("k")*this.k*this.fade*(1-.5*this._calm)*Math.pow(Lr[0]/this.count,.22),t.uPx.value=e.r.getPixelRatio()*Lt(e.h/760,.85,1.5),t.uText.value.set(...this._text),t.uStill.value=this.still?1:0;let h=e.time%12/12;t.uBreath.value=this.still?0:(.5-.5*Math.cos(h*6.2832))*Math.min(1,this.idle/4),t.uPush.value=this.still?0:this.push*(1-.6*this._calm),this.push>.01&&t.uRay.value.set(this._mouse[0],this._mouse[1],.5).unproject(e.cam).sub(e.cam.position).normalize(),this.refl.visible=!!this.water,this.water&&t.uWater.value.set(...this.water),this.main.visible=t.uK.value>.003}render(n,e){if(!this.main.visible)return;let t=n.autoClear;n.autoClear=!1,n.render(this.scene,e),n.autoClear=t}},cy=[.42,.78,.46],hy=n=>Math.sqrt(-2*Math.log(1-n()*.9999))*Math.cos(6.28319*n())}),If={};Hr(If,{Stage:()=>Lf,ease:()=>Ks});var Ks,nf,sf,Lf,uy=Xt(()=>{vs(),Pn(),Gr(),Pf(),Ks={io:n=>n*n*(3-2*n),io2:n=>n*n*n*(n*(n*6-15)+10),out:n=>1-Math.pow(1-n,3),in:n=>n*n,lin:n=>n},nf=(n,e)=>{let t=n.land||n,i=n.port||t;return{p:t.p.map((s,r)=>Me(i.p[r],s,e)),t:t.t.map((s,r)=>Me(i.t[r],s,e)),fov:Me(i.fov,t.fov,e)}},sf=(n,e,t,i,s)=>.5*(2*e+(t-n)*s+(2*n-5*e+4*t-i)*s*s+(3*e-n-3*t+i)*s*s*s),Lf=class{constructor(n,{reduced:e=!1,coarse:t=!1,onLost:i}={}){this.canvas=n,this.reduced=e,this.coarse=t,this.r=new Fa({canvas:n,antialias:!0,powerPreference:"default",alpha:!1}),this.r.debug.checkShaderErrors=!1,this.r.toneMapping=yc,this.r.toneMappingExposure=.84,this.r.setClearColor(657936,1),this.r.info.autoReset=!1,this.maxDpr=t?1.5:2,this.quality=1,this.cam=new nn(40,1,.08,260),this.time=0,this.speed=1,this.frozen=!1,this.noRender=!1,this.tweens=new Set,this.look={yaw:0,pitch:0,ty:0,tp:0},this.walkState=null,this.keys=null,this.s=0,this.bob=0,this.sway=1,this.held=!1,this.world=null,this.slow=0,this.count=0;let s=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||8;this.motes=new Rf(t?s<=4&&r<=3?2:1:s<=2&&r<=4?1:0),this.motes.still=e,this.orbit=null,this._loop=this._loop.bind(this),addEventListener("resize",()=>this.resize()),n.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,i&&i()}),n.addEventListener("webglcontextrestored",()=>{this.lost=!1}),document.addEventListener("visibilitychange",()=>{this.last=0,this._kick()}),this.resize(),this._kick()}get aspect(){return this.w/this.h}get wide(){return Lt((this.aspect-.5)/1.1,0,1)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.maxDpr)*this.quality),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix(),this.world&&this.world.layout&&this.world.layout(this),this.frozen&&this.render()}_kick(){!this.raf&&!this.frozen&&document.visibilityState!=="hidden"&&(this.raf=requestAnimationFrame(this._loop))}_loop(n){if(this.raf=0,document.visibilityState==="hidden"||this.frozen)return;let e=this.last?(n-this.last)/1e3:.016;this.last=n,this.step(Math.min(e,.1)*this.speed),!this.lost&&!this.noRender&&(this.render(),this._adapt(e)),this._kick()}_adapt(n){if(!(this.speed!==1||++this.count<40)&&(this.slow=this.slow*.94+n*.06,this.slow>.042&&this.quality>.5)){if(this.motes.lower()){this.slow=.03,this.count=0;return}this.quality=Math.max(.5,this.quality*.82),this.slow=.03,this.count=0,this.resize()}}step(n){this.time+=n;for(let e of[...this.tweens]){e.t+=n;let t=Lt(e.t/e.d,0,1);e.fn(e.e(t),t),t>=1&&(this.tweens.delete(e),e.ok())}this._walk(n),this._camera(n),this.world&&this.world.update(n,this.time,this),this.motes.update(n,this)}render(){this.world&&(this.r.info.reset(),this.r.render(this.world.scene,this.cam),this.motes.render(this.r,this.cam))}tween(n,e,t=Ks.io){return new Promise(i=>{this.tweens.add({t:0,d:Math.max(.001,n),fn:e,e:t,ok:i})})}wait(n){return this.tween(n,()=>{},Ks.lin)}finishTweens(){for(let n of[...this.tweens])this.tweens.delete(n),n.fn(1,1),n.ok()}setWorld(n){if(this.world&&this.world!==n){let e=this.world;this.world=null,e.dispose?e.dispose():er(e.scene)}this.world=n,n&&n.layout&&n.layout(this)}place(n){this.keys=[n,n],this.s=0,this.walkState=null,this._camera(0)}walk(n,e,{bob:t=1,onStep:i}={}){if(this.walkState){let r=this.walkState;this.walkState=null,r.ok()}let s=this.keys?this.keys[this.keys.length-1]:n[0];return this.reduced?this.cut(()=>this.place(n[n.length-1])):(this.keys=[s,...n],this.s=0,this.look.ty*=.2,this.look.tp*=.2,new Promise(r=>{this.walkState={dur:e,auto:!0,v:0,ok:r,bob:t,onStep:i,d:0}}))}hold(n){let e=this.walkState;this.held=n,e&&(e.auto=n?!1:e.auto)}resume(){this.walkState&&(this.walkState.auto=!0)}get walking(){return!!this.walkState}async cut(n){let e=this.canvas;e.classList.add("cut"),await this.wait(.7),n(),this.world&&this.world.update(0,this.time,this),e.classList.remove("cut"),await this.wait(.7)}_walk(n){let e=this.walkState;if(!e)return;let t=e.auto||this.held?1:0;e.v+=(t-e.v)*Math.min(1,n*2.2),this.s=Math.min(1,this.s+n/e.dur*e.v);let i=Ks.io(this.s),s=Math.min(1,6*this.s*(1-this.s)*1.2)*e.v;e.d+=n*s,this.bob=this.reduced?0:e.bob*s,this.phase=e.d*Math.PI*2*.92;let r=Math.floor(e.d*1.84);r!==e.n&&e.d>.2&&(e.n=r,e.onStep&&e.onStep(r)),this.e=i,this.s>=1&&(this.walkState=null,this.bob=0,this.keys=[this.keys[this.keys.length-1],this.keys[this.keys.length-1]],this.s=0,e.ok())}pose(){let n=this.keys.map(h=>nf(h,this.wide)),e=n.length-1,t=Ks.io(this.s)*e,i=Math.min(e-1,Math.floor(t)),s=t-i,r=n[Math.max(0,i-1)],a=n[i],o=n[i+1],c=n[Math.min(e,i+2)],l=h=>[0,1,2].map(u=>sf(h(r)[u],h(a)[u],h(o)[u],h(c)[u],s));return{p:e>1?l(h=>h.p):a.p.map((h,u)=>Me(h,o.p[u],s)),t:e>1?l(h=>h.t):a.t.map((h,u)=>Me(h,o.t[u],s)),fov:Me(a.fov,o.fov,s)}}circle(n){this.orbit=n?{c:n,y:0,p:0,ty:0,tp:0,t:0}:null,this.look.ty=this.look.tp=0}uncircle(n=4){let e=this.orbit;if(!e)return Promise.resolve();let t=e.y,i=e.p;return e.end=!0,this.tween(this.reduced?.01:n,s=>{e.y=t*(1-s),e.p=i*(1-s)}).then(()=>{this.orbit===e&&(this.orbit=null)})}turn(n,e){let t=this.orbit;if(t&&!t.end){t.ty=Lt(t.ty-n*1.5,-1.45,1.45),t.tp=Lt(t.tp-e*.8,-.03,.55),t.t=0;return}let i=this.world&&this.world.lookLimit||[.61,.26];this.look.ty=Lt(this.look.ty+n,-i[0],i[0]),this.look.tp=Lt(this.look.tp+e,-i[1],i[1])}_camera(n){if(!this.keys)return;let e=this.pose(),t=this.look,i=this.orbit;i&&this._orbit(e,i,n);let s=this.cam,r=Math.min(1,n*5);this.walkState&&(t.ty*=1-Math.min(1,n*.5),t.tp*=1-Math.min(1,n*.5)),t.yaw+=(t.ty-t.yaw)*(n?r:1),t.pitch+=(t.tp-t.pitch)*(n?r:1);let a=this.time,o=this.reduced?0:this.sway,c=Math.sin(a*.31)*.012*o,l=Math.sin(a*.52)*.01*o,h=this.bob||0;s.position.set(e.p[0]+c+Math.sin((this.phase||0)*.5)*.018*h,e.p[1]+l+(Math.abs(Math.sin((this.phase||0)*.5))-.5)*.045*h+(this.lift||0),e.p[2]);let u=e.t[0]-e.p[0],d=e.t[1]-e.p[1],f=e.t[2]-e.p[2],m=Math.atan2(u,-f)+t.yaw+Math.sin(a*.17)*.0025*o,v=Math.atan2(d,Math.hypot(u,f))+t.pitch,g=Math.cos(v);s.lookAt(s.position.x+Math.sin(m)*g,s.position.y+Math.sin(v),s.position.z-Math.cos(m)*g),Math.abs(s.fov-e.fov)>.001&&(s.fov=e.fov,s.updateProjectionMatrix()),s.updateMatrixWorld()}_orbit(n,e,t){if(!e.end){let u=1-Math.exp(-t*2.4);e.t+=t,e.t>3&&!this.reduced&&(e.ty=Lt(e.ty+t*.022*Math.sign(e.dir||(e.dir=1)),-1.45,1.45)),Math.abs(e.ty)>.95&&e.t>3&&(e.dir=-Math.sign(e.ty)),e.y+=(e.ty-e.y)*u,e.p+=(e.tp-e.p)*u}let i=n.p[0]-e.c[0],s=n.p[2]-e.c[2],r=Math.cos(e.y),a=Math.sin(e.y),o=Math.hypot(i,s),c=Math.cos(e.p);n.p=[e.c[0]+(i*r+s*a)*c,n.p[1]+o*Math.sin(e.p),e.c[2]+(s*r-i*a)*c];let l=n.t[0]-e.c[0],h=n.t[2]-e.c[2];n.t=[e.c[0]+l*r+h*a,n.t[1],e.c[2]+h*r-l*a]}project(n,e,t){let i=new Y(n,e,t).project(this.cam);return{x:(i.x*.5+.5)*this.w,y:(.5-i.y*.5)*this.h,front:i.z<1}}}});function mo(n,{r:e=4,depth:t=5,seed:i=1,sx:s=1,sz:r=1}){let a=ni(i),o=Array.from({length:6},()=>[a()*6.28,.5+a()]),c=l=>1+.055*Math.sin(l*2+o[0][0])+.045*Math.sin(l*3+o[1][0])+.03*Math.sin(l*5+o[2][0])+.02*Math.sin(l*9+o[3][0]);n.grid(44,9,(l,h)=>{let u=-l*6.28319,d=e*(1-h)*c(u);return[Math.cos(u)*d*s,.05*Math.sin(u*3+h*7)*(1-h)-.09*Math.pow(1-h,8),Math.sin(u)*d*r]},mh,{closeU:!0}),n.grid(44,12,(l,h)=>{let u=-l*6.28319,d=1-h,f=Math.pow(1-Math.pow(d,1.25),.72),m=1+.09*Math.sin(d*17+2.2*Math.sin(u*2+o[4][0]))+.08*Math.sin(u*6+d*5+o[5][0]),v=e*c(u)*f*Me(1,m,Math.min(1,d*6))+(d===1?.02:0);return[Math.cos(u)*v*s+d*d*.5,-.09-t*d,Math.sin(u)*v*r]},(l,h)=>wn(gh,Me(.6,1.25,h)),{closeU:!0})}function dy(){let n=new Zi;mo(n,{r:4.3,depth:5.2,seed:5});let e=10;for(let i=0;i<e;i++){let s=i/e*6.28319;n.at({x:Math.cos(s)*1.75,z:Math.sin(s)*1.75,ry:-s+Math.PI/2},()=>{n.box({w:1.06,h:.42,d:.42,c:.05,col:Be.granite,seg:.4})})}let t=Vx(n,{s:1.22,seed:12,col:wn(Be.wood,1.25),spread:1.05});return{id:"heal",geo:n,tips:t,lights:[{type:2,p:[0,5,.6],a:[2.2,0,0],col:[3,2.6,1.95]},{type:2,p:[0,3,3],a:[1.1,0,0],col:[1.3,1.1,.84]}],soft:.26}}function fy(){let n=new Zi;mo(n,{r:4.4,depth:4.6,seed:9,sx:1.05,sz:.98});let e=26,t=2.95;for(let r=0;r<e;r++){let a=r/e*6.28319;n.at({x:Math.cos(a)*t,z:Math.sin(a)*t,ry:-a+Math.PI/2},()=>n.box({w:t*6.28/e*1.02,h:.34,d:.46,c:.035,col:wn(Be.granite,r%2?1:.93),seg:.4}))}let i=9,s=null;for(let r=0;r<i;r++){let a=Math.PI*(1.02+.96*(r/(i-1))),o=Math.cos(a)*3.55,c=Math.sin(a)*3.55;if(n.at({x:o,z:c,ry:-a+Math.PI/2},()=>{n.box({w:.24,h:1.02,d:.24,c:.03,col:Be.granite,seg:.4}),n.lathe({y:1.02,n:12,col:Be.granite,prof:[[.07,0],[.1,.05],[.13,.12],[.11,.2],[.04,.28],[.001,.3]]})}),s)for(let[l,h,u]of[[.72,.12,.14],[.24,.36,.09]]){let d=o-s[0],f=c-s[1],m=Math.hypot(d,f);n.at({x:(o+s[0])/2,z:(c+s[1])/2,ry:-Math.atan2(f,d)},()=>n.box({y:l,w:m-.2,h,d:u,c:.025,col:wn(Be.granite,.95),seg:.5}))}s=[o,c]}return{id:"memory",geo:n,water:{r:2.76,y:.22},lights:[{type:1,p:[0,.3,0],a:[0,0,1.9],b:[1.9,0,0],col:[.75,1,1.5]}]}}function py(){let n=new Zi;mo(n,{r:2.9,depth:4.4,seed:14});let[e,,t]=ms.stone;n.at({x:e,z:t},()=>{n.grid(18,8,(s,r)=>{let a=-s*6.28319,o=.56*Math.pow(Math.sin(Me(.5,.86,r)*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7));return[Math.cos(a)*o*1.1,r*.86,Math.sin(a)*o*.9]},Be.granite,{closeU:!0}),n.grid(18,2,(s,r)=>{let a=-s*6.28319,o=.56*Math.pow(Math.sin(.86*Math.PI),.35)*(1+.06*Math.sin(a*3+1)+.03*Math.sin(a*7))*(1-r);return[Math.cos(a)*o*1.1,.86+.012*r,Math.sin(a)*o*.9]},wn(Be.granite,1.08),{closeU:!0})});let i=ni(4);for(let s=0;s<ms.path;s++){let[r,a]=ms.at(s),o=.46+i()*.08;n.at({x:r,y:-.12,z:a,ry:i()*3},()=>{n.prism({r0:o*.78,r1:o,h:.16,n:7,col:mh,seg:.3}),n.at({rx:Math.PI},()=>n.prism({r0:o*.78,r1:.02,h:.35,n:7,col:gh,seg:.5,cap:!1}))})}return{id:"future",geo:n,lights:[{type:2,p:[e,ms.lampY,t],a:[.13,0,0],col:[1.5,1.05,.62]},{type:2,p:[0,1,3.2],a:[.2,0,0],col:[.16,.11,.065]}]}}function my(){let n=new Zi;mo(n,{r:4.2,depth:5,seed:23}),n.prism({r0:2.5,r1:2.42,h:.2,n:8,col:Be.graniteDark,seg:.4}),n.prism({y:.2,r0:2.2,r1:2.14,h:.18,n:8,col:Be.granite,seg:.35}),n.at({s:.44},()=>{let e={cx:0,w:3.7,ridgeY:8.6,eaveY:6.7,zr:0,ze:3.6,zb:-3.6,lift:1.05,tail:1.5};Fx(n,e,{tiles:8,pitch:.34,r:.11,seed:3,rafters:!1}),Ox(n,e),n.box({y:6.35,z:2.3,w:6,h:.32,d:.26,c:.04,col:Be.wood,seg:.9}),n.box({y:6.35,z:-2.3,w:6,h:.32,d:.26,col:Be.wood,seg:.9});for(let t of[-1,1]){n.box({x:t*2.6,y:6.4,z:0,w:.26,h:.32,d:5,c:.04,col:Be.wood,seg:.9});for(let i of[-1,1])Bx(n,t*2.6,i*2.3,.86,5.5,.2,wn(Be.granite,.9))}n.box({y:6.5,z:0,w:5.6,h:.36,d:.3,c:.04,col:Be.wood,seg:.9})}),n.lathe({y:1.12,n:32,col:Be.bronze,gloss:.5,prof:[[.5,0],[.62,0],[.625,.05],[.585,.12],[.555,.35],[.53,.7],[.5,.98],[.42,1.16],[.24,1.27],[.001,1.3]]}),n.lathe({y:1.12,n:32,col:wn(Be.bronze,.55),prof:[[.001,1.2],[.4,1.08],[.5,.4],[.52,0]]});for(let e of[.3,.62,.92])n.lathe({y:1.12+e,n:32,col:Be.bronze,gloss:.6,prof:[[Me(.56,.5,e),0],[Me(.585,.525,e),.012],[Me(.557,.497,e),.024]]});return n.tube(10,6,e=>{let t=e*Math.PI;return[Math.cos(t)*.12,2.4+Math.sin(t)*.2,0]},()=>.032,Be.bronze,.5),{id:"together",geo:n,lights:[{type:2,p:[0,.98,0],a:[.35,0,0],col:[1.5,1.3,1]},{type:2,p:[0,1,2.6],a:[.5,0,0],col:[.35,.3,.23]}]}}var mh,gh,ms,gy,Df=Xt(()=>{Pn(),gs(),ho(),mh=Rt(9078673),gh=Rt(5591903),ms={stone:[0,0,-1.3],lampY:1.16,path:12,at:n=>[-.032*n*n,3.35+n*1.08]},gy=()=>[dy(),fy(),py(),my()]});function vy(n,e,t,i){n.add("gate",{amp:.16,stream:[.25,-.35,8.8,.05],spread:2.3,center:[0,0,0],focus:7,size:.95,occ:.42,blur:.85,k:.74,tick:s=>{let r=1-Math.cos(i.door*1.5);s.scale=[Math.max(.01,r),1,0],s.streamK=Lt(i.door*3,0,1)*(.55+.45*i.bloom)}}),n.add("court",{amp:.16,stream:[.1,2.5,-.7,.045],spread:1.15,lead:.42,focus:3.2,size:.46,occ:.3,blur:.9,k:.85,tick:s=>{s.streamK=Lt(i.smoke,0,1)}}),n.add("drift",{amp:.32,focus:9,size:.75,occ:.3,k:.95})}function xy(n,e,t,i,s){let r=Uf(e);return r?(n.add("word",{amp:.006,focus:2.9,size:.14,blur:.35,occ:.25,k:.9},{bitmap:r,x:t.x,y:t.y,z:t.z,w:i,h:s}),!0):!1}function Uf(n){let e=n.getContext("2d").getImageData(0,0,n.width,n.height);for(let t=3;t<e.data.length;t+=8)if(e.data[t]>120)return e;return null}function yy(n,e,t){n.add("gateCloud",{tick:i=>{i.k=Me(.55,2.4,t.haze),i.occ=Me(.5,.05,t.haze)},amp:.02,focus:17,size:1.7,blur:.9,occ:.12,k:2.4,moon:.25})}function _y(n,e,t,i,s,r,a){n.add("shaft",{amp:.1,stream:[-r.x*t*.42,-r.y*t*.42,-r.z*t*.42,.02],spread:.14,focus:5.4,size:.62,blur:2.4,k:.5,tick:o=>{o.k=.22+.7*a.light,o.streamK=a.light}}),n.add("seat",{amp:.018,focus:5.6,size:.33,blur:.9,k:.8})}function wy(n){n.add("temple",{amp:.03,focus:24,size:1.9,blur:.4,k:2.1,moon:.12})}function My(n,e,t,i){n.geo_.islands=t;let s=(o,c)=>[t[o][0]+c[0]*t[o][3],t[o][1]+c[1]*t[o][3],t[o][2]+c[2]*t[o][3]],r={heal:"heal",memory:"memory",future:"future",together:"together"},a=t;n.add("stars",{amp:.5,focus:26,size:1.6,blur:1.7,k:1.5,moon:.62}),n.add("isles",{amp:.045,focus:21,size:1.25,blur:1.3,k:1,moon:.45,tick:o=>{o.k=Me(1.7,1,i.islands)}});{let o=s("heal",[0,3.9,0]),c=t.heal[3];n.add("heal",{amp:.055,stream:[.45*c,-4.3*c,.35*c,.026],spread:.9,center:o,focus:10.2,size:1.05,blur:1.2,moon:.1,tick:(l,h)=>{let u=i.breathOn?i.breath:.32+.12*Math.sin(h*.52),d=.95+.11*u;l.scale=[d,d,d],l.k=.7+1.05*u}})}n.add("memory",{amp:.16,focus:6,size:.55,blur:1.2,k:.9,moon:.7});{let[o,,c]=ms.stone,l=[o,.875,c];n.add("future",{amp:.02,stream:[.15,1.3,.1,.03],spread:.75,lead:.35,focus:4.5,size:.33,blur:.9,k:.8,moon:.08,tick:(h,u,d)=>{let f=s(r.future,l),m=d?Math.hypot(d.cam.position.x-f[0],d.cam.position.y-f[1],d.cam.position.z-f[2]):4;h.focus=Lt(m,2,20),h.size=Me(.3,.95,Lt((m-3)/11,0,1))}})}{let o=s("together",[0,.4,0]),c=t.together[3];n.add("together",{amp:.045,focus:7.4,size:.66,blur:1.1,moon:.22,ringK:1,ring:[o[0],o[1],o[2],0],tick:l=>{let h=i.bt||{k:0,phase:"in",t:0},u=h.phase==="in"?h.t:h.phase==="hold"?4+h.t:6+h.t;l.ring[3]=c*(.4+u*.56),l.ringK=1.25*(1-u/13),l.k=.85+.75*h.k}})}}function by(n,e,t,i,s,r){let a=Uf(e);if(!a)return!1;let o={bitmap:a,w:s,h:r,waterY:i};return n.add("ink",{amp:.008,focus:6,size:.27,blur:.5,k:.95,moon:.55},o),n.add("sunk",{amp:.13,focus:7.5,size:.42,blur:1,k:.9,moon:.85},o),!0}var Sy,rf,af,Ay,Ty,vh=Xt(()=>{Pf(),Pn(),gs(),uo(),ho(),Df(),fo(),Sy=(n,e,t)=>e+(t-e)*n(),rf=(n,e,t)=>e+(t-e)*Math.pow(n(),3),af=6.28319,Ay=on.F,Ty=(n,e=1)=>{let t=n()*af,i=9+34*Math.sqrt(n());return[Math.cos(t)*i,-9+30*n(),-22+Math.sin(t)*i,rf(n,.06,.75)*e]}}),kf={};Hr(kf,{CAMS:()=>xh,createPrecinct:()=>Ey});async function Ey(n,e,{mood:t="dawn",world:i=!1}={}){let s=uh("dawn"),r=new Kn,a=await Yr("precinct"),o={max:a.front.max,parts:[]};n.motes.geo_.precinct=a.front,a.leaves=a.meta.leaves,s.uLMax.value.set(...o.max);let c={door:0,bloom:0,smoke:0,light:0,morning:0,settle:0,haze:0},l={uDoorDir:{value:new Y(.05,.27,-1).normalize()},uDoorCol:{value:new Y(1.5,1.12,.76)},uDoorBox:{value:new dt(je.base+.26,je.base+je.doorH,0,0)},uDoorGap:{value:0}},h={uMirror:{value:null},uMirrorBox:{value:new dt(24,0,12,3.4)},uMirrorOn:{value:1}},u={uMirror:{value:null},uMirrorBox:{value:new dt(13,Rn.y,14,-26.5)},uMirrorOn:{value:1}},d={front:Mi(a.front),back:Mi(a.back)},f=Qs(s,{defines:{MIRROR:1,DOOR:1},uniforms:{...h,...l}}),m=Qs(s,{defines:{MIRROR:1},uniforms:{...u}}),v=new We(d.front,f),g=new We(d.back,m);r.add(dh(s),v,g);let p=(de,Se,Ue)=>{let be=new We(Mi(de,Se),f);return be.position.set(Ue,je.base,0),r.add(be),be},_=p(a.doorL,o.parts[1],-je.doorHalf),b=p(a.doorR,o.parts[2],je.doorHalf),y=Zt(s,{uK:{value:1}},"attribute vec4 aTint; varying vec3 vT, vW, vN; void main(){ vT = aTint.rgb; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vT, vW, vN; uniform float uK; uniform vec3 uL0; void main(){ vec3 V = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), V), 0.0); vec3 c = vT * uL0 * (0.16 + 0.16 * f) + vT * vec3(2.1, 2.3, 1.9) * (0.18 + 0.58 * f) * uK * step(0.09, vT.r); gl_FragColor = vec4(airOf(c, vW), 1.0); ${zt} }`),D=new We(Mi(a.lamp),y);r.add(D);{let de=document.createElement("canvas");de.width=128,de.height=384;let Se=de.getContext("2d");Se.fillStyle="#fff",[...e.gate.plaque||"意識廟"].forEach((Ve,De)=>ao(Se,Ve,64,64+De*128,116));let Ue=new Zi,be=[];for(let[Ve,De,Ce]of jc)Ue.grid(6,12,($e,Le)=>{be.push($e,Le);let N=($e-.5)*.74,A=.21+Le*.58,ne=.315*Math.pow(Math.sin((.17+A*.66)*Math.PI),.55);return[Ve+Math.sin(N)*ne,De+(A-.5)*.74,Ce+Math.cos(N)*ne]},[1,1,1]);let Fe=Mi(Ue);Fe.setAttribute("uv",new gt(be,2));let q=new as(de);q.anisotropy=4;let Xe=Zt(s,{uTex:{value:q},uK:y.uniforms.uK},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK; uniform vec3 uL0; void main(){ float a = texture2D(uTex, vUv).a; if (a < 0.03) discard; vec3 c = vec3(0.80, 0.62, 0.36) * (uL0 * 0.30 + uK * 0.55); gl_FragColor = vec4(airOf(c, vW), a); ${zt} }`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});r.add(new We(Fe,Xe))}let P=jc.map(([de,Se,Ue])=>{let be=Si(s,{color:13208142,size:2.1,k:.16,power:2.2});return be.position.set(de,Se,Ue+.4),r.add(be),be}),M=(de,Se,Ue,be=0)=>new it().makeRotationX(be).setPosition(de,Se,Ue),C=je.base+je.colH,w=e.gate,{right:x,left:E}=w.couplet,z=wf(s,[{text:w.plaque||"意識廟",w:2.55,h:.86,m:new it().makeTranslation(0,C-.5,je.colZ+.42).multiply(new it().makeRotationX(.13)).multiply(new it().makeTranslation(0,.52,.056))},{text:x,w:.4,h:2.44,vertical:!0,m:M(je.colC,je.base+2.29,je.colZ+.3)},{text:E,w:.4,h:2.44,vertical:!0,m:M(-je.colC,je.base+2.29,je.colZ+.3)}]);r.add(z);let S=oo(s,a.leaves,{per:30,size:1.05,radius:1.45,seed:6});r.add(S);let L=ni(21),R=[];for(let de=0;de<9;de++)R.push([4.3-de*.24+L()*.2,3.75-.05*de+L()*.35+de*.03,20.6+L()*.7]);let T=oo(s,R,{per:7,size:.5,radius:.34,seed:9,soft:!0,dark:.62});r.add(T);let k=Jx(s,[[-8,-.3,11,34,2.6,.42],[9,-.3,7.6,34,2.4,.42],[0,.1,-6.8,24,2.6,.25],[2,.2,-18.5,26,3.2,.5],[-3,.4,-23,28,4.2,.55]]);r.add(k);let U=new We(new Vi(6.4,4.4,9.5),Zt(s,{...l,uK:{value:.5}},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; ${Nf} uniform float uK;
    float m(vec3 p){ float t = -p.z / uDoorDir.z; vec3 h = p + uDoorDir * t; float s = 0.03 + 0.022 * t, g = uDoorGap; return smoothstep(-g - s, -g + s, h.x) * smoothstep(g + s, g - s, h.x) * smoothstep(uDoorBox.x - s, uDoorBox.x + s, h.y) * smoothstep(uDoorBox.y + s, uDoorBox.y - s, h.y); }
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 lo = vec3(-3.2, 0.0, 0.03), hi = vec3(3.2, 4.4, 9.5);
      vec3 a = (lo - ro) / rd, b = (hi - ro) / rd; vec3 mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (rd.y < -1e-4) { float tf = (${je.base.toFixed(2)} - ro.y) / rd.y; vec3 f = ro + rd * tf; if (tf > 0.0 && f.z < ${je.baseFront.toFixed(2)} && f.z > 0.0) t1 = min(t1, tf); }
      if (t1 <= t0 || uDoorGap < 0.002) discard; float dt = (t1 - t0) / 18.0, s = 0.0;
      for (int i = 0; i < 18; i++) { vec3 p = ro + rd * (t0 + (float(i) + 0.5) * dt); float n = texture2D(uNoise, vec2(p.x * 0.10 + uTime * 0.004, p.y * 0.12 - p.z * 0.05 - uTime * 0.003)).r; s += m(p) * exp(-p.z * 0.30) * (0.35 + 1.3 * n) * dt; }
      gl_FragColor = vec4(uDoorCol * s * uK, 1.0); ${zt} }`,{transparent:!0,depthWrite:!1,depthTest:!1,side:Gt,blending:Nn}));U.position.set(0,2.2,4.78),U.renderOrder=18,r.add(U);let O=new Y(Cn.x,Cn.y+.65+1.02+.5,Cn.z),Q=new Zi;Q.lathe({n:6,col:Be.redDark,prof:[[.007,0],[.007,.16]]}),Q.lathe({y:.16,n:6,col:Be.tileWarm,prof:[[.0085,0],[.0085,.35],[.001,.352]]});let oe=new We(Mi(Q),m);oe.position.set(O.x,O.y-.512,O.z),oe.visible=!1,r.add(oe);let me=Si(s,{color:16742965,size:.075,k:0,power:1.5});me.position.copy(O),r.add(me);let Te=Mf(s,{w:1.25,h:2.7});Te.position.copy(O),Te.visible=!1,r.add(Te);let J=null;vy(n.motes,a,O,c),t==="morning"&&yy(n.motes,a,c);let fe=()=>{let de=(be,Fe,q,Xe,Ve)=>{let De=new qt(512,256,{generateMipmaps:!0,minFilter:qn}),Ce=new On(-be.x,be.x,be.y+be.z,be.y,q,Xe);Ce.position.set(0,0,Fe),Ce.updateMatrixWorld();let $e=r.children.map(ve=>ve.visible);r.children.forEach(ve=>{ve.visible=Ve.includes(ve)&&ve.visible});let Le=[s.uFogD.value,s.uFogC.value];s.uFogD.value=0,s.uFogC.value=0;let N=[h.uMirrorOn.value,u.uMirrorOn.value];h.uMirrorOn.value=u.uMirrorOn.value=0;let A=n.r,ne=A.getClearColor(new tt),xe=A.getClearAlpha();return A.setClearColor(0,0),A.setRenderTarget(De),A.clear(),A.render(r,Ce),A.setRenderTarget(null),A.setClearColor(ne,xe),s.uFogD.value=Le[0],s.uFogC.value=Le[1],h.uMirrorOn.value=N[0],u.uMirrorOn.value=N[1],r.children.forEach((ve,X)=>{ve.visible=$e[X]}),De},Se=de(h.uMirrorBox.value,40,30,47,[v,_,b,z,D]),Ue=de(u.uMirrorBox.value,-10,14,45,[g]);return h.uMirror.value=Se.texture,u.uMirror.value=Ue.texture,[Se,Ue]},we={scene:r,U:s,S:c,cams:xh,tree:a.leaves,lookLimit:[.61,.26],setMood(de){c.morning=de,ye()},layout(de){let Se=de.wide;c.thin=1-Se,ye()},update(de,Se){s.uTime.value=Se,ye(),me.material.uniforms.uK.value=c.smoke*(.85+.15*Math.sin(Se*2.1)*Math.sin(Se*.7)),Te.material.uniforms.uK.value=.9*Math.min(1,c.smoke*1.5),J&&(J.age+=de,J.mesh.material.uniforms.uAge.value=J.age,J.mesh.position.y=O.y+.3+J.age*.03)},lightIncense(de){return oe.visible=Te.visible=!0,Te.material.uniforms.uAge.value=0,de.tween(3,Se=>{c.smoke=Se}),de.tween(9,Se=>{Te.material.uniforms.uAge.value=Se*1.25})},showWord(de,Se){J&&(r.remove(J.mesh),er(J.mesh));let Ue=bf(de,{size:120,weight:600,maxChars:8}),be=Math.min(.34,2/Ue.aspect*1),Fe=Zt(s,{uTex:{value:Ue.tex},uK:{value:0},uAge:{value:0}},"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW; uniform sampler2D uTex; uniform float uK, uAge; void main(){ float g = smoothstep(2.4, 5.2, uAge); vec2 n = vec2(texture2D(uNoise, vUv * vec2(0.7, 0.3) + vec2(0.0, -uAge * 0.012)).r, texture2D(uNoise, vUv * 0.5 + vec2(0.4, -uAge * 0.02)).g) - 0.5; vec2 p = vUv + n * vec2(0.10, 0.5) * (0.05 + g); float a = 0.0; for (int i = -2; i <= 2; i++) a += texture2D(uTex, p + vec2(float(i) * 0.004, 0.0) * (0.2 + g * 4.0)).a; a *= 0.2; gl_FragColor = vec4(vec3(0.97, 0.94, 0.89), a * uK * (1.0 - g)); ${zt} }`,{transparent:!0,depthWrite:!1,depthTest:!1}),q=new We(new Fn(be*Ue.aspect,be),Fe);q.position.set(O.x,O.y+.3,O.z+.3),q.renderOrder=22,r.add(q),J={mesh:q,age:0};let Xe=Se.cam.position,Ve=Math.hypot(Xe.x-O.x,Xe.z-O.z),De=Se.motes,Ce=xy(De,Ue.canvas,{x:O.x,y:O.y+.34,z:O.z+.31},be*Ue.aspect,be);return De.forms.word&&(De.forms.word.focus=Math.max(1.5,Ve-.3)),Ce&&(De.to("word",2.6,{arc:.35}),Se.wait(5.2).then(()=>{(De.B===De.forms.word||De.pending===De.forms.word)&&De.to("drift",7.5,{arc:.8})})),Se.tween(1.6,$e=>{Fe.uniforms.uK.value=$e})},openDoor(de){return de.wait(1.3).then(()=>de.tween(2.75,Se=>{c.door=Se},Se=>Se*Se*Se*(Se*(Se*6-15)+10))),de.wait(2.2).then(()=>de.tween(5.5,Se=>{c.bloom=Se})),de.wait(4.4).then(()=>(de.tween(7,Se=>{c.settle=Se}),de.wait(2.2)))},dispose(){Pe.forEach(de=>de.dispose()),er(r)}};function ye(){let de=c.morning,Se=c.door*1.5,Ue=je.doorHalf*(1-Math.cos(Se));gf(s,"dawn","morning",de);let be=c.haze;for(let Ce of[s.uZen,s.uHor,s.uSunCol])Ce.value.multiply(new Y(1-.945*be,1-.93*be,1-.875*be));_.rotation.y=Se,b.rotation.y=-Se,l.uDoorGap.value=Ue;let Fe=Lt(Ue/je.doorHalf,0,1),q=Math.pow(Fe,.6)*(.45+.55*c.bloom)*(1-.12*c.settle),Xe=1+.55*de+.1*c.bloom*(1-de);s.uL0.value.set(Xe*.97,Xe,Xe*(1.05+.04*de)),s.uL1.value.set(.9*q,.73*q,.55*q),l.uDoorCol.value.set(1.12,.93,.71).multiplyScalar((.9+.5*(1-Fe))*(1-.2*c.settle)*(1-be)),U.visible=c.door>.001&&n.cam.position.z>.4,U.material.uniforms.uK.value=.095*(.6+.5*c.bloom)*(1-.38*c.settle)*(1-be);let Ve=c.thin||0;s.uFogD.value=(.0125-.0052*Ve)*(1-.42*de),s.uFogH.value=.36,s.uFogC.value=.0026*(1-.35*de)*(1-.4*Ve),s.uFogK.value=1,s.uFogD.value+=.32*be*be,s.uFogC.value+=.1*be*be,y.uniforms.uK.value=(1-de)*(1-be);for(let Ce of P)Ce.material.uniforms.uK.value=.15*(1-de)*(1-be);k.material.uniforms.uK.value=1-.6*de;let De=n.cam.position.z;T.visible=De>21.5,v.visible=De>-6||!0,P.forEach(Ce=>{Ce.visible=De>2.5})}ye(),i&&(f.defines.COURT=1,r.traverse(de=>{de.material&&(de.material.defines={...de.material.defines,WORLD:1})}));let Pe=fe();return t==="morning"&&(c.morning=1,c.door=1,c.bloom=1,c.settle=1,ye()),we}var St,xh,Nf,Cy=Xt(()=>{vs(),Gr(),po(),ho(),gs(),Pn(),vh(),St=1.62,xh={far:{land:{p:[0,St,27],t:[0,4,0],fov:35},port:{p:[0,St,35],t:[0,5.4,0],fov:46}},mid:{land:{p:[0,St,13],t:[0,3.4,0],fov:42},port:{p:[0,St,16],t:[0,3.9,0],fov:52}},door:{land:{p:[0,je.base+St,5.2],t:[0,2.4,0],fov:47},port:{p:[0,je.base+St-.15,6.3],t:[0,2.35,0],fov:60}},open:{land:{p:[0,je.base+St-.06,6],t:[0,2.22,0],fov:47},port:{p:[0,je.base+St-.35,7.3],t:[0,2.15,0],fov:60}},inside:{land:{p:[0,je.base+St,-2.6],t:[0,2.4,-14],fov:44},port:{p:[0,je.base+St,-2.6],t:[0,2.6,-14],fov:56}},burner:{land:{p:[0,Rn.y+St,-7.9],t:[0,1.72,-14],fov:45},port:{p:[0,Rn.y+St,-6.9],t:[0,1.75,-14],fov:56}},close:{land:{p:[.25,Rn.y+St+.05,-10.6],t:[0,2.22,-13.5],fov:44},port:{p:[.15,Rn.y+St+.05,-9.7],t:[0,1.95,-13.5],fov:54}},around:{land:{p:[2.7,Rn.y+St,-14.4],t:[.8,3,-26],fov:44},port:{p:[2.6,Rn.y+St,-14.4],t:[.9,3,-26],fov:56}},steps:{land:{p:[0,Rn.y+St,-21.2],t:[0,3.9,-32],fov:46},port:{p:[0,Rn.y+St,-20.6],t:[0,4.2,-32],fov:58}},leaveMid:{land:{p:[0,St,18.5],t:[0,4.1,0],fov:42},port:{p:[0,St,25],t:[0,5.6,0],fov:52}},leaveNear:{land:{p:[0,St,10.5],t:[0,3.5,0],fov:42},port:{p:[0,St,13],t:[0,3.9,0],fov:54}},leaveFar:{land:{p:[0,St,25.5],t:[0,4.3,0],fov:35},port:{p:[0,St,34],t:[0,6.2,0],fov:46}}},Nf="uniform vec3 uDoorDir, uDoorCol; uniform vec4 uDoorBox; uniform float uDoorGap;"}),zf={};Hr(zf,{CAMS:()=>go,createHall:()=>Ry});async function Ry(n,e){let t=uh("dawn"),i=new Kn;t.uZen.value.set(.55,.6,.68),t.uHor.value.set(.95,.9,.84),t.uSunCol.value.set(.7,.45,.25),t.uFogD.value=.004,t.uFogH.value=.1,t.uFogC.value=0,t.uFogK.value=.2,t.uFogY.value=on.F,t.uReflK.value=.34;let s=await Yr("hall"),r={max:s.main.max,parts:[]};s.hole=s.meta.hole,n.motes.geo_.hall=s.main,t.uLMax.value.set(...r.max);let a={light:0,dissolve:0,dim:1},o=new Y(...on.beam),c=new On(-3.2,3.2,3.2,-3.2,.5,26),l=new Y(...on.seat);c.position.copy(l).addScaledVector(o,14),c.lookAt(l),c.updateMatrixWorld(),c.updateProjectionMatrix();let h=new qt(1024,1024,{depthTexture:new Hi(1024,1024,zn),minFilter:Nt,magFilter:Nt}),u={uSunMap:{value:h.depthTexture},uSunMat:{value:new it().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)},uBeamDir:{value:o},uBeamCol:{value:new Y},uSunTexel:{value:1/1024}},d={uDissolve:{value:0},uDissolveY:{value:new nt(on.F,11.6)}},f=Qs(t,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}}),m=new We(Mi(s.main,r.parts[0]),f),v=Qs(t,{defines:{SUNMAP:1,DISSOLVE:1},uniforms:{...u,...d}});v.colorWrite=!1,v.polygonOffset=f.polygonOffset=!0,v.polygonOffsetFactor=f.polygonOffsetFactor=1,v.polygonOffsetUnits=f.polygonOffsetUnits=1;let g=new We(m.geometry,v);g.visible=!1,g.renderOrder=-6,m.renderOrder=-5;let p=dh(t,{hills:!1});i.add(p,m,g);{let R=new Kn,T=new We(m.geometry,new rs({side:Jt}));R.add(T),n.r.setRenderTarget(h),n.r.clear(),n.r.render(R,c),n.r.setRenderTarget(null),T.material.dispose()}let _=wf(t,[{text:e.hall.plaque||"萬法歸心",w:2.4,h:.78,m:new it().makeTranslation(0,on.F+5.35,-40.4).multiply(new it().makeRotationX(.16)).multiply(new it().makeTranslation(0,.46,.055))}]);i.add(_);let b=s.hole,y=new Y(b.x,b.y,b.z),D=y.distanceTo(l)+1.2,P=new Y().crossVectors(o,new Y(0,0,1)).normalize(),M=new Y().crossVectors(P,o).normalize(),C=Zt(t,{uK:{value:0},uO:{value:y},uD:{value:o},uX:{value:P},uY:{value:M},uDis:d.uDissolve},"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; uniform float uK, uDis; uniform vec3 uO, uD, uX, uY;
    void main(){ vec3 ro = cameraPosition, rd = normalize(vW - ro); vec3 o = ro - uO; vec3 lo = vec3(dot(o, uX), dot(o, uY), -dot(o, uD)), ld = vec3(dot(rd, uX), dot(rd, uY), -dot(rd, uD));
      vec3 bl = vec3(-0.75, -0.75, 0.0), bh = vec3(0.75, 0.75, ${D.toFixed(2)});
      vec3 a = (bl - lo) / ld, b = (bh - lo) / ld, mn = min(a, b), mx = max(a, b); float t0 = max(max(mn.x, mn.y), max(mn.z, 0.0)), t1 = min(min(mx.x, mx.y), mx.z);
      if (t1 <= t0) discard; float dt = (t1 - t0) / 14.0, s = 0.0;
      for (int i = 0; i < 14; i++) { vec3 p = lo + ld * (t0 + (float(i) + 0.5) * dt); vec2 e = smoothstep(vec2(0.62), vec2(0.26), abs(p.xy)); float n = texture2D(uNoise, vec2(p.x * 0.22 + p.y * 0.1 + uTime * 0.003, p.z * 0.035 + uTime * 0.006)).r; s += e.x * e.y * (0.35 + 1.3 * n) * mix(1.0, 0.5, p.z / bh.z) * smoothstep(bh.z, bh.z - 1.7, p.z) * dt; }
      gl_FragColor = vec4(vec3(1.0, 0.90, 0.75) * s * uK, 1.0); ${zt} }`,{transparent:!0,depthWrite:!1,depthTest:!0,side:Jt,blending:Nn});C.side=kn;let w=new We(new Vi(1.5,1.5,D),C),x=new it().makeBasis(P,M,o.clone());w.applyMatrix4(x.setPosition(y.clone().addScaledVector(o,-D/2))),w.renderOrder=18,i.add(w),_y(n.motes,y,D,P,M,o,a);let E=on.lamps.map(([R,T,k])=>{let U=Si(t,{color:16756838,size:.42,k:.5,power:2.6}),O=Si(t,{color:16767392,size:.07,k:1.4,power:1.1});return O.material.uniforms.uSize.value.set(.045,.1),U.position.set(R,T-.04,k+.02),O.position.set(R,T-.045,k+.03),i.add(U,O),[U,O]}),z=Mf(t,{w:.62,h:1.35});z.position.set(-.52,on.F+1.18,-38.5),z.material.uniforms.uAge.value=1.3,z.material.uniforms.uK.value=.22,i.add(z);let S={scene:i,U:t,S:a,cams:go,body:m,geo:s.main,lookLimit:[.61,.3],light(R,T=1,k=9){let U=a.light;return R.tween(k,O=>{a.light=U+(T-U)*O})},update(R,T){t.uTime.value=T,L(T)},dispose(){h.dispose(),h.depthTexture.dispose(),er(i)}};function L(R){let T=a.light,k=1-a.dissolve,U=.92+.05*Math.sin(R*5.1)+.03*Math.sin(R*8.7);t.uL0.value.set(.98,1,1.06).multiplyScalar((1.5-.04*T)*a.dim),t.uL1.value.set(1.18,1,.8).multiplyScalar(T*2.5),u.uBeamCol.value.set(2.45,2.22,1.88).multiplyScalar(T),C.uniforms.uK.value=T*.3*Math.max(0,1-a.dissolve*1.6),w.visible=T>.001&&a.dissolve<.7,d.uDissolve.value=a.dissolve;let O=a.dissolve>0;g.visible=O,f.transparent=O,f.depthWrite=!O,E.forEach(([Q,oe])=>{Q.material.uniforms.uK.value=.34*U*Math.min(1,k*2),oe.material.uniforms.uK.value=1.5*U*Math.min(1,k*2)}),z.material.uniforms.uK.value=.22*Math.max(0,1-a.dissolve*3),_.material.uniforms.uA.value=Math.max(0,1-a.dissolve*2.4),_.visible=a.dissolve<.42}return L(0),S}var fs,go,Ff=Xt(()=>{vs(),Gr(),po(),uo(),vh(),fs=on.F+1.62,go={outside:{land:{p:[0,fs,-28.4],t:[0,3.55,-40],fov:48},port:{p:[0,fs,-28],t:[0,3.9,-40],fov:60}},seat:{land:{p:[0,fs,-31.9],t:[0,4.02,-40.4],fov:49},port:{p:[0,fs,-31],t:[0,4.05,-40.4],fov:58}},near:{land:{p:[0,fs,-34.6],t:[0,3.5,-40.4],fov:44},port:{p:[0,fs,-33.3],t:[0,3.75,-40.4],fov:54}}}}),Of={};Hr(Of,{CAMS:()=>yh,ISLANDS:()=>Fr,createSpace:()=>Py});async function Py(n,e,{hall:t=null}={}){let i=uh("night"),s=new Kn;i.uFogD.value=0,i.uFogC.value=.0045,i.uFogH.value=.01;let r={dissolve:t?0:1,morph:t?0:1,islands:t?0:1,breath:.25,breathOn:0,lamp:0,ring:1,focus:null,cloud:0},a={},o=await Yr("islands"),c=o.meta.isles.map(T=>({...T,geo:o[T.id]})),l=c.map(T=>({max:T.geo.max,parts:[]}));n.motes.geo_.isles=o,t&&s.add(t.scene);let h=Zt(i,{uMix:{value:t?0:1},uFrom:{value:new tt(.1,.092,.085)}},"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",`varying vec3 vD; uniform float uMix; uniform vec3 uFrom; void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z);
      vec3 c = mix(vec3(0.0075, 0.0105, 0.030), vec3(0.0020, 0.0028, 0.0100), smoothstep(-0.30, 0.60, d.y));
      float b = d.y - 0.24 - 0.34 * d.x; float n = texture2D(uNoise, vec2(az * 0.4, d.y * 0.7)).r * 0.6 + texture2D(uNoise, vec2(az * 1.3, d.y * 2.2) + 0.3).g * 0.4;
      c += vec3(0.013, 0.018, 0.048) * exp(-b * b * 7.0) * (0.25 + 0.75 * smoothstep(0.2, 0.9, n));
      c += vec3(0.014, 0.017, 0.040) * exp(-pow((d.y + 0.03) * 4.0, 2.0)) * 0.6;
      c = mix(uFrom * (0.6 + 0.5 * n), c, uMix); gl_FragColor = vec4(c, 1.0); ${zt} }`,{side:Gt,depthWrite:!1}),u=new We(new Ar(100,24,16),h);u.frustumCulled=!1,u.renderOrder=-10,s.add(u);let d=ni(77),f={value:1},m=2600,v=new Float32Array(m*3),g=new Float32Array(m*2);for(let T=0;T<m;T++){let k=d()*6.28319,U=Me(-.55,1,d()),O=Math.sqrt(Math.max(0,1-U*U));v.set([Math.cos(k)*O*90,U*90,Math.sin(k)*O*90],T*3),g[T*2]=Math.pow(d(),5),g[T*2+1]=d()}let p=new Ct;p.setAttribute("position",new ft(v,3)),p.setAttribute("aS",new ft(g,2));let _=Zt(i,{uK:{value:t?0:1},uPx:f},"attribute vec2 aS; uniform float uPx, uT; varying float vA; varying float vH; void main(){ vH = aS.y; vA = (0.16 + 0.84 * aS.x) * (0.8 + 0.2 * sin(uT * (0.3 + aS.y) + aS.y * 40.0)); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; gl_PointSize = uPx * (1.5 + 2.4 * aS.x); }",`uniform float uK; varying float vA, vH; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.62,0.72,1.0), vec3(1.0,0.90,0.76), vH * vH) * smoothstep(1.0, 0.1, d) * vA * uK * 1.25, 1.0); ${zt} }`,{transparent:!0,depthWrite:!1,blending:Nn});_.uniforms.uT=i.uTime;let b=new Mr(p,_);b.frustumCulled=!1,b.renderOrder=-9,s.add(b);let y=Wx();y.forEach(T=>{T.w+=2});let D=[...pf(),...y],P=[],M=[];for(let T of D)for(let k=0;k<T.length-1;k++)P.push(...T[k],...T[k+1]),M.push(T.w||.9,T.w||.9);let C=new Ct;C.setAttribute("position",new gt(P,3)),C.setAttribute("aW",new gt(M,1));let w=T=>Zt(i,{uY:{value:20},uK:{value:0},uWarm:{value:1},uIn:{value:1}},"attribute float aW; uniform float uIn; varying vec3 vW; varying float vL; void main(){ vW = position; vL = aW > 1.9 ? (aW - 2.0) * uIn : aW; gl_Position = projectionMatrix * viewMatrix * vec4(position,1.0); }",`varying vec3 vW; varying float vL; uniform float uY, uK, uWarm; void main(){ float n = texture2D(uNoise, vW.xy * 0.07 + uTime * 0.004).r; float e = vW.y - uY; float z = length(vW - cameraPosition);
      float a = smoothstep(-1.2, 0.8, e) * (0.55 + 0.5 * n + 0.5 * exp(-abs(e - 0.6) * 1.2)) * vL * smoothstep(0.5, 2.6, z) * mix(1.0, 0.62, smoothstep(14.0, 40.0, z));
      gl_FragColor = vec4(mix(vec3(0.72, 0.80, 1.0), vec3(1.0, 0.82, 0.56), uWarm) * a * uK, 1.0); ${zt} }`,{transparent:!0,depthWrite:!1,depthTest:T,blending:Nn}),x=w(!0),E=w(!1),z=new Zn;for(let T of[x,E]){let k=new Va(C,T);k.frustumCulled=!1,k.renderOrder=14,z.add(k)}s.add(z),c.forEach((T,k)=>{let U={...i,uL0:{value:new Y(1,1,1)},uL1:{value:new Y},uLMax:{value:new nt(...l[k].max)},uReflK:{value:1}},O=Qs(U,{}),Q=new Zn,oe=new We(Mi(T.geo,l[k].parts[0]),O);Q.add(oe),s.add(Q),a[T.id]={...T,grp:Q,mesh:oe,uu:U,i:k,glow:0}});{let T=a.heal,k=T.tips,U=oo(T.uu,k,{per:4,size:.5,radius:.7,seed:3,color:5858906});T.grp.add(U),T.lv=U;let O=Si(i,{color:16767396,size:11,k:0,power:2});O.position.set(0,3.9,.2),T.grp.add(O),T.halo=O}{let T=a.memory,k=T.water,U=Zt(T.uu,{uDrop:{value:new dt(0,0,-99,0)},uK:{value:.4},uTex:{value:null},uText:{value:new dt(1,1,0,0)},uAge:{value:-1}},"varying vec3 vW; varying vec2 vP; void main(){ vP = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec3 vW; varying vec2 vP; uniform vec4 uDrop, uText; uniform float uK, uAge; uniform sampler2D uTex;
      float wave(vec2 p){ float a = texture2D(uNoise, p * 0.13 + vec2(uTime * 0.007, uTime * 0.004)).r + 0.5 * texture2D(uNoise, p * 0.31 - vec2(uTime * 0.008, 0.0)).g; float t = uTime - uDrop.z; float d = length(p - uDrop.xy); a += 0.34 * sin(d * 9.0 - t * 4.2) * exp(-d * 0.55) * smoothstep(0.0, 0.5, t * 0.75 - d * 0.5) * exp(-t * 0.32) * step(0.0, t); return a; }
      void main(){ float r = length(vP) / ${k.r.toFixed(2)}; vec2 e = vec2(0.05, 0.0); float h = wave(vP); vec2 g = vec2(wave(vP + e.xy) - h, wave(vP + e.yx) - h) / 0.05;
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
        c *= smoothstep(1.02, 0.93, r) * 0.5 + 0.5; gl_FragColor = vec4(airOf(c, vW), 1.0); ${zt} }`),O=new br(k.r,48);O.rotateX(-Math.PI/2);let Q=new We(O,U);Q.position.y=k.y,T.grp.add(Q),T.waterM=U}{let T=a.future,k=new Zn,[U,,O]=ms.stone,Q=new Sr(.115,.135,.34,6,1,!0),oe=Zt(T.uu,{uK:{value:0}},"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vN = normal; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",`varying vec2 vUv; varying vec3 vW, vN; uniform float uK; void main(){ float f = abs(fract(vUv.x * 6.0) - 0.5) * 2.0; float fr = max(step(0.86, f), max(step(0.955, vUv.y), step(vUv.y, 0.045))); float g = exp(-pow((vUv.y - 0.36) * 2.4, 2.0)); vec3 c = mix(vec3(0.045, 0.045, 0.06) + vec3(1.25, 0.86, 0.50) * (0.30 + 1.1 * g) * uK, vec3(0.02, 0.016, 0.014) + vec3(0.12, 0.07, 0.03) * uK, fr); gl_FragColor = vec4(airOf(c, vW), 1.0); ${zt} }`),me=new We(Q,oe),Te=new We(new Ha(.175,.075,6),new rs({color:1840916}));me.position.y=.17,Te.position.y=.375,k.add(me,Te);let J=Si(i,{color:16758896,size:1.5,k:0,power:2.4}),fe=Si(i,{color:16763276,size:.5,k:0,power:1.6});J.position.y=fe.position.y=.16,k.add(J,fe),k.position.set(U,.875,O),k.visible=!1,T.grp.add(k),Object.assign(T,{lamp:k,lampM:oe,h1:J,h2:fe})}{let T=a.together,k=new br(7,64);k.rotateX(-Math.PI/2);let U=Zt(i,{uK:{value:.3},uPh:{value:0}},"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",`varying vec2 vP; uniform float uK, uPh; void main(){ float d = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float q = uPh / 12.0 + float(i), R = 0.75 + q * 3.1; float w = 0.05 + 0.07 * q; s += exp(-pow((d - R) / w, 2.0)) * smoothstep(0.0, 0.05, q) * exp(-q * 1.0) * smoothstep(7.0, 5.0, d); } s += 0.55 * exp(-pow(d / 1.0, 2.0)) * (0.35 + 0.65 * smoothstep(12.0, 0.0, uPh)); gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * s * uK, 1.0); ${zt} }`,{transparent:!0,depthWrite:!1,blending:Nn}),O=new We(k,U);O.position.y=.41,O.renderOrder=15,T.grp.add(O),T.ringM=U;let Q=Si(i,{color:16767396,size:6.5,k:0,power:2.2});Q.position.set(0,1.35,.8),T.grp.add(Q),T.halo=Q}t&&wy(n.motes);let S=-1,L={scene:s,U:i,S:r,cams:yh,isl:a,lookLimit:[.61,.3],layout(T){if(f.value=T.r.getPixelRatio()*Lt(T.h/760,.85,1.6),Fr.forEach((k,U)=>{let O=ih[k],Q=T.wide,oe=O.land.map((me,Te)=>Me(O.port[Te],me,Q));a[k].grp.position.set(oe[0],oe[1],oe[2]),a[k].grp.scale.setScalar(oe[3])}),Math.abs(S-T.wide)>.03){S=T.wide;let k={};Fr.forEach(U=>{let O=a[U].grp;k[U]=[O.position.x,O.position.y,O.position.z,O.scale.x]}),My(T.motes,a,k,r)}t&&t.layout&&t.layout(T)},anchor(T){let k=a[T].grp,U=k.scale.x;return T==="future"?[k.position.x,k.position.y-4.9*U,k.position.z]:[k.position.x,k.position.y-1.1*U,k.position.z+3.4*U]},writeWater(T,k){let U=a.memory.waterM.uniforms,O=bf(T,{size:110,weight:500,maxChars:k.wide<.4?T.length>20?8:6:T.length>24?10:8});U.uTex.value&&U.uTex.value.dispose(),U.uTex.value=O.tex;let Q=Me(3.3,4.3,k.wide),oe=Q/O.aspect;oe>3&&(oe=3,Q=oe*O.aspect),U.uText.value.set(Q,oe,0,0),r.age=0,U.uDrop.value.set(0,.2,k.time+.4,0);let me=a.memory.grp,Te=[me.position.x,me.position.y,me.position.z,me.scale.x],J=a.memory.water.y;return by(k.motes,O.canvas,Te,J,Q,oe)&&(k.motes.to("ink",3.4,{arc:.5}),k.wait(5.4).then(()=>{k.motes.B===k.motes.forms.ink&&k.motes.to("sunk",7.5,{arc:.1})})),k.tween(12.5,(fe,we)=>{r.age=we*12.5}).then(()=>{r.age=-1,U.uTex.value&&U.uTex.value.dispose(),U.uTex.value=null})},drop(T){a.memory.waterM.uniforms.uDrop.value.set((Math.random()-.5)*2,(Math.random()-.5)*2,T.time,0)},update(T,k,U){let O=a.memory.grp,Q=a.memory.water;U&&(U.motes.water=r.focus==="memory"?[O.position.x,O.position.y+Q.y*O.scale.x,O.position.z,Q.r*O.scale.x]:null),i.uTime.value=k,i.uFogC.value=Me(.5,.0045,Math.pow(Lt(r.islands,0,1),.35)),t&&t.update(T,k),R(k)},dispose(){n.motes.water=null,t&&t.dispose(),t=null,er(s)}};r.age=-1;function R(T){let k=r.dissolve,U=r.morph,O=(Ce,$e)=>Lt((k-Ce)/($e-Ce),0,1),Q=k<=.14?0:k<.52?.8*O(.14,.52):.8+.2*O(.52,.78),oe=Me(15.5,-2.5,O(0,.24));if(t&&(t.S.dissolve=Q,t.S.dim=1-.62*O(.06,.5),t.scene.children[0].visible=!1,k>=.8)){let Ce=t;t=null,s.remove(Ce.scene),Ce.dispose()}h.uniforms.uMix.value=O(.1,.55),_.uniforms.uK.value=O(.3,.8);let me=Lt(1-U*4,0,1)*(1-.86*r.cloud),Te=t?O(.2,.5):1;for(let Ce of[x,E])Ce.uniforms.uY.value=oe,Ce.uniforms.uIn.value=Me(1,.22,O(.72,1)),Ce.uniforms.uWarm.value=1-.75*Lt(U*6,0,1);x.uniforms.uK.value=me*(1-Te)*.95,E.uniforms.uK.value=me*Te*.95,z.children[0].visible=Te<1,z.children[1].visible=Te>0,z.visible=me>0&&k>0;let J=r.islands,fe=J>.001,we=hh(Date.now()/1e3),ye=Ce=>r.focus===Ce?1:r.focus?.55:.85;for(let Ce of Fr){let $e=a[Ce];$e.grp.visible=fe,$e.uu.uL0.value.setScalar(J*1.4).multiply(new Y(.95,1,1.12))}let Pe=a.heal,de=r.breathOn?r.breath:.32+.12*Math.sin(T*.52),Se=J*ye("heal");Pe.uu.uL1.value.set(1.25,.98,.68).multiplyScalar((.3+2.1*de)*Se),Pe.halo.material.uniforms.uK.value=(.05+.24*de)*Se;let Ue=a.memory;Ue.uu.uL1.value.set(.62,.92,1.5).multiplyScalar(2.4*J*ye("memory")),Ue.waterM.uniforms.uK.value=J*(r.focus==="memory"?1:.8),Ue.waterM.uniforms.uAge.value=r.age;let be=a.future,Fe=r.lamp*(.96+.04*Math.sin(T*3.3)*Math.sin(T*1.9)),q=(r.focus==="future"||r.lamp,0);be.lamp.visible=r.lampOn||r.lamp>0,be.uu.uL1.value.set(1.35,.92,.55).multiplyScalar(Fe*J*.3),be.lampM.uniforms.uK.value=Fe,be.h1.material.uniforms.uK.value=Fe*.34,be.h2.material.uniforms.uK.value=Fe*.55;let Xe=a.together,Ve=J*ye("together"),De=we.phase==="in"?we.t:we.phase==="hold"?4+we.t:6+we.t;r.bt=we,Xe.uu.uL1.value.set(1.2,.98,.72).multiplyScalar((.12+.62*we.k)*Ve),Xe.ringM.uniforms.uPh.value=De,Xe.ringM.uniforms.uK.value=(.1+.14*we.k)*Ve,Xe.halo.material.uniforms.uK.value=(.03+.15*we.k)*Ve}return R(0),L}var eo,qc,ih,Fr,Qn,yh,Iy=Xt(()=>{vs(),Gr(),po(),Df(),fo(),vh(),Ff(),gs(),Pn(),lh(),eo=Rn.y+1.62,qc=[0,eo,-6],ih={heal:{land:[-9.3,-1,-26,.8],port:[-2.3,3.4,-29,.66]},memory:{land:[-3.1,-2.7,-23.5,.8],port:[-2.35,-1.9,-25,.62]},future:{land:[3.9,.35,-30.5,.86],port:[2.75,-4.9,-26,.64]},together:{land:[8.9,-1.6,-25,.8],port:[2.35,.5,-26,.6]}},Fr=["heal","memory","future","together"],Qn=(n,e,t,i,s=e,r=t,a=i+12)=>{let o=(c,l)=>{let h=ih[n][c];return l.map((u,d)=>h[d]+u*h[3])};return{land:{p:o("land",e),t:o("land",t),fov:i},port:{p:o("port",s),t:o("port",r),fov:a}}},yh={hallNear:go.near,back1:{land:{p:[0,2.6,-24],t:[0,4.2,-40],fov:48},port:{p:[0,2.6,-22],t:[0,4.6,-40],fov:60}},back:{land:{p:qc,t:[0,5.4,-30],fov:46},port:{p:[0,eo,.5],t:[0,5.6,-30],fov:64}},over:{land:{p:qc,t:[0,1.1,-26],fov:42},port:{p:[0,eo,-5],t:[0,.4,-26],fov:56}},heal:Qn("heal",[0,1.75,12.6],[0,3.35,0],44,[0,1.75,14.4],[0,2.9,0]),memory:Qn("memory",[0,2.55,6.2],[0,.1,-.5],44,[0,3.1,7.4],[0,-.35,0]),future:Qn("future",[.15,1.62,2.3],[0,1.02,-1.3],42,[.1,1.62,2.7],[0,.75,-1.3]),futureTurn:Qn("future",[.35,1.62,3.4],[3.6,1.3,6.4],46),futureWalk:Qn("future",[-.35,1.62,7],[-1.8,1.1,14],46),futureEnd:Qn("future",[-2.7,1.62,13.2],[-7,1.4,21],46),futureEnd2:Qn("future",[-3.1,1.62,13.9],[-9.5,1.4,12.5],46),futureBack:Qn("future",[-3.3,1.7,14.4],[0,1.25,-1.3],36,[-3.3,1.7,14.4],[0,.6,-1.3]),together:Qn("together",[0,1.7,8],[0,1.95,0],42,[0,1.75,9.6],[0,1.5,0])}});async function Ly(){return Rh}var zr=(n,e)=>String(n).replace(/\{(\w+)\}/g,(t,i)=>i in e?String(e[i]):t),Ye=n=>document.getElementById(n),at=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},$c,_n=($c=class{constructor(n){this.copy=n,this.speed=1,this.signal=null,this.primary=null,this.advance=null,this.reduced=!1,this.keyboard=!1,addEventListener("keydown",t=>{(t.key==="Tab"||t.key==="Enter")&&(this.keyboard=!0)},!0),addEventListener("pointerdown",()=>{this.keyboard=!1},!0),this.lines=Ye("lines"),this.acts=Ye("acts"),this.pins=Ye("pins"),this.panel=Ye("panel");let e=()=>document.body.classList.toggle("bare",!this.lines.childElementCount&&!this.acts.childElementCount);new MutationObserver(e).observe(Ye("talk"),{childList:!0,subtree:!0}),e(),this.panel.addEventListener("cancel",t=>{this.firm&&t.preventDefault()}),this.panel.addEventListener("click",t=>{t.target===this.panel&&!this.firm&&this.panel.close("dismiss")})}wait(n){let e=this.signal;return new Promise((t,i)=>{if(e&&e.aborted)return i(e.reason);let s=setTimeout(()=>{e&&e.removeEventListener("abort",r),t()},n*1e3/this.speed),r=()=>{clearTimeout(s),i(e.reason)};e&&e.addEventListener("abort",r,{once:!0})})}guard(n){let e=this.signal;return e?new Promise((t,i)=>{if(e.aborted)return i(e.reason);e.addEventListener("abort",()=>i(e.reason),{once:!0}),n.then(t,i)}):n}scene(n,e,t){document.body.dataset.scene=n,Ye("heading").textContent=e||this.copy.meta.title,Ye("alt").textContent=t||""}clear(){this.token={},this.lines.replaceChildren(),this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null,this.advance=null}clearActs(){this.acts.replaceChildren(),this.pins.replaceChildren(),this.primary=null}async say(n,{delay:e=1.2,vars:t={},stay:i=!1,big:s=!1}={}){let r=this.token={},a=()=>this.token===r,o=this.lines,c=[...o.children];c.forEach(u=>{u.className="out"});let l=u=>Promise.race([this.wait(u),new Promise(d=>{this.advance=d})]);if(await this.wait(Math.max(c.length?.8:0,e)),!a())return;c.forEach(u=>u.remove());let h=null;for(let u=0;u<n.length;u++){let d=n[u],f=at("p",s||d.big?"big":"",zr(d.text,t));if(o.append(f),f.getBoundingClientRect(),f.classList.add("in"),await l(1.3+d.hold*.86),!a())return;if(d.keep&&u<n.length-1){h=f;continue}if(i&&u===n.length-1)return;for(let m of[h,f])m&&m.classList.replace("in","out");if(h=null,await this.wait(.85),!a())return;[...o.children].forEach(m=>m.classList.contains("out")&&m.remove())}this.advance=null}busy(){let n=document.activeElement;return!!(n&&n.closest&&n.closest("#bar, dialog"))}button({label:n,plain:e,cls:t}){let i=at("button",t||(e?"act plain":"act"),n);return i.type="button",i}ask(n,{delay:e=0,tap:t=!1,wrap:i,note:s}={}){return this.guard((async()=>(e&&await this.wait(e),this.acts.replaceChildren(),new Promise(r=>{let a=i?at("div",i):this.acts;i&&this.acts.append(a);let o=c=>{this.clearActs(),r(c)};if(n.forEach((c,l)=>{let h;c.hint?(h=at("button","path"),h.type="button",h.append(at("b","",c.label),at("span","",c.hint))):h=this.button(c),h.dataset.id=c.id,h.addEventListener("click",()=>o(c.id)),(c.outside?this.acts:a).append(h),l===0&&t&&(this.primary=()=>o(c.id))}),s){let c=at("p","note hints");for(let l of[].concat(s))c.append(at("span","",l));this.acts.append(c)}if(this.keyboard&&!this.busy()){let c=a.querySelector("button");c&&c.focus({preventScroll:!0})}})))())}write({label:n,placeholder:e,limit:t,submit:i,back:s,privacy:r}){return this.clearActs(),this.guard(new Promise(a=>{let o=at("form","field"),c="own-text",l=at("label","",n),h=document.createElement("textarea"),u=at("p","note"),d=at("span","",""),f=at("div","row"),m=at("button","",i),v=t>40;l.htmlFor=h.id=c,h.placeholder=e,h.autocomplete="off",h.spellcheck=!1,h.setAttribute("autocorrect","off"),h.rows=v?2:1,h.enterKeyHint=v?"enter":"done";let g=()=>[...h.value].length,p=()=>{d.textContent=g()>t?zr(this.copy.ui.charsOver,{n:g()-t}):zr(this.copy.ui.charsLeft,{n:t-g()}),h.style.height="auto",h.style.height=Math.min(h.scrollHeight,innerHeight*.3)+"px"},_=()=>{if(g()>200){let y=h.selectionStart;h.value=[...h.value].slice(0,200).join(""),h.setSelectionRange(y,y)}p()},b=!1;if(h.addEventListener("compositionstart",()=>{b=!0}),h.addEventListener("compositionend",()=>{b=!1,_()}),h.addEventListener("beforeinput",y=>{!b&&!y.isComposing&&y.data&&y.inputType==="insertText"&&h.selectionStart===h.selectionEnd&&g()>=200&&y.preventDefault()}),h.addEventListener("input",()=>{b?p():_()}),h.addEventListener("keydown",y=>{y.key==="Enter"&&!v&&!b&&!y.isComposing&&(y.preventDefault(),o.requestSubmit())}),u.append(at("span","",r||""),d),f.append(m),s){let y=this.button({label:s,plain:!0});y.addEventListener("click",()=>{h.value="",this.clearActs(),a(null)}),f.append(y)}o.append(l,h,u,at("p","note steady",this.copy.ui.fieldHelp),f),o.noValidate=!0,o.addEventListener("submit",y=>{if(y.preventDefault(),b)return;let D=h.value.trim();if(!D){u.firstChild.textContent=this.copy.ui.empty,h.focus();return}if([...D].length>t&&!Bf(D)){u.firstChild.textContent=zr(this.copy.ui.tooLong,{n:t}),h.focus();return}h.value="",this.clearActs(),a(D)}),this.acts.append(o),p(),this.busy()||h.focus({preventScroll:!0})}))}put(n){return this.acts.append(n),n}veil(n,e){return e&&document.documentElement.style.setProperty("--veil",e),document.body.classList.toggle("veiled",n),this.wait(1.45)}quiet(n){document.body.classList.toggle("quiet",n)}open(n,{firm:e=!1}={}){let t=this.panel,i=Ye("panel-body"),s=Ye("panel-foot");i.replaceChildren(),s.replaceChildren(),t.returnValue="",this.firm=e;let r=n(i,s,a=>t.close(a));return t.showModal?t.showModal():t.setAttribute("open",""),i.scrollTop=0,r&&r.focus({preventScroll:!0}),new Promise(a=>t.addEventListener("close",()=>a(t.returnValue),{once:!0}))}heading(n,e){let t=at("h2","",e);t.id="panel-title",n.append(t)}help(){let n=this.copy.help;return this.open((e,t,i)=>{this.heading(e,n.title);for(let r of[n.urgent,n.harm])r&&e.append(at("p","urgent",r));n.intro.forEach(r=>e.append(at("p","",r)));for(let r of n.lines){let a=at("div","phone"),o=at("div"),c=at("a","call",r.number);c.href=r.tel,c.setAttribute("aria-label",r.call),o.append(at("strong","",r.name),at("small","",r.by),...r.hours.map(l=>at("small","",l.replace(/–/g,"⁠–⁠"))),at("small","",r.cost)),a.append(o,c),e.append(a)}e.append(...[n.note,n.checkedNote].filter(Boolean).map(r=>at("p","note",r)));let s=this.button({label:n.close});return s.addEventListener("click",()=>i("ok")),t.append(s),s})}about(n){let e=this.copy.about;return this.open((t,i,s)=>{this.heading(t,e.title);for(let o of e.sections)t.append(at("h3","",o.heading)),o.body.forEach(c=>t.append(at("p","",c)));if(n){let o=this.button({label:this.copy.ui.textMode});o.dataset.id="text",o.addEventListener("click",()=>s("text")),i.append(o)}let r=this.button({label:this.copy.ui.help,plain:!0});r.dataset.id="help",r.addEventListener("click",()=>s("help")),i.append(r);let a=this.button({label:e.close});return a.addEventListener("click",()=>s("ok")),i.append(a),a})}confirmExit(){let n=this.copy.ui;return this.open((e,t,i)=>{this.heading(e,n.exitTitle),e.append(at("p","",n.exitBody));for(let[s,r]of[["stay",n.exitStay],["paper",n.exitPaper],["leave",n.exitLeave]]){let a=this.button({label:r});a.dataset.id=s,a.addEventListener("click",()=>i(s)),t.append(a)}return t.firstChild})}safety(){let n=this.copy.safety;return this.open((e,t,i)=>{this.heading(e,n.title),n.lines.forEach(r=>e.append(at("p","",r))),e.append(at("p","urgent",n.urgent),at("p","",n.distance));let s=at("a","act callnow",n.call);s.href="tel:1925",s.dataset.id="call",t.append(s);for(let r of["more","leave","stay"]){let a=this.button({label:n[r]});a.dataset.id=r,a.addEventListener("click",()=>i(r)),t.append(a)}return s},{firm:!0})}},Ch($c,"el",at),$c);fo();Pn();lh();var Dy=class{constructor(n){this.canvas=n,n.hidden=!1,this.isStatic=!0,this.speed=1,this.time=0,this.walking=!1,this.look={},this.world=null,this.kind="gate",addEventListener("resize",()=>this.draw())}wait(n){return new Promise(e=>setTimeout(e,Math.min(n,2.5)*1e3/this.speed))}tween(n,e){return this.wait(n).then(()=>e(1,1))}setWorld(n){this.world=n}place(){}walk(){return this.wait(.8)}hold(){}resume(){}turn(){}finishTweens(){}step(){}show(n){this.kind=n,this.draw()}project(){return null}draw(){let n=this.canvas,e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t)return;n.width=t*e,n.height=i*e;let s=n.getContext("2d");s.scale(e,e),s.lineJoin="round";let r=this.kind==="threshold"||this.kind==="islands";if(s.lineWidth=1,s.strokeStyle=r?"rgba(190,204,255,.42)":this.kind==="hall"?"rgba(236,214,180,.42)":"rgba(42,36,28,.5)",r){let h=ni(5);for(let u=0;u<260;u++){s.fillStyle=`rgba(214,222,255,${.15+h()*.6})`;let d=.6+h()*1.2;s.fillRect(h()*t,h()*i,d,d)}}if(this.kind==="islands")return;let a=this.kind==="gate"||this.kind==="leave"?mf().map(h=>h.map(u=>[u[0],u[1]])):pf().filter(h=>h.every(u=>u[2]<-20)).map(h=>h.map(u=>{let d=-u[2]-4,f=26/d;return[u[0]*f,(u[1]-2)*f+1.6]})),o=this.kind!=="gate"&&this.kind!=="leave",c=Math.min(t/(o?25:23),i/(o?31:24)),l=i*.52;for(let h of a)s.beginPath(),h.forEach((u,d)=>{let f=t/2+u[0]*c,m=l-u[1]*c;d?s.lineTo(f,m):s.moveTo(f,m)}),s.stroke()}},Yc=new Proxy({},{get:()=>({})}),to={precinct:async n=>({S:{},cams:Yc,setMood(){},lightIncense:()=>n.wait(1),showWord:()=>n.wait(1),openDoor:()=>n.wait(3),update(){}}),hall:async n=>({S:{},cams:Yc,light:()=>n.wait(1),update(){}}),space:async n=>({S:{},cams:Yc,anchor:()=>null,writeWater:()=>n.wait(2),drop(){},update(){}}),breathAt:hh};lh();fo();po();async function Uy(n,{path:e,word:t,blank:i=!1,now:s=new Date}){let r=n.leave.paper,a=1080,o=1920,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d");try{await document.fonts.load('500 40px "Yishi Serif"',r.title)}catch{}let h=l.createLinearGradient(0,0,0,o);h.addColorStop(0,"#efeadf"),h.addColorStop(.55,"#e6dfd1"),h.addColorStop(1,"#d3c9b8"),l.fillStyle=h,l.fillRect(0,0,a,o);let u=l.createRadialGradient(a*.72,o*.6,40,a*.72,o*.6,760);u.addColorStop(0,"rgba(255,244,220,.75)"),u.addColorStop(1,"rgba(255,244,220,0)"),l.fillStyle=u,l.fillRect(0,0,a,o);let d=43,f=a/2,m=1560;l.lineJoin="round",l.lineCap="round";for(let O of mf())l.beginPath(),O.forEach((Q,oe)=>{let me=f+Q[0]*d,Te=m-Q[1]*d;oe?l.lineTo(me,Te):l.moveTo(me,Te)}),l.strokeStyle="rgba(74,64,52,.52)",l.lineWidth=1.7,l.stroke();let v=l.createLinearGradient(0,1380,0,o);v.addColorStop(0,"rgba(218,208,190,0)"),v.addColorStop(.36,"rgba(218,208,190,.82)"),v.addColorStop(1,"rgba(208,197,178,.9)"),l.fillStyle=v,l.fillRect(0,1380,a,o-1380);let g="#2b251d",p="#5d5344",_=(O,Q,oe,me,Te,J=1.22)=>{l.fillStyle=Te,l.font=`500 ${me}px ${ps}`,l.textAlign="center",l.textBaseline="middle",[...O].forEach((fe,we)=>l.fillText(fe,Q,oe+we*me*J+me/2))},b=n.incense.paths[e],y=t||r.noWord,D=[],P=[...y],M=8;for(let O=0;O<P.length;O+=M)D.push(P.slice(O,O+M).join(""));let C=t?P.length<=4?118:96:58;i||(_(r.wordLabel,902,176,34,p,1.35),D.forEach((O,Q)=>_(O,782-Q*C*1.35,170,C,t?g:p,1.16)));let w=i?890:782-(D.length-1)*C*1.35-C/2-92;b&&(_(r.pathLabel,w,176,34,p,1.35),_(b.name,w-84,172,74,g));let x=n.leave.closing[e]||n.leave.closing.will,E=x.split(/(?<=[，。])/).filter(Boolean);e&&E.forEach((O,Q)=>_(O.replace(/[，。]/g,""),246-Q*78,176,44,g,1.24)),l.textAlign="center",l.fillStyle=p,l.font=`500 34px ${ps}`;let z=zr(r.dateFormat,{y:s.getFullYear(),m:s.getMonth()+1,d:s.getDate()});l.fillText(z,a/2,1668),l.fillStyle=g,l.font=`500 40px ${ps}`,l.fillText(r.footer,a/2,1738),l.fillStyle=p,l.font=`500 30px ${ps}`,l.fillText(r.help,a/2,1846);let S=930,L=1770,R=66,T=150;l.fillStyle="#8b3b30",l.beginPath(),l.roundRect?l.roundRect(S-R/2,L-T/2-20,R,T,6):l.rect(S-R/2,L-T/2-20,R,T),l.fill(),l.fillStyle="#efe6d8",[...r.seal].forEach((O,Q)=>ao(l,O,S,L-T/2+6+Q*46,42));let k=await new Promise((O,Q)=>{try{c.toBlob(oe=>oe?O(oe):Q(new Error("blob")),"image/png")}catch(oe){Q(oe)}}),U=await new Promise(O=>{let Q=new FileReader;Q.onload=()=>O(Q.result),Q.onerror=()=>O(URL.createObjectURL(k)),Q.readAsDataURL(k)});return{blob:k,url:U,text:[r.title,b&&`${r.pathLabel}：${b.name}`,!i&&`${r.wordLabel}：${y}`,z,e&&x,r.help].filter(Boolean).join("，")}}async function ky(n,e,t){try{let i=document.createElement("a");return"download"in i&&(i.href=e,i.download=t,document.body.append(i),i.click(),i.remove()),!1}catch{return!1}}var Bf=ys,no=new URLSearchParams(location.search),sh=!1,Js=["world","gate","incense","hall","threshold","islands","leave"],ir=class{constructor(n){this.to=n}},Ze,ce,ie,tr=Ny(),lo=new AbortController,He=null,Hn="",js=!1,vo=null,io=!1,yt=_h();function _h(){return{path:null,word:"",burned:!1,visited:new Set,care:!1,noWrite:!1}}function Ny(){return{unlock:async()=>!1,setScene(){},cue(){},note(){},setMuted(){},muted:!0}}var Bt=(n,e)=>{try{tr.cue(n,e)}catch{}},yn=(n,e)=>{try{tr.setScene(n,e)}catch{}},zy=()=>{if(sh&&no.has("nogl"))return!1;try{if(typeof WebAssembly!="object"||typeof DecompressionStream!="function")return!1;let n=document.createElement("canvas"),e=n.getContext("webgl2");if(!e)return!1;let t=e.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}};async function Fy(){let n=setTimeout(()=>{Ye("wait").textContent=Ze?Ze.ui.loadingSlow:"網路有點慢，廟還在路上。",document.body.classList.add("late")},9e3);try{Ze=await Ly(),ce=new _n(Ze),document.title=Ze.meta.title,Ye("wait").textContent=Ze.ui.loading,Wy();let e=matchMedia("(prefers-reduced-motion: reduce)").matches;if(ce.reduced=e,Promise.resolve().then(()=>(ly(),Tf)).then(i=>{tr=i.createAudio()}).catch(()=>{}),zy())try{let[{Stage:i},s,r,a]=await Promise.all([Promise.resolve().then(()=>(uy(),If)),Promise.resolve().then(()=>(Cy(),kf)),Promise.resolve().then(()=>(Ff(),zf)),Promise.resolve().then(()=>(Iy(),Of))]);ie=new i(Ye("stage"),{reduced:e,coarse:matchMedia("(pointer: coarse)").matches,onLost:()=>{ie.isStatic||Hf()}}),vo={precinct:o=>s.createPrecinct(ie,Ze,o),world:async()=>Ad(ie,Ze,{Gt:Zt,pr:Qs,Uh:dh,si:Si,Ro:oo,dg:gf,Gi:er,geo:vf,At:zt,prefetch:ri,roofs:()=>{let o=Vy();return Mi(o,new Uint8Array(o.count*4).map((c,l)=>l%4===3?0:122))},precinct:await s.createPrecinct(ie,Ze,{world:!0})}),hall:()=>r.createHall(ie,Ze),space:o=>a.createSpace(ie,Ze,o)},await ei("world"),ie.place(He.cams.far),(o=>window.requestIdleCallback?requestIdleCallback(o,{timeout:1500}):setTimeout(o,200))(()=>He.open().catch(o=>console.warn("world",o)).then(()=>Mo()).then(()=>ri("hall.yspk")).then(()=>ri("islands.yspk")).catch(()=>{}))}catch(i){console.warn(i),ie=null}ie||Vf();try{await Promise.race([document.fonts.load('500 20px "Yishi Serif"',Ze.meta.title),new Promise(i=>setTimeout(i,2500))])}catch{}clearTimeout(n),document.body.classList.remove("loading"),Xy();let t=sh&&Js.includes(no.get("scene"))?no.get("scene"):"world";sh&&no.has("hold")||await Gf(t)}catch(e){console.error(e),clearTimeout(n),Oy()}}function Oy(){document.body.classList.add("loading","late");let n=Ye("wait"),e=Ze&&Ze.ui;n.style.pointerEvents="auto",n.textContent=(e?e.loadError:"廟沒有載進來。")+" ";let t=_n.el("button","act",e?e.reload:"重新載入這一頁");t.type="button",t.addEventListener("click",()=>location.reload()),n.append(document.createElement("br"),t)}function Vf(){document.body.classList.add("text"),Ye("stage").hidden=!0,ie=new Dy(Ye("plain")),He=null,Hn="",vo={precinct:()=>to.precinct(ie),world:()=>to.precinct(ie),hall:()=>to.hall(ie),space:()=>to.space(ie)}}function Hf(){if(ie&&ie.isStatic)return;let n=document.body.dataset.scene;ie.finishTweens(),ie.frozen=!0,ie.setWorld(null);try{ie.r.dispose(),ie.r.forceContextLoss()}catch{}Vf(),By(),rh(Js.includes(n)?n:"world")}function By(){He={S:{},cams:{}},Hn=""}async function ei(n,e={}){let t=await vo[n](e);return He=t,Hn=n,ie.setWorld(t),t}async function Gf(n){if(io)return;io=!0;let e=Js.indexOf(n);for(;e>=0&&e<Js.length;){let t=Js[e];lo=new AbortController,ce.signal=lo.signal,Yi=null,ce.clear(),ce.quiet(!1),ie.motes&&(ie.motes.calm=yt.care?1:0),ie.orbit&&(ie.orbit=null),Ye("skip").hidden=t==="leave",Ye("exit").hidden=!1;try{ie.isStatic&&ie.show(t),await ah[t](),e++,js=!0}catch(i){if(!(i instanceof ir))throw i;js=!1,ie.finishTweens(),ie.walkState=null,ie.lift=0,e=i.to==="next"?e+1:Js.indexOf(i.to)}}io=!1}var rh=n=>lo.abort(new ir(n)),Tt=n=>ce.guard(n),Pt=(n,e,t)=>{ie.motes&&ie.motes.to(n,e,t)},Or=()=>({onStep:n=>{n%2===0&&Bt("step")}}),Wf=()=>matchMedia("(pointer: coarse)").matches?Ze.ui.moveTouch:Ze.ui.moveKey,Vr=Symbol("heavy");async function co(n){let e=await ce.write(n);if(e===null||!Bf(e))return e;if(!await Xf())throw new ir("none");return await ce.say(Ze.safety.after.map(t=>({text:t,hold:4.5})),{delay:.6}),Vr}async function Xf(){for(yt.care=!0,document.body.classList.add("care"),ie.motes&&(ie.motes.calm=1),ce.say([],{delay:0}).catch(()=>{});;){let n=await Tt(ce.safety());if(n==="more"){await Tt(ce.help());continue}if(n==="leave")return Kf(!0),!1;if(n==="stay")break}return!0}async function Dr(n,e,t={}){return ce.say(n,{stay:!0,...t.say}).catch(()=>{}),ce.ask(e,{delay:2.6,...t})}var of=(n,e)=>ie.isStatic?Promise.resolve():Promise.race([Tt(ie.wait(n)),ce.wait(e)]),ah={async world(){return Gd(qf)},async gate(){let n=Ze.gate;(Hn!=="precinct"||He.S.door>0)&&(await ce.veil(!0),await ei("precinct",{mood:"dawn"})),ce.scene("gate",n.title,n.alt),ie.place(He.cams[ie.isStatic?"far":"mid"]),Pt("gate",4),await ce.veil(!1).catch(()=>{}),yn("gate",5),await Dr(n.lines,[{id:"walk",label:Wf()}],{tap:!0,delay:4,note:ie.isStatic?null:ce.reduced?[Ze.ui.motionReduced,Ze.ui.look]:[Ze.ui.moveHold,Ze.ui.look]}),await Tt(ie.walk([He.cams.door],8,Or())),await ce.ask([{id:"knock",label:n.action}],{tap:!0,delay:.5}),ce.say(n.opening,{delay:1.4}).catch(()=>{}),Bt("door"),ie.wait(1).then(()=>ie.walk([He.cams.open],5.5,{bob:0})).catch(()=>{}),await Tt(He.openDoor(ie)),await ce.wait(1.2),await ce.ask([{id:"in",label:n.next}],{tap:!0}),ce.say([],{delay:0}).catch(()=>{}),yn("incense",6),Pt("court",9),await Tt(ie.walk([He.cams.inside,He.cams.burner],13,Or()))},async incense(){let n=Ze.incense;(!js||Hn!=="precinct")&&(await ce.veil(!0),Hn!=="precinct"&&await ei("precinct",{mood:"dawn"}),Object.assign(He.S,{door:1,bloom:1,settle:1}),ie.place(He.cams.burner),ce.veil(!1).catch(()=>{})),ce.scene("incense",n.choosePath,n.alt),yn("incense",4),yt.burned=!1,Pt("court",6),yt.path=await Dr(n.lines,["body","mind","will"].map(s=>({id:s,label:n.paths[s].name,hint:n.paths[s].hint})),{wrap:"paths",delay:3});let e=n.paths[yt.path];Tt(ie.walk([He.cams.close],6,{bob:.6})).catch(()=>{}),await Dr([{text:e.chosen,hold:3}],[{id:"light",label:n.action}],{tap:!0,delay:2.4}),Bt("match"),await ce.wait(1.1),Bt("incense"),yt.burned=!0,He.lightIncense(ie),await ce.say(n.lit);let t=null,i=!1;for(;!t;){ce.say([{text:n.chooseWord,hold:60}],{delay:.2,stay:!0}).catch(()=>{});let s=await ce.ask([...e.words.map((r,a)=>({id:"w"+a,label:r})),i?{id:"go",label:n.next,outside:!0}:{id:"own",label:n.own.open,plain:!0,outside:!0}],{wrap:"words",delay:.8});if(s==="go")break;t=s==="own"?await co({...n.own,privacy:n.privacy}):e.words[+s.slice(1)],t===Vr&&(t=null,i=!0)}if(!t)return ce.say([],{delay:0}).catch(()=>{}),lf();yt.word=t,Bt("light"),He.showWord(t,ie),ie.isStatic?await ce.say(n.seen,{vars:{word:t},delay:.6}):(ce.lines.replaceChildren(),Ye("alt").textContent=t,await ce.wait(4.2),await ce.say(n.seen.slice(1),{delay:0})),await ce.ask([{id:"go",label:n.next}],{tap:!0}),await lf()},async hall(){let n=Ze.hall;await ce.veil(!0,"#0d0b09"),ce.clear(),ce.scene("hall",n.choose,n.alt),yn("hall",5),document.body.classList.remove("over"),ie.isStatic&&ie.show("hall"),await ei("hall"),Pt("shaft",9),ie.place(He.cams.outside),ce.veil(!1).catch(()=>{}),!ie.isStatic&&!ce.reduced&&ie.tween(7,(s,r)=>{ie.lift=.17*Math.exp(-Math.pow((r-.42)/.11,2))}).then(()=>{ie.lift=0}),Bt("wood"),await Tt(ie.walk([He.cams.seat],8.5,{bob:.8,...Or()}));let e=!1,t=!1;for(;!e;){let s=await Dr(t?[]:n.lines,[{id:"read",label:n.action},...t?[]:[{id:"own",label:n.own.open}],{id:"silent",label:n.silent,plain:!0}],{delay:t?.6:3});if(ce.say([],{delay:0}).catch(()=>{}),s==="own"){let r=await co(n.own);if(r===Vr){t=!0;continue}r===null?await cf(n):(Bt("wood"),await ce.say([{text:r,hold:7}]))}else s==="read"?await cf(n):await ce.wait(5);e=!0}Bt("light");let i=He.light(ie,1,9);ie.walk([He.cams.near],11,{bob:.35}).catch(()=>{}),Pt("shaft",1),await ce.wait(2.5),Pt("seat",7,{arc:.45}),Tt(i).catch(()=>{}),await ce.wait(2.5),await ce.say(n.response),await ce.wait(1.5),Pt("shaft",9,{arc:.5}),await ce.ask([{id:"on",label:n.next}],{tap:!0})},async threshold(){let n=Ze.threshold;if(ce.scene("threshold",n.action,n.alt),(!js||Hn!=="hall")&&(await ce.veil(!0),await ei("hall"),He.S.light=1,Pt("shaft",3),ie.place(He.cams.near),ce.veil(!1).catch(()=>{})),yn("threshold",6),Bt("dissolve"),ie.isStatic)await ei("space");else{let c=He;ie.world=null;let l=await vo.space({hall:c});He=l,Hn="space",ie.setWorld(l)}let e=He.S,t=He.cams,i=0,s=ie.tween(18,(c,l)=>{e.dissolve=Math.max(e.dissolve,l)}),r=async(c=14)=>{Pt("temple",c,{byY:[0,12.5],arc:.24}),await ie.tween(c,(l,h)=>{e.cloud=Math.max(e.cloud,Math.max(0,h-.4)/.6)})},a=0;if(ie.wait(2.5).then(()=>{a||(a=1,r())}),ce.reduced?ie.wait(6).then(()=>ie.cut(()=>ie.place(t.back))):ie.walk([t.back1,t.back],19,{bob:.25}).then(()=>{i=1}),ie.isStatic||ie.wait(19.5).then(()=>{ie.world===He&&!ie.orbit&&a<2&&ie.circle([0,4.4,-34.5])}),ce.say(n.lines,{stay:!0}).catch(()=>{}),await of(20,45),await ce.ask([{id:"on",label:n.action}],{tap:!0,delay:ie.isStatic?2.6:0,note:ie.isStatic?null:Ze.ui.look}),a=2,e.dissolve<1){let c=e.dissolve;await Tt(ie.tween(4*(1-c)+.4,l=>{e.dissolve=Math.max(e.dissolve,c+(1-c)*l)}))}ce.clear(),yn("islands",9),Bt("light"),Tt(s).catch(()=>{}),Pt("stars",6,{arc:1.3}),ie.orbit&&ie.uncircle(5).catch(()=>{}),!i&&!ce.reduced&&!ie.isStatic&&(ie.walkState=null,ie.keys=[hf(),hf()],ie.s=0),await Tt(ie.tween(5.4,(c,l)=>{e.morph=.3*l})),ie.walk([t.over],ce.reduced?1:12,{bob:0}).catch(()=>{}),Pt("isles",10,{arc:1.1});let o=ie.tween(11,(c,l)=>{e.morph=.3+.7*l,e.islands=Math.max(0,(l-.62)/.38)**1.6});await Tt(o)},async islands(){let n=Ze.islands;ce.scene("islands",n.choose,n.alt),yn("islands",5),(!js||Hn!=="space")&&(await ce.veil(!0,"#04050e"),await ei("space",{}),ie.place(He.cams.over),ce.veil(!1).catch(()=>{})),Pt("isles",6),Object.assign(He.S,{dissolve:1,morph:1,islands:1,cloud:1,focus:null,lamp:0,lampOn:!1});let e=!0;for(;;){ce.scene("islands",n.choose,n.alt),Ye("skip").hidden=!1,document.body.classList.add("over");let t;try{t=await Hy(n,e)}finally{document.body.classList.remove("over")}if(e=!1,t==="next")return;let i=n[t];ce.scene("islands",i.name,i.hint),He.S.focus=t,Pt(t==="future"&&!He.S.lampOn?"stars":t,6.5,{arc:.8}),await Tt(ie.walk([He.cams[t]],7.5,{bob:0}));let s=await Gy[t](i,n);yt.visited.add(t),He.S.focus=null,He.S.breathOn=0,Pt("isles",6,{arc:.8}),s!=="next"&&await Tt(ie.walk([He.cams.over],6.5,{bob:0}))}},async leave(){let n=Ze.leave,e=Ze.ui;await ce.veil(!0,"#0b0d14"),ce.clear(),yn("leave",6),ie.isStatic&&ie.show("leave"),await ei("precinct",{mood:"morning"}),ce.scene("leave",n.action,n.alt),ie.place(He.cams.leaveMid);let t=He.S;t.haze=1,t.morning=0,ie.motes&&(ie.motes.set("stars"),Pt("gateCloud",6.5,{arc:.9})),ie.wait(8).then(()=>(ie.tween(7.5,s=>{t.haze=1-s}),ie.tween(12,s=>{t.morning=s}),ie.wait(6.5))).then(()=>{ie.world===He&&Pt("gate",8,{arc:.5})}),ce.veil(!1).catch(()=>{}),ie.walk([He.cams.leaveFar],24,{bob:.3}).catch(()=>{});let i=[...n.lines,...yt.burned?n.withIncense:[]];if(await of(13,30),await Dr(i,[{id:"sit",label:n.silence.open},{id:"paper",label:n.silence.skip}],{delay:1.8})==="sit"){ce.clear(),ce.quiet(!0),yn("silence",3);let s=ce.wait(30),r=ce.ask([{id:"stop",label:n.silence.stop,plain:!0}],{delay:8}),a=await Promise.race([s.then(()=>"full"),r]);ce.quiet(!1),ce.clear(),yn("leave",4),a==="full"&&(Bt("bell"),await ce.say(n.silence.done,{delay:.6})),await ce.ask([{id:"paper",label:n.action}],{tap:!0})}await Yf(n,e)}};function Vy(){let n=new Zi;for(let e of Object.values(Br).flat()){if(!e||e.zb===void 0)continue;let t=e.cx-e.w,i=e.cx+e.w,s=Math.max(8,Math.round((i-t)/.8)),r=Math.round((i-t)/.3);n.grid(s,9,(a,o)=>{let c=Me(t,i,a);return[c,It(e,c,o)+.02,Vt(e,o,!0)]},Be.tile);for(let a=1;a<r;a++){let o=Me(t,i,a/r);n.tube(5,8,c=>[o,It(e,o,c)+.05,Vt(e,c,!0)],()=>.075,wn(Be.tile,1.12))}if(!e.noRidge)for(let a of[-1,1])for(let o of[!0,!1])n.grid(14,3,(c,l)=>{let h=e.cx+a*(e.w-.45),u=c<.5?1-c*2:c*2-1;return[h,Me(e.eaveY-.9,It(e,h,u)-.1,l),c<.5?Vt(e,u):Vt(e,u,!0)]},Be.wall,{flip:o})}return n}var qf={get X(){return ie},get Q(){return ce},get We(){return Ze},get W(){return He},get kind(){return Hn},get audio(){return tr},get me(){return yt},el:_n.el,id:Ye,bi:ei,ip:wh,cue:(n,e)=>Bt(n,e),sound:(n,e)=>yn(n,e),motes:(n,e,t)=>Pt(n,e,t),guard:n=>Tt(n),about:()=>Zf(),care:()=>Xf(),wasText:()=>$f,entered:!1};async function lf(){Pt("drift",7),await Tt(ie.walk([He.cams.around,He.cams.steps],12,Or())),await ce.ask([{id:"enter",label:Ze.hall.enter}],{tap:!0})}async function cf(n){let e=n.prayers[yt.path||"mind"];await ce.say(e,{delay:1.6})}function hf(){let n=ie.pose(),e={p:n.p,t:n.t,fov:n.fov};return{land:e,port:e}}async function Hy(n,e){let t=["heal","memory","future","together"];return e&&ce.say(n.lines,{delay:.8}).catch(()=>{}),ce.guard((async()=>(await ce.wait(e?2.2:.3),new Promise(i=>{let s=c=>{ce.clear(),Yi=null,i(c)},r=!ie.isStatic,a=r?Ye("pins"):ce.put(_n.el("div","paths"));r||(a.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))");let o=t.map(c=>{let l=_n.el("button",r?"pin":"path");return l.type="button",l.dataset.id=c,l.setAttribute("aria-label",`${n[c].name}，${n[c].hint}，${n[c].duration}${yt.visited.has(c)?"，"+n.visited:""}`),l.append(_n.el("b","",n[c].name),_n.el("span","",yt.visited.has(c)?n.visited:yt.noWrite&&c==="memory"?"":n[c].hint)),l.addEventListener("click",()=>s(c)),a.append(l),l});if(r&&(Yi=()=>t.forEach((c,l)=>{let h=ie.project(...He.anchor(c)),u=o[l],d=u.offsetWidth/2+8,f=u.offsetHeight;u.style.left=Math.max(d,Math.min(ie.w-d,h.x))+"px",u.style.top=Math.max(60,Math.min(ie.h-f-(yt.visited.size?92:20),h.y))+"px"}),Yi()),yt.visited.size){let c=ce.button({label:n.next});c.dataset.id="next",c.addEventListener("click",()=>s("next")),ce.put(c)}})))())}var Yi=null,Zc=(n,e,t="again")=>ce.ask([{id:"back",label:e.back},{id:"again",label:n[t],plain:!0}],{delay:.4}),uf=()=>{ce.lines.replaceChildren();let n=_n.el("p","in","");return n.id="breath",n.setAttribute("aria-live","off"),ce.lines.append(n),n},Gy={async heal(n,e){for(await ce.say(n.lines,{delay:.6});;){let t=uf(),i=He.S,s=!1;i.breathOn=1;let r=ce.ask([{id:"back",label:e.back,plain:!0}],{delay:6}).then(()=>{s=!0});for(let a=0;a<6&&!s;a++)for(let[o,c,l,h]of[["in",4,0,1],["hold",2,1,1],["out",6,1,0]]){if(s)break;t.textContent=a===5&&o==="in"?`${n.breath.last}　${n.breath.in}`:n.breath[o],o!=="hold"&&Bt(o==="in"?"breathIn":"breathOut"),ie.isStatic||ie.tween(c,u=>{i.breath=l+(h-l)*u}),await Promise.race([ce.wait(c),r])}if(s||(ce.clear(),await ce.say(n.done,{delay:.8}),await Zc(n,e)==="back"))return}},async memory(n,e){if(yt.noWrite)return df(e);for(await ce.say(n.lines,{delay:.6});;){ce.lines.replaceChildren();let t=await co({...n,back:e.back});if(t===null)return;if(t===Vr)return yt.noWrite=!0,df(e);Bt("water");let i=He.writeWater(t,ie);if(ie.isStatic&&await ce.say([{text:t,hold:4}]),await Tt(i),await ce.say(n.done,{delay:.2}),Pt("memory",7),await Zc(n,e)==="back")return}},async future(n,e){let t=He.S,i=He.cams;for(yt.noWrite||await ce.say(n.lines,{delay:.6});;){ce.lines.replaceChildren();let s=yt.noWrite?"":await co({...n,back:e.back});if(s===null||(s===Vr&&(yt.noWrite=!0,s=""),Bt("lamp"),t.lampOn=!0,Pt("future",5.5,{arc:.55}),Tt(ie.wait(.8)).then(()=>ie.tween(3.5,r=>{t.lamp=r})).catch(()=>{}),s?await ce.say([{text:s,hold:3.5}],{delay:1.2}):await ce.wait(4),await ce.ask([{id:"walk",label:n.walk}],{tap:!0}),await Tt(ie.walk([i.futureTurn,i.futureWalk,i.futureEnd],15,{...Or(),bob:.8})),ce.say(yt.noWrite?n.done.slice(0,2):n.done,{delay:.2}).catch(()=>{}),await Tt(ie.walk([i.futureEnd2,i.futureBack],7,{bob:0})),await ce.wait(9),await Zc(n,e)==="back"))return;t.lamp=0,t.lampOn=!1,Pt("stars",4),ce.clear(),await Tt(ie.walk([i.futureWalk2||i.future],7,{bob:.5}))}},async together(n,e){ce.say(n.lines,{delay:.6}).then(()=>{i&&(t=uf())}).catch(()=>{});let t=null,i=!0,s="",r=setInterval(()=>{let a=hh(Date.now()/1e3);t&&t.isConnected&&a.phase!==s&&(t.textContent=n.breath[s=a.phase])},80);try{for(;;)if(await ce.ask([{id:"back",label:e.back,plain:!0}],{delay:8,note:n.note})==="back"){i=!1,clearInterval(r),ce.lines.replaceChildren(),await ce.say([{...n.done[0],hold:3.2}],{delay:.3});return}}finally{i=!1,clearInterval(r)}}};async function df(n){let e=setInterval(()=>{He&&He.drop&&(He.drop(ie),Bt("water"))},9e3/ce.speed);try{He.drop(ie),Bt("water"),await ce.ask([{id:"back",label:n.back}],{delay:1.5})}finally{clearInterval(e)}}async function Yf(n,e){ce.clear(),Bt("paper");let t=new Date,i=await Tt(Uy(Ze,{path:yt.path,word:yt.word,blank:yt.care&&!yt.word,now:t})),s=_n.el("div","sheet"),r=new Image,a=_n.el("p","note",n.saveNote),o=_n.el("div","row"),c=ce.button({label:n.save}),l=ce.button({label:n.again,plain:!0});r.src=i.url,r.alt=`${n.paper.alt}。${i.text}`,a.setAttribute("role","status"),a.style.margin="0",o.append(c,l),s.append(r,o,a),Ye("skip").hidden=!0,ce.put(s);let h=u=>String(u).padStart(2,"0");c.addEventListener("click",async()=>{let u=await ky(i.blob,i.url,`意識廟-${t.getFullYear()}${h(t.getMonth()+1)}${h(t.getDate())}.png`);a.textContent=u?n.saved:n.saveFallback,u&&Bt("paper")}),ce.say(n.end,{delay:2}).catch(()=>{});try{await Tt(new Promise(u=>l.addEventListener("click",u)))}finally{i.url.startsWith("blob:")&&URL.revokeObjectURL(i.url)}throw yt=_h(),document.body.classList.remove("care"),new ir("world")}async function wh(n){if(n){let t=!1;try{t=await tr.unlock()}catch{t=!1}t===!1&&(n=!1)}try{tr.setMuted(!n)}catch{}let e=Ye("sound");e.dataset.on=String(n),e.setAttribute("aria-label",n?Ze.ui.soundOff:Ze.ui.soundOn),e.title=e.getAttribute("aria-label")}function Wy(){let n=Ze.ui;Ye("skip").textContent=n.skip,Ye("exit").textContent=n.exit,Ye("help").textContent=n.help,Ye("about").textContent=n.about,Ye("about").classList.add("top"),Ye("sound").setAttribute("aria-label",n.soundOn),Ye("sound").title=n.soundOn,Ye("skip").addEventListener("click",()=>rh("next")),Ye("help").addEventListener("click",()=>ce.help()),Ye("about").addEventListener("click",Zf),Ye("sound").addEventListener("click",()=>wh(Ye("sound").dataset.on!=="true")),Ye("exit").addEventListener("click",async()=>{let e=await ce.confirmExit();e==="paper"?(oh=!0,rh("leave")):e==="leave"&&Kf()})}async function Zf(){let n=await ce.about(!ie.isStatic);if(n==="help")return ce.help();n==="text"&&($f=!0,Hf())}var $f=!1,oh=!1;{let n=ah.leave;ah.leave=async()=>{if(!oh)return n();oh=!1,await ce.veil(!0,"#d9cfbf"),ce.clear(),yn("leave",4),ie.isStatic&&ie.show("leave"),await ei("precinct",{mood:"morning"}),ce.scene("leave",Ze.leave.action,Ze.leave.alt),ie.place(He.cams.leaveFar),Pt("gate",5),ce.veil(!1).catch(()=>{}),await Yf(Ze.leave,Ze.ui)}}async function Kf(n){yt=_h(),document.body.classList.remove("care"),yn(null,2.5),setTimeout(()=>{document.body.classList.contains("left")&&wh(!1)},2600),ce.signal=null,lo.abort(new ir("none")),await new Promise(i=>setTimeout(i,60)),ce.signal=null,ce.clear(),await ce.veil(!0,"#16140f"),ie.setWorld(null),He=null,Hn="";for(let i of["skip","exit"])Ye(i).hidden=!0;Ye("heading").textContent=Ze.meta.title,Ye("alt").textContent="",document.body.classList.add("left");let e=_n.el("p","in",n?Ze.safety.urgent:Ze.ui.exited);if(ce.lines.append(e),n){let i=_n.el("a","act callnow",Ze.safety.call);i.href="tel:1925",ce.put(i),document.body.classList.add("care")}let t=ce.button({label:Ze.leave.again,plain:!0});ce.put(t),Ye("ui").style.zIndex=4,t.addEventListener("click",()=>{document.body.classList.remove("left","care"),Ye("ui").style.zIndex="",js=!1,io=!1,qf.entered=!1,Gf("world")})}function Xy(){let n=[Ye("stage"),Ye("plain")],e=null,t=0,i=0,s=0,r=0,a=0,o=!1,c=0;for(let m of n){m.addEventListener("pointerdown",g=>{if(!ie.control&&e===null){e=g.pointerId,t=s=g.clientX,i=r=g.clientY,a=performance.now(),o=!1;try{m.setPointerCapture(e)}catch{}c=setTimeout(()=>{ie.orbit||(!o&&ie.walking?ie.hold(!0):!o&&ce.primary&&!ie.walking&&(ce.primary(),ie.held=!0,setTimeout(()=>ie.walkState&&ie.held&&ie.hold(!0),60)))},380)}}),m.addEventListener("pointermove",g=>{if(ie.motes&&ie.motes.point(g.clientX/innerWidth*2-1,1-g.clientY/innerHeight*2),g.pointerId!==e)return;let p=g.clientX-t,_=g.clientY-i;t=g.clientX,i=g.clientY,!o&&Math.hypot(t-s,i-r)>9&&(o=!0,ie.held||clearTimeout(c)),o&&ie.turn(-p*.0032,_*.0026)});let v=g=>{if(g.pointerId!==e)return;e=null,clearTimeout(c);let p=performance.now()-a<380&&!o;if(ie.held){ie.hold(!1);return}p&&g.type==="pointerup"&&!ie.orbit&&l()};m.addEventListener("pointerup",v),m.addEventListener("pointercancel",v)}let l=()=>{if(ie.walking)return ie.resume();if(ce.primary)return ce.primary();ce.advance&&ce.advance()};addEventListener("keydown",m=>{if(Ye("panel").open||ie.control)return;let v=document.activeElement,g=v&&/^(INPUT|TEXTAREA)$/.test(v.tagName),p=v&&/^(BUTTON|A)$/.test(v.tagName);if(g)return;if(m.code==="Space"&&!p){if(m.preventDefault(),m.repeat){ie.walking&&!ie.held&&ie.hold(!0);return}l()}let _={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[m.key];_&&(ie.turn(..._),m.preventDefault())}),addEventListener("keyup",m=>{m.code==="Space"&&ie.held&&ie.hold(!1)}),addEventListener("resize",()=>requestAnimationFrame(()=>Yi&&Yi()));let h=null,u=()=>{let m=ie.walkState,v=m&&!m.auto&&!ie.held&&m.v<.2;v&&!h&&!ce.acts.childElementCount?(h=ce.put(ce.button({label:Wf()})),h.dataset.id="resume",h.addEventListener("click",()=>ie.resume())):!v&&h&&(h.remove(),h=null)},d=0,f=m=>{if(u(),ie.motes){let v=document.body.classList;ie.motes.text=[v.contains("bare")?0:1,v.contains("over")&&ce.lines.childElementCount?1:0]}Yi&&m-d>90&&(d=m,Yi()),requestAnimationFrame(f)};requestAnimationFrame(f)}addEventListener("unhandledrejection",n=>{n.reason instanceof ir&&n.preventDefault()});Fy();
