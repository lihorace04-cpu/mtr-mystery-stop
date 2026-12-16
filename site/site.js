const $=s=>document.querySelector(s), main=$('main')
const photos=['old','new','pillar'],titles=['等車的人','紅牆對面的顯示屏','紅色柱身，藍色路綫']
const A=(p,t,c='link')=>'<a href="#'+p+'" class="'+c+'">'+t+'</a>', C=(p,t)=>A(p,t,'cta'), B=(id,t,c='link')=>'<button id="'+id+'" class="'+c+'">'+t+'</button>'
const ext=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+' ↗</a>'
const img=(i,c='')=>'<img loading="lazy" decoding="async" class="'+c+'" src="'+photos[i]+'.webp" alt="'+titles[i]+'">'
const credit=i=>i?'Qwer132477　/　CC BY 4.0':'Hokachung　/　CC BY 3.0'
const date=i=>i?'2024.06.30':'2014.01.09'
const source=i=>'https://commons.wikimedia.org/wiki/File:'+(i?'Central_Station_Island_Line_platforms_2024_06_part'+(i===1?4:1)+'.jpg':'MTR_CEN_(24).JPG')
const gov='https://www.info.gov.hk/gia/general/201501/07/P201501070939.htm',eng='https://www.hkengineer.org.hk/issue/vol40-jan2012/cover_story/',art='https://www.mtr.com.hk/ch/customer/community/art_archi_ket_blooming.html'
let slide=0,hint=false,timer,note='',draft='',page,trip=5
try{note=localStorage.getItem('central-v2')||''}catch{}
const topbar=(p,t)=>'<div class=bar>'+A(p,'← 返回','')+'<b>'+t+'</b></div>'
const actions=(...buttons)=>'<div class=actions>'+buttons.join('')+'</div>'
function door(open){
 main.innerHTML='<div class=bar><small>MYSTERY STOP　/　01</small>'+(open?'數碼課堂 · 約 1 分鐘':'數碼盲盒 · 限定一課')+'</div><button class="door '+(open?'open':'')+'" aria-label="'+(open?'開始觀察':'打開盲盒')+'">'+img(1,'cover')+'<div class=shade></div><div class=station><h1>中環</h1><b>CENTRAL</b></div><div class=panel>哪</div><div class="panel right">站</div></button><section class=row>'+(open?'<h1>上環以後</h1><p>同一個月台，相隔十年。<br>兩張相裏，列車的終點一樣嗎？</p>'+C('old','開始觀察'):'<div><h1>門後，藏着十年。</h1>一個月台，兩張相。你認得這個站嗎？</div>'+actions(B('unlock','打開盲盒','cta'),A('library','改從 98 站抽課')))+'</section>'
 $('.door').onclick=()=>{if(open){location.hash='old';return}if($('.door').disabled)return;$('.door').disabled=$('#unlock').disabled=true;$('.door').classList.add('open');timer=setTimeout(()=>location.hash='reveal',read('pref1',false)||matchMedia('(prefers-reduced-motion:reduce)').matches?0:710)}
 if(!open)$('#unlock').onclick=$('.door').onclick
}
function seek(i){
 let k=photos[i],text=i?'十年後，再看一次。':'這班車，開到哪裏？'
 main.innerHTML=topbar(i?'old':'reveal','中環　/　觀察 0'+(i+1))+'<div class=pair><div class=wide><button class="scene '+k+'" aria-label="切換方向牌近照">'+img(i)+(hint?'<i></i>':'')+'</button><em>'+credit(i)+'　/　中環站</em></div><div><small>'+date(i)+'</small><h1>'+text+'</h1><p>'+(i?'顯示屏上的終點改為堅尼地城。港島綫向西延伸後，上環成了途中一站，方向資訊也跟着改變。':'方向牌寫着「往上環」。這張相拍於港島綫西延之前，當時上環仍是西端總站。')+'</p><div aria-live=polite id=feedback></div>'+B('zoom',hint?'收起近照':'放大方向資訊','link hot')+(hint?'<div class="detail hint '+k+'"></div><em>'+(i?'顯示屏最底一行寫着 Kennedy Town。':'方向牌上寫着「往上環」。')+'</em>':'')+actions(C(i?'compare':'new',i?'對照兩張相':'看十年後的相'),A('story','直接看故事'))+'</div></div>'
 $('#zoom').onclick=()=>{hint=!hint;seek(i);$('#zoom').focus()}
 $('.scene').onclick=$('#zoom').onclick
}
let returnTo='',recentLens='全部',lastMapStation='',returnScroll=0
function render(){
 const target=location.hash.slice(1)||'home'
 if(/^(read|station)-/.test(target)&&['network','library','saved','home','newphotos','photos'].includes(page)){returnTo=page;returnScroll=scrollY}
 const returning=target===returnTo&&/^(read|station)-/.test(page)

 clearTimeout(timer);applyPrefs();page=location.hash.slice(1)||'home';hint=read('pref3',false);main.onchange=null
 document.body.className=['story','apple','compare','edit','trip','sources'].includes(page)?'light':''
 shell()
 let show=t=>main.innerHTML=t,article=t=>show('<article>'+t+'</article>')
 let r=catalog[page.split('-').slice(1).join('-')]
 if(r&&page.startsWith('station-')){detail(r);scrollTo(0,0);main.focus({preventScroll:true});return}
 if(r&&/^(read|blind)-/.test(page)){reading(r,page.startsWith('blind'));scrollTo(0,0);main.focus({preventScroll:true});return}
 switch(page){
 case 'photos':archivePhotos();break
 case 'newphotos':filters=['','','','','','','新增實拍'];listView();break
 case 'library':listView();break
 case 'about':about();break
 case 'profile':profile();break
 case 'zine':case 'saved':collection();break
 case 'box':case 'reveal':door(page==='reveal');break
 case 'old':case 'new':seek(+(page==='new'));break
 case 'explore':mission();break
 case 'discover':startTrip();break
 case 'draw':departure();break
 case 'trip':routeForm();break
 case 'route-draw':routeReveal();break
 case 'demo':startTrip();break
 case 'network':listView(true);break
 case 'preferences':preferences();break
 case 'album':show('<h1>相片圖鑑</h1><div class=album>'+photos.map((v,i)=>A(v,img(i)+'<small>'+date(i)+'</small><h3>'+titles[i]+'　→</h3>','')).join('')+'</div>'+A('compare','並排看兩個年代'));break
 case 'pillar':show(topbar('album','相片圖鑑')+'<div class=pair><div>'+img(2)+'<em>'+credit(2)+'</em></div><div><h1>柱上有甚麼？</h1>看左邊的站名柱，再看右上的路綫圖。<details><summary>揭曉</summary>中環站，港島綫。</details>'+actions(C('old','看十年前的中環站'))+'</div></div>');break
 case 'compare':show(topbar('new','中環　/　對照')+'<h1>上環還在。</h1>兩張相都拍於中環站四號月台。<div class=pair>'+['2014　上環','2024　堅尼地城'].map((v,i)=>'<div><div class="detail '+photos[i]+'"></div><h3>'+v+'</h3><em>'+credit(i)+'</em></div>').join('')+'</div><div class=row><h3>一個總站，怎樣變成沿途的一站？</h3>'+C('story','讀路綫背後的故事')+'</div>');break
 case 'story':show(topbar('compare','中環　/　故事')+'<div class=pair><div>'+img(0)+'<em>'+credit(0)+'</em></div><div><small>西區　/　2014.12.28</small><h1>為誰轉了個彎？</h1><p>港島綫西延通車那天，上環成了中途站。從中環上車的人，可以一直坐到堅尼地城。</p><p>早期規劃預留了沿北岸延伸的空間。後來，西區有更多人住在離海較遠的地方。為了接近這些街坊，工程團隊把走綫往南移。</p>列車轉彎要有足夠空間，連新舊路軌接駁的位置，也要移近上環站。'+actions(C('apple','看看新總站的街坊'),ext(eng,'工程記錄'))+'</div></div>');break
 case 'apple':article(topbar('story','堅尼地城　/　公共藝術')+'<h1>誰的手，托起這個蘋果？</h1>'+ext(art,'看劉羽祺、劉功華的《城果》')+'<p>堅尼地城站大堂有半個不銹鋼蘋果。仔細看，果皮上那隻大手，是街坊一個個手印拼成的。</p><p>果實裏的種子，是區內年輕人的剪影，代表着堅尼地城的將來。拋光的果皮，還會映出路過的人。</p><h3>十年後，你希望別人還能看見今天的哪個細節？</h3>'+actions(C('edit','留下我的發現'),A('home','先回首頁')));break
 case 'edit':article(topbar('apple','中環　/　上環以後')+'<h1>你想記住哪一幕？</h1><p>選一句作起點，或寫下自己的發現。</p>'+B('sign','一塊方向牌')+'　'+B('hand','街坊的手印')+'<textarea maxlength="600" rows="5" aria-label="私人手記" placeholder="我發現……"></textarea><em>私人手記只保存在此瀏覽器，重新收藏會更新原文。</em>'+actions(B('save','儲存收藏','cta'))+'<p role=status></p>')
 let field=$('textarea');field.value=draft||read('featureDraft75','')||note;field.oninput=()=>put('featureDraft75',draft=field.value)
 $('#sign').onclick=()=>field.value=draft='一塊方向牌，原來跟街坊住在哪裏有關。下次我想看看，家附近的站口朝向哪裏。'
 $('#hand').onclick=()=>field.value=draft='我想留住街坊每天經過的身影，就像《城果》的倒影，每一刻都不同。'
 $('#save').onclick=()=>{let v=field.value.trim();if(!v)return $('[role=status]').textContent='請先寫下或選擇一句發現。';try{localStorage.setItem('central-v2',v);note=v;draft='';localStorage.removeItem('featureDraft75');location.hash='saved'}catch{$('[role=status]').textContent='無法儲存，請複製手記保留。'}};break
 case 'sources':article('<h1>資料與影像出處</h1><p>V75　／　98 站 · 102 課。每堂課的證據記錄可在站頁展開。「相片探索」使用對應的歷史實拍。顯徑的光伏地磚課提供原理示意及港鐵原照連結。歷史及工程課在圖說交代照片所見，在設計故事中引述文獻。影像館另收車站環境照。作品權利與攝影授權分開處理，僅供本機研究。卡片以版面裁切顯示，點開可看全圖。攝影作者、授權及原始檔案頁見每張照片下方，照片沿用其各自授權。補充環境照片不改變 V75 的分級。</p>'+A('photos','逐張查看照片與出處')+'<br>'+ext('https://data.gov.hk/en-data/dataset/mtr-data-routes-fares-barrier-free-facilities','車站英文名稱和站序 · MTR')+'<br>'+ext(sourcePlate,'中環站荃灣綫 · Qwer132477 CC BY 4.0')+'<br>'+photos.map((v,i)=>ext(source(i),titles[i]+'　'+credit(i))+'<br>').join('')+'<p>Wikimedia Commons 實拍，轉為 WebP、縮放及局部取景，部分疊加文字。'+ext('https://creativecommons.org/licenses/by/3.0/','CC BY 3.0')+'　'+ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</p>'+ext(gov,'政府公報・西延通車')+'<br>'+ext(eng,'香港工程師學會・西港島綫')+'<br>'+ext(art,'港鐵・城果')+'<p>V18-015、V19-004、V19-001　歷史相片只反映當日情況。上環改建前後圖仍待補證。獨立學習試作，未經實地及發布驗收。</p>'+A('home','回首頁'));break
 default:front()
 }
 scrollTo(0,returning?returnScroll:0);main.focus({preventScroll:true})
}
const all=Object.values(catalog), central='V18-015'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{alert('無法儲存，請檢查瀏覽器儲存設定。');return false}}
let notes=read('private75',{}),z=read('zine75',{ids:[],title:'三站之間',thought:''}),filters=['','','',''],drawn=''
const tracks=['全部主題','A 建築與識別','B 歷史與文物','C 公共藝術']
const label=r=>r.track.split('+').map(x=>tracks['ABC'.indexOf(x)+1].slice(2)).join('・')
const lineList=[...new Set(all.flatMap(r=>r.lines.split('、')))]
function reading(r,blind){
 if(!blind)put('resume75',r.id)
 if(blind){
 main.innerHTML=topbar('library','數碼盲盒　/　案頭試讀')+'<button class="door typebox"><span>第 '+(all.indexOf(r)+1)+' 課</span><span class=panel>哪</span><span class="panel right">站</span></button>'+actions(B('unlock','打開盲盒','cta'))
 $('.door').onclick=$('#unlock').onclick=()=>{if($('.door').disabled)return;$('.door').disabled=$('#unlock').disabled=true;$('.door').classList.add('open');$('.typebox span').textContent=r.n;timer=setTimeout(()=>location.hash='read-'+r.id,read('pref1',false)||matchMedia('(prefers-reduced-motion: reduce)').matches?0:710)};return}
 document.body.className='light';fieldLesson(r)
}
function collection(){
 const entries={...notes};if(note)entries.feature={text:note,lesson:'2014 年港島綫西延後，上環從總站變成中途站。',obs:'中環站兩個年代的方向標示'}
 const row=id=>catalog[id==='feature'?central:id]
 const ref=id=>id==='feature'?gov:row(id).url[0]
 const keys=Object.keys(entries).filter(id=>row(id))
 z.ids=z.ids.filter((id,i,ids)=>keys.includes(id)&&ids.findIndex(k=>keys.includes(k)&&row(k).n===row(id).n)===i).slice(0,3)
 const names=()=>z.ids.map(id=>row(id).n)
 function paint(){
 let count=new Set(keys.map(id=>row(id).n)).size
 main.innerHTML='<div class=row><h1>我的文化車票</h1>'+A('trip','再次探索')+'</div><small>已收藏　/　'+count+' 站　·　'+keys.length+' 張車票</small>　'+A('network','回到文化地圖 →')+shelf(keys.map(row))+'<p>從三個不同車站各選一篇，組成你的 City Zine。只保存在此瀏覽器。</p>'+actions(B('make','編輯小誌　'+z.ids.length+' / 3','cta'),B('export','匯出私人文字'))+(keys.length?'':actions(C('trip','開始探索')))+keys.map(id=>ticketEntry(id,row(id),entries[id],ref(id))).join('')+'<p id=reason role=status></p>'
 if(!keys.length){
  $('.shelf').outerHTML='<section class=firstIssue><div><small>第一張車票　/　01</small><h2>你想帶走哪一站？</h2><p>讀完一個故事，按「收藏這堂課」，就會收到一張文化車票。集齊三個不同車站，便能編成自己的香港小誌。</p>'+A('draw','抽一個未知車站 →','cta')+'</div>'+card('油塘')+'</section>'
  $('#make').parentElement.hidden=true
  $('.firstIssue').nextElementSibling.hidden=true
  main.insertAdjacentHTML('beforeend','<h2>從一個細節開始</h2><div class=cards>'+['調景嶺','何文田','油麻地'].map(card).join('')+'</div>')
 }
 if(count){
  const progress=count===1?'第一張車票已收藏':count===2?'再收藏一站，就能編小誌':'三站已齊'
  const next=count>=3?A('zine','編輯我的小誌','ticket'):A('draw','更多車站故事','ticket')
  $('.shelf').insertAdjacentHTML('beforebegin','<div class="zineStep"><b>'+progress+'</b>'+next+'</div>')
 }
 filterShelf();ticketIndex();const drafts=all.filter(r=>read('draft-'+r.id,null))
 if(drafts.length)main.insertAdjacentHTML('beforeend','<h2>繼續草稿</h2>'+drafts.map(r=>A('read-'+r.id,r.n+'　/　'+esc(r.title),'item')).join(''))
 if(read('featureDraft75',''))main.insertAdjacentHTML('beforeend',A('edit','繼續中環特輯草稿'))
 if(count>=3&&!z.ids.length){
 $('#make').insertAdjacentHTML('afterend',B('autoThree','選三站試編小誌'))
 $('#autoThree').onclick=()=>{for(let id of keys.slice().reverse())if(!names().includes(row(id).n)&&z.ids.length<3)z.ids.push(id);put('zine75',z);location.hash='zine'}
 }
 $('#make').onclick=()=>location.hash='zine'
 $('#export').disabled=!keys.length;$('#export').onclick=()=>download(keys.map(id=>row(id).n+' / '+row(id).id+'　V75　'+(id==='feature'?gov+' '+eng+' '+art:row(id).url.join(' '))+'　私人數碼手記\n'+entries[id].obs+'\n'+entries[id].text).join('\n\n'))
 for(let id of keys){
 $('#add'+id).onclick=()=>{if(z.ids.includes(id))z.ids=z.ids.filter(v=>v!==id);else if(names().includes(row(id).n)||z.ids.length>=3){alert('每站只選一篇，最多三站。請先移出其他手記。');return}else z.ids.push(id);put('zine75',z);const y=scrollY;paint();scrollTo(0,y);$('#add'+id).focus({preventScroll:true})}
 $('#del'+id).onclick=()=>{let d=$('dialog');d.querySelector('p').textContent='刪除這篇手記及相關小誌引用？其他篇章會保留。';d.returnValue='';d.showModal();d.onclose=()=>{if(d.returnValue!=='yes')return;if(id==='feature'){note=draft='';localStorage.removeItem('featureDraft75');localStorage.removeItem('central-v2')}else{delete notes[id];localStorage.removeItem('draft-'+id);put('private75',notes)}z.ids=z.ids.filter(v=>v!==id);put('zine75',z);render()}}
 }
 }
 function book(){
  if(!z.customTitle&&['三站之間','Between Three Stops'].includes(z.title))z.title=read('mtr-language','zh-HK')==='en'?'Between Three Stops':'三站之間'
  document.body.className='light'
  const remaining=3-z.ids.length
  const available=keys.filter(id=>!names().includes(row(id).n))
  const coverId=z.ids[z.cover]||z.ids[0]
  z.cover=Math.max(0,z.ids.indexOf(coverId))
  const slots=Array.from({length:3},(_,index)=>{
   const id=z.ids[index]
   if(!id)return '<div class="emptySlot">'+(index+1)+' / 3</div>'
   const r=row(id)
   return '<div class="chosenSlot" style="--stripe:'+lineInk(r)+'"><img alt="" src="'+photoURL(r)+'"><b>'+r.n+'</b><div>'+
    (index?B('up'+index,'↑ 上移'):'')+B('cut'+index,'移出')+'</div></div>'
  }).join('')
  const picker=remaining?'<div class="zPick">'+available.map(id=>{
   const r=row(id)
   return '<button data-select-note="'+id+'"><img src="'+photoURL(r)+'" alt=""><span>'+r.n+'</span> ＋</button>'
  }).join('')+'</div>':''
  const prompt=remaining?(available.length?'選擇三個不同車站':'收藏更多車站，完成三站小誌。'):'三站已齊，可以預覽。'
  main.innerHTML='<article class="issueEdit">'+topbar('saved','CITY ZINE　/　私人草稿')+
   '<h1 class="memo">'+esc(z.title)+'</h1><p>'+prompt+'</p><div class="zSlots">'+slots+'</div>'+picker+
   (remaining?actions(A('library','探索車站'),A('saved','文化收藏館')):'')+
   '<div class="zDesk"><div><input id=name maxlength=40 aria-label="小誌題名" value="'+esc(z.title)+'">'+
   '<label for="compareNote">跨站對讀</label><textarea rows="5" id=compareNote maxlength=500 placeholder="三個站，有甚麼相同與不同？">'+esc(z.thought)+'</textarea></div></div>'+
   actions(A('saved','選擇手記'),remaining?'':B('preview','預覽小誌','cta'))+
   '<div id="zChapters">'+z.ids.map((id,i)=>issueChapter(id,row(id),entries[id],i,ref(id))).join('')+'</div></article>'
  function rearrange(){
   z.cover=Math.max(0,z.ids.indexOf(coverId))
   put('zine75',z)
   book()
  }
  document.querySelectorAll('[data-select-note]').forEach(button=>button.onclick=()=>{
   z.ids.push(button.dataset.selectNote)
   rearrange()
  })
  z.ids.forEach((id,i)=>{
   if(i)$('#up'+i).onclick=()=>{z.ids.splice(i-1,0,...z.ids.splice(i,1));rearrange()}
   $('#cut'+i).onclick=()=>{z.ids.splice(i,1);rearrange()}
  })
  $('#name').oninput=()=>{
   z.customTitle=!!$('#name').value.trim()
   z.title=$('#name').value.trim()||'三站之間'
   $('h1').textContent=z.title
   put('zine75',z)
  }
  $('#compareNote').oninput=e=>{z.thought=e.target.value;put('zine75',z)}
  configureBook(row)
  $('.zDesk').append($('#coverSample'))
  $('#coverChoice').disabled=!z.ids.length
  if(!remaining)$('#preview').onclick=()=>{
   const chapters=z.ids.map(id=>[row(id).n,entries[id].date,entries[id].lesson||row(id).story,entries[id].obs,entries[id].text,ref(id)].filter(Boolean).join('\n'))
   bindIssue(row,book,[z.title,...chapters,z.thought].join('\n\n'))
  }
 }
 if(page==='zine')book();else paint()
}
function download(text){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));a.download='站間-私人手記.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

window.onhashchange=render;render()
const publicSite='https://lihorace04-cpu.github.io/mtr-mystery-stop/'
const offlineSupported=location.protocol!=='file:'&&'serviceWorker' in navigator&&isSecureContext
if(offlineSupported){
 navigator.serviceWorker.register('./sw.js').catch(()=>{})
}
let savingPack=false
async function storePhotos(button,status){
 if(savingPack)return
 savingPack=true
 button.disabled=true
 try{
  if(!navigator.serviceWorker.controller)throw Error('waiting')
  const response=await fetch('offline.json')
  if(!response.ok)throw Error('list')
  const paths=await response.json()
  let done=0
  status.textContent='0 / '+paths.length
  async function worker(){
   while(queue.length){
    const path=queue.shift()
    const resource=await fetch(path)
    if(!resource.ok||!(await caches.match(path)))throw Error('storage')
    status.textContent=(++done)+' / '+paths.length
   }
  }
  const queue=[...paths]
  await Promise.allSettled(Array.from({length:4},worker))
  if(done!==paths.length)throw Error('incomplete')
  status.textContent='離線相片與地圖已備妥'
 }catch{
  status.textContent='請檢查網絡及剩餘空間，重新整理後再試。'
 }finally{
  savingPack=false
  button.disabled=false
 }
}
function publishingTools(){
 const profile=document.body.dataset.page==='profile'
 const preferences=document.body.dataset.page==='preferences'
 const lesson=document.querySelector('.lessonNav')
 if(profile||lesson){
  const button=document.createElement('button')
  button.className='inkTool'
  button.textContent=lesson?'分享這堂課':'分享站間'
  const url=publicSite+(lesson?location.hash:'')
  button.onclick=async()=>{
   try{
    if(navigator.share)await navigator.share({title:document.title,url})
    else{
     await navigator.clipboard.writeText(url)
     button.textContent='連結已複製'
    }
   }catch(error){
    if(error.name!=='AbortError')window.prompt('URL',url)
   }
  }
  if(lesson)lesson.append(button)
  else document.querySelector('.stats').after(button)
 }
 if(preferences&&offlineSupported){
  const section=document.createElement('section')
  section.innerHTML='<h2>離線閱讀</h2><p>下載 215 張照片、特輯及香港街道圖，約 62 MB。瀏覽器可在空間不足時移除快取。</p><button class="ticket">下載離線資料</button><p role="status"></p>'
  main.querySelector('article').append(section)
  const button=section.querySelector('button')
  button.onclick=()=>storePhotos(button,section.querySelector('[role=status]'))
 }
}
window.addEventListener('hashchange',publishingTools)
publishingTools()
