// Select named stations only. No routing or live travel assumptions.
let routePool=[]
function routeForm(){
 const old=read('setup5',{}), stored=read('routeChoice',{})
 const plan={prefer:'少轉綫',exclude:[],from:old.from||'尖沙咀',to:atlas[old.to]?old.to:'九龍',via:old.via||'略過',avoid:old.avoid??true,topic:'全部',...stored}
 const stationList=stationNames.slice().sort((a,b)=>a.localeCompare(b,'zh-HK'))
 const stop=(id,name)=>'<label>'+name+'<select id="'+id+'">'+choices(id==='via'?['略過',...stationList]:stationList,plan[id])+'</select></label>'
 main.innerHTML=`<section class=routeBook><div class=routeTop>${A('draw','← 隨機盲盒')}<small>香港　 /　 行程選站</small></div>
 <div class=routeLayout><div class=routeSetup><h1>沿途，讀一座城。</h1>
 <p>選兩個熟悉的站，抽一段平日錯過的故事。</p>
 <div class=routeLine>${stop('from','出發站')}<button id=swap aria-label="對調出發站與目的地">⇄</button>${stop('to','目的地')}</div>
 <div class=viaLine>${stop('via','途經站（選填）')}<label>感興趣的故事<select id=topic>${choices(['全部','建築與識別','歷史與文物','公共藝術'],plan.topic)}</select></label></div>
 <div id=tracks></div><label class=skipSaved><input type=checkbox id=avoid>跳過已收藏站</label>
 <div id=routeReport aria-live=polite></div><div id=routeButtons></div>
 <div class=routeNote>線上抽課 · 不含機場快綫及特殊站，不代表實際車程。</div></div>
 <section class=routeAlbum aria-label="沿途相片"><div id=posters></div><div id=editor></div></section></div>
 <section class=extraTrip><div><small>想多走一步？</small><h2>試排一段探索行程</h2>比較閘內順路與出閘深度探索，試算時間和預算。僅供模擬。</div>${A('demo','設定模擬行程 →','ticket')}</section></section>`
 $('#avoid').checked=plan.avoid
 function update(){
  for(let k of ['from','to','via','topic'])plan[k]=$('#'+k).value
  plan.avoid=$('#avoid').checked
  put('routeChoice',plan)
  let raw=[plan.from,plan.via,plan.to].filter(n=>atlas[n]),ns=[...new Set(raw)]
  let path=itinerary(raw,plan,update)
  let rows=path.flatMap(n=>atlas[n].lessons.map(id=>catalog[id]))
  let base=rows.filter(r=>eligible(r)&&!studyFor(r).refOnly)
  const topic={'建築與識別':'A','歷史與文物':'B','公共藝術':'C'}[plan.topic]
  let matched=base.filter(r=>!topic||r.track.includes(topic))
  routePool=matched.filter(r=>!plan.avoid||!savedStation(r.n))
  let count=new Set(routePool.map(r=>r.n)).size
  const dup=ns.length!==raw.length
  const reason=path.length===0?'請加入至少一站或更改路綫。':dup?'有車站重複了，請換一站。':!base.length?'所選站只供自行閱讀，可從相片進入課堂。':!matched.length?'這幾站暫時沒有這類故事。':!count?'符合條件的站都已收藏。':''
  $('#routeReport').textContent=reason||(count+' 站 · '+routePool.length+' 堂課可選'+(count<path.length?'　部分車站只供自行閱讀':''))
  $('#routeButtons').innerHTML=reason?(dup?B('fixRoute','換一個重複站','ticket'):!base.length?A('draw','從其他車站抽取','ticket'):B('fixRoute',!matched.length?'看看所有主題':'重溫已收藏站','ticket')):B('travelDraw',icon('box')+(routePool.length===1?'打開這一站的故事':'抽一站，看看沿途'),'cta')
  $('#posters').innerHTML=ns.map((n,i)=>{
   const r=rows.find(r=>r.n===n&&routePool.includes(r))||primary(n)
   const p=lensPhotos(n)[pictureIndices(r)[0]]
   return A('read-'+r.id,'<img src="'+p.src+'" alt="'+esc(p.title)+'"><div><small>0'+(i+1)+'　/　'+r.en+'</small><strong>'+n+'</strong><span>'+esc(lessonName(r))+'</span></div><b>↗</b>','routePrint')
  }).join('')
  $('#editor').textContent=ns.includes('尖沙咀')&&ns.includes('九龍')?'從尖沙咀的黑黃站名，到九龍站上方的廣場。人在地下，怎樣認出自己身在何處？':'沿途一問　／　'+primary(ns[0]).prompt
  if($('#fixRoute'))$('#fixRoute').onclick=()=>{
   if(dup){if(plan.via===plan.from||plan.via===plan.to)$('#via').value='略過';if(plan.from===plan.to)$('#to').value=stationList.find(n=>!ns.includes(n)&&baseStation(n))}
   else if(!matched.length)$('#topic').value='全部';else $('#avoid').checked=false
   update();($('#travelDraw')||$('#fixRoute')||$('#from')).focus()
  }
  if($('#travelDraw'))$('#travelDraw').onclick=()=>{location.hash='route-draw'}
 }
 function baseStation(n){return atlas[n].lessons.some(id=>eligible(catalog[id]))}
 $('#swap').onclick=()=>{const x=$('#from').value;$('#from').value=$('#to').value;$('#to').value=x;update()}
 $('.extraTrip a').onclick=()=>put('setup5',{...read('setup5',{}),from:plan.from,to:plan.to,via:plan.via,avoid:plan.avoid,topic:({'全部':'隨機','建築與識別':'隨機','公共藝術':'公共藝術','歷史與文物':'歷史'})[plan.topic]})
 $('.routeSetup').onchange=e=>{if(['from','via','to'].includes(e.target.id))plan.exclude=[];update()}
 update()
}
function routeReveal(){
 routeForm()
 if(!$('#travelDraw'))return
 departure(routePool)
}

