const C='next-up-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const TW='https://cdn.tailwindcss.com/3.4.17';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);await c.put(TW,await fetch(TW,{mode:'no-cors'}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
