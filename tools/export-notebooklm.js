// Erzeugt die Quellen für Gemini Notebook / NotebookLM aus den Inhalten der Seite:
//   node tools/export-notebooklm.js [zielordner]
//   → <ziel>/<Fach>/01_….md, <ziel>/<Fach>_alle_Themen.md, <ziel>/ANLEITUNG.md  (ein Ordner pro Fach aus SUBJ)
// Standard-Ziel: notebooklm/NotebookLM_Quellen. Nach jeder inhaltlichen Änderung an einer Fach-Datei neu ausführen.
// Diese Datei ist in beiden Lern-Repos identisch.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.resolve(process.argv[2]||path.join(root,'notebooklm','NotebookLM_Quellen'));
const slug=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue').replace(/ß/g,'ss')
  .replace(/&/g,'und').replace(/[:,.()]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+root+'/index.html');
  const data=await p.evaluate(()=>{
    // feste Zufallszahlen: gleiche Inhalte ergeben die gleichen Beispielaufgaben, also keine unnötigen Änderungen in Git
    let z=20261220;Math.random=()=>{z=z+0x6D2B79F5|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
    // HTML → Markdown (Überschriften, fett, Listen, Tabellen, Klausuraufgaben-Kasten)
    const md=h=>{const d=document.createElement('div');d.innerHTML=h;
      const inl=n=>[...n.childNodes].map(c=>{if(c.nodeType===3)return c.textContent.replace(/\s+/g,' ');const t=c.tagName;
        if(t==='B'||t==='STRONG'){const x=inl(c).trim();return x?`**${x}**`:''}if(t==='BR')return '\n';if(t==='I'||t==='EM')return `*${inl(c).trim()}*`;
        if(t==='SVG'||t==='svg')return `[Grafik: ${c.getAttribute('aria-label')||''}]`;return inl(c)}).join('');
      const blk=n=>{let o='',buf='';const flush=()=>{const x=buf.replace(/[ \t]+\n/g,'\n').replace(/\n /g,'\n').trim();if(x)o+=x+'\n\n';buf=''};
        for(const c of n.childNodes){const t=c.tagName;
          if(c.nodeType===3||['B','STRONG','I','EM','BR','SPAN','A','SMALL','CODE'].includes(t))buf+=c.nodeType===3?c.textContent.replace(/\s+/g,' '):inl({childNodes:[c]});
          else if(t==='H3'){flush();o+='### '+inl(c).trim()+'\n\n'}
          else if(t==='UL'||t==='OL'){flush();[...c.children].forEach((li,i)=>o+=(t==='OL'?(i+1)+'. ':'- ')+inl(li).trim()+'\n');o+='\n'}
          else if(t==='TABLE'){flush();const R=[...c.rows].map(r=>[...r.cells].map(x=>inl(x).trim().replace(/\n/g,' ').replace(/\|/g,'/')));
            o+='| '+R[0].join(' | ')+' |\n|'+R[0].map(()=>'---').join('|')+'|\n'+R.slice(1).map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n\n'}
          else if(t==='DETAILS'){flush();const s=c.querySelector('summary');if(s)s.remove();o+='**Musterlösung:** '+blk(c).trim()+'\n\n'}
          else if(t==='svg'||t==='SVG'){flush();o+=`[Grafik: ${c.getAttribute('aria-label')||''}]\n\n`}
          else if(t==='DIV'&&/Klausur:/.test(c.textContent)&&c.querySelector('details')){flush();const det=c.querySelector('details');det.remove();
            o+='### Klausuraufgabe\n\n'+blk(c).replace('**📝 So kommt es in der Klausur:**','').trim()+'\n\n'+blk({childNodes:[det]})}
          else if(t==='DIV'&&c.classList.contains('row'))continue;
          else{flush();o+=blk(c)}}
        flush();return o};
      return blk(d).replace(/\n{3,}/g,'\n\n').trim()};
    return {studium:SITE.studium,faecher:Object.entries(SUBJ).map(([k,f])=>{const card=document.createElement('div');card.innerHTML=f.card||'';card.querySelectorAll('.row').forEach(x=>x.remove());
      const h=card.querySelector('h3'),ht=h?h.textContent.replace(/^\W+/,'').trim():'Klausur-Schwerpunkte';if(h)h.remove();
      return{k,name:f.name,rahmen:`### ${ht}\n\n`+md(card.innerHTML),
      topics:f.topics().map(t=>{const ex=[];for(const g of new Set(t.gens))if(G[g]&&!g.startsWith('q_')){const x=G[g]();if(x.fields)for(let i=0;i<2;i++){const y=i?G[g]():x;ex.push({q:md(y.q),a:y.fields.map(f=>f.l.replace(/\\text\{([^}]*)\}/g,'$1').replace(/\\%/g,'%').replace(/_\{([^}]*)\}/g,' $1')+' = '+de(f.a,3)).join(', '),sol:md(y.sol)})}}
        return{id:t.id,name:t.name,theory:md(t.theory),lern:md(t.lern),formeln:t.formeln?md(t.formeln):'',ex,
          karten:kkCards(t).map(c=>[md(c.f),md(c.b)])}})}})}});
  const {studium,faecher}=data;
  fs.mkdirSync(out,{recursive:true});
  for(const f of faecher){const dir=path.join(out,f.name);fs.mkdirSync(dir,{recursive:true});let all='';
    f.topics.forEach((t,i)=>{let s=`# ${f.name} – ${t.name}\n\nQuelldokument für die Klausurvorbereitung (Thema ${i+1} von ${f.topics.length} im Fach ${f.name}${studium?', Studiengang '+studium:''}). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.\n\n`;
      s+=`## Klausurrahmen ${f.name}\n\n${f.rahmen}\n\n## Erklärung: worum es geht, Lösungswege, typische Fehler\n\n${t.lern}\n\n## Spickzettel: das Wichtigste kompakt\n\n${t.theory}\n\n`;
      if(t.formeln)s+=`## Formeln\n\n${t.formeln}\n\n`;
      if(t.ex.length)s+=`## Durchgerechnete Beispielaufgaben\n\n`+t.ex.map((e,j)=>`**Beispiel ${j+1}:** ${e.q}\n\n**Ergebnis:** ${e.a}\n\n**Lösungsweg:** ${e.sol}`).join('\n\n')+'\n\n';
      s+=`## Prüfungsfragen mit Antworten\n\n`+t.karten.map(([q,a],j)=>`**Frage ${j+1}:** ${q}\n\n**Antwort:** ${a}`).join('\n\n')+'\n';
      fs.writeFileSync(path.join(dir,String(i+1).padStart(2,'0')+'_'+slug(t.name)+'.md'),s);all+=s+'\n\n---\n\n'});
    fs.writeFileSync(path.join(out,slug(f.name)+'_alle_Themen.md'),all)}
  fs.writeFileSync(path.join(out,'ANLEITUNG.md'),`# So machst du daraus Podcasts und Videos in Gemini Notebook (früher NotebookLM)

1. notebook.google.com öffnen und pro Fach ein eigenes Notebook anlegen (z. B. „${faecher[0].name}“).
2. Als Quelle hochladen: entweder die eine Datei \`<Fach>_alle_Themen.md\` oder die einzelnen Themen-Dateien aus dem Fach-Ordner.
3. Rechts im Studio auf „Audio Overview“ (Podcast) oder „Video Overview“ (Lernvideo) tippen. Über „Anpassen“ Sprache Deutsch wählen und einen Fokus angeben, z. B.:
   „Konzentriere dich nur auf das Thema ${faecher[0].topics[0].name}. Erkläre es mit Beispielen, beantworte die Klausuraufgabe aus der Quelle Schritt für Schritt und nenne die typischen Fehler.“
4. Für eine Folge pro Thema: im Quellenbereich nur die eine Themen-Datei anhaken und dann die Audio- oder Video-Zusammenfassung erzeugen.
5. Fertige Dateien kommen ins Medien-Repo des Semesters (\`semester-<N>-…\`, siehe LERN-QUEST.md) nach \`podcast/nlm/\` bzw. \`video/\` und werden in \`medien.js\` (NLM bzw. VIDEO) eingetragen, danach \`node tools/versionen.js\` – Details im README.
`);
  console.log(faecher.map(f=>f.name+': '+f.topics.length+' Themen').join(', ')+' → '+out);await b.close()})();
