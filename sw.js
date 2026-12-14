// Service worker: la app funciona sin conexión.
const V="tg-v2";
const CORE=["./","index.html","manifest.json","apple-touch-icon.png","icon-192.png","icon-512.png","https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"];
const ESQ=["ce1-1.webp", "ce1-2.webp", "ce1-3.webp", "ce1-4.webp", "ce1-5.webp", "corona-1.webp", "corona-2.webp", "cortes-1.webp", "cortes-10.webp", "cortes-2.webp", "cortes-3.webp", "cortes-4.webp", "cortes-5.webp", "cortes-6.webp", "cortes-7.webp", "cortes-8.webp", "cortes-9.webp", "ctr10-1.webp", "ctr10-2.webp", "ctr10-3.webp", "ctr10-4.webp", "ctr10-5.webp", "ctr2-1.webp", "ctr2-2.webp", "ctr2-3.webp", "ctr2-4.webp", "ctr3-1.webp", "ctr3-2.webp", "ctr3-3.webp", "ctr3-4.webp", "ctr3-5.webp", "ctr3-6.webp", "ctr3-7.webp", "ctr3-8.webp", "ctr4-1.webp", "ctr4-2.webp", "ctr4-3.webp", "ctr4-4.webp", "ctr5-1.webp", "ctr5-2.webp", "ctr9-1.webp", "ctr9-2.webp", "ctr9-3.webp", "ctr9-4.webp", "ctr9-5.webp", "ctr9-6.webp", "l39-1.webp", "l39-10.webp", "l39-11.webp", "l39-12.webp", "l39-13.webp", "l39-14.webp", "l39-15.webp", "l39-16.webp", "l39-17.webp", "l39-18.webp", "l39-19.webp", "l39-2.webp", "l39-20.webp", "l39-21.webp", "l39-3.webp", "l39-4.webp", "l39-5.webp", "l39-6.webp", "l39-7.webp", "l39-8.webp", "l39-9.webp"].map(f=>"esquemas/"+f);
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{await c.addAll(CORE);for(const u of ESQ){try{await c.add(u);}catch(_){try{await c.add(u.replace("esquemas/",""));}catch(__){}}}}));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request; if(r.method!=="GET") return;
  const u=new URL(r.url);
  // La página: primero red (para recibir versiones nuevas), si no hay conexión, la guardada.
  if(r.mode==="navigate"||u.pathname.endsWith("/index.html")){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put("index.html",cp));return res;}).catch(()=>caches.match("index.html",{ignoreSearch:true})));return;}
  // Resto (esquemas, iconos, fuentes, jszip): primero lo guardado.
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u.host)){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})));}
});
