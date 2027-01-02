const CACHE='workout-tracker-v1.6.2-connection-fix';
const FILES=['./','./index.html','./style.css?v=1.6.2','./account.js?v=1.6.2.1','./app.js?v=1.6.2','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/mascot-1.webp','./assets/mascot-2.webp','./assets/mascot-3.webp','./assets/mascot-4.webp','./assets/mascot-5.webp','./assets/mascot-6.webp','./assets/mascot-7.webp','./assets/mascot-8.webp','./assets/mascot-9.webp','./assets/mascot-10.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('six-weeks-')||k.startsWith('workout-tracker-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 if(event.request.url.startsWith(new URL('./programmes/',self.registration.scope).href)){
 event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(event.request,{signal:AbortSignal.timeout(4000)});if(res.ok)await c.put(event.request,res.clone());return res}catch{return (await c.match(event.request))||Response.error()}})());return
 }
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request,{signal:AbortSignal.timeout(3000)}).catch(()=>caches.open(CACHE).then(cache=>cache.match(new URL('./index.html',self.registration.scope).href))));return;}
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
