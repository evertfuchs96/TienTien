const C='blok-tien-v3',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(caches.open(C).then(async c=>{
  try{const r=await fetch(e.request.url,{cache:'no-cache',signal:AbortSignal.timeout(3000)});
   if(r.ok){c.put(e.request,r.clone());return r}}catch(x){}
  return await c.match(e.request,{ignoreSearch:true})||Response.error()}))});
