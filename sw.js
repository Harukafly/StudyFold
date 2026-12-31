const id='studyfold-848f4e640d137d'
self.addEventListener('install',e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','icon192.png','icon512.png','manifest.webmanifest',...[0,1,2,3].map(i=>'bank'+i+'.json?v=01f50d4cfa85b7')])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('studyfold-')&&k!==id).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 let r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 let c=await caches.open(id)
 if(r.mode==='navigate'){try{let res=await fetch(r);if(res.ok)return res}catch{}return c.match('./')}
 return await c.match(r)||await fetch(r).then(res=>{if(res.ok)c.put(r,res.clone()).catch(()=>{});return res})
 })())
})