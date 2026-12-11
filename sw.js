const C='scripts-v8',F=['./','index.html','manifest.webmanifest','scripts-icon-180.png','scripts-icon-192.png','scripts-icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(new Request(f,{cache:'no-store'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r,{cache:'no-store'}).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}))});
