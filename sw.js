const C='rg-v1',P=['./','index.html','manifest.webmanifest','tess/tesseract.min.js','tess/worker.min.js','tess/tesseract-core-simd-lstm.wasm.js','tess/tesseract-core-lstm.wasm.js','tess/deu.traineddata'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(P.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.includes('/tess/')){e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(r,k));return n})));return}
e.respondWith(fetch(r).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(r,k));return n}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))))});
