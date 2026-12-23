const CACHE='torneo-v2',BASE=['./','index.html','manifest.json','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const red=fetch(r).then(res=>{if(res.ok){const c2=res.clone();caches.open(CACHE).then(c=>c.put(r,c2))}return res});
  const copia=caches.match(r,{ignoreSearch:true});
  e.respondWith(Promise.race([red,new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>copia.then(c=>c||red)));
});
