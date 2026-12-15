const posterScenes = [
  ['灣仔','IMG50-07','V19-005'],
  ['彩虹','AddCHH0','V18-001'],
  ['太子','IMG49-03','V20-002']
]
function stationPoster(){
  const panel = document.createElement('section')
  panel.className = 'posterCover'
  panel.innerHTML = `
    <div class="rustPaper"></div>
    <a class="posterImage"><img alt=""></a>
    <div class="ochrePaper"></div>
    <div class="coverType"><h1>下一站，<br>一個未被發現<br>的設計故事</h1>
    <p lang="en">Discover the hidden<br>design stories<br>of Hong Kong’s MTR</p></div>
    <a href="#draw" class="tearTicket">${icon('box')}開啟今日盲盒 <span>→</span></a>
    <div class="frameDots"></div>`
  document.querySelector('main').prepend(panel)
  const shelf = document.createElement('div')
  shelf.className = 'resumeShelf'
  shelf.append(...document.querySelectorAll('main > .resume'))
  shelf.insertAdjacentHTML('beforeend', A('trip','按我的行程抽站 →','tripLink'))
  panel.after(shelf)
  const sceneLink = panel.querySelector('.posterImage')
  const sceneImg = sceneLink.querySelector('img')
  const dots = panel.querySelector('.frameDots')
  posterScenes.forEach(([station,file,id],index)=>{
    const button = document.createElement('button')
    button.setAttribute('aria-label',station+'站封面')
    button.onclick = ()=>{
      sceneLink.href='#read-'+id
      sceneImg.alt=station+'站設計故事'
      sceneImg.src='photos/'+file+'.jpg'
      for(const dot of dots.children)dot.setAttribute('aria-pressed',String(dot===button))
    }
    dots.append(button)
  })
  dots.firstChild.click()
}
