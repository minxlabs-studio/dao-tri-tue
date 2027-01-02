// Offline support: the game shell is cached on install; Google Fonts are cached the first time they load.
const CACHE='daotritue-v106';
// Voice clips never change under the same name, so they keep their own cache across versions.
const VOICE='daotritue-giong-1';
// The page is stored as './' only: Cloudflare redirects index.html to ./, and a redirected copy can't be shown offline.
const SHELL=['./','chuyen-nha.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==VOICE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(/\/sw\.js$/.test(url.pathname))return;
  if(url.href.startsWith(self.registration.scope+'game/'))return; // other games live in game/, never cache them as this game's page
  if(req.headers.has('range')&&/\.mp3$/.test(url.pathname))return; // <audio> needs a real partial response (iPhone), so let the network answer
  if(url.origin===location.origin&&/\/assets\/voice\/.*\.mp3$/.test(url.pathname)){
    e.respondWith(caches.open(VOICE).then(c=>c.match(url.href).then(hit=>hit||fetch(url.href).then(r=>{if(r.ok)c.put(url.href,r.clone());return r}))));return;
  }
  // pages: network first so updates arrive, cache as fallback when offline
  if(req.mode==='navigate'){e.respondWith(fetch(req,{cache:'no-store'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put('./',cp))}return r}).catch(()=>caches.match('./')));return}
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$|cloudfront\.net$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r})));
  }
});
