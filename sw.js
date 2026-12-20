const CACHE='sinai-v1';
const ASSETS=["./", "index.html", "manifest.webmanifest", "overpass-local.css", "overpass-latin-068c70.woff2", "overpass-latin-ext-b3b944.woff2", "leaflet.css", "leaflet.js", "jspdf.umd.min.js", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "apple-touch-icon.png", "sat-c13.jpg", "sat-r11.jpg", "sat-s13.jpg", "topo-c13.jpg", "topo-d14.jpg", "topo-k14.jpg", "topo-r11.jpg", "topo-s13.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
