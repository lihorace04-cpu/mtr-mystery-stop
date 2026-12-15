// Static line order, not a timetable. Exclude Airport Express and special stations.
function journeyPath(from,to,prefer){
 const q=[{stop:from,line:'',cost:0,path:[]}],done=new Set()
 while(q.length){
  q.sort((a,b)=>a.cost-b.cost)
  const v=q.shift(),key=v.stop+'|'+v.line
  if(done.has(key))continue
  done.add(key)
  if(v.stop===to)return v.path
  function add(stop,line){
   if(!stop||restricted.includes(stop))return
   const change=v.line&&v.line!==line&&v.line!=='walk'
   const cost=v.cost+(prefer==='少轉綫'?1:100)+(change||(!v.line&&line==='walk')?(prefer==='少轉綫'?100:1):0)
   q.push({stop,line,cost,path:v.path.concat({stop,line})})
  }
  for(const [id,list] of Object.entries(linesDB)){
   const i=list.indexOf(v.stop)
   if(i<0||id.startsWith('AEL'))continue
   add(list[i-1],id);add(list[i+1],id)
  }
  add(({中環:'香港',香港:'中環',尖沙咀:'尖東',尖東:'尖沙咀'})[v.stop],'walk')
 }
 return null
}
function itinerary(raw,plan,update){
 const box=$('#tracks'),exclude=plan.exclude||[]
 const blocked=raw.some(n=>restricted.includes(n))
 const legs=raw.slice(1).map((n,i)=>journeyPath(raw[i],n,plan.prefer))
 const valid=!blocked&&legs.every(Boolean)
 const path=valid?[{stop:raw[0]},...legs.flat()]:[]
 box.innerHTML='<div class=sortRide>'+['少轉綫','少經站','只選指定站'].map(x=>'<button aria-pressed="'+(plan.prefer===x)+'">'+x+'</button>').join('')+'</div>'
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{plan.prefer=b.textContent;update();[...box.querySelectorAll('button')].find(a=>a.textContent===b.textContent)?.focus({preventScroll:true})})
 const chosen=plan.prefer==='只選指定站'
 const nodes=chosen?raw.map(stop=>({stop})):path
 if(!nodes.length){box.insertAdjacentHTML('beforeend','<p>這段行程未能推算，請改選「只選指定站」或更換車站。</p>');return []}
 box.insertAdjacentHTML('beforeend','<div class=railList>'+nodes.map(({stop,line},i)=>{
 const l=line==='walk'?['步行接駁 · 閘區及車費另核','#555']:lineKeys[line?.slice(0,3)]
 const change=l&&line!==nodes[i-1]?.line
 const eligibleStop=atlas[stop].lessons.some(id=>eligible(catalog[id])&&!studyFor(catalog[id]).refOnly)
 return (change?'<b style="color:'+l[1]+'">'+l[0]+'</b>':'')+'<button style="--rail:'+(l?.[1]||'#104035')+'" data-stop="'+stop+'" aria-pressed="'+!exclude.includes(stop)+'" '+(!eligibleStop?'disabled':'')+'>'+stop+'</button>'
 }).join('')+'</div><small>點站名排除或加入。按站序示意，分支轉乘及出閘要求須另核。</small>')
 box.querySelectorAll('[data-stop]').forEach((b,i)=>b.onclick=()=>{const n=b.dataset.stop;plan.exclude=exclude.includes(n)?exclude.filter(x=>x!==n):[...exclude,n];update();box.querySelectorAll('[data-stop]')[i]?.focus({preventScroll:true})})
 return [...new Set(nodes.map(x=>x.stop))].filter(n=>!exclude.includes(n))
}
