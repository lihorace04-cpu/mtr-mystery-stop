const restricted=['博覽館','機場','羅湖','落馬洲','迪士尼','馬場']
const eligible=r=>!restricted.includes(r.n)&&r.grade==='A'
function choices(items,value){return items.map(a=>'<option '+(String(value)===String(a)?'selected':'')+'>'+esc(a)+'</option>').join('')}
function randomLesson(pool){
 if(!pool.length)return
 let fresh=pool.filter(r=>!notes[r.id]&&!(r.id===central&&note))
 if(!fresh.length)fresh=pool
 let next=fresh.filter(r=>r.id!==read('previous75',''))
 if(!next.length)next=fresh
 let r=next[Math.floor(Math.random()*next.length)]
 put('previous75',r.id);location.hash='blind-'+r.id
}
function preferences(){
 main.innerHTML='<article><h1>閱讀設定</h1>'+['放大正文','減少動態','高對比','自動標示相片細節'].map((x,i)=>'<p><label><input type=checkbox id=pref'+i+' '+(read('pref'+i,false)?'checked':'')+'> '+x+'</label></p>').join('')+'<h3>你留下的資料</h3><p>手記、行程條件、草稿及小誌只保留在這個瀏覽器，換裝置不會自動同步。清除前可先匯出手記。</p>'+actions(A('saved','管理收藏'),B('clearData','清除本機資料'))+'</article>'
 for(let i=0;i<4;i++)$('#pref'+i).onchange=e=>{put('pref'+i,e.target.checked);applyPrefs()}
 $('#clearData').onclick=()=>{if(confirm('會永久清除本站的行程、手記、草稿、小誌和偏好設定。確認清除？')){Object.keys(localStorage).filter(k=>/^(mosaic-.*|guideDone|routeChoice|bell75|lastStation|session5|setup5|pref[0-3]|draft-V\d+-\d+|central-v2|private75|previous75|zine75|itinerary75|resume75|featureDraft75)$/.test(k)).forEach(k=>localStorage.removeItem(k));location.reload()}}
}
function applyPrefs(){for(let i=0;i<4;i++)document.documentElement.classList.toggle('pref'+i,read('pref'+i,false))}
