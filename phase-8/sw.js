
 const prefix="studio-v8:"+self.registration.scope+":",key=prefix+"2166dcb05c7f43764a2a8954ac903d1ced58ba569b51106f3282b2e5afa0a361"
 const urls=["./","index.html","studio.webmanifest","studio.svg","lake.webp","assets/browser-module-hu8ksE4H.js","assets/index-BKvOnOqo.css","assets/index-C7B21e_s.js"].map(path=>new URL(path,self.registration.scope).href)
 self.addEventListener("install",event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(urls))))
 self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))) ))
 self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method==="GET"&&urls.includes(req.url))event.respondWith(caches.open(key).then(async cache=>(await cache.match(req))||fetch(req)))
 })