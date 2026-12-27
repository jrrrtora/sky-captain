/* keeps the whole game on the device so it opens without a network; a new build gets a new cache name */
const CACHE='skycap-7a0a40591b',FILES=["./", "index.html", "play/index.html", "manifest.webmanifest", "three.min.js", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fighter/index.html", "liner/index.html", "heli/index.html", "cn/index.html", "su/index.html", "classic/index.html", "cargo/index.html", "sea/index.html", "glider/index.html"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
