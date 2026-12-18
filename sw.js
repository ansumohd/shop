const C="shop-v22";
const OK=u=>u.origin===self.location.origin||["cdnjs.cloudflare.com","www.gstatic.com","cdn.jsdelivr.net","fastly.jsdelivr.net"].includes(u.hostname);
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||!OK(new URL(r.url)))return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});return res})
    .catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));
});
