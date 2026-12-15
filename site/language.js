Object.assign(editedCopy,{'香港車站地圖':'Hong Kong station map','全線總覽':'Show all stops','返回所選站':'Selected stop','站間連線僅示意方向，不代表實際軌道。':'Lines show connections, not exact track alignments.'})
// Translate display text only. Original values remain the keys used by filters and notes.
const languageMode = (() => {
  for (const record of Object.values(catalog)) {
    const id = record.id
    const title = editedCopy[lessonName(record)]
    editedCopy[record.story] = storyEnglish[id]
    const hook=hiddenStory(record)
    const focus=readings[id][0]
    editedCopy[hook] = title
    editedCopy[focus] = title
    editedCopy[essays[id][1].split('。')[0]+'。'] = storyEnglish[id].split('. ')[0].replace(/\.$/,'')+'.'
    editedCopy[record.n+'　/　'+record.en] = record.en
    editedCopy[record.n+'　／　'+record.en] = record.en
  }
  Object.assign(editedCopy,{
    '藏票':'Saved','刪除':'Delete','回看與修改':'View and edit','出處 ↗':'Credits ↗',
    '＋ 選入小誌':'+ Add to zine','移出小誌':'Remove from zine','編輯小誌':'Edit zine',
    '下層月台 A Flower in Blossom':'Lower platform · A Flower in Blossom',
    '下層月台《心花怒放》':'Lower platform · A Flower in Blossom',
    '● 已收藏　○ 待探索　·　印記只記錄線上收藏':'● Saved    ○ Unexplored · Online collection only',
    '下一站，即將抵達。':'Arriving shortly','按行程抽站':'Draw by route',
    '回到全景':'Full view','關閉':'Close','放大':'Zoom in','縮小':'Zoom out'
  })
  for (const record of Object.values(catalog)) {
    const id = record.id
    const [first, second, instruction] = focusEnglish[id]
    const guide = readings[id]
    editedCopy[guide[1]]=first
    if (second) editedCopy[guide[2]]=second
    editedCopy[guide[3]]=instruction
    if (id==='V20-002') editedCopy[studyFor(record).seen]='Step back and the branching lines disappear into the shape of a flower.'
    editedCopy[guide[0]+' ↓']='Inspect the photo ↓'
    editedCopy[essays[id][1]]=second ? 'Compare two details: '+first.toLowerCase()+' and '+second.toLowerCase()+'. '+instruction : instruction
    editedCopy[guide[0]]=first+(second?' & '+second.toLowerCase():'')
    editedCopy[record.n+' →']=record.en+' →'
    editedCopy[record.n+'｜'+lessonName(record)]=record.en+' | '+editedCopy[lessonName(record)]
    if (id==='V20-002') {
      editedCopy[record.location.split('；')[0]]='Lower platform · A Flower in Blossom'
      editedCopy[essays[id][1]]='The lines branch like the cracks in an old paving stone. Up close they divide the surface. From across the platform they trace the petals of a flower.'
    }
  }
  let english = read('mtr-language', 'zh-HK') === 'en'
  const originals = new WeakMap()
  const chinese = /[\u3400-\u9fff]/
  const observer = new MutationObserver(changes => {
    const roots = new Set()
    for (const change of changes) {
      if (change.type === 'childList') {
        for (const node of change.addedNodes) roots.add(node)
      } else roots.add(change.target)
    }
    refresh(roots)
  })
  function translate(text) {
    const key = text.trim()
    if (!chinese.test(key)) return text
    if (/^\d+ 站 /.test(key) && key.includes('可選')) return key.replace('站','stops').replace('堂課可選','lessons')
    if (key.startsWith('編輯小誌')) return key.replace('編輯小誌','Edit zine')
    if (key.startsWith('走進') && key.endsWith('站') && editedCopy[key.slice(2,-1)]) return 'Explore '+editedCopy[key.slice(2,-1)]
    if (key.includes('設計故事　／')) return 'Design story / '+translate(key.split('／').at(-1).trim())
    if (key.endsWith(' ↓') && !editedCopy[key]) return translate(key.slice(0,-2))+' ↓'
    if (Object.hasOwn(editedCopy,key)) return text.replace(key,editedCopy[key])
    if (key.startsWith('繼續閱讀')) return 'Resume · '+translate(key.split('　').at(-1))
    if (key.startsWith('車站影像館　'))return 'Photos from 98 stations'
    if (key.includes('收藏') && key.includes('篇手記')) return key.replace('站','stations').replace('收藏','saved').replace('篇手記','notes')
    if (key.startsWith('站　/　文化地圖'))return 'stations / Culture map'
    if (key.startsWith('數碼試讀')) return key.replace('數碼試讀','Online lesson')
    if (key.includes('邱德樹')&&key.includes('全景'))return key.replace('邱德樹《心花怒放》全景','A Flower in Blossom by 邱德樹')
    if (key.includes('印記只記錄')) return '● Saved    ○ Unexplored · Online collection only'
    if (key.endsWith('站間')&&key.includes('｜')) return translate(key.split('｜')[0].trim())+' | Between Stops'
    if (key.startsWith('檔名')) return text.replace('檔名','File')
    if (key.startsWith('按主題從 ')) return 'Draw from '+key.match(/\d+/)[0]+' stations. Unsaved stops come first. Online only.'
    if (key.startsWith('數碼抽課')) return 'Draw · '+key.match(/\d+/)?.[0]+' lessons'
    if (key.includes('實地開放')) return key.split(' ')[0]+' stations · Online only'
    if (key.startsWith('文化地圖　 /')) return 'Culture map · '+key.match(/\d+/)[0]+' saved'
    if (key.includes('設計觀察室')) return (editedCopy[key.split(/\s/)[0]]||'')+' / Design studio'
    if (key.startsWith('車站故事　')) return 'Station stories / '+editedCopy[key.split('　').at(-1)]
    if (key.includes('綫') && key.split('、').every(k=>editedCopy[k])) return key.split('、').map(k=>editedCopy[k]).join(' · ')
    if (/^\d+ 年?/.test(key) && key.includes('站 · ')) return key.replace('站','stops').replace('堂課可選','lessons')
    if (/^篩選 \d/.test(key)) return key.replace('篩選','Filters')
    if (key.includes('專題實拍')||key.includes('歷史實拍')||key.includes('環境實拍')) return key.replace('專題實拍','Detail').replace('歷史實拍','Archive').replace('環境實拍','Station view').replace('年份未載','Undated')
    if (key.startsWith('走進')&&key.endsWith('站')) return 'Explore '+editedCopy[key.slice(2,-1)]
    if (key.startsWith('繼續閱讀')) return 'Resume · '+translate(key.split('　').at(-1))
    if (key.endsWith(' ↓') && !editedCopy[key]) return translate(key.slice(0,-2))+' ↓'
    if (Object.hasOwn(englishCopy,key)) return text.replace(key,()=>englishCopy[key])
    return text.replace(/[\u3400-\u9fff]+/g,part=>editedCopy[part]||englishCopy[part]||part)
  }
  function update(node,attribute) {
    const value = attribute ? node.getAttribute(attribute) : node.data
    if (!value) return
    const record=originals.get(node)||{}
    const last=record[attribute]
    const source=last && last.output===value ? last.source : value
    if (!chinese.test(source)) return
    const parent=node.nodeType===3 ? node.parentElement : node
    if (!parent||parent.closest('.wordmark,script,style,textarea,.memo,.issueCover h1,.issueCover p,.endSheet h2,[data-language]')) return
    if (parent.matches('option:not([value])')) parent.value=source
    let output=english ? translate(source) : source
    if (english && parent.matches('#pass:not(.arrived) #stubText p')) {
      const id=parent.closest('#pass').dataset.lesson
      if(id)output=focusEnglish[id][2]
    }
    if (english && parent.matches('.provenance p')) output=storyEnglish[parent.parentElement.dataset.lesson]||output
    if (english && parent.matches('.pin span')) output=primary(source.trim())?.code||output
    record[attribute]={source,output}
    originals.set(node,record)
    if (value===output) return
    if (attribute) node.setAttribute(attribute,output)
    else node.data=output
  }
  function scan(root) {
    if (!root.isConnected) return
    if (root.nodeType===3) return update(root,'')
    if (root.nodeType!==1) return
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
    while(walker.nextNode()) update(walker.currentNode,'')
    for (const node of [root,...root.querySelectorAll('[alt],[placeholder],[aria-label],[title]')]) {
      for (const key of ['alt','placeholder','aria-label','title']) update(node,key)
    }
  }
  function refresh(roots) {
    observer.disconnect()
    try {
      document.documentElement.lang=english?'en':'zh-HK'
      const toggle=document.querySelector('[data-language]')
      if(toggle) {
        const label=english?'繁中':'EN'
        if(toggle.textContent!==label)toggle.textContent=label
        toggle.setAttribute('aria-label',english?'切換至繁體中文':'Switch to English')
      }
      for (const root of roots) scan(root)
    } finally {
      observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['alt','placeholder','aria-label','title']})
    }
  }
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-language]')) return
    english=!english
    put('mtr-language',english?'en':'zh-HK')
    refresh([document.documentElement])
  })
  refresh([document.documentElement])
  return {translate}
})()
