// Baut die Lernzettel als PDF: pdf/<themen-id>.pdf (ein Thema) und pdf/<fach>.pdf (ganzes Fach), dazu lernzettel.js mit der Liste für die Seite.
//   node tools/pdf.js          → nur die Lernzettel, deren Inhalt sich geändert hat (nach jeder Änderung an Spickzettel, Formeln, Erklärung oder Schaubild)
//   node tools/pdf.js --alle   → alle neu (nach einer Änderung am Aussehen hier in dieser Datei)
// Ein Lernzettel = Erklärung + Spickzettel + Formelsammlung des Themas. Danach node tools/versionen.js ausführen.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),dir=path.join(root,'pdf'),liste=path.join(root,'lernzettel.js'),alle=process.argv.includes('--alle');
const CSS=`@page{size:A4}
html,body{background:#fff!important;color:#121318;font:10.5pt/1.45 "Liberation Sans",Arial,"Noto Color Emoji",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body::before,body::after{display:none!important}   /* Farbverlauf und Körnung der Seite: im PDF riesige Bilder */
*,*::before,*::after{animation:none!important;transition:none!important}
h1{font-size:25pt;line-height:1.1;letter-spacing:-.02em;margin:0 0 5mm}
h2{font-size:18pt;line-height:1.15;letter-spacing:-.02em;margin:0 0 3mm}
.lz{overflow-wrap:break-word;hyphens:auto}.lz+.lz,.toc+.lz{break-before:page}
.lz>.fachz{color:#5f616c;font-size:9pt;margin:0 0 1mm}
.lz .teil{font-size:9pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);border-bottom:1.5pt solid var(--acc);padding-bottom:1mm;margin:7mm 0 3mm;break-after:avoid}
.lz h3{font-size:13pt;margin:5mm 0 1.5mm;padding:0;border:0;color:#121318;break-after:avoid}.lz h4{font-size:11pt;margin:3mm 0 1mm;break-after:avoid}
.lz p{margin:1.5mm 0;orphans:3;widows:3}.lz ul,.lz ol{margin:1.5mm 0;padding-left:6mm}
.lz table.h{display:table;overflow:visible;font-size:9.5pt}.lz tr,.lz .bild,.lz .katex-display{break-inside:avoid}
.lz .katex-display{overflow:visible}.lz .bild svg{max-width:125mm}.lz .bild figcaption{font-size:9pt}
.lz .card{background:#f7f6fb;box-shadow:none;border-radius:2mm;padding:3mm 4mm;font-size:10pt;break-inside:avoid}.lz .card::before,.lz .card::after{display:none}
.lz details summary{list-style:none;font-weight:700}.lz details summary::marker{content:""}
.toc ol{padding-left:7mm;font-size:12pt;line-height:1.9}.toc a{color:inherit;text-decoration:none}`;
(async()=>{
  const b=await chromium.launch(),p=await b.newPage();
  await p.addInitScript(()=>{try{localStorage.setItem('mq-theme','light')}catch(e){}});
  await p.goto('file://'+root+'/index.html');await p.waitForFunction(()=>window.renderMathInElement&&document.getElementById('app').children.length);
  const [F,ALT]=await p.evaluate(()=>[Object.entries(SUBJ).map(([k,f])=>({k,name:f.name,q:lzQuelle(k),T:f.topics().map(t=>({id:t.id,q:lzQuelle(t.id)}))})),PDF]);
  const sha=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,8),neu={};let n=0;
  await p.addStyleTag({content:CSS});fs.mkdirSync(dir,{recursive:true});
  const baue=async(id,k,ids)=>{
    const titel=await p.evaluate(([id,k,ids])=>{
      const f=SUBJ[k],T=f.topics().filter(t=>ids.includes(t.id)),ganz=id===k;document.querySelectorAll('header,.intro,#menu').forEach(e=>e.remove());document.body.className='';
      const el=document.body;el.innerHTML=(ganz?`<div class="toc"><h1>${f.emo} ${f.name}</h1><p>Lernzettel zu allen ${T.length} Themen: Erklärung, Spickzettel${T.some(t=>t.formeln)?' und Formelsammlung':''}.</p><ol>${T.map(t=>`<li><a href="#z-${t.id}">${t.name}</a></li>`).join('')}</ol></div>`:'')
        +T.map(t=>`<section class="lz theory" id="z-${t.id}"><p class="fachz">${f.name}</p><h2>${t.emo} ${t.name}</h2><div class="teil">Erklärung</div>${t.lern||''}<div class="teil">Spickzettel</div>${t.theory}${t.formeln?`<div class="teil">Formelsammlung</div>${t.formeln}`:''}</section>`).join('');
      tex(el);
      el.querySelectorAll('details').forEach(d=>{d.open=true;const s=d.querySelector('summary');if(s)s.textContent=s.textContent.replace(' anzeigen','')});el.querySelectorAll('video,audio').forEach(e=>e.remove());
      return document.title=ganz?`Lernzettel ${f.name}`:`Lernzettel ${f.name} – ${T[0].name}`},[id,k,ids]);
    await p.setViewportSize({width:Math.round(178/25.4*96),height:1000});await p.evaluate(()=>document.fonts.ready);
    // Zu breite Tabellen und Formeln auf Seitenbreite verkleinern (abschneiden darf der Druck nichts)
    await p.evaluate(()=>{const W=document.body.clientWidth;document.querySelectorAll('table.h,.katex-display>.katex').forEach(e=>{const w=Math.max(e.scrollWidth,e.getBoundingClientRect().width),x=e.closest('.card')?W-60:W;if(w>x)e.style.zoom=x/w})});
    const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),st='font:8px Liberation Sans,Arial,sans-serif;color:#777;width:100%;padding:0 16mm;display:flex;justify-content:space-between';
    await p.pdf({path:path.join(dir,id+'.pdf'),format:'A4',printBackground:true,outline:true,tagged:true,margin:{top:'16mm',bottom:'16mm',left:'16mm',right:'16mm'},displayHeaderFooter:true,headerTemplate:'<span></span>',
      footerTemplate:`<div style="${st}"><span>${esc(titel)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`});n++};
  for(const f of F)for(const [id,q,ids] of [...f.T.map(t=>[t.id,t.q,[t.id]]),[f.k,f.q,f.T.map(t=>t.id)]]){
    neu[id]=sha(q);if(alle||ALT[id]!==neu[id]||!fs.existsSync(path.join(dir,id+'.pdf')))await baue(id,f.k,ids)}
  await b.close();
  for(const f of fs.readdirSync(dir))if(!neu[f.replace(/\.pdf$/,'')])fs.unlinkSync(path.join(dir,f));   // Themen, die es nicht mehr gibt
  fs.writeFileSync(liste,`// Automatisch erstellt von tools/pdf.js, nicht von Hand ändern: Lernzettel in pdf/<id>.pdf → Prüfsumme des Inhalts
Object.assign(PDF,{\n${F.map(f=>' '+[...f.T.map(t=>t.id),f.k].map(id=>`${id}:'${neu[id]}'`).join(',')).join(',\n')}\n});\n`);
  console.log(`Lernzettel: ${n} neu gebaut, ${Object.keys(neu).length} insgesamt. Jetzt noch: node tools/versionen.js`)})();
