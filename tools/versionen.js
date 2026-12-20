// Setzt in index.html hinter jede eigene .js/.css-Datei ?v=<Prüfsumme des Inhalts>.
// Ändert sich eine Datei, ändert sich die Zahl, und der Browser lädt sie neu statt aus dem Cache.
//   node tools/versionen.js          → index.html aktualisieren (nach jeder Änderung an .js/.css)
//   node tools/versionen.js --check  → nur prüfen (macht der Selbsttest), Exit-Code 1 wenn veraltet
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html'),html=fs.readFileSync(file,'utf8');
const neu=html.replace(/(src|href)="([\w\/.-]+\.(?:js|css))(?:\?v=[\w]*)?"/g,(m,attr,f)=>
  `${attr}="${f}?v=${crypto.createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8)}"`);
if(process.argv.includes('--check')){if(neu!==html){console.error('index.html: ?v=-Nummern veraltet → node tools/versionen.js ausführen');process.exit(1)}}
else if(neu!==html){fs.writeFileSync(file,neu);console.log('index.html: ?v=-Nummern aktualisiert')}else console.log('index.html: alles aktuell');
