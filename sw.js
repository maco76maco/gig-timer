const CACHE='bandos-dev-v5-8-5';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bandos-dev-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const key=new URL('index.html',self.registration.scope).href;try{const res=await fetch(r,{cache:'no-store'});if(res.ok){await c.put(key,res.clone());return res;}}catch{}return await c.match(key)||Response.error();})());return;}
e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r);})());});
