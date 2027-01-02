const C='oracoes-v26';
const F=['./','a4.woff2','a4i.woff2','a7.woff2','sc7.woff2','manifest.webmanifest','crucificado-180.png','crucificado-192.png','crucificado-512.png','perpetuo-socorro.jpg','crucificado.jpg','sao-miguel.jpg','estacao-01.jpg','estacao-02.jpg','estacao-03.jpg','estacao-04.jpg','estacao-05.jpg','estacao-06.jpg','estacao-07.jpg','estacao-08.jpg','estacao-09.jpg','estacao-10.jpg','estacao-11.jpg','estacao-12.jpg','estacao-13.jpg','estacao-14.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oracoes-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith((e.request.mode==='navigate'?caches.match('./'):caches.match(e.request)).then(r=>r||fetch(e.request)))});
