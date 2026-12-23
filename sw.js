const C="sp-1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-192.png"])));self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const bild=new URL(r.url).host==="images.igdb.com";
 const netz=()=>fetch(r).then(a=>{if(a.ok||a.type==="opaque"){const k=a.clone();caches.open(C).then(c=>c.put(r,k))}return a});
 e.respondWith(bild?caches.match(r).then(t=>t||netz()):netz().catch(()=>caches.match(r)))});
