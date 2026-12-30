const C='entrenamientos-v2';const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('entrenamientos-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const red=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r}return r.status>=500?caches.match(e.request).then(m=>m||r):r});
// Con mala cobertura no se espera: a los 3 s sale la copia guardada y la nueva queda lista para la próxima vez.
const copia=()=>caches.match(e.request).then(m=>m||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
e.waitUntil(red.catch(()=>{}));e.respondWith(Promise.race([red,new Promise(s=>setTimeout(s,3000)).then(copia).then(m=>m||red)]).catch(()=>copia().then(m=>m||Response.error())))});
