const C='oracoes-v15';
const F=['./','a4.woff2','a4i.woff2','a7.woff2','sc7.woff2','manifest.webmanifest','crucificado-180.png','crucificado-192.png','crucificado-512.png','perpetuo-socorro.jpg','crucificado.jpg','crucifixao.jpg','sao-miguel.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith((e.request.mode==='navigate'?caches.match('./'):caches.match(e.request)).then(r=>r||fetch(e.request)))});
