// network first, so every upload reaches the app; cache is for offline use
const C="rep-v2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-192.png","icon-512.png","icon-maskable.png","cover.jpg"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
const key=r.mode=="navigate"?"./":r;
e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(key,copy))}return res}).catch(()=>caches.match(key)))});
