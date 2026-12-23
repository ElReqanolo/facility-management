// Selbsttest: npm test  (node tools/selftest.js)
const {chromium}=require('playwright'),path=require('path'),cp=require('child_process');
const root=path.join(__dirname,'..');
// Dateien laut Git statt laut Festplatte: so reicht im Testlauf auf GitHub ein Checkout ohne Videos und Podcasts
const DATEIEN=new Set(cp.execSync('git ls-files',{cwd:root,encoding:'utf8'}).split('\n')),da=f=>DATEIEN.has(f);
(async()=>{
  const b=await chromium.launch(),p=await b.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+root+'/index.html');
  await p.waitForFunction(()=>window.renderMathInElement,null,{timeout:20000});
  const res=await p.evaluate(()=>{const bad=[];const d=document.createElement('div');document.body.appendChild(d);
    for(const k in G)for(let i=0;i<200;i++){const g=G[k]();
      if(g.fields&&g.fields.some(f=>'a' in f&&(!isFinite(f.a)||!close(f.a,f.a,f.mod))))bad.push(k+': NaN answer');
      d.innerHTML=g.q+'<hr>'+g.sol;tex(d);
      const e=d.querySelector('.katex-error');if(e){bad.push(k+': '+e.title+' | '+e.textContent.slice(0,120));break}
      if(!String(g.sol||'').trim())bad.push(k+': Lösungsweg leer');
      if(g.choices&&(!(g.correct>=0)||new Set(g.choices).size!==g.choices.length))bad.push(k+': MC kaputt '+g.q.slice(0,80));
      if(/undefined|NaN/.test(d.textContent))bad.push(k+': undefined/NaN in text '+d.textContent.slice(0,150));}
    // Andere Aufgabenarten derselben Frage (Begriff eintippen, Zuordnen, Ankreuzen)
    for(const k in G)for(let i=0;i<40;i++){const g0=G[k]();for(const a in g0.alt||{}){const g=g0.alt[a]();if(!g)continue;if(artOf(g)!==a)bad.push(k+': Art '+a+' liefert '+artOf(g));
      d.innerHTML=g.q+'<hr>'+g.sol+(g.match?g.match.l.join('|')+g.match.r.join('|'):'');tex(d);if(d.querySelector('.katex-error')||/undefined|NaN/.test(d.textContent))bad.push(k+'/'+a+': Anzeige kaputt '+d.textContent.slice(0,100));
      if(g.text&&(txtCheck(g.text.show,g.text)!==1||g.text.w.some(w=>txtCheck(w,g.text))))bad.push(k+': Eintippen erkennt Antwort falsch: '+g.text.show);
      if(g.match){const m=g.match;if(m.l.length<2||new Set(m.r).size!==m.r.length||m.a.some(x=>!(x>=0&&x<m.r.length))||new Set(m.a).size<2)bad.push(k+': Zuordnen kaputt '+m.r.join('|'))}
      if(g.choices&&(!(g.correct>=0)||new Set(g.choices).size!==g.choices.length))bad.push(k+'/mc: MC kaputt')}}
    // Eintippen: Tippfehler, Artikel und Groß-/Kleinschreibung zählen, die falsche Antwort nicht
    {const T={a:variants('Opportunities (Chancen)'),show:'Opportunities (Chancen)',w:['Objectives (Ziele)']};
     [['chancen',1],['Oportunities',2],['objectives',0],['',null]].forEach(([x,v])=>{if(txtCheck(x,T)!==v)bad.push('Eintippen: '+x+' → '+txtCheck(x,T))});
     const M={a:variants('Maximalprinzip'),show:'Maximalprinzip',w:['Minimalprinzip']};if(txtCheck('Minimalprinzip',M)!==0||txtCheck('maximalprinzp',M)!==2)bad.push('Eintippen: Maximal/Minimal verwechselt');
     const K={a:variants('der Kommanditist'),show:'der Kommanditist',w:['der Komplementär']};if(txtCheck('Kommanditist',K)!==1||txtCheck('Komplementär',K)!==0)bad.push('Eintippen: Artikel');
     const F={a:variants('Funktionale Organisation'),show:'Funktionale Organisation',w:['Divisionale Organisation','Matrixorganisation']};if(txtCheck('funktionale',F)!==2||txtCheck('Organisation',F)!==0)bad.push('Eintippen: Schlüsselwort')}
    // Aufgabenarten wählen: beim Üben nur die gewählten, im Boss-Kampf und in der Prüfung alle; mindestens eine bleibt an
    {const f0=S.f,ax=S.ax;const k=Object.keys(SUBJ).find(k=>SUBJ[k].topics().some(t=>artenVon(t).length>=3)),t=SUBJ[k].topics().find(t=>artenVon(t).length>=3),A=artenVon(t);S.f=k;
     S.ax=A.slice(1);for(let i=0;i<20;i++){start(t.id);if(artOf(cur.g)!==A[0]){bad.push('Aufgabenarten: '+artOf(cur.g)+' trotz Abwahl');break}}
     if(!document.querySelector('.arten'))bad.push('Aufgabenarten: Auswahl fehlt beim Üben');
     const box=document.querySelector(`.arten input[value="${A[0]}"]`);box.checked=false;box.onchange();if(!box.checked||artAn(A[0])===false)bad.push('Aufgabenarten: alle abwählbar');
     S.ax=[];start(t.id);const b2=document.querySelector(`.arten input[value="${artOf(cur.g)}"]`),was=artOf(cur.g);b2.checked=false;b2.onchange();if(artOf(cur.g)===was||artAn(was))bad.push('Aufgabenarten: Abwahl tauscht Aufgabe nicht');
     S.ax=A.slice(1);const seen=new Set();for(let i=0;i<40;i++){start(null);seen.add(artOf(cur.g))}if(seen.size<2)bad.push('Boss-Kampf beachtet fälschlich die Auswahl');if(document.querySelector('.arten'))bad.push('Boss: Auswahl sichtbar');
     pStart([t.id],3);if(document.querySelector('.arten'))bad.push('Prüfung: Auswahl sichtbar');S.ax=ax||[];S.f=f0}
    const ALL=Object.values(SUBJ).flatMap(f=>f.topics());
    ALL.forEach(t=>t.gens.forEach(x=>{if(!G[x])bad.push('unbekannter Generator '+x)}));
    ALL.map(t=>t.id).forEach((id,i,a)=>{if(a.indexOf(id)!==i)bad.push('Themen-ID doppelt: '+id)});   // S.t ist fächerübergreifend nach ID
    for(const t of ALL){if(!t.lern)bad.push('Erklärung fehlt: '+t.id);if(/undefined/.test(t.lern))bad.push('Erklärung mit undefined (Schaubild falsch benannt?): '+t.id)}
    for(const t of ALL){if(!POD[t.id]&&!NLM[t.id])bad.push('Podcast fehlt: '+t.id)}
    for(const t of ALL)for(const [k,h] of [['Spickzettel',t.theory],['Formeln',t.formeln||''],['Erklärung',t.lern||'']]){d.innerHTML=h;tex(d);const e=d.querySelector('.katex-error');if(e)bad.push(k+' '+t.id+': '+e.title)}
    // Tipp-Joker: nie die richtige Antwort ausblenden, eingetragene Werte müssen stimmen
    for(const f of Object.keys(SUBJ)){S.f=f;for(const t of fach().topics())for(let k=0;k<5;k++){S.tip=5;start(t.id);const g=cur.g;
      while($('tip')&&S.tip>0)$('tip').click();
      if(g.choices&&document.querySelector(`.ch[data-i="${g.correct}"]`).disabled)bad.push('Joker blendet richtige Antwort aus: '+t.id);
      if(g.fields&&!document.querySelector('.fields input:not([readonly])')&&correct(g)!==true)bad.push('Joker trägt falschen Wert ein: '+t.id);
      if(g.text&&!g.text.show.toLowerCase().startsWith($('tin').value.toLowerCase()))bad.push('Joker: falscher Wortanfang '+t.id);
      if(g.match&&cur.mt.some((j,i)=>j!==null&&j!==g.match.a[i]))bad.push('Joker: falsche Zuordnung '+t.id)}}
    // Überspringen: neue Aufgabe, Boss-Platz, Leben und Serie bleiben
    const F0=SITE.start,FL=Object.keys(SUBJ).at(-1);   // erstes und letztes Fach dieser Seite
    S.f=F0;S.skip=2;S.streak=4;start(null);{const n=cur.n,l=cur.lives,g=cur.g;$('skp').click();if(cur.n!==n||cur.lives!==l||S.streak!==4||S.skip!==1||cur.g===g)bad.push('Überspringen kaputt')}
    // Längste Serie: Klick auf die Serie oben zeigt sie, zweiter Klick schließt
    {const b=S.best;S.streak=0;S.best=7;$('streak').click();const p=$('spop');if(!p||!/7/.test(p.textContent)||$('streak').getAttribute('aria-expanded')!=='true')bad.push('Längste Serie wird nicht angezeigt');
     $('streak').click();if($('spop'))bad.push('Fenster Längste Serie schließt nicht');S.best=b}
    // XP pro Fach: Gutschrift landet im aktuellen Fach, Klick auf XP zeigt die Liste
    {const x=S.xp,f=S.f,xf=JSON.stringify(xpByFach()),k=Object.keys(SUBJ)[1];S.f=k;const v=S.xf[k]||0;addXP(5);if(S.xf[k]!==v+5||S.xp!==x+5)bad.push('XP pro Fach zählt falsch');
     $('xp').click();const p=$('spop');if(!p||!p.querySelector('.xpf')||!p.textContent.includes(SUBJ[k].short||SUBJ[k].name))bad.push('XP pro Fach wird nicht angezeigt');
     $('streak').click();if(!$('spop')||$('spop').querySelector('.xpf'))bad.push('Wechsel XP → Serie kaputt');$('streak').click();S.xp=x;S.f=f;S.xf=JSON.parse(xf)}
    // Karteikarten: jedes Thema hat Karten, IDs eindeutig, Leitner-Fächer wandern richtig
    for(const t of ALL){const C=kkCards(t);if(!C.length)bad.push('keine Karteikarten: '+t.id);if(new Set(C.map(c=>c.id)).size!==C.length)bad.push('Karten-ID doppelt: '+t.id);
      for(const c of C){d.innerHTML=c.f+'<hr>'+c.b;tex(d);const e=d.querySelector('.katex-error');if(e)bad.push('Karteikarte '+t.id+': '+e.title)}}
    {S.f=FL;S.kk={};kk();const c=KQ.q[0];$('kkflip').click();$('kkok').click();if(S.kk[c.id][0]!==1||!(S.kk[c.id][1]>Date.now()))bad.push('Karteikarte: Gewusst kaputt');
     const d=KQ.q[0];$('kkflip').click();document.querySelector('#kkr button').click();if(S.kk[d.id][0]!==0||KQ.q[Math.min(3,KQ.q.length-1)]!==d)bad.push('Karteikarte: Nicht gewusst kaputt');S.kk={}}
    // Parser
    const t=[['1,5',1.5],['3/4',.75],['sqrt(2)',Math.SQRT2],['2√3',2*Math.sqrt(3)],['3pi/4',3*Math.PI/4],['-2',-2],['2^3',8],['40.000',40000],['1.234,5',1234.5],['12,5 %',12.5],['0.5',.5],['-1.500',-1500],['2 500 €',2500]];
    t.forEach(([s,v])=>{if(Math.abs(parseNum(s)-v)>1e-9)bad.push('parse '+s)});
    if(!isNaN(parseNum('alert(1)')))bad.push('parser accepts code');
    // Medien: NotebookLM-Folgen und Videos erscheinen an Fach und Thema (Testeinträge, danach Originale zurück)
    {const V0={...VIDEO},N0={...NLM},T0=SUBJ[F0].topics()[0].id;for(const k in VIDEO)delete VIDEO[k];for(const k in NLM)delete NLM[k];
     VIDEO[F0]='T';VIDEO[T0]='T';NLM[F0]=[['x','F']];NLM[T0]=[['y','A'],['z','B']];S.f=F0;
     home();if(!$('vid'))bad.push('Überblicksvideo fehlt auf der Fachseite');if(document.querySelectorAll('audio[src*="podcast/nlm/"]').length!==1)bad.push('Fach-Podcast fehlt auf der Fachseite');
     lern(T0);if(!$('tvid'))bad.push('Themenvideo fehlt in der Erklärung');
     pod(T0);if(document.querySelectorAll('audio[src*="podcast/nlm/"]').length!==2||document.querySelector('details'))bad.push('NotebookLM-Podcast-Seite kaputt');
     S.f=FL;home();if($('vid'))bad.push('Fach zeigt Video ohne Eintrag');
     for(const k in VIDEO)delete VIDEO[k];Object.assign(VIDEO,V0);for(const k in NLM)delete NLM[k];Object.assign(NLM,N0)}
    // Lena-und-Tom-Folge (POD) mit Skript, falls die Seite welche hat
    {const id=Object.keys(POD).find(id=>!NLM[id]);if(id){S.f=Object.keys(SUBJ).find(k=>SUBJ[k].topics().some(t=>t.id===id));pod(id);
     if(!document.querySelector('audio[src$=".mp3"]')||!document.querySelector('details p'))bad.push('Podcast-Seite kaputt')}}
    // Medien-XP: Vorspulen zählt nicht, ab 90 % echter Wiedergabe einmalig XP
    {S.m={};const m=document.createElement('audio');m.setAttribute('src','x.m4a');d.after(m);let ct=0;Object.defineProperty(m,'duration',{value:100});Object.defineProperty(m,'currentTime',{get:()=>ct});
     const tu=t=>{ct=t;m.dispatchEvent(new Event('timeupdate'))},x0=S.xp;
     tu(0);tu(95);for(let t=95;t<=100;t+=.25)tu(t);if(S.xp!==x0)bad.push('Medien-XP: Vorspulen gibt XP');
     tu(0);for(let t=0;t<=80;t+=.25)tu(t);if(S.xp!==x0)bad.push('Medien-XP: zu früh vergeben');
     for(let t=80;t<=90;t+=.25)tu(t);if(S.xp!==x0+10)bad.push('Medien-XP: nach 90 % keine XP');
     tu(0);for(let t=0;t<=100;t+=.25)tu(t);if(S.xp!==x0+10)bad.push('Medien-XP: doppelt vergeben');m.remove();S.m={};S.xp=x0}
    // Level-Kurve, Boss-, Sterne- und Karteikarten-Bonus
    {const x0=S.xp,ck=(xp,l)=>{S.xp=xp;if(lvlOf()!==l)bad.push('Level bei '+xp+' XP: '+lvlOf()+' statt '+l)};ck(0,1);ck(99,1);ck(100,2);ck(219,2);ck(220,3);ck(106920,100);
     S.xp=0;S.f=FL;start(null);cur.n=10;next();if(S.xp!==100)bad.push('Boss-Bonus ohne Lebensverlust kaputt: '+S.xp);
     S.xp=0;start(null);cur.n=10;cur.lives=1;next();if(S.xp!==50)bad.push('Boss-Bonus kaputt: '+S.xp);
     S.xp=0;start(null);cur.n=10;cur.lives=0;next();if(S.xp!==0)bad.push('Boss verloren gibt Bonus');
     const id=fach().topics()[0].id,o=S.t[id];S.t[id]={ok:4};S.streak=0;start(id);const g=cur.g;
     if(g.choices){cur.sel=g.correct;S.xp=0;check();if(S.xp!==10+1+25)bad.push('Sterne-Bonus kaputt: '+S.xp)}S.t[id]=o;
     // Ton: jede richtige Antwort klingt, Serien-Meilensteine (5, 10, …) und Level-up haben einen eigenen Ton
     {const T=[],o=window.sfx,s0=S.streak,id=fach().topics()[0].id,t0=S.t[id],ok=()=>{const g=cur.g;if(g.text)$('tin').value=g.text.show;else if(g.match)cur.mt=g.match.a.slice();else if(g.choices)cur.sel=g.correct;else if(g.fields)document.querySelectorAll('.fields input').forEach((el,i)=>{const f=g.fields[i];if('a' in f)el.value=String(f.a).replace('.',',')});else cur.click=g.click;check()};
      window.sfx=k=>T.push(k);S.xp=xpFor(50);S.streak=0;hud();document.querySelector(".lvlup")?.remove();T.length=0;for(let i=0;i<10;i++){start(id);ok()}
      if(T.join()!=='ok,ok,ok,ok,streak,ok,ok,ok,ok,streak')bad.push('Richtig-Ton falsch: '+T.join());
      T.length=0;S.xp=xpFor(lvlOf()+1)-1;hud();start(id);ok();if(T.join()!=='level')bad.push('Level-up-Ton falsch: '+T.join());
      document.querySelector('.lvlup')?.remove();window.sfx=o;S.streak=s0;S.t[id]=t0;S.xp=x0;hud()}
     S.kk={};kk();const c=KQ.q[0];S.kk[c.id]=[2,Date.now()-1];KQ.q=[c,c];S.xp=0;kkRate(2);if(S.xp!==2)bad.push('Karteikarten-XP fehlen');
     S.kk={};kkRate(2);if(S.xp!==2)bad.push('neue Karteikarte gibt XP');S.kk={};S.xp=x0}
    {S.xp=2500;$('rank').click();if(document.querySelectorAll('.rk').length!==RANKS.length||!/Profi/.test(document.querySelector('.rk.me').textContent))bad.push('Rang-Übersicht per Klick kaputt');S.xp=0}
    // Menü: alle Fächer als Kapitel, Pfeil blättert, Klick auf das aktive Fach öffnet es
    {S.f=F0;menu(true);const B=document.querySelectorAll('#menu .mlist button');if(B.length!==Object.keys(SUBJ).length)bad.push('Menü: Fächer fehlen');
     $('menu').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));document.querySelector('#menu li.on button').click();if(S.f!==Object.keys(SUBJ)[1]||$('menu').classList.contains('out')===false)bad.push('Menü: Fach öffnen kaputt')}
    // Semester: 6 Reiter, Fächer stehen in Semester 1, leere Semester zeigen „kommt bald“
    {subjects();if(document.querySelectorAll('.sems [role=tab]').length!==6)bad.push('Semester-Reiter fehlen');if($('sem1').querySelectorAll('.card.topic').length!==Object.keys(SUBJ).length)bad.push('Fächer fehlen in Semester 1');
     $('semt3').click();if(!$('sem1').hidden||$('sem3').hidden||!$('sem3').querySelector('.soon')||S.sem!==3)bad.push('Semester-Wechsel kaputt');semTab(1)}
    // Menü kennt die Semester: leeres Semester zeigt „Kommt bald“, zurück zu Semester 1 zeigt die Fächer
    {S.f=F0;menu(true);document.querySelector('.msem[data-n="4"]').click();if(!document.querySelector('#menu .soonitem')||S.sem!==4)bad.push('Menü: leeres Semester kaputt');
     document.querySelector('.msem[data-n="1"]').click();if(document.querySelectorAll('#menu .mlist button').length!==semN(1))bad.push('Menü: Semester-Wechsel kaputt');$('menu').remove();semTab(1)}
    // Fokus-Timer: Bonus-Stufen, Zeit läuft nur bei Aktivität, Tab-Verlassen bricht ab, Bonus genau einmal
    {const x0=S.xp,f0=S.fok;[[10,10],[25,50],[45,135],[60,240]].forEach(([m,x])=>{if(foXp(m)!==x)bad.push('Fokus-Bonus '+m+' Min: '+foXp(m))});
     $('fbtn').click();if(!$('frange'))bad.push('Fokus-Dialog öffnet nicht');document.querySelector('[data-m="25"]').click();$('fgo').click();
     if(!FO||FO.min!==25||!/run/.test($('fbtn').className))bad.push('Fokus startet nicht');
     FO.act=Date.now()-200e3;FO.last=Date.now()-1000;let l=FO.left;foTick();if(FO.left!==l||!FO.idle)bad.push('Fokus läuft ohne Aktivität weiter');
     S.f=FL;start(fach().topics()[0].id);if(cur.g.choices){cur.sel=0;check()}else{cur.tries++;foAct()}if(Date.now()-FO.act>1000)bad.push('Antwort zählt nicht als Aktivität');
     FO.last=Date.now()-1000;l=FO.left;foTick();if(!(FO.left<l))bad.push('Fokus läuft trotz Aktivität nicht');
     S.xp=x0;FO.left=500;FO.last=Date.now()-1000;foTick();if(FO||S.xp!==x0+50)bad.push('Fokus geschafft gibt keinen Bonus: '+(S.xp-x0));foTick();if(S.xp!==x0+50)bad.push('Fokus-Bonus doppelt');
     focusUi(false);foStart(25);Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});foTick();FO.hid-=31e3;delete document.hidden;foTick();
     if(FO||S.xp!==x0+50||!/verloren/.test($('focus').textContent))bad.push('Tab verlassen bricht Fokus nicht ab');
     $('focus').remove();foPaint();S.xp=x0;S.fok=f0}
    // Fokus-Leiste, Aufgabenziel (+50 % Bonus), Gedankenparkplatz, Zwischenziel, Tab-Titel, Auswertung
    {const x0=S.xp,f0=S.fok,t0=document.title;foStart(25,'Kapitel 2',10);if(!$('fbar')||!/Kapitel 2/.test($('fbar').textContent))bad.push('Fokus-Leiste fehlt');
     document.querySelectorAll('.lvlup,.conf,.flyxp,.spk,.combo').forEach(e=>e.remove());levelUp(7,{});confetti();S.streak=12;reward(10);if(document.querySelector('.lvlup,.conf,.flyxp,.spk,.combo'))bad.push('Animationen trotz Fokus');if(!/Level 7/.test(($('ftoast')||{}).textContent))bad.push('Level-up im Fokus ohne Hinweis');S.streak=0;
     for(let i=0;i<10;i++)foLog(i!==3);if(!/9 \/ 10 richtig/.test($('fbs').textContent))bad.push('Fokus-Leiste zählt falsch: '+$('fbs').textContent);
     $('fbn').click();$('fpin').value='Mail schreiben';$('fpark').requestSubmit();if(FO.notes[0]!=='Mail schreiben'||$('fpark'))bad.push('Gedankenparkplatz');
     FO.left=FO.min*60e3*.7;FO.last=Date.now()-1000;foTick();if(FO.q!==1||!$('ftoast'))bad.push('Zwischenziel fehlt');
     Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});foTick();if(!/zurück zum Lernen/.test(document.title))bad.push('Tab-Titel warnt nicht');delete document.hidden;foTick();if(document.title!==t0||!FO)bad.push('Tab-Titel bleibt / Fokus weg');
     foLog(true);S.xp=x0;FO.left=500;FO.last=Date.now()-1000;foTick();if(S.xp!==x0+75)bad.push('Ziel-Bonus falsch: '+(S.xp-x0));
     if($('fbar')||!/Mail schreiben/.test($('focus').textContent)||!/Aufgabenziel geschafft/.test($('focus').textContent))bad.push('Fokus-Auswertung unvollständig');
     $('focus').remove();foPaint();S.xp=x0;S.fok=f0}
    // Prüfungsmodus: Themen gleichmäßig verteilt, ein Versuch, Auswertung pro Thema mit Link zum Üben; Boss-Kampf zeigt sie auch
    {const f0=S.f,x0=S.xp,px=JSON.stringify(S.px||{});S.f=Object.keys(SUBJ)[0];const T=fach().topics(),A=T[0].id,B=T[1].id;
     const ans=ok=>{const g=cur.g;if(g.text)$('tin').value=ok?g.text.show:'qqqxyz';else if(g.match)cur.mt=g.match.a.map(a=>ok?a:(a+1)%g.match.r.length);else if(g.choices)cur.sel=ok?g.correct:(g.correct+1)%g.choices.length;else if(g.fields)document.querySelectorAll('.fields input').forEach((el,i)=>{const f=g.fields[i];el.value=String(ok&&'a' in f?f.a:987654.321).replace('.',',')});else cur.click=ok?g.click:[g.click[0]+1,g.click[1]];const r=correct(g);check();return r};   // Aufgaben mit check (z. B. „jedes Vielfache“) kennen keinen festen Wert: Rückgabe sagt, ob die Antwort wirklich richtig war
     pruefung();if(document.querySelectorAll('.pts input').length!==T.length||!document.querySelectorAll('.pts input:checked').length)bad.push('Prüfung: Themenauswahl fehlt');
     $('pnone').click();if(!$('pgo').disabled)bad.push('Prüfung: ohne Thema startbar');
     pStart([A,B],10);const c={};cur.plan.forEach(id=>c[id]=(c[id]||0)+1);if(c[A]!==5||c[B]!==5)bad.push('Prüfung: Verteilung ungleich '+JSON.stringify(c));
     if($('tip')||$('skp')||$('solb'))bad.push('Prüfung: Joker oder Lösung sichtbar');
     for(let i=0;i<10;i++){const a=cur.t.id===A;ans(a);if(!cur.done)bad.push('Prüfung: zweiter Versuch möglich');check()}
     if(!document.querySelector('.ausw'))bad.push('Prüfung: keine Auswertung');else{const g=document.querySelector('.arow.good'),w=document.querySelector('.arow.weak');
       if(!g||!g.textContent.includes(T[0].name)||!/5\/5/.test(g.textContent))bad.push('Prüfung: perfektes Thema fehlt');
       if(!w||!w.textContent.includes(T[1].name)||!w.querySelector(`button[onclick="start('${B}')"]`))bad.push('Prüfung: schwaches Thema ohne Üben-Link')}
     if(S.px[S.f].p!==50)bad.push('Prüfung: Ergebnis nicht gespeichert');
     // Fragen-Rückblick: jede Frage mit eigener und richtiger Antwort, Filter „Nur falsche“
     {const r=document.querySelector('.rb');if(!r||r.querySelectorAll('.rq').length!==10||r.querySelectorAll('.rq.bad').length!==5)bad.push('Prüfung: Fragen-Rückblick fehlt');
      else{if(!r.querySelector('.rq.bad .ra.yes')||!r.querySelector('.rq.bad .sol').textContent.trim())bad.push('Rückblick: richtige Antwort oder Lösungsweg fehlt');if(r.querySelector('.katex-error')||/undefined|NaN/.test(r.textContent))bad.push('Rückblick: Anzeige kaputt');
       r.querySelectorAll('[aria-pressed]')[1].click();if([...r.querySelectorAll('.rq')].filter(x=>x.offsetParent).length!==5)bad.push('Rückblick: Filter „Nur falsche“ kaputt')}}
     start(null);cur.log=[{id:A,ok:true},{id:B,ok:false}];cur.n=10;next();if(!document.querySelector('.ausw .arow.weak'))bad.push('Boss: keine Themen-Auswertung');
     start(null);for(let i=0;i<3&&!(cur.n>=10||cur.lives<=0);i++){const id=cur.t.id,ok=ans(i!==1);if(cur.log[i].id!==id||cur.log[i].ok!==ok)bad.push('Boss: Thema nicht mitgespeichert');check()}
     while($('chk')&&$('qc')){ans(false);check()}if(!document.querySelector('.rb .rq.bad'))bad.push('Boss: Fragen-Rückblick fehlt');
     S.f=f0;S.xp=x0;S.px=JSON.parse(px)}
    if(!document.querySelector('.intro'))bad.push('Startbildschirm fehlt');
    return [[...new Set(bad)].slice(0,30),Object.values(SUBJ).flatMap(f=>f.topics()).map(t=>t.id)]});
  // Medien liegen je Semester in einem eigenen Repo (SITE.medien). Dateiliste: Nachbarordner ../semester-<N>-…, sonst ohne Dateiinhalte von GitHub holen
  const [VIDEO,POD,NLM,MED,SEM]=await p.evaluate(()=>{const sem={};for(const [k,f] of Object.entries(SUBJ)){sem[k]=f.sem||1;for(const t of f.topics())sem[t.id]=f.sem||1}return [VIDEO,POD,NLM,SITE.medien||'',sem]});
  const REPOS={},repo=n=>{if(!MED)return {name:'diesem Repo',da};if(REPOS[n])return REPOS[n];
    const url=MED.replace('{n}',n),m=url.match(/^https:\/\/([\w-]+)\.github\.io\/([\w.-]+)\/$/),name=m?m[2]:url;let liste=null;
    try{const nb=path.join(root,'..',name);liste=require('fs').existsSync(path.join(nb,'.git'))?cp.execSync('git ls-files',{cwd:nb,encoding:'utf8'})
      :(()=>{const t=require('fs').mkdtempSync(path.join(require('os').tmpdir(),'medien-'));cp.execSync(`git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/${m[1]}/${name} "${t}"`,{stdio:'pipe'});return cp.execSync('git ls-tree -r --name-only HEAD',{cwd:t,encoding:'utf8'})})()}
    catch(e){errs.push('Medien-Repo '+name+' nicht erreichbar (öffentlich?) – '+url)}
    const L=new Set((liste||'').split('\n'));return REPOS[n]={name,owner:m&&m[1],url,da:f=>!liste||L.has(f),L,ok:!!liste}};
  const medien=new Set(),pruef=(k,f,was)=>{const r=repo(SEM[k]||1);medien.add(r.name+'/'+f);if(!r.da(f))errs.push(was+' fehlt in '+r.name+': '+f)};
  for(const k in VIDEO)pruef(k,'video/'+k+'.mp4','Video');
  for(const id of res[1])if(POD[id]&&!NLM[id])pruef(id,'podcast/'+id+'.mp3','MP3');
  for(const k in NLM)for(const [n] of NLM[k])pruef(k,'podcast/nlm/'+n+'.m4a','M4A');
  const istMedium=f=>/^(video|podcast)\/.*\.(mp4|mp3|m4a)$/.test(f);
  for(const r of Object.values(REPOS))if(r.ok)for(const f of r.L)if(istMedium(f)&&!medien.has(r.name+'/'+f))errs.push('Mediendatei wird nirgends benutzt: '+r.name+'/'+f);
  // Nur auf GitHub (CI): liefert GitHub Pages das Medien-Repo aus, und wie voll ist es? (Pages erlaubt 1 GB pro Repo)
  if(process.env.CI)for(const r of Object.values(REPOS))if(r.ok&&r.owner){
    const f=[...medien].find(x=>x.startsWith(r.name+'/')).slice(r.name.length+1);
    const st=await fetch(r.url+f,{method:'HEAD'}).then(x=>x.status,e=>e.message);
    if(st!==200)errs.push(`Medien-Repo ${r.name} liefert nicht aus (Settings → Pages → Branch main): ${r.url+f} → ${st}`);
    const h=process.env.GH_TOKEN?{authorization:'Bearer '+process.env.GH_TOKEN}:{};
    const t=await fetch(`https://api.github.com/repos/${r.owner}/${r.name}/git/trees/HEAD?recursive=1`,{headers:h}).then(x=>x.json(),()=>({}));
    if(!t.tree){console.log(`::warning::Größe von ${r.name} nicht abrufbar: ${t.message||'keine Antwort'}`);continue}
    const mb=Math.floor(t.tree.reduce((s,x)=>s+(x.size||0),0)/1048576);console.log(`Medien-Repo ${r.name}: ${mb} MB`);
    if(mb>800)console.log(`::warning::Medien-Repo ${r.name} hat ${mb} MB, GitHub Pages erlaubt 1024 MB. Videos kleiner rechnen (notebooklm/ANLEITUNG.md, Abschnitt 4).`)}
  for(const f of DATEIEN)if(istMedium(f)&&!medien.has('diesem Repo/'+f))errs.push(MED?'Mediendatei gehört ins Medien-Repo des Semesters, nicht hierher: '+f:'Mediendatei wird nirgends benutzt: '+f);
  // tools/tts.py liest die Skripte als JSON zwischen erster { und letzter } aus podcast.js
  if(da('podcast.js')){const src=require('fs').readFileSync(path.join(root,'podcast.js'),'utf8');try{JSON.parse(src.slice(src.indexOf('{'),src.lastIndexOf('}')+1))}catch(e){errs.push('podcast.js ist für tools/tts.py nicht lesbar: '+e.message)}}
  // ?v=-Nummern in index.html passen zum Inhalt der Dateien (sonst lädt der Browser alte Dateien aus dem Cache)
  try{cp.execFileSync('node',[path.join(__dirname,'versionen.js'),'--check'],{stdio:'pipe'})}catch(e){errs.push(String(e.stderr).trim())}
  // Lernzettel (PDF): zu jedem Thema und Fach vorhanden und passend zum Inhalt. Seiten ohne Lernzettel (kein lernzettel.js) überspringen das
  {const crypto=require('crypto'),[PDF,Q]=await p.evaluate(()=>[PDF,Object.fromEntries(Object.entries(SUBJ).flatMap(([k,f])=>[k,...f.topics().map(t=>t.id)]).map(id=>[id,lzQuelle(id)]))]);
   if(Object.keys(PDF).length){const alt=Object.keys(Q).filter(id=>PDF[id]!==crypto.createHash('sha1').update(Q[id]).digest('hex').slice(0,8)),weg=Object.keys(PDF).filter(id=>!da('pdf/'+id+'.pdf'));
    if(alt.length)errs.push('Lernzettel veraltet → node tools/pdf.js, dann node tools/versionen.js: '+alt.join(', '));if(weg.length)errs.push('Lernzettel fehlt in Git (pdf/): '+weg.join(', '));
    const l=await p.evaluate(()=>{const k=Object.keys(SUBJ)[0],id=SUBJ[k].topics()[0].id;S.f=k;const q=(f,i)=>{f();return!!document.querySelector(`a[download][href^="pdf/${i}.pdf"]`)};return q(home,k)&&q(home,id)&&q(()=>lern(id),id)&&q(()=>theory(id),id)});if(!l)errs.push('Lernzettel-Knopf fehlt')}}
  // App: Seite über http öffnen, Netz weg, neu laden → läuft weiter; gespeicherte Podcasts/Videos liefern Teilstücke. Nur wenn die Seite ein Manifest hat
  if(da('sw.js')){const fs=require('fs'),TYP={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
    const srv=require('http').createServer((q,a)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{a.writeHead(e?404:200,{'content-type':TYP[path.extname(f)]||'application/octet-stream'});a.end(d)})});
    await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/`,cx=await b.newContext(),a=await cx.newPage();a.on('pageerror',e=>errs.push('App: '+e.message));
    try{await a.goto(url);await a.evaluate(()=>Promise.race([navigator.serviceWorker.ready.then(()=>new Promise(r=>navigator.serviceWorker.controller?r():navigator.serviceWorker.addEventListener('controllerchange',r))),new Promise((_,x)=>setTimeout(()=>x(new Error('sw.js wird nicht aktiv')),20000))]));
      srv.closeAllConnections();await new Promise(r=>srv.close(r));   // Server wirklich aus, nicht nur simuliert
      await a.goto(url+'?offline');await a.waitForFunction(()=>window.renderMathInElement&&document.querySelector('.card.topic'),null,{timeout:8000});
      const r=await a.evaluate(async()=>{const bad=[],k=Object.keys(SUBJ)[0],L=[...dlMed(k,'p'),...dlMed(k,'v')];await document.fonts.load('16px KaTeX_Main').catch(()=>bad.push('Formel-Schrift fehlt offline'));
        laden();await new Promise(r=>setTimeout(r,300));if(!/ohne Internet/.test($('dl').textContent))bad.push('Seite „Herunterladen“ leer');
        if(L.length){const c=await dlCache();await c.put(L[0],new Response('0123456789',{headers:{'content-type':'audio/mp4'}}));
          for(const [h,w] of [['bytes=2-4','234'],['bytes=7-','789'],['bytes=-2','89']]){const x=await fetch(L[0],{headers:{range:h}});if(x.status!==206||await x.text()!==w)bad.push('gespeichertes Medium: '+h+' falsch')}
          await dlDel(k,'p');await dlDel(k,'v');if((await c.keys()).length)bad.push('Medien löschen kaputt')}return bad});
      errs.push(...r.map(x=>'Offline: '+x))}catch(e){errs.push('Offline-Nutzung kaputt: '+e.message.split('\n')[0])}
    await cx.close();srv.close()}
  // kaputter Speicherstand darf die Seite nicht leer lassen
  const p2=await b.newPage();p2.on('pageerror',e=>errs.push('kaputter Speicher: '+e.message));
  const key=await p.evaluate(()=>SITE.key);await p2.addInitScript(k=>localStorage.setItem(k,'{kaputt'),key);await p2.goto('file://'+root+'/index.html');
  await p2.waitForFunction(()=>document.getElementById('app').children.length>0,null,{timeout:5000}).catch(()=>errs.push('kaputter Speicher: Seite bleibt leer'));
  console.log(errs.concat(res[0]).join('\n')||'OK');await b.close();process.exit(errs.length+res[0].length?1:0)})();
