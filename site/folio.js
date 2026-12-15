const lenses={'全部':null,'站色與字體':/色彩|站色|站名|字體|書法|配色/,'馬賽克':/馬賽克|方磚/,'建築空間':/大堂|天橋|屋頂|空間|隧道|天花|高架/,'公共藝術':null,'歷史記憶':/記憶|歷史|昔日|舊日|考古|原址|古蹟/,'我的足跡':null}
function themed(r,k){
 if(k==='我的足跡')return !!notes[r.id]||!!(r.id===central&&note)
 if(k==='公共藝術')return r.track.includes('C')
 return !lenses[k]||lenses[k].test([r.story,r.location,r.material,lessonName(r),studyFor(r).seen].join(' '))
}
function mapThemes(repaint,lens){
 const count=stationNames.filter(savedStation).length
 $('.filters').insertAdjacentHTML('beforebegin','<section class=culture><small>文化地圖　 /　 已收藏 '+count+' 站</small><div>'+Object.keys(lenses).map((t,i)=>'<button aria-pressed="'+(t===lens)+'">'+t+'</button>').join('')+'</div><p>● 已收藏　 ○ 待探索　 ·　 印記只記錄線上收藏</p></section>')
 const buttons=[...document.querySelectorAll('.culture button')]
 buttons.forEach((b,index)=>b.onclick=()=>{buttons.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));repaint(Object.keys(lenses)[index])})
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
function coverPage(row){
 const stops=z.ids.map(row),cover=stops[z.cover||0]||stops[0]
 return '<section class=issueCover style="--inkline:'+lineInk(cover)+'"><div class=coverTop>香港　 /　 CITY ZINE <span>私人藏本　·　03 站</span></div>'+plate(cover,'cover')+'<h1>'+esc(z.title)+'</h1><div class=spine>'+stops.map((r,i)=>'<span style="--rail:'+lineInk(r)+'"><b>0'+(i+1)+'</b> '+r.n+'</span>').join('')+'</div><p>'+esc(z.author||'我的香港車站手記')+'</p></section>'
}
function configureBook(row){
 const root=$('main article');root.classList.add('issueEdit')
 $('#name').insertAdjacentHTML('beforebegin','<label for=name>小誌題名</label>')
 $('#name').insertAdjacentHTML('afterend','<div class=editOptions><label>署名（選填）<input id=author maxlength=35 value="'+esc(z.author)+'" placeholder="我的筆名"></label><label>封面相片<select id=coverChoice>'+choices(z.ids.map(id=>row(id).n),z.ids[z.cover||0]?row(z.ids[z.cover||0]).n:'')+'</select></label><label>內頁版式<select id=layoutChoice>'+choices(['攝影大圖','左右對讀'],z.layout)+'</select></label></div><div id=coverSample></div>')
 function sample(){if(z.ids.length)$('#coverSample').innerHTML=coverPage(row)}
 $('#coverChoice').onchange=e=>{z.cover=e.target.selectedIndex;put('zine75',z);sample()}
 $('#author').oninput=e=>{z.author=e.target.value;put('zine75',z);sample()}
 $('#layoutChoice').onchange=e=>{z.layout=e.target.value;put('zine75',z)}
 $('#name').addEventListener('input',sample)
 sample()
}
function bindIssue(row,book,text){
 const pages=[...document.querySelectorAll('.chapter')].map(e=>{e.querySelectorAll(':scope > button').forEach(b=>b.remove());e.querySelectorAll('img').forEach(im=>im.loading='eager');return e.outerHTML})
 main.innerHTML='<article class="issue '+(z.layout==='左右對讀'?'spreadView':'')+'"><div class=issueNav>'+B('backEdit','← 編輯')+B('download','下載文字')+B('print','列印 / PDF')+'</div><div class=pages>'+coverPage(row)+pages.join('')+'<section class=endSheet><small>後記　/　香港車站手記</small><h2>'+esc(z.title)+'</h2><p class=memo>'+esc(z.thought)+'</p>'+z.ids.map(id=>seal(row(id))).join('')+'<p>依手記次序編排，僅供私人閱讀。</p></section></div><div class=pageTurn>'+B('flipBack','← 上一頁')+'<span role=status></span>'+B('flipNext','下一頁 →')+'</div></article>'
 const items=[...document.querySelectorAll('.pages>section')]
 let index=0
 function turn(n){
  index=Math.min(items.length-1,Math.max(0,n))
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
 $('#print').onclick=async()=>{await Promise.all([...document.querySelectorAll('.pages img')].map(im=>im.decode().catch(()=>{})));window.print()}
 turn(0)
}
