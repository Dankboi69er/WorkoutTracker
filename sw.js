const CACHE='workout-tracker-v1.7.0';
const FILES=['./','./index.html','./style.css?v=1.7.0','./account.js?v=1.7.0','./app.js?v=1.7.0','./social.js?v=1.7.0','./milestones.js?v=1.7.0','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/mascot-1.webp','./assets/mascot-2.webp','./assets/mascot-3.webp','./assets/mascot-4.webp','./assets/mascot-5.webp','./assets/mascot-6.webp','./assets/mascot-7.webp','./assets/mascot-8.webp','./assets/mascot-9.webp','./assets/mascot-10.webp'];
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

self.addEventListener('push',event=>{
 let type='friend'
 try{type=event.data.json().type}catch{}
 const body={friend:'You have a friend update.',award:'A friend reached a training milestone.',cheer:'Your achievement received cheers.',test:'Notifications are working.',reminder:'You have a workout planned for today.'}[type]||'You have new activity.'
 event.waitUntil(self.registration.showNotification('Workout Tracker',{body,icon:'./assets/icon-192.png',tag:'workout-'+type,data:{type}}))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const type=event.notification.data?.type||'friend'
 event.waitUntil((async()=>{
  const windows=await clients.matchAll({type:'window',includeUncontrolled:true})
  const tab=windows.find(c=>c.url.startsWith(self.registration.scope))
  if(tab){await tab.focus();tab.postMessage({workout17:type});return}
  return clients.openWindow(self.registration.scope+'#alert17-'+type)
 })())
})
