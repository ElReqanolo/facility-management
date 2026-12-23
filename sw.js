// Automatisch erstellt von tools/versionen.js aus tools/sw.js, nicht von Hand ändern.
// Offline-Kopie der Lernseite: Beim ersten Besuch werden alle Dateien der Seite auf dem Gerät gespeichert, bei jeder neuen Version einmal ausgetauscht.
// Die Seite selbst kommt mit Internet immer frisch vom Server, ohne Internet aus der Kopie. Podcasts und Videos speichert nur, wer sie herunterlädt (engine.js, dlLoad).
const KEY="mq",APP=KEY+'-app-'+"8c707af0",MEDIEN=KEY+'-medien',DATEIEN=["./","katex/katex.min.css?v=3f94e1b7","katex/katex.min.js?v=4881bfc9","katex/auto-render.min.js?v=61e52860","engine.css?v=bfa4dfc0","site.js?v=68bfd1d9","engine.js?v=7e2b1791","bilder.js?v=58373b93","mathe.js?v=116433e6","bwl.js?v=ca51af77","bau.js?v=0af41454","fm.js?v=e7cbe17b","steuer.js?v=c6f1f10c","sbv.js?v=3f17725d","medien.js?v=8b7b6ba3","lernzettel.js?v=b79f9144","podcast.js?v=f95e234a","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png","katex/fonts/KaTeX_AMS-Regular.woff2","katex/fonts/KaTeX_Caligraphic-Bold.woff2","katex/fonts/KaTeX_Caligraphic-Regular.woff2","katex/fonts/KaTeX_Fraktur-Bold.woff2","katex/fonts/KaTeX_Fraktur-Regular.woff2","katex/fonts/KaTeX_Main-Bold.woff2","katex/fonts/KaTeX_Main-BoldItalic.woff2","katex/fonts/KaTeX_Main-Italic.woff2","katex/fonts/KaTeX_Main-Regular.woff2","katex/fonts/KaTeX_Math-BoldItalic.woff2","katex/fonts/KaTeX_Math-Italic.woff2","katex/fonts/KaTeX_SansSerif-Bold.woff2","katex/fonts/KaTeX_SansSerif-Italic.woff2","katex/fonts/KaTeX_SansSerif-Regular.woff2","katex/fonts/KaTeX_Script-Regular.woff2","katex/fonts/KaTeX_Size1-Regular.woff2","katex/fonts/KaTeX_Size2-Regular.woff2","katex/fonts/KaTeX_Size3-Regular.woff2","katex/fonts/KaTeX_Size4-Regular.woff2","katex/fonts/KaTeX_Typewriter-Regular.woff2"];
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
