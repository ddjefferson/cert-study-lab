// Offline cache for AML Prep Lab. Network first so updates show up, cache as fallback.
const CACHE='aml-1798876000';
const CORE=['./','index.html','app.js','data.js','analyst.html','analyst.js','analyst-scenarios.js','analyst-content.js','gaplab.html','gaplab.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aml-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  e.respondWith(fetch(req).then(r=>{const cp=r.clone(); caches.open(CACHE).then(c=>c.put(req,cp)); return r;}).catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
});
