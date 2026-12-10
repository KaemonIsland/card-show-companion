const CACHE="card-show-companion-v2";
const root=new URL("./",self.location.href);
const urls=["./","index.html","data/pokemon.csv","data/mtg.csv"].map(path=>new URL(path,root).href);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("card-show-companion-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
  if(event.request.mode==="navigate"){
    event.respondWith(fetch(event.request).catch(()=>caches.match(new URL("index.html",root).href)));
  }else if(urls.includes(url.href)){
    event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
  }
});
