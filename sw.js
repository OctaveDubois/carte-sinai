const SHELL='sinai-app-v5-7',TILES='sinai-tuiles-v2',PHOTOS='sinai-photos-v1';
const CORE=["./", "index.html", "manifest.webmanifest", "tuiles.json", "overpass-local.css", "overpass-latin-068c70.woff2", "overpass-latin-ext-b3b944.woff2", "leaflet.css", "leaflet.js", "jspdf.umd.min.js", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "apple-touch-icon.png", "thumb-topo.jpg", "thumb-sat.jpg", "carte-voyage.webp", "carte-col-du-vent.webp", "carte-desert.webp", "carte-sharm.webp", "linge-sac.webp", "linge-banc.webp", "linge-plage.webp", "linge-torrent.webp", "linge-corde.webp", "linge-loupe.webp", "linge-pharaon.webp", "linge-pouce.webp"];
const HEAVY=["topo-08-1.bin", "topo-09-1.bin", "topo-10-1.bin", "topo-11-1.bin", "topo-12-1.bin", "topo-13-1.bin", "topo-13-2.bin", "topo-14-1.bin", "topo-14-2.bin", "topo-15-1.bin", "topo-15-2.bin", "topo-15-3.bin", "topo-15-4.bin", "sat-08-1.bin", "sat-09-1.bin", "sat-10-1.bin", "sat-11-1.bin", "sat-11-2.bin", "sat-12-1.bin", "sat-13-1.bin", "sat-13-2.bin", "sat-14-1.bin", "sat-14-2.bin", "dem-c12.png"];
const fname=u=>decodeURIComponent(new URL(u).pathname.split('/').pop());
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const t=await caches.open(TILES);
  for(const k of await caches.keys()){
    if(k===SHELL||k===TILES||k===PHOTOS)continue;
    const c=await caches.open(k);
    for(const r of await c.keys()){if(HEAVY.includes(fname(r.url))&&!(await t.match(r))){const res=await c.match(r);if(res)await t.put(r,res)}}
    await caches.delete(k);
  }
  for(const r of await t.keys())if(!HEAVY.includes(fname(r.url)))await t.delete(r);
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='upload.wikimedia.org'){e.respondWith((async()=>{const c=await caches.open(PHOTOS);const hit=await c.match(e.request,{ignoreVary:true,ignoreSearch:true});if(hit)return hit;const res=await fetch(e.request);if(res.ok&&res.type!=='opaque')c.put(e.request.url,res.clone());return res})());return}
  if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const hit=await caches.match(e.request,{ignoreSearch:true});if(hit)return hit;
    try{
      const res=await fetch(e.request);
      if(res.ok){const c=await caches.open(HEAVY.includes(fname(u.href))?TILES:SHELL);c.put(e.request,res.clone())}
      return res;
    }catch(err){
      if(e.request.mode==='navigate'){const r=await caches.match('index.html',{ignoreSearch:true})||await caches.match('./');if(r)return r}
      throw err;
    }
  })());
});
