// Field notes are stored locally. Evidence in catalog.js stays unchanged.
const stylesOfStudy={原:'原理示意',檔:'檔案研讀',察:'局部細看',線:'視線連接',較:'雙相對讀',色:'黑白試驗'}
const studyFor=r=>assignments[r.id]
function lensPhotos(n){
 if(n!=='中環')return frames[n]
 return [...frames[n],...['pillar','tsuen'].map((f,i)=>({src:f+'.webp',title:i?'荃灣綫月台':'港島綫月台',id:i?'IMG71-04':'IMG71-05',year:'2024',author:'Qwer132477',license:'CC BY 4.0',cc:'https://creativecommons.org/licenses/by/4.0/',page:i?sourcePlate:source(2)}))]
}
const studyRefs=r=>r.url.map((u,i)=>ext(esc(u),r.url.length===1?'查閱原始資料':'原始資料 '+(i+1))).join('　')
function readingLinks(r){
 const t=studyFor(r)
 const links=t.refs.map(id=>{
 const e=evidenceDB[id]
 const url=[...Object.values(e.record).filter(v=>/^https?:\/\/commons\.wikimedia\.org\/wiki\/File:.+\.jpe?g$/i.test(v)),...e.links].find(u=>/^https?:\/\/commons\.wikimedia\.org\/wiki\/File:|\.(jpg|png|pdf)(#|$)/i.test(u))||r.url[0]
 const tag=({'IMG51-23':'牡丹紋瓦當','IMG51-24':'蓮瓣紋瓦當','IMG51-04':'日間地磚原照','IMG52-03':'作品全景','IMG52-05':'牆面設計圖','IMG46-06':'A 出口','IMG46-07':'B 出口','IMG70-01':'年報第 61 頁','IMG59-07':'車站平面圖','IMG57-06':'明渠施工照片'})[id]
 return {id,url,tag:tag||(/\.pdf/.test(url)?'工程文件':url.includes('commons.')?'相片原檔頁':'查看原圖')}
 })
 return links.length?links:[{url:r.url[0],tag:t.mode==='原'?'開啟作品頁':'查閱原始記錄',id:r.id}]
}
function extraEvidence(r){
 if(r.id==='V19-004')return '　'+A('compare','對照中環兩個年代的月台')
 const ref={'V17-015':'IMG52-17','V22-008':'IMG57-06','V22-020':'IMG59-07'}[r.id]
 if(!ref)return ''
 const item=readingLinks(r).find(a=>a.id===ref)
 return item?'　'+ext(esc(item.url),ref==='IMG52-17'?'對照作品原圖':item.tag):''
}
function engineNotes(r){
 if(r.id!=='V22-017')return ''
 return '<div class=trackNote><small>第一城至石門　／　工程記錄</small><p>新增第三軌道　600 米</p><i></i><p>隔音罩　300 米</p><i></i><p>兩條色帶只比較長度。兩站的外觀照看不出軌道長度和隔音罩位置。</p>'+ext(esc(r.url[0]),'香港工程師學會，2003 年 12 月')+'</div>'
}
function solarPanel(r){
 const photo=readingLinks(r)[0]
 return `<div class="sourcePanel sunPanel"><small>顯徑　/　光伏原理示意 · 非實拍</small>
 <h2>${esc(readings[r.id][0])}</h2><p>${esc(readings[r.id][3])}</p><svg viewBox="0 0 340 194" aria-hidden="true" fill="none" stroke="#ffe8b6" stroke-width="1.5" stroke-linejoin="round">
 <circle cx="96" cy="33" r="18" fill="#ffce68"/>
 <path d="M96 4v7m0 44v7M67 33h7m44 0h7M75 12l5 5m32 32 5 5M75 54l5-5m32-32 5-5"/>
 <path d="M69 60 48 95m51-24-20 32m46-36-23 37" stroke="#ffce68" stroke-dasharray="4 4"/>
 <path d="m18 147 87-47 84 25-88 52z" fill="#689485"/>
 <path d="m47 157 85-49m-58 59 87-50M45 132l85 28m-56-43 85 27"/>
 <path d="m18 147v8l83 30 88-52v-8m-88 52v8M249 150l32-9 27 8-33 10zM254 150V43l46-12v115" fill="#214338"/>
 <path class="lamp" d="M261 51l32-9v75l-32 8z"/><path d="M267 94l10-24 9 19m-18 8 18-4" stroke="#22493b" stroke-width="4"/>
 <path class="wire" d="M166 155h52v-50h27m-8-6 8 6-8 6" stroke-dasharray="4 3"/>
 </svg><b aria-live="polite" id=sunCaption></b>`+B('daylight','追蹤電力去向 →','ticket')+'<div>'+ext(esc(photo.url),'查看港鐵地磚原照 · '+photo.id)+'</div></div>'
}
function setupSolar(){
 const b=$('#daylight'),panel=$('.sunPanel')
 function draw(on){
  panel.classList.toggle('lit',on)
  b.setAttribute('aria-pressed',String(on))
  b.textContent=on?'重新看日光如何落在地面':'追蹤電力去向 →'
  $('#sunCaption').textContent=on?'地磚把光能轉成電能，供燈箱使用。':'陽光落在可供步行的光伏地磚上。'
 }
 draw(false)
 b.onclick=()=>draw(!panel.classList.contains('lit'))
 panel.insertAdjacentHTML('beforeend','<button type="button" id="shadeSun" aria-pressed="false">加上遮蔭</button><p role="status" id="shadeEffect"></p>')
 $('#shadeSun').onclick=()=>{
  const shaded=panel.classList.toggle('shaded')
  $('#shadeSun').setAttribute('aria-pressed',String(shaded))
  $('#shadeSun').textContent=shaded?'移開遮蔭':'加上遮蔭'
  $('#shadeEffect').textContent=shaded?'遮蔭會減少直射光，光伏發電量也可能下降。這是原理示意，實際供電量還受天氣和設備影響。':'讓陽光再次照到步道，看看光能如何轉成電能。'
 }
}
