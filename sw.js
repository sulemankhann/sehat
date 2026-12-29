// Keeps the app working offline. Change V when any app file changes.
importScripts('data.js');
const V='sehat-2',F=['./','index.html','data.js','icons.js','credits.js','app.js','manifest.webmanifest','icon.png'];
const PICS=[...EX.flatMap(x=>[0,1].map(i=>`img/ex/${x.id}-${i}.jpg`)),...new Set(FOOD.map(f=>`img/food/${f.img}.jpg`))];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F).then(()=>Promise.allSettled(PICS.map(p=>c.add(p))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sehat-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
