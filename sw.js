const CACHE='workout-tracker-v1.4.1';
const FILES=['./','./index.html','./style.css?v=1.4.1','./app.js?v=1.4.1','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/mascot-1.webp','./assets/mascot-2.webp','./assets/mascot-3.webp','./assets/mascot-4.webp','./assets/mascot-5.webp','./assets/mascot-6.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('six-weeks-')||k.startsWith('workout-tracker-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match('./index.html')));return;}
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
