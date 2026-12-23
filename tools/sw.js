// VORLAGE für sw.js im Hauptordner. Nur hier ändern, dann node tools/versionen.js ausführen.
// Offline-Kopie der Lernseite: Beim ersten Besuch werden alle Dateien der Seite auf dem Gerät gespeichert, bei jeder neuen Version einmal ausgetauscht.
// Die Seite selbst kommt mit Internet immer frisch vom Server, ohne Internet aus der Kopie. Podcasts und Videos speichert nur, wer sie herunterlädt (engine.js, dlLoad).
const KEY='__KEY__',APP=KEY+'-app-'+'__VERSION__',MEDIEN=KEY+'-medien',DATEIEN=['__DATEIEN__'];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(DATEIEN.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
// Beide Lernseiten teilen sich eine Domain: nur eigene alte Kopien löschen, nie die der anderen Seite
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith(KEY+'-app-')&&k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(/\.(mp4|m4a|mp3)$/.test(new URL(r.url).pathname))return e.respondWith(medium(r));
  if(!r.url.startsWith(self.registration.scope))return;
  if(r.mode==='navigate')return e.respondWith(seite(r));
  e.respondWith(caches.open(APP).then(c=>c.match(r.url)).then(x=>x||fetch(r)))});
// Schlechtes Netz: nach 4 Sekunden die gespeicherte Seite zeigen, statt weiter zu warten
async function seite(r){const kopie=()=>caches.open(APP).then(c=>c.match('./')),pfad=new URL(r.url).pathname,start=new URL(self.registration.scope).pathname;
  if(pfad!==start&&pfad!==start+'index.html')return fetch(r);
  const netz=fetch(r);
  try{const x=await Promise.race([netz,new Promise(z=>setTimeout(z,4000))]);return x&&x.ok?x:await kopie()||x||netz}catch(e){return await kopie()||Response.error()}}
// Player fragen Podcasts und Videos stückweise an (Range): das passende Stück aus der gespeicherten Datei schneiden
async function medium(r){const x=await caches.open(MEDIEN).then(c=>c.match(r.url));if(!x)return fetch(r);
  const b=await x.blob(),typ=x.headers.get('content-type')||'',m=/^bytes=(\d*)-(\d*)$/.exec(r.headers.get('range')||'');
  if(!m||(!m[1]&&!m[2]))return new Response(b,{headers:{'content-type':typ,'content-length':b.size,'accept-ranges':'bytes'}});
  const von=m[1]?+m[1]:Math.max(0,b.size-+m[2]),bis=m[1]&&m[2]?Math.min(+m[2],b.size-1):b.size-1;
  if(von>bis)return new Response(null,{status:416,headers:{'content-range':`bytes */${b.size}`}});
  return new Response(b.slice(von,bis+1,typ),{status:206,headers:{'content-type':typ,'content-length':bis-von+1,'content-range':`bytes ${von}-${bis}/${b.size}`,'accept-ranges':'bytes'}})}
