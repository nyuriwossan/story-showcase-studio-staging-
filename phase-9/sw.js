
 const prefix="studio-v9:"+self.registration.scope+":",key=prefix+"25421f111ce016c478aea30aa0d29efa7e974717a1dd6d0d0aa68f261d9399a0"
 const urls=["./","index.html","studio.webmanifest","studio.svg","icon-192.png","icon-512.png","lake.webp","assets/browser-module-COye_ozT.js","assets/index-BoTmUcI_.css","assets/index-jANWgwWI.js"].map(path=>new URL(path,self.registration.scope).href)
 self.addEventListener("install",event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(urls))))
 self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))) ))
 self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method==="GET"&&urls.includes(req.url))event.respondWith(caches.open(key).then(async cache=>(await cache.match(req))||fetch(req)))
 })