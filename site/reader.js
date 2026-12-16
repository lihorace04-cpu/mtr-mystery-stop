// Preserve the V75 record in catalog.js and its original exhibition text here.
const suwRecord=catalog['V17-005']
catalog['V17-005']={...suwRecord,title:'大堂展櫃與乘客動線',location:'車站大堂 · 沿牆展覽區',story:'興建宋皇臺站時，工程範圍內發現了考古遺存。為了把這段地方歷史融入車站，港鐵修改設計，在大堂加設展櫃。乘客每天走過發現遺物的地方，也能在這裏看見地下曾經埋藏的生活痕跡。',question:'展櫃靠牆，對停下來看展的人和趕車的人各有甚麼好處？',answer:'觀眾可以靠牆停留，其他乘客可以沿外側通過。兩種速度共用大堂，又各有空間。',prompt:'如果你要在常經過的車站加一個展櫃，你會把它放在哪裏？',url:['https://www.info.gov.hk/gia/general/202106/26/P2021062600477.htm','https://www.info.gov.hk/gia/general/202206/10/P2022060900455p.htm',...suwRecord.url]}
function suwDesign(){
 return '<section class=trackNote><small>另一個設計決定　／　北帝街接駁</small><h2>為甚麼由地下改走地面以上？</h2><p>原擬行人隧道沿線及附近有遺蹟需要原址保留。要讓居民接通車站，又要減少挖掘對遺蹟的影響，港鐵提出改用行人天橋。這是 2022 年刊憲的修訂方案，並非現時通行指引。</p>'+ext(catalog['V17-005'].url[1],'政府修訂方案')+'<details><summary>延伸閱讀　／　展覽中的建築構件</summary><p>'+esc(suwRecord.story)+'</p><p>古蹟辦的兩張近照只供對照，未確認目前展出狀態。</p><div class=cards>'+[2,3].map(i=>plate(suwRecord,'',i)).join('')+'</div></details></section>'
}
// Evidence, full images and editorial interpretation are available together at entry.
function pictureIndices(r){
 const t=studyFor(r)
 return t.refOnly?[0]:[...new Set(t.steps.map(s=>s.pic))]
}
const lessonName=r=>essays[r.id][0]
function photoReading(r,t){
 const guide=readings[r.id]
 const notes='<details class="photoNotes"><summary>對照實拍與解讀</summary><p>'+esc(essays[r.id][1])+'</p></details>'
 if(t.refOnly)return '<div class="closeRead"><p>'+esc(fieldQuestions[r.id])+'</p>'+notes+'</div><div class="visualNote">'+solarPanel(r)+'</div>'
 const prompt=fieldQuestions[r.id]
 const context=t.scope&&t.scope!=='實拍觀察'?'<small>'+esc(t.scope)+'</small>':''
 const seen=r.id==='V18-014'?'':context+'<p>'+esc(t.seen)+'</p>'
 return '<div class="closeRead"><small>觀察提示</small><p id="photoQuestion">'+esc(prompt)+'</p></div>'+
 '<div class="visualNote">'+notes.replace('</details>',seen+'</details>')+'</div>'
}
function photoEssay(r){
 const t=studyFor(r),indices=pictureIndices(r),pics=lensPhotos(r.n)
 const panels=indices.map((i,k)=>{
  const p=pics[i],n=t.refOnly?'顯徑站入口環境，未拍到光伏地磚':p.title
  const spots=t.steps.filter(s=>s.pic===i).map(s=>'<i class=detailRing style="left:'+s.x+'%;top:'+s.y+'%" aria-hidden="true"></i>').join('')
  return '<figure><button class=fullFrame data-frame="'+r.n+'" data-lesson="'+r.id+'" data-number="'+i+'" aria-label="放大相片　'+esc(n)+'"><img decoding=async alt="'+esc(n)+'" src="'+p.src+'">'+spots+'<span aria-hidden=true>⤢</span></button><figcaption>'+(indices.length>1?'<b>0'+(k+1)+'</b>　':'')+esc(n)+'</figcaption></figure>'
 }).join('')
 const credits=indices.map((i,k)=>{let p=pics[i];return '<div>'+(indices.length>1?'0'+(k+1)+'　':'')+esc(p.place||r.n)+'　/　'+p.year+'　'+photoby(p)+'</div>'}).join('')
 const tools=t.refOnly?'':B('tip','標示細節','inkTool')+(t.mode==='色'?B('shade','轉成黑白','inkTool'):'')
 const story=r.id==='V17-007'?'李慧嫻以六件陶瓷人物雕塑記錄香港人的日常動作。《行人、閒人》讓路過的乘客，從陌生人的姿勢認出自己的生活。':r.story.replace('V8已轉錄2025年研究的','2025年研究記錄的').replace('；','。').replace('：','，')
 return '<section class="photoEssay'+(indices.length===2?(r.id==='V17-003'?' double portraitPair':' double'):'')+'"><div class=photoPlates>'+panels+'</div>'+
 '<div class=photoTools>'+tools+'<details><summary>攝影與出處</summary><div class=byline>'+credits+'</div></details></div>'+
 photoReading(r,t)+
 '<div class=provenance data-lesson="'+r.id+'"><small>設計故事　／　'+(r.id==='V17-005'?'車站設計的緣由':label(r))+'</small><p>'+esc(story)+'</p></div>'+
 '</section>'+engineNotes(r)+(r.id==='V17-005'?suwDesign():'')
}
function connectPhotos(r){
 const area=$('.photoPlates')
 for(const [id,cls,off,on] of [['tip','marked','標示細節','收起標示'],['shade','mono','轉成黑白','還原站色']]){
  const btn=$('#'+id)
  if(!btn)continue
  function set(active){area.classList.toggle(cls,active);btn.setAttribute('aria-pressed',String(active));btn.textContent=active?on:off}
  set(id==='tip'&&read('pref3',false))
  btn.onclick=()=>{
   set(!area.classList.contains(cls))
   if(id==='shade'&&r?.id==='V18-014'){
    const question=$('#photoQuestion')
    question.setAttribute('aria-live','polite')
    question.textContent=area.classList.contains(cls)
     ?'黃色消失了，黑字和淺底之間的明暗差仍在。站色幫你認出車站，明暗對比幫你讀出站名。'
     :fieldQuestions[r.id]
   }
  }
 }
 if($('#daylight'))setupSolar()
}
function nextVisual(r){
 return '<img loading=lazy alt="" src="'+lensPhotos(r.n)[pictureIndices(r)[0]].src+'">'
}
function fieldLesson(r){
 const t=studyFor(r),key='draft-'+r.id,stored=notes[r.id]||{}
 const s={obs:'',text:'',...stored,...read(key,{})}
 const chain=r.id==='V17-005'?{ids:['V17-005','V20-001','V17-010'],question:'藍田的天橋、會展的樓梯和宋皇臺的大堂，哪裏更適合停下來看展？'}:comparisons.find(g=>g.ids.includes(r.id)),near=chain.ids.map(id=>catalog[id]).filter(a=>a.n!==r.n)
 const more=atlas[r.n].lessons.find(id=>id!==r.id)
 const alternative=more?A('read-'+more,'同站另一課　/　'+esc(lessonName(catalog[more]))+' →','sibling'):''
 const setting=esc(r.location.split('；')[0])
 const backLabel=({home:'首頁',network:'文化地圖',photos:'影像館',saved:'文化車票',newphotos:'實拍課堂'})[returnTo]||'車站圖鑑'
 document.title=r.n+'｜'+lessonName(r)
 const lead='<div class=lessonNav>'+A(returnTo||'library','← '+backLabel)+'<b>'+r.n+'　/　'+r.en+'</b></div><div class="storyTitle"><div><h1>'+esc(lessonName(r))+'</h1><div class=sitePlace>'+setting+'</div></div><span aria-hidden="true">'+esc(r.code)+'</span></div>'
 const paper='<section class=fieldNotes><div><small>帶回自己的生活</small><h2>'+esc(r.prompt)+'</h2><p>'+esc(r.question)+'</p><details><summary>看看一種解釋</summary><p>'+esc(r.answer)+'</p></details></div><div class=writing><label for=obs>我看到的細節</label><textarea id=obs rows=2 maxlength=420 placeholder="讓我停下來的是……"></textarea><label for=thought>我的理解</label><textarea id=thought rows=3 maxlength=600 placeholder="這個設計讓我想起……"></textarea>'+B('keep',notes[r.id]?'更新原有手記':'收藏這堂課','cta')+'<p id=kept role=status></p></div></section>'
 const compare='<section class=pairFurther><small>跨站對讀</small><h3>'+esc(chain.question)+'</h3><div class=destinations>'+near.map(a=>A('read-'+a.id,nextVisual(a)+'<span><b>'+a.n+' →</b>'+esc(lessonName(a))+'</span>','nextStop')).join('')+'</div></section>'
 const info='<section class=researchFoot><small>'+esc(r.lines)+'　/　'+r.id+'　/　V75 資料</small><p>研究記錄的位置　·　'+esc(r.location)+'</p><em>相片記錄拍攝當時的情況，位置及現況待實地核實。</em><div class=byline>'+studyRefs(r)+extraEvidence(r)+'</div>'+(r.grade!=='A'?'<p>本課待補證　/　'+esc(r.gap)+'</p>':'')+research(r)+'</section>'
 main.innerHTML='<article class="lessonPage reader">'+lead+photoEssay(r)+alternative+paper+compare+info+archive(r)+colourStudy(r)+actions(A('network','文化地圖'),A('library','繼續探索'))+'</article>'
 connectPhotos(r)
 installStudio(r)
 const obs=$('#obs'),thought=$('#thought')
 obs.value=s.obs||'';thought.value=s.text||''
 obs.oninput=thought.oninput=()=>{s.obs=obs.value;s.text=thought.value;$('#kept').textContent=put(key,s)?'草稿已儲存在這台裝置。':'未能儲存，請複製手記。'}
 $('#keep').onclick=()=>{
  const entry={...stored,obs:obs.value.trim(),text:thought.value.trim(),date:new Date().toLocaleDateString('zh-HK'),kind:stored.kind||'數碼試讀',element:t.refOnly?'光伏地磚與燈箱的能源關係':t.seen,lesson:r.story,photoEdition:4}
  let update={...notes,[r.id]:entry}
  if(put('private75',update)){notes=update;localStorage.removeItem(key);if(read('resume75','')===r.id)localStorage.removeItem('resume75');location.hash='saved'}
  else $('#kept').textContent='未能儲存，請保留這一頁並複製手記。'
 }
}
