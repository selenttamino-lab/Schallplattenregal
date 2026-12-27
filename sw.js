// Macht das Plattenregal ohne Netz nutzbar. Gilt nur für diesen Ordner, fremde Zwischenspeicher bleiben unberührt.
const C='schallplattenregal-seite',ORT=new URL('./',self.location).href,GRUND=['./','manifest.json','icon.png','stapel.webp','rillen.webp','kiste.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(GRUND.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await c.put(new URL(u,ORT).href,r)}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(ORT)||u.pathname.endsWith('.bin'))return;
  const seite=q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname),name=seite?ORT:u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(C),alt=await c.match(name),netz=fetch(seite?ORT:name,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(name,r.clone());return r});
    if(!alt)return netz;if(!seite){e.waitUntil(netz.catch(()=>{}));return alt}
    const r=await Promise.race([netz.catch(()=>null),new Promise(f=>setTimeout(f,3500,null))]);e.waitUntil(netz.catch(()=>{}));return r&&r.ok?r:alt})())});
