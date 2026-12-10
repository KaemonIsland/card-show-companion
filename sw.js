const CACHE="card-show-companion-v8";
const root=new URL("./",self.location.href);
const urls=["./","index.html","data/pokemon.csv","data/mtg.csv"].map(path=>new URL(path,root).href);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("card-show-companion-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(event.request.destination==="image"&&["cards.scryfall.io","tcgplayer-cdn.tcgplayer.com"].includes(url.hostname)&&url.protocol==="https:"){
    event.respondWith(caches.open(CACHE).then(async cache=>{
      const hit=await cache.match(event.request);
      if(hit)return hit;
      const response=await fetch(event.request);
      if(response.ok||response.type==="opaque")await cache.put(event.request,response.clone()).catch(()=>{});
      return response;
    }));
    return;
  }
  if(url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
  if(event.request.mode==="navigate"){
    event.respondWith(fetch(event.request).catch(()=>caches.match(new URL("index.html",root).href)));
  }else if(urls.includes(url.href)){
    event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
  }
});
