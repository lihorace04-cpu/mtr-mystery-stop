const stories=[
 ['V17-007','這群人，<br>從來不上車。','每天有人從他們身旁趕過。走近一點，才看見有人頭上停着一隻小鳥。','油塘的陶瓷人物'],
 ['V17-012','一座橋，<br>藏着一句祝福。','去程抬頭是一枝竹，回程卻成了一個「福」字。原來走路的方向，也是作品的一部分。','何文田的雙面天花'],
 ['V20-004','月台之外，<br>還有一條雀街。','一隻白鳥、一個黃籠。昔日油麻地的街頭聲音，今天藏在一片片玻璃馬賽克裏。','油麻地的雀鳥記憶']
]
let reelIndex=0
function openReel(){
 const el=$('#reel')
 function paint(i,focus){
  reelIndex=(i+stories.length)%stories.length
  const [id,title,copy,name]=stories[reelIndex],r=catalog[id],j=pictureIndices(r)[0],p=frames[r.n][j]
  el.classList.add('spread')
  el.innerHTML = `
   <button class="printFrame" data-frame="${r.n}" data-lesson="${id}" data-number="${j}" aria-label="放大相片">
    <img src="${p.src}" alt="${esc(p.title)}"><span>${r.n}站　／　${p.year}　⤢</span>
   </button>
   <div class="printCopy" aria-live="polite">
    <small>車站故事　／　${r.n}</small>
    <h2>${title}</h2><p>${copy}</p>
    ${A('read-'+id,'讀'+name+' ↗')}
   </div>
   <div class="printControls">
    ${B('rewind','←')}<b>0${reelIndex+1} / 03</b>${B('forward','→')}
   </div>`
  el.dataset.scene = String(reelIndex)
  const cuts=document.createElement('div')
  cuts.className='cuts'
  stories.forEach(([key,,,label],index)=>{
   const station=catalog[key],frame=frames[station.n][pictureIndices(station)[0]]
   const btn=document.createElement('button')
   btn.id='cut'+index
   btn.setAttribute('aria-label',label)
   btn.setAttribute('aria-pressed',String(index===reelIndex))
   btn.innerHTML='<img src="'+frame.src+'" alt=""><span>'+station.n+'</span>'
   btn.onclick=()=>paint(index,btn.id)
   cuts.append(btn)
  })
  el.append(cuts)
  for(let [key,d] of [['rewind',-1],['forward',1]]){
   const btn=$('#'+key);btn.ariaLabel=d>0?'下一個故事':'上一個故事';btn.onclick=()=>paint(reelIndex+d,key)
  }
  if(focus)$('#'+focus).focus({preventScroll:true})
 }
 paint(reelIndex)
}
const tracksDraw=['隨機','公共藝術','建築與識別','歷史與文物']
const drawLetter=['','C','A','B']
let drawFilter=0,drawnHere=[]
function hiddenStory(r){
 const lines={
 'V17-003':'一排小窗，藏在每天有人坐下來的地方。',
 'V17-005':'有人在這裏趕車，有人卻停下來看幾百年前的香港。',
 'V17-007':'在這個車站，有六個人從來不會上車。',
 'V17-008':'機場早已搬走，跑道卻在乘客頭上留下一道影子。',
 'V17-012':'明明走過同一座橋，去程和回程卻看到兩幅不同的畫。',
 'V17-001':'街坊晾在窗外的被單，怎樣變成了替人遮雨的屋簷？',
 'V19-008':'一筆油彩，可以拆成多少塊玻璃？',
 'V19-011':'一塊園林石，把身邊趕路的人都映在身上。',
 'V20-002':'一條舊石板上的裂紋，到了月台卻開出一朵花。',
 'V20-003':'水花停在兩道扶梯之間，一滴也沒有落下。',
 'V20-004':'一隻白鳥住在玻璃砌成的籠子裏，牽着一條老街的記憶。',
 'V21-009':'行李的主人早已離開，舊箱子還在講述跨境的旅程。',
 'V22-009':'昔日竹竿上晾着的衣服，今天竟然用金屬做成。'
 }
 const hook = readings[r.id]?.[0]
 if (lines[r.id]) return lines[r.id]
 if (hook && !hook.includes(r.n)) return hook
 return (r.track.includes('C')?'如果每天只經過幾秒，這件作品會用甚麼留住你的目光？':r.track.includes('B')?'城市變了模樣，車站裏還留着哪些舊日的線索？':'從一個小細節，看設計怎樣改變每天走過的路。')
}
function departure(route=null){
 const groups=new Map()
 for(const r of route||all){
  if(!eligible(r)||studyFor(r).refOnly||(!route&&!r.track.includes(drawLetter[drawFilter])))continue
  if(!groups.has(r.n))groups.set(r.n,[])
  groups.get(r.n).push(r)
 }
 const names=[...groups.keys()]
 let candidates=names.filter(n=>!savedStation(n)&&!drawnHere.includes(n))
 if(!candidates.length)candidates=names.filter(n=>!drawnHere.includes(n))
 if(!candidates.length){drawnHere=[];candidates=names}
 const previous=read('lastStation','')
 if(candidates.length>1)candidates=candidates.filter(n=>n!==previous)
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 const n=pick(candidates),r=pick(groups.get(n)),p=lensPhotos(n)[pictureIndices(r)[0]],step=studyFor(r).steps[0]
 main.innerHTML='<section class=depot><div class=drawHeading><div><small>站台盲盒課堂</small><h1>下一站，會遇見甚麼？</h1></div>'+A('trip','按行程抽站　→','ticket')+'</div><div class=themes aria-label="選擇盲盒主題">'+tracksDraw.map((x,i)=>'<button aria-pressed="'+(i===drawFilter)+'">'+x+'</button>').join('')+'</div><div id=pass><div class=windowPhoto><img src="'+p.src+'" alt="" style="transform-origin:'+step.x+'% '+step.y+'%"><div class=shutters aria-hidden=true><i></i><i></i></div></div><div class=stub><small>香港　 /　 數碼單程票</small><div id=stubText></div><div class=punch aria-hidden=true></div></div></div><div class=drawFoot>'+A('library','自行選站　→')+'<span>按主題從 '+names.length+' 站抽取，優先未收藏站。只供線上閱讀。</span></div></section>'
 if(route){
  $('.themes').remove()
  $('.drawHeading h1').textContent='沿途，有一站在等你。'
  $('.drawHeading a').textContent='重選車站 →'
  $('.drawFoot span').textContent='從所選的 '+names.length+' 站抽取 · 線上閱讀'
 }
 const stub=$('#stubText')
 $('#pass').dataset.lesson=r.id
 const clue = step
 const detail = document.createElement('div')
 detail.className = 'filmDetail'
 detail.setAttribute('aria-hidden', 'true')
 const closeUp = document.createElement('img')
 closeUp.src = p.src
 closeUp.alt = ''
 closeUp.style.transformOrigin = clue.x + '% ' + clue.y + '%'
 detail.append(closeUp)
 document.querySelector('.stub').prepend(detail)
 stub.innerHTML='<div class=unknown>？<span>未揭曉</span></div><p>'+esc(hiddenStory(r))+'</p>'+B('unlock',icon('box')+'打開車門','cta')
 document.querySelectorAll('.themes button').forEach((b,i)=>b.onclick=()=>{if(i===drawFilter)return;drawFilter=i;departure();document.querySelectorAll('.themes button')[i].focus({preventScroll:true})})
 const chime=document.createElement('button')
 chime.className='soundSwitch'
 const soundState=()=>{const on=read('bell75',false);chime.textContent=on?'到站音效 · 開':'到站音效 · 關';chime.setAttribute('aria-pressed',String(on))}
 soundState()
 chime.onclick=()=>{put('bell75',!read('bell75',false));soundState()}
 $('.drawHeading').append(chime)
 const show=()=>{
  if(!stub.isConnected||$('#pass').classList.contains('arrived'))return
  clearTimeout(timer)
  $('#pass').classList.remove('passing')
  drawnHere.push(n);put('lastStation',n);$('#pass').classList.add('arrived')
  const photo = $('.windowPhoto img')
  photo.alt = p.title
  const setPanorama = () => {
   if (photo.naturalWidth > photo.naturalHeight * 2.4) {
    photo.parentElement.classList.add('panorama')
   }
  }
  if (photo.complete) setPanorama()
  else photo.addEventListener('load', setPanorama, { once: true })
  $('.windowPhoto').insertAdjacentHTML('beforeend','<button class=passZoom data-frame="'+n+'" data-lesson="'+r.id+'" data-number="'+pictureIndices(r)[0]+'" aria-label="放大照片">⤢</button>')
  stub.innerHTML='<h2 tabindex=-1>'+n+' <em>'+r.en+'</em></h2><small>'+esc(r.lines)+'</small><h3>'+esc(lessonName(r))+'</h3><p>'+esc(essays[r.id][1].split('。')[0])+'。</p>'+A('read-'+r.id,'走進'+n+'站','cta')+B('againDraw','再抽一站 ↻')
  $('#stubText h2').focus({preventScroll:true})
  if(route&&names.length===1)$('#againDraw').replaceWith(Object.assign(document.createElement('a'),{href:'#trip',textContent:'換個行程 →',className:'replan'}))
  else $('#againDraw').onclick=()=>{departure(route);$('#unlock').focus({preventScroll:true})}
 }

 $('#unlock').onclick=()=>{
  if(read('bell75',false)&&window.AudioContext){
   try{
    const ctx=new AudioContext()
    for(const [i,hz] of [392,523.25,659.25].entries()){
     const o=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+i*.135
     o.frequency.value=hz;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.045,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+.42)
     o.connect(g);g.connect(ctx.destination);o.start(at);o.stop(at+.45)
    }
    setTimeout(()=>ctx.close(),1100)
   }catch{}
  }
  if(read('pref1',false)||matchMedia('(prefers-reduced-motion: reduce)').matches){show();return}
  const panel=$('#pass')
  panel.dataset.effect=studyFor(r).mode==='色'?'colour':themed(r,'馬賽克')?'tile':'light'
  panel.classList.add('passing')
  stub.innerHTML='<div class=journeyDots aria-hidden=true><i></i><i></i><i></i><i></i></div><h3 role=status>下一站，即將抵達。</h3><p>'+esc(hiddenStory(r))+'</p>'+B('skipFilm','跳過動畫 →','ticket')
  const clue=stub.querySelector('p')
  const revealClue=setTimeout(()=>{
   if(clue.isConnected)clue.textContent=readings[r.id][1]
  },1100)
  $('#skipFilm').onclick=()=>{clearTimeout(revealClue);show()}
  $('#skipFilm').focus({preventScroll:true})
  timer=setTimeout(show,3050)
 }
}
