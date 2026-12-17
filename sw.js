const C='blok-tien-v1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.open(C).then(async c=>{
 const hit=await c.match(e.request,{ignoreSearch:true});
 const net=fetch(e.request).then(r=>{if(r.ok&&e.request.method=='GET')c.put(e.request,r.clone());return r});
 if(hit){e.waitUntil(net.catch(()=>{}));return hit}
 return net})));
