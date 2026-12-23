# Lern-Quest – wie die Seite funktioniert

Gilt für beide Lern-Seiten (facility-management und bwl-sportmanagement). Die Seiten unterscheiden sich nur in ihren Fächern und Themen; alles hier ist bei beiden gleich. Was auf einer Seite gelernt wird, steht in ihrer `README.md`.

## Funktionen

Startseite = Fachauswahl; XP, Level und Serie zählen fächerübergreifend. `index.html` im Browser öffnen, läuft offline und ohne Build.

**Level-Belohnungen:** Jeder Aufstieg bringt je einen Joker (max. 5 pro Sorte): 💡 **Tipp** blendet bei Auswahlfragen die Hälfte der falschen Antworten aus oder trägt bei Rechenaufgaben einen Wert ein (dann halbe XP); ⏭️ **Überspringen** tauscht die Aufgabe gegen eine neue, ohne Leben oder Serie zu verlieren. Jedes Level braucht 20 XP mehr als das vorige (Level 2 = 100 XP, Level 3 = 220 XP, …); Ränge von Neuling (Level 1) über Profi (10), Meister (20) und Professor (55) bis Legende (Level 100, ~107.000 XP), ausgelegt auf alle 6 Semester, ab Level 5 und 10 je ein Extra-Leben im Boss-Kampf.

**Weitere XP:** gewonnener Boss-Kampf +50 XP (ohne Lebensverlust +100), jede fällige Karteikarte, die bei einer Wiederholung „Gewusst“ ist, +2 XP (neue Karten geben keine), einmaliger Sterne-Bonus pro Thema +25 / +50 / +100 XP für ⭐ / ⭐⭐ / ⭐⭐⭐.

**XP für Videos und Podcasts:** Jedes Video und jede Podcast-Folge gibt beim ersten vollständigen Anschauen/Anhören einmalig XP (2 XP pro Minute, mindestens 10). Gezählt werden nur Sekunden, die wirklich abgespielt wurden; Vorspulen zählt nicht, ab 90 % gibt es die XP. Fortschritt steht im Speicherstand (`S.m`).

**Fokus-Timer** ⏱️ (Knopf in der Kopfzeile): Dauer selbst einstellen (10–120 Minuten, schnell 25/45/60/90), wer durchzieht, bekommt Bonus-XP: 1 XP pro Minute, ab 25 Minuten 2, ab 45 Minuten 3, ab 60 Minuten 4 (25 Min = 50 XP, 45 Min = 135 XP, 60 Min = 240 XP). Kein Leerlauf-Farmen: Die Zeit läuft nur, solange gelernt wird (Antwort prüfen, Karteikarte bewerten, Video/Podcast läuft); nach 3 Minuten ohne Aktivität hält sie an. Wer den Tab länger als 30 Sekunden verlässt, verliert den Fokus und den Bonus. Neuladen der Seite beendet eine laufende Session. Geschaffte Sessions stehen in `S.fok`, die zuletzt gewählte Dauer in `S.fmin`, das zuletzt gewählte Aufgabenziel in `S.fziel`.

**Mehr als ein Timer:** Vor dem Start schreibst du dein Ziel für die Session auf und kannst ein Aufgabenziel wählen (10/20/30 richtige; geschafft = die Hälfte des Bonus obendrauf). Solange der Fokus läuft, zeigt eine **Fokus-Leiste** unten Restzeit, Ziel, richtige Antworten, Serie und Karteikarten; Level, XP und Menü oben sind abgedunkelt. Mit 💭 **Gedankenparkplatz** notierst du Ablenkungen und lernst weiter. Bei jedem Viertel der Zeit kommt ein **Zwischenziel**-Hinweis. Verlässt du den Tab, zählt der **Tab-Titel** die 30 Sekunden runter; wer rechtzeitig zurückkommt, sieht „Puh, knapp!“. Am Ende (auch bei verlorenem Fokus) gibt es eine **Auswertung** mit Trefferquote, bester Serie, verdienten XP, Ziel und den geparkten Gedanken. Während der Fokus läuft, gibt es **keine Ablenkungs-Animationen**: kein Level-up-Feuerwerk (nur ein kurzer Hinweis über der Leiste), kein Konfetti, keine fliegenden XP, Funken oder Serien-Banner; bei richtigen Antworten kommt nur der kurze Richtig-Ton.

Jedes Thema hat zuerst eine **Erklärung** (worum es geht, wie die Aufgabentypen gelöst werden und warum, Beispiel, typische Fehler – Feld `lern`, gesammelt am Ende jeder Fach-Datei), danach geht es ans Üben. Zu jedem Thema mit Formeln gibt es neben dem Spickzettel eine **Formelsammlung** – einzeln am Thema oder gesammelt pro Fach (`formeln:FS([Name, Formel], …)` im Thema).

**Aufgabenarten:** ☑️ **Ankreuzen**, ⌨️ **Begriff eintippen** (Groß-/Kleinschreibung, Artikel und kleine Tippfehler zählen nicht als Fehler; Varianten wie „Opportunities (Chancen)“ oder „Betriebsergebnis / EBIT“ gelten in jeder Schreibweise), 🔗 **Zuordnen** (3–4 Zeilen, jeder Zeile die passende Kategorie bzw. Antwort geben), 🔢 **Rechnen** und 🎯 **Punkt anklicken**. Beim normalen Üben lassen sich die Arten unter „⚙️ Aufgabenarten“ an- und abwählen (gilt für alle Themen, gespeichert in `S.ax`); im Boss-Kampf und in der Prüfung kommen immer alle Arten. Ankreuzen kommt beim Mischen halb so oft wie die anderen Arten. Woher die Aufgaben kommen: Fragen der Fragenbank `QB` mit kurzer Antwort gibt es auch zum Eintippen und zum Zuordnen, Kategorie-Aufgaben (`cls`) auch zum Zuordnen, und pro Thema gibt es eine Begriffsliste (`…_BEGR` am Ende der Fach-Datei, `[Beschreibung, Begriff, weitere richtige Schreibweisen …]`, eingebunden mit `begriffe(…)`), aus der Eintipp-, Zuordnen- und Ankreuz-Aufgaben entstehen.

**Karteikarten** (Leitner-System) in jedem Fach – für das ganze Fach (Karte auf der Themenseite) oder pro Thema (Knopf „🗂️ Karten“). Nach dem Umdrehen bewertest du dich selbst: ❌ **Nicht gewusst** → Karte kommt in derselben Runde nach drei Karten wieder · 🤔 **Unsicher** → ein Fach zurück · ✅ **Gewusst** → ein Fach weiter. Fach 1–5 heißt 1, 3, 7, 14 und 30 Tage Pause. Pro Runde kommen alle fälligen Karten und bis zu 15 neue. Die Karten entstehen automatisch aus der Fragenbank (`QB`, richtige Antwort + Erklärung auf der Rückseite), den Zeilen der Formelsammlung und dem optionalen Themen-Feld `karten:[[vorne, hinten], …]`. Der Fortschritt steht im Speicherstand (`S.kk`).

**Podcasts** 🎧 (Knopf „🎧 Podcast“ am Thema; dort Tempo 1× bis 1,75× und „Nächste Folge“): NotebookLM-Folgen aus `NLM` in `medien.js` (Audio in `podcast/nlm/` im Medien-Repo, mehrere Folgen pro Thema möglich, unter der Fach-ID die Folgen fürs ganze Fach). Themen ohne NotebookLM-Folge können eine Lena-und-Tom-Folge (Computerstimmen) haben: Skript in `POD` in `podcast.js`, Audio in `podcast/<id>.mp3` im Medien-Repo, vertont offline mit [Piper](https://github.com/rhasspy/piper) über `MEDIEN=../semester-1-fm python3 tools/tts.py <stimmen-ordner> <id>` (Anleitung oben in der Datei).

**Videos** 🎬: Überblicksvideo je Fach auf der Fachseite (`video/<fach>.mp4`) und Themenvideos oben in der Erklärung (`video/<themen-id>.mp4`), eingetragen in `VIDEO` in `medien.js`. Erstellen, verkleinern und einbauen: `notebooklm/ANLEITUNG.md`.

**Herunterladen** ⬇️ (Startseite unten „Zum Mitnehmen“ oder im Menü):

- 📄 **Lernzettel als PDF**, pro Thema (Knopf „📄 PDF“) und pro Fach: Erklärung, Spickzettel und Formelsammlung. Die PDFs liegen in `pdf/`, die Liste dazu in `lernzettel.js`. Beides baut `node tools/pdf.js`.
- 📲 **Als App installieren:** Beim ersten Besuch speichert `sw.js` die ganze Seite auf dem Gerät. Danach läuft sie ohne Internet, mit Internet kommt immer die neueste Version. Lernzettel-PDFs und Medien sind darin nicht enthalten.
- 🎧 **Podcasts und Videos offline:** pro Fach speichern und wieder löschen. Vor dem Laden zeigt die Seite die Größe an. Die Dateien liegen im Browser-Speicher unter `<key>-medien`.

## Aufbau

Nur diese Dateien sind je Seite verschieden (die Fächer und Themen):

- `site.js` – Titel, Name, Speicher-Schlüssel, Startfach, Farbe je Fach.
- `<fach>.js` – je ein Fach: Fragenbank (`QB`), Generatoren (`G`), Themenliste mit Spickzettel, Erklärung (`lern`), Karteikarten, Eintrag `SUBJ.<fach>`.
- `medien.js` und `podcast.js` – Videos, NotebookLM-Folgen, Lena-und-Tom-Skripte. Die Dateien selbst liegen im Medien-Repo des Semesters (siehe unten).
- `lernzettel.js` und `pdf/` (aus `tools/pdf.js`), `sw.js` und `manifest.webmanifest` (aus `tools/versionen.js`) – automatisch erstellt, nicht von Hand ändern. `icon-*.png` – App-Symbol.
- `index.html` – bei beiden gleich bis auf die `<script>`-Zeilen der Fach- und Mediendateien.
- `README.md`, `notebooklm/` – was gelernt wird und die Quellen dafür.

Alles andere ist bei beiden Seiten gleich, mit dem **Original in facility-management**:

- `engine.js` + `engine.css` – Spiellogik und Design plus gemeinsame Helfer für die Fach-Dateien (`ri`, `pick`, `shuffle`, `de`, `eur`, `tn`, `mc`, `mcq`, `cls`, `KA`, `begriffe`).
- `tools/` – `selftest.js` (`npm test`), `versionen.js`, `sw.js` (Vorlage für die Offline-Kopie), `pdf.js`, `export-notebooklm.js`, `tts.py`.
- `katex/` (KaTeX 0.16.11, MIT-Lizenz), `.github/workflows/`, `package.json`, `package-lock.json`, `.gitignore`, `.graphifyignore`, diese Datei.

**Neue Funktion bauen:** nur in facility-management. Der Testlauf dort testet die Änderung auch mit den Fächern von bwl-sportmanagement. Nach dem Merge übernimmt bwl-sportmanagement die gemeinsamen Dateien von selbst (Workflow „Engine übernehmen“, stündlich oder sofort über Actions → „Engine übernehmen“ → Run workflow), aber nur, wenn sein Selbsttest damit grün ist. Beide Seiten bleiben eigenständig: Jede hat ihre eigene Kopie und läuft weiter, wenn die andere offline ist. GitHub pausiert stündliche Workflows in Repos ohne Aktivität nach 60 Tagen; dann einmal von Hand starten.

## Videos und Podcasts: ein Repo je Semester

GitHub Pages erlaubt pro Seite 1 GB. Darum liegen Videos und Podcasts nicht in der Lernseite, sondern je Semester in einem eigenen Repo:

| Semester | facility-management | bwl-sportmanagement |
|---|---|---|
| 1 | `semester-1-fm` | `semester-1-dlm` |
| 2 bis 6 | `semester-2-fm` … `semester-6-fm` | `semester-2-dlm` … `semester-6-dlm` |

Darin dieselben Ordner wie früher: `video/<id>.mp4`, `podcast/nlm/<name>.m4a`, `podcast/<id>.mp3`. In `site.js` steht unter `medien` die Adresse mit `{n}` als Platzhalter für das Semester. Die Seite nimmt das Semester des Fachs (`sem:` im `SUBJ`-Eintrag) und lädt z. B. `https://elreqanolo.github.io/semester-2-fm/video/<id>.mp4`. Gehörte Folgen und XP merkt sich die Seite weiter unter dem kurzen Pfad (`video/…`, `podcast/…`), deshalb dürfen sich Dateinamen nie ändern.

**Neues Semester mit Medien:** Die Repos für Semester 1 bis 6 sind schon angelegt (öffentlich, Pages auf Branch `main`, Ordner `/`). Fach mit `sem:<N>` anlegen, Dateien in `video/` und `podcast/` des passenden Repos ablegen. In der Lernseite nur `medien.js` ergänzen. Fehlt eine Datei im Medien-Repo oder liegt dort eine ungenutzte, meldet das der Selbsttest. Er liest die Dateiliste aus dem Nachbarordner (`../semester-<N>-…`), sonst direkt von GitHub; Medien in der Lernseite selbst meldet er als Fehler. Auf GitHub prüft er außerdem, ob Pages das Medien-Repo wirklich ausliefert, und warnt, wenn ein Medien-Repo über 800 MB groß wird (Grenze 1 GB).

**Neues Fach:** eigene `<fach>.js` anlegen, in `index.html` vor `medien.js` einbinden, in `site.js` unter `hue` einen Farbton ergänzen. Mit `sem:2` (bis `sem:6`) im `SUBJ`-Eintrag erscheint es unter dem passenden Semester. Themen-IDs müssen über alle Fächer eindeutig sein (der Selbsttest prüft das).

**Nach jeder Änderung an Erklärung, Spickzettel, Formeln oder Schaubildern:** `node tools/pdf.js` baut die betroffenen Lernzettel neu (braucht Playwright, siehe Selbsttest). Der Selbsttest nennt veraltete Lernzettel.

**Nach jeder Änderung an einer `.js`- oder `.css`-Datei:** `node tools/versionen.js`. Das setzt hinter jede Datei in `index.html` eine Prüfsumme (`?v=…`), damit der Browser die neue Version lädt, und erneuert `sw.js` und das Manifest. Der Selbsttest schlägt fehl, wenn es vergessen wurde.

## Online stellen (GitHub Pages)

Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save. Nach ein bis zwei Minuten läuft die Seite unter `https://<benutzername>.github.io/<repo>/`.

## Selbsttest

```bash
npm ci
npx playwright install chromium
npm test
```

Läuft auf GitHub automatisch bei jedem Push (`.github/workflows/test.yml`). Videos und Podcasts lädt der Testlauf nicht herunter, er prüft sie über `git ls-files`.
