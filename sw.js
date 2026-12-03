const VERSION='little-habit-v1';
const ROOT=new URL('./',self.registration.scope);
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/pet/frog-watch.png','./assets/pet/frog-angry.png','./assets/pet/frog-confused.png','./assets/pet/frog-crying.png','./assets/pet/frog-sad.png','./assets/pet/frog-sombrero.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('little-habit-')&&key!==VERSION).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok&&new URL(event.request.url).pathname.startsWith(ROOT.pathname)){const copy=response.clone();caches.open(VERSION).then(cache=>cache.put(event.request,copy))}return response;
  }).catch(()=>event.request.mode==='navigate'?caches.match(new URL('./index.html',ROOT).href):Response.error())));
});
