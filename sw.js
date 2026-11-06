/* YONA FUTSAL service worker — caching sederhana untuk web app static */
const CACHE='yonafutsal-web-v1.2';
const CORE=[
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.all(CORE.map(x=>cache.add(x).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  let url;
  try{url=new URL(req.url)}catch(e){return}
  if(url.origin!==self.location.origin) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(req,{ignoreSearch:false});
    if(cached) return cached;
    try{
      const res=await fetch(req);
      if(res.ok && url.pathname.startsWith('/')){
        const copy=res.clone();
        cache.put(req,copy).catch(()=>{});
      }
      return res;
    }catch(e){
      return cache.match('./index.html')||cache.match('./');
    }
  })());
});
