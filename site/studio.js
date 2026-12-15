// Interpretations are editorial. Image framing is in CSS and leaves source files intact.
const readings={
 'V18-001':['如果彩虹失去顏色','扶梯旁的色帶','幕門後的色帶','先把顏色抽走，留意哪幾道色帶開始混在一起。再恢復彩色，看看你認出站名靠的是排列、明暗，還是顏色的次序。'],
 'V18-002':['用方磚畫一顆鑽石','遠看菱形','近看方磚','每片小磚都是方的，輪廓卻可以是斜的。試着點亮下面的方格，改變亮點的間距，看看甚麼時候會讀成一個完整形狀。'],
 'V19-006':['兩種字，兩種閱讀速度','記住地名','趕着轉車','把視線從行草移到箭嘴。大字讓視線跟着筆勢走，對齊的字列則讓人快速跳到所需的一行。想像只剩三秒，你會看哪裏？'],
 'V17-012':['同一片天花，走兩個方向','去程看竹','回程讀福','來回切換兩個方向。橫板各自遮住了另一面的筆畫。把「竹」和「福」用廣東話連起來，走路的人就讀出了一句祝福。'],
 'V17-003':['坐在樓房的哪一層？','座面下的小窗','靠背上的樓群','比較窗格和座面的相對高度。小窗把整張椅子的尺度變成一幢樓，人一坐下，身體就會改變這幅街景。'],
 'V17-007':['在人群裏讀一個動作','手與袋子','頭頂的小鳥','把畫面推近，視線從一群人縮小到一個姿勢。假如拿走小鳥，這個等候的瞬間還會讓你停下來嗎？'],
 'V17-005':['大堂裏的兩種速度','靠牆停留','橫過大堂','沿着展櫃想像一條慢線，再沿地面想像一條快線。兩條線在哪裏可能相交？相片只記錄一刻，不能用來量度實際人流。'],
 'V20-004':['一隻鳥，兩種背景','黃色鳥籠','深色鳥籠','同樣是白色的鳥，兩邊襯底的深淺卻不一樣。切成黑白比較輪廓，再想想鳥籠怎樣把街市的記憶帶回家中。'],
 'V17-010':['把海面當作時間表','較亮的水面','較暗的水面','兩個局部都來自同一面牆。色差令我們感到時間正在改變，但單憑深淺，不能斷定照片拍於早上還是傍晚。'],
 'V19-011':['如果山石也能照鏡','反射的表面','','把照片從遠景推近，凹凸的輪廓讓你聯想到天然山石，亮面上的環境倒影又把視線帶回車站。'],
 'V18-014':['去掉黃色，還能讀字嗎？','黑字與黃底','','慢慢把色彩調到零。當牆身失去鮮黃，黑字仍然清楚。這說明色相和明暗各自承擔了不同的辨識工作。']
}
function installStudio(r){
 const t=studyFor(r)
 if(t.refOnly)return
 const custom=readings[r.id],first=t.steps[0],tone=t.mode==='色'||['V18-001','V20-004','V17-010','V19-006','V17-008','V18-004','V18-005','V18-015'].includes(r.id)
 const title=custom?.[0]||r.material.split('、')[0]+'　/　'+(tone?'從彩色讀到黑白':t.mode==='較'?'把兩個角度放在一起看':t.mode==='線'?'沿着畫面讀兩處細節':'從全景走近細節')
 const text=custom?.[3]||t.link.replace('揭曉後，','')
 const tools=$('.photoTools')
 tools.insertAdjacentHTML('afterbegin',B('lookCloser',title+' ↓','inkTool'))
 const block=document.createElement('section')
 block.className='studioBlock'
 block.innerHTML='<div class=scopeWindow><div id=scopeImage></div><div id=scopeCredit></div></div><div class=scopePanel><small>'+r.n+'　 /　 設計觀察室</small><h2 tabindex=-1>'+esc(title)+'</h2><div class=scopeTabs>'+t.steps.map((s,i)=>'<button aria-pressed="'+(!i)+'">'+esc(custom?.[i+1]||('細節 0'+(i+1)))+'</button>').join('')+'</div><p id=scopeHint aria-live=polite></p><label>觀看距離 <input type=range id=distance min=100 max=360 value=250 step=5><output id=scaleRead></output></label>'+(tone?'<label>色彩 <input id=chroma type=range min=0 max=100 value=100><output id=chromaRead></output></label>':'')+'<p>'+esc(text)+'</p>'+B('toNotes','寫下我的發現 ↓','link')+'</div>'
 $('.photoEssay').after(block)
 
 const pair=t.steps.length===2
 let split=false
 if(pair){
  $('.scopeTabs').insertAdjacentHTML('beforeend',B('pairView','並排對照',''))
  $('#pairView').setAttribute('aria-pressed','false')
  $('#pairView').onclick=()=>choose(2)
 }
 function zoom(){
  const pct=+$('#distance').value
  for(const photo of block.querySelectorAll('#scopeImage img')){
  const factor=pct/100
  const offset=v=>Math.max(100-pct,Math.min(0,50-factor*v))
  photo.style.transform='translate('+offset(photo.dataset.x)+'%,'+offset(photo.dataset.y)+'%) scale('+factor+')'
  $('#scaleRead').value=(pct/100).toFixed(2)+'×'
  if(tone){photo.style.filter='saturate('+$('#chroma').value+'%)';$('#chromaRead').value=$('#chroma').value+'%'}
  }
 }
 function choose(i){
  split=i===2
  const list=split?t.steps:[t.steps[i]]
  block.classList.toggle('paired',split)
  $('#scopeImage').innerHTML=list.map((s,k)=>{
   const p=lensPhotos(r.n)[s.pic]
   return '<button aria-label="打開完整照片　'+esc(p.title)+'" data-frame="'+r.n+'" data-lesson="'+r.id+'" data-number="'+s.pic+'"><img loading=lazy src="'+p.src+'" alt="'+esc(p.title)+'" data-x="'+s.x+'" data-y="'+s.y+'" style="transform-origin:0 0">'+(split?'<b>0'+(k+1)+'</b>':'')+'</button>'
  }).join('')
  $('#scopeCredit').innerHTML=[...new Set(list.map(s=>s.pic))].map(j=>{const p=lensPhotos(r.n)[j];return esc(p.title)+'　/　'+p.year}).join('<br>')
  $('#scopeHint').textContent=split?custom[1]+'　↔　'+custom[2]:pair?'0'+(i+1)+'　／　'+(t.steps[0].pic===t.steps[1].pic?'同一張照片的兩處細節':'兩個視角'):'拉近看局部，拉遠看全景'
  block.querySelectorAll('.scopeTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  zoom()
 }
 block.querySelectorAll('.scopeTabs button').forEach((b,i)=>b.onclick=()=>choose(i))
 $('#distance').oninput=zoom
 if(tone)$('#chroma').oninput=zoom
 $('#lookCloser').onclick=()=>{block.querySelector('h2').focus({preventScroll:true});block.scrollIntoView({block:'start'})}
 $('#toNotes').onclick=()=>$('#obs').focus()
 choose(0)
 moreStudy(r,block)
 if(r.id==='V18-002')tileActivity(block,r.id)
}
function tileActivity(block,id){
 const initial=Array.from({length:49},(_,i)=>Math.abs(i%7-3)+Math.abs(Math.floor(i/7)-3)===3)
 const key='mosaic-'+id
 let pattern=read(key,initial.slice())
 const board=document.createElement('section')
 board.className='tilesLab'
 board.innerHTML='<div class=tileBoard aria-label="七行七列設計練習"></div><div><small>排列練習　 /　 非車站原圖</small><h3>讓方格轉一個方向</h3><p>點一下方磚改變明暗。再看縮小的圖案，斜線還連得起來嗎？</p><div class=miniTiles aria-hidden=true></div>'+B('blankTiles','清空方格')+'　'+B('restoreTiles','回到菱形')+'<p id=tileMsg role=status></p></div>'
 block.after(board)
 for(let i=0;i<49;i++){
  const b=document.createElement('button')
  b.ariaLabel='第'+(Math.floor(i/7)+1)+'行第'+(i%7+1)+'格'
  b.onclick=()=>{pattern[i]=!pattern[i];draw(true)}
  $('.tileBoard').append(b);$('.miniTiles').append(document.createElement('i'))
 }
 function draw(save){
  board.querySelectorAll('.tileBoard button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(pattern[i]));$('.miniTiles').children[i].classList.toggle('shine',pattern[i])})
  if(save)$('#tileMsg').textContent=put(key,pattern)?'練習已保存在這台裝置。':'未能儲存。'
 }
 $('#blankTiles').onclick=()=>{pattern=initial.map(()=>false);draw(true)}
 $('#restoreTiles').onclick=()=>{pattern=initial.slice();draw(true)}
 draw(false)
}
