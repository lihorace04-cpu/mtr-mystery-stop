const posterScenes = [
  ['灣仔','IMG50-07','V19-005'],
  ['彩虹','AddCHH0','V18-001'],
  ['太子','IMG49-03','V20-002']
]
function stationPoster(){
  const panel = document.createElement('section')
  panel.className = 'posterCover'
  panel.innerHTML = `
    <div class="rustPaper"></div>
    <a class="posterImage"><img alt="" fetchpriority="high"></a>
    <div class="ochrePaper"></div>
    <div class="coverType"><h1>下一站，<br>一個未被發現<br>的設計故事</h1>
    <p lang="en">Discover the hidden<br>design stories<br>of Hong Kong’s MTR</p></div>
    <a href="#draw" class="tearTicket">${icon('box')}開啟今日盲盒 <span>→</span></a>
    <div class="frameDots"></div>`
  document.querySelector('main').prepend(panel)
  const shelf = document.createElement('div')
  shelf.className = 'resumeShelf'
  shelf.append(...document.querySelectorAll('main > .resume'))
  shelf.insertAdjacentHTML('beforeend', A('trip','按我的行程抽站 →','tripLink'))
  panel.after(shelf)
  const sceneLink = panel.querySelector('.posterImage')
  const sceneImg = sceneLink.querySelector('img')
  const dots = panel.querySelector('.frameDots')
  const caption=document.createElement('a')
  caption.className='coverCaption'
  caption.setAttribute('aria-live','polite')
  shelf.prepend(caption)
  let start
  panel.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
  panel.addEventListener('touchend',e=>{
    if(!start)return
    const end=e.changedTouches[0]
    const dx=end.clientX-start.clientX
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5){
      const current=[...dots.children].findIndex(b=>b.getAttribute('aria-pressed')==='true')
      dots.children[(current+posterScenes.length-Math.sign(dx))%posterScenes.length].click()
    }
    start=null
  })
  posterScenes.forEach(([station,file,id],index)=>{
    const button = document.createElement('button')
    button.setAttribute('aria-label',station+'站封面')
    button.onclick = ()=>{
      caption.href='#read-'+id
      caption.innerHTML='<small>'+station+'</small><span>'+esc(lessonName(catalog[id]))+'</span> ↗'
      sceneLink.href='#read-'+id
      sceneImg.alt=station+'站設計故事'
      sceneImg.src='photos/'+file+'.jpg'
      for(const dot of dots.children)dot.setAttribute('aria-pressed',String(dot===button))
    }
    dots.append(button)
  })
  dots.firstChild.click()
}
function readingGuide(target,compact=false){
 const steps=[
  ['V17-007','從一張相片出發','油塘這群人為甚麼一直坐着？點相片讀故事，或抽一站，從局部猜猜下一站。'],
  ['V18-014','換個角度看設計','在設計觀察室放大相片，試試並排比較或調整色彩，再展開解說。'],
  ['V20-004','把三站編成一本小誌','讀完按「收藏這堂課」。集齊三個不同車站，就能署名、排版和匯出 PDF。手記保存在這個瀏覽器。']
 ]
 const section=document.createElement('section')
 section.className='readingGuide'
 target.after(section)
 function close(){
  put('guideDone',true)
  section.classList.add('closed')
  section.innerHTML=B('openGuide','如何開始探索','link')
  section.querySelector('button').onclick=()=>show(0,true)
 }
 function show(i,focus){
  const [id,heading,description]=steps[i]
  const r=catalog[id]
  section.classList.remove('closed')
  section.innerHTML='<a class="guidePhoto" href="#read-'+id+'"><img loading="lazy" src="'+photoURL(r)+'" alt="'+r.n+'"><span>'+r.n+'</span></a>'+
   '<div><div class="guideBar"><small>'+(i?'探索指南':'第一次來站間？')+'</small><b>'+(i+1)+' / 3</b></div>'+
   '<h2 tabindex="-1">'+heading+'</h2><p>'+description+'</p><div class="guideActions">'+
   (i?B('guideBack','上一步'):A('draw','開始抽站'))+
   (i<2?B('guideNext','下一步','cta'):A('draw','開始抽站','cta'))+
   B('dismissGuide','略過引導')+'</div></div>'
  if(i)$('#guideBack').onclick=()=>show(i-1,true)
  if(i<2)$('#guideNext').onclick=()=>show(i+1,true)
  else section.querySelector('.cta').onclick=()=>put('guideDone',true)
  $('#dismissGuide').onclick=()=>{
   close()
   $('#openGuide').focus()
  }
  if(focus)section.querySelector('h2').focus({preventScroll:true})
 }
 if(compact)closeWithoutSaving()
 else show(0,false)
 function closeWithoutSaving(){
  section.innerHTML=B('openGuide','探索指南')
  section.classList.add('closed')
  $('#openGuide').onclick=()=>show(0,true)
 }
}
