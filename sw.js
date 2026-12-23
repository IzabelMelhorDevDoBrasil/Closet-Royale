const CACHE='closet-v1',FILES=["./", "index.html", "css/style.css", "manifest.webmanifest", "icons/favicon.svg", "icons/icon-192.png", "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", "js/config.js", "js/storage.js", "js/navigation.js", "js/camera.js", "js/background.js", "js/pieces.js", "js/filters.js", "js/looks.js", "js/tailor.js", "js/mannequin.js", "js/app.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// rede primeiro; sem internet, usa a cópia salva
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
