// Schematic positions only. Connections from the MTR line order data.
const anchors={
 'TWL UT':'570,650 620,650 580,535 580,490 580,445 580,400 580,355 535,355 490,355 445,355 400,355 370,320 370,275 340,240 295,240 250,240',
 'EAL UT':'620,650 674,612 682,496 629,410 670,355 670,249 670,202 670,159 670,111 615,111 562,111 512,111 462,111 422,64',
 'TML UT':'997,62 951,62 907,62 872,100 872,144 830,183 786,183 735,223 670,249 720,273 805,355 805,400 765,437 720,437 674,449 682,496 628,535 513,493 432,411 400,355 309,313 250,154 200,154 150,154 100,154 100,204 100,254',
 'KTL UT':'740,493 674,449 580,445 580,400 580,355 625,355 670,355 715,355 760,355 805,355 850,355 876,393 876,438 876,483 876,528 919,564 964,564',
 'ISL UT':'390,650 435,650 480,650 525,650 570,650 620,650 670,650 716,650 761,650 806,650 851,650 896,650 941,650 986,650 1031,650 1075,690 1075,735',
 'TCL UT':'520,610 472,514 472,455 432,411 370,320 304,370 195,443 103,501',
 'AEL UT':'520,610 472,514 304,370 82,410 78,355',
 'TKL UT':'851,650 896,650 919,564 964,564 1009,564 1009,510 1009,460',
 'SIL UT':'620,650 660,710 608,710 567,754 513,754',
 'DRL UT':'243,482 195,443'
}
const xy={馬場:[723,149],落馬洲:[388,111],康城:[1060,564]}
for(let [l,list] of Object.entries(anchors))list.split(' ').forEach((p,i)=>{xy[linesDB[l][i]]=p.split(',').map(Number)})
const lineKeys={ISL:['港島綫','#1876ae'],TWL:['荃灣綫','#bc3725'],KTL:['觀塘綫','#388751'],TML:['屯馬綫','#955238'],EAL:['東鐵綫','#3999b7'],TCL:['東涌綫','#d47919'],AEL:['機場快綫','#216a66'],SIL:['南港島綫','#8c991b'],TKL:['將軍澳綫','#764887'],DRL:['迪士尼綫','#b74d77']}
function drawMap(names,line,matched={}){
 const host=$('#mapHost')
 let paths=Object.entries(linesDB).map(([l,list])=>{
 let [title,color]=lineKeys[l.slice(0,3)]
 return '<polyline stroke="'+color+'" stroke-width="5" fill="none" opacity="'+(line&&line!==title?.14:1)+'" points="'+list.map(n=>xy[n].join(',')).join(' ')+'"/>'}).join('')
 host.innerHTML='<section class=mapgrid><div><div class="mapview"><div class="mapcanvas"><svg viewBox="0 0 1150 810" aria-hidden="true"><path fill="#aec8c0" d="M0 327 Q175 280 262 351 L377 414 479 584 623 573 742 534 794 390 848 588 1150 609V810H0Z"/><path fill="#f4e8ce" d="M311 721 Q409 570 612 596 T957 599L1150 653V810L403 799Z M0 416L237 398L334 489L195 618H0Z"/>'+paths+'<path d="M670 202L723 149L670 111" fill="none" stroke="#37748a" stroke-dasharray="6 5" stroke-width="3"/></svg>'+Object.entries(xy).map(([n,[x,y]])=>'<button aria-label="'+n+'" class="pin '+(savedStation(n)?'collectedPin':'')+'" style="left:'+x/11.5+'%;top:'+y/8.1+'%" '+(names.includes(n)?'':'disabled')+'><span>'+n+'</span></button>').join('')+'</div></div><div class=bar><div>'+B('smaller','−','ticket')+B('larger','＋','ticket')+'</div><em>捲動閱覽　·　虛線為馬場特別站示意</em></div><em>文化路網示意，非地理位置或即時導航。站序依港鐵 CSV，馬場另列。重疊線段以站頁列出的路綫為準。</em></div><aside id=spot></aside></section><details class=info><summary>各綫圖例與站名表</summary>'+Object.entries(lineKeys).map(([code,[l,c]])=>'<p style="border-left:6px solid '+c+';padding-left:10px">'+l+'</p>'+names.filter(n=>atlas[n].line.includes(l)).map(n=>A('station-'+(matched[n]||primary(n)).id,n+'　','')).join('')).join('')+'</details>'
 $('#larger').ariaLabel='放大地圖';$('#smaller').ariaLabel='縮小地圖';$('#spot').setAttribute('aria-live','polite')
 let size=1,selected
 function pick(n,move){
 lastMapStation=selected=n;let pin=$('.pin[aria-label="'+n+'"]')
 document.querySelectorAll('.pin').forEach(b=>b.classList.toggle('on',b===pin))
 const r=matched[n]||primary(n)
 $('#spot').innerHTML=card(n,r)+'<p>'+esc(hiddenStory(r))+'</p>'+'<p>'+atlas[n].line+'</p>'+A('station-'+(matched[n]||primary(n)).id,'查看車站故事','cta')+relatedStops(r)
 if(!move&&innerWidth<=850)$('#spot').scrollIntoView({block:'nearest'})
 if(move){let view=$('.mapview');view.scrollLeft=pin.offsetLeft-view.clientWidth/2;view.scrollTop=pin.offsetTop-view.clientHeight/2}
 }
 document.querySelectorAll('.pin').forEach(b=>b.onclick=()=>pick(b.ariaLabel,false))
 for(let [id,k] of [['smaller',-.25],['larger',.25]])$('#'+id).onclick=()=>{size=Math.min(2,Math.max(.75,size+k));$('.mapcanvas').style.width=1320*size+'px';pick(selected,true)}
 pick(names.includes(lastMapStation)?lastMapStation:names[0],true)
}
