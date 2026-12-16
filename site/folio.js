const lenses={'全部':null,'站色與字體':/色彩|站色|站名|字體|書法|配色/,'馬賽克':/馬賽克|方磚/,'建築空間':/大堂|天橋|屋頂|空間|隧道|天花|高架/,'公共藝術':null,'歷史記憶':/記憶|歷史|昔日|舊日|考古|原址|古蹟/,'我的足跡':null}
function themed(r,k){
 if(k==='色彩地圖')return !!stationSamples[r.n]
 if(k==='我的足跡')return !!notes[r.id]||!!(r.id===central&&note)
 if(k==='公共藝術')return r.track.includes('C')
 return !lenses[k]||lenses[k].test([r.story,r.location,r.material,lessonName(r),studyFor(r).seen].join(' '))
}
function mapThemes(repaint,lens){
 const count=stationNames.filter(savedStation).length
 $('.filters').insertAdjacentHTML('beforebegin','<section class=culture><small>文化地圖　 /　 已收藏 '+count+' 站</small><div>'+['全部','色彩地圖','我的足跡',...Object.keys(lenses).slice(1,-1)].map((t,i)=>'<button data-lens="'+t+'" aria-pressed="'+(t===lens)+'">'+t+'</button>').join('')+'</div><p>● 已收藏　 ○ 待探索　 ·　 印記只記錄線上收藏</p></section>')
 const buttons=[...document.querySelectorAll('.culture button')]
 buttons.forEach((b,index)=>b.onclick=()=>{buttons.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));repaint(b.dataset.lens)})
}
function relatedStops(r){
 const g=comparisons.find(c=>c.ids.includes(r.id))
 const ids=r.id==='V17-005'?['V20-001','V17-010']:g.ids.filter(id=>catalog[id].n!==r.n)
 return '<section class=connection><small>接着讀　/　跨站對照</small><p>'+esc(r.id==='V17-005'?'哪些通道也能成為展廳？':g.question)+'</p>'+ids.slice(0,2).map(id=>A('read-'+id,catalog[id].n+' ↗','ticket')).join(' ')+'</section>'
}
function lineInk(r){return Object.values(lineKeys).find(([s])=>r.lines.split('、').includes(s))?.[1]||'#103e35'}
function seal(r){return '<span class=chop aria-label="已收藏 '+r.n+'"><small>香港</small><strong>'+r.code+'</strong><small>藏票</small></span>'}
function ticketEntry(id,r,e,source){
 const selected=z.ids.includes(id)
 return '<section class="record railTicket" data-id="'+id+'" style="--inkline:'+lineInk(r)+'"><div class=ticketPicture>'+plate(r,'',id==='feature'?0:pictureIndices(r)[0])+'</div><div class=ticketCopy>'+seal(r)+'<small>HONG KONG　 /　'+r.id+'</small><h2>'+r.n+'</h2><b>'+r.en+'</b><p class=railDate>'+esc(e.kind||'數碼試讀')+'　'+esc(e.date||'日期未載')+'</p><h3>'+esc(id==='feature'?'上環以後':lessonName(r))+'</h3><p>'+esc(e.lesson||r.story)+'</p>'+(e.obs||e.text?'<blockquote class=memo>'+esc([e.obs,e.text].filter(Boolean).join('\n'))+'</blockquote>':'')+'<div class=ticketActions>'+B('add'+id,selected?'✓ 移出小誌':'＋ 選入小誌',selected?'ticket':'inkTool')+A(id==='feature'?'edit':'read-'+id,'回看與修改')+ext(source,'出處')+B('del'+id,'刪除')+'</div></div></section>'
}
function issueChapter(id,r,entry,index,source){
 const picture=id==='feature'?0:pictureIndices(r)[0]
 const date=entry.date?'<time>'+esc(entry.date)+'</time>':''
 const notes=[entry.obs,entry.text].filter(Boolean).map(t=>'<p class="memo">'+esc(t)+'</p>').join('')
 return '<section class="chapter postcard" style="--stripe:'+lineInk(r)+'">'+
  '<div class="issueFolio"><b>0'+(index+1)+'　/　'+r.code+'</b>'+date+'</div>'+
  plate(r,'',picture)+'<div class="zStory"><small>'+r.n+'</small><h3>'+esc(id==='feature'?'上環以後':lessonName(r))+'</h3>'+
  '<p>'+esc(entry.lesson||r.story)+'</p>'+notes+
  (id==='feature'?'':'<p class="inkReading">'+esc(essays[id][1])+'</p>')+
  ext(source,'來源')+'</div></section>'
}
function coverPage(row){
 const stops=z.ids.map(row),cover=stops[z.cover||0]||stops[0]
 return '<section class=issueCover style="--inkline:'+lineInk(cover)+'"><div class=coverTop>香港　 /　 CITY ZINE <span>BETWEEN STOPS</span></div>'+plate(cover,'cover',z.ids[z.cover||0]==='feature'?0:pictureIndices(cover)[0])+'<h1>'+esc(z.title)+'</h1><div class=spine>'+stops.map((r,i)=>'<span style="--rail:'+lineInk(r)+'"><b>0'+(i+1)+'</b> '+r.n+'</span>').join('')+'</div><p>'+esc(z.author||'我的香港車站手記')+'</p></section>'
}
function configureBook(row){
 const root=$('main article');root.classList.add('issueEdit')
 $('#name').insertAdjacentHTML('beforebegin','<label for=name>小誌題名</label>')
 $('#name').insertAdjacentHTML('afterend','<div class=editOptions><label>署名（選填）<input id=author maxlength=35 value="'+esc(z.author||'')+'" placeholder="我的筆名"></label><label>封面相片<select id=coverChoice>'+choices(z.ids.map(id=>row(id).n),z.ids[z.cover||0]?row(z.ids[z.cover||0]).n:'')+'</select></label><label>內頁版式<select id=layoutChoice>'+choices(['攝影大圖','左右對讀'],z.layout)+'</select></label></div><div id=coverSample></div>')
 function sample(){$('#coverSample').innerHTML=z.ids.length?coverPage(row):'<div class="blankCover"><img src="mystery-stop.svg" alt=""><strong>CITY ZINE</strong><span>BETWEEN STOPS</span></div>'}
 $('#coverChoice').onchange=e=>{z.cover=e.target.selectedIndex;put('zine75',z);sample()}
 $('#author').oninput=e=>{z.author=e.target.value;put('zine75',z);sample()}
 $('#layoutChoice').onchange=e=>{z.layout=e.target.value;put('zine75',z)}
 $('#name').addEventListener('input',sample)
 sample()
}
function bindIssue(row,book,text){
 const pages=[...document.querySelectorAll('#zChapters .chapter')].map(e=>{e.querySelectorAll(':scope > button').forEach(b=>b.remove());e.querySelectorAll('img').forEach(im=>im.loading='eager');return e.outerHTML})
 main.innerHTML='<article class="issue '+(z.layout==='左右對讀'?'spreadView':'')+'"><div class=issueNav>'+B('backEdit','← 編輯')+B('download','下載文字')+B('print','列印 / PDF')+'</div><div class=pages>'+coverPage(row)+pages.join('')+'<section class=endSheet><small>後記　/　香港車站手記</small><h2>'+esc(z.title)+'</h2><p class=memo>'+esc(z.thought||z.author||'')+'</p>'+z.ids.map(id=>seal(row(id))).join('')+'<p>站間　／　香港車站手記</p></section></div><div class=pageTurn>'+B('flipBack','← 上一頁')+'<span role=status></span>'+B('flipNext','下一頁 →')+'</div></article>'
 const nav=$('.issueNav')
 nav.insertAdjacentHTML('afterend','<p class="pdfHelp">在列印視窗選「另存為 PDF」，紙張選 A4，關閉頁首及頁尾。</p><div class="pageJumps"></div>')
 const jumps=$('.pageJumps')
 for(const title of ['封面',...z.ids.map(id=>row(id).n),'後記']){
  const i=jumps.children.length
  const button=document.createElement('button')
  button.textContent=title
  button.onclick=()=>turn(i)
  jumps.append(button)
 }
 const items=[...document.querySelectorAll('.pages>section')]
 let index=0
 function turn(n){
  index=Math.min(items.length-1,Math.max(0,n))
  Array.from(jumps.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
  items.forEach((el,i)=>el.classList.toggle('offPage',i!==index))
  $('#flipBack').disabled=!index;$('#flipNext').disabled=index===items.length-1
  $('.pageTurn span').textContent=(index+1)+' / '+items.length
  scrollTo(0,0)
 }
 $('#flipNext').onclick=()=>turn(index+1);$('#flipBack').onclick=()=>turn(index-1)
 let start
 const region=$('.pages')
 region.tabIndex=0
 region.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 region.addEventListener('touchend',e=>{if(!start)return;const end=e.changedTouches[0],dx=start.clientX-end.clientX;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(start.clientY-end.clientY)*2)turn(index+Math.sign(dx));start=null},{passive:true})
 $('.issue').onkeydown=e=>{if(e.key==='ArrowRight')turn(index+1);if(e.key==='ArrowLeft')turn(index-1)}
 $('#backEdit').onclick=book;$('#download').onclick=()=>download((z.author?z.author+'\n':'')+text)
 const printButton=$('#print')
 printButton.onclick=async()=>{
  printButton.disabled=true
  try{
   await Promise.all([...region.querySelectorAll('img')].map(image=>{
    image.loading='eager'
    return image.decode()
   }))
   if(region.isConnected)window.print()
  }catch{
   $('.pdfHelp').textContent='相片未能載入，請重新開啟預覽。'
  }finally{printButton.disabled=false}
 }
 region.focus({preventScroll:true})
 turn(0)
}
function passport(){
 const saved=stationNames.filter(savedStation)
 const recent=catalog[read('resume75','')]
 const featured=recent||primary(saved[0]||'油塘')
 const heading=recent?'繼續閱讀':saved.length?'重溫收藏':'第一站，從這裏開始'
 const stamps=saved.map(n=>{
  const lesson=catalog[atlas[n].lessons.find(id=>notes[id])]||primary(n)
  return '<a class="inkStamp" style="--stamp:'+lineInk(lesson)+'" href="#read-'+lesson.id+'"><b>'+lesson.code+'</b><span>'+n+'</span></a>'
 }).join('')
 const cover=document.createElement('section')
 cover.className='passport'
 cover.innerHTML='<div class="passLeaf"><small>BETWEEN STOPS　/　HK</small><h1>我的探索手冊</h1><strong>'+saved.length+' <i>/ 98</i></strong><progress aria-label="已收藏車站" max="98" value="'+saved.length+'"></progress><div class="stampList">'+stamps+'</div></div>'+
 '<a class="nextLeaf" href="#read-'+featured.id+'"><img alt="" src="'+photoURL(featured)+'"><div><small>'+heading+'</small><h2>'+featured.n+'</h2><span>'+esc(lessonName(featured))+'</span> ↗</div></a>'
 $('main article h1').previousElementSibling.remove()
 $('main article h1').replaceWith(cover)
}
function ticketIndex(){
 const records=[...document.querySelectorAll('.railTicket')]
 if(!records.length)return
 const rail=document.createElement('div')
 rail.className='ticketRail'
 records.forEach(record=>{
  const print=document.createElement('button')
  print.className='inkTool'
  print.textContent='列印車票'
  print.onclick=()=>{
   record.classList.add('printTicket')
   window.addEventListener('afterprint',()=>record.classList.remove('printTicket'),{once:true})
   window.print()
  }
  record.querySelector('.ticketActions').prepend(print)
  const button=document.createElement('button')
  const code=record.querySelector('.chop strong').textContent
  button.style.setProperty('--rail',record.style.getPropertyValue('--inkline'))
  button.innerHTML='<b>'+esc(code)+'</b><span>'+esc(record.querySelector('h2').textContent)+'</span>'
  button.onclick=()=>{
   record.tabIndex=-1
   record.focus({preventScroll:true})
   record.scrollIntoView({block:'start',behavior:read('pref1',false)?'instant':'auto'})
  }
  rail.append(button)
 })
 const search=$('#findNote')
 search.closest('.filters').after(rail)
 const sync=()=>records.forEach((record,i)=>rail.children[i].hidden=record.hidden)
 search.addEventListener('input',sync)
 $('#kind').addEventListener('change',sync)
}
