/* page: newest from the network, or the last one when offline. Photo reader files: fixed versions, kept after the first download. Customers are never here, only in IndexedDB */
const C='app-1',L='reader-7.0.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
  if(q.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q.url,{cache:'no-store',signal:AbortSignal.timeout?.(6000)});if(r.ok)await c.put('./',r.clone());return r.ok?r:(await c.match('./'))||r}catch{return(await c.match('./'))||Response.error()}})());
  if(/(^|\.)jsdelivr\.net$|fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(L),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok&&r.type!='opaque')c.put(q.url,r.clone());return r})())});
