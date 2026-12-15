// Visual interpretation tools. Diagrams are schematic and are never survey data.
Object.assign(readings,{
 'V17-008':['把跑道的方向留在空中','紫色起點','黃色末端','沿作品的長軸閱讀，再把色彩推到零。當漸變隱去，長度和方向仍在。舊跑道的比例與方向是作品記錄提供的線索。'],
 'V17-011':['空氣有甚麼形狀？','低垂的帆片','揚起的帆片','用兩片帆想像氣流穿過大堂的路。相片能告訴你帆怎樣懸掛，風向和擺動速度卻不能從靜止的一刻推算。'],
 'V18-004':['先認出字，還是先認出牆？','綠底白字','白底黑字','兩處文字的明暗關係相反。把相片縮回全景，觀察哪一種底色容易與周圍分開。兩張照片的角度不同，不能當作翻新前後對照。'],
 'V18-006':['兩種綠，相差在哪裏？','磚縫與站名','','把字和底色分開看。相機的曝光會改變你看見的綠，下面的研究數值則讓你在相同的尺度上比較兩站。'],
 'V18-007':['綠色的站，紅色的綫','綠色柱面','','綠色柱面幫人辨認大窩口。假如把它當作乘車路綫的代表色，便容易讀錯荃灣綫的網絡資訊。'],
 'V19-004':['一個終點怎樣往西移？','二號月台','一號月台','先讀今天這張資料照片裏的兩個方向，再看下方從中環拍攝的兩個年代。比較的是同一綫的方向資訊。'],
 'V19-003':['街道怎樣在牆上伸遠？','電車的尺度','樓房的邊線','想像把兩側屋簷的線繼續畫下去。越往遠處兩線越近，淺浮雕也有了街道的縱深。'],
 'V19-015':['地面怎樣把方向傳給雙腳？','近牆的紋理','月台的長帶','比較兩組紋理的方向和周邊空間。設施名錄能確認有引導徑，照片裏每段凸紋的實際用途與路徑連續性仍需核實。'],
 'V20-017':['先封上方，再向下挖','街道入口','扶梯下方','兩幅照片都在工程完成後拍攝。把街道和地下想成上下兩層，試用下面的工序示意理解施工時兩層之間的遮隔。'],
 'V21-009':['從行李讀一段跨境旅程','直紋箱身','圓角提袋','把兩件行李縮回同一個畫面。外形提示了不同的旅行方式，但無法由形狀斷定主人或目的地。哪一件最像家人用過的旅行袋？'],
 'V21-011':['昆蟲怎樣在瓷與鋼之間飛起來？','飽滿的身體','有孔的翼','把翅膀的空隙和身體的體積並排想像。形狀讓人感到輕重，作品記錄才讓我們知道身體用瓷，翼和腳用鋼。'],
 'V22-009':['把晾衣的一刻留住','下垂的衣物','','從遠處看衣物的垂墜，再看網狀的空隙。金屬保留了柔軟的輪廓，也讓人記起竹竿伸出窗外的日子。'],
 'V22-015':['橋身怎樣越過繁忙道路？','支點','跨越車流','相片交代了橋和道路的高低關係。下方示意把橋面拆成小段，給你比較支點兩旁怎樣延伸。']
})
const diagrams={
 'V20-017':[['地面與地下','先看上方的街道。下方的泥土還未挖走，工程要考慮對地面生活的影響。'],['封閉施工區','先在上方形成遮隔，讓街道和下方施工位置分開。'],['下方繼續挖掘','上方有遮隔，下方可以繼續施工，有助減少噪音和塵埃對街坊的影響。']],
 'V22-015':[['建立支點','車流要穿過橋下。先看橋墩的位置，想像從地面搭滿支架會佔去多少空間。'],['兩側伸展','把預製橋段接到支點兩側，兩邊逐步伸出，保持平衡。'],['跨過車道','橋面繼續向外伸展，減少在繁忙路面搭設支架的需要。示意只比較位置，沒有重建實際跨度。']],
 'V17-005':[['沿牆展櫃','照片所見的展櫃沿牆排列，停下來的人可以留在大堂一側。'],['假設改放中央','把展櫃移到中央，直行路徑要繞開它。這只是另一種布局的推演。'],['假設分成兩組','兩組之間留下橫向通道，觀眾也可能在通道交會。哪裏最容易互相等候？']]
}
function diagram(id,i){
 const wall=id==='V17-005',bridge=id==='V22-015'
 const box=(x,y,w,h,c='#f3c168')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 let s=''
 if(wall){
  s=box(15,15,390,180,'#29564a')+(i===0?box(75,22,270,24):i===1?box(125,86,170,34):box(70,86,110,34)+box(240,86,110,34))
  s+='<path stroke="#fff6d3" stroke-width="4" fill="none" stroke-dasharray="8 6" d="'+['M25 105 H395','M25 105 L115 150 H300 L395 105','M25 105 L63 144 H356 L395 105 M210 22 V180'][i]+'"/>'
 }else if(bridge){
  s=box(20,169,380,4,'#ebddbf')+box(197,65,26,104,'#86b5aa')
  for(let j=-2*i;j<=2*i;j++)s+=box(190+j*41,45,39,22)
  for(let x of [40,110,273,340])s+=box(x,143,41,15,'#d3e4d8')+box(x+8,135,22,8,'#d3e4d8')+box(x+4,158,8,8)+box(x+30,158,8,8)
 }else{
  s=box(15,62,390,125,'#996348')+box(15,54,390,8,'#eee4ce')
  if(i===2)s+=box(85,78,250,88,'#123d36')
  if(i)s+=box(75,60,270,18)+box(75,78,10,88)+box(335,78,10,88)
 }
 return '<svg viewBox="0 0 420 210" aria-hidden="true">'+s+'</svg>'
}
function moreStudy(r,block){
 const id=r.id
 const steps=diagrams[id]
 const ncs=['V18-004','V18-006','V18-007'].includes(id)
 if(!steps&&!ncs&&!['V19-004','V18-015'].includes(id))return
 const el=document.createElement('section');el.className='workshop';block.after(el)
 const choices=steps|| (ncs?[['石硤尾','4040'],['樂富','5020'],['大窩口','2050']]:[['2014','上環'],['2024','堅尼地城']])
 const head=steps?(id==='V17-005'?'展櫃位置與步行路徑':'工程原理 · 非實景，非按比例'):ncs?'同一色相的三個車站':'中環四號月台的兩個年代'
 el.innerHTML='<div class=workArt></div><div><small>對照手冊</small><h2>'+head+'</h2><div class=pickStage>'+choices.map(([k],i)=>'<button>'+(steps?'0'+(i+1)+' ':'')+k+'</button>').join('')+'</div><p aria-live=polite></p></div>'
 const panel=el.querySelector('.workArt')
 function show(i){
  const [name,value]=choices[i]
  el.querySelectorAll('.pickStage button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)))
  let summary=value
  if(steps){
   panel.innerHTML=diagram(id,i)+'<small>'+(id==='V17-005'?'平面示意　／　黃塊為展櫃，虛線為假設路徑':'工序示意　／　赭黃為本步觀察的結構')+'</small>'
  }else if(ncs){
   const black=Number(value.slice(0,2)),sat=Number(value.slice(2))
   panel.innerHTML='<strong>S '+value+'-G50Y</strong>'+[['黑度',black],['彩度',sat],['白度',100-black-sat]].map(([k,v])=>'<div>'+k+'　'+v+'<i style="width:'+v+'%"></i></div>').join('')
   summary=name+'的樣本與另外兩站同屬 G50Y。切換車站，看黑度和彩度怎樣分配。白度按 100 減黑度和彩度得出，線條只表示數值，不代替實物色票。'
  }else{
   panel.innerHTML='<div class="detail '+(i?'new':'old')+'"></div><small>'+date(i)+'　'+ext(source(i),credit(i))+'</small>'
   summary=name+' 年，西行終點標示為'+value+'。'+(i?'西延後，上環仍在路綫上，指路的終點卻已改變。':'這張相拍攝時，西行列車到上環便結束旅程。')
  }
  el.querySelector('p').textContent=summary
 }
 el.querySelectorAll('.pickStage button').forEach((btn,i)=>btn.onclick=()=>show(i))
 show(ncs?['V18-004','V18-006','V18-007'].indexOf(id):0)
}
