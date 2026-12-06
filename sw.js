const CACHE='moisture-slip-v1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/moisture-slip-192.png','./icons/moisture-slip-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'){e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));}});
