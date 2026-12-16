const lineKeys={ISL:['港島綫','#1876ae'],TWL:['荃灣綫','#bc3725'],KTL:['觀塘綫','#388751'],TML:['屯馬綫','#955238'],EAL:['東鐵綫','#3999b7'],TCL:['東涌綫','#d47919'],AEL:['機場快綫','#216a66'],SIL:['南港島綫','#8c991b'],TKL:['將軍澳綫','#764887'],DRL:['迪士尼綫','#b74d77']}
// Approximate screen swatches for NCS samples documented in the lesson catalogue.
const stationSamples={
 石硤尾:['#738735'],黃大仙:['#f5ce25'],樂富:['#72794e'],大窩口:['#a3b749'],
 葵興:['#655233'],葵芳:['#435e36'],尖沙咀:['#f5e530'],中環:['#c22f2d','#a43230'],荔枝角:['#ef5123']
}
function drawMap(names,line,matched={},lens='全部'){
 const host=$('#mapHost')

 if(drawMap.previous){drawMap.previous.stop();drawMap.previous.remove()}
 host.innerHTML='<section class="mapgrid geoGrid"><div><div id="geoView" aria-label="香港車站地圖"></div><div class="geoTools"><button id="fitRail">全線總覽</button><button id="focusRail">返回所選站</button></div><small>站間連線僅示意方向，不代表實際軌道。</small></div><aside id=spot aria-live="polite"></aside></section><details class=info><summary>各綫圖例與站名表</summary>'+Object.entries(lineKeys).map(([code,[l,c]])=>'<p style="border-left:6px solid '+c+';padding-left:10px">'+l+'</p>'+names.filter(n=>atlas[n].line.includes(l)).map(n=>A('station-'+(matched[n]||primary(n)).id,n+'　','')).join('')).join('')+'</details>'
 const colour=lens==='色彩地圖'
 host.classList.toggle('pigments',colour)
 const tools=host.querySelector('.geoTools')
 tools.insertAdjacentHTML('beforeend','<button id="wideMap" aria-pressed="false">全螢幕</button>')
 tools.querySelector('#wideMap').onclick=()=>{
  const wide=host.classList.toggle('wide')
  const center=map.getCenter()
  requestAnimationFrame(()=>{
   map.invalidateSize({pan:false})
   if(names.length<98)fit()
   else map.setView(center,map.getZoom(),{animate:false})
  })
  $('#wideMap').textContent=wide?'退出全螢幕':'全螢幕'
  $('#wideMap').setAttribute('aria-pressed',String(wide))
 }
 host.onkeydown=e=>{if(e.key==='Escape'&&host.classList.contains('wide'))$('#wideMap').click()}
 const view=$('#geoView'), map=drawMap.previous=L.map(view,{preferCanvas:true,minZoom:9,maxZoom:17,zoomSnap:.25,attributionControl:false,maxBounds:[[22,113.6],[22.8,114.7]],scrollWheelZoom:matchMedia('(pointer:fine)').matches})
 const reduced=read('pref1',false)||matchMedia('(prefers-reduced-motion: reduce)').matches
 const fit=()=>map.fitBounds(names.map(n=>stationGeo[n]),{paddingTopLeft:[34,view.clientWidth<350?98:55],paddingBottomRight:[34,host.classList.contains('wide')?112:68],maxZoom:15,animate:false})
 let selected=names.includes(lastMapStation)?lastMapStation:names.length===98?'尖沙咀':names[0]
 if(names.length===98)map.setView(stationGeo[selected],13.25)
 else fit()
 const credits=L.control.attribution({prefix:false}).addTo(map)
 if(typeof hkVectors==='undefined'){
 let script=document.querySelector('script[data-streets]')
 if(!script){
 script=document.createElement('script')
 script.dataset.streets='1'
 script.src='hk-streets.js'
 document.head.appendChild(script)
 }
 const fallback=L.geoJSON(hkCoast,{interactive:false,style:{fillColor:'#f3ead5',fillOpacity:1,weight:1,color:'#758e85'}}).addTo(map)
 credits.addAttribution('Natural Earth')
 script.addEventListener('load',()=>{
 if(!view.isConnected||drawMap.previous!==map)return
 map.removeLayer(fallback);credits.removeAttribution('Natural Earth')
 streetAtlas(map,credits)
 },{once:true})
 script.addEventListener('error',()=>script.remove(),{once:true})
 }else streetAtlas(map,credits)
 L.control.scale({imperial:false,maxWidth:80}).addTo(map)
 const routes={...linesDB,'EAL RAC':['沙田','馬場','大學']}
 for(const [k,stops] of Object.entries(routes).sort(([a],[b])=>Number(lineKeys[a.slice(0,3)][0]===line)-Number(lineKeys[b.slice(0,3)][0]===line))){
 const [title,color]=lineKeys[k.slice(0,3)]
 L.polyline(stops.map(n=>stationGeo[n]),{color,interactive:false,weight:line===title?5:3,opacity:colour?.19:line&&line!==title?.16:.85,dashArray:k.endsWith('RAC')?'4 5':null}).addTo(map)
 }
 const pins=new Map()
 for(const n of names){
 const m=L.marker(stationGeo[n],{title:n,icon:L.divIcon({className:'railDot',iconSize:[24,24],html:'<i></i><span>'+n+'</span>'})}).addTo(map)
 const el=m.getElement()
 if(colour){
  const [a,b=a]=stationSamples[n]
  el.firstChild.style.background='linear-gradient(90deg,'+a+' 50%,'+b+' 50%)'
 }
 el.setAttribute('aria-label',n)
 if(matchMedia('(hover:hover)').matches){
  const photo=photoURL(matched[n]||primary(n))
  m.bindTooltip('<img width="118" height="72" style="object-fit:cover" src="'+photo+'" alt="">',{direction:'top',offset:[0,-10]})
 }
 el.classList.toggle('kept',!!savedStation(n))
 m.on('click',()=>pick(n,true))
 el.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();pick(n,true)}})
 pins.set(n,m)
 }
 function label(){
 if(!view.isConnected)return
 const boxes=[],size=map.getSize()
 const dots=names.map(n=>map.latLngToContainerPoint(stationGeo[n]))
 for(const n of [selected,...names.filter(s=>s!==selected)]){
 const marker=pins.get(n),el=marker.getElement(),p=map.latLngToContainerPoint(marker.getLatLng())
 const w=el.lastChild.offsetWidth+8,x=p.x,y=p.y
 const show=n===selected||x>=w/2&&x<=size.x-w/2&&y>=0&&y<=size.y-32&&!dots.some(d=>Math.abs(d.x-x)<w/2+7&&Math.abs(d.y-y-19)<17)&&!boxes.some(([a,b,c])=>Math.abs(a-x)<(w+c)/2&&Math.abs(b-y)<32)
 if(show)boxes.push([x,y,w])
 el.classList.toggle('labelled',show)
 el.tabIndex=show?0:-1
 }
 }
 function pick(n,move){
 selected=lastMapStation=n
 pins.forEach((m,key)=>{m.setZIndexOffset(key===n?1000:0);m.getElement().setAttribute('aria-pressed',String(key===n))})
 if(move)map.setView(stationGeo[n],Math.max(map.getZoom(),13),{animate:!reduced})
 label()
 const r=matched[n]||primary(n)
 const spot=$('#spot')
 const branch=Object.entries(routes).find(([key,list])=>list.includes(n)&&(!line||lineKeys[key.slice(0,3)][0]===line))
 const sequence=branch?branch[1].filter(stop=>names.includes(stop)):[n]
 const index=sequence.indexOf(n)
 const sample=colour?catalog[atlas[n].lessons.find(id=>/S\d{4}-/.test(catalog[id].story))]:null
 const codes=sample?.story.match(/S\d{4}-[A-Z0-9]+/g)||[]
 const badge=colour?'<p class="sampleCode">NCS '+codes.slice(0,stationSamples[n].length).join(' · ')+' <small>近似色</small></p>':''
 spot.style.setProperty('--lineInk',lineInk(r))
 spot.innerHTML='<button class="sheetGrip" aria-expanded="false"><strong>'+n+'</strong><span>'+atlas[n].line+'</span><b>⌃</b></button>'+
 badge+'<a class="mapStory" href="#station-'+r.id+'"><img src="'+photoURL(r)+'" alt=""><span>'+esc(lessonName(r))+'</span><b>↗</b></a>'+
 '<div class="mapMore"><p>'+esc(hiddenStory(r))+'</p>'+A('station-'+r.id,'查看車站故事','cta')+relatedStops(r)+'</div>'+
 '<div class="neighbours"></div>'
 const grip=spot.querySelector('.sheetGrip')
 function expand(open){
  spot.classList.toggle('lift',open)
  grip.setAttribute('aria-expanded',String(open))
  spot.scrollTop=0
 }
 grip.tabIndex=innerWidth>850?-1:0
 grip.onclick=()=>expand(!spot.classList.contains('lift'))
 const adjacent=spot.querySelector('.neighbours')
 for(const delta of [-1,1]){
  const next=sequence[index+delta]
  if(!next)continue
  const button=document.createElement('button')
  button.innerHTML=(delta<0?'← ':'')+'<span>'+next+'</span>'+(delta>0?' →':'')
  button.onclick=()=>pick(next,true)
  adjacent.append(button)
 }
 let start
 spot.ontouchstart=e=>{start=e.touches[0]}
 spot.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){
   const next=sequence[index-Math.sign(dx)]
   if(next)pick(next,true)
  }else if(grip.contains(e.target)&&Math.abs(dy)>30)expand(dy<0)
  start=null
 }

 }
 map.on('moveend zoomend resize',label)
 $('#fitRail').onclick=fit
 $('#focusRail').onclick=()=>pick(selected,true)
 pick(selected,false)
 const languages=new MutationObserver(()=>requestAnimationFrame(label))
 languages.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 map.once('unload',()=>languages.disconnect())
 const observer=new ResizeObserver(()=>{if(!view.isConnected){observer.disconnect();languages.disconnect();return}map.invalidateSize();label()})
 observer.observe(view)
 observer.observe(pins.get(selected).getElement().lastChild)
 map.once('unload',()=>observer.disconnect())
}


function streetAtlas(map,credits){
 const origin=[294*2**25/360,2**24-.4*2**25/(2*Math.PI)]
 const indexed=hkVectors.map(group=>group.map(points=>{
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
 for(let i=0;i<points.length;i+=2){
 const x=points[i],y=points[i+1]
 l=Math.min(x,l);r=Math.max(x,r);t=Math.min(y,t);b=Math.max(y,b)
 }
 return {points,l,t,r,b}
 }))
 const layer=L.gridLayer({tileSize:512,keepBuffer:1,updateWhenZooming:false})
 layer.createTile=({x,y,z})=>{
 const el=document.createElement('canvas'),ratio=Math.min(devicePixelRatio,2)
 el.width=el.height=512*ratio
 const c=el.getContext('2d'),s=2**(z-17),dx=origin[0]*s-x*512,dy=origin[1]*s-y*512
 c.scale(ratio,ratio);c.fillStyle='#add7e5';c.fillRect(0,0,512,512)
 c.lineCap=c.lineJoin='round'
 function draw(k,color,width){
 c.beginPath()
 for(const {points:p,l,t,r,b} of indexed[k]){
 if(l*s+dx>520||t*s+dy>520||r*s+dx< -8||b*s+dy< -8)continue
 c.moveTo(p[0]*s+dx,p[1]*s+dy)
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i]*s+dx,p[i+1]*s+dy)
 }
 if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 else{c.fillStyle=color;c.fill()}
 }
 draw(0,'#efece3');draw(1,'#c6dfbd');draw(2,'#add7e5')
 if(z>=15)draw(3,'#dbd6ca')
 if(z>=13)draw(4,'#fff',Math.max(1,5*s))
 if(z>=12)draw(5,'#fff',Math.max(1.6,9*s))
 draw(6,'#dbc492',Math.max(1.3,12*s)+.8);draw(6,'#fff3c4',Math.max(1,12*s))
 return el
 }
 layer.addTo(map)
 credits.addAttribution('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')
 const pane=map.createPane('streetNames')
 pane.style.cssText='z-index:350;pointer-events:none'
 const canvas=L.DomUtil.create('canvas','leaflet-zoom-hide',pane)
 function names(){
 if(!canvas.isConnected)return
 const {x:w,y:h}=map.getSize(),z=map.getZoom(),s=2**(z-17)
 const top=map.containerPointToLayerPoint([0,0]),offset=map.getPixelOrigin().add(top)
 L.DomUtil.setPosition(canvas,top)
 canvas.width=w*2;canvas.height=h*2;canvas.style.width=w+'px';canvas.style.height=h+'px'
 const c=canvas.getContext('2d'),en=document.documentElement.lang.startsWith('en')
 c.scale(2,2);c.textAlign='center';c.lineWidth=3;c.lineJoin='round'
 const used=Object.values(stationGeo).map(p=>{const a=map.latLngToContainerPoint(p);return [a.x,a.y+8,en?54:32]})
 const put=(x,y,text,water)=>{
 if(y<16||y>h-18||x<0||x>w)return
 c.font=water?'italic 15px Georgia,serif':'12px system-ui'
 const d=c.measureText(text).width/2+5
 if(x<d||x>w-d||used.some(([a,b,r])=>Math.abs(a-x)<d+r&&Math.abs(b-y)<30))return
 used.push([x,y,d]);c.strokeStyle=water?'#c7e5ed':'#fffef9';c.fillStyle=water?'#316585':'#68675d'
 c.strokeText(text,x,y);c.fillText(text,x,y)
 }
 const harbour=map.latLngToContainerPoint([22.287,114.177])
 put(harbour.x,harbour.y,en?'Victoria Harbour':'維 多 利 亞 港',true)
 if(z>=13)for(const [rank,x,y,zh,eng] of hkNames){
 if(rank<5&&z<15)continue
 put((origin[0]+x)*s-offset.x,(origin[1]+y)*s-offset.y,en?eng:zh,false)
 }
 }
 map.on('moveend resize',names);names()
 const watcher=new MutationObserver(names)
 watcher.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 map.once('unload',()=>watcher.disconnect())
}
