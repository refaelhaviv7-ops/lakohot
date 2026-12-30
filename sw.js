/* page: the saved copy opens at once, with or without reception, and a newer one is brought in behind it for the next opening (the page itself also looks at version.json and moves over when nobody is typing). Photo reader files: fixed versions, kept after the first download. Customers are never here, only in IndexedDB */
const C='app-2',L='reader-7.0.0';
const FONTS=['rubik-hebrew.woff2','rubik-latin.woff2'];
/* only a real page of this app is kept, never a wifi login page */
const fresh=async c=>{const r=await fetch('./',{cache:'no-store'});if(!r.ok||r.redirected||!(await r.clone().text()).includes('id="t-month"'))throw 0;await c.put('./',r)};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await fresh(c);await Promise.all(FONTS.map(f=>c.add(f).catch(()=>{})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete('app-1').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
  if(q.mode=='navigate'){const got=caches.open(C).then(async c=>({c,m:await c.match('./')}));e.waitUntil(got.then(({c,m})=>m&&fresh(c)).catch(()=>{}));return e.respondWith(got.then(({m})=>m||fetch(q)))}
  if(u.origin==self.location.origin&&FONTS.some(f=>u.pathname.endsWith('/'+f)))return e.respondWith(caches.match(q.url).then(m=>m||fetch(q)));
  if(/(^|\.)jsdelivr\.net$|fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(L),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok&&r.type!='opaque')c.put(q.url,r.clone());return r})())});
