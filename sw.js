const CACHE='sinai-v2';
const ASSETS=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "dem-c12.png", "icon-192.png", "icon-512-maskable.png", "icon-512.png", "jspdf.umd.min.js", "leaflet.css", "leaflet.js", "overpass-latin-068c70.woff2", "overpass-latin-ext-b3b944.woff2", "overpass-local.css", "sat-c13.jpg", "sat-d14.jpg", "sat-r11.jpg", "sat-s13.jpg", "topo-c13.jpg", "topo-d14.jpg", "topo-d15ne.jpg", "topo-d15nw.jpg", "topo-d15se.jpg", "topo-d15sw.jpg", "topo-k14.jpg", "topo-r11.jpg", "topo-s13.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
