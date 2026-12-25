// Red primero (para recibir mejoras); sin conexión, la copia guardada.
const C='calculadora-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return s})
  .catch(async()=>await caches.match(r)||(r.mode==='navigate'?await caches.match('./'):null)||Response.error()))});
