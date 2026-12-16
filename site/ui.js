// Presentation layer for the V75 catalogue

const featured=['油麻地','何文田','宋皇臺','顯徑','太古','紅磡','屯門','堅尼地城','大埔墟','油塘','啟德','元朗','金鐘','上水','青衣','黃竹坑','旺角東','海洋公園','南昌','杏花邨','鑽石山','中環','彩虹']
const stationNames=Object.keys(atlas).sort((a,b)=>featured.indexOf(b)>=0?(featured.indexOf(a)<0?1:featured.indexOf(a)-featured.indexOf(b)):featured.includes(a)?-1:0)
const symbols={
 home:'M3 11L12 3L21 11V21H15V14H9V21H3Z',
 library:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM9 9a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
 saved:'M12 21L3 12C-2 4 7 0 12 7C17 0 26 4 21 12Z',
 profile:'M7 7a5 5 0 1 0 10 0a5 5 0 1 0-10 0M3 22a9 8 0 0 1 18 0',
 box:'M2 7L12 2L22 7V17L12 22L2 17ZM2 7L12 12L22 7M12 12V22M7 5L17 10',
 book:'M12 6Q8 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q16 2 12 6V21',
 map:'M2 5L9 2L15 6L22 3V19L15 22L9 18L2 21ZM9 2V18M15 6V22',
 star:'M12 2V22M2 12H22M5 5L19 19M5 19L19 5'
}
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[key]+'"/></svg>'}
function shell(){
 const current=page==='network'?'network':page==='home'?'home':/saved|zine/.test(page)?'saved':/profile|about|preferences|sources/.test(page)?'profile':'library'
 const links=(phone)=>['home','library','network','saved','profile'].map((key,i)=>A(key,icon(i===2?'map':key)+['首頁',phone?'探索':'探索車站',phone?'地圖':'文化地圖',phone?'收藏':'收藏館','我的'][i],current===key?'active':'')).join('')
 $('header').innerHTML=A('home','<img class=portal src="mystery-stop.svg" alt=""><strong class="wordmark" translate="no">站間<small>Between Stops</small></strong>','brand')+'<nav>'+links(false)+'</nav><button type=button data-language>EN</button>'+A('draw',icon('box')+'開啟盲盒','ticket')+'<div class=dock>'+links(true)+'</div>'
 $('footer').innerHTML='<em>站間　/　獨立文化學習計劃</em>'+A('about','關於計劃')+A('preferences','閱讀設定')+A('photos','車站影像館')+A('sources','研究與署名')
 document.body.dataset.page=page.split('-')[0]
 document.title=({profile:'我的探索手冊',draw:'站台盲盒課堂',home:'首頁',library:'探索車站',saved:'我的收藏',trip:'探索設定',network:'文化地圖',zine:'City Zine'})[page]||'香港車站故事'
 document.title+=' ｜ 站間'
}
const photoURL=r=>lensPhotos(r.n)[pictureIndices(r)[0]].src
const photoby=p=>ext(esc(p.page),esc(p.author)+(p.id==='IMG49-04'?'（CC BY-SA 4.0許可）':''))+'　'+ext(esc(p.cc),esc(p.license))
 +(p.caveat?'　'+esc(p.caveat):'')+(p.page.startsWith('https://www.amo.gov.hk/')?'　'+ext('research/amo-notice.html','本機版權公告'):'')
const frameCount=Object.values(frames).flat().length
function imageView(n,i=0,cl=''){
 const p=lensPhotos(n)[i]
 return '<div class="plate '+cl+'"><img loading="lazy" decoding="async" src="'+p.src+'" alt="'+esc((p.place||n+'站')+'，'+p.year+'，'+p.title)+'"><span>'+p.year+'　/　'+(p.subject?'專題實拍':p.id.startsWith('Add')?'環境實拍':'歷史實拍')+'</span></div>'
}
function plate(r,cl='',index=studyFor(r).steps[0].pic){
 const t=studyFor(r)
 if(t.refOnly)index=0
 const p=lensPhotos(r.n)[index]
 if(cl==='cover')return imageView(r.n,index).replace('環境實拍',t.refOnly?'入口環境 · 原理示意':'環境實拍').replace('歷史實拍',t.refOnly?'入口環境 · 原理示意':'歷史實拍')
 return '<figure class="shot '+cl+'"><button type=button data-frame="'+r.n+'" data-lesson="'+r.id+'" data-number="'+index+'" aria-label="放大'+esc(p.place||r.n+'站')+'照片">'+imageView(r.n,index,cl)+'<b aria-hidden="true">⤢</b></button><figcaption>'+p.year+'　/　'+esc(p.title)+(t.refOnly?' · 入口環境，未拍到光伏地磚':'')+'<br>'+photoby(p)+'</figcaption></figure>'
}
function watchFrame(n,i,lesson){
 const list=lensPhotos(n),t=assignments[lesson]
 const indices=t?pictureIndices(catalog[lesson]):[]
 const a=indices.includes(i)?indices.map(k=>list[k]):list
 if(a!==list)i=indices.indexOf(i)
 let viewer=document.getElementById('viewer')
 if(!viewer){viewer=document.createElement('dialog');viewer.id='viewer';viewer.setAttribute('aria-label','車站實拍檢視器');document.body.append(viewer)}
 function update(){
 let p=a[i]
 viewer.innerHTML='<div class=bar><strong>'+esc(p.place||n+'站')+'　/　'+p.year+'</strong>'+B('shut','關閉　×')+'</div><div class=lightwell tabindex=0><button aria-label="切換相片大小" id=scale><img src="'+p.src+'" alt="'+esc(p.title)+'"></button></div><div class=bar><div>'+(a.length>1?B('before','← 上張')+'　'+(i+1)+' / '+a.length+'　'+B('after','下張 →'):'')+'</div>'+B('magnify','放大細看 ＋')+'</div><p aria-live=polite>'+esc(p.title)+'<br>'+photoby(p)+'</p><em>'+(!p.id.startsWith('IMG')?'補充實拍':'V75　/　'+p.id)+'　·　只反映拍攝時的環境</em>'
 $('#shut').onclick=()=>viewer.close()
 $('#scale').onclick=$('#magnify').onclick=()=>{let z=$('.lightwell').classList.toggle('enlarge');$('#magnify').textContent=z?'還原大小 －':'放大細看 ＋';if(z){let w=$('.lightwell');w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;w.scrollTop=(w.scrollHeight-w.clientHeight)/2}}
 if(a.length>1){
 $('#before').onclick=()=>change(-1);$('#after').onclick=()=>change(1)
 }
 }
 const change=d=>{i=(i+d+a.length)%a.length;update();$('#'+(d<0?'before':'after')).focus({preventScroll:true})}
 viewer.onkeydown=e=>{if(a.length>1&&!$('.enlarge')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}}
 update();viewer.showModal()
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-frame]');if(b)watchFrame(b.dataset.frame,Number(b.dataset.number||0),b.dataset.lesson)})
window.addEventListener('hashchange',()=>document.getElementById('viewer')?.close())
function archivePhotos(){
 main.innerHTML=topbar('profile','攝影索引　/　PHOTO INDEX')+'<h1>車站影像館</h1><p>98 站，'+frameCount+' 張相片。專題照片排在前面。部分環境照只交代車站背景，未拍到課堂作品。年份按原檔記錄。環境照不代表作品現況。</p><input type=search id=searchPhotos placeholder="站名、年份、攝影者或細節" aria-label="搜尋相片"><div id=photoList></div>'
 const draw=()=>{
 let items=stationNames.flatMap(n=>frames[n].map((p,i)=>({n,p,i}))).sort((a,b)=>Number(!!b.p.batch48)-Number(!!a.p.batch48)||Number(!!b.p.subject)-Number(!!a.p.subject)).filter(({n,p})=>[n,atlas[n].en,p.title,p.year,p.author,p.id,p.lesson,p.place].join(' ').toLowerCase().includes($('#searchPhotos').value.trim().toLowerCase()))
 $('#photoList').innerHTML='<p role=status>'+items.length+' 張相片</p><div class=cards>'+items.map(({n,p,i})=>'<figure class=shot><button data-frame="'+n+'" data-number="'+i+'">'+imageView(n,i)+'</button><figcaption>'+A(p.lesson?'read-'+p.lesson:'station-'+primary(n).id,p.lesson?(p.place||n)+' · 進入本課 →':n+'站')+'　'+p.year+'　/　'+esc(p.title)+'<br>'+photoby(p)+'</figcaption></figure>').join('')+'</div>'
 }
 $('#searchPhotos').oninput=draw;draw()
}
function originalLinks(e){
 const links=Object.values(e.record).flatMap(v=>String(v).match(/https?:\/\/[^\s；，。、《》]+/g)||[]).filter(u=>/^https?:\/\/[^/]+\//.test(u))
 return [...new Set(links.length?links:e.links)].map(u=>esc(u))
}
const primary=n=>catalog[atlas[n].lessons[0]]
function card(n,lesson,direct=false){
 let r=lesson?.id?lesson:primary(n)
 return A((direct===true?'read-':'station-')+r.id,plate(r,'cover')+'<div class=caption><em>'+r.en+'　/　'+(direct===true?studyFor(r).scope:r.track)+'</em><strong>'+n+'</strong><span>'+esc(lessonName(r))+'</span></div><i>↗</i>','storycard')
}
const savedStation=n=>atlas[n].lessons.some(id=>notes[id])||(n==='中環'&&note)
function front(){
 let sess=read('session5',null),last=catalog[read('resume75','')]
 main.innerHTML='<section id=reel aria-label="車站故事選輯"></section>'+
 (sess&&studio[sess.id]?A('explore','繼續上次探索　→','resume'):'')+(last?A('read-'+last.id,'繼續閱讀　'+last.n+' · '+last.title,'resume'):'')+
 '<div class=row><h2>你走過，卻未必看過</h2>'+A('library','看全部 98 站　→')+'</div><section class=cards>'+['油麻地','何文田','宋皇臺'].map(card).join('')+'</section><div class=photoIntro>'+A('newphotos','跟着相片讀香港 →')+'　'+A('photos','打開車站影像館　/　'+frameCount+' 張實拍 →')+'</div><section class=feature>'+img(0)+'<div><small>中環　 /　 2014 — 2024</small><h2>上環以後</h2><p>同一個月台，十年前的終點站是哪裏？</p>'+A('box','翻開歷史相片特輯')+'</div></section>'+topicsBlock()
 openReel()
 stationPoster()
 if(!read("guideDone",false)&&!Object.keys(notes).length&&!note)readingGuide($(".resumeShelf"))
}
function topicsBlock(){
 return '<h2>跨站文化專題</h2>'+themes.map(([title,ns,objects,question],i)=>'<details class=chapter><summary>'+title+'　＋</summary><p>'+objects+'。'+question+'</p><div class=cards>'+ns.split('／').filter(n=>atlas[n]).map(card).join('')+'</div><em>V69 三站文化比較　/　僅供對讀，並非行程</em></details>').join('')
}
function profile(){
 let count=stationNames.filter(savedStation).length
 main.innerHTML='<article><small>MY FIELD NOTES</small><h1>我的探索手冊</h1><div class=stats><strong>'+count+' 站</strong> 已收藏　 /　'+(Object.keys(notes).length+Number(!!note))+' 篇手記</div>'+actions(A('saved','文化收藏館','cta'),A('zine','City Zine'))+(read('session5',null)?A('explore','繼續上次探索'):'')+'<h3>我的工具</h3>'+[['network','文化地圖'],['photos','車站影像館　/　98 站實拍'],['album','中環歷史相簿'],['preferences','閱讀與本機資料設定'],['about','關於這個計劃'],['sources','研究與素材署名']].map(x=>A(x[0],x[1]+'　→','item chapter')).join('')+'</article>'
 passport()
 readingGuide($(".stats"),true)
}
function about(){
 main.innerHTML='<article><small>CIS161　/　DESIGN THINKING</small><h1>一座流動的公共設計課堂</h1><p>每天趕車，有多少次你抬頭認出一個站，卻說不出它為何讓你記住？我們從年輕人平日少留意站內設計的訪談線索出發，邀請 18 至 26 歲香港青年再看一次。</p><p>打開盲盒，從一張實拍和一段地方故事認識車站，再放大相片細讀設計。三站手記可以編成自己的城市小誌。這份體驗能否讓人更認識香港，仍需要使用者測試。</p><h2>從資料到現場，還差多遠？</h2><p>V75 記錄 98 個站、102 課。案頭證據分級為 A 級 92 課、B 級 7 課及 C 級 3 課。圖鑑的 A 建築、B 歷史、C 藝術是另一種內容分類。</p><p>102 課均可直接閱讀設計故事和看圖解讀。101 課有對應的實拍觀察，顯徑的太陽能地磚另用入口環境照及原理示意。部分照片只交代環境，歷史和施工方法另據文獻。研究表中的影像關聯包括背景資料。62 站有歷史站圖記錄。全數尚待現況、閘區、時間、共融路徑、教材與發布權利等驗收。沒有連接即時營運資料，實地推薦維持關閉。</p>'+ext('https://www.mtr.com.hk/ch/customer/main/index.html','港鐵官方資訊')+actions(A('sources','研究與署名'),A('home','回首頁'))+'</article>'
}
function research(r){
 let ids=(r.images||'').match(/[A-Z]+\d+-\d+/g)||[]
 return '<details class=info><summary>查閱來源與證據限制</summary><p>'+r.id+'　/　'+r.sourceSheet+' 第 '+r.row+' 行<br>V75全課實地任務 第 '+r.taskRow+' 行　/　案頭 '+r.grade+' 級</p><p>'+esc(r.gap)+'</p>'+(r.originalRevision?'<p>V23 記錄　'+esc(r.originalRevision[12])+'　'+esc(r.originalRevision[13])+'</p>'+ext(r.originalRevision[11],'修訂記錄來源')+'　':'')+r.url.map((u,i)=>ext(u,'研究來源 '+(i+1))).join('　')+ids.map(id=>{
 let e=evidenceDB[id];return e?'<details><summary>'+id+' · '+esc(e.sheet)+'</summary>'+Object.entries(e.record).filter(([k,v])=>!String(v).includes('http')).map(([k,v])=>'<p>'+esc(k)+'　'+esc(v)+'</p>').join('')+originalLinks(e).map((u,j)=>ext(u,'原始記錄 '+(j+1))).join(' ')+'</details>':''}).join('')+'<p>影像只作研究索引，沒有自動取得使用權。歷史資料不代表現況。</p></details>'
}
function detail(r){reading(r,false)}
function listView(map=false){
 let lens=map&&returnTo==='network'?recentLens:'全部'
 let sel=(a,k)=>'<select aria-label="'+a[0]+'">'+a.map((s,i)=>'<option value="'+(i?s:'')+'">'+s+'</option>').join('')+'</select>'
 main.innerHTML='<div class=row><h1>'+ (map?'探索地圖':'探索車站')+'</h1>'+A(map?'library':'network',icon(map?'book':'map')+(map?'切換圖鑑':'探索地圖'),'ticket')+'</div><div class="filters"><input type=search aria-label="搜尋" placeholder="站名、故事、課堂編號">'+[ ['所有路綫',...lineList],tracks,['案頭證據','A 級','B 級','C 級'],['收藏狀態','已收藏','未收藏'],['排序','按站名','按課堂編號'],['所有閱讀方式','相片探索','新增實拍','原理示意']].map(sel).join('')+'</div><div id=matches></div>'
 if (!map) {
  const opener = main.querySelector('.row')
  opener.classList.add('archiveScene')
  opener.insertAdjacentHTML('afterbegin','<img src="old.webp" alt="2014 年中環站，乘客在月台候車">')
  opener.insertAdjacentHTML('beforeend','<a class="memory" href="#compare"><small>中環站　／　2014</small><span>那年，上環還是終點。 ↗</span></a>')
 }
 $('.filters').insertAdjacentHTML('beforeend',B('adjust','篩選 ＋','ticket'))
 $('#adjust').setAttribute('aria-expanded','false')
 $('#adjust').onclick=()=>{let isOpen=$('.filters').classList.toggle('expanded');$('#adjust').setAttribute('aria-expanded',String(isOpen));$('#adjust').textContent=isOpen?'收起 －':'篩選 ＋'}
 if(map){
  mapThemes(t=>{recentLens=lens=t;list()},lens)
  $('.culture>div').insertAdjacentHTML('beforeend',A('library','切換圖鑑','switchAtlas'))
 }
 function list(){
 if(!$('.filters').classList.contains('expanded'))$('#adjust').textContent='篩選 '+(filters.slice(1).filter(Boolean).length||'＋')
 let [q,l,k,g,h,o,m]=filters;let matched={},lessons={},added=m==='新增實拍'&&!map
 let pool=[];let names=stationNames.filter(n=>atlas[n].lessons.filter(id=>{
 let r=catalog[id];let match=[r.n,r.en,editedCopy[lessonName(r)],englishCopy[r.story],r.title,r.story,r.id,r.material,r.location,...essays[r.id],studyFor(r).title,studyFor(r).seen,studio[id]?.[1]].join(' ').toLowerCase().includes(q.toLowerCase().trim())&&(!l||r.lines.split('、').includes(l))&&(!k||r.track.includes(k[0]))&&(!g||r.grade===g[0])&&(!h||!!savedStation(n)===(h==='已收藏'));match=match&&themed(r,lens)&&(!m||(m==='新增實拍'?studyFor(r).edition===3:(studyFor(r).refOnly?stylesOfStudy[studyFor(r).mode]:'相片探索')===m));if(match){matched[n]??=r;(lessons[n]??=[]).push(r)}if(match&&eligible(r)&&!studyFor(r).refOnly)pool.push(r);return match}).length)
 if(o)names.sort((a,b)=>o==='按站名'?a.localeCompare(b,'zh-HK'):primary(a).id.localeCompare(primary(b).id))
 $('#matches').innerHTML='<div class=bar><span aria-live=polite>'+names.length+' 站　/　'+(map?'文化地圖':added?Object.values(lessons).flat().length+' 堂新增實拍課':Object.values(lessons).flat().length+' 堂課')+'</span>'+B('reset','重設篩選')+'</div>'+(names.length?(map?'<div id=mapHost></div>':'<div class=cards>'+names.flatMap(n=>(added?lessons[n]:[matched[n]]).map(r=>card(n,r,added))).join('')+'</div>'):'<p>沒有符合條件的站。試試其他主題，或先在課堂收藏一站。</p>')
 if(!map&&pool.length){
 $('#matches .bar').insertAdjacentHTML('afterend','<div class=drawbox>'+B('pickOne',icon('box')+' 數碼抽課　/　'+pool.length+' 課','ticket')+'<em>從符合條件的實拍課堂中抽取，優先選擇未收藏的課堂。</em></div>')
 $('#pickOne').onclick=()=>randomLesson(pool)
 }
 if(map&&names.length)drawMap(names,l,matched,lens)
 $('#reset').onclick=()=>{recentLens='全部';filters=[];listView(map)}
 }
 document.querySelectorAll('.filters input,.filters select').forEach((el,i)=>{el.value=filters[i]||'';filters[i]=el.value;el.oninput=()=>{filters[i]=el.value;list()}})
 list()
}

function shelf(rows,title){
 return '<div class=shelf><div class=stack>'+plate(rows[0]||catalog['V18-002'],'cover')+'<b>'+esc(title||'我的港鐵設計之旅')+'</b></div><div><small>CITY ZINE　 /　私人試作</small><h2>'+ (title?esc(title):new Set(rows.map(r=>r.n)).size+' 站的故事')+'</h2><p>'+(title?'三站文化手記':rows.length?'讓三個細節，在紙上相遇。':'還沒有手記，從一個觀察開始。')+'</p>'+(!title?A('zine','打開小誌'):'')+'</div></div>'
}
function filterShelf(){
 const first=$('.record')
 if(!first)return
 first.insertAdjacentHTML('beforebegin','<div class=filters><input id=findNote type=search aria-label="搜尋收藏" placeholder="搜尋站名、課題或手記"><select id=kind aria-label="收藏方式"><option>全部手記</option><option>模擬探索</option><option>數碼試讀</option></select></div><p id=noNote hidden>找不到符合的手記。</p>')
 $('#kind').onchange=$('#findNote').oninput=()=>{let found=0;document.querySelectorAll('.record').forEach(el=>{el.hidden=!el.textContent.includes($('#findNote').value)||!!($('#kind').selectedIndex&&!el.textContent.includes($('#kind').value));if(!el.hidden)found++});$('#noNote').hidden=!!found}
}

function archive(r){
 const a=atlas[r.n], [state,date,url]=a.plan
 const refs=[...new Set((url||'').match(/https?:[^；，。\s]+/g)||[])]
 return '<details class=info><summary>車站檔案　/　'+(date?'歷史站圖 '+esc(date):'站圖待補證')+'</summary><h3>'+esc(a.theme)+'</h3><p>V61 圖則追蹤　·　'+esc(state)+'</p><p>'+esc(a.planNotes['V41圖則查核']||'')+'</p><p>'+esc(a.planNotes['本輪證據及限制']||'')+'</p>'+refs.map((u,i)=>ext(esc(u),'研究所列圖則 '+(i+1))).join('　')+'<p>圖則只供歷史對讀。舊網址的檔案可能已更新，不能據此確認作品位置、閘區或今天的無障礙路徑。</p></details>'
}
function colourStudy(r){
 if(!/S\d{4}-/.test(r.story))return ''
 return '<section class=info><small>站色手冊　/　NCS</small><h2>相同色相，一樣深淺嗎？</h2><p>比較文獻記錄的數字，再讀各站案例。相片的光源、曝光及白平衡各異，不能用來代替實測色票。</p>'+all.filter(x=>/S\d{4}-/.test(x.story)).map(x=>A('station-'+x.id,x.n+'　'+x.story.match(/S\d{4}-[0-9A-Z]+/)[0],'item chapter')).join('')+'</section>'
}
