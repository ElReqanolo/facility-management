// ===== Lern-Quest-Engine: Spiellogik für facility-management und bwl-sportmanagement =====
// Das Original liegt in facility-management. Nur dort ändern: bwl-sportmanagement übernimmt engine.js, engine.css,
// katex/ und die gemeinsamen Werkzeuge automatisch (Workflow „Engine übernehmen“, stündlich, nur wenn sein Test grün ist).
// Seitenspezifisches steht in site.js, Medien in medien.js des jeweiligen Repos.
document.title=SITE.title;
// ---------- Helfer ----------
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const G={},QB={},SUBJ={},VIDEO={},NLM={},POD={},PDF={};   // füllen die Fach-Dateien, medien.js, podcast.js und lernzettel.js
// Zahlen deutsch formatieren (de), als Euro (eur), für KaTeX (tn)
const de=(x,d=2)=>(Math.round(x*10**d)/10**d).toLocaleString('de-DE',{maximumFractionDigits:d});
const eur=x=>de(x,2)+' €';
const tn=(x,d=2)=>de(x,d).replace(/,/g,'{,}');
// Multiple-Choice aus der Fragenbank QB – „Kartenstapel“, damit sich Fragen nicht direkt wiederholen
const DECK={};
function mcq(k){
  if(!DECK[k]||!DECK[k].length)DECK[k]=shuffle(QB[k].map((_,i)=>i));
  const [q,r,w,ex]=QB[k][DECK[k].pop()],ch=shuffle([r,...w]),sol=`Richtig: <b>${r}</b>${ex?'<br>'+ex:''}`;
  return withAlt({q,choices:ch,correct:ch.indexOf(r),sol},{text:txtOK(q,r,w)&&(()=>txt(q,r,w,sol)),match:qbPool(k).length>=3&&(()=>qbMatch(k))});
}
function mc(q,r,w,sol){const ch=shuffle([r,...w]);return{q,choices:ch,correct:ch.indexOf(r),sol}}
// ---------- Aufgabenarten ----------
// mc = ankreuzen · text = Begriff eintippen · match = zuordnen · rechnen = Zahlen eintippen · klick = Punkt anklicken
// Ein Generator liefert eine Aufgabe; g.alt kann dieselbe Frage als andere Art anbieten ({text:()=>…, match:()=>…}).
const ARTEN={mc:'☑️ Ankreuzen',text:'⌨️ Begriff eintippen',match:'🔗 Zuordnen',rechnen:'🔢 Rechnen',klick:'🎯 Punkt anklicken'};
const artOf=g=>g.text?'text':g.match?'match':g.fields?'rechnen':g.choices?'mc':'klick';
const plain=s=>String(s).replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').trim();
// Vergleichsform: klein, ohne Akzente, ohne Artikel vorn, nur Buchstaben und Ziffern
const norm=s=>plain(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/^(der|die|das|ein|eine|einen|den|dem)\s+/,'').replace(/[^a-z0-9]/g,'');
function lev(a,b){if(a===b)return 0;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const tolOf=s=>s.length<5?0:s.length<9?1:2;   // erlaubte Tippfehler
// Antwortvarianten: „A / B“, „A bzw. B“, „A (B)“ → jede Schreibweise zählt
function variants(r){const v=new Set([plain(r)]);plain(r).split(/\s+\/\s+|\s+bzw\.\s+/).forEach(x=>{v.add(x);const m=x.match(/^(.*?)\s*\((.*)\)\s*$/);if(m){v.add(m[1]);v.add(m[2])}});
  return [...v].map(x=>x.replace(/[„“”"']/g,'').trim()).filter(x=>norm(x).length>=2)}
// Prüft eine getippte Antwort: 1 = exakt, 2 = mit kleinem Tippfehler, 0 = falsch, null = leer
function txtCheck(inp,t){const x=norm(inp);if(!x)return null;const A=t.a.map(norm);if(A.includes(x))return 1;
  const W=t.w.flatMap(variants),Wn=W.map(norm),dW=Math.min(99,...Wn.map(w=>lev(x,w)));if(Wn.includes(x))return 0;
  for(const a of A){const d=lev(x,a);if(d<=tolOf(a)&&d<dW)return 2}
  // einzelnes Schlüsselwort der Antwort reicht, wenn es in keiner falschen Antwort vorkommt („Funktionale“ für „Funktionale Organisation“)
  const ww=new Set(W.flatMap(w=>w.split(/[\s\-–\/]+/)).map(norm));
  for(const a of t.a)for(const w of a.split(/[\s\-–\/]+/).map(norm))if(w.length>=6&&!ww.has(w)&&lev(x,w)<=tolOf(w))return 2;
  return 0}
const NEG=/(^|[^a-zäöüß])(nicht|kein|keine|keinen|keiner|falsch|nie)([^a-zäöüß]|$)/i,STMT=/welche aussage|trifft (nicht )?zu|stimmt|richtig\?|was gilt/i;
// Taugt eine Ankreuzfrage zum Eintippen? Kurzer Begriff, keine Verneinung, keine Aussagen-Auswahl
const txtOK=(q,r,w)=>{const p=plain(r);return !w.some(x=>norm(x)===norm(r))&&p.length<=32&&p.split(/\s+/).length<=3&&!/[,;:]/.test(p)&&/[a-zäöüß]{3}/i.test(p)&&!NEG.test(plain(q))&&!STMT.test(plain(q))};
function txt(q,r,w,sol){return{q,text:{a:variants(r),show:plain(r),w:w.map(plain)},sol}}
// Zuordnen aus {Kategorie:[Beispiele]}: bis zu 4 Kategorien, 4 Beispiele aus mindestens 2 davon
function zuo(map,q){const ks=Object.keys(map).filter(k=>map[k].length);if(ks.length<2)return null;const C=shuffle(ks).slice(0,4).sort((x,y)=>ks.indexOf(x)-ks.indexOf(y)),cnt={};
  for(const k of ks)for(const it of map[k])cnt[it]=(cnt[it]||0)+1;   // Beispiele in mehreren Kategorien wären mehrdeutig
  const pool=C.flatMap((k,j)=>map[k].filter(it=>cnt[it]===1).map(it=>[it,j]));if(new Set(pool.map(p=>p[1])).size<2)return null;
  let it;for(let i=0;i<20;i++){it=shuffle(pool).slice(0,Math.min(4,pool.length));if(new Set(it.map(p=>p[1])).size>=2)break}
  return{q:q||'Ordne jeden Begriff der richtigen Kategorie zu.',match:{l:it.map(p=>p[0]),r:C,a:it.map(p=>p[1])},sol:it.map(p=>`${p[0]} → <b>${C[p[1]]}</b>`).join('<br>')}}
// Zuordnen aus einer Fragenbank: 3–4 Fragen mit verschiedenen Antworten, jede Antwort einer Frage zuordnen
const QBM={};
function qbPool(k){return QBM[k]??=QB[k].filter(([q,r])=>plain(r).length<=48&&!NEG.test(plain(q))&&!STMT.test(plain(q)))}
function qbMatch(k){const P=shuffle(qbPool(k)),it=[],seen=new Set();for(const x of P){const n=norm(x[1]);if(!seen.has(n)){seen.add(n);it.push(x)}if(it.length===4)break}
  if(it.length<3)return null;const r=shuffle(it.map(x=>x[1]));
  return{q:'Welche Antwort gehört zu welcher Frage? Ordne zu.',match:{l:it.map(x=>x[0]),r,a:it.map(x=>r.indexOf(x[1]))},sol:it.map(([q,r,,ex])=>`${q} → <b>${r}</b>${ex?`<br><span class="mut">${ex}</span>`:''}`).join('<br><br>')}}
const withAlt=(g,alt)=>{for(const k in alt)if(!alt[k])delete alt[k];if(Object.keys(alt).length)g.alt=alt;return g};
// Zuordnungsaufgabe: {Kategorie:[Beispiele]} → Beispiel ziehen, Kategorie wählen (auch als Zuordnen)
function cls(map,q,sol){const ks=Object.keys(map),k=pick(ks),it=pick(map[k]);return withAlt(mc(q(it),k,ks.filter(x=>x!==k),sol?sol(k,it):`Richtig: <b>${k}</b>`),{match:()=>zuo(map,q('…')+'<br><span class="mut">Ordne jede Zeile richtig zu.</span>')})}
// Klausuraufgabe mit Musterlösung zum Aufklappen (in den Erklärungen)
const KA=(aufgabe,loesung)=>`<div class="card" style="margin:1rem 0;border-left:4px solid var(--gold)"><b>📝 So kommt es in der Klausur:</b> ${aufgabe}<details style="margin-top:.5rem"><summary><b>Musterlösung anzeigen</b></summary>${loesung}</details></div>`;
// Welche Arten kann ein Thema liefern? (Stichprobe, pro Thema gemerkt)
const ARTC={};
function artenVon(t){if(ARTC[t.id])return ARTC[t.id];const s=new Set();for(const x of t.gens)for(let i=0;i<4;i++){const g=G[x]();s.add(artOf(g));for(const a in g.alt||{})s.add(a)}
  return ARTC[t.id]=Object.keys(ARTEN).filter(a=>s.has(a))}
const artAn=a=>!(S.ax||[]).includes(a);
// Begriffe je Thema: {Themen-ID:[[Beschreibung, Begriff, weitere richtige Schreibweisen …], …]}
// → Aufgabe „Begriff eintippen“; dieselbe Frage gibt es auch zum Ankreuzen und als Zuordnen mehrerer Begriffe
function begriffe(B,T){for(const t of T){const L=B[t.id];if(!L||L.length<4)continue;const k='bg_'+t.id,num=s=>/\d/.test(s);
  G[k]=()=>{const [d,w,...v]=pick(L),o=[...new Set(L.map(x=>x[1]).filter(x=>norm(x)!==norm(w)))],q=`${d}<div class="mut">Welcher Begriff ist gemeint?</div>`,sol=`Gesucht: <b>${w}</b>${v.length?` <span class="mut">(auch richtig: ${v.join(', ')})</span>`:''}`,same=o.filter(x=>num(x)===num(w));
    return withAlt({q,text:{a:[...variants(w),...v],show:w,w:o},sol},{mc:same.length>=2&&(()=>mc(q,w,shuffle(same).slice(0,3),sol)),
      match:()=>{const seen=new Set(),it=shuffle(L).filter(x=>!seen.has(norm(x[1]))&&seen.add(norm(x[1]))).slice(0,4),r=shuffle(it.map(x=>x[1]));
        return{q:'Welcher Begriff passt zu welcher Beschreibung? Ordne zu.',match:{l:it.map(x=>x[0]),r,a:it.map(x=>r.indexOf(x[1]))},sol:it.map(x=>`${x[0]} → <b>${x[1]}</b>`).join('<br>')}}})};
  t.gens.push(k,k)}}
// Neue Aufgabe für Thema t. Beim normalen Üben nur die eingeschalteten Arten, im Boss-Kampf und in der Prüfung alle.
// Erst die Art wählen (Ankreuzen halb so oft wie die anderen), dann eine passende Aufgabe suchen.
function gen(t,alle){const K=artenVon(t).filter(a=>alle||artAn(a)),W=K.map(a=>a==='mc'?.5:1);let z=Math.random()*W.reduce((s,w)=>s+w,0),want=K[K.length-1];
  for(let i=0;i<K.length;i++)if((z-=W[i])<0){want=K[i];break}
  for(let i=0;want&&i<60;i++){const g=G[pick(t.gens)]();if(artOf(g)===want)return g;if(g.alt&&g.alt[want]){const h=g.alt[want]();if(h)return h}}
  for(let i=0;i<60;i++){const g=G[pick(t.gens)](),o=[artOf(g),...Object.keys(g.alt||{})].filter(a=>alle||artAn(a));
    if(o.length){const a=pick(o),h=a===artOf(g)?g:g.alt[a]();if(h)return h}}
  return null}
// Formelsammlung eines Themas: FS([Bezeichnung, Formel], …)
const FS=(...r)=>`<table class="h fs">${r.map(([n,f])=>`<tr><td>${n}</td><td>${f}</td></tr>`).join('')}</table>`;
const md=(x,m)=>((x%m)+m)%m;

// Eingabe: erlaubt 1,5 | 3/4 | sqrt(2) | √2 | pi/4 | 2^3
function parseNum(s){
  s=String(s).trim().toLowerCase().replace(/[€%]/g,'').trim().replace(/(\d)[\s\u00a0]+(?=\d{3}\b)/g,'$1');
  if(/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');  // deutsche Tausenderpunkte
  s=s.replace(/,/g,'.').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/[−–]/g,'-').replace(/°/g,'');
  if(!s||!/^[0-9.+\-*/()\s^]*$/.test(s.replace(/sqrt|pi/g,'')))return NaN;
  s=s.replace(/(\d|\))\s*(pi|sqrt|\()/g,'$1*$2').replace(/(pi)\s*(\d|sqrt|\()/g,'$1*$2').replace(/pi/g,'Math.PI').replace(/sqrt/g,'Math.sqrt').replace(/\^/g,'**');
  try{const v=Function('"use strict";return ('+s+')')();return typeof v==='number'&&isFinite(v)?v:NaN}catch{return NaN}
}
function close(v,a,mod,tol){let d=Math.abs(v-a);if(mod){d=md(v-a,mod);d=Math.min(d,mod-d)}return d<=(tol??(mod===360?0.6:0.02+0.002*Math.abs(a)))}

// ---------- SVG ----------
function gaussSvg(id,R=5){const s=30,W=(2*R+2)*s,o=W/2;let g='';
  for(let i=-R;i<=R;i++){g+=`<line x1="${o+i*s}" y1="${s}" x2="${o+i*s}" y2="${W-s}" stroke="${i?'var(--grid)':'var(--axis)'}"/><line x1="${s}" y1="${o+i*s}" x2="${W-s}" y2="${o+i*s}" stroke="${i?'var(--grid)':'var(--axis)'}"/>`;
    if(i)g+=`<text x="${o+i*s}" y="${o+14}" font-size="10" text-anchor="middle" fill="var(--lbl)">${i}</text><text x="${o-6}" y="${o-i*s+3}" font-size="10" text-anchor="end" fill="var(--lbl)">${i}i</text>`}
  return `<svg class="gauss" id="${id}" viewBox="0 0 ${W} ${W}" width="${W}" tabindex="0" role="group" aria-label="Gaußsche Zahlenebene: anklicken oder mit den Pfeiltasten einen Punkt wählen">${g}<text x="${W-s}" y="${o-6}" font-size="11" fill="var(--ink)">Re</text><text x="${o+6}" y="${s-6}" font-size="11" fill="var(--ink)">Im</text><circle id="${id}m" r="7" fill="var(--pri)" visibility="hidden"/></svg>`}

// ---------- Zustand ----------
let saved={};try{saved=JSON.parse(localStorage.getItem(SITE.key))||{}}catch(e){}   // kaputter/gesperrter Speicher → frisch starten
const S=Object.assign({xp:0,streak:0,best:0,boss:0,t:{},f:''},saved);
S.best=Math.max(S.best||0,S.streak||0);   // längste Serie; alte Spielstände starten mit der aktuellen Serie
const save=()=>{try{localStorage.setItem(SITE.key,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const tex=el=>{window.renderMathInElement&&renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});
  el.querySelectorAll('.katex-display,table.h').forEach(x=>{if(x.scrollWidth>x.clientWidth)x.tabIndex=0})};   // breite Formel/Tabelle: per Tastatur scrollbar
const stars=n=>n>=30?'★★★':n>=15?'★★☆':n>=5?'★☆☆':'☆☆☆';
function toggleTheme(){const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('mq-theme',t)}catch(e){}hud()}
const bump=(id,t)=>{const e=$(id),o=e.textContent;if(o&&o!==t&&!FO){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}e.textContent=t;return o};
// ---------- Level-Belohnungen ----------
const RANKS=[[1,'Neuling','🌱'],[2,'Lehrling','📘'],[4,'Entdecker','🧭'],[7,'Kenner','🔎'],[10,'Profi','🎯'],[15,'Experte','🧠'],[20,'Meister','🏆'],[30,'Großmeister','👑'],[40,'Gelehrter','📜'],[55,'Professor','🎓'],[70,'Koryphäe','💫'],[85,'Genie','⚡'],[100,'Legende','🌟']];
// Level L braucht 100+20·(L−1) XP mehr als das vorige → Legende (Level 100) bei ~107.000 XP, ausgelegt auf alle 6 Semester
const xpFor=l=>100*(l-1)+10*(l-1)*(l-2);
const lvlOf=()=>{let l=1;while(xpFor(l+1)<=S.xp)l++;return l}, rankOf=l=>RANKS.filter(x=>x[0]<=l).pop()[1], livesOf=l=>3+(l>=5)+(l>=10), JMAX=5;
// je ein Tipp- und Überspring-Joker für jedes noch nicht belohnte Level (auch rückwirkend für bestehende Spielstände)
function grant(){const l=lvlOf(),jl=S.jl||1;if(l<=jl)return null;const got={};for(const k of ['tip','skip']){const add=Math.max(0,Math.min(JMAX-(S[k]||0),l-jl));S[k]=(S[k]||0)+add;got[k]=add}S.jl=l;save();return got}
function hud(){sndIcon();$('theme').textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';const l=lvlOf(),lv='Level '+l,j=grant(),o=bump('lvl',lv);$('rank').textContent=rankOf(l);if(o&&l>+o.slice(6))levelUp(l,j);$('xpbar').style.width=(S.xp-xpFor(l))/(xpFor(l+1)-xpFor(l))*100+'%';countXP();bump('streak','🔥 '+S.streak)}
// Klick auf die Serie oben: kleines Fenster mit der längsten Serie
// Kleines Fenster unter einem Knopf der Kopfzeile (Serie, XP); zweiter Klick, Klick daneben oder Escape schließt
function pop(id,html){const b=$(id),o=$('spop'),same=o&&o.dataset.for===id;if(o)o.close();if(same)return;
  const e=document.createElement('div');e.className='spop';e.id='spop';e.dataset.for=id;e.setAttribute('role','status');e.innerHTML=html;
  document.body.appendChild(e);const r=b.getBoundingClientRect();e.style.top=r.bottom+8+'px';e.style.left=Math.max(8,Math.min(r.left+r.width/2-e.offsetWidth/2,innerWidth-e.offsetWidth-8))+'px';b.setAttribute('aria-expanded','true');
  const off=v=>{if(v.type==='keydown'?v.key==='Escape':!e.contains(v.target)&&!b.contains(v.target))e.close()};
  e.close=()=>{e.remove();b.setAttribute('aria-expanded','false');removeEventListener('pointerdown',off,true);removeEventListener('keydown',off,true);removeEventListener('resize',e.close)};
  addEventListener('pointerdown',off,true);addEventListener('keydown',off,true);addEventListener('resize',e.close)}
// Klick auf die Serie oben: längste Serie
const streakInfo=()=>pop('streak',`<small>🏆 Längste Serie</small><b>${S.best}</b><span>${S.best===1?'richtige Antwort':'richtige Antworten'} in Folge</span><span class="now">Aktuell: 🔥 ${S.streak}${S.streak&&S.streak>=S.best?' · Rekord!':''}</span>`);
// XP pro Fach (S.xf). Alte Spielstände: vorhandene XP einmalig nach richtigen Aufgaben je Fach aufteilen
function xpByFach(){if(!S.xf){const ok={};let all=0;for(const k in SUBJ){ok[k]=SUBJ[k].topics().reduce((a,t)=>a+(S.t[t.id]?.ok||0),0);all+=ok[k]}
    S.xf={};if(all){let rest=S.xp;const K=Object.keys(ok).filter(k=>ok[k]).sort((a,b)=>ok[b]-ok[a]);K.forEach((k,i)=>{const v=i<K.length-1?Math.round(S.xp*ok[k]/all):rest;S.xf[k]=v;rest-=v})}else if(S.xp)S.xf['']=S.xp;save()}
  return S.xf}
function addXP(n){xpByFach();const k=SUBJ[S.f]?S.f:'';S.xf[k]=(S.xf[k]||0)+n;S.xp+=n}
function xpInfo(){const X=xpByFach(),R=Object.keys(SUBJ).map(k=>[SUBJ[k].emo+' '+(SUBJ[k].short||SUBJ[k].name),X[k]||0]);if(X[''])R.push(['✨ Ohne Fach',X['']]);R.sort((a,b)=>b[1]-a[1]);const m=Math.max(1,...R.map(r=>r[1]));
  pop('xp',`<small>⭐ XP pro Fach</small><ul class="xpf">${R.map(([n,v])=>`<li><span>${n}</span><b>${v.toLocaleString('de-DE')}</b><i style="width:${v/m*100}%"></i></li>`).join('')}</ul><span class="now">Gesamt: ${S.xp.toLocaleString('de-DE')} XP</span>`)}
function levelUp(n,j){if(FO){foToast(`⬆️ Level ${n} erreicht${rankOf(n)!==rankOf(n-1)?' · neuer Rang: '+rankOf(n):''}`);return}   // im Fokus nur ein kurzer Hinweis, keine Animation
  j=j||{};sfx('level');const gifts=[j.tip>0?'+1 💡 Tipp-Joker':'💡 Tipp-Joker voll ('+JMAX+')',j.skip>0?'+1 ⏭️ Überspring-Joker':'⏭️ Überspring-Joker voll ('+JMAX+')'];if(rankOf(n)!==rankOf(n-1))gifts.unshift('🏅 Neuer Rang: '+rankOf(n));if(livesOf(n)>livesOf(n-1))gifts.push('❤️ +1 Leben im Boss-Kampf');document.querySelector('.lvlup')?.remove();const e=document.createElement('div');e.className='lvlup';e.setAttribute('role','status');
  e.innerHTML=`<div class="rays"></div><div class="ring"></div><div class="badge" aria-hidden="true"><small>LEVEL</small><b>${n}</b></div><div class="msg">Level ${n} erreicht!</div><div class="gifts">${gifts.map(x=>`<span>${x}</span>`).join('')}</div>`+
    Array.from({length:28},(_,i)=>{const a=i/28*2*Math.PI,d=30+Math.random()*25;return`<span class="spark" aria-hidden="true" style="--dx:${Math.cos(a)*d}vmin;--dy:${Math.sin(a)*d}vmin;--r:${ri(-200,200)}deg;animation-delay:${.2+Math.random()*.2}s">${pick(['⭐','✨','🌟','💛','🎉'])}</span>`}).join('');
  document.body.appendChild(e);setTimeout(()=>e.remove(),4200)}
// ---------- Töne (Web Audio, ohne Dateien) ----------
// shortcut: Töne werden live synthetisiert, keine Samples; bei Wunsch nach „echten“ Klängen kleine Audiodateien nehmen
let AC=null;const sndOn=()=>{try{return localStorage.getItem('mq-sound')!=='off'}catch(e){return true}};
function toggleSound(){const on=!sndOn();try{localStorage.setItem('mq-sound',on?'on':'off')}catch(e){}sndIcon();}
const sndIcon=()=>{const b=$('snd');b.textContent=sndOn()?'🔊':'🔇';b.setAttribute('aria-pressed',sndOn())};
// ein Ton: Frequenz f (Hz), Start t (s ab jetzt), Dauer d, Wellenform w, Lautstärke v, Gleiten nach f2
function tone(f,t,d,w='sine',v=.18,f2){const o=AC.createOscillator(),g=AC.createGain(),T=AC.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);
  g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(AC.destination);o.start(T);o.stop(T+d+.05)}
function whoosh(t=0,d=.45,up=true){const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;n.buffer=b;
  const fl=AC.createBiquadFilter(),g=AC.createGain(),T=AC.currentTime+t;fl.type='bandpass';fl.Q.value=1.2;fl.frequency.setValueAtTime(up?300:2400,T);fl.frequency.exponentialRampToValueAtTime(up?2400:300,T+d);
  g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.12,T+d*.4);g.gain.linearRampToValueAtTime(0,T+d);n.connect(fl).connect(g).connect(AC.destination);n.start(T)}
const NOTE=n=>440*2**((n-69)/12);   // MIDI-Nummer → Hz
// Audio-Kontext holen und wecken. Browser (v. a. iOS/Safari) lassen Ton erst nach einer Nutzer-Geste zu und
// schicken den Kontext nach Tab-Wechsel oder Sperrbildschirm in „suspended“/„interrupted“ – dann sofort wieder anwerfen.
function audio(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state!=='running')AC.resume().catch(()=>{});return AC}
// bei jedem Tippen/Klicken/Tastendruck freischalten, solange der Kontext nicht läuft (stiller 1-Sample-Puffer weckt iOS)
function unlockAudio(){if(!sndOn()||(AC&&AC.state==='running'))return;try{const a=audio();if(!a)return;const b=a.createBufferSource();b.buffer=a.createBuffer(1,1,22050);b.connect(a.destination);b.start(0)}catch(e){}}
['pointerdown','touchend','keydown'].forEach(t=>addEventListener(t,unlockAudio,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running')AC.resume().catch(()=>{})});
// Serien-Meilensteine mit eigenem Ton: 5, 10, 15, 20, danach jede volle 10
const isMile=n=>n===5||n===10||n===15||(n>=20&&n%10===0);
// Ton erst abspielen, wenn der Kontext wirklich läuft – vorher geplante Töne gehen sonst verloren. Kommt er nicht binnen 1 s, lieber still.
function sfx(k,n=0){if(!sndOn())return;let a;try{a=audio()}catch(e){return}if(!a)return;const t0=performance.now(),go=()=>{if(performance.now()-t0<1000)try{SFX[k]?.(n)}catch(e){}};
  a.state==='running'?go():a.resume().then(go,()=>{})}
const SFX={
    ok:()=>{tone(NOTE(79),0,.14,'triangle',.13);tone(NOTE(84),.075,.32,'triangle',.13);tone(NOTE(96),.075,.25,'sine',.035)},
    streak:n=>{const b=64+Math.min(n,40)/5|0;[0,4,7,12].forEach((s,i)=>tone(NOTE(b+s),i*.07,.18,'triangle',.12));[12,16,19].forEach(s=>tone(NOTE(b+s),.3,.75,'triangle',.08));tone(NOTE(b),.3,.75,'sine',.07);
      if(n>=10)for(let i=0;i<6;i++)tone(NOTE(b+24+ri(0,7)),.45+i*.06,.14,'sine',.04);if(n>=20)whoosh(0,.5)},
    level:()=>{whoosh(0,.6);[[72,0],[76,.12],[79,.24],[84,.36],[88,.52],[91,.52],[96,.52]].forEach(([m,t])=>tone(NOTE(m),t,t>.5?1.1:.2,'triangle',.12));for(let i=0;i<8;i++)tone(NOTE(96+ri(0,12)),.7+i*.06,.15,'sine',.04)},
    win:()=>{[[67,0],[72,.14],[76,.28],[79,.42],[84,.6]].forEach(([m,t],i)=>{tone(NOTE(m),t,i===4?.9:.18,'triangle',.13);tone(NOTE(m-12),t,i===4?.9:.18,'sine',.07)})},
    lose:()=>{[[67,0],[63,.25],[60,.5],[55,.75]].forEach(([m,t])=>tone(NOTE(m),t,.35,'sawtooth',.045))}};
// ---------- Effekte: Partikel-Hintergrund, Intro, Menü, Belohnungen ----------
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// leuchtende Partikel, die langsam aufsteigen und der Maus leicht folgen; Schleife endet, wenn die Leinwand aus der Seite fliegt
function fx(cv){const c=cv.getContext('2d'),dp=Math.min(2,devicePixelRatio||1);let W=0,H=0,mx=0,my=0;
  const P=Array.from({length:innerWidth<640?34:60},()=>({x:Math.random(),y:Math.random(),r:Math.random()**3*46+2,v:Math.random()*.0005+.0001,a:Math.random()*.45+.12,h:pick([250,265,285,210,42])}));
  const mv=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',mv,{passive:true});
  (function f(){if(!cv.isConnected)return removeEventListener('pointermove',mv);
    if(cv.offsetWidth*dp!==W||cv.offsetHeight*dp!==H){W=cv.width=cv.offsetWidth*dp;H=cv.height=cv.offsetHeight*dp}
    c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
    for(const p of P){p.y-=p.v;if(p.y<-.1)p.y=1.1;const R=p.r*dp,x=(p.x+mx*p.r/300)*W,y=(p.y+my*p.r/300)*H,g=c.createRadialGradient(x,y,0,x,y,R);
      g.addColorStop(0,`hsla(${p.h},95%,72%,${p.a})`);g.addColorStop(.4,`hsla(${p.h},95%,65%,${p.a*.35})`);g.addColorStop(1,`hsla(${p.h},95%,60%,0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill()}
    if(!calm())requestAnimationFrame(f)})()}
function countUp(e){const to=+e.dataset.count,t0=performance.now();if(calm()||!to)return;
  (function f(t){const k=Math.min(1,(t-t0)/1400);e.textContent=Math.round(to*(1-(1-k)**4)).toLocaleString('de-DE');if(k<1)requestAnimationFrame(f)})(t0)}
function countXP(){const e=$('xp'),to=S.xp,from=e.dataset.v==null?to:+e.dataset.v;e.dataset.v=to;
  if(from===to||calm()||FO){e.textContent=to.toLocaleString('de-DE')+' XP';return}
  e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');const t0=performance.now();
  (function f(t){const k=Math.min(1,(t-t0)/800);e.textContent=Math.round(from+(to-from)*(1-(1-k)**3)).toLocaleString('de-DE')+' XP';if(k<1&&+e.dataset.v===to)requestAnimationFrame(f)})(t0)}
// Belohnung für eine richtige Antwort: immer ein Ton (Meilenstein-Fanfare bei 5/10/15/20/30…, bei Level-up übernimmt dessen Ton), +XP fliegt in die Kopfzeile, Funken am Knopf, ab Serie 3 ein Combo-Banner
function reward(n){const lv=$('lvl').textContent;if(FO){sfx('ok');return}   // im Fokus: nur der kurze Richtig-Ton, keine fliegenden XP, Funken oder Serien-Banner
  if(!(lv&&lvlOf()>+lv.slice(6)))sfx(isMile(S.streak)?'streak':'ok',S.streak);if(calm())return;const b=$('chk'),x=$('xp');if(!b||!x)return;const r=b.getBoundingClientRect(),t=x.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const e=document.createElement('div');e.className='flyxp';e.textContent='+'+n+' XP';e.style.left=cx+'px';e.style.top=cy+'px';document.body.appendChild(e);
  e.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-150%) scale(1.35)',opacity:1,offset:.3},{transform:`translate(calc(-50% + ${t.left+t.width/2-cx}px),calc(-50% + ${t.top+t.height/2-cy}px)) scale(.45)`,opacity:.3}],{duration:1150,easing:'cubic-bezier(.55,0,.25,1)'}).onfinish=()=>e.remove();
  for(let i=0;i<26;i++){const d=document.createElement('i'),a=Math.random()*Math.PI*2,v=50+Math.random()*110;d.className='spk';d.style.left=cx+'px';d.style.top=cy+'px';d.style.background=pick(['#a78bfa','#fbbf24','#34d399','#f472b6','#60a5fa']);document.body.appendChild(d);
    d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*v}px),calc(-50% + ${Math.sin(a)*v+40}px)) scale(0)`,opacity:0}],{duration:700+Math.random()*500,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>d.remove()}
  $('qc')?.classList.add('win');
  if(S.streak>=3){document.querySelector('.combo')?.remove();const c=document.createElement('div');c.className='combo';c.setAttribute('aria-hidden','true');
    c.innerHTML=`<small>${S.streak>=20?'Legendär':S.streak>=10?'Unaufhaltbar':S.streak>=5?'Super':'Nice'}!</small><b>🔥 ${S.streak}er-Serie</b>`;c.style.setProperty('--h',Math.max(0,40-S.streak*3));document.body.appendChild(c);setTimeout(()=>c.remove(),1600)}}
// Startbildschirm: einmal pro Browser-Sitzung
function intro(){try{if(sessionStorage.getItem(SITE.key+'-intro'))return;sessionStorage.setItem(SITE.key+'-intro',1)}catch(e){}
  const l=lvlOf(),e=document.createElement('div');e.className='intro';e.setAttribute('role','dialog');e.setAttribute('aria-label','Willkommen bei Lern-Quest');
  e.innerHTML=`<canvas class="fx" aria-hidden="true"></canvas><div class="iin"><p class="eyebrow">${S.xp?'Willkommen zurück':'Willkommen'}</p><h1 class="ititle"><span class="fill" data-t="LERN">LERN</span><span class="fill" data-t="QUEST" style="--dl:.35s">QUEST</span></h1><p class="iline"><i></i>Level ${l} · ${rankOf(l)} · 🔥 ${S.streak}</p><button class="go">Los geht's</button></div><div class="ihint">Klicken, scrollen oder Enter</div>`;
  document.body.appendChild(e);fx(e.querySelector('canvas'));
  const k=v=>{if(['Enter',' ','Escape'].includes(v.key)){v.preventDefault();v.stopPropagation();end()}},end=()=>{if(e.classList.contains('out'))return;e.classList.add('out');removeEventListener('keydown',k,true);setTimeout(()=>{e.remove();$('app').focus({preventScroll:true})},calm()?0:950)};
  e.onclick=end;e.addEventListener('wheel',end,{passive:true});e.addEventListener('touchmove',end,{passive:true});addEventListener('keydown',k,true);e.querySelector('button').focus()}
// Vollbild-Menü: Fächer als Kapitel 01–05, Mausrad / Pfeiltasten / Wischen blättert, Klick öffnet
const HUE=SITE.hue;
function menu(open){let m=$('menu');const bg=$('burger');
  if(!open){if(m&&!m.classList.contains('out')){m.classList.add('out');setTimeout(()=>m.remove(),calm()?0:500)}bg.setAttribute('aria-expanded','false');return}
  if(m&&!m.classList.contains('out'))return;m?.remove();const l=lvlOf(),two=n=>String(n).padStart(2,'0');let i=0,B=[];
  m=document.createElement('div');m.id='menu';m.className='menu';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Menü');
  m.innerHTML=`<canvas class="fx" aria-hidden="true"></canvas><div class="mglow" aria-hidden="true"></div><div class="mtop"><button class="mx" aria-label="Menü schließen">✕</button><span>🎓 Lern-Quest</span>
  <div class="msems" role="group" aria-label="Semester wählen"><small aria-hidden="true">Semester</small>${SEMS.map(n=>`<button class="msem${semN(n)?'':' empty'}" data-n="${n}" aria-pressed="false" aria-label="${n}. Semester${semN(n)?'':', kommt bald'}">${n}</button>`).join('')}</div></div>
  <div class="mbig" aria-hidden="true"></div><p class="msemlbl eyebrow" aria-live="polite"></p><ol class="mlist"></ol>
  <div class="mpage" aria-hidden="true"><span></span><i><b></b></i></div>
  <div class="mfoot"><span>Level ${l} · ${rankOf(l)} · ${S.xp.toLocaleString('de-DE')} XP</span><span><button class="ml" data-a="subjects">Startseite</button><button class="ml" data-a="ranks">Ränge</button><button class="ml" data-a="laden">Herunterladen</button><button class="ml" data-a="toggleTheme">Hell / Dunkel</button></span></div>`;
  document.body.appendChild(m);fx(m.querySelector('canvas'));bg.setAttribute('aria-expanded','true');
  const set=j=>{i=(j+B.length)%B.length;B.forEach((b,k)=>{const d=k-i,li=b.parentNode;li.style.setProperty('--d',d);li.classList.toggle('on',!d);li.classList.toggle('near',Math.abs(d)===1);b.tabIndex=d?-1:0});
    B.forEach(b=>{const n=b.firstChild;b.parentNode.style.setProperty('--c',n.offsetTop+n.offsetHeight/2+'px')});   // Abstand von Name zu Name, nicht von Kasten zu Kasten: die (unsichtbare) Beschreibung ist je Fach verschieden hoch
    const soon=B[i].dataset.soon;m.querySelector('.mbig').textContent=two(soon||i+1);m.querySelector('.mpage span').textContent=two(i+1)+' / '+two(B.length);m.querySelector('.mpage b').style.width=(i+1)/B.length*100+'%';m.style.setProperty('--hue',HUE[B[i].dataset.k]??260);
    const g=m.querySelector('.mbig');g.classList.remove('swap');void g.offsetWidth;g.classList.add('swap')};
  // Semester n zeigen: seine Fächer als Kapitel, leeres Semester als „Kommt bald“
  const fill=n=>{n=Math.min(6,Math.max(1,n));S.sem=n;save();const E=Object.entries(SUBJ).filter(([,f])=>(f.sem||1)===n);
    m.querySelectorAll('.msem').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));m.querySelector('.msemlbl').textContent=n+'. Semester · '+(E.length?E.length+' Fächer':'noch leer');m.classList.toggle('isSoon',!E.length);
    m.querySelector('.mlist').innerHTML=E.length?E.map(([k,f],j)=>`<li><button data-k="${k}" data-j="${j}"><span class="mname">${f.name}</span><span class="mdesc">${f.emo} ${f.desc}</span></button></li>`).join('')
      :`<li class="soonitem"><button data-j="0" data-soon="${n}"><span class="mname">Kommt bald</span><span class="mdesc">🔒 Im ${n}. Semester gibt es noch keine Fächer. Sobald es losgeht, stehen sie hier. Deine Level und Ränge nimmst du mit.</span></button></li>`;
    B=[...m.querySelectorAll('.mlist button')];
    B.forEach(b=>b.onclick=()=>{if(+b.dataset.j!==i)return set(+b.dataset.j);menu(false);if(b.dataset.soon){subjects();semTab(n);document.querySelector('.sems').scrollIntoView({behavior:'smooth'});return}S.f=b.dataset.k;save();home()});
    set(Math.max(0,E.findIndex(([k])=>k===S.f)))};
  fill(SUBJ[S.f]?SUBJ[S.f].sem||1:curSem());
  m.querySelectorAll('.msem').forEach(b=>b.onclick=()=>{fill(+b.dataset.n);b.focus()});
  m.querySelectorAll('.ml').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a!=='toggleTheme')menu(false);window[a]()});
  m.querySelector('.mx').onclick=()=>{menu(false);bg.focus()};
  let lock=0;m.addEventListener('wheel',e=>{e.preventDefault();if(Date.now()-lock<500||Math.abs(e.deltaY)<6)return;lock=Date.now();set(i+Math.sign(e.deltaY));B[i].focus({preventScroll:true})},{passive:false});
  let ty=null,tx=null;m.addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});m.addEventListener('touchend',e=>{if(ty==null)return;const d=ty-e.changedTouches[0].clientY,dx=tx-e.changedTouches[0].clientX;ty=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(d)){fill(S.sem+Math.sign(dx));B[i].focus({preventScroll:true})}else if(Math.abs(d)>40){set(i+Math.sign(d));B[i].focus({preventScroll:true})}});   // wischen: hoch/runter = Fach, links/rechts = Semester
  m.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);bg.focus()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();set(i+(e.key==='ArrowDown'?1:-1));B[i].focus({preventScroll:true})}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const f=document.activeElement.classList.contains('msem');fill(S.sem+(e.key==='ArrowRight'?1:-1));(f?m.querySelector(`.msem[data-n="${S.sem}"]`):B[i]).focus({preventScroll:true})}
    else if(e.key==='Tab'){const F=[m.querySelector('.mx'),...m.querySelectorAll('.msem'),B[i],...m.querySelectorAll('.ml')],x=F.indexOf(document.activeElement);e.preventDefault();F[(x+(e.shiftKey?-1:1)+F.length)%F.length].focus()}});   // Fokus bleibt im Menü
  requestAnimationFrame(()=>B[i].focus({preventScroll:true}))}
function confetti(){if(FO)return;for(let i=0;i<18;i++){const e=document.createElement('span');e.className='conf';e.textContent=pick(['🎉','⭐','✨','🧮','💜']);e.style.left=Math.random()*100+'vw';e.style.animationDelay=Math.random()*.3+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),1700)}}
// ---------- Fokus-Timer ----------
// Die Zeit läuft nur, solange gelernt wird (Antwort prüfen, Karteikarte bewerten, Video/Podcast läuft). Nach FO_IDLE ohne Aktivität hält sie an,
// Tab länger als FO_AWAY verlassen = Fokus verloren. Bonus pro Minute: ab 25 Min ×2, ab 45 ×3, ab 60 ×4.
// Dazu: Ziel vor dem Start (Text + optional Anzahl richtiger Aufgaben, erreicht = +50 % Bonus), Fokus-Leiste unten mit Live-Zahlen,
// Gedankenparkplatz 💭, Zwischenziele bei jedem Viertel, Tab-Titel zählt runter, wenn man weg ist, Auswertung am Ende.
// shortcut: die laufende Session lebt nur im Arbeitsspeicher, Neuladen der Seite beendet sie ohne Bonus; bei Bedarf in sessionStorage sichern
const FO_IDLE=180e3,FO_AWAY=30e3,foXp=m=>m*(m>=60?4:m>=45?3:m>=25?2:1),foZb=m=>Math.round(foXp(m)/2),foC=2*Math.PI*46,FO_ZIELE=[0,10,20,30];
var FO=null,foTitle=document.title;   // var: bump/reward/levelUp stehen weiter oben und fragen FO ab
const foAct=()=>{if(FO)FO.act=Date.now()};
const mmss=ms=>{const s=Math.ceil(Math.max(0,ms)/1e3);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function foStart(m,goal='',ziel=0){const n=Date.now();S.fmin=m;S.fziel=ziel;save();foTitle=document.title;
  FO={min:m,left:m*60e3,last:n,act:n,hid:0,iv:setInterval(foTick,1000),goal:goal.trim().slice(0,80),ziel,n:0,r:0,cs:0,bs:0,k:0,x0:S.xp,notes:[],q:0};
  document.body.classList.add('focusing');foBar();foPaint();focusUi(false,1)}
function foTick(){if(!FO)return;const n=Date.now(),dt=Math.min(n-FO.last,2000);FO.last=n;
  if(FO.hid&&n-FO.hid>FO_AWAY)return foEnd(false,'Du warst länger als 30 Sekunden in einem anderen Tab oder App.');
  if(document.hidden){FO.hid=FO.hid||n;document.title='⚠️ Noch '+Math.max(0,Math.ceil((FO_AWAY-(n-FO.hid))/1e3))+' s – zurück zum Lernen!';return}
  if(FO.hid){const w=Math.round((n-FO.hid)/1e3);document.title=foTitle;if(w>=3)foToast(`😮‍💨 Puh, knapp! Du warst ${w} Sekunden weg. Nach 30 wäre der Fokus futsch.`)}
  FO.hid=0;FO.idle=n-FO.act>FO_IDLE;if(!FO.idle)FO.left-=dt;
  if(FO.left<=0)return foEnd(true);
  const q=Math.floor((1-FO.left/(FO.min*60e3))*4);
  if(q>FO.q&&q<4){FO.q=q;foToast(['','🌱 Ein Viertel geschafft','⚡ Halbzeit!','🏁 Endspurt – nur noch ein Viertel'][q]+` · ${FO.r} richtig`+(FO.ziel?` von ${FO.ziel}`:''),1);sfx('ok')}
  foPaint()}
document.addEventListener('visibilitychange',foTick);
document.addEventListener('timeupdate',e=>{if(!e.target.paused)foAct()},true);
// Antworten und Karteikarten der laufenden Session mitzählen (für Leiste, Aufgabenziel und Auswertung)
function foLog(ok){if(!FO)return;FO.n++;if(ok){FO.r++;FO.cs++;FO.bs=Math.max(FO.bs,FO.cs);if(FO.ziel&&FO.r===FO.ziel){foToast(`🎯 Aufgabenziel erreicht! ${FO.ziel} richtig – am Ende gibt es +${foZb(FO.min)} XP extra.`,1);sfx('win')}}else FO.cs=0;foBar()}
const foKarte=()=>{if(FO){FO.k++;foBar()}};
// Töne nur bei Belohnung (Sieg) bzw. Fokus verloren, wie im Rest der Seite
// ok: Bonus gutschreiben und feiern · why: Grund fürs Scheitern anzeigen · beides leer: still abgebrochen
function foEnd(ok,why){if(!FO)return;clearInterval(FO.iv);const F=FO,m=F.min,zok=!!F.ziel&&F.r>=F.ziel,g=ok?foXp(m)+(zok?foZb(m):0):0;FO=null;document.body.classList.remove('focusing');document.title=foTitle;
  $('fbar')?.remove();$('ftoast')?.remove();
  if(ok){addXP(g);S.fok=(S.fok||0)+1;save();hud();confetti();sfx('win')}else if(why)sfx('lose');
  foPaint();if(ok||why)focusUi(true,{ok,g,m,why,zok,F,xp:S.xp-F.x0});else focusUi(false,1)}
function foPaint(){const b=$('fbtn'),p=FO?1-FO.left/(FO.min*60e3):0;document.body.style.setProperty('--fp',p);
  if(!FO){b.className='';b.textContent='⏱️';b.setAttribute('aria-label','Fokus-Timer');return}
  b.className='run'+(FO.idle?' idle':'');b.style.setProperty('--p',p);b.innerHTML=`<span class="fr" aria-hidden="true"></span>${FO.idle?'⏸ ':''}${mmss(FO.left)}`;b.setAttribute('aria-label','Fokus-Timer: noch '+mmss(FO.left)+(FO.idle?', angehalten':''));
  const fb=$('fbar');if(fb){fb.classList.toggle('idle',!!FO.idle);fb.style.setProperty('--p',p);const t=$('fbt');t.textContent=(FO.idle?'⏸ ':'')+mmss(FO.left);t.title=FO.idle?'Angehalten – lös eine Aufgabe, dann läuft die Zeit weiter':''}
  const l=$('fleft');if(!l)return;l.firstChild.textContent=mmss(FO.left);const d=l.parentNode;d.classList.toggle('idle',!!FO.idle);d.querySelector('.fg').style.strokeDashoffset=foC*p;
  const st=$('fst');st.className='fstat'+(FO.idle?' idle':'');st.textContent=FO.idle?'⏸ Angehalten – lös eine Aufgabe, dann läuft die Zeit weiter':'● Läuft – bleib dran'}
// ---------- Fokus-Leiste (unten, solange der Fokus läuft) ----------
function foBar(){if(!FO)return;let b=$('fbar');
  if(!b){b=document.createElement('div');b.id='fbar';b.className='fbar';b.setAttribute('role','region');b.setAttribute('aria-label','Fokus-Leiste');
    b.innerHTML=`<button class="fbt" onclick="focusUi(true)" title="Fokus-Details"><span class="fr" aria-hidden="true"></span><span id="fbt"></span></button><div class="fbz"><div class="fbg" id="fbg"></div><div class="fbp" aria-hidden="true"><i id="fbpi"></i></div><div class="fbs" id="fbs"></div></div><button class="fbn" id="fbn" onclick="foPark()" aria-label="Gedanken parken" title="Gedankenparkplatz: Ablenkung notieren, später erledigen">💭<b id="fbnc"></b></button>`;
    document.body.appendChild(b)}
  $('fbg').textContent=FO.goal?'🎯 '+FO.goal:'🎯 Fokus läuft';
  $('fbpi').style.width=(FO.ziel?Math.min(1,FO.r/FO.ziel):0)*100+'%';b.querySelector('.fbp').hidden=!FO.ziel;
  $('fbs').innerHTML=`<span>✅ ${FO.r}${FO.ziel?' / '+FO.ziel:''} richtig</span>`+(FO.n>FO.r?`<span>${FO.n} Antworten</span>`:'')+(FO.cs>=2?`<span>🔥 ${FO.cs}</span>`:'')+(FO.k?`<span>🗂️ ${FO.k}</span>`:'');
  $('fbnc').textContent=FO.notes.length||'';foPaint()}
// kurze Meldung über der Leiste (Zwischenziele, Ziel erreicht, knapp zurück, Gedanke geparkt)
function foToast(t,big){let e=$('ftoast');e?.remove();e=document.createElement('div');e.id='ftoast';e.className='ftoast'+(big?' big':'');e.setAttribute('role','status');e.textContent=t;document.body.appendChild(e);
  setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),400)},big?4200:3000)}
// Gedankenparkplatz: Ablenkung kurz aufschreiben, weiterlernen, am Ende gesammelt sehen
function foPark(){if(!FO)return;let p=$('fpark');if(p){p.remove();return}
  p=document.createElement('form');p.id='fpark';p.className='fpark';
  p.innerHTML=`<label for="fpin">💭 Was geht dir durch den Kopf? Kurz parken, nach dem Lernen erledigen.</label><div class="fprow"><input id="fpin" maxlength="120" autocomplete="off" placeholder="z. B. Mama zurückrufen"><button>Parken</button></div>${FO.notes.length?`<ul>${FO.notes.map(n=>`<li>${escH(n)}</li>`).join('')}</ul>`:''}`;
  document.body.appendChild(p);const i=$('fpin');i.focus();
  p.onsubmit=e=>{e.preventDefault();const v=i.value.trim();p.remove();$('fbn').focus();if(!v||!FO)return;FO.notes.push(v);foAct();foBar();foToast('🅿️ Geparkt. Zurück zum Lernen!')};
  p.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();p.remove();$('fbn').focus()}})}
const foDial=(cls,off,inner)=>`<div class="fdial ${cls}"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="fgrad"><stop offset="0" stop-color="#8b7cff"/><stop offset=".6" stop-color="#c084fc"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs><circle class="bg" cx="50" cy="50" r="46"/><circle class="fg" cx="50" cy="50" r="46" stroke-dasharray="${foC}" style="stroke-dashoffset:${off}"/></svg>${inner}</div>`;
const FO_RULE='Die Zeit läuft nur, solange du lernst: Aufgaben, Karteikarten, Videos oder Podcasts. Nach 3 Minuten ohne Aktivität hält sie an. Verlässt du den Tab länger als 30 Sekunden, ist der Fokus weg.';
// Auswertung: Zahlen der Session als Kacheln, Ziel, geparkte Gedanken
function foStats(F,xp){const q=F.n?Math.round(F.r/F.n*100):0,T=[[F.r,'richtig'],[F.n?q+' %':'–','Trefferquote'],[F.bs,'beste Serie'],[F.k,'Karteikarten'],['+'+xp,'XP']];
  return `<div class="fsum">${T.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`
    +(F.goal||F.ziel?`<div class="fgoalres">${F.goal?`<p>🎯 Dein Ziel: <b>${escH(F.goal)}</b></p>`:''}${F.ziel?`<p>${F.r>=F.ziel?'✅ Aufgabenziel geschafft':'❌ Aufgabenziel verpasst'}: ${F.r} von ${F.ziel} richtig</p>`:''}</div>`:'')
    +(F.notes.length?`<div class="fnotes"><p>🅿️ Das wolltest du nach dem Lernen erledigen:</p><ul>${F.notes.map(n=>`<li>${escH(n)}</li>`).join('')}</ul></div>`:'')}
function focusUi(open,res){let o=$('focus');
  if(!open){if(o&&!o.classList.contains('out')){o.classList.add('out');setTimeout(()=>o.remove(),calm()?0:500);($('fbar')&&$('fbar').querySelector('.fbt')||$('fbtn')).focus()}return}
  $('fpark')?.remove();o?.remove();const r=$('fbtn').getBoundingClientRect(),m=S.fmin||25,z=S.fziel||0;
  o=document.createElement('div');o.id='focus';o.className='focus';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Fokus-Timer');
  o.style.setProperty('--ox',r.left+r.width/2+'px');o.style.setProperty('--oy',r.top+r.height/2+'px');
  o.innerHTML=`<canvas class="fx" aria-hidden="true"></canvas><div class="mtop"><button class="mx" aria-label="Schließen">✕</button><span>⏱️ Fokusmodus</span></div><div class="fin">${
    res?(res.ok?`<p class="eyebrow">Fokus geschafft</p>${foDial('',0,`<div class="fbig">🏆<small>${res.m} Minuten</small></div>`)}<h2 class="display" style="font-size:clamp(1.8rem,6vw,2.6rem)">Durchgezogen!</h2><div class="fxp">+${res.g} Bonus-XP${res.zok?' · inkl. Ziel-Bonus':''}</div>${foStats(res.F,res.xp)}<p class="frule">Das war deine ${S.fok}. Fokus-Session. Kurz Pause machen, dann gern die nächste.</p>`
      :`<p class="eyebrow">Fokus verloren</p>${foDial('idle',foC,`<div class="fbig">💨<small>kein Bonus</small></div>`)}<p class="frule" style="font-size:1rem;color:#fff">${res.why}</p>${foStats(res.F,res.xp)}<p class="frule">${FO_RULE}</p>`)+`<div class="row"><button class="go" id="fnew">Neuer Fokus</button></div><div class="row"><button class="ml" data-x>Schließen</button></div>`
    :FO?`<p class="eyebrow">Fokus läuft · ${FO.min} Minuten</p>${FO.goal?`<p class="fgoal">🎯 ${escH(FO.goal)}</p>`:''}${foDial('tick',0,`<div class="fbig" id="fleft">${mmss(FO.left)}<small>noch</small></div>`)}<p class="fstat" id="fst"></p><div class="fxp">+${foXp(FO.min)} Bonus-XP am Ende${FO.ziel?` · +${foZb(FO.min)} mit Aufgabenziel`:''}</div>${foStats(FO,S.xp-FO.x0)}<p class="frule">${FO_RULE}</p><div class="row"><button class="go" data-x>Weiterlernen</button></div><div class="row"><button class="ml" id="fstop">Fokus abbrechen</button></div>`
    :`<p class="eyebrow">Fokusmodus</p>${foDial('',foC*(1-m/120),`<div class="fbig"><span id="fmin">${m}</span><small>Minuten</small></div>`)}<input type="range" class="frange" id="frange" min="10" max="120" step="5" value="${m}" aria-label="Dauer in Minuten">
      <div class="fchips">${[25,45,60,90].map(x=>`<button data-m="${x}" aria-pressed="${x===m}">${x} Min</button>`).join('')}</div>
      <div class="fplan"><label for="fgoal">🎯 Was willst du in dieser Session schaffen?</label><input id="fgoal" maxlength="80" autocomplete="off" placeholder="z. B. Rentabilität durcharbeiten">
      <p class="flab" id="fzl">Aufgabenziel (richtige Antworten)</p><div class="fchips" role="group" aria-labelledby="fzl">${FO_ZIELE.map(x=>`<button data-z="${x}" aria-pressed="${x===z}">${x?x+' richtige':'Ohne'}</button>`).join('')}</div></div>
      <div class="fxp" id="fxp"></div>
      <p class="frule">Ab 25 Minuten gibt es doppelt so viel Bonus pro Minute, ab 45 dreifach, ab 60 vierfach. Schaffst du dein Aufgabenziel, gibt es die Hälfte obendrauf. ${FO_RULE}</p><div class="row"><button class="go" id="fgo">Fokus starten</button></div>${S.fok?`<p class="frule">Bisher ${S.fok} Fokus-Session${S.fok>1?'s':''} geschafft.</p>`:''}`}</div>`;
  document.body.appendChild(o);fx(o.querySelector('canvas'));foPaint();
  const rg=$('frange'),zz=()=>+(o.querySelector('[data-z][aria-pressed=true]')||{dataset:{z:0}}).dataset.z,
    px=(pop)=>{const v=+rg.value,x=$('fxp'),zv=zz();x.textContent='+'+foXp(v)+' Bonus-XP'+(zv?` · +${foZb(v)} mit Ziel`:'');if(pop){x.classList.remove('pop');void x.offsetWidth;x.classList.add('pop')}},
    set=v=>{rg.value=v;$('fmin').textContent=v;px(1);o.querySelector('.fg').style.strokeDashoffset=foC*(1-v/120);o.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===v))};
  if(rg){px();rg.oninput=()=>set(+rg.value);o.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>set(+b.dataset.m));
    o.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{o.querySelectorAll('[data-z]').forEach(c=>c.setAttribute('aria-pressed',c===b));px(1)});
    const go=()=>foStart(+rg.value,$('fgoal').value,zz());$('fgo').onclick=go;$('fgoal').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
  if($('fstop'))$('fstop').onclick=()=>foEnd(false);if($('fnew'))$('fnew').onclick=()=>focusUi(true);
  o.querySelectorAll('.mx,[data-x]').forEach(b=>b.onclick=()=>focusUi(false));
  o.addEventListener('keydown',e=>{if(e.key==='Escape')focusUi(false);else if(e.key==='Tab'){const F=[...o.querySelectorAll('button,input')],x=F.indexOf(document.activeElement);e.preventDefault();F[(x+(e.shiftKey?-1:1)+F.length)%F.length].focus()}});   // Fokus bleibt im Dialog
  requestAnimationFrame(()=>(o.querySelector('.go')||o.querySelector('.mx')).focus({preventScroll:true}))}
// ---------- XP für Videos & Podcasts ----------
// Einmal pro Datei, erst wenn 90 % der Sekunden wirklich abgespielt wurden. Vorspulen zählt nicht: nur kleine Fortschritte beim Abspielen werden markiert.
// S.m[src] = Zeichenkette mit '1' je gehörter Sekunde, nach der Belohnung = 1
// Dateien liegen je Semester in einem eigenen Repo (SITE.medien, {n} = Semester des Fachs), damit jede Seite unter 1 GB bleibt.
// Der XP-Schlüssel bleibt der kurze Pfad (video/…, podcast/…), so zählen schon gehörte Folgen weiter.
const MED=p=>(SITE.medien||'').replace('{n}',fach().sem||1)+p,mKey=m=>(m.getAttribute&&m.getAttribute('src')||'').replace(/^.*?(?=(?:video|podcast)\/)/,'');
const mXp=m=>Math.max(10,Math.round(m.duration/30));   // 2 XP pro Minute
function mHint(m){const k=mKey(m),v=(S.m||{})[k];m.insertAdjacentHTML('afterend',`<div class="mut mxp" role="status">${v===1?'✅ XP für dieses Medium schon erhalten':'⭐ XP beim ersten vollständigen '+(m.tagName==='VIDEO'?'Anschauen':'Anhören')+' (Vorspulen zählt nicht)'+(v?' · '+Math.floor((v.split('1').length-1)/v.length*100)+' % geschafft':'')}</div>`)}
document.addEventListener('timeupdate',e=>{const m=e.target,k=mKey(m),D=Math.ceil(m.duration),M=S.m=S.m||{};
  if(!k||M[k]===1||!isFinite(D)||!D)return;const t=m.currentTime,p=m._t;m._t=t;
  if(p==null||m.seeking||t<=p||t-p>2)return;   // Sprung oder Zurückspulen: nichts markieren
  const a=(M[k]||'').padEnd(D,'0').split('');let n=0;for(let i=Math.floor(p);i<Math.ceil(t)&&i<D;i++)if(a[i]!=='1'){a[i]='1';n++}
  if(!n)return;const seen=a.filter(x=>x==='1').length,h=m.nextElementSibling?.classList.contains('mxp')&&m.nextElementSibling;
  if(seen>=D*.9){const g=mXp(m);M[k]=1;addXP(g);save();hud();confetti();sfx('win');if(h)h.innerHTML=`<b>🎉 +${g} XP</b> fürs komplette ${m.tagName==='VIDEO'?'Anschauen':'Anhören'}!`;return}
  M[k]=a.join('');save();if(h)h.textContent=h.textContent.replace(/ · \d+ % geschafft$/,'')+' · '+Math.floor(seen/D*100)+' % geschafft'},true);
function show(html){const a=$('app'),lost=!a.contains(document.activeElement)||document.activeElement===document.body;a.innerHTML=html;tex(a);a.querySelectorAll('video,audio').forEach(mHint);a.querySelectorAll('canvas.fx').forEach(fx);a.querySelectorAll('[data-count]').forEach(countUp);hud();scrollTo(0,0);if(lost||!a.contains(document.activeElement))a.focus({preventScroll:true})}

const fach=()=>SUBJ[S.f]||SUBJ[SITE.start],
  back=()=>`<nav class="crumbs back"><button class="sec" onclick="home()">← ${SUBJ[S.f]?fach().name:'Zurück'}</button></nav>`,   // oben in jeder Unterseite: zurück zur Fachseite
  recK=()=>SITE.boss[S.f]||'boss_'+S.f;
function ranks(){cur=null;const l=lvlOf(),ri=RANKS.findIndex(x=>x[0]>l),me=(ri<0?RANKS.length:ri)-1,nx=RANKS[me+1],p=nx?(l-RANKS[me][0])/(nx[0]-RANKS[me][0])*100:100;
  show(`<div class="card theory">${back()}<div class="tag">🏅 Ränge</div><h2>Deine Rang-Leiter</h2><p>Du bist <b>${RANKS[me][2]} ${RANKS[me][1]}</b> auf Level ${l}.${nx?` Noch <b>${nx[0]-l} Level</b> bis ${nx[2]} ${nx[1]}.`:' Höchster Rang erreicht!'}</p>
  <ol class="rks">${RANKS.map(([a,n,e],i)=>{const b=(RANKS[i+1]||[])[0]-1;return`<li class="rk ${i<me?'done':i===me?'me':'lock'}" style="animation-delay:${i*45}ms"><span class="rke" aria-hidden="true">${e}</span><span class="rkn"><b>${n}</b><small>${b?(a===b?'Level '+a:'Level '+a+'–'+b):'ab Level '+a}</small>${i===me&&nx?`<span class="rkp" role="progressbar" aria-label="Fortschritt bis ${nx[1]}" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></span>`:''}</span><span class="rks-s">${i<me?'✓':i===me?'Du':'🔒'}</span></li>`}).join('')}</ol>
  <div class="row"><button class="sec" onclick="home()">Zurück</button></div></div>`)}
function subjects(){cur=null;$('brand').textContent='🎓 Lern-Quest';const l=lvlOf();show(`<section class="hero dark"><canvas class="fx" aria-hidden="true"></canvas><div class="hin"><p class="eyebrow">${SITE.name} · Klausurvorbereitung</p><h2 class="display"><span class="fill" data-t="Lernen, das">Lernen, das</span><br><span class="fill" data-t="hängen bleibt." style="--dl:.25s">hängen bleibt.</span></h2><p class="lead">Welches Fach willst du lernen? XP, Level und Serie zählen fächerübergreifend.</p>
<div class="hstats"><div><b data-count="${l}">${l}</b><span>Level · ${rankOf(l)}</span></div><div><b data-count="${S.xp}">${S.xp}</b><span>XP gesammelt</span></div><div><b data-count="${S.streak}">${S.streak}</b><span>🔥 Serie</span></div><div><b data-count="${Object.keys(S.t).length}">${Object.keys(S.t).length}</b><span>Themen angefangen</span></div></div>
<button class="cue" onclick="document.querySelector('.sect').scrollIntoView({behavior:'smooth'})" aria-label="Zu den Fächern">↓</button></div></section>${homeBody()}`)}
// ---------- Startseite unter dem Hero: Rang, Studienverlauf (Semester), Fächer als Kapitel ----------
const ring=(p,sz,sw,inner='')=>{const r=(sz-sw)/2,c=2*Math.PI*r;return`<span class="ring" style="width:${sz}px;height:${sz}px"><svg viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" stroke-width="${sw}" class="rbg"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" stroke-width="${sw}" class="rfg" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" style="--c:${c}"/></svg><span>${inner}</span></span>`};
function sd(k,f){const T=f.topics(),ok=T.reduce((n,t)=>n+((S.t[t.id]||{}).ok||0),0),full=T.filter(t=>((S.t[t.id]||{}).ok||0)>=30).length,pc=Math.round(T.reduce((n,t)=>n+Math.min(30,(S.t[t.id]||{}).ok||0),0)/(30*T.length)*100);return{k,f,T,ok,full,pc,h:HUE[k]??260}}
function lvInfo(){const l=lvlOf(),a=xpFor(l),b=xpFor(l+1),nx=[...RANKS.map(x=>x[0]),5,10].filter(x=>x>l).sort((x,y)=>x-y)[0],rk=RANKS.filter(x=>x[0]<=l).pop();
  return{l,rank:rk[1],re:rk[2]||'🏅',pct:Math.round((S.xp-a)/(b-a)*100),need:b-S.xp,nx,what:nx&&[RANKS.find(x=>x[0]===nx)&&'Rang „'+rankOf(nx)+'“',livesOf(nx)>livesOf(nx-1)&&'❤️ '+livesOf(nx)+'. Leben'].filter(Boolean).join(' + ')}}
const jokerHelp=()=>`<details class="rwhelp"><summary>Wie funktionieren Joker und Leben?</summary><p>Jeder Level-Aufstieg bringt je einen Joker (max. ${JMAX} pro Sorte). <b>💡 Tipp</b> blendet bei Auswahlfragen die Hälfte der falschen Antworten aus oder trägt bei Rechenaufgaben einen Wert richtig ein (dann halbe XP). <b>⏭️ Überspringen</b> tauscht die Aufgabe gegen eine neue – ohne Leben oder Serie zu verlieren. Ab Level 5 und 10 gibt es je ein Extra-Leben im Boss-Kampf.</p></details>`;
const semPanels=card=>SEMS.map(n=>{const E=Object.entries(SUBJ).filter(([,f])=>(f.sem||1)===n);return`<div class="sempanel" id="sem${n}" role="tabpanel" aria-labelledby="semt${n}"${n===curSem()?'':' hidden'}>${E.length?`<div class="subs">${E.map(([k,f],i)=>card(sd(k,f),i)).join('')}</div>`:soon(n)}</div>`}).join('');
const go=k=>`S.f='${k}';save();home()`;
function homeBody(){const L=lvInfo(),tabs=(fn)=>`<div class="sems" role="tablist" aria-label="Semester" style="--i:${curSem()-1}">${SEMS.map(n=>`<button role="tab" id="semt${n}" aria-controls="sem${n}" aria-selected="${n===curSem()}" tabindex="${n===curSem()?0:-1}" onclick="semTab(${n})" class="${semN(n)?'':'empty'}">${fn(n)}</button>`).join('')}</div>`;
  return`<div class="home"><section class="hudA">${ring(L.pct,92,7,`<b>${L.l}</b><small>Level</small>`)}<div class="hudAt"><p class="eyebrow">Dein Rang</p><h3>${L.re} ${L.rank}</h3><p>Noch <b>${L.need.toLocaleString('de-DE')} XP</b> bis Level ${L.l+1}${L.what?` · danach: ${L.what} ab Level ${L.nx}`:''}</p></div>
    <ul class="hudAc"><li><b>${S.tip||0}</b><span>💡 Tipp</span></li><li><b>${S.skip||0}</b><span>⏭️ Skip</span></li><li><b>${livesOf(L.l)}</b><span>❤️ Leben</span></li></ul>${jokerHelp()}</section>
    <h3 class="sect"><span>Studienverlauf</span></h3>${tabs(n=>`<i></i><b>${n}</b><small>${semN(n)?semN(n)+' Fächer':'bald'}</small>`)}
    ${semPanels((d,i)=>`<div class="card topic rowA" style="--h:${d.h}" onclick="${go(d.k)}"><span class="rnum" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div class="rmain"><h3><span class="remo">${d.f.emo}</span> ${d.f.name}</h3><p class="mut">${d.f.desc}</p><span class="rbar" aria-hidden="true"><i style="width:${d.pc}%"></i></span><small class="rmeta">${d.T.length} Themen · ${d.pc} %</small></div><div class="rstat"><b>${d.T.length}</b> Themen<br><b>${d.ok}</b> richtig<br><span class="stars">★</span> <b>${d.full}</b>/${d.T.length} gemeistert</div>${ring(d.pc,64,5,d.pc+'%')}<button class="go" onclick="event.stopPropagation();${go(d.k)}" aria-label="${d.f.name} lernen">Lernen</button></div>`)}
    ${APP||Object.keys(PDF).length?`<h3 class="sect"><span>Zum Mitnehmen</span></h3><div class="acts"><div class="act" onclick="laden()"><span class="ae" aria-hidden="true">⬇️</span><div><h3>Herunterladen</h3><p class="mut">Lernzettel als PDF${APP?', die Seite als App und Podcasts oder Videos für unterwegs':' für jedes Fach'}.</p></div><button class="go" onclick="event.stopPropagation();laden()">Öffnen</button></div></div>`:''}</div>`;}
// ---------- Semester ----------
// Fach-Datei legt das Semester mit sem:N in SUBJ fest (ohne Angabe: 1). Leere Semester zeigen eine „kommt bald“-Bühne.
const SEMS=[1,2,3,4,5,6],curSem=()=>SEMS.includes(S.sem)?S.sem:1,semN=n=>Object.values(SUBJ).filter(f=>(f.sem||1)===n).length;
function semTab(n){S.sem=n;save();document.querySelector('.sems')?.style.setProperty('--i',n-1);document.querySelectorAll('.sems [role=tab]').forEach(b=>{const on=b.id==='semt'+n;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  document.querySelectorAll('.sempanel').forEach(p=>p.hidden=p.id!=='sem'+n)}
const soon=n=>`<div class="soon"><p class="eyebrow">Kommt bald</p><h3>${n}. Semester</h3><p class="mut">Hier landen deine Fächer aus dem ${n}. Semester, sobald es losgeht. Bis dahin: XP sammeln im ${SEMS.find(semN)||1}. Semester, deine Level und Ränge nimmst du mit.</p>${[46,30,38].map((w,i)=>`<div class="ghost" aria-hidden="true"><span>0${i+1}</span><i style="--w:${w}%"></i></div>`).join('')}</div>`;
// Pfeiltasten wechseln das Semester (Tab-Muster)
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.sems [role=tab]');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
  const n={ArrowLeft:curSem()-1,ArrowRight:curSem()+1,Home:1,End:6}[e.key];semTab(Math.min(6,Math.max(1,n)));$('semt'+curSem()).focus()});
function home(){if(!SUBJ[S.f])return subjects();cur=null;const F=fach(),T=F.topics(),k=kkStat(T),two=n=>String(n).padStart(2,'0');$('brand').textContent=F.emo+' '+(F.short||F.name)+'-Quest';
  show(`<div class="page"><section class="hero sm"><p class="eyebrow">${F.sem||1}. Semester · ${T.length} Themen</p><h2 class="display">${F.name}</h2><p class="lead">Lies zuerst die <b>Erklärung</b>, dann sammle XP beim <b>Üben</b>. Für ⭐ brauchst du 5 / 15 / 30 richtige Antworten.</p></section>
<nav class="crumbs"><button class="sec" onclick="subjects()">← Alle Fächer</button>${T.some(t=>t.formeln)?'<button class="sec" onclick="formeln()">📋 Formelsammlung</button>':''}${pdfBtn(S.f,'📄 Alle Lernzettel (PDF)')}</nav>
<h3 class="sect"><span>Training</span></h3>
<div class="acts"><div class="act" onclick="start(null)"><span class="ae" aria-hidden="true">👾</span><div><h3>Boss-Kampf</h3><p class="mut">10 gemischte Aufgaben · ${livesOf(lvlOf())} Leben · Rekord <b>${S[recK()]||0}</b></p></div><button class="go" onclick="event.stopPropagation();start(null)">Kampf starten</button></div>
<div class="act" onclick="pruefung()"><span class="ae" aria-hidden="true">📝</span><div><h3>Prüfungsmodus</h3><p class="mut">Gemischte Aufgaben aus allen Themen, ein Versuch pro Aufgabe, am Ende eine Auswertung pro Thema und alle Fragen im Rückblick${((S.px||{})[S.f])?` · zuletzt <b>${S.px[S.f].p} %</b>`:''}.</p></div><button class="go" onclick="event.stopPropagation();pruefung()">Prüfung starten</button></div>
<div class="act" onclick="kk()"><span class="ae" aria-hidden="true">🗂️</span><div><h3>Karteikarten</h3><p class="mut"><b>${k.due}</b> fällig · <b>${k.neu}</b> neu · ${k.all} Karten. Was du weißt, kommt nach 1, 3, 7, 14 und 30 Tagen wieder.</p></div><button class="go" onclick="event.stopPropagation();kk()">Lernen</button></div></div>
${F.card?`<div class="fnote">${F.card}</div>`:''}
<h3 class="sect"><span>Themen</span></h3>
<div class="subs">${T.map((t,i)=>{const st=S.t[t.id]||{ok:0};return`<div class="trow"><span class="rnum" aria-hidden="true">${two(i+1)}</span><div class="tmain"><h3>${t.emo} ${t.name}</h3><p class="rmeta"><span class="stars" aria-label="${st.ok} richtig">${stars(st.ok)}</span> ${st.ok} richtig gelöst</p><span class="rbar" aria-hidden="true"><i style="width:${Math.min(100,st.ok/30*100)}%"></i></span>
  <div class="tlinks"><button class="sec" onclick="lern('${t.id}')">📖 Erklärung</button>${VIDEO[t.id]?`<button class="sec" onclick="lern('${t.id}')">🎬 Video</button>`:''}${POD[t.id]||NLM[t.id]?`<button class="sec" onclick="pod('${t.id}')">🎧 Podcast</button>`:''}<button class="sec" onclick="kk('${t.id}')">🗂️ Karten</button><button class="sec" onclick="theory('${t.id}')">Spickzettel</button>${t.formeln?`<button class="sec" onclick="formeln('${t.id}')">Formeln</button>`:''}${pdfBtn(t.id,'📄 PDF')}</div></div><button class="go" onclick="start('${t.id}')">Üben</button></div>`}).join('')}</div>
${VIDEO[S.f]||NLM[S.f]?`<h3 class="sect"><span>Hören & Sehen</span></h3>`:''}
${VIDEO[S.f]?`<div class="media"><h3>🎬 Überblicksvideo: ${VIDEO[S.f]}</h3><p class="mut">Das ganze Fach in etwa zehn Minuten – gut als Einstieg oder zum Wiederholen kurz vor der Klausur.</p><video id="vid" controls preload="metadata" playsinline src="${MED('video/'+S.f+'.mp4')}"></video></div>`:''}
${NLM[S.f]?`<div class="media"><h3>🎧 Podcast zum ganzen Fach</h3><p class="mut">Wiederholung über alle Themen mit den typischen Klausurfallen. Folgen zu einzelnen Themen findest du am jeweiligen Thema.</p>${NLM[S.f].map(([f,n])=>`<div class="ep"><b>${n}</b><audio controls preload="none" src="${MED('podcast/nlm/'+f+'.m4a')}"></audio></div>`).join('')}</div>`:''}
<p class="mut">${F.hint||''}</p></div>`)}
function theory(id){const t=fach().topics().find(x=>x.id===id);show(`<div class="card theory">${back()}<div class="tag">${t.emo} Spickzettel</div><h2>${t.name}</h2>${t.theory}<div class="row"><button onclick="start('${id}')">Jetzt üben</button>${pdfBtn(id)}<button class="sec" onclick="home()">Zurück</button></div></div>`)}

function lern(id){const t=fach().topics().find(x=>x.id===id);show(`<div class="card theory">${back()}<div class="tag">${t.emo} Erklärung</div><h2>${t.name}</h2>${VIDEO[id]?`<h3>🎬 Video: ${VIDEO[id]}</h3><video id="tvid" controls preload="metadata" playsinline src="${MED('video/'+id+'.mp4')}" style="width:100%;border-radius:8px"></video>`:''}${t.lern}<div class="row"><button onclick="start('${id}')">Jetzt üben</button><button class="sec" onclick="theory('${id}')">Spickzettel</button>${t.formeln?`<button class="sec" onclick="formeln('${id}')">Formeln</button>`:''}${pdfBtn(id)}<button class="sec" onclick="home()">Zurück</button></div></div>`)}
function pod(id){const T=fach().topics(),i=T.findIndex(x=>x.id===id),t=T[i],nx=T.slice(i+1).find(x=>POD[x.id]||NLM[x.id]),E=NLM[id];
  show(`<div class="card theory">${back()}<div class="tag">🎧 Podcast${E?'':' · Lena erklärt, Tom fragt'}</div><h2>${t.emo} ${t.name}</h2>${E?E.map(([f,n])=>`<p style="margin:.6rem 0 .2rem"><b>${n}</b></p><audio controls preload="metadata" src="${MED('podcast/nlm/'+f+'.m4a')}" style="width:100%"></audio>`).join(''):`<audio controls preload="metadata" src="${MED('podcast/'+id+'.mp3')}" style="width:100%"></audio>`}
  <div class="row" role="group" aria-label="Tempo">${[1,1.25,1.5,1.75].map(v=>`<button class="sec" aria-pressed="${v===1}" onclick="document.querySelectorAll('audio').forEach(a=>a.playbackRate=${v});this.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===this))">${de(v)}×</button>`).join('')}</div>
  ${E?'':`<details><summary>Skript mitlesen</summary>${POD[id].split('\n').map(l=>`<p><b>${l.startsWith('LENA')?'Lena':'Tom'}:</b> ${l.slice(l.indexOf(': ')+2)}</p>`).join('')}</details>`}
  <div class="row"><button onclick="start('${id}')">Jetzt üben</button><button class="sec" onclick="lern('${id}')">📖 Erklärung</button>${nx?`<button class="sec" onclick="pod('${nx.id}')">Nächste Folge ▶</button>`:''}<button class="sec" onclick="home()">Zurück</button></div></div>`)}
function formeln(id){const T=fach().topics().filter(t=>t.formeln&&(!id||t.id===id));show(`<div class="card theory">${back()}<div class="tag">📋 Formelsammlung</div><h2>${id?T[0].name:fach().name}</h2>${T.map(t=>(id?'':`<h3>${t.emo} ${t.name}</h3>`)+t.formeln).join('')}<div class="row">${id?`<button onclick="start('${id}')">Jetzt üben</button>`:''}<button class="sec" onclick="home()">Zurück</button></div></div>`)}
// ---------- Herunterladen: Lernzettel als PDF, Seite als App, Podcasts und Videos offline ----------
// Lernzettel baut tools/pdf.js; lernzettel.js sagt, welche es gibt (PDF[id] = Prüfsumme des Inhalts). lzQuelle = alles, was im Lernzettel eines Themas oder Fachs steht
const lzQuelle=id=>(SUBJ[id]?SUBJ[id].topics():Object.values(SUBJ).flatMap(f=>f.topics()).filter(t=>t.id===id)).map(t=>[t.emo,t.name,t.theory,t.formeln||'',t.lern||''].join('\n')).join('\n');
const pdfName=(k,id)=>`Lernzettel ${SUBJ[k].name}${id===k?'':' - '+SUBJ[k].topics().find(t=>t.id===id).name}.pdf`.replace(/[?"<>|*]+/g,'').replace(/[\\/:]+/g,'-');
const pdfBtn=(id,txt='📄 Lernzettel (PDF)',k=S.f)=>PDF[id]?`<a class="btn sec" href="pdf/${id}.pdf?v=${PDF[id]}" download="${escH(pdfName(k,id))}" onclick="return pdfOk(this)">${txt}</a>`:'';
function pdfOk(a){if(navigator.onLine!==false)return true;let h=a.parentNode.querySelector('.pdfoff');if(!h){h=document.createElement('p');h.className='mut pdfoff';h.setAttribute('role','status');a.after(h)}h.textContent='Zum Herunterladen brauchst du kurz Internet. Den Inhalt findest du auch offline unter Erklärung und Spickzettel.';return false}
// App: sw.js legt alle Dateien der Seite auf dem Gerät ab. Nur online (https) und wenn die Seite ein Manifest hat; per Doppelklick geöffnet (file://) läuft sie ohnehin offline
const APP=!!document.querySelector('link[rel=manifest]')&&'serviceWorker' in navigator&&'caches' in window&&/^http/.test(location.protocol);
let instEv=null,appOk=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;dlDraw()});
addEventListener('appinstalled',()=>{instEv=null;dlDraw()});
if(APP){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.ready.then(()=>{appOk=true;dlDraw()})}
const alsApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function install(){if(!instEv)return;const e=instEv;instEv=null;e.prompt();await e.userChoice.catch(()=>{});dlDraw()}
// Medien eines Fachs. Gespeichert wird im Cache <key>-medien, abgespielt über sw.js
const dlMed=(k,art)=>{const ids=[k,...SUBJ[k].topics().map(t=>t.id)],base=(SITE.medien||'').replace('{n}',SUBJ[k].sem||1);
  return[...new Set(art==='v'?ids.filter(i=>VIDEO[i]).map(i=>`video/${i}.mp4`):ids.flatMap(i=>NLM[i]?NLM[i].map(([f])=>`podcast/nlm/${f}.m4a`):POD[i]?[`podcast/${i}.mp3`]:[]))].map(p=>new URL(base+p,location.href).href)};
const dlCache=()=>caches.open(SITE.key+'-medien'),dlMB=b=>b>=1e9?de(b/1e9,1)+' GB':Math.max(1,Math.round(b/1e6))+' MB';
const DL={};   // laufende Downloads und Rückfragen: '<fach>-<v|p>' → {st:'frage'|'laden'|'fehler', …}
async function dlAsk(k,art){const key=k+'-'+art,L=dlMed(k,art);DL[key]={st:'pruef'};dlDraw();
  try{const c=await dlCache(),off=(await Promise.all(L.map(async u=>await c.match(u)?null:u))).filter(Boolean);
    const gr=await Promise.all(off.map(async u=>{const r=await fetch(u,{method:'HEAD'});if(!r.ok)throw 0;return+r.headers.get('content-length')||0}));
    DL[key]={st:'frage',off,mb:gr.reduce((a,b)=>a+b,0)}}catch(e){DL[key]={st:'fehler',t:'Keine Verbindung. Versuch es mit Internet noch einmal.'}}dlDraw()}
async function dlLoad(k,art){const key=k+'-'+art,d=DL[key];if(!d||d.st!=='frage')return;const off=d.off;DL[key]={st:'laden',i:0,n:off.length};dlDraw();
  try{navigator.storage?.persist?.().catch(()=>{});const c=await dlCache();
    for(const u of off){if(DL[key]?.stop)break;const r=await fetch(u);if(r.status!==200)throw 0;await c.put(u,r);DL[key].i++;dlDraw()}delete DL[key]}
  catch(e){DL[key]={st:'fehler',t:e&&e.name==='QuotaExceededError'?'Der Speicher auf deinem Gerät reicht nicht. Lösche etwas oder lade nur die Podcasts.':'Abgebrochen. Was schon geladen ist, bleibt gespeichert; tippe noch einmal zum Weiterladen.'}}dlDraw()}
async function dlDel(k,art){const c=await dlCache();await Promise.all(dlMed(k,art).map(u=>c.delete(u)));delete DL[k+'-'+art];dlDraw()}
function dlNo(key){if(DL[key]?.st==='laden')DL[key].stop=true;else delete DL[key];dlDraw()}
async function dlRow(k,art,c){const L=dlMed(k,art);if(!L.length)return'';const key=k+'-'+art,d=DL[key]||{},da=(await Promise.all(L.map(u=>c.match(u)))).filter(Boolean).length,
    was=art==='v'?'🎬 Videos':'🎧 Podcasts',A=`'${k}','${art}'`,b=(f,t,s='')=>`<button class="${s}" onclick="${f}">${t}</button>`;
  const [t,x]=d.st==='pruef'?['Größe wird geprüft …','']:d.st==='frage'?[`${d.off.length} Dateien, ${dlMB(d.mb)}. Am besten im WLAN laden.`,b(`dlLoad(${A})`,'Laden')+b(`dlNo('${key}')`,'Abbrechen','sec')]
    :d.st==='laden'?[d.stop?'Wird nach dieser Datei angehalten …':`${d.i} von ${d.n} geladen. Lass die Seite so lange offen.`,d.stop?'':b(`dlNo('${key}')`,'Anhalten','sec')]
    :[d.st==='fehler'?d.t:da===L.length?`✅ Alle ${L.length} offline gespeichert`:da?`${da} von ${L.length} offline gespeichert`:`${L.length} ${L.length===1?'Datei':'Dateien'}`,(da<L.length?b(`dlAsk(${A})`,da?'Rest speichern':'Offline speichern'):'')+(da?b(`dlDel(${A})`,'Löschen','sec'):'')];
  return`<div class="dlr"><div><b>${was}</b><small class="mut" role="status">${t}</small></div><div class="dlb">${x}</div></div>`}
let dlN=0;
async function dlDraw(){if(!$('dl'))return;const n=++dlN,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const inst=alsApp()?'<p>✅ Du benutzt die Seite gerade als App.</p>':instEv?'<p>Die Lernseite kommt als eigenes Symbol auf deinen Startbildschirm und öffnet sich wie eine App.</p><div class="row"><button onclick="install()">App installieren</button></div>'
    :ios?'<p>Öffne die Seite in Safari, tippe unten auf <b>Teilen</b> und dann auf <b>Zum Home-Bildschirm</b>.</p>':'<p>Öffne das Menü deines Browsers (⋮) und tippe auf <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>. Falls die App schon installiert ist, findest du sie bei deinen Apps.</p>';
  const c=APP?await dlCache():null,M=c?await Promise.all(Object.keys(SUBJ).map(async k=>[k,(await dlRow(k,'p',c))+(await dlRow(k,'v',c))])):[];
  if(n!==dlN||!$('dl'))return;
  $('dl').innerHTML=(APP?`<h3>📲 Als App installieren</h3>${inst}<p class="mut" role="status">${appOk?'✅ Erklärungen, Aufgaben, Karteikarten und Schaubilder funktionieren auf diesem Gerät auch ohne Internet.':'Die Seite wird gerade für die Nutzung ohne Internet gespeichert …'}</p>`:'')
    +(Object.keys(PDF).length?`<h3>📄 Lernzettel als PDF</h3><p>Pro Fach ein PDF mit allen Themen: Erklärung, Spickzettel und Formeln. Einzelne Themen lädst du auf der Seite des Fachs herunter.</p><div class="dlp">${Object.entries(SUBJ).map(([k,f])=>pdfBtn(k,f.emo+' '+f.name,k)).join('')}</div>`:'')
    +(M.some(([,h])=>h)?`<h3>🎧 Podcasts und Videos offline</h3><p>Einmal speichern, danach laufen sie in der Lernseite ohne Internet.</p>${M.filter(([,h])=>h).map(([k,h])=>`<h4>${SUBJ[k].emo} ${SUBJ[k].name}</h4>${h}`).join('')}`:'')}
function laden(){cur=null;$('brand').textContent='🎓 Lern-Quest';show(`<div class="card theory"><nav class="crumbs back"><button class="sec" onclick="subjects()">← Alle Fächer</button></nav><div class="tag">⬇️ Herunterladen</div><h2>Lernen ohne Internet</h2><div id="dl"></div></div>`);dlDraw()}

// ---------- Karteikarten (Leitner-System) ----------
// Fach 0 = neu bzw. nicht gewusst (kommt in derselben Runde wieder), Fach 1–5 = so viele Tage Pause bis zur nächsten Abfrage
const KK_TAGE=[0,1,3,7,14,30],KK_NEU=15;
const kkHash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
// Karten eines Themas: Fragen der Fragenbank (Gens q_<key>) + eigene Karten (Feld karten) + Zeilen der Formelsammlung; Fortschritt in S.kk[id]=[Fach, fällig ab (ms)]
function kkCards(t){const c=[];
  for(const k of new Set(t.gens.filter(g=>g.startsWith('q_')).map(g=>g.slice(2))))(QB[k]||[]).forEach(([q,r,,ex])=>c.push({f:q,b:`<b>${r}</b>${ex?'<br>'+ex:''}`}));
  (t.karten||[]).forEach(([f,b])=>c.push({f,b}));
  if(t.formeln){const d=document.createElement('div');d.innerHTML=t.formeln;d.querySelectorAll('tr').forEach(r=>c.push({f:'Formel: '+r.cells[0].innerHTML,b:r.cells[1].innerHTML}))}
  return c.map(x=>({...x,t:t.emo+' '+t.name,id:t.id+':'+kkHash(x.f+'|'+x.b)}))}
const kkOf=id=>fach().topics().filter(t=>!id||t.id===id).flatMap(kkCards);
const kkDue=c=>{const e=(S.kk||{})[c.id];return !!e&&e[1]<=Date.now()};
function kkStat(T){const C=T.flatMap(kkCards),k=S.kk||{};return{all:C.length,due:C.filter(kkDue).length,neu:C.filter(c=>!k[c.id]).length}}
const kkTag=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return +d};   // fällig ab Mitternacht, damit die Uhrzeit egal ist
const kkWann=ts=>{if(ts<=Date.now())return'jetzt';const n=Math.round((ts-kkTag(0))/864e5);return n<=1?'morgen':'in '+n+' Tagen'};
let KQ=null;
function kk(id){cur=null;const C=kkOf(id),k=S.kk||{};
  KQ={id,n:0,ok:0,q:[...shuffle(C.filter(kkDue)).sort((a,b)=>k[a.id][0]-k[b.id][0]),...C.filter(c=>!k[c.id]).slice(0,KK_NEU)]};kkNext()}
function kkNext(){const c=KQ.q[0];if(!c)return kkEnde();const e=(S.kk||{})[c.id];
  show(`<div class="card">${back()}<div class="tag">🗂️ ${c.t}</div><div class="mut">${e?'Fach '+e[0]+' von 5':'Neue Karte'} · noch ${KQ.q.length} Karte${KQ.q.length>1?'n':''} in dieser Runde</div>
  <div class="kkf">${c.f}</div><div id="kkb" hidden><div class="sol kkb">${c.b}</div><p class="mut">Wie gut wusstest du es?</p></div>
  <div class="row" id="kkr"><button id="kkflip">Antwort zeigen</button></div></div>`);
  $('kkflip').onclick=()=>{$('kkb').hidden=false;$('kkr').innerHTML='<button class="sec" onclick="kkRate(0)">❌ Nicht gewusst</button><button class="sec" onclick="kkRate(1)">🤔 Unsicher</button><button id="kkok" onclick="kkRate(2)">✅ Gewusst</button>';$('kkok').focus()};
  $('kkflip').focus()}
// Gewusst: ein Fach weiter · Unsicher: ein Fach zurück (mind. Fach 1) · Nicht gewusst: Fach 0, kommt nach 3 Karten wieder
function kkRate(r){foAct();foKarte();const c=KQ.q.shift(),k=S.kk=S.kk||{},n=(k[c.id]||[0])[0],x=r===2&&n>=1&&kkDue(c)?2:0,m=r===2?Math.min(n+1,5):r===1?Math.max(1,n-1):0;
  k[c.id]=[m,m?kkTag(KK_TAGE[m]):Date.now()];KQ.n++;
  addXP(x);KQ.xp=(KQ.xp||0)+x;
  if(m)KQ.ok+=r===2;else KQ.q.splice(Math.min(3,KQ.q.length),0,c);
  save();kkNext()}
function kkEnde(){const C=kkOf(KQ.id),k=S.kk||{},nx=Math.min(...C.filter(c=>k[c.id]).map(c=>k[c.id][1])),neu=C.filter(c=>!k[c.id]).length,box=[1,2,3,4,5].map(b=>C.filter(c=>(k[c.id]||[])[0]===b).length);
  show(`<div class="card" style="text-align:center"><h2>🗂️ ${KQ.n?'Runde geschafft!':'Gerade ist nichts fällig'}</h2>${KQ.n?`<p>${KQ.n} Antworten · ${KQ.ok}× gewusst${KQ.xp?` · +${KQ.xp} XP`:''}</p>`:''}
  <p class="mut">${box.map((x,i)=>`Fach ${i+1}: <b>${x}</b>`).join(' · ')} · neu: <b>${neu}</b></p><p>Nächste fällige Karte: <b>${nx<Infinity?kkWann(nx):'–'}</b></p>
  <div class="row" style="justify-content:center">${neu?`<button onclick="kk(${KQ.id?`'${KQ.id}'`:''})">${Math.min(neu,KK_NEU)} neue Karten lernen</button>`:''}<button class="sec" onclick="home()">Themen</button></div></div>`)}

// ---------- Prüfungsmodus & Themen-Auswertung ----------
// Prüfung: Aufgaben gleichmäßig über die gewählten Themen verteilt, ein Versuch, keine Joker. cur.log hält je Antwort das Thema (auch im Boss-Kampf).
function pPlan(ids,n){let a=[];while(a.length<n)a=a.concat(shuffle(ids));return shuffle(a.slice(0,n))}
function pruefung(){cur=null;const T=fach().topics(),q=(S.pq||{})[S.f]||{},sel=new Set((q.ids||T.map(t=>t.id)).filter(id=>T.some(t=>t.id===id))),last=(S.px||{})[S.f];let n=q.n||20;
  show(`<div class="card theory">${back()}<div class="tag">📝 Prüfungsmodus</div><h2>Probeprüfung</h2><p>Gemischte Aufgaben aus den gewählten Themen, gleichmäßig verteilt. Wie in der Klausur gibt es <b>einen Versuch pro Aufgabe</b>, keine Joker und kein „Lösung zeigen“. Den Lösungsweg siehst du nach jeder Antwort. Am Ende bekommst du eine <b>Auswertung pro Thema</b> mit Empfehlungen und kannst dir <b>alle Fragen nochmal anschauen</b>, auch die, die du falsch hattest.</p>
${last?`<p class="mut">Letzte Prüfung: <b>${last.p} %</b> am ${new Date(last.d).toLocaleDateString('de-DE')}</p>`:''}
<h3>Wie viele Aufgaben?</h3><div class="row" id="pn">${[10,20,30].map(k=>`<button class="sec" data-n="${k}" aria-pressed="${k===n}">${k} Aufgaben</button>`).join('')}</div>
<h3>Welche Themen?</h3><div class="row"><button class="sec" id="pall">Alle</button><button class="sec" id="pnone">Keine</button></div>
<div class="pts">${T.map(t=>`<label><input type="checkbox" value="${t.id}"${sel.has(t.id)?' checked':''}> ${t.emo} ${t.name}</label>`).join('')}</div>
<div class="row"><button class="go" id="pgo">Prüfung starten</button><span class="mut" id="pinfo" role="status"></span></div></div>`);
  const box=()=>[...document.querySelectorAll('.pts input')],upd=()=>{const k=box().filter(b=>b.checked).length;$('pgo').disabled=!k;$('pinfo').textContent=k?`${k} Themen · etwa ${Math.max(1,Math.round(n/k*10)/10).toLocaleString('de-DE')} Aufgaben pro Thema`:'Wähle mindestens ein Thema.'};
  document.querySelectorAll('#pn button').forEach(b=>b.onclick=()=>{n=+b.dataset.n;document.querySelectorAll('#pn button').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()});
  box().forEach(b=>b.onchange=upd);$('pall').onclick=()=>{box().forEach(b=>b.checked=true);upd()};$('pnone').onclick=()=>{box().forEach(b=>b.checked=false);upd()};
  $('pgo').onclick=()=>pStart(box().filter(b=>b.checked).map(b=>b.value),n);upd()}
function pStart(ids,n){if(!ids.length)return;S.pq=S.pq||{};S.pq[S.f]={ids,n};save();cur={id:null,exam:true,plan:pPlan(ids,n),n:0,score:0,log:[]};next()}
function pEnde(){const N=cur.plan.length,p=Math.round(cur.score/N*100),ok=p>=50,bonus=p===100?100:ok?50:0;addXP(bonus);S.px=S.px||{};S.px[S.f]={p,d:Date.now()};save();if(ok)confetti();sfx(ok?'win':'lose');
  const weak=themen(cur.log).filter(r=>r.p<60).map(r=>r.t.id);
  show(`<div class="card" style="text-align:center"><div class="tag">📝 Prüfung beendet</div><p class="pbig">${p} %</p><h2>${p===100?'🏆 Alles richtig!':ok?'✅ Bestanden':'📚 Noch nicht bestanden'}</h2><p>${cur.score} von ${N} Aufgaben richtig${ok?'':' · bestanden ab 50 %'}</p>${bonus?`<p><b>+${bonus} XP Prüfungs-Bonus</b></p>`:''}
  <div class="row" style="justify-content:center">${weak.length?`<button onclick="pStart(${JSON.stringify(weak).replace(/"/g,"'")},10)">Schwache Themen nochmal prüfen</button>`:''}<button class="${weak.length?'sec':''}" onclick="pruefung()">Neue Prüfung</button><button class="sec" onclick="home()">Themen</button></div>${auswertung(cur.log)}${rueckblick(cur.log)}</div>`)}
// Ergebnis je Thema, schwächstes zuerst
function themen(log){const by={};for(const x of log||[]){const b=by[x.id]=by[x.id]||{ok:0,n:0};b.n++;if(x.ok)b.ok++}
  return fach().topics().filter(t=>by[t.id]).map(t=>({t,...by[t.id],p:Math.round(by[t.id].ok/by[t.id].n*100)})).sort((a,b)=>a.p-b.p||b.n-a.n)}
function auswertung(log,boss){const R=themen(log);if(!R.length)return'';const P=R.filter(r=>r.p===100),W=R.filter(r=>r.p<60),nm=r=>r.t.emo+' '+r.t.name;
  return`<section class="ausw" aria-label="Auswertung nach Themen"><h3>Auswertung nach Themen</h3><div class="asum">${P.length?`<p class="ap">⭐ <b>Perfekt:</b> ${P.map(nm).join(', ')}</p>`:''}${W.length?`<p class="aw">📌 <b>Gezielt weiterlernen:</b> ${W.map(nm).join(', ')}</p>`:''}${!W.length&&!P.length?'<p class="ap">👍 Überall solide. Für ⭐ fehlen nur noch einzelne Aufgaben.</p>':''}</div>
  ${R.map(r=>{const c=r.p===100?'good':r.p>=60?'mid':'weak';return`<div class="arow ${c}"><b>${nm(r)}</b><span class="ap">${r.ok}/${r.n} · ${r.p} %</span><span class="abar" role="img" aria-label="${r.p} Prozent richtig"><i style="width:${Math.max(r.p,2)}%"></i></span>
  <span class="mut" style="grid-column:1/-1">${c==='good'?'⭐ Perfekt, sitzt.':c==='mid'?'👍 Gut, aber noch nicht ganz sicher.':'📌 Hier lohnt sich Weiterlernen.'}</span>${c==='good'?'':`<div class="tlinks"><button class="sec" onclick="start('${r.t.id}')">✏️ Thema üben</button><button class="sec" onclick="lern('${r.t.id}')">📖 Erklärung</button><button class="sec" onclick="kk('${r.t.id}')">🗂️ Karten</button></div>`}</div>`}).join('')}
  ${boss?'<p class="mut">Im Boss-Kampf gibt es pro Thema nur wenige Aufgaben. Ein genaueres Bild liefert der 📝 Prüfungsmodus.</p>':''}</section>`}
// Fragen-Rückblick: je Antwort Frage, eigene und richtige Antwort, Lösungsweg (Prüfung und Boss-Kampf)
const escH=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const zahl=a=>String(Math.round(a*1000)/1000).replace('.',',').replace('-','−');
function logQ(ok){const g=cur.g,t=cur.t,e={id:t.id,ok,q:g.q,sol:g.sol};
  if(g.fields){const v=[...document.querySelectorAll('.fields input')].map(i=>i.value.trim());
    e.dein=g.fields.map((f,i)=>`$${f.l}=$ ${escH(v[i]||'–')}`).join(' · ');
    e.richtig=g.check||g.fields.some(f=>!('a' in f))?'siehe Lösungsweg (mehrere Lösungen möglich)':g.fields.map(f=>`$${f.l}=$ ${zahl(f.a)}`).join(' · ')}
  else if(g.text){e.dein=escH($('tin').value.trim()||'–');e.richtig=escH(g.text.show)}
  else if(g.match){const m=g.match,z=k=>m.l.map((x,i)=>`${x} → <b>${m.r[k[i]]??'–'}</b>`).join('<br>');e.dein=z(cur.mt);e.richtig=z(m.a)}
  else if(g.choices){e.dein=g.choices[cur.sel];e.richtig=g.choices[g.correct]}
  else{const z=([x,y])=>x+(y<0?' − ':' + ')+Math.abs(y)+'i';e.dein='Punkt '+z(cur.click);e.richtig='Punkt '+z(g.click)}
  return e}
function rueckblick(log){const L=(log||[]).filter(x=>x.q);if(!L.length)return'';const f=L.filter(x=>!x.ok).length,T=fach().topics();
  return`<section class="rb" aria-label="Fragen im Rückblick"><h3>🔍 Fragen im Rückblick</h3><p class="mut">${f?`${f} von ${L.length} Fragen falsch. Hier siehst du jede Frage mit deiner Antwort und dem Lösungsweg.`:'Alles richtig! Hier kannst du dir die Fragen trotzdem nochmal anschauen.'}</p>
  ${f&&f<L.length?`<div class="row" role="group" aria-label="Fragen filtern"><button class="sec" aria-pressed="true" onclick="rbFilter(this,false)">Alle (${L.length})</button><button class="sec" aria-pressed="false" onclick="rbFilter(this,true)">Nur falsche (${f})</button></div>`:''}
  ${L.map((x,i)=>{const t=T.find(t=>t.id===x.id)||{emo:'',name:''};return`<article class="rq ${x.ok?'good':'bad'}"><div class="rqh"><b>${x.ok?'✅':'❌'} Frage ${i+1}</b><span>${t.emo} ${t.name}</span></div>
  <div class="q">${x.q}</div><p class="ra ${x.ok?'yes':'no'}"><b>Deine Antwort:</b> ${x.dein}</p>${x.ok?'':`<p class="ra yes"><b>Richtig wäre:</b> ${x.richtig}</p>`}
  <details${x.ok?'':' open'}><summary>Lösungsweg</summary><div class="sol">${x.sol}</div></details></article>`}).join('')}</section>`}
function rbFilter(b,nur){const s=b.closest('.rb');s.classList.toggle('nurf',nur);s.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
let cur=null;
function start(id){const L=livesOf(lvlOf());cur={id,boss:!id,n:0,lives:L,max:L,score:0,log:id?null:[]};next()}
function next(){
  if(cur.boss&&(cur.n>=10||cur.lives<=0)){const win=cur.lives>0,bonus=win?50+(cur.lives===cur.max?50:0):0;addXP(bonus);if(cur.score>(S[recK()]||0))S[recK()]=cur.score;save();if(win)confetti();sfx(win?'win':'lose');
    return show(`<div class="card" style="text-align:center"><h2>${win?'🏆 Boss besiegt!':'💀 Game Over'}</h2><p>${cur.score} von ${cur.n} richtig · Rekord: ${S[recK()]}</p>${bonus?`<p><b>+${bonus} XP Boss-Bonus</b>${cur.lives===cur.max?' (ohne ein Leben zu verlieren!)':''}</p>`:''}<div class="row" style="justify-content:center"><button onclick="start(null)">Nochmal</button><button class="sec" onclick="pruefung()">📝 Prüfungsmodus</button><button class="sec" onclick="home()">Themen</button></div>${auswertung(cur.log,true)}${rueckblick(cur.log)}</div>`)}
  if(cur.exam&&cur.n>=cur.plan.length)return pEnde();
  const T=fach().topics(),t=cur.exam?T.find(x=>x.id===cur.plan[cur.n]):cur.boss?pick(T):T.find(x=>x.id===cur.id);let g=gen(t,cur.boss||cur.exam),nur='';if(!g){g=gen(t,true);nur='In diesem Thema gibt es keine Aufgaben der gewählten Arten, deshalb kommt eine andere Art.'}
  cur.g=g;cur.t=t;cur.tries=0;cur.done=false;cur.sel=null;cur.click=null;cur.typo=false;cur.tipT=0;cur.mt=g.match?g.match.l.map(()=>null):null;cur.n++;
  let inp='';
  if(g.fields)inp=`<div class="fields">${g.fields.map((f,i)=>`<label>$${f.l}=$ <input data-i="${i}" autocomplete="off" aria-label="${f.l.replace(/[\\${}]/g,'')}"></label>`).join('')}</div>`;
  else if(g.text)inp=`<div class="tin"><input id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Begriff eintippen" aria-label="Deine Antwort"></div>`;
  else if(g.match)inp=mtHtml(g.match);
  else if(g.choices)inp=`<div class="choices">${g.choices.map((c,i)=>`<button class="ch" data-i="${i}" aria-pressed="false">${c}</button>`).join('')}</div>`;
  else inp=gaussSvg('gz')+'<div class="mut" id="gzs" aria-live="polite"></div>';
  show(`<div class="card" id="qc">${back()}<div class="tag">${t.emo} ${t.name}${cur.boss?` · Aufgabe ${cur.n}/10`:cur.exam?` · Prüfung ${cur.n}/${cur.plan.length}`:''}</div>${cur.boss?`<div class="hearts" role="img" aria-label="${cur.lives} Leben">${'❤️'.repeat(cur.lives)}${'🖤'.repeat(cur.max-cur.lives)}</div>`:''}
  <div class="q">${g.q}</div>${inp}
  <div class="row"><button id="chk">Prüfen</button>${cur.boss||cur.exam?'':'<button class="sec" id="solb">Lösung zeigen</button>'}${!cur.exam&&S.tip>0&&(g.choices||g.text||g.match||g.fields&&g.fields.some(f=>'a' in f))?`<button class="sec" id="tip">💡 Tipp (${S.tip})</button>`:''}${!cur.exam&&S.skip>0?`<button class="sec" id="skp">⏭️ Überspringen (${S.skip})</button>`:''}</div>
  <div class="fb" id="fb" role="status"></div><div id="sol"></div>${cur.boss||cur.exam?'':artenHtml(t)}</div>`);
  document.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{document.querySelectorAll('.ch').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});b.classList.add('sel');b.setAttribute('aria-pressed','true');cur.sel=+b.dataset.i});
  document.querySelectorAll('.mo').forEach(b=>b.onclick=()=>mtSet(+b.dataset.i,+b.dataset.j));
  document.querySelectorAll('.arten input').forEach(b=>b.onchange=()=>artSet(b));
  if(nur){$('fb').className='fb ok';$('fb').textContent=nur}
  const svg=$('gz');if(svg)svg.onclick=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse()),o=svg.viewBox.baseVal.width/2;
    mark(Math.round((q.x-o)/30),Math.round((o-q.y)/30))};
  if(svg)svg.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d)return;e.preventDefault();const c=cur.click||[0,0];mark(c[0]+d[0],c[1]+d[1])};
  $('chk').onclick=check;if($('tip'))$('tip').onclick=useTip;if($('skp'))$('skp').onclick=useSkip;if($('solb'))$('solb').onclick=()=>finish(false);
  const f=document.querySelector('.fields input,#tin');if(f)f.focus();
}
function mark(x,y){const o=$('gz').viewBox.baseVal.width/2,R=o/30-1,m=$('gzm');x=Math.max(-R,Math.min(R,x));y=Math.max(-R,Math.min(R,y));cur.click=[x,y];
  m.setAttribute('cx',o+x*30);m.setAttribute('cy',o-y*30);m.setAttribute('visibility','visible');$('gzs').textContent='Gewählt: '+x+(y<0?' − ':' + ')+Math.abs(y)+'i'}
const jokerFields=()=>cur.g.fields.map((f,i)=>[f,document.querySelector(`.fields input[data-i="${i}"]`)]).filter(([f,el])=>'a' in f&&!el.readOnly&&!close(parseNum(el.value),f.a,f.mod,f.tol));
const jokerWrong=()=>[...document.querySelectorAll('.ch')].filter(b=>+b.dataset.i!==cur.g.correct&&!b.disabled);
const jokerMatch=()=>cur.g.match.a.map((_,i)=>i).filter(i=>cur.mt[i]!==cur.g.match.a[i]&&!$('mr'+i).classList.contains('given'));
function jokerFits(){return !cur.done&&(cur.g.choices?jokerWrong().length>0:cur.g.fields?jokerFields().length>0:cur.g.text?!cur.tipT:cur.g.match?jokerMatch().length>1:false)}
function useTip(){if(!S.tip||!jokerFits())return;
  if(cur.g.choices){const w=shuffle(jokerWrong());w.slice(0,Math.max(1,Math.floor(w.length/2))).forEach(b=>{b.disabled=true;b.classList.add('gone');b.classList.remove('sel');b.setAttribute('aria-pressed','false');if(cur.sel===+b.dataset.i)cur.sel=null})}
  else if(cur.g.text){const w=cur.g.text.show,el=$('tin');el.value=w.slice(0,Math.max(1,Math.ceil(w.length/3)));cur.tipT=1}
  else if(cur.g.match){const i=pick(jokerMatch()),r=$('mr'+i);mtSet(i,cur.g.match.a[i]);r.classList.add('given');r.querySelectorAll('.mo').forEach(b=>b.disabled=true)}
  else{const [f,el]=jokerFields()[0];el.value=String(Math.round(f.a*1000)/1000).replace('.',',');el.readOnly=true;el.classList.add('given')}
  S.tip--;cur.tries=Math.max(cur.tries,1);save();hud();   // Treffer mit Tipp zählt wie zweiter Versuch: halbe XP
  const b=$('tip');if(S.tip>0&&jokerFits())b.textContent=`💡 Tipp (${S.tip})`;else{b.remove();$('chk').focus()}
  $('fb').className='fb ok';$('fb').textContent=cur.g.choices?'💡 Tipp: falsche Antworten sind ausgeblendet.':cur.g.text?'💡 Tipp: der Anfang des Begriffs steht im Feld.':cur.g.match?'💡 Tipp: eine Zuordnung ist eingetragen.':'💡 Tipp: ein Wert ist eingetragen.';if(cur.g.text)$('tin').focus()}
// Überspringen: neue Aufgabe auf demselben Platz (Boss: zählt nicht als Aufgabe, kostet kein Leben), Serie bleibt
function useSkip(){if(cur.done||!S.skip)return;S.skip--;save();cur.n--;next();$('fb').className='fb ok';$('fb').textContent='⏭️ Übersprungen – hier ist eine neue Aufgabe.';if(!document.querySelector('.fields input,#tin'))$('chk').focus()}
function correct(g){
  if(g.fields){const v=[...document.querySelectorAll('.fields input')].map(i=>parseNum(i.value));if(v.some(isNaN))return null;
    return g.check?g.check(v):g.fields.every((f,i)=>close(v[i],f.a,f.mod,f.tol))}
  if(g.text){const r=txtCheck($('tin').value,g.text);cur.typo=r===2;return r===null?null:r>0}
  if(g.match)return cur.mt.includes(null)?null:cur.mt.every((j,i)=>j===g.match.a[i]);
  if(g.choices)return cur.sel===null?null:cur.sel===g.correct;
  return cur.click?cur.click[0]===g.click[0]&&cur.click[1]===g.click[1]:null}
function check(){
  if(cur.done)return next();
  const ok=correct(cur.g),fb=$('fb');
  if(ok===null){fb.className='fb bad';fb.textContent='Bitte erst alles ausfüllen (gültige Zahlen) bzw. etwas auswählen.';return}
  cur.tries++;foAct();foLog(ok);
  if(ok){S.streak++;if(S.streak>S.best)S.best=S.streak;const gain=(cur.tries===1?10:5)+Math.min(S.streak,10);addXP(gain);const st=S.t[cur.t.id]=S.t[cur.t.id]||{ok:0};st.ok++;const sb={5:25,15:50,30:100}[st.ok]||0;addXP(sb);cur.score++;if(cur.log)cur.log.push(logQ(true));save();confetti();reward(gain+sb);
    fb.className='fb ok';fb.innerHTML=`<b>Richtig!</b> +${gain} XP ${S.streak>=3?'· Serie '+S.streak+' 🔥':''}${sb?` · ${stars(st.ok)} erreicht: +${sb} XP`:''}`;if(cur.typo)fb.innerHTML+=`<br>Kleiner Tippfehler, richtig geschrieben: <b>${escH(cur.g.text.show)}</b>`;finish(true)}
  else{S.streak=0;save();hud();$('qc').classList.remove('shake');void $('qc').offsetWidth;$('qc').classList.add('shake');
    fb.className='fb bad';
    if(cur.log)cur.log.push(logQ(false));
    if(cur.exam){fb.innerHTML='<b>Leider falsch.</b> Schau dir den Lösungsweg an:';finish(false)}
    else if(cur.boss){cur.lives--;const h=$('qc').querySelector('.hearts');h.setAttribute('aria-label',cur.lives+' Leben');h.innerHTML='❤️'.repeat(cur.lives)+'<span class="broke">💔</span>'+'🖤'.repeat(cur.max-1-cur.lives);fb.innerHTML='<b>Leider falsch.</b> −1 ❤️';finish(false)}
    else if(cur.tries>=2){fb.innerHTML='<b>Nicht ganz.</b> Schau dir den Lösungsweg an:';finish(false)}
    else fb.innerHTML='<b>Noch nicht richtig.</b> '+(cur.g.match?`${cur.mt.filter((j,i)=>j===cur.g.match.a[i]).length} von ${cur.mt.length} Zuordnungen stimmen. `:'')+'Versuch es nochmal oder lass dir die Lösung zeigen.'}
}
function mtHtml(m){const kurz=m.r.every(c=>plain(c).length<=26),L='ABCD';
  return`<div class="mt">${kurz?'':`<ol class="mleg">${m.r.map((c,j)=>`<li><b>${L[j]}</b> ${c.startsWith(L[j]+' – ')?c.slice(4):c}</li>`).join('')}</ol>`}${m.l.map((x,i)=>`<div class="mrow" id="mr${i}"><div class="mq">${x}</div><div class="mopt" role="group" aria-label="Zuordnung ${i+1}">${m.r.map((c,j)=>`<button class="mo" data-i="${i}" data-j="${j}" aria-pressed="false"${kurz?'':` aria-label="${L[j]}: ${escH(plain(c))}"`}>${kurz?c:L[j]}</button>`).join('')}</div></div>`).join('')}</div>`}
function mtSet(i,j){if(cur.done)return;cur.mt[i]=j;document.querySelectorAll(`#mr${i} .mo`).forEach(b=>{const on=+b.dataset.j===j;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)})}
// nach dem Auflösen: Zeilen grün/rot, richtige Kategorie umrandet
function ansShow(){const g=cur.g;if(g.text&&$('tin'))$('tin').readOnly=true;
  if(g.match)g.match.a.forEach((a,i)=>{const r=$('mr'+i);if(!r)return;r.classList.add(cur.mt[i]===a?'good':'bad');r.querySelectorAll('.mo').forEach(b=>{b.disabled=true;if(+b.dataset.j===a)b.classList.add('right')})})}
function artenHtml(t){const A=artenVon(t);if(A.length<2)return'';
  return`<details class="arten"${cur.artOpen?' open':''}><summary>⚙️ Aufgabenarten</summary><div class="pts">${A.map(a=>`<label><input type="checkbox" value="${a}"${artAn(a)?' checked':''}> ${ARTEN[a]}</label>`).join('')}</div><p class="mut" id="artinfo" role="status">Gilt fürs Üben in allen Themen. Im Boss-Kampf und in der Prüfung kommen immer alle Arten.</p></details>`}
function artSet(el){const A=artenVon(cur.t),ax=new Set(S.ax||[]);el.checked?ax.delete(el.value):ax.add(el.value);
  if(!A.some(a=>!ax.has(a))){el.checked=true;$('artinfo').textContent='Mindestens eine Art muss eingeschaltet bleiben.';return}
  S.ax=[...ax];save();
  if(!cur.done&&!cur.tries&&!artAn(artOf(cur.g))){cur.artOpen=true;cur.n--;next();cur.artOpen=false;const b=document.querySelector(`.arten input[value="${el.value}"]`);if(b)b.focus()}}
function finish(){cur.done=true;ansShow();const s=$('sol');s.className='sol';s.innerHTML='<b>Lösungsweg:</b><br>'+cur.g.sol;tex(s);hud();$('chk').textContent='Weiter ➜';if($('solb'))$('solb').remove();for(const x of ['tip','skp'])if($(x))$(x).remove();$('chk').focus()}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&cur&&$('chk')&&!e.target.closest('button,summary,a,.arten,#focus,#fpark')){e.preventDefault();check()}});
addEventListener('load',()=>{subjects();intro()});
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');c.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-6+'deg');c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*6+'deg')},{passive:true});   // Lichtkegel auf Karten   // nach dem Neuladen immer auf der Startseite (Fachauswahl)
