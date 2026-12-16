// Editorial questions linked to V75. These are screen exercises, never live routes.
const studio={
 'V18-015':['視覺設計','一面紅牆，兩條路綫','比較兩張中環月台相。先看站名柱，再點按幕門上方的路綫條。','紅色站名柱足以告訴你乘搭哪條綫嗎？','足夠，柱和路綫一定同色','還要讀路綫、箭嘴及目的地',1,'同一個中環站，港島綫月台有藍色路綫條，荃灣綫月台則有紅色路綫條。紅牆幫助辨認車站。要轉車，還要讀路綫名稱和方向。','假如看不清顏色，你會靠哪個細節轉車？'],
 'V17-005':['歷史','大堂的兩種速度','比較展櫃和走道。','沿牆展櫃怎樣回應通行需要？','讓觀眾靠邊停留，前方留給行人','讓所有乘客繞行展櫃',0,'展櫃沿牆排列，讓觀看和通行各有空間。','你會怎樣安排展櫃和人流？'],
 'V18-001':['視覺設計','遮住站名之後','看看資料中的柱身，分辨深色底磚與條帶。試想站名被遮住的情況。','哪一處最容易讓你聯想到站名？','月台長度','柱上的多色條帶',1,'留意色帶如何把地名變成看得見的提示。','為自己熟悉的一站選一種提示，你會用甚麼？'],
 'V17-001':['公共藝術','光穿過一塊布','在作品照片裏找一組重複圖案，沿着拼接邊界看。它令你想起家裏的甚麼？','玻璃上的拼布從哪裏來？','街坊曬晾的被單','建築平面圖',0,'居民熟悉的布料成了公共藝術的素材。','你家附近有甚麼日常圖案值得留下？'],
 'V17-008':['歷史','一條懸空的線','觀察作品長邊與短邊的比例，想想這個地方以前有甚麼。','雕塑的比例和方向回應了甚麼？','舊機場跑道','列車車門的位置',0,'消失的跑道以比例與方向留在作品裏。','你會用甚麼形狀記錄一處已消失的地方？'],
 'V19-011':['公共藝術','石頭裏的倒影','先看輪廓，再找表面映出的環境。哪一處令你懷疑它的材質？','甚麼使傳統造型映出今日的車站？','粗糙的天然石面','拋光不鏽鋼',1,'鋼的反射讓旁邊的環境也走進了作品。','如果換成天然石，會少了哪一層意思？'],
 'V21-009':['公共藝術','行李的主人','從作品照片中認出一種行李或袋子的紋樣。想想誰曾帶着它出發。','這些物件跟紅磡有甚麼關係？','跨境旅程與離別的記憶','標記不同月台的票價',0,'日常行李喚回車站作為跨境總站的集體記憶。','哪件隨身物件最能代表你的旅程？'],
 'V17-002':['建築','腳下的第二個用途','比較資料裏的光伏地磚和一般鋪地。想像一塊地面可以同時做兩件事。','除了通行，地磚還有甚麼用途？','以腳步計算車費','利用陽光發電',1,'光伏地磚利用日照。只看表面不能判斷當下發電量。','城市裏還有哪些表面可以兼顧兩種需要？']
}
Object.assign(studio,{
 'V18-002':['視覺設計','藏在牆上的鑽石','看看深色磚面。銀亮的單元是甚麼形狀？退一步看整組排列。','鑽石圖形從哪裏來？','方磚的明暗排列','每片都是菱形',0,'方磚本身沒有變，排列和明暗對比讓站名有了形狀。','如果要為家附近的車站拼一個圖案，你會選甚麼？'],
 'V17-006':['公共藝術','古陶器留下的圓','找出波紋和蝴蝶周圍的圓形邊界。','浮雕的圓框呼應甚麼？','古代陶器的圈足','鬧鐘的刻度',0,'黃麗貞把陶器圈足化作當代作品的構圖。這件作品與出土文物的年代不同。','哪件日用品的形狀也值得留下？'],
 'V20-018':['公共藝術','時間疊在字裏','找一筆被另一層遮住的字，看看通勝書法與金屬色如何重疊。','作品留下不同圖層，有甚麼作用？','說明車站樓層','表達時間流逝',1,'Maria Lobo 以透明和重疊的書法紙層傳達時間。','你家還保留着哪一種印刷品？'],
 'V19-015':['建築','用不同感官讀地圖','從資料辨認凸起圖案。想想不依賴顏色時，線條如何傳達方向。','甚麼讓觸覺圖可以傳遞空間資訊？','凸起的線條','單靠色差',0,'凸起的線條提供觸覺資訊。設備名錄不保證今天的路徑連續可用。','還有哪些日常資訊只照顧一種感官？']
})
// Mock thresholds test filtering only. No travel times or fare estimates are assigned to real stations.
const bundles={
 '閘內順路':{minutes:5,fee:0,ids:['V18-002','V18-015','V18-001','V21-009']},
 '出閘深度探索':{minutes:15,fee:6,ids:['V17-001','V17-002','V17-008','V17-005','V17-006','V19-011','V19-015','V20-018']}
}
function startTrip(){
 let p={from:'鑽石山',to:'彩虹',via:'略過',minutes:15,budget:10,mode:'閘內順路',topic:'隨機',access:false,avoid:true,service:'正常示例',...read('setup5',{})}
 let stations=[...stationNames].sort((a,b)=>a.localeCompare(b,'zh-HK'))
 let select=(k,name,a)=>'<label>'+name+'<select id="'+k+'">'+choices(a,p[k])+'</select></label>'
 main.innerHTML='<div class=bar><small>01　/　探索手冊</small>'+A('trip','返回沿途選站')+'</div><h1>這一程，想留多久？</h1><p>12 堂行程示範課，時間及車費均為測試值。只想看沿途故事，可返回選站。</p><section class=setup><div>'+
 select('mode','探索模式',Object.keys(bundles))+select('minutes','額外時間（分鐘）',[0,1,5,15,30,60,90])+select('from','出發站',stations)+select('to','原定目的地',['未定',...stations])+select('via','已知途經站',['略過',...stations])+select('topic','文化興趣',['隨機','建築','視覺設計','歷史','公共藝術'])+
 '<label><input id=access type=checkbox> 全程無梯級</label><label><input id=avoid type=checkbox> 跳過已收藏站</label><section id=fee>'+select('fare','票種（示範）',['成人八達通','其他票種'])+select('budget','額外預算上限（港元）',[0,5,10,20,50])+'<label><input type=checkbox id=consent> 同意模擬出閘、原路返回及下列額外費用</label></section><details><summary>模擬異常狀況</summary>'+select('service','測試條件',['正常示例','營運受阻','出入口封閉','車費未知','升降機停用','無梯級路徑不明','作品移位','作品暫停展出','資料逾時'])+'</details></div><aside id=status aria-live=polite></aside></section>'
 for(let k of ['avoid','access'])$('#'+k).checked=p[k]
 function refresh(e){
 if(e?.target.id!=='consent')$('#consent').checked=false
 for(let el of document.querySelectorAll('.setup select,.setup input:not(#consent)'))p[el.id]=el.type==='checkbox'?el.checked:el.value
 put('setup5',p)
 let deep=p.mode==='出閘深度探索',b=bundles[p.mode],stops=[p.from,p.via,p.to].filter(n=>atlas[n])
 $('#fee').hidden=!deep
 let pool=b.ids.filter(id=>{let r=catalog[id];return eligible(r)&&(deep&&p.to==='未定'||stops.includes(r.n))&&(!p.avoid||!savedStation(r.n))&&(p.topic==='隨機'||p.topic===studio[id][0])})
 let ns=[...new Set(pool.map(id=>catalog[id].n))]
 let error=p.service!=='正常示例'?p.service+'，暫停本次示範。可改讀歷史記錄。':restricted.includes(p.from)||restricted.includes(p.to)||restricted.includes(p.via)?'包含限制站，請改用圖鑑閱讀。':!deep&&p.to==='未定'?'順路模式需要原定目的地。':stops.length!==new Set(stops).size?'請選擇不同車站。':+p.minutes<b.minutes?'額外時間不足，維持原行程。':deep&&p.fare==='其他票種'?'此票種沒有已知差額，請轉用數碼課堂。':deep&&p.budget<b.fee?'差額超出預算，不作抽取。':deep&&!$('#consent').checked?'請先確認示範費用，亦可改為數碼閱讀。':!pool.length?'沒有符合條件的教材。更改興趣、已選車站或允許重溫。':''
 $('#status').innerHTML='<small>示範條件　/　非實際車程</small><h2>'+(error?'未能抽取':ns.length+' 站符合')+'</h2><p>'+ (deep?(p.fare==='其他票種'||p.service==='車費未知'?'車費差額未知。':'成人八達通測試例，原程 $12，出閘後 $18，差額 HK$6。額外 15 分鐘。'):'額外 5 分鐘，模擬費用不變。只抽你列明的站，不假定轉乘路徑。')+'</p><p>'+(error||(deep?'包含延伸對讀及社區反思。':'一個站內細節，一個設計問題。'))+'</p>'+(!error?B('startDraw',ns.length===1?'揭曉唯一符合的站':'抽一個示範站','cta'):'')+actions(A('library','自行選課'),A('home','結束'))+(p.access?'<p>已要求全程無梯級。'+(p.service==='正常示例'?'本次測試假設全段可用，實際狀況未知。':'目前無法確認連續路徑，停止抽取。')+'</p>':'')+'<details><summary>候選與排除規則</summary><p>閘內、出閘採用兩組獨立測試資料。出閘未定目的地時從深度組抽取。正常示例假設全段無梯級；狀態不明即停止。特殊站、未完成示範設計的課堂及不符條件的站均排除。真實候選 0 站。</p></details>'
 if(error){
  $('#status').insertAdjacentHTML('beforeend',B('exampleRoute',deep?'試用顯徑的深度行程':'試用鑽石山至彩虹的順路行程','ticket'))
  $('#exampleRoute').onclick=()=>{
   Object.entries({from:deep?'大圍':'鑽石山',to:deep?'顯徑':'彩虹',via:'略過',minutes:15,topic:'隨機',service:'正常示例',fare:'成人八達通',budget:10}).forEach(([k,v])=>$('#'+k).value=v)
   $('#avoid').checked=false;refresh()
   $(deep?'#consent':'#startDraw').focus()
  }
  $('#status').insertAdjacentHTML('afterbegin',B('readStops','用這些站抽數碼故事 →','ticket'))
  $('#readStops').onclick=()=>{put('routeChoice',{from:p.from,to:p.to==='未定'?(p.from==='彩虹'?'鑽石山':'彩虹'):p.to,via:p.via,topic:'全部',avoid:p.avoid});location.hash='trip'}
  if(p.to==='未定')$('#readStops').remove()
 }
 if(error)$('#status').insertAdjacentHTML('beforeend','<h3>直接看所選站的相片</h3><em>只供數碼閱讀，毋須出行。</em>'+[...new Set(stops)].flatMap(n=>atlas[n].lessons.map(id=>A('read-'+id,n+'　／　'+esc(assignments[id].title)+' →','item'))).join(''))
 if(!error)$('#startDraw').onclick=()=>{let n=ns[Math.floor(Math.random()*ns.length)],ids=pool.filter(id=>catalog[id].n===n)
 if(read('session5',null)&&!confirm('要以新探索取代上次未完成的旅程嗎？'))return
 if(put('session5',{id:ids[Math.floor(Math.random()*ids.length)],deep,step:0,obs:'',meaning:'',reply:null,config:p}))location.hash='explore'}
 }
 $('.setup').onchange=refresh;refresh()
}
function mission(){
 let s=read('session5',null)
 if(!s||!studio[s.id])return startTrip()
 let r=catalog[s.id],q=studio[s.id],cen=s.id===central
 const task=studyFor(r)
 const save=()=>put('session5',s)
 const go=step=>{s.step=step;save();mission()}
 let other=catalog[({'V18-002':'V18-001','V17-006':'V17-005','V20-018':'V17-001','V19-015':'V18-015','V18-015':'V18-001','V18-001':'V18-015','V17-005':'V17-006','V17-001':'V21-009','V21-009':'V17-001','V17-008':'V21-009','V19-011':'V17-001','V17-002':'V17-001'})[s.id]]
 let source=r.url.map((u,i)=>ext(u,'原始資料 '+(i+1))).join(' ')
 const chapter=(title,body,next)=>{document.body.className=s.step>=3?'light':''
 main.innerHTML='<article class="mission '+(s.step===3?'missionStudy':'')+'"><div class=bar>'+ (s.step?B('prev','← 上一步'):A('demo','更改設定'))+'<small>螢幕模擬　/　'+(s.deep?'深度':'順路')+'</small></div><h1>'+title+'</h1>'+body+(next?actions(B('next',next,'cta')):'')+actions(A('demo','更改條件'),A('read-'+r.id,'轉數碼閱讀'),A('home','稍後繼續'),B('endNow','跳過本次'))+'</article>'
 $('#endNow').onclick=()=>{if(!s.obs&&!s.meaning||confirm('放棄這次探索及未收藏的筆記？')){localStorage.removeItem('session5');location.hash='home'}}
 if($('#prev'))$('#prev').onclick=()=>go(s.step-1)
 if($('#next'))$('#next').onclick=()=>go(s.step+1)
 scrollTo(0,0);main.focus({preventScroll:true})}
 if(s.step===0){
 chapter('門後是哪一站？','<button aria-label="打開盲盒" class="door typebox"><span>'+r.n+'</span><span class=panel>哪</span><span class="panel right">站</span></button>','打開盲盒')
 $('.door').onclick=$('#next').onclick=()=>{if($('.door').disabled)return;$('.door').disabled=$('#next').disabled=true;$('.door').classList.add('open');timer=setTimeout(()=>go(1),read('pref1',false)||matchMedia('(prefers-reduced-motion: reduce)').matches?0:710)}}
 if(s.step===1)chapter(r.n+'站','<small class=resultline>'+r.en+'　/　'+r.lines+'</small><small>'+q[0]+'</small>'+plate(r,'',task.steps[0].pic)+'<h2>'+esc(lessonName(r))+'</h2><p>'+esc(essays[r.id][1])+'</p><p>約 60 秒微課堂　·　'+(s.deep?'延伸思考':'入門觀察')+'</p><p>'+(s.deep?'模擬額外 15 分鐘、HK$6。':'模擬額外 5 分鐘，費用不變。')+'實際時間、費用及通行未核實。</p>','查看探索指南')
 if(s.step===2)chapter('這一站的設計','<small>'+r.n+'　/　'+r.lines+'</small>'+plate(r)+'<p>'+esc(r.story)+'</p><details><summary>研究位置及通行限制</summary>'+esc(r.location)+'。未經實地核實，這是螢幕閱讀練習，毋須出行。</details>','看圖解讀')
 if(s.step===3){
  chapter(esc(lessonName(r)),photoEssay(r)+'<label for=obs>我留意到的細節</label><textarea id=obs rows=2 maxlength=420 placeholder="可以稍後再寫"></textarea>','延伸閱讀')
  connectPhotos(r)
  installStudio(r)
  $('#obs').value=s.obs||''
  $('#obs').oninput=e=>{s.obs=e.target.value;save()}
 }
 if(s.step===4)chapter(r.n+'　/　'+q[0],'<small>設計與生活</small><h2>'+esc(r.question)+'</h2><p>'+esc(r.answer)+'</p>'+plate(r)+'<p>'+esc(task.link)+'</p>'+(s.obs?'<blockquote class=memo>'+esc(s.obs)+'</blockquote>':'')+(s.deep?'<h3>延伸對讀　/　'+other.n+' · '+esc(lessonName(other))+'</h3>'+plate(other)+'<p>'+esc(other.story)+'</p><p>比較兩個設計，你會把哪一個細節帶回自己的社區？</p>':'')+'<details><summary>研究來源與延伸閱讀</summary>'+r.id+'　/　V75　'+source+(s.deep?studyRefs(other):'')+'</details>','試試自己的理解')
 if(s.step===5){
 chapter(q[3],'<div class=quiz>'+B('a0',q[4])+B('a1',q[5])+'</div><p role=status id=reply></p><h3>'+q[8]+'</h3>'+(!s.obs.trim()?'<textarea id=extra maxlength=420 placeholder="補上一項觀察"></textarea>':'')+(s.deep?'<textarea id=connection maxlength=400 placeholder="兩個設計的相同或不同之處">'+esc(s.connection||'')+'</textarea>':'')+'<textarea id=meaning maxlength=600 placeholder="我的理解與感受">'+esc(s.meaning)+'</textarea><p role=status id=notice></p>','完成探索')
 function check(i){for(let j=0;j<2;j++)$('#a'+j).setAttribute('aria-pressed',i===j);s.reply=i;save();$('#reply').textContent=(i===q[6]?'你找到了關鍵。':'再想一想。')+q[7]}
 for(let i=0;i<2;i++)$('#a'+i).onclick=()=>check(i)
 if(s.reply!==null)check(s.reply)
 if($('#extra'))$('#extra').oninput=e=>{s.obs=e.target.value;save()}
 if(s.deep)$('#connection').oninput=e=>{s.connection=e.target.value;save()}
 $('#meaning').oninput=e=>{s.meaning=e.target.value;save()}
 $('#next').onclick=()=>{if(s.deep&&!s.connection?.trim()){$('#notice').textContent='試寫下一個對照的發現。';return}if(!s.obs.trim()||!s.meaning.trim()||s.reply===null){$('#notice').textContent='請再確認答案，並留下觀察和理解。進度已暫存。';return}go(6)}}
 if(s.step===6){
 chapter('這一站，你看見了甚麼？','<small>'+r.n+'　/　'+q[1]+'</small><h3>我留意到</h3><p class=memo>'+esc(s.obs)+'</p><h3>我理解到</h3><p class=memo>'+esc(s.meaning)+(s.deep?'<br>'+esc(s.connection):'')+'</p><p>'+q[7]+'</p>'+plate(r)+source+'<p>保存在本機。只記錄模擬學習，不計實地到訪。</p>',notes[s.id]?'更新這站的收藏':'收藏這站的發現')
 $('#next').onclick=()=>{let updated={...notes,[s.id]:{obs:s.obs,text:s.meaning+(s.deep?'\n對讀：'+s.connection:''),date:new Date().toLocaleDateString('zh-HK'),kind:'模擬探索',seenCount:task.steps.length,picked:s.picked,opened:true,lesson:q[7]+(s.deep?' 對讀 '+other.n+' · '+other.title+' '+other.url[0]:''),element:task.seen}}
 if(put('private75',updated)){notes=updated;localStorage.removeItem('session5');location.hash='saved'}}}
}
const sourcePlate='https://commons.wikimedia.org/wiki/File:Central_Station_Tsuen_Wan_Line_platforms_2024_06_part3.jpg'
