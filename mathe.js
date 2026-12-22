// ===== Mathe: LGS, Vektoren, Ebenen, Abstände, komplexe Zahlen, Polynome (+ Probeklausur HM1) =====
// nutzt ri, pick, shuffle, md, gaussSvg, G, SUBJ aus engine.js

const rnz=(a,b)=>{let x;do x=ri(a,b);while(!x);return x};
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(k,a)=>a.map(x=>k*x);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.sqrt(dot(a,a));
const isZero=a=>a.every(x=>Math.abs(x)<1e-9);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const red=v=>{const g=v.reduce(gcd,0)||1;return v.map(x=>x/g)};
const rv=(r=4)=>[ri(-r,r),ri(-r,r),ri(-r,r)];
const rvnz=(r=3)=>{let v;do v=rv(r);while(isZero(v));return v};
const fmt=x=>{x=Math.round(x*100)/100;return (Object.is(x,-0)?0:x).toString().replace('.','{,}')};
const V=v=>`\\begin{pmatrix}${v.map(fmt).join('\\\\')}\\end{pmatrix}`;
const Pt=(n,v)=>`${n}(${v.map(fmt).join('\\,|\\,')})`;
// lineare Kombination als TeX, z.B. lin([2,-1,0],['x','y','z']) -> "2x - y"
const lin=(c,vars)=>{let s='';c.forEach((k,i)=>{if(!k)return;const a=Math.abs(k),t=(a===1&&vars[i]?'':fmt(a))+vars[i];s+=s?(k<0?' - ':' + ')+t:(k<0?'-':'')+t});return s||'0'};
const cx=(a,b)=>lin([a,b],['','i']);
const par=x=>x<0?`(${fmt(x)})`:fmt(x);
const piTex=deg=>{if(!deg)return'0';const g=gcd(deg,180),n=deg/g,d=180/g,s=n<0?'-':'',m=Math.abs(n);const num=(m===1?'':m)+'\\pi';return s+(d===1?num:`\\frac{${num}}{${d}}`)};
const COS={0:'1',30:'\\tfrac{\\sqrt3}{2}',45:'\\tfrac{\\sqrt2}{2}',60:'\\tfrac12',90:'0',120:'-\\tfrac12',135:'-\\tfrac{\\sqrt2}{2}',150:'-\\tfrac{\\sqrt3}{2}',180:'-1',210:'-\\tfrac{\\sqrt3}{2}',225:'-\\tfrac{\\sqrt2}{2}',240:'-\\tfrac12',270:'0',300:'\\tfrac12',315:'\\tfrac{\\sqrt2}{2}',330:'\\tfrac{\\sqrt3}{2}'};
const cosT=d=>COS[md(d,360)], sinT=d=>COS[md(90-d,360)];
const rad=d=>d*Math.PI/180;
const QUADS=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[0,3,4,5],[0,6,8,10],[2,1,2,3]];
const niceVec=()=>{const q=pick(QUADS);return[shuffle(q.slice(0,3)).map(x=>x*pick([1,-1])),q[3]]};

function rootsSvg(r,angs){const W=220,o=110,s=80;let p=angs.map(a=>[o+s*Math.cos(rad(a)),o-s*Math.sin(rad(a))]);
  return `<svg viewBox="0 0 ${W} ${W}" width="${W}" role="img" aria-label="Lösungen auf einem Kreis"><line x1="0" y1="${o}" x2="${W}" y2="${o}" stroke="var(--lbl)"/><line x1="${o}" y1="0" x2="${o}" y2="${W}" stroke="var(--lbl)"/><circle cx="${o}" cy="${o}" r="${s}" fill="none" stroke="var(--line)" stroke-dasharray="4"/>${p.length>2?`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="rgba(108,76,245,.15)" stroke="var(--pri)"/>`:''}${p.map((q,k)=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--pri)"/><text x="${q[0]+7}" y="${q[1]-7}" font-size="12" fill="var(--ink)">z${k}</text>`).join('')}<text x="${o+s+2}" y="${o+14}" font-size="11" fill="var(--ink)">r=${fmt(r).replace('{,}',',')}</text></svg>`}

// ---------- Aufgaben-Generatoren ----------
// Jeder liefert {q, fields:[{l,a,mod}]|choices+correct|click, check?, sol}
Object.assign(G,{
lgs:()=>{const X=['x','y','z'];let A,det;
  do{A=[0,1,2].map(()=>[ri(-3,3),ri(-3,3),ri(-3,3)]);det=dot(A[0],cross(A[1],A[2]))}while(!det);
  const x=[ri(-4,4),ri(-4,4),ri(-4,4)],b=A.map(r=>dot(r,x));
  return{q:`Löse das LGS:$$\\begin{aligned}${A.map((r,i)=>lin(r,X)+'&='+b[i]).join('\\\\')}\\end{aligned}$$`,
  fields:X.map((v,i)=>({l:v,a:x[i]})),
  sol:`Gauß-Verfahren: Mit Gleichung I die Variable $x$ in II und III eliminieren, dann mit der neuen II das $y$ in III → <b>Dreiecksform</b>, dann von unten rückwärts einsetzen.<br>Ergebnis: $x=${x[0]},\\;y=${x[1]},\\;z=${x[2]}$<br>Probe: ${A.map((r,i)=>`$${r.map((k,j)=>`${par(k)}\\cdot${par(x[j])}`).join('+')}=${b[i]}$ ✓`).join('<br>')}`}},
lgsArt:()=>{const t=ri(0,2),M=[[rnz(-4,4),ri(-4,4),ri(-4,4),ri(-5,5)],[0,rnz(-4,4),ri(-4,4),ri(-5,5)],[0,0,t?0:rnz(-4,4),t===1?rnz(-5,5):t===2?0:ri(-5,5)]];
  return{q:`Ein LGS (Unbekannte $x_1,x_2,x_3$) wurde auf Stufenform gebracht:$$\\left(\\begin{array}{ccc|c}${M.map(r=>r.join('&')).join('\\\\')}\\end{array}\\right)$$Wie viele Lösungen hat es?`,
  choices:['genau eine','keine','unendlich viele'],correct:t,
  sol:['Dreiecksform ohne Nullzeile: jede Variable ist festgelegt → <b>genau eine</b> Lösung.',`Letzte Zeile heißt $0x_1+0x_2+0x_3=${M[2][3]}$ – ein Widerspruch → <b>keine</b> Lösung ($L=\\emptyset$).`,'Letzte Zeile ist $0=0$ – nur 2 echte Gleichungen für 3 Unbekannte → eine Variable frei wählbar (Parameter $t$) → <b>unendlich viele</b> Lösungen.'][t]}},
interpol:()=>{const a=rnz(-2,2),b=ri(-3,3),c=ri(-4,4),xs=shuffle([-2,-1,0,1,2,3]).slice(0,3).sort((p,q)=>p-q),pts=xs.map(x=>[x,a*x*x+b*x+c]);
  return{q:`Eine Parabel $f(x)=ax^2+bx+c$ geht durch $${pts.map((p,i)=>Pt('PQR'[i],p)).join(',\\;')}$. Bestimme $a,b,c$.`,
  fields:[{l:'a',a},{l:'b',a:b},{l:'c',a:c}],
  sol:`Jeder Punkt liefert eine Gleichung $f(x)=y$:$$\\begin{aligned}${pts.map(([x,y])=>`${lin([x*x,x,1],['a','b','c'])}&=${y}`).join('\\\\')}\\end{aligned}$$LGS lösen ⇒ $a=${a},\\;b=${b},\\;c=${c}$, also $f(x)=${lin([a,b,c],['x^2','x',''])}$.`}},

vecAB:()=>{const [w,L]=niceVec(),A=rv(4),B=add(A,w);
  return{q:`Gegeben $${Pt('A',A)}$ und $${Pt('B',B)}$. Berechne $\\vec{AB}$ und seine Länge.`,
  fields:[{l:'v_1',a:w[0]},{l:'v_2',a:w[1]},{l:'v_3',a:w[2]},{l:'|\\vec{AB}|',a:L}],
  sol:`„Spitze minus Fuß“: $\\vec{AB}=\\vec B-\\vec A=${V(B)}-${V(A)}=${V(w)}$<br>$|\\vec{AB}|=\\sqrt{${w.map(par).map(x=>x+'^2').join('+')}}=\\sqrt{${L*L}}=${L}$`}},
mitte:()=>{const A=rv(5),B=A.map(a=>a+2*ri(-3,3)),M=mul(.5,add(A,B));
  return{q:`Berechne den Mittelpunkt $M$ der Strecke $AB$ mit $${Pt('A',A)}$ und $${Pt('B',B)}$.`,
  fields:M.map((m,i)=>({l:'m_'+(i+1),a:m})),sol:`$\\vec M=\\tfrac12(\\vec A+\\vec B)=\\tfrac12${V(add(A,B))}=${V(M)}$`}},
schwer:()=>{const S=rv(3),A=rv(5),B=rv(5),C=sub(mul(3,S),add(A,B));
  return{q:`Berechne den Schwerpunkt $S$ des Dreiecks $${Pt('A',A)},\\;${Pt('B',B)},\\;${Pt('C',C)}$.`,
  fields:S.map((s,i)=>({l:'s_'+(i+1),a:s})),sol:`$\\vec S=\\tfrac13(\\vec A+\\vec B+\\vec C)=\\tfrac13${V(mul(3,S))}=${V(S)}$`}},
punktprobe:()=>{const P=rv(4),r=rvnz(3),on=Math.random()<.5;let Q=add(P,mul(rnz(-3,3),r));if(!on){const i=ri(0,2);Q=Q.slice();Q[i]+=rnz(-2,2)}
  const ts=Q.map((q,i)=>r[i]?`$${fmt(q)}=${fmt(P[i])}${r[i]<0?'':'+'}${fmt(r[i])}t\\Rightarrow t=${fmt((q-P[i])/r[i])}$`:`$${fmt(q)}=${fmt(P[i])}$ ${q===P[i]?'✓':'✗'}`);
  return{q:`Liegt $${Pt('Q',Q)}$ auf der Geraden $g:\\vec x=${V(P)}+t${V(r)}$?`,choices:['ja','nein'],correct:on?0:1,
  sol:`Punktprobe: $\\vec Q$ für $\\vec x$ einsetzen, jede Zeile nach $t$ auflösen:<br>${ts.join('<br>')}<br>${on?'Überall dasselbe $t$ → Q liegt auf g.':'Widerspruch (verschiedene $t$ bzw. falsche Zeile) → Q liegt <b>nicht</b> auf g.'}`}},
lageGG:()=>{const t=ri(0,3),P1=rv(3),r1=rvnz(3);let P2,r2;
  const notPar=()=>{let v;do v=rvnz(3);while(isZero(cross(v,r1)));return v};
  if(t===0){r2=mul(pick([-2,-1,2]),r1);P2=add(P1,mul(rnz(-2,2),r1))}
  else if(t===1){r2=mul(pick([-2,-1,2]),r1);P2=add(P1,notPar())}
  else if(t===2){r2=notPar();P2=sub(add(P1,mul(rnz(-2,2),r1)),mul(rnz(-2,2),r2))}
  else{r2=notPar();do P2=rv(4);while(!dot(sub(P2,P1),cross(r1,r2)))}
  const sp=dot(sub(P2,P1),cross(r1,r2));let sol;
  if(t<2)sol=`$\\vec r_2=${fmt(r2[0]/r1[0]||r2[1]/r1[1]||r2[2]/r1[2])}\\cdot\\vec r_1$ → Richtungen parallel. Punktprobe $P_2$ in $g$: ${t?'liegt nicht drauf → <b>echt parallel</b>.':'liegt drauf → <b>identisch</b>.'}`;
  else sol=`Richtungsvektoren sind <b>nicht</b> parallel. Test, ob sich die Geraden treffen: Gleichsetzen ⇒ LGS, oder schneller mit dem Spatprodukt $(\\vec P_2-\\vec P_1)\\cdot(\\vec r_1\\times\\vec r_2)=${V(sub(P2,P1))}\\cdot${V(cross(r1,r2))}=${sp}$.<br>`+(t===2?'Ist es $0$, liegen alles in einer Ebene → <b>schneidend</b>.':'Ungleich $0$ → kein gemeinsamer Punkt → <b>windschief</b>.');
  return{q:`Wie liegen die Geraden zueinander?$$g:\\vec x=${V(P1)}+t${V(r1)},\\quad h:\\vec x=${V(P2)}+s${V(r2)}$$`,choices:['identisch','echt parallel','schneidend','windschief'],correct:t,sol}},

skalar:()=>{const a=rvnz(5),b=rvnz(5),s=dot(a,b);
  return{q:`Berechne das Skalarprodukt $${V(a)}\\cdot${V(b)}$.`,fields:[{l:'\\vec a\\cdot\\vec b',a:s}],
  sol:`Komponentenweise multiplizieren und addieren: $${a.map((x,i)=>par(x)+'\\cdot'+par(b[i])).join('+')}=${s}$${s?'':'<br>Ergebnis 0 ⇒ die Vektoren sind <b>orthogonal</b>.'}`}},
winkel:()=>{let a,b;do{a=rvnz(4);b=rvnz(4)}while(isZero(cross(a,b)));const c=dot(a,b)/(len(a)*len(b)),w=Math.acos(c)*180/Math.PI;
  return{q:`Berechne den Winkel $\\alpha$ (in Grad) zwischen $\\vec a=${V(a)}$ und $\\vec b=${V(b)}$.`,fields:[{l:'\\alpha\\ (°)',a:w}],
  sol:`$\\cos\\alpha=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}=\\dfrac{${dot(a,b)}}{\\sqrt{${dot(a,a)}}\\cdot\\sqrt{${dot(b,b)}}}\\approx${fmt(c)}$ ⇒ $\\alpha\\approx${fmt(w)}°$`}},
ortho:()=>{let u,v,i,a;do{u=rvnz(4);i=ri(0,2);v=rv(4);if(!u[i])continue;const rest=dot(u,v)-u[i]*v[i];a=-rest/u[i]}while(!u[i]||!Number.isInteger(a)||Math.abs(a)>12);
  const vt=v.map((x,j)=>j===i?'a':fmt(x));
  return{q:`Bestimme $a$ so, dass $${V(u)}$ und $\\begin{pmatrix}${vt.join('\\\\')}\\end{pmatrix}$ orthogonal sind.`,fields:[{l:'a',a}],
  sol:`Orthogonal ⇔ Skalarprodukt $=0$: $${u.map((x,j)=>par(x)+'\\cdot '+(j===i?'a':par(v[j]))).join('+')}=0$ ⇒ $a=${a}$`}},

kreuz:()=>{const a=rvnz(4),b=rvnz(4),c=cross(a,b);
  return{q:`Berechne das Vektorprodukt $${V(a)}\\times${V(b)}$.`,fields:c.map((x,i)=>({l:'c_'+(i+1),a:x})),
  sol:`$\\vec a\\times\\vec b=\\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}=\\begin{pmatrix}${par(a[1])}\\cdot${par(b[2])}-${par(a[2])}\\cdot${par(b[1])}\\\\${par(a[2])}\\cdot${par(b[0])}-${par(a[0])}\\cdot${par(b[2])}\\\\${par(a[0])}\\cdot${par(b[1])}-${par(a[1])}\\cdot${par(b[0])}\\end{pmatrix}=${V(c)}$<br>Der Ergebnisvektor steht senkrecht auf $\\vec a$ und $\\vec b$.`}},
ebene3:()=>{let A,B,C,n;do{A=rv(3);B=rv(3);C=rv(3);n=cross(sub(B,A),sub(C,A))}while(isZero(n));n=red(n);const d=dot(n,A),T=[...n,d];
  return{q:`Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$ der Ebene durch $${Pt('A',A)},\\;${Pt('B',B)},\\;${Pt('C',C)}$.<br><span class="mut">(Jedes Vielfache wird akzeptiert.)</span>`,
  fields:['a','b','c','d'].map(l=>({l})),check:v=>{const i=T.findIndex(x=>x);const k=v[i]/T[i];return k&&T.every((t,j)=>Math.abs(v[j]-k*t)<1e-6)},
  sol:`Spannvektoren $\\vec{AB}=${V(sub(B,A))},\\ \\vec{AC}=${V(sub(C,A))}$.<br>Normalenvektor $\\vec n=\\vec{AB}\\times\\vec{AC}$, gekürzt: $${V(n)}$.<br>$d$ durch Einsetzen von A: $d=\\vec n\\cdot\\vec A=${d}$<br>$E:\\;${lin(n,['x_1','x_2','x_3'])}=${d}$`}},
spur:()=>{const ps=[0,1,2].map(()=>pick([1,2,3,4,6,-2,-3]));const d=ps.reduce((a,b)=>Math.abs(a*b)/gcd(a,b),1),n=ps.map(p=>d/p);
  return{q:`Berechne die Spurpunkte (Schnitt mit den Achsen) von $E:\\;${lin(n,['x_1','x_2','x_3'])}=${d}$.<br><span class="mut">Gib jeweils die Achsenkoordinate an.</span>`,
  fields:ps.map((p,i)=>({l:`S_${i+1}\\text{ auf }x_${i+1}`,a:p})),
  sol:`Zwei Koordinaten $0$ setzen, z.B. $x_2=x_3=0$: $${fmt(n[0])}x_1=${d}\\Rightarrow x_1=${ps[0]}$.<br>$${Pt('S_1',[ps[0],0,0])},\\;${Pt('S_2',[0,ps[1],0])},\\;${Pt('S_3',[0,0,ps[2]])}$ – verbunden ergeben sie das „Spurdreieck“.`}},
lageGE:()=>{const t=ri(0,2),n=rvnz(3),P=rv(4);let r,d;
  if(!t){do r=rvnz(3);while(!dot(n,r));d=dot(n,P)+ri(-6,6)}else{do r=cross(n,rvnz(3));while(isZero(r));r=red(r);d=dot(n,P)+(t===1?rnz(-5,5):0)}
  const nr=dot(n,r),np=dot(n,P),tt=(d-np)/nr;
  return{q:`Wie liegt $g:\\vec x=${V(P)}+t${V(r)}$ zur Ebene $E:\\;${lin(n,['x_1','x_2','x_3'])}=${d}$?`,choices:['schneidet E','echt parallel zu E','liegt in E'],correct:t,
  sol:`Normalenvektor $\\vec n=${V(n)}$, Test $\\vec n\\cdot\\vec r=${nr}$.<br>`+(t?`$=0$ ⇒ $g$ ist parallel zu E. Punktprobe Stützpunkt: $\\vec n\\cdot\\vec P=${np}$ ${t===1?`$\\neq ${d}$ ⇒ <b>echt parallel</b>.`:`$= ${d}$ ⇒ <b>g liegt in E</b>.`}`:`$\\neq0$ ⇒ <b>Schnittpunkt</b>. $g$ in E einsetzen: $${np}+${par(nr)}t=${d}\\Rightarrow t=${fmt(tt)}$, $S=${Pt('',add(P,mul(tt,r)))}$`)}},
schnittG:()=>{let n1,n2,dir;do{n1=rvnz(2);n2=rvnz(2);dir=cross(n1,n2)}while(isZero(dir));dir=red(dir);const d1=ri(-5,5),d2=ri(-5,5);
  return{q:`Bestimme einen Richtungsvektor der Schnittgeraden von$$E_1:\\;${lin(n1,['x_1','x_2','x_3'])}=${d1},\\quad E_2:\\;${lin(n2,['x_1','x_2','x_3'])}=${d2}$$<span class="mut">(Jedes Vielfache zählt.)</span>`,
  fields:['r_1','r_2','r_3'].map(l=>({l})),check:v=>!isZero(v)&&isZero(cross(v,dir).map(x=>Math.abs(x)<1e-6?0:x)),
  sol:`Die Schnittgerade liegt in beiden Ebenen ⇒ ihr Richtungsvektor steht senkrecht auf beiden Normalenvektoren:<br>$\\vec r=\\vec n_1\\times\\vec n_2=${V(n1)}\\times${V(n2)}=${V(cross(n1,n2))}$ (gekürzt $${V(dir)}$).<br>Alternativ: LGS aus beiden Gleichungen mit Parameter lösen.`}},

abstPE:()=>{const [n,L]=niceVec(),A=rv(3),d=dot(n,A);let P;do P=rv(5);while(dot(n,P)===d);const v=Math.abs(dot(n,P)-d)/L;
  return{q:`Berechne den Abstand von $${Pt('P',P)}$ zur Ebene $E:\\;${lin(n,['x_1','x_2','x_3'])}=${d}$.`,fields:[{l:'d',a:v}],
  sol:`Hessesche Normalform: durch $|\\vec n|=\\sqrt{${dot(n,n)}}=${L}$ teilen.<br>$d=\\dfrac{|${lin(n,['p_1','p_2','p_3'])}-${par(d)}|}{${L}}=\\dfrac{|${dot(n,P)}-${par(d)}|}{${L}}=${fmt(v)}$`}},
abstPG:()=>{const P=rv(3),r=rvnz(3);let Q;do Q=rv(5);while(isZero(cross(sub(Q,P),r)));const t0=dot(sub(Q,P),r)/dot(r,r),F=add(P,mul(t0,r)),v=len(sub(Q,F));
  return{q:`Berechne den Abstand von $${Pt('Q',Q)}$ zur Geraden $g:\\vec x=${V(P)}+t${V(r)}$.`,fields:[{l:'d',a:v}],
  sol:`Lotfußpunkt $F$: $\\vec{FQ}\\perp\\vec r$ ⇒ $(\\vec P+t\\vec r-\\vec Q)\\cdot\\vec r=0$ ⇒ $t=\\dfrac{(\\vec Q-\\vec P)\\cdot\\vec r}{\\vec r\\cdot\\vec r}=\\dfrac{${dot(sub(Q,P),r)}}{${dot(r,r)}}$<br>$F\\approx${Pt('',F)}$, $d=|\\vec{FQ}|\\approx${fmt(v)}$<br>Alternativ: $d=\\dfrac{|(\\vec Q-\\vec P)\\times\\vec r|}{|\\vec r|}$`}},
abstWS:()=>{let P1,r1,P2,r2,n;do{P1=rv(3);r1=rvnz(2);P2=rv(3);r2=rvnz(2);n=cross(r1,r2)}while(isZero(n)||!dot(sub(P2,P1),n));const v=Math.abs(dot(sub(P2,P1),n))/len(n);
  return{q:`Berechne den Abstand der windschiefen Geraden$$g:\\vec x=${V(P1)}+t${V(r1)},\\quad h:\\vec x=${V(P2)}+s${V(r2)}$$`,fields:[{l:'d',a:v}],
  sol:`Gemeinsamer Normalenvektor $\\vec n=\\vec r_1\\times\\vec r_2=${V(n)}$, $|\\vec n|=\\sqrt{${dot(n,n)}}$.<br>$d=\\dfrac{|(\\vec P_2-\\vec P_1)\\cdot\\vec n|}{|\\vec n|}=\\dfrac{|${V(sub(P2,P1))}\\cdot${V(n)}|}{\\sqrt{${dot(n,n)}}}=\\dfrac{${Math.abs(dot(sub(P2,P1),n))}}{\\sqrt{${dot(n,n)}}}\\approx${fmt(v)}$<br><span class="mut">Die Punkte kleinsten Abstands (Proxima) erhält man über $\\vec{L_1L_2}\\perp\\vec r_1$ und $\\perp\\vec r_2$ (LGS).</span>`}},

kRechnen:()=>{const op=ri(0,3);let a=rnz(-5,5),b=ri(-5,5),c=rnz(-4,4),d=rnz(-4,4),R,I,sol;
  if(op===3){const w=[ri(-4,4),ri(-4,4)];[a,b]=[w[0]*c-w[1]*d,w[0]*d+w[1]*c];[R,I]=w;
    sol=`Mit dem Konjugierten des Nenners erweitern: $\\dfrac{(${cx(a,b)})(${cx(c,-d)})}{(${cx(c,d)})(${cx(c,-d)})}=\\dfrac{${cx(a*c+b*d,b*c-a*d)}}{${c*c+d*d}}=${cx(R,I)}$`}
  else if(op===2){R=a*c-b*d;I=a*d+b*c;sol=`Ausmultiplizieren, $i^2=-1$: $${par(a)}\\cdot${par(c)}+${par(a)}\\cdot${par(d)}i+${par(b)}\\cdot${par(c)}i+${par(b)}\\cdot${par(d)}i^2=${cx(R,I)}$`}
  else{R=op?a-c:a+c;I=op?b-d:b+d;sol=`Real- und Imaginärteil getrennt ${op?'subtrahieren':'addieren'}: $${cx(R,I)}$`}
  return{q:`Berechne $(${cx(a,b)})\\;${['+','-','\\cdot',':'][op]}\\;(${cx(c,d)})$ und gib das Ergebnis als $a+bi$ an.`,fields:[{l:'\\text{Re}',a:R},{l:'\\text{Im}',a:I}],sol}},
kGauss:()=>{const t=ri(0,4);let a,b,T,desc;
  do{a=ri(-4,4);b=ri(-4,4);const c=ri(-3,3),d=ri(-3,3);
    [T,desc]=[[[a,b],`z=${cx(a,b)}`],[[a,-b],`\\bar z\\text{ für }z=${cx(a,b)}`],[[-b,a],`i\\cdot z\\text{ für }z=${cx(a,b)}`],[[-a,-b],`-z\\text{ für }z=${cx(a,b)}`],[[a+c,b+d],`z_1+z_2\\text{ mit }z_1=${cx(a,b)},\\;z_2=${cx(c,d)}`]][t]}while(T.some(x=>Math.abs(x)>5));
  return{q:`Klicke in der Gaußschen Zahlenebene auf $${desc}$.`,click:T,
  sol:`Ziel: $${cx(T[0],T[1])}$ → Punkt $(${T[0]}\\,|\\,${T[1]})$. `+['Realteil nach rechts, Imaginärteil nach oben.','Konjugieren = an der reellen Achse spiegeln.','Mal $i$ = Drehung um 90° gegen den Uhrzeigersinn: $i(a+bi)=-b+ai$.','Minus = Punktspiegelung am Ursprung.','Addition = Vektoren aneinanderhängen.'][t]}},
kQuad:()=>{const a=ri(-4,4),b=ri(1,5),p=-2*a,q=a*a+b*b;
  return{q:`Löse $${lin([1,p,q],['z^2','z',''])}=0$. Die Lösungen sind $z=u\\pm vi$ – gib $u$ und $v>0$ an.`,fields:[{l:'u',a},{l:'v',a:b}],
  sol:`pq-Formel: $z=-\\tfrac p2\\pm\\sqrt{(\\tfrac p2)^2-q}=${fmt(a)}\\pm\\sqrt{${a*a}-${q}}=${fmt(a)}\\pm\\sqrt{${-b*b}}=${fmt(a)}\\pm${b===1?'':b}i$<br>Merke: $(z-u)^2=-v^2$, also $z=u\\pm vi$. Bei reellen Koeffizienten sind die Lösungen konjugiert.`}},
kPolar:()=>{let a,b;do{a=ri(-4,4);b=ri(-4,4)}while(!a&&!b);const r=Math.hypot(a,b),phi=md(Math.atan2(b,a)*180/Math.PI,360);
  return{q:`Bringe $z=${cx(a,b)}$ in Polarform $z=r\\,e^{i\\varphi}$. Gib $r$ und $\\varphi$ in Grad an.`,fields:[{l:'r',a:r},{l:'\\varphi\\ (°)',a:phi,mod:360}],
  sol:`$r=|z|=\\sqrt{${par(a)}^2+${par(b)}^2}=\\sqrt{${a*a+b*b}}\\approx${fmt(r)}$<br>$\\varphi=\\arctan\\frac{${b}}{${a}}$${a<0?' $+180°$ (weil $a<0$!)':''} $\\approx${fmt(phi)}°$<br><span class="mut">Achtung: arctan liefert nur Winkel in $(-90°,90°)$ → Quadrant prüfen!</span>`}},
kEuler:()=>{const nz=x=>Math.abs(x)<1e-9?0:x,r=ri(1,4),d=pick(Object.keys(COS).map(Number)),a=nz(r*Math.cos(rad(d))),b=nz(r*Math.sin(rad(d)));
  return{q:`Schreibe $z=${r===1?'':r}\\,e^{i\\,${piTex(d)}}$ in der Form $a+bi$.<br><span class="mut">Wurzeln als sqrt(3) oder Dezimalzahl.</span>`,fields:[{l:'a',a},{l:'b',a:b}],
  sol:`Euler: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$<br>$z=${r}\\left(\\cos ${piTex(d)}+i\\sin ${piTex(d)}\\right)=${r}\\left(${cosT(d)}+i\\cdot\\left(${sinT(d)}\\right)\\right)\\approx${cx(Math.round(a*100)/100,Math.round(b*100)/100)}$`}},
kWurzel:()=>{const n=pick([2,3,3,4]),m=pick([1,2]),R=m**n,phi=pick(n===4?[0,90,180,270]:[0,45,90,135,180,225,270,315]),k=ri(0,n-1);
  const angs=[...Array(n)].map((_,j)=>(phi+360*j)/n);
  const sq=c=>(c<0?'-':'')+'\\sqrt{'+R*R/2+'}';
  const wt=phi%90===0?cx(Math.round(R*Math.cos(rad(phi))),Math.round(R*Math.sin(rad(phi)))):R%2===0?`${sq(Math.cos(rad(phi)))}${Math.sin(rad(phi))<0?' - ':' + '}\\sqrt{${R*R/2}}\\,i`:`${R===1?'':R}\\,e^{i\\,${piTex(phi)}}`;
  return{q:`Löse $z^{${n}}=${wt}$. Gib für die Lösung $z_{${k}}$ den Betrag und den Winkel (Grad) an.<br><span class="mut">Lösungen $z_k$ für $k=0,\\dots,${n-1}$, Winkel von $z^${n}$ in $[0°,360°)$.</span>`,
  fields:[{l:`|z_${k}|`,a:m},{l:`\\varphi_${k}\\ (°)`,a:angs[k],mod:360}],
  sol:`Polarform: $z^${n}=${R}\\,e^{i\\cdot${phi}°}$. Wegen $e^{2k\\pi i}=1$:<br>$z_k=\\sqrt[${n}]{${R}}\\;e^{i\\left(\\frac{${phi}°+k\\cdot360°}{${n}}\\right)}$ ⇒ $|z_k|=${m}$, Winkel: ${angs.map((w,j)=>`$\\varphi_${j}=${fmt(w)}°$`).join(', ')}<br>Die ${n} Lösungen bilden ein regelmäßiges ${n}-Eck:<br>${rootsSvg(m,angs)}`}},
kLog:()=>{const R=pick([1,2,4,8]),phi=pick([0,45,90,135,180,225,270,315]);if(phi%90&&R<2)return G.kLog();
  const c=Math.round(R*Math.cos(rad(phi))*1e9)/1e9,s=Math.round(R*Math.sin(rad(phi))*1e9)/1e9;
  const comp=v=>phi%90===0?fmt(Math.abs(v)):'\\sqrt{'+R*R/2+'}';
  const w=phi%90===0?cx(c,s):`${c<0?'-':''}${comp(c)}${s<0?' - ':' + '}${comp(s)}\\,i`;
  return{q:`Löse $e^{z}=${w}$. Gib $\\text{Re}(z)$ und $\\text{Im}(z)$ für $k=0$ an (Bogenmaß, z.B. 3pi/4).`,fields:[{l:'\\text{Re}(z)',a:Math.log(R)},{l:'\\text{Im}(z)',a:rad(phi),mod:2*Math.PI}],
  sol:`$w$ in Polarform: $r=${R}$, $\\varphi=${piTex(phi)}$, also $e^z=${R}\\,e^{i${piTex(phi)}}$.<br>Mit $z=x+iy$: $e^z=e^x e^{iy}$ ⇒ $e^x=${R}$, $y=\\varphi+2k\\pi$.<br>$z=\\ln ${R}+i\\left(${piTex(phi)}+2k\\pi\\right)$ ⇒ $\\text{Re}=\\ln${R}\\approx${fmt(Math.log(R))}$. <span class="mut">$e^z$ ist $2\\pi i$-periodisch, daher unendlich viele Lösungen.</span>`}},

rest:()=>{const c=[rnz(-2,2),ri(-3,3),ri(-3,3),ri(-4,4)],x0=rnz(-3,3),r=c.reduce((s,k)=>s*x0+k,0);
  return{q:`Welchen Rest lässt $p(x)=${lin(c,['x^3','x^2','x',''])}$ bei Division durch $(${lin([1,-x0],['x',''])})$?`,fields:[{l:'r',a:r}],
  sol:`Restsatz: $p(x)=(x-x_0)\\,q(x)+r$. Für $x=x_0$ fällt der erste Teil weg ⇒ $r=p(x_0)$.<br>$r=p(${x0})=${c.map((k,i)=>par(k)+'\\cdot'+par(x0)+'^'+(3-i)).join('+')}=${r}$`}},
polydiv:()=>{const a=rnz(-2,2),b=ri(-3,3),c=ri(-3,3),x0=rnz(-3,3),r=ri(-4,4),p=[a,b-a*x0,c-b*x0,r-c*x0];
  const row2=['',a*x0,b*x0,c*x0],row3=[a,b,c,r];
  return{q:`Führe die Polynomdivision durch:$$(${lin(p,['x^3','x^2','x',''])}):(${lin([1,-x0],['x',''])})=ax^2+bx+c\\;\\text{ Rest } r$$`,fields:[{l:'a',a},{l:'b',a:b},{l:'c',a:c},{l:'r',a:r}],
  sol:`Horner-Schema mit $x_0=${x0}$ (runterholen, mal $x_0$, addieren):<table class="h"><tr><td></td>${p.map(k=>`<td>${k}</td>`).join('')}</tr><tr><td>${x0}</td>${row2.map(k=>`<td>${k}</td>`).join('')}</tr><tr><td></td>${row3.map(k=>`<td><b>${k}</b></td>`).join('')}</tr></table>$q(x)=${lin([a,b,c],['x^2','x',''])}$, Rest $r=${r}$ ${r?'':'→ <b>teilbar</b>, $x_0$ ist Nullstelle!'}`}},
teilbar:()=>{const x0=rnz(-3,3),q=[1,ri(-3,3),ri(-3,3)],yes=Math.random()<.5,r=yes?0:rnz(-4,4),p=[q[0],q[1]-x0,q[2]-q[1]*x0,r-q[2]*x0],pv=p.reduce((s,k)=>s*x0+k,0);
  return{q:`Ist $p(x)=${lin(p,['x^3','x^2','x',''])}$ ohne Rest durch $(${lin([1,-x0],['x',''])})$ teilbar?`,choices:['ja','nein'],correct:yes?0:1,
  sol:`$p(x)$ ist durch $(x-x_0)$ teilbar ⇔ $p(x_0)=0$ ($x_0$ ist Nullstelle).<br>$p(${x0})=${pv}$ ⇒ ${yes?'teilbar ✓':'nicht teilbar (Rest '+pv+')'}`}},
pyramide:()=>{let A,B,C,S,sp;do{A=rv(3);B=rv(3);C=rv(3);S=rv(4);sp=dot(cross(sub(B,A),sub(C,A)),sub(S,A))}while(!sp);const n=cross(sub(B,A),sub(C,A));
 return{q:`Eine Pyramide hat die Grundfläche $${Pt('A',A)},\;${Pt('B',B)},\;${Pt('C',C)}$ und die Spitze $${Pt('S',S)}$. Berechne ihr Volumen.`,fields:[{l:'V',a:Math.abs(sp)/6}],
 sol:`Spatprodukt: $V=\\frac16\\left|(\\vec{AB}\\times\\vec{AC})\\cdot\\vec{AS}\\right|$<br>$\\vec{AB}\\times\\vec{AC}=${V(sub(B,A))}\\times${V(sub(C,A))}=${V(n)}$, $\\cdot\\,${V(sub(S,A))}=${sp}$ ⇒ $V=\\frac{${Math.abs(sp)}}{6}\\approx${fmt(Math.abs(sp)/6)}$ (wie Klausur 2b)`}},
ebeneAchse:()=>{let P,Q,k,n;do{P=rv(4);Q=rv(4);k=ri(0,2);const e=[0,0,0];e[k]=1;n=cross(sub(Q,P),e)}while(isZero(n));n=red(n);const d=dot(n,P),T=[...n,d];
 return{q:`Eine Ebene enthält $${Pt('P',P)}$ und $${Pt('Q',Q)}$ und verläuft parallel zur $x_${k+1}$-Achse. Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$.<br><span class="mut">(Jedes Vielfache zählt.)</span>`,
 fields:['a','b','c','d'].map(l=>({l})),check:v=>{const i=T.findIndex(x=>x);const s=v[i]/T[i];return s&&T.every((t,j)=>Math.abs(v[j]-s*t)<1e-6)},
 sol:`Spannvektoren: $\\vec{PQ}=${V(sub(Q,P))}$ und die Achsenrichtung $\\vec e_${k+1}$. $\\vec n=\\vec{PQ}\\times\\vec e_${k+1}$ ⇒ (gekürzt) $${V(n)}$, $d=\\vec n\\cdot\\vec P=${d}$<br>$E:\;${lin(n,['x_1','x_2','x_3'])}=${d}$ (wie Klausur 2d, Damm)`}},
});

// ---------- Themen ----------
const TOPICS=[
 {id:'lgs',emo:'🧩',name:'Lineare Gleichungssysteme',gens:['lgs','lgsArt','interpol'],karten:[['Welche Umformungen sind beim Gauß-Verfahren erlaubt?','Gleichung mit einer Zahl $\\neq0$ multiplizieren · Vielfaches einer Gleichung zu einer anderen addieren · Zeilen tauschen'],['Was ist das Ziel des Gauß-Verfahrens?','Die <b>Stufenform</b> (Dreiecksform) – danach rückwärts einsetzen.'],['Stufenform enthält die Zeile $0\\;0\\;0\\,|\\,c$ mit $c\\neq0$. Wie viele Lösungen?','<b>Keine</b> Lösung (Widerspruch $0=c$).'],['Stufenform mit Nullzeile, weniger Gleichungen als Unbekannte. Wie viele Lösungen?','<b>Unendlich viele</b> – eine Unbekannte wird zum Parameter $t$.'],['Wie bestimmt man eine Parabel durch 3 Punkte?','Ansatz $f(x)=ax^2+bx+c$, jeden Punkt einsetzen → LGS mit 3 Gleichungen für $a,b,c$.'],['Steckbrief: Was bedeuten „Extremum bei $x_0$“ und „Wendepunkt bei $x_0$“?','Extremum: $f\'(x_0)=0$ · Wendepunkt: $f\'\'(x_0)=0$']],theory:`
<h3>Gauß-Verfahren</h3>Ziel: <b>Dreiecks-/Stufenform</b> durch erlaubte Umformungen (Gleichung mit Zahl ≠ 0 multiplizieren, Vielfaches einer Gleichung zu einer anderen addieren, Zeilen tauschen). Danach rückwärts einsetzen.
<h3>Lösbarkeit (an der Stufenform ablesen)</h3>
<ul><li>Zeile $0\\;0\\;0\\,|\\,c$ mit $c\\neq0$ → <b>keine</b> Lösung</li><li>Nullzeile $0\\;0\\;0\\,|\\,0$, weniger Gleichungen als Unbekannte → <b>unendlich viele</b> (Parameter)</li><li>sonst → <b>genau eine</b></li></ul>
<h3>Interpolation / Steckbrief</h3>Parabel $f(x)=ax^2+bx+c$ durch 3 Punkte: jeden Punkt einsetzen → 3 Gleichungen für $a,b,c$. Bedingungen wie „Extremum bei $x_0$“ → $f'(x_0)=0$, „Wendepunkt“ → $f''(x_0)=0$.`},
 {id:'vek',emo:'🏹',name:'Vektoren & Geraden',gens:['vecAB','mitte','schwer','punktprobe','lageGG','lageGG'],karten:[['Wie macht man die Punktprobe bei einer Geraden?','Punkt für $\\vec x$ einsetzen, jede Zeile liefert ein $t$ – nur wenn alle $t$ gleich sind, liegt der Punkt auf der Geraden.'],['Wie bestimmt man die Lage zweier Geraden?','1. Richtungsvektoren Vielfache? → Punktprobe: <b>identisch</b> oder <b>echt parallel</b>. 2. Sonst gleichsetzen: Lösung → <b>schneidend</b>, keine → <b>windschief</b>.'],['Was heißt windschief?','Weder parallel noch schneidend – gibt es nur im Raum.']],formeln:FS([`Verbindungsvektor`,`$\\vec{AB}=\\vec B-\\vec A$`],[`Länge (Betrag)`,`$|\\vec v|=\\sqrt{v_1^2+v_2^2+v_3^2}$`],[`Abstand zweier Punkte`,`$d(A,B)=|\\vec{AB}|$`],[`Mittelpunkt`,`$\\vec M=\\tfrac12(\\vec A+\\vec B)$`],[`Schwerpunkt Dreieck`,`$\\vec S=\\tfrac13(\\vec A+\\vec B+\\vec C)$`],[`Geradengleichung`,`$g:\\ \\vec x=\\vec P+t\\,\\vec r$`],[`parallel/identisch`,`$\\vec r_1=k\\cdot\\vec r_2$`]),theory:`
<h3>Grundlagen</h3>$\\vec{AB}=\\vec B-\\vec A$ („Spitze minus Fuß“), Länge $|\\vec v|=\\sqrt{v_1^2+v_2^2+v_3^2}$<br>Mittelpunkt $\\vec M=\\tfrac12(\\vec A+\\vec B)$, Schwerpunkt $\\vec S=\\tfrac13(\\vec A+\\vec B+\\vec C)$
<h3>Gerade</h3>$g:\\vec x=\\vec P+t\\,\\vec r$ (Stützvektor + Parameter · Richtungsvektor). Punktprobe: Punkt einsetzen, jede Zeile liefert $t$ – alle gleich?
<h3>Lage zweier Geraden</h3><ol><li>Richtungsvektoren Vielfache? → Punktprobe: <b>identisch</b> oder <b>echt parallel</b></li><li>Sonst gleichsetzen (LGS): Lösung → <b>schneidend</b>, keine → <b>windschief</b> (gibt's nur im Raum!)</li></ol>`},
 {id:'skal',emo:'📐',name:'Skalarprodukt & Winkel',gens:['skalar','winkel','ortho'],karten:[['Was kommt beim Skalarprodukt heraus?','Eine <b>Zahl</b> (kein Vektor).'],['Welche Vektoren nimmt man für den Innenwinkel bei $A$ im Dreieck $ABC$?','$\\vec{AB}$ und $\\vec{AC}$ (beide von $A$ aus).']],formeln:FS([`Skalarprodukt`,`$\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3$`],[`geometrisch`,`$\\vec a\\cdot\\vec b=|\\vec a|\\,|\\vec b|\\cos\\alpha$`],[`Winkel`,`$\\cos\\alpha=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}$`],[`orthogonal`,`$\\vec a\\perp\\vec b\\iff\\vec a\\cdot\\vec b=0$`]),theory:`
<h3>Skalarprodukt</h3>$\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3=|\\vec a|\\,|\\vec b|\\cos\\alpha$ (Ergebnis ist eine <b>Zahl</b>!)
<h3>Orthogonal</h3>$\\vec a\\perp\\vec b\\iff\\vec a\\cdot\\vec b=0$
<h3>Winkel</h3>$\\cos\\alpha=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}$. Innenwinkel im Dreieck bei A: Vektoren $\\vec{AB}$ und $\\vec{AC}$ nehmen.`},
 {id:'ebe',emo:'🛸',name:'Ebenen & Vektorprodukt',gens:['kreuz','ebene3','spur','lageGE','schnittG','pyramide','ebeneAchse'],karten:[['Wie findet man die Spurpunkte einer Ebene?','Je zwei Koordinaten 0 setzen und die dritte ausrechnen.'],['Wie prüft man die Lage von Gerade und Ebene?','$\\vec n\\cdot\\vec r\\neq0$ → Schnittpunkt (Gerade einsetzen). $\\vec n\\cdot\\vec r=0$ → parallel oder liegt drin (Punktprobe).'],['Wie hängen $\\vec a\\times\\vec b$ und $\\vec b\\times\\vec a$ zusammen?','$\\vec a\\times\\vec b=-\\vec b\\times\\vec a$ – steht senkrecht auf beiden, Länge = Parallelogrammfläche.']],formeln:FS([`Vektorprodukt`,`$\\vec a\\times\\vec b=\\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}$`],[`Parallelogramm / Dreieck`,`$A=|\\vec a\\times\\vec b|$, $\\ A_\\triangle=\\tfrac12|\\vec{AB}\\times\\vec{AC}|$`],[`Parameterform`,`$\\vec x=\\vec A+s\\vec u+t\\vec v$`],[`Normalenform`,`$\\vec n\\cdot(\\vec x-\\vec A)=0$`],[`Koordinatenform`,`$n_1x_1+n_2x_2+n_3x_3=d$ mit $\\vec n=\\vec u\\times\\vec v$, $d=\\vec n\\cdot\\vec A$`],[`Gerade ∥ Ebene`,`$\\vec n\\cdot\\vec r=0$ (sonst Schnittpunkt)`],[`Schnittgerade zweier Ebenen`,`Richtung $\\vec n_1\\times\\vec n_2$`],[`Spatvolumen`,`$V=|(\\vec a\\times\\vec b)\\cdot\\vec c|$`],[`Pyramide (Dreieck als Grundfläche)`,`$V=\\tfrac16|(\\vec{AB}\\times\\vec{AC})\\cdot\\vec{AS}|$`]),theory:`
<h3>Vektorprodukt</h3>$\\vec a\\times\\vec b=\\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}$ steht senkrecht auf $\\vec a,\\vec b$; Länge = Parallelogrammfläche. $\\vec a\\times\\vec b=-\\vec b\\times\\vec a$.
<h3>Ebenenformen</h3>Parameterform $\\vec x=\\vec A+s\\vec u+t\\vec v$ · Normalenform $\\vec n\\cdot(\\vec x-\\vec A)=0$ · <b>Koordinatenform</b> $n_1x_1+n_2x_2+n_3x_3=d$ mit $\\vec n=\\vec u\\times\\vec v$, $d=\\vec n\\cdot\\vec A$.
<h3>Spurpunkte</h3>Zwei Koordinaten 0 setzen.
<h3>Gerade & Ebene</h3>$\\vec n\\cdot\\vec r\\neq0$ → Schnittpunkt (g einsetzen). $=0$ → parallel oder liegt drin (Punktprobe).
<h3>Pyramide / Spat</h3>$V_{\\text{Pyr}}=\\frac16|(\\vec{AB}\\times\\vec{AC})\\cdot\\vec{AS}|$ (Dreiecksgrundfläche), $V_{\\text{Spat}}=|(\\vec a\\times\\vec b)\\cdot\\vec c|$.<h3>Ebene parallel zu einer Achse</h3>Achsenrichtung (z.B. $\\vec e_1$) ist ein Spannvektor ⇒ $\\vec n=\\vec{PQ}\\times\\vec e_1$.
<h3>Zwei Ebenen</h3>Schnittgerade hat Richtung $\\vec n_1\\times\\vec n_2$. Beispiel: $y+z=4$ und $x+y+2z=4$ ⇒ LGS mit Parameter $z=t$ lösen.`},
 {id:'abs',emo:'📏',name:'Abstände',gens:['abstPE','abstPG','abstWS'],karten:[['Was gilt für die Verbindung der Lotfußpunkte zweier windschiefer Geraden?','$\\vec{L_1L_2}$ steht senkrecht auf beiden Richtungsvektoren.']],formeln:FS([`Punkt – Ebene (Hesse)`,`$d=\\dfrac{|n_1p_1+n_2p_2+n_3p_3-d_E|}{|\\vec n|}$ für $E:\\ n_1x_1+n_2x_2+n_3x_3=d_E$`],[`Punkt $Q$ – Gerade $\\vec P+t\\vec r$`,`$d=\\dfrac{|(\\vec Q-\\vec P)\\times\\vec r|}{|\\vec r|}$`],[`Lotfußpunkt $F$`,`$(\\vec F-\\vec Q)\\cdot\\vec r=0$, dann $d=|\\vec{FQ}|$`],[`windschiefe Geraden`,`$\\vec n=\\vec r_1\\times\\vec r_2,\\quad d=\\dfrac{|(\\vec P_2-\\vec P_1)\\cdot\\vec n|}{|\\vec n|}$`]),theory:`
<h3>Punkt – Ebene (Hesse)</h3>$d=\\dfrac{|n_1p_1+n_2p_2+n_3p_3-d|}{|\\vec n|}$
<h3>Punkt – Gerade</h3>Lotfußpunkt $F=\\vec P+t\\vec r$ mit $(\\vec F-\\vec Q)\\cdot\\vec r=0$, dann $d=|\\vec{FQ}|$. Oder $d=\\dfrac{|(\\vec Q-\\vec P)\\times\\vec r|}{|\\vec r|}$.
<h3>Windschiefe Geraden</h3>$\\vec n=\\vec r_1\\times\\vec r_2$, $d=\\dfrac{|(\\vec P_2-\\vec P_1)\\cdot\\vec n|}{|\\vec n|}$. Proxima $L_1,L_2$: $\\vec{L_1L_2}$ senkrecht zu beiden Richtungen.`},
 {id:'kom',emo:'🌀',name:'Komplexe Zahlen – Basics',gens:['kRechnen','kRechnen','kGauss','kGauss','kQuad'],karten:[['Was bedeuten $\\bar z$ und $i\\cdot z$ in der Gaußschen Zahlenebene?','$\\bar z$: Spiegelung an der reellen Achse · $i\\cdot z$: Drehung um 90°'],['Wie dividiert man zwei komplexe Zahlen?','Mit dem <b>Konjugierten des Nenners</b> erweitern – der Nenner wird reell ($|z_2|^2$).'],['Lösungen von $z^2-6z+13=0$?','$z=3\\pm2i$ (pq-Formel, $\\sqrt{-4}=2i$)']],formeln:FS([`Imaginäre Einheit`,`$i^2=-1,\\ i^3=-i,\\ i^4=1$`],[`Konjugiert`,`$\\bar z=a-bi$`],[`Betrag`,`$|z|=\\sqrt{a^2+b^2},\\quad z\\bar z=|z|^2$`],[`Multiplikation`,`$(a+bi)(c+di)=(ac-bd)+(ad+bc)i$`],[`Division`,`$\\dfrac{z_1}{z_2}=\\dfrac{z_1\\,\\bar z_2}{|z_2|^2}$`],[`pq-Formel`,`$z=-\\tfrac p2\\pm\\sqrt{\\tfrac{p^2}4-q}$, negativ: $\\sqrt{-D}=i\\sqrt D$`]),theory:`
<h3>Definition</h3>$i^2=-1$, $z=a+bi$ mit Realteil $a$, Imaginärteil $b$. Konjugiert $\\bar z=a-bi$, $z\\bar z=a^2+b^2=|z|^2$.
<h3>Rechnen</h3>$+,-$: komponentenweise · $\\cdot$: ausmultiplizieren, $i^2=-1$ · $:$ mit dem Konjugierten des Nenners erweitern.
<h3>Gaußsche Zahlenebene</h3>Re nach rechts, Im nach oben. $\\bar z$ = Spiegelung an der x-Achse, $i\\cdot z$ = Drehung um 90°.
<h3>Quadratische Gleichungen</h3>pq-Formel; ist die Diskriminante negativ: $\\sqrt{-b^2}=bi$. Beispiel $z^2-6z+13=0\\Rightarrow z=3\\pm2i$. Bei komplexen Koeffizienten (z.B. $z^2-(1+i)z+i=0$) die Wurzel über die Polarform ziehen ⇒ $z\\in\\{1,i\\}$.`},
 {id:'pol',emo:'🎯',name:'Polarform, Wurzeln & Log',gens:['kPolar','kEuler','kWurzel','kWurzel','kLog'],karten:[['Wie viele Lösungen hat $z^n=w$ (mit $w\\neq0$)?','Genau $n$ – sie liegen als regelmäßiges n-Eck auf einem Kreis mit Radius $\\sqrt[n]{r}$.'],['Wann muss man beim Winkel $\\varphi=\\arctan\\frac ba$ noch $\\pi$ addieren?','Wenn der Realteil $a<0$ ist.'],['Lösungen von $z^4=1$?','$z\\in\\{1,\\,i,\\,-1,\\,-i\\}$']],formeln:FS([`Polarform`,`$z=r\\,e^{i\\varphi}=r(\\cos\\varphi+i\\sin\\varphi)$`],[`Betrag & Winkel`,`$r=\\sqrt{a^2+b^2},\\ \\varphi=\\arctan\\frac ba$ (+π falls $a<0$)`],[`zurück in $a+bi$`,`$a=r\\cos\\varphi,\\ b=r\\sin\\varphi$`],[`Multiplizieren / Dividieren`,`$z_1z_2=r_1r_2\\,e^{i(\\varphi_1+\\varphi_2)},\\ \\dfrac{z_1}{z_2}=\\dfrac{r_1}{r_2}e^{i(\\varphi_1-\\varphi_2)}$`],[`Potenz`,`$z^n=r^n\\,e^{in\\varphi}$`],[`n-te Wurzeln`,`$z_k=\\sqrt[n]{r}\\,e^{i\\left(\\frac{\\varphi}{n}+\\frac{2k\\pi}{n}\\right)},\\ k=0,\\dots,n-1$`],[`Logarithmus`,`$e^z=r\\,e^{i\\varphi}\\iff z=\\ln r+i(\\varphi+2k\\pi)$`]),theory:`
<h3>Polarform</h3>$z=r\\,e^{i\\varphi}=r(\\cos\\varphi+i\\sin\\varphi)$ mit $r=\\sqrt{a^2+b^2}$, $\\varphi=\\arctan\\frac ba$ <b>(+π bzw. +180°, falls $a<0$)</b>.<br>Multiplizieren: Beträge mal, Winkel plus. $|z^n|=|z|^n$.
<h3>n-te Wurzeln</h3>$z^n=r\\,e^{i\\varphi}\\iff z_k=\\sqrt[n]{r}\\;e^{i\\left(\\frac{\\varphi}{n}+\\frac{2k\\pi}{n}\\right)}$, $k=0,\\dots,n-1$ ⇒ genau $n$ Lösungen auf einem Kreis (regelmäßiges n-Eck).<br>Beispiel $z^4=1$: $z\\in\\{1,i,-1,-i\\}$. Beispiel $z^3=\\sqrt{32}-i\\sqrt{32}$: $r=8$, $\\varphi=-\\frac\\pi4$ ⇒ $z_k=2e^{i(-\\frac{\\pi}{12}+\\frac23k\\pi)}$.
<h3>Logarithmus</h3>$e^z=r\\,e^{i\\varphi}\\iff z=\\ln r+i(\\varphi+2k\\pi)$, weil $e^{2k\\pi i}=1$ ($e^z$ ist $2\\pi i$-periodisch).<br>Beispiel $e^z=-\\sqrt{32}-i\\sqrt{32}$: $r=8,\\ \\varphi=\\frac{5\\pi}4$ ⇒ $z=\\ln8+i(\\frac{5\\pi}{4}+2k\\pi)$.`},
 {id:'poly',emo:'➗',name:'Polynomdivision & Restsatz',gens:['rest','polydiv','teilbar'],karten:[['Wie funktioniert das Horner-Schema?','Koeffizienten hinschreiben, ersten runterholen, mal $x_0$, zur nächsten Spalte addieren, … – die letzte Zahl ist der Rest.'],['$x^2:(x-2)=\\,?$','$x+2$ Rest $4$']],formeln:FS([`Division mit Rest`,`$p(x)=(x-x_0)\\cdot q(x)+r$`],[`Restsatz`,`$r=p(x_0)$`],[`Teilbarkeit`,`$(x-x_0)\\mid p(x)\\iff p(x_0)=0$`]),theory:`
<h3>Division mit Rest</h3>$p(x)=(x-x_0)\\cdot q(x)+r$. Beispiel $x^2:(x-2)=x+2$ Rest $4$.
<h3>Restsatz</h3>Setzt man $x=x_0$ ein, verschwindet $(x_0-x_0)q(x_0)$ ⇒ $\\boxed{r=p(x_0)}$.
<h3>Teilbarkeit</h3>$p(x)$ ist durch $(x-x_0)$ teilbar $\\iff p(x_0)=0$ ($x_0$ ist Nullstelle).
<h3>Horner-Schema</h3>Koeffizienten hinschreiben, ersten runterholen, mal $x_0$, zur nächsten Spalte addieren, … letzte Zahl = Rest.`},
];

// ---------- Probeklausur (HM1, 2014, Wiederholungsklausur) ----------
const PK=[
 {t:'Aufgabe 2: Vektoren',topic:'ebe',items:[
  ['Abstand von $P(1|-1|0)$ zur Ebene $E:\;x_1-8x_2+4x_3=0$.','HNF: $|\\vec n|=\\sqrt{1+64+16}=9$.$$d=\\frac{|1-8\\cdot(-1)+4\\cdot0-0|}{9}=\\frac99=1$$'],
  ['Pyramide mit Grundfläche $A(1|1|0),B(2|3|0),C(3|2|1)$ und Spitze $S(4|4|2)$: Volumen?','$\\vec{AB}=\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix},\\vec{AC}=\\begin{pmatrix}2\\\\1\\\\1\\end{pmatrix},\\vec{AS}=\\begin{pmatrix}3\\\\3\\\\2\\end{pmatrix}$, $\\vec{AB}\\times\\vec{AC}=\\begin{pmatrix}2\\\\-1\\\\-3\\end{pmatrix}$, $\\cdot\\vec{AS}=6-3-6=-3$$$V=\\tfrac16|-3|=\\tfrac12$$'],
  ['Gerade $g$ durch $A(1|1|3)$, $B(7|5|3)$; Parallele durch $C(1|2|3)$; in welcher Ebene liegen A, B, C?','$g:\\vec x=\\begin{pmatrix}1\\\\1\\\\3\\end{pmatrix}+t\\begin{pmatrix}6\\\\4\\\\0\\end{pmatrix}$, Parallele $h:\\vec x=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}+t\\begin{pmatrix}6\\\\4\\\\0\\end{pmatrix}$.<br>Alle drei Punkte haben $x_3=3$ ⇒ Ebene $E:\;x_3=3$.'],
  ['Damm (parallel zur $x_1$-Achse), $A(0|-6|0)$, $D(0|-4|3)$: Koordinatengleichung der linken Böschung.','Spannvektoren $\\vec{AD}=\\begin{pmatrix}0\\\\2\\\\3\\end{pmatrix}$ und $\\vec e_1=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$: $\\vec n=\\vec{AD}\\times\\vec e_1=\\begin{pmatrix}0\\\\3\\\\-2\\end{pmatrix}$. Mit A: $d=3\\cdot(-6)=-18$$$E:\;3x_2-2x_3=-18$$']]},
 {t:'Aufgabe 3b: LGS',topic:'lgs',items:[
  ['Löse $A\\vec x=\\vec b$ mit $A=\\begin{pmatrix}0&2&-2&4\\\\0&0&1&0\\\\0&0&-2&1\\end{pmatrix}$, $\\vec b=\\begin{pmatrix}5\\\\0\\\\4\\end{pmatrix}$.','Zeile 2: $x_3=0$. Zeile 3: $-2\\cdot0+x_4=4\\Rightarrow x_4=4$. Zeile 1: $2x_2-0+16=5\\Rightarrow x_2=-\\frac{11}{2}$. $x_1$ kommt nicht vor ⇒ frei:$$L=\\left\\{\\left(t\\,\\middle|\\,-\\tfrac{11}{2}\\,\\middle|\\,0\\,\\middle|\\,4\\right)\;\\middle|\;t\\in\\mathbb R\\right\\}$$<span class="mut">(In der handschriftlichen Lösung steht fälschlich $5\\frac12$ – $2x_2=5-16=-11$.)</span>']]},
 {t:'Aufgabe 5: Komplexe Zahlen',topic:'pol',items:[
  ['$z=4\\sqrt2-4i\\sqrt2$ in Polarkoordinaten.','$r=\\sqrt{32+32}=8$, $\\varphi=\\arctan(-1)=-\\frac\\pi4$ (Realteil $>0$, also keine Korrektur) ⇒ $z=8e^{-i\\pi/4}$'],
  ['Alle $z$ mit $z^3=4\\sqrt2-4i\\sqrt2$.','$z_k=\\sqrt[3]8\\,e^{i\\left(-\\frac{\\pi}{12}+\\frac{2k\\pi}{3}\\right)}$, $k=0,1,2$:$$z_0=2e^{-i\\pi/12},\\quad z_1=2e^{i\\,7\\pi/12},\\quad z_2=2e^{i\\,15\\pi/12}=2e^{i\\,5\\pi/4}=-\\sqrt2-i\\sqrt2$$'+rootsSvg(2,[-15,105,225])],
  ['$\\dfrac{1}{4\\sqrt2-4i\\sqrt2}$ in der Form $a+ib$.','Mit dem Konjugierten erweitern, Nenner $=|z|^2=64$:$$\\frac{4\\sqrt2+4i\\sqrt2}{64}=\\frac{\\sqrt2}{16}+i\\frac{\\sqrt2}{16}$$'],
  ['Löse $\\begin{pmatrix}i&2\\\\2&i\\end{pmatrix}\\vec x=\\lambda\\vec x$ für $\\lambda=-5$.','Ausgeschrieben: $ix_1+2x_2=-5x_1$ und $2x_1+ix_2=-5x_2$, also$$(5+i)x_1+2x_2=0,\\qquad 2x_1+(5+i)x_2=0$$Aus I: $x_2=-\\frac{5+i}{2}x_1$. In II: $\\left(2-\\frac{(5+i)^2}{2}\\right)x_1=\\frac{4-(24+10i)}{2}x_1=(-10-5i)\\,x_1=0$.<br>Da $-10-5i\\neq0$: $x_1=0$ und damit $x_2=0$ ⇒ nur die triviale Lösung $\\vec x=\\vec0$.']]}];
function klausur(){cur=null;const P=S.pk||{};let html=PK.map((a,ai)=>`<div class="card" style="margin-bottom:1rem"><h3 style="margin-top:0">${a.t} <span class="mut">(${a.items.length*5} P)</span></h3>${a.items.map(([q,s],i)=>{const k=ai+'-'+i;return`<div class="pkq"><b>${'abcd'[i]})</b> ${q}<details><summary>Lösung zeigen</summary><div class="sol">${s}</div></details><div class="row mut">Selbstbewertung: ${[[5,'✓ richtig'],[2.5,'½ halb'],[0,'✗ falsch']].map(([v,l])=>`<button class="sec pkb${P[k]===v?' sel':''}" onclick="pkRate('${k}',${v})">${l}</button>`).join('')}</div></div>`}).join('')}<div class="row"><button class="sec" onclick="start('${a.topic}')">Ähnliche Aufgaben üben</button></div></div>`).join('');
 const pts=Object.values(P).reduce((x,y)=>x+y,0);
 show(`<div class="card" style="margin-bottom:1rem"><h2 style="margin-top:0">📝 Probeklausur HM1 (2014)</h2>Erst selbst auf Papier rechnen, dann Lösung aufklappen und ehrlich bewerten. Nur die Aufgaben zu euren Themen (Vektoren, LGS, komplexe Zahlen) – Differenzialrechnung, Matrizen und Funktionen sind weggelassen.<p><b>Punkte: ${pts} / ${PK.reduce((n,a)=>n+a.items.length*5,0)}</b> <button class="sec" onclick="S.pk={};save();klausur()">zurücksetzen</button></p><span class="mut">Hilfsmittel in der echten Klausur: Papula-Formelsammlung, nicht programmierbarer Taschenrechner, 4 handgeschriebene DIN-A4-Blätter.</span></div>${html}<div class="row"><button onclick="home()">Zurück</button></div>`)}
function pkRate(k,v){S.pk=S.pk||{};S.pk[k]=v;save();const y=scrollY;klausur();scrollTo(0,y)}

SUBJ.mathe={emo:'🧮',name:'Mathe',desc:'LGS, Vektoren, Ebenen, Abstände, komplexe Zahlen, Polynome',topics:()=>TOPICS,
  get card(){return`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">📝 Probeklausur HM1</h3>Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: <b>${Object.values(S.pk||{}).reduce((x,y)=>x+y,0)} P</b><div class="row"><button onclick="klausur()">Zur Probeklausur</button></div></div>`},
  hint:'Eingaben: Dezimalzahlen mit Komma oder Punkt, Brüche (3/4), Wurzeln (sqrt(2) oder √2), π als pi.'};

// ---------- Erklärungen: wie man die Aufgaben eines Themas löst und warum ----------
Object.entries({
lgs:`
<h3>🎯 Worum geht's – und wozu?</h3>Ein lineares Gleichungssystem (LGS) sind mehrere Gleichungen, die <b>gleichzeitig</b> gelten sollen. Gesucht sind die Zahlen, die alle Gleichungen auf einmal erfüllen. Du brauchst das ständig: für Schnittpunkte von Geraden, für Ebenengleichungen und um Funktionen durch gegebene Punkte zu legen.
<h3>🛠️ Aufgabe „Löse das LGS“ – Gauß-Verfahren</h3><ol>
<li>Gleichungen untereinander schreiben (I, II, III).</li>
<li>Mit Gleichung I die Variable $x$ aus II und III <b>herauswerfen</b>: passendes Vielfaches von I abziehen.</li>
<li>Mit der neuen II die Variable $y$ aus III herauswerfen → <b>Stufenform</b> (unten steht nur noch eine Unbekannte).</li>
<li>Von unten nach oben <b>rückwärts einsetzen</b>.</li>
<li><b>Probe</b> in einer ursprünglichen Gleichung.</li></ol>
<b>Warum darf man das?</b> Wer alle alten Gleichungen erfüllt, erfüllt auch ihre Summe oder Differenz – und umgekehrt. Die Lösungsmenge bleibt also gleich, die Gleichungen werden nur einfacher.
<h4>✍️ Beispiel</h4>$$\\begin{aligned}x+y+z&=6\;\\text{(I)}\\\\2x+y-z&=1\;\\text{(II)}\\\\x-y+z&=2\;\\text{(III)}\\end{aligned}$$
II − 2·I: $-y-3z=-11$ · III − I: $-2y=-4\\Rightarrow y=2$. Einsetzen: $-2-3z=-11\\Rightarrow z=3$. Aus I: $x=6-2-3=1$. Probe in II: $2+2-3=1$ ✓
<h3>🛠️ Aufgabe „Wie viele Lösungen?“</h3>Schau dir die Stufenform Zeile für Zeile an:<ul>
<li>Eine Zeile $0\;0\;0\\,|\\,5$ heißt $0=5$ → <b>Widerspruch, keine Lösung</b> (keine Zahl macht $0$ zu $5$).</li>
<li>Eine Nullzeile $0\;0\;0\\,|\\,0$ heißt $0=0$ → sagt nichts aus. Dann gibt es weniger echte Gleichungen als Unbekannte → eine Unbekannte bleibt <b>frei wählbar</b> (Parameter $t$) → <b>unendlich viele</b> Lösungen.</li>
<li>Sonst: jede Unbekannte ist festgelegt → <b>genau eine</b> Lösung.</li></ul>
<h3>🛠️ Aufgabe „Parabel durch drei Punkte“ (Interpolation)</h3>${BILD.lgs_parabel}Gesucht sind $a,b,c$ in $f(x)=ax^2+bx+c$. Jeder Punkt $(x|y)$ liefert eine Gleichung $a\\,x^2+b\\,x+c=y$ → drei Punkte, drei Gleichungen, drei Unbekannte → Gauß.
<h4>✍️ Beispiel</h4>$P(0|1),Q(1|2),R(2|5)$: $c=1$, $a+b+c=2$, $4a+2b+c=5$. Mit $c=1$: $a+b=1$ und $4a+2b=4$ → $2a+b=2$ → $a=1,\\ b=0$. Also $f(x)=x^2+1$.<br>Tipp: Ein Punkt mit $x=0$ liefert sofort $c$.
<h3>⚠️ Typische Fehler</h3><ul><li>Beim Abziehen die <b>rechte Seite</b> vergessen oder Vorzeichen falsch („minus minus“).</li><li>Nur die Variable eliminieren, aber die anderen Spalten nicht mitrechnen.</li><li>Keine Probe gemacht – sie kostet 20 Sekunden und findet fast jeden Rechenfehler.</li></ul>`,

vek:`
<h3>🎯 Worum geht's – und wozu?</h3>Ein Vektor ist eine <b>Verschiebung</b>: „so weit nach rechts, so weit nach hinten, so weit nach oben“. Damit beschreibst du Punkte, Strecken und Geraden im Raum. Fast alle späteren Themen (Ebenen, Abstände) bauen darauf auf.
<h3>🛠️ Verbindungsvektor und Länge</h3>${BILD.vek_ab}$\\vec{AB}=\\vec B-\\vec A$ – <b>„Spitze minus Fuß“</b>. Warum? Du willst wissen, wie man von A nach B kommt: Ziel minus Start.<br>Länge = Satz des Pythagoras im Raum: $|\\vec v|=\\sqrt{v_1^2+v_2^2+v_3^2}$.
<h4>✍️ Beispiel</h4>$A(1|2|3)$, $B(4|6|3)$: $\\vec{AB}=\\begin{pmatrix}3\\\\4\\\\0\\end{pmatrix}$, $|\\vec{AB}|=\\sqrt{9+16+0}=5$.
<h3>🛠️ Mittelpunkt und Schwerpunkt</h3>Einfach <b>Mittelwert</b> der Koordinaten bilden: Mittelpunkt = Summe von 2 Punkten durch 2, Schwerpunkt eines Dreiecks = Summe der 3 Ecken durch 3.<br>Beispiel: Mitte von $A(1|2|3)$ und $B(4|6|3)$ ist $M(2{,}5|4|3)$.
<h3>🛠️ Punktprobe: Liegt Q auf der Geraden?</h3><ol><li>Punkt mit der Geraden gleichsetzen: $\\vec Q=\\vec P+t\\,\\vec r$.</li><li>Jede Zeile nach $t$ auflösen.</li><li>Kommt <b>überall dasselbe</b> $t$ heraus → Punkt liegt drauf. Sonst nicht.</li></ol>
Warum? Jeder Punkt der Geraden entsteht durch <b>einen</b> Wert von $t$ – und der muss in allen drei Koordinaten gleichzeitig passen.<br>Beispiel: $g:\\vec x=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+t\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$, $Q(5|2|0)$: $1+2t=5$, $t=2$, $2-t=0$ → jedes Mal $t=2$ ✓ Q liegt auf g.
<h3>🛠️ Lage zweier Geraden – immer in dieser Reihenfolge</h3>${BILD.vek_lage}<ol>
<li><b>Sind die Richtungsvektoren Vielfache</b> voneinander ($\\vec r_1=k\\cdot\\vec r_2$)? Dann zeigen beide Geraden in dieselbe Richtung.<ul><li>Stützpunkt von h liegt auf g (Punktprobe) → <b>identisch</b></li><li>sonst → <b>echt parallel</b></li></ul></li>
<li><b>Nicht parallel:</b> Geraden gleichsetzen (mit <b>verschiedenen</b> Parametern $t$ und $s$!). Das gibt 3 Gleichungen mit 2 Unbekannten: Löse zwei davon, prüfe mit der dritten.<ul><li>dritte Gleichung passt → <b>schneidend</b> (Schnittpunkt: $t$ in g einsetzen)</li><li>passt nicht → <b>windschief</b></li></ul></li></ol>
Warum gibt es „windschief“? In der Ebene schneiden sich nicht-parallele Geraden immer. Im Raum können sie aber aneinander <b>vorbeilaufen</b> – wie eine Straße und eine Brücke darüber.
<h3>⚠️ Typische Fehler</h3><ul><li>„Fuß minus Spitze“ gerechnet → Vektor zeigt in die falsche Richtung.</li><li>Beim Gleichsetzen beide Parameter $t$ genannt – dann rechnest du Unsinn.</li><li>Nur zwei der drei Gleichungen geprüft und „schneidend“ gesagt, obwohl sie windschief sind.</li></ul>`,

skal:`
<h3>🎯 Worum geht's – und wozu?</h3>Das Skalarprodukt verrechnet zwei Vektoren zu <b>einer Zahl</b>. Diese Zahl verrät, wie sehr die Vektoren in dieselbe Richtung zeigen. Damit berechnest du <b>Winkel</b> und prüfst, ob etwas <b>senkrecht</b> steht – das brauchst du später für Normalenvektoren von Ebenen.
<h3>🛠️ Skalarprodukt berechnen</h3>Komponenten paarweise multiplizieren und alles addieren: $\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3$.<br>Beispiel: $\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}\\cdot\\begin{pmatrix}2\\\\-1\\\\2\\end{pmatrix}=2-2+4=4$.<br>Vorzeichen deuten: <b>positiv</b> → spitzer Winkel, <b>null</b> → rechter Winkel, <b>negativ</b> → stumpfer Winkel.
<h3>🛠️ Winkel zwischen zwei Vektoren</h3>${BILD.skal_vorz}<ol><li>Skalarprodukt berechnen.</li><li>Beide Längen berechnen.</li><li>$\\cos\\alpha=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}$, dann $\\alpha=\\cos^{-1}(\\dots)$ – Taschenrechner auf <b>DEG</b>.</li></ol>
Warum? Es gilt auch $\\vec a\\cdot\\vec b=|\\vec a|\\,|\\vec b|\\cos\\alpha$. Teilt man durch die Längen, bleibt nur noch der Kosinus des Winkels übrig.<br>Beispiel von oben: $|\\vec a|=\\sqrt{1+4+4}=3$, $|\\vec b|=\\sqrt{4+1+4}=3$ → $\\cos\\alpha=\\frac49$ → $\\alpha\\approx63{,}61°$.
<h3>🛠️ Parameter so bestimmen, dass Vektoren senkrecht sind</h3>Senkrecht heißt $\\cos90°=0$, also <b>Skalarprodukt = 0</b>. Skalarprodukt mit der Unbekannten aufschreiben, gleich null setzen, nach ihr auflösen.<br>Beispiel: $\\begin{pmatrix}2\\\\1\\\\3\\end{pmatrix}\\cdot\\begin{pmatrix}a\\\\4\\\\-2\\end{pmatrix}=2a+4-6=0\\Rightarrow a=1$.
<h3>⚠️ Typische Fehler</h3><ul><li>Taschenrechner im Bogenmaß (RAD) → Winkel wie 1,11 statt 63,6°.</li><li>Wurzel bei der Länge vergessen.</li><li>Innenwinkel im Dreieck bei A: Vektoren müssen <b>beide von A weg</b> zeigen ($\\vec{AB}$ und $\\vec{AC}$), sonst bekommst du den Außenwinkel.</li></ul>`,

ebe:`
<h3>🎯 Worum geht's – und wozu?</h3>Eine Ebene ist eine unendlich große, flache Fläche im Raum (Dach, Böschung, Wand). Am bequemsten rechnet man mit der <b>Koordinatenform</b> $n_1x_1+n_2x_2+n_3x_3=d$. Dafür braucht man einen <b>Normalenvektor</b> $\\vec n$, der senkrecht auf der Ebene steht – und den liefert das <b>Vektorprodukt</b>.
<h3>🛠️ Vektorprodukt berechnen</h3>$$\\vec a\\times\\vec b=\\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}$$Merkhilfe: Für die 1. Zeile Zeile 1 abdecken und „über Kreuz“ rechnen (2·3 − 3·2); für die 2. Zeile mit 3 und 1, für die 3. mit 1 und 2.<br><b>Probe:</b> Das Ergebnis muss mit $\\vec a$ und $\\vec b$ Skalarprodukt 0 ergeben – denn es steht ja auf beiden senkrecht.
<h4>✍️ Beispiel</h4>$\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix}\\times\\begin{pmatrix}2\\\\1\\\\1\\end{pmatrix}=\\begin{pmatrix}2\\cdot1-0\\cdot1\\\\0\\cdot2-1\\cdot1\\\\1\\cdot1-2\\cdot2\\end{pmatrix}=\\begin{pmatrix}2\\\\-1\\\\-3\\end{pmatrix}$. Probe: $2-2+0=0$ ✓, $4-1-3=0$ ✓
<h3>🛠️ Ebene durch drei Punkte → Koordinatenform</h3>${BILD.ebe_normale}<ol><li>Zwei Spannvektoren: $\\vec u=\\vec{AB}$, $\\vec v=\\vec{AC}$.</li><li>$\\vec n=\\vec u\\times\\vec v$.</li><li>$d$ berechnen, indem du einen Punkt einsetzt: $d=\\vec n\\cdot\\vec A$.</li><li>Probe mit B und C.</li></ol>
Beispiel: $A(1|1|0),B(2|3|0),C(3|2|1)$: $\\vec u=\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix}$, $\\vec v=\\begin{pmatrix}2\\\\1\\\\1\\end{pmatrix}$, $\\vec n=\\begin{pmatrix}2\\\\-1\\\\-3\\end{pmatrix}$, $d=2-1-0=1$ → $E:\\ 2x_1-x_2-3x_3=1$. Probe C: $6-2-3=1$ ✓
<h3>🛠️ Spurpunkte</h3>Ein Spurpunkt liegt auf einer Koordinatenachse, dort sind die <b>anderen beiden Koordinaten 0</b>. Also zwei Koordinaten null setzen und die dritte ausrechnen.<br>$2x_1-x_2-3x_3=6$: $S_1(3|0|0)$, $S_2(0|-6|0)$, $S_3(0|0|-2)$.
<h3>🛠️ Lage Gerade – Ebene</h3>${BILD.ebe_lage}Gerade zeilenweise in die Koordinatenform einsetzen und nach $t$ auflösen:<ul><li>eindeutiges $t$ → <b>Schnittpunkt</b> (t in die Gerade einsetzen)</li><li>$t$ fällt weg und es bleibt etwas Falsches ($0=5$) → <b>parallel</b></li><li>$t$ fällt weg und es bleibt etwas Wahres ($0=0$) → Gerade <b>liegt in</b> der Ebene</li></ul>
Schnelltest vorab: $\\vec n\\cdot\\vec r=0$ heißt, die Richtung der Geraden steht senkrecht auf $\\vec n$ – also läuft sie parallel zur Ebene.
<h3>🛠️ Schnittgerade zweier Ebenen</h3>Die Schnittgerade liegt in beiden Ebenen, steht also auf <b>beiden</b> Normalenvektoren senkrecht → Richtung $\\vec n_1\\times\\vec n_2$.
<h3>🛠️ Pyramidenvolumen</h3>$V=\\frac16|(\\vec{AB}\\times\\vec{AC})\\cdot\\vec{AS}|$. Warum $\\frac16$? $|(\\vec a\\times\\vec b)\\cdot\\vec c|$ ist das Volumen eines schiefen Quaders (Spat). Ein Dreieck ist die Hälfte des Parallelogramms, eine Pyramide ein Drittel des Prismas: $\\frac12\\cdot\\frac13=\\frac16$.
<h3>🛠️ Ebene parallel zu einer Achse</h3>Wenn die Ebene parallel zur $x_1$-Achse verläuft, kann man in Achsenrichtung beliebig weit gehen → $\\vec e_1=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$ ist ein Spannvektor. Also $\\vec n=\\vec{PQ}\\times\\vec e_1$, dann wie oben $d$ bestimmen.
<h3>⚠️ Typische Fehler</h3><ul><li>Mittlere Komponente des Vektorprodukts: $a_3b_1-a_1b_3$ (nicht umgekehrt!).</li><li>Probe mit dem Skalarprodukt vergessen.</li><li>Bei Spurpunkten durch einen Koeffizienten 0 teilen: Fehlt z. B. $x_3$ in der Gleichung, gibt es keinen Spurpunkt auf der $x_3$-Achse.</li></ul>`,

abs:`
<h3>🎯 Worum geht's – und wozu?</h3>Abstand heißt immer: <b>kürzeste</b> Entfernung – und die kürzeste Strecke steht immer <b>senkrecht</b> auf dem Objekt. Deshalb tauchen hier Normalenvektor, Skalarprodukt und Vektorprodukt wieder auf.
<h3>🛠️ Punkt – Ebene (Hesse-Formel)</h3>${BILD.abs_pe}<ol><li>Ebene in Koordinatenform $n_1x_1+n_2x_2+n_3x_3=d$.</li><li>Punkt in die <b>linke</b> Seite einsetzen und $d$ abziehen.</li><li>Betrag nehmen und durch $|\\vec n|$ teilen.</li></ol>
Warum? Setzt man einen Punkt ein, kommt 0 heraus, wenn er in der Ebene liegt – sonst etwas, das proportional zu seinem Abstand ist. Teilen durch $|\\vec n|$ macht daraus genau den Abstand.
<h4>✍️ Beispiel (Probeklausur)</h4>$P(1|-1|0)$, $E:\\ x_1-8x_2+4x_3=0$: $|\\vec n|=\\sqrt{1+64+16}=9$, $d=\\frac{|1+8+0-0|}{9}=1$.
<h3>🛠️ Punkt – Gerade</h3>${BILD.abs_pg}<b>Weg 1 (Formel):</b> $d=\\dfrac{|(\\vec Q-\\vec P)\\times\\vec r|}{|\\vec r|}$ – die Länge des Vektorprodukts ist eine Parallelogrammfläche, geteilt durch die Grundseite $|\\vec r|$ bleibt die Höhe = Abstand.<br><b>Weg 2 (Lotfußpunkt):</b> allgemeiner Geradenpunkt $F=\\vec P+t\\vec r$; die Verbindung $\\vec{FQ}$ muss senkrecht zu $\\vec r$ sein → $(\\vec Q-\\vec F)\\cdot\\vec r=0$ nach $t$ auflösen; Abstand $=|\\vec{FQ}|$.
<h4>✍️ Beispiel</h4>Gerade = $x_1$-Achse ($\\vec P=\\vec 0$, $\\vec r=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$), $Q(0|3|4)$: $\\vec Q\\times\\vec r=\\begin{pmatrix}0\\\\4\\\\-3\\end{pmatrix}$, Länge 5, $|\\vec r|=1$ → $d=5$.
<h3>🛠️ Windschiefe Geraden</h3>${BILD.abs_ws}<ol><li>$\\vec n=\\vec r_1\\times\\vec r_2$ steht auf beiden Geraden senkrecht.</li><li>Verbindung zweier beliebiger Punkte $\\vec P_2-\\vec P_1$ auf diese Richtung projizieren: $d=\\dfrac{|(\\vec P_2-\\vec P_1)\\cdot\\vec n|}{|\\vec n|}$.</li></ol>
Bild dazu: Man legt durch die eine Gerade eine Ebene parallel zur anderen – dann ist es wieder „Punkt – Ebene“.<br>Beispiel: $g$ = $x_1$-Achse, $h:\\vec x=\\begin{pmatrix}0\\\\0\\\\3\\end{pmatrix}+s\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$: $\\vec n=\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$, $d=|3|/1=3$.
<h3>⚠️ Typische Fehler</h3><ul><li>Betrag vergessen → negativer Abstand.</li><li>Nicht durch $|\\vec n|$ geteilt.</li><li>Das $d$ der Ebenengleichung mit dem gesuchten Abstand $d$ verwechselt.</li></ul>`,

kom:`
<h3>🎯 Worum geht's – und wozu?</h3>Bei $x^2=-1$ gibt es keine reelle Lösung. Man erfindet deshalb eine neue Zahl $i$ mit $i^2=-1$. Damit hat <b>jede</b> quadratische Gleichung Lösungen. Eine komplexe Zahl $z=a+bi$ besteht aus Realteil $a$ und Imaginärteil $b$ – man kann sie als <b>Punkt in einer Ebene</b> zeichnen.
<h3>🛠️ Rechnen</h3><ul>
<li><b>Plus/Minus:</b> Realteile und Imaginärteile getrennt: $(3+2i)+(1-i)=4+i$.</li>
<li><b>Mal:</b> ausmultiplizieren wie Klammern, dann $i^2=-1$ ersetzen: $(3+2i)(1-i)=3-3i+2i-2i^2=3-i+2=5-i$.</li>
<li><b>Geteilt:</b> mit dem <b>Konjugierten des Nenners</b> erweitern. Warum? $(c+di)(c-di)=c^2+d^2$ ist reell – so verschwindet $i$ aus dem Nenner.<br>$\\dfrac{3+2i}{1-i}=\\dfrac{(3+2i)(1+i)}{(1-i)(1+i)}=\\dfrac{3+5i+2i^2}{2}=\\dfrac{1+5i}{2}=0{,}5+2{,}5i$</li></ul>
<h3>🛠️ Gaußsche Zahlenebene (Klick-Aufgaben)</h3>${BILD.kom_spiegel}Realteil nach <b>rechts</b>, Imaginärteil nach <b>oben</b>: $2-3i$ liegt bei 2 rechts, 3 runter.<ul><li>$\\bar z$ (konjugiert) = Spiegelung an der waagerechten Achse: Vorzeichen vor $i$ umdrehen.</li><li>$-z$ = Spiegelung am Ursprung: beide Vorzeichen umdrehen.</li><li>$i\\cdot z$ = Drehung um 90° gegen den Uhrzeigersinn: $i(2+i)=2i+i^2=-1+2i$.</li></ul>
Erst ausrechnen, dann klicken!
<h3>🛠️ Quadratische Gleichungen</h3>pq-Formel wie gewohnt: $z=-\\frac p2\\pm\\sqrt{\\frac{p^2}{4}-q}$. Ist der Ausdruck unter der Wurzel negativ: $\\sqrt{-4}=\\sqrt4\\cdot\\sqrt{-1}=2i$.
<h4>✍️ Beispiel</h4>$z^2-6z+13=0$: $p=-6,\\ q=13$ → $z=3\\pm\\sqrt{9-13}=3\\pm\\sqrt{-4}=3\\pm2i$. Die beiden Lösungen sind immer zueinander konjugiert.
<h3>⚠️ Typische Fehler</h3><ul><li>$i^2$ stehen lassen statt durch $-1$ ersetzen.</li><li>Bei der Division nur den Nenner, nicht den Zähler mit dem Konjugierten multipliziert.</li><li>Vorzeichen von $p$ in der pq-Formel: $-\\frac p2$ bei $p=-6$ ist $+3$.</li></ul>`,

pol:`
<h3>🎯 Worum geht's – und wozu?</h3>Statt „wie weit rechts, wie weit oben“ beschreibt die Polarform eine komplexe Zahl durch <b>Länge $r$</b> und <b>Winkel $\\varphi$</b> (gemessen von der positiven reellen Achse). Vorteil: Multiplizieren, Potenzieren und Wurzelziehen werden ganz einfach – <b>Längen multiplizieren, Winkel addieren</b>.
<h3>🛠️ $a+bi$ → Polarform</h3>${BILD.pol_form}<ol><li>$r=\\sqrt{a^2+b^2}$</li><li>$\\varphi=\\arctan\\frac ba$</li><li><b>Quadrant prüfen!</b> Ist $a<0$ (Punkt links), musst du $180°$ addieren – der Taschenrechner kennt nur die rechte Hälfte.</li></ol>
Beispiel $z=-2+2i$: $r=\\sqrt8\\approx2{,}83$, $\\arctan\\frac{2}{-2}=-45°$, aber $a<0$ → $\\varphi=-45°+180°=135°$. Kontrolle mit Skizze: links oben, passt.
<h3>🛠️ Polarform → $a+bi$</h3>$a=r\\cos\\varphi$, $b=r\\sin\\varphi$ (Euler: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$).<br>$2e^{i\\pi/3}=2(\\cos60°+i\\sin60°)=2\\left(\\tfrac12+i\\tfrac{\\sqrt3}{2}\\right)=1+i\\sqrt3$.
<h3>🛠️ n-te Wurzeln: $z^n=w$</h3>${BILD.pol_wurzeln}<ol><li>$w$ in Polarform: $r$, $\\varphi$.</li><li>Betrag aller Lösungen: $\\sqrt[n]{r}$.</li><li>Startwinkel $\\frac{\\varphi}{n}$, dann immer $\\frac{360°}{n}$ weiter: $\\varphi_k=\\frac{\\varphi}{n}+k\\cdot\\frac{360°}{n}$, $k=0,\\dots,n-1$.</li></ol>
<b>Warum mehrere Lösungen?</b> Der Winkel $\\varphi$ ist dasselbe wie $\\varphi+360°$, $\\varphi+720°$ … Beim Teilen durch $n$ ergeben diese aber verschiedene Winkel. Die $n$ Lösungen bilden ein regelmäßiges n-Eck.
<h4>✍️ Beispiel</h4>$z^3=8i$: $r=8$, $\\varphi=90°$ → Betrag $\\sqrt[3]8=2$, Winkel $30°,\\ 150°,\\ 270°$. Probe für $270°$: $z=-2i$, $(-2i)^3=-8i^3=8i$ ✓
<h3>🛠️ Logarithmus: $e^z=w$</h3>Mit $z=x+iy$ ist $e^z=e^x\\cdot e^{iy}$ – also ist $e^x$ der Betrag und $y$ der Winkel von $w$:$$z=\\ln r+i(\\varphi+2k\\pi)$$Beispiel $e^z=2i$: $r=2$, $\\varphi=\\frac\\pi2$ → $z=\\ln2+i\\frac\\pi2\\approx0{,}693+1{,}571i$ (für $k=0$). Hier im <b>Bogenmaß</b> rechnen!
<h3>⚠️ Typische Fehler</h3><ul><li>+180° bei negativem Realteil vergessen – häufigster Fehler überhaupt.</li><li>Grad und Bogenmaß gemischt.</li><li>Bei Wurzeln nur eine Lösung angegeben oder $360°$ nicht durch $n$ geteilt.</li></ul>`,

poly:`
<h3>🎯 Worum geht's – und wozu?</h3>Polynome kann man wie Zahlen <b>mit Rest teilen</b>. Das brauchst du, um Nullstellen abzuspalten (z. B. eine erratene Nullstelle aus einem Polynom 3. Grades herausziehen) und um schnell zu prüfen, ob $x_0$ eine Nullstelle ist.
<h3>🛠️ Polynomdivision mit dem Horner-Schema</h3>Für die Division durch $(x-x_0)$:<ol><li>Koeffizienten der Reihe nach hinschreiben – <b>fehlende Potenzen mit 0</b>.</li><li>Ersten Koeffizienten herunterholen.</li><li>Mit $x_0$ multiplizieren, unter den nächsten Koeffizienten schreiben, addieren.</li><li>Wiederholen. Die <b>letzte Zahl ist der Rest</b>, die anderen sind die Koeffizienten von $q(x)$.</li></ol>
<h4>✍️ Beispiel</h4>$(x^3-2x^2+3x-4):(x-2)$, also $x_0=2$:
<table class="h"><tr><td></td><td>1</td><td>−2</td><td>3</td><td>−4</td></tr><tr><td>+</td><td></td><td>2</td><td>0</td><td>6</td></tr><tr><td></td><td><b>1</b></td><td><b>0</b></td><td><b>3</b></td><td><b>2</b></td></tr></table>
→ $q(x)=x^2+0x+3$, Rest $2$. Probe: $(x-2)(x^2+3)+2=x^3-2x^2+3x-4$ ✓
<h3>🛠️ Restsatz: Rest ohne Division</h3>Es gilt $p(x)=(x-x_0)\\,q(x)+r$. Setzt du $x=x_0$ ein, wird die Klammer 0 und es bleibt $p(x_0)=r$. Also: <b>Rest = Funktionswert an der Stelle $x_0$</b>.<br>Beispiel: $p(2)=8-8+6-4=2$ → Rest 2 (wie oben).
<h3>🛠️ Teilbarkeit</h3>Ohne Rest teilbar heißt Rest 0 heißt $p(x_0)=0$ – also genau dann, wenn $x_0$ eine <b>Nullstelle</b> ist.
<h3>⚠️ Typische Fehler</h3><ul><li>Bei $(x+3)$ ist $x_0=-3$, nicht $+3$!</li><li>Fehlende Potenz (z. B. kein $x^2$) nicht als 0 eingetragen → alles verschoben.</li><li>Im Horner-Schema subtrahiert statt addiert.</li></ul>`,
}).forEach(([id,h])=>TOPICS.find(t=>t.id===id).lern=h);
