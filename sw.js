const cacheName='impostor-v1.1-2'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(new Request(self.registration.scope,{cache:'reload'}))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('impostor-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.mode!=='navigate')return
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const res=await fetch(e.request,{cache:'no-store'})
 if(res.ok){await cache.put('./',res.clone());return res}
 return await cache.match('./')||res
 }catch{return cache.match('./')}
 })())
}
