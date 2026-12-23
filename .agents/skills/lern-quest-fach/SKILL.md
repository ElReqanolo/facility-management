---
name: "lern-quest-fach"
description: "Baut ein neues Fach in die Lern-Quest-Seite (Repos ElReqanolo/facility-management und ElReqanolo/bwl-sportmanagement) ein und liefert NotebookLM-Quellen plus Prompts für Podcasts und Videos. Nutzen bei: neues Fach, Fach hinzufügen, Podcasts/Videos für ein Fach einbinden."
---

# Neues Fach in die Lern-Quest einbauen

`<MATERIAL>` = der Ordner mit Skripten, NotebookLM-Quellen, Podcasts und Videos, den Lukas nennt (beim ersten Mal fragen). Videos und Podcasts gehören nie in die Lernseite, sondern ins Medien-Repo des Semesters im Nachbarordner: `../semester-<N>-fm` (facility-management) bzw. `../semester-<N>-dlm` (bwl-sportmanagement), dort in `video/`, `podcast/nlm/`, `podcast/`. In der Lernseite wird nur `medien.js` ergänzt. Dateinamen nie ändern (XP hängen am Pfad). Details: `LERN-QUEST.md`, Abschnitt „Videos und Podcasts: ein Repo je Semester“.

Zwei Runden, weil Lukas die Medien selbst in NotebookLM erzeugt:

- **Runde 1 (sofort):** Fach-Datei bauen, NotebookLM-Quellen und Prompts erzeugen, Entwurfs-PR öffnen.
- **Runde 2 (wenn Lukas die Medien hochgeladen hat):** Podcasts und Videos verkleinern, einbinden, Selbsttest grün, PR auf „ready“.

Antworten immer auf Deutsch, kurz. Vorbild für alles ist das zuletzt gebaute Fach: `steuer.js` (Commit „Steuerlehre als neues Fach“) und `fm.js` (kleinstes Fach).

## 0. Vorab klären (nur fragen, was fehlt)

- **Fachname** und **Kürzel** (z. B. „Kostenrechnung“ → Fach-ID `kore`, Themen-Präfix `k_`). Fach-ID kurz, klein, ohne Umlaute. Themen-IDs müssen über **alle** Fächer eindeutig sein (bestehend: Mathe ohne Präfix wie `lgs`, BWL `b_`, Bau `bau_`, FM `f_`, Steuer `s_`).
- **Semester** 1–6 (Semester 2–6 sind bisher leer).
- **Lernmaterial**: Skript/Folien/Probeklausur aus dem Ordner, den der Nutzer nennt. Komplett lesen (z. B. mit pdftotext), Klausurrahmen notieren (Dauer, Punkte, Hilfsmittel, welche Kapitel).
- Themen: 8–12, in der Reihenfolge der Vorlesung, nur prüfungsrelevante Teile.

## 1. Fach-Datei `<fach>.js` anlegen

Aufbau exakt wie `fm.js` / `steuer.js`, in dieser Reihenfolge:

1. **Kopfkommentar** `// ===== <Fachname>: <Quelle> =====` und `// nutzt ri, pick, shuffle, de, eur, tn, mc, mcq, cls, KA, QB, G, SUBJ aus engine.js`. Gemeinsame Helfer gehören in `engine.js` (in facility-management und bwl-sportmanagement identisch, wird per engine-sync.yml abgeglichen), nie in eine Fach-Datei.
2. **Daten-Konstanten** (Listen, Zuordnungen, Tabellen) – Namen mit Fach-Präfix, damit sie nicht mit anderen Fächern kollidieren (alle Dateien teilen einen globalen Scope!).
3. **Fragenbank**: `Object.assign(QB,{<themen-id>:[[Frage, richtige Antwort, [3 falsche], Erklärung], …]})` – pro Thema 10–20 Fragen, falsche Antworten plausibel, gleich lang wie die richtige. Danach:
   `for(const k of [<alle themen-ids>])G['q_'+k]=()=>mcq(k);`
4. **Generatoren** `Object.assign(G,{…})`, Namen mit Fach-Präfix. Jeder liefert eines von:
   - Auswahl: `mc(frage, richtig, [falsche], lösungsweg)` oder Zuordnung `cls({Kategorie:[Beispiele]}, it=>frage)`
   - Rechnung: `{q, fields:[{l:'KaTeX-Label', a:zahl, tol?:toleranz}], sol}` – mit neuen Zahlen bei jedem Aufruf (`ri`, `pick`), Zahlen mit `de`/`eur`/`tn` formatieren, Lösungsweg Schritt für Schritt.
   Rechenaufgaben im Stil der Probeklausur sind das Wertvollste – für jedes Rechenschema aus der Klausur einen Generator.
5. **Themenliste** `const <FACH>_TOPICS=[{id, emo, name, gens:[…], theory:`…`, formeln?:FS([Name, Formel],…), karten?:[[vorne,hinten],…]}]`
   - `gens`: Generator-Namen, Wiederholung = Gewichtung (z. B. `['kRech','kRech','q_k_x','q_k_x']`). Jedes Thema braucht `q_<id>`, damit es Karteikarten gibt.
   - `theory` = **Spickzettel** (HTML, `<h3>`-Abschnitte, `<b>`, Tabellen `class="h"`, KaTeX `$…$`).
   - `formeln` nur bei Fächern mit Formeln (dann erscheint die Formelsammlung automatisch).
6. **Fach-Eintrag**: `SUBJ.<fach>={emo:'…',name:'…',short:'…',sem:<N>,desc:'…',topics:()=><FACH>_TOPICS};` – `sem` weglassen bei Semester 1.
7. **Erklärungen** am Dateiende wie in `fm.js`:
   ```js
   Object.entries({<id>:`<h3>🎯 Worum geht's – und wozu?</h3>… <h3>🛠️ <Aufgabentyp lösen></h3>… <h3>🧠 Fallen / Merksatz</h3>…`,
   }).forEach(([id,h])=><FACH>_TOPICS.find(t=>t.id===id).lern=h);
   ```
   Pro Aufgabentyp: Rezept in Schritten, ein durchgerechnetes Beispiel, typische Fehler. Ton: Du-Form, knapp, klausurnah. Wo Folien und Realität abweichen, gilt der Folienstand.

**Kein Extra-Code nötig für**: Boss-Kampf (zieht 10 Aufgaben aus allen Themen, Rekord unter `boss_<fach>`), XP/Level/Sterne/Joker, Karteikarten (entstehen aus `QB`, `formeln`, `karten`), ruhiges Listen-Design der Fach- und Startseite, Fokus-Timer, Menü. Das alles läuft über `SUBJ`.

## 2. In die Seite einhängen

- `index.html`: `<script src="<fach>.js"></script>` **nach** `steuer.js` und **vor** `medien.js`.
- `site.js`: in `hue:{…}` einen Farbton für das Fach ergänzen (0–360, deutlich anders als die vorhandenen: mathe 215, bwl 32, bau 12, fm 168, steuer 262).
- Nach jeder Änderung an Erklärung, Spickzettel oder Formeln zuerst `node tools/pdf.js` (baut die Lernzettel-PDFs).
- Nach jeder Änderung an einer `.js`- oder `.css`-Datei: `node tools/versionen.js` (setzt die `?v=`-Prüfsummen; `npm test` schlägt sonst fehl).
- `README.md`: Absatz **<Fachname>** (`<fach>.js`, Quelle, Klausurrahmen): Themen mit `·` getrennt – wie bei Steuerlehre. In „Aufbau“ die Dateiliste ergänzen.

## 3. Selbsttest anpassen (nur wenn `sem` ≠ 1)

`tools/selftest.js` geht davon aus, dass alle Fächer in Semester 1 stehen. Zwei Stellen auf `semN(1)` umstellen (keine Prüfung abschwächen):
- `$('sem1').querySelectorAll('.card.topic').length!==Object.keys(SUBJ).length` → `…!==semN(1)`
- Menü-Test `B.length!==Object.keys(SUBJ).length` → `B.length!==semN(1)`
Und einen Test ergänzen: Semester-Reiter `<N>` zeigt das neue Fach (`semTab(N)`, `$('sem'+N).querySelector('.card.topic')` existiert, dann `semTab(1)`).

## 4. Testen

```bash
npm test
```
Falls Playwright fehlt: einmal `npm install` und `npx playwright install chromium`. In Runde 1 sind nur diese Fehler erlaubt und erwartet: `Podcast fehlt: <id>` für die neuen Themen (der Test verlangt pro Thema eine Folge – die kommt in Runde 2). Alles andere (Generator kaputt, KaTeX-Fehler, NaN, doppelte ID, Erklärung fehlt, keine Karteikarten) beheben. Danach mit Playwright Screenshots von Startseite (Semester-Reiter), Fachseite, einer Übung und dem Boss-Kampf ansehen.

## 5. NotebookLM-Quellen erzeugen

Die Quellen entstehen **aus der fertigen Fach-Datei**, damit Seite und Podcasts dasselbe sagen. Dieses Skript nach `<TEMP>/nlm-quellen.js` schreiben (außerhalb des Repos, unter Windows `%TEMP%`):

```js
// NotebookLM-Quellen aus einer Fach-Datei: node nlm-quellen.js <repo> <fach-id> <Ordnername> <ziel> ["Klausurrahmen als Markdown"]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [repo,k,name,out,rahmen='']=process.argv.slice(2);
(async()=>{const b=await chromium.launch(),p=await b.newPage();
 await p.goto('file://'+path.resolve(repo)+'/index.html');await p.waitForFunction(()=>typeof SUBJ!=='undefined'&&window.renderMathInElement);
 const F=await p.evaluate(k=>{const f=SUBJ[k],md=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');
   d.querySelectorAll('.katex').forEach(e=>e.replaceWith(e.querySelector('annotation')?.textContent||e.textContent));
   d.querySelectorAll('table').forEach(t=>{const R=[...t.rows].map(r=>'| '+[...r.cells].map(c=>c.textContent.trim().replace(/\|/g,'/')).join(' | ')+' |');R.splice(1,0,R[0].replace(/[^|]+/g,' --- '));t.replaceWith('\n'+R.join('\n')+'\n')});
   let s=d.innerHTML.replace(/<h3[^>]*>(.*?)<\/h3>/g,'\n### $1\n').replace(/<li[^>]*>/g,'\n- ').replace(/<br\s*\/?>/g,'\n').replace(/<\/?(b|strong)>/g,'**')
     .replace(/<\/?(i|em)>/g,'*').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
   return s.replace(/\n{3,}/g,'\n\n').trim()};
  return{name:f.name,T:f.topics().map(t=>{const ex=[];for(const g of [...new Set(t.gens)].filter(x=>!x.startsWith('q_')).slice(0,2).map(x=>G[x]()))ex.push(md(g.q)+(g.choices?'\n\n**Antwort:** '+md(g.choices[g.correct]):'')+'\n\n**Lösung:** '+md(g.sol));
   return{id:t.id,name:t.name,lern:md(t.lern),theory:md(t.theory),formeln:md(t.formeln),ex,qb:(QB[t.id]||[]).map(([q,r,,e])=>`**Frage:** ${md(q)}\n\n**Antwort:** **${md(r)}**${e?'\n'+md(e):''}`)}})}},k);
 const n=F.T.length,doc=(t,i)=>[`# ${F.name} – ${t.name}`,`Quelldokument für die Klausurvorbereitung (Thema ${i+1} von ${n} im Fach ${F.name}). Inhalt nach den Vorlesungsfolien des Kurses. Wo Folien und aktuelle Rechtslage oder Praxis voneinander abweichen, zählt für die Klausur der Folienstand.`,
  rahmen&&`## Klausurrahmen ${F.name}\n\n${rahmen}`,`## Erklärung: worum es geht, Lösungswege, typische Fehler\n\n${t.lern}`,`## Spickzettel: das Wichtigste kompakt\n\n${t.theory}`,
  t.formeln&&`## Formelsammlung\n\n${t.formeln}`,t.ex.length&&`## Durchgerechnete Beispielaufgaben\n\n${t.ex.map((e,j)=>`### Beispiel ${j+1}\n\n${e}`).join('\n\n')}`,
  t.qb.length&&`## Prüfungsfragen mit Antworten\n\n${t.qb.map((q,j)=>q.replace('**Frage:**',`**Frage ${j+1}:**`)).join('\n\n')}`].filter(Boolean).join('\n\n')+'\n';
 const slug=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue').replace(/ß/g,'ss').replace(/&/g,'und').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');
 fs.mkdirSync(path.join(out,name),{recursive:true});const all=F.T.map(doc);
 F.T.forEach((t,i)=>fs.writeFileSync(path.join(out,name,String(i+1).padStart(2,'0')+'_'+slug(t.name)+'.md'),all[i]));
 fs.writeFileSync(path.join(out,name+'_alle_Themen.md'),all.join('\n\n---\n\n'));
 console.log(F.T.map((t,i)=>String(i+1).padStart(2,'0')+' '+t.id+' '+t.name).join('\n'));await b.close()})();
```

Aufruf (Ordnername = ausgeschriebener Fachname mit Unterstrichen, wie `Facility_Management`):
```bash
node <TEMP>/nlm-quellen.js . <fach> <Ordnername> <MATERIAL>/NotebookLM_Quellen/ "**90 Minuten · 90 Punkte · Hilfsmittel: …** – …"
```
Ergebnis: `NotebookLM_Quellen/<Ordnername>/01_<Thema>.md …` und `NotebookLM_Quellen/<Ordnername>_alle_Themen.md`. Die ausgegebene Liste (Nummer → Themen-ID) brauchst du in Runde 2. Stichprobe lesen: Abschnitte Klausurrahmen, Erklärung, Spickzettel, Beispielaufgaben, Prüfungsfragen müssen gefüllt sein. Danach `NotebookLM_Quellen/NotebookLM_Quellen.zip` neu packen (`cd <MATERIAL>/NotebookLM_Quellen && zip -qr NotebookLM_Quellen.zip . -x NotebookLM_Quellen.zip`).

## 6. Prompts für Audio- und Video-Übersichten

Datei `<MATERIAL>/NotebookLM_Quellen/<Ordnername>/PROMPTS.md` schreiben, pro Thema ein Block zum Kopieren, plus ein Block fürs ganze Fach. Vorlagen (in `<…>` die echten Inhalte aus Erklärung/Fallen des Themas einsetzen):

**Audio-Zusammenfassung pro Thema** (Quelle: nur `NN_<Thema>.md` anhaken · Format „Ausführlich“ · Sprache Deutsch):
> Konzentriere dich nur auf das Thema <Themenname> für die Klausur <Fachname> (<Klausurrahmen>). Erkläre zuerst, worum es geht und wozu man es braucht. Geh dann jeden Aufgabentyp durch: <Aufgabentypen>. Rechne <das Beispiel / die Beispielaufgabe> Schritt für Schritt vor. Nenne die typischen Fehler aus der Quelle: <Fallen>. Wo Folie und aktuelle Praxis abweichen, gilt die Folie. Ende mit drei Merksätzen.

**Audio fürs ganze Fach** (Quelle: `<Ordnername>_alle_Themen.md`):
> Gib einen Überblick über alle Themen der Klausur <Fachname> und wie sie zusammenhängen. Schwerpunkt: die gemeinsten Klausurfallen und die Rechenschemata, die sicher drankommen (<Liste>). Keine Paragraphen, Folienstand zählt.

**Video-Übersicht pro Thema** (Quelle wie oben · Format „Erklärvideo“):
> Erstelle ein Erklärvideo zu <Themenname> für Studierende kurz vor der Klausur. Zeige das Rezept als nummerierte Schritte, die wichtigsten Begriffe als Tabelle/Schema (<z. B. Zuordnung, Formel>) und rechne <Beispiel> vor. Letzte Folie: typische Fehler. Deutsch, 5–10 Minuten.

**Video fürs ganze Fach** (Quelle `…_alle_Themen.md`): „Klausur-Guide <Fachname>: alle Themen in 10 Minuten, je Thema das Wichtigste und eine Falle.“

Oben in `PROMPTS.md` die Ablage für Lukas erklären (Abschnitt 7) und den Satz: „Tipp: Pro Thema im Quellenbereich nur die eine Datei anhaken, sonst mischt NotebookLM die Themen.“

**Ende Runde 1:** Branch pushen, **Entwurfs-PR** öffnen (CI zeigt erwartet nur „Podcast fehlt“), dann Lukas in einer Nachricht kurz sagen: Fach ist drin (PR-Link), Quellen + `PROMPTS.md` liegen unter `NotebookLM_Quellen/<Ordnername>/` (anhängen), und wohin die fertigen Dateien kommen (Abschnitt 7). Thread offen lassen.

## 7. Ablage der fertigen Medien (für Lukas)

Kürzel-Ordner wie bisher (Podcast: `SL`, `bwl`, `Bau`, `FM` · Video: `SL`, `BWL`, `BK`, `FM`); für das neue Fach ein Kürzel festlegen und Lukas nennen:

- Podcasts: `<MATERIAL>/podcast/<Kürzel>/<NotebookLM-Titel>.m4a` + die Zuordnungsdatei `quellen-podcast-zuordnung.md` (in NotebookLM als Bericht erzeugen lassen: „Welche Quelle gehört zu welcher Audio-Zusammenfassung?“).
- Videos: `<MATERIAL>/videos/<Kürzel>/NN_<Titel>.mp4` – **NN = Themennummer** der Quelldatei; das Fach-Überblicksvideo als `00_<Titel>.mp4`.

## 8. Runde 2: Medien einbinden

1. **Zuordnen**: Podcasts über die Zuordnungsdatei auf Themen-IDs, Videos über die Nummer NN (Liste aus Schritt 5). Unklare Folgen (allgemeine Titel) → Fach-Podcast unter der Fach-ID. Thema ohne Folge → Lukas fragen, ob er sie nachliefert.
2. **Podcasts verkleinern** (Dateiname = Themen-ID, mehrere Folgen `<id>-1`, `<id>-2`; vorhandene Dateien nie umbenennen, der Speicherstand merkt gehörte Folgen über den Pfad):
   ```bash
   ffmpeg -i "<quelle>.m4a" -vn -c:a aac -b:a 32k -ac 1 -ar 24000 -movflags +faststart ../semester-<N>-<fm|dlm>/podcast/nlm/<datei>.m4a
   ```
   In `medien.js` im Objekt `NLM` eintragen: `"<themen-id>":[["<datei>", "<Titel>"]],` und `"<fach>":[[…]]` für die Fach-Folge(n). Mehrere Folgen pro Thema erlaubt.
3. **Videos verkleinern** (max. 100 MB pro Datei auf GitHub, Ziel ~10 MB):
   ```bash
   ffmpeg -i "<quelle>.mp4" -c:v libx264 -preset slow -crf 30 -tune stillimage -c:a aac -b:a 64k -ac 1 -movflags +faststart ../semester-<N>-<fm|dlm>/video/<themen-id>.mp4
   ```
   Fach-Video als `video/<fach>.mp4`. In `medien.js` im Objekt `VIDEO`: `<fach>:'<Titel>'` und eine neue Zeile mit allen `<themen-id>:'<Titel>'`.
4. `node tools/versionen.js` ausführen. README: Folgenanzahl und Fächerliste bei Podcasts/Überblicks-/Themenvideos ergänzen.
5. `npm test` muss jetzt **OK** sein (prüft auch, dass jede eingetragene Datei existiert und jede Mediendatei eingetragen ist). Eine Folge im Browser per Playwright kurz anspielen.
6. Commit, push, PR auf „ready for review“, Lukas den Link schicken.

## Checkliste vor dem PR

- [ ] Themen-IDs eindeutig, Präfix gesetzt, Konstanten-Namen kollidieren nicht
- [ ] Jedes Thema: `theory`, `lern`, `q_<id>` in `gens`, mind. 10 QB-Fragen
- [ ] Rechenschemata der Probeklausur als Generator mit Zufallszahlen
- [ ] `sem`, `hue` in `site.js`, Script-Tag, `node tools/versionen.js`, README
- [ ] `node tools/export-notebooklm.js` neu ausgeführt (Quellen in `notebooklm/NotebookLM_Quellen/`)
- [ ] Selbsttest (bis auf erwartetes „Podcast fehlt“ in Runde 1)
- [ ] Quellen + `PROMPTS.md` in `<MATERIAL>/NotebookLM_Quellen/`, Zip neu
- [ ] Eigener Branch, Entwurfs-PR