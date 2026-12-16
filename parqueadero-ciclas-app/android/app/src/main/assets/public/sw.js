const C='parqueadero-v1';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','fonts/manrope-400.woff2','fonts/manrope-700.woff2','fonts/manrope-800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
