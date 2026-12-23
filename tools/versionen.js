// Setzt in index.html hinter jede eigene .js/.css-Datei ?v=<Prüfsumme des Inhalts>.
// Ändert sich eine Datei, ändert sich die Zahl, und der Browser lädt sie neu statt aus dem Cache.
// Hat die Seite ein Manifest (<link rel="manifest">), entstehen dabei auch manifest.webmanifest (App-Name, Symbole) und sw.js (Offline-Kopie, Vorlage: tools/sw.js).
//   node tools/versionen.js          → aktualisieren (nach jeder Änderung an .js/.css)
//   node tools/versionen.js --check  → nur prüfen (macht der Selbsttest), Exit-Code 1 wenn veraltet
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),P=f=>path.join(root,f),sha=x=>crypto.createHash('sha1').update(x).digest('hex').slice(0,8);
const html=fs.readFileSync(P('index.html'),'utf8'),refs=[];
const neu=html.replace(/(src|href)="([\w\/.-]+\.(?:js|css))(?:\?v=[\w]*)?"/g,(m,attr,f)=>{const u=`${f}?v=${sha(fs.readFileSync(P(f)))}`;refs.push(u);return`${attr}="${u}"`});
const ziel={'index.html':neu};
if(/<link rel="manifest"/.test(html)){
  const SITE=new Function(fs.readFileSync(P('site.js'),'utf8')+';return SITE')(),icons=[['icon-192.png','192x192','any'],['icon-512.png','512x512','any'],['icon-maskable.png','512x512','maskable']];
  ziel['manifest.webmanifest']=JSON.stringify({name:SITE.title,short_name:SITE.name,description:'Spielerisch für die Klausuren lernen, auch ohne Internet.',lang:'de',id:'./',start_url:'./',scope:'./',display:'standalone',
    background_color:'#f4f3ef',theme_color:'#f4f3ef',icons:icons.map(([src,sizes,purpose])=>({src,sizes,type:'image/png',purpose}))},null,2)+'\n';
  const fest=['manifest.webmanifest',...icons.map(x=>x[0]),...fs.readdirSync(P('katex/fonts')).map(f=>'katex/fonts/'+f)];
  const v=sha(neu+ziel['manifest.webmanifest']+fest.slice(1).map(f=>sha(fs.readFileSync(P(f)))).join());
  ziel['sw.js']=fs.readFileSync(P('tools/sw.js'),'utf8').replace(/^\/\/ VORLAGE.*\n/,'// Automatisch erstellt von tools/versionen.js aus tools/sw.js, nicht von Hand ändern.\n')
    .replace("'__KEY__'",()=>JSON.stringify(SITE.key)).replace("'__VERSION__'",()=>JSON.stringify(v)).replace("['__DATEIEN__']",()=>JSON.stringify(['./',...refs,...fest]));
}
const alt=Object.keys(ziel).filter(f=>!fs.existsSync(P(f))||fs.readFileSync(P(f),'utf8')!==ziel[f]);
if(process.argv.includes('--check')){if(alt.length){console.error(alt.join(', ')+': veraltet → node tools/versionen.js ausführen');process.exit(1)}}
else{for(const f of alt)fs.writeFileSync(P(f),ziel[f]);console.log(alt.length?'Aktualisiert: '+alt.join(', '):'Alles aktuell')}
