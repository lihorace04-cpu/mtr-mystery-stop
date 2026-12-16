const cachePrefix='between-stops-v'
const current=cachePrefix+'6'
const root=self.registration.scope
const core=[
 "index.html",
 "assets/grain.png",
 "mystery-stop.svg",
 "icon-192.png",
 "icon-512.png",
 "manifest.webmanifest",
 "photos/IMG50-07.jpg",
 "atlas.css?v=release6",
 "catalog.js?v=release6",
 "experience.js?v=release6",
 "photographs.js?v=release6",
 "study.css?v=release6",
 "assignments.js?v=release6",
 "observation.js?v=release6",
 "essays.js?v=release6",
 "reader.css?v=release6",
 "reader.js?v=release6",
 "ui.js?v=release6",
 "leaflet.js?v=release6",
 "geography.js?v=release6",
 "map.js?v=release6",
 "journey.js?v=release6",
 "departure.css?v=release6",
 "departure.js?v=release6",
 "route.css?v=release6",
 "path.js?v=release6",
 "premiere.css?v=release6",
 "route.js?v=release6",
 "folio.css?v=release6",
 "folio.js?v=release6",
 "studio.css?v=release6",
 "studio.js?v=release6",
 "workshop.css?v=release6",
 "workshop.js?v=release6",
 "guides.js?v=release6",
 "platform.css?v=release6",
 "cinema.css?v=release6",
 "night.css?v=release6",
 "screenplay.css?v=release6",
 "poster.css?v=release6",
 "poster.js?v=release6",
 "language.css?v=release6",
 "english.js?v=release6",
 "leaflet.css?v=release6",
 "geo.css?v=release6",
 "site.js?v=release6",
 "language.js?v=release6",
 "brand.css?v=release6"
]
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(current).then(cache=>cache.addAll(core)))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name.startsWith(cachePrefix)&&name!==current)await caches.delete(name)
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||!request.url.startsWith(root))return
 const url=new URL(request.url)
 const navigation=request.mode==='navigate'
 const path=url.pathname.slice(new URL(root).pathname.length)
 if(!navigation&&!/\.(js|css|jpg|webp|png|svg|webmanifest)$/.test(path))return
 event.respondWith((async()=>{
  const cache=await caches.open(current)
  const key=navigation?(path||'index.html'):request
  if(!navigation){
   const cached=await cache.match(key)
   if(cached)return cached
  }
  try{
   const response=await fetch(request)
   if(response.ok&&response.type==='basic'&&!response.redirected){
    try{await cache.put(key,response.clone())}catch{}
   }
   return response
  }catch{
   return await cache.match(key)||Response.error()
  }
 })())
})
