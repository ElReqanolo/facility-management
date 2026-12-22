# Lern-Quest

Spielerische Lernseite für die Fächer unten. Wie die Seite funktioniert, wie sie aufgebaut ist und wie neue Funktionen dazukommen: [`LERN-QUEST.md`](LERN-QUEST.md) (gilt für beide Lern-Seiten).

## Fächer

**Mathe** (`mathe.js`): LGS & Interpolation · Vektoren & Geraden · Skalarprodukt & Winkel · Ebenen & Vektorprodukt · Abstände · Komplexe Zahlen · Polarform, Wurzeln & Logarithmus · Polynomdivision & Restsatz – dazu die passenden Aufgaben der Probeklausur HM1 (2014).

**BWL** (`bwl.js`, nur prüfungsrelevante Teile aus ABWL I und Management): Grundlagen & Ziele · Rentabilität & Leverage · Rechtsformen · Zusammenarbeit von Unternehmen · Organisation · Rechnungswesen · Finanzierung & Investition · Management, Ziele & Unternehmenskultur · Strategische Analyse · Strategien & BCG-Matrix.

**Baukonstruktion** (`bau.js`, Skript Entwurfs- und Baukonstruktionstechnik): Architekt, HOAI & Planungsrecht · Gebäudeklassen & Sonderbauten · Gründung & Mauerwerk · Stahlbeton, Schalung & Decken · Wandaufbau, Dämmstoffe & Türen · Wärmeschutz & U-Wert · Feuchte, Wärmebrücken & Schimmel · Schall & Akustik · Treppen & Rampen · Dächer · Pläne verstehen · Gebäudehülle, A/V & Geschosshöhen. ❗ markiert Inhalte der Folien mit dem Ausrufezeichen-Männchen.

**Facility Management** (`fm.js`, FM1 Grundlagen Teil 1–3): Was ist FM? · Berufsbild & Einsatzbereiche · FM-Modell DIN EN 15221 · Vom Gebäudedienst zum FM-Prozess (GEFMA 650-2) · FM vs. Gebäudemanagement · Leistungsmodell · Funktionsmodell (RealFM) · Servicegliederung DIN 32736 & EN 15221.

**Steuerlehre** (`steuer.js`, DHBW Betriebliche Steuerlehre 2026, Klausur 30 Min/30 P ohne Gesetz und Paragraphen): Öffentliche Abgaben & Steuerbegriff · Einteilung der Steuern & Grundbegriffe · Rechtsquellen & wirtschaftliche Betrachtung · Zuständigkeit · Bekanntgabe & Fristen · Verwaltungsakt, Bescheid & Verjährung · Rechtsbehelfe · Einkommensteuer-Begriffe · Aufgabe 5 & 6 (Gewerbe- und Körperschaftsteuer, mit neuen Zahlen bei jedem Aufruf).

**Baugrund & Altlasten (SBV)** (`sbv.js`, Baugrund T4WIW1301 nur mit den Folien aus der OneNote-Auswahl, dazu das ganze Skript „Schädliche Bodenveränderungen/Altlasten“ TFM 2026; Klausurrahmen steht nicht in den Folien): Fels & Boden · Baugrunderkundung & Labor · Bodenklassifikation DIN 18196 · Setzungen, Grundbruch & Gründungen · Baugruben, Verbau & Pfähle · Grundwasser & Bauwerksschäden · SBV & Altlasten: Begriffe und Recht · Wirkungspfade & Schadstoffe · Stufenweise Altlastenbearbeitung · Sanierung & Arbeitsschutz · Wertermittlung & Due Diligence · Abfall & Entsorgung · Gebäudeschadstoffe & Rückbau (Rechenaufgaben zu Aufschlusstiefe, Winkelverdrehung, Schadstofffracht, Grundstücksvergleich und Abbruchmenge mit neuen Zahlen bei jedem Aufruf).

## Medien

Alle Videos und Podcasts liegen je Semester in einem eigenen Repo (1. Semester: [semester-1-fm](https://github.com/ElReqanolo/semester-1-fm)), damit die Seite unter der 1-GB-Grenze von GitHub Pages bleibt. Details in `LERN-QUEST.md`.

**Schaubilder** (`bilder.js`): 82 gezeichnete Bilder und Modelle in den Erklärungen aller sechs Fächer. Eingebaut werden sie in der Fach-Datei mit `${BILD.name}` im Feld `lern`.

**NotebookLM-Folgen** für BWL, Baukonstruktion, Facility Management, Steuerlehre und Baugrund & Altlasten (57 Folgen, je etwa 15–25 Minuten). Eingetragen in `NLM` in `medien.js` (Themen-ID → Liste aus Datei und Titel; mehrere Folgen pro Thema möglich, eine Folge darf an mehreren Themen hängen). Unter der Fach-ID (`bwl`, `bau`, `fm`, `steuer`, `sbv`) stehen die Folgen über das ganze Fach, die auf der Fachseite unter dem Überblicksvideo erscheinen. Audio in `podcast/nlm/<datei>.m4a` (neue Folgen nach der Themen-ID benennen; vorhandene nicht umbenennen, weil der Speicherstand gehörte Folgen über den Dateinamen merkt). Erstellen, verkleinern und einbauen: [`notebooklm/ANLEITUNG.md`](notebooklm/ANLEITUNG.md).

**Lena-und-Tom-Folgen** (Computerstimmen) für alle Themen ohne NotebookLM-Folge, also Mathe: Lena erklärt, Tom fragt nach, mit „Skript mitlesen“. Skripte in `POD` in `podcast.js`, Audio in `podcast/<id>.mp3` im Medien-Repo. Vertont offline mit [Piper](https://github.com/rhasspy/piper) (Stimmen „kerstin“ und „thorsten“) – nach einer Änderung am Skript: `MEDIEN=../semester-1-fm python3 tools/tts.py <stimmen-ordner> <id>` (Anleitung oben in der Datei).

**Überblicksvideos** 🎬 (NotebookLM, je etwa 8–12 Minuten) oben auf der Themenseite von BWL, Baukonstruktion, Facility Management, Steuerlehre und Baugrund & Altlasten. Die Dateien liegen in `video/<fach>.mp4` im Medien-Repo, eingetragen in `VIDEO` in `medien.js`. Neues Video (z. B. für Mathe): siehe [`notebooklm/ANLEITUNG.md`](notebooklm/ANLEITUNG.md), dort stehen auch die Quellen und die Dateinamen für jedes Thema.

**Themenvideos** 🎬 für jedes Thema in BWL, Baukonstruktion, Facility Management, Steuerlehre und Baugrund & Altlasten (NotebookLM, je etwa 2–10 Minuten; Mathe hat keine), oben in der Erklärung des Themas und über den Knopf „🎬 Video“ an der Themenkarte. Gleicher Weg: Datei `video/<themen-id>.mp4` (z. B. `video/s_gew.mp4`), in `VIDEO` eine Zeile `s_gew:'Titel'`.

Alle Themen mit Quelldatei und Dateinamen: [`notebooklm/ANLEITUNG.md`](notebooklm/ANLEITUNG.md).
