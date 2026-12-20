# Lernvideos und Podcasts mit Gemini Notebook (früher NotebookLM)

Hier liegt alles, um für jedes Thema ein **Lernvideo** (Video Overview) und einen **Podcast** (Audio Overview) zu erstellen und auf der Seite einzubauen. Gleicher Aufbau wie im Repo bwl-sportmanagement.

- `NotebookLM_Quellen/` – pro Fach ein Ordner mit nummerierten Themen-Dateien (`Mathe/01_…md`, `Steuerlehre/05_…md`, …) und eine Datei mit allen Themen (`Mathe_alle_Themen.md`, …). Jede Datei enthält Klausurrahmen, Erklärung, Spickzettel, Formeln, durchgerechnete Beispiele und alle Prüfungsfragen mit Antworten, direkt aus den Fach-Dateien der Seite.
- `NotebookLM_Quellen/PROMPTS.md` – fertige Prompts für Podcast und Video zu jedem Fach und Thema, mit dem Dateinamen, unter dem die Seite die Folge erwartet.
- `tools/export-notebooklm.js` – erzeugt die Quellen und die Prompts neu, wenn sich Inhalte einer Fach-Datei ändern: `node tools/export-notebooklm.js` (schreibt nach `notebooklm/NotebookLM_Quellen/`; gleiche Inhalte ergeben gleiche Dateien).

## 1. Notebook anlegen

1. [notebook.google.com](https://notebook.google.com) öffnen → **Neues Notebook**, am besten **eines pro Fach**.
2. Als Quellen hochladen: die Original-Unterlagen (Skript, Folien), `NotebookLM_Quellen/<Fach>_alle_Themen.md` und alle Themen-Dateien aus `NotebookLM_Quellen/<Fach>/`.
3. Für ein **Themen-Video oder -Podcast** nur die passende Themen-Datei (und das Skript) anhaken. Für die **Fach-Folge** alles anhaken.

## 2. Podcast erstellen (Audio Overview)

Studio → **Audio Overview** → Anpassen: Format **Deep Dive**, Sprache **Deutsch**, als Fokus (`THEMA` ersetzen):

```
Erkläre das Thema „THEMA“ für die Klausur. Halte dich eng an die Quellen, erkläre jeden
Begriff einfach und mit einem Beispiel, rechne die Beispielaufgaben Schritt für Schritt vor
und nenne die typischen Klausurfehler.
```

Für die **Fach-Folge**: „Wiederhole alle Themen des Fachs FACH für die Klausur, in der Reihenfolge der Quellen, mit den typischen Fallen und einer kurzen Checkliste am Ende.“

## 3. Lernvideo erstellen (Video Overview)

Studio → **Video Overview** → Anpassen: Format **Explainer**, Sprache **Deutsch**, als Fokus:

```
Erstelle ein Lernvideo zum Thema „THEMA“ für Studierende kurz vor der Klausur. Nutze nur die
Quellen. Zeige das Vorgehen als nummerierte Schritte, Formeln und Begriffe übersichtlich auf
den Folien, rechne ein Beispiel vor und beende das Video mit den typischen Fehlern.
```

## 4. Dateien verkleinern

GitHub erlaubt höchstens 100 MB pro Datei, die ganze Seite höchstens 1 GB. Mit [ffmpeg](https://ffmpeg.org):

```bash
# Podcast (aus ~16 MB werden ~5 MB)
ffmpeg -i quelle.m4a -vn -c:a aac -b:a 32k -ac 1 -ar 24000 -movflags +faststart podcast/nlm/<themen-id>.m4a
# Video (aus ~45 MB werden ~10 MB)
ffmpeg -i quelle.mp4 -c:v libx264 -preset slow -crf 30 -tune stillimage -c:a aac -b:a 64k -ac 1 -movflags +faststart video/<themen-id>.mp4
```

## 5. Auf der Seite einbauen

1. Dateien mit dem Namen aus der Tabelle unten ablegen: Podcast nach `podcast/nlm/`, Video nach `video/`, beides im Medien-Repo des Semesters (`semester-<N>-fm` bzw. `semester-<N>-dlm`, siehe LERN-QUEST.md).
2. In `medien.js` eintragen: Podcast im Block `NLM` (`lgs:[['lgs','Titel']],`), Video im Block `VIDEO` (`lgs:'Titel',`). Fach-Folgen und Überblicksvideos stehen unter der Fach-ID (`mathe`). Neue Folgen heißen nach der Themen-ID, mehrere an einem Thema `<themen-id>-1`, `<themen-id>-2`. Vorhandene Dateien nicht umbenennen: Der Speicherstand merkt sich gehörte Folgen über den Dateinamen.
3. `node tools/versionen.js` ausführen, damit der Browser die neue Version lädt.
4. `npm test` meldet, falls eine eingetragene Datei fehlt, eine Datei nirgends eingetragen ist oder Schritt 3 vergessen wurde.

## Alle Themen und Dateinamen

„da“ = Stand beim Erzeugen dieser Anleitung (20.12.2026).

### Mathe

| Thema | Quelle hochladen | Datei Podcast | Datei Video | Podcast da | Video da |
|---|---|---|---|---|---|
| **Ganzes Fach** | `Mathe_alle_Themen.md` | `podcast/nlm/mathe.m4a` | `video/mathe.mp4` | – | – |
| Lineare Gleichungssysteme | `Mathe/01_Lineare_Gleichungssysteme.md` | `podcast/nlm/lgs.m4a` | `video/lgs.mp4` | – | – |
| Vektoren & Geraden | `Mathe/02_Vektoren_und_Geraden.md` | `podcast/nlm/vek.m4a` | `video/vek.mp4` | – | – |
| Skalarprodukt & Winkel | `Mathe/03_Skalarprodukt_und_Winkel.md` | `podcast/nlm/skal.m4a` | `video/skal.mp4` | – | – |
| Ebenen & Vektorprodukt | `Mathe/04_Ebenen_und_Vektorprodukt.md` | `podcast/nlm/ebe.m4a` | `video/ebe.mp4` | – | – |
| Abstände | `Mathe/05_Abstaende.md` | `podcast/nlm/abs.m4a` | `video/abs.mp4` | – | – |
| Komplexe Zahlen – Basics | `Mathe/06_Komplexe_Zahlen_Basics.md` | `podcast/nlm/kom.m4a` | `video/kom.mp4` | – | – |
| Polarform, Wurzeln & Log | `Mathe/07_Polarform_Wurzeln_und_Log.md` | `podcast/nlm/pol.m4a` | `video/pol.mp4` | – | – |
| Polynomdivision & Restsatz | `Mathe/08_Polynomdivision_und_Restsatz.md` | `podcast/nlm/poly.m4a` | `video/poly.mp4` | – | – |

### BWL

| Thema | Quelle hochladen | Datei Podcast | Datei Video | Podcast da | Video da |
|---|---|---|---|---|---|
| **Ganzes Fach** | `BWL_alle_Themen.md` | `podcast/nlm/klausurwissen-zu-rentabilitaet-und-bcg-matrix.m4a` | `video/bwl.mp4` | ✓ | ✓ |
| Grundlagen & Unternehmensziele | `BWL/01_Grundlagen_und_Unternehmensziele.md` | `podcast/nlm/oekonomische-prinzipien-und-kennzahlen-fuer-die-bwl-klausur.m4a` | `video/b_grund.mp4` | ✓ | ✓ |
| Rentabilität & Leverage | `BWL/02_Rentabilitaet_und_Leverage.md` | `podcast/nlm/rentabilitaet-und-leverage-effekt-fuer-die-bwl-klausur.m4a` | `video/b_kenn.mp4` | ✓ | ✓ |
| Rechtsformen | `BWL/03_Rechtsformen.md` | `podcast/nlm/rechtsformen-und-haftungslogik-fuer-die-bwl-klausur.m4a` | `video/b_recht.mp4` | ✓ | ✓ |
| Zusammenarbeit von Unternehmen | `BWL/04_Zusammenarbeit_von_Unternehmen.md` | `podcast/nlm/wie-kartelle-und-fusionen-den-wettbewerb-ausschalten.m4a` | `video/b_zus.mp4` | ✓ | ✓ |
| Organisation | `BWL/05_Organisation.md` | `podcast/nlm/bwl-organisationslehre-und-typische-klausurfallen.m4a` | `video/b_org.mp4` | ✓ | ✓ |
| Rechnungswesen | `BWL/06_Rechnungswesen.md` | `podcast/nlm/auszahlung-ausgabe-und-aufwand-im-rechnungswesen.m4a` | `video/b_rw.mp4` | ✓ | ✓ |
| Finanzierung & Investition | `BWL/07_Finanzierung_und_Investition.md` | `podcast/nlm/leverage-effekt-und-finanzierungsmatrix-fuer-die-bwl-klausur.m4a` | `video/b_fin.mp4` | ✓ | ✓ |
| Management, Ziele & Unternehmenskultur | `BWL/08_Management_Ziele_und_Unternehmenskultur.md` | `podcast/nlm/management-bilanzgewinn-und-unternehmenskultur-fuer-die-klausur.m4a` | `video/b_mgmt.mp4` | ✓ | ✓ |
| Strategische Analyse | `BWL/09_Strategische_Analyse.md` | `podcast/nlm/strategische-analyse-von-swot-bis-porter.m4a` | `video/b_ana.mp4` | ✓ | ✓ |
| Strategien & BCG-Matrix | `BWL/10_Strategien_und_BCG_Matrix.md` | `podcast/nlm/bcg-matrix-ansoff-und-porter-in-der-bwl-klausur.m4a` | `video/b_strat.mp4` | ✓ | ✓ |

### Baukonstruktion

| Thema | Quelle hochladen | Datei Podcast | Datei Video | Podcast da | Video da |
|---|---|---|---|---|---|
| **Ganzes Fach** | `Baukonstruktion_alle_Themen.md` | `podcast/nlm/gebaeudeklassen-u-werte-und-die-schrittmassregel.m4a` | `video/bau.mp4` | ✓ | ✓ |
| Architekt, HOAI & Planungsrecht | `Baukonstruktion/01_Architekt_HOAI_und_Planungsrecht.md` | `podcast/nlm/hoai-und-planungsrecht-in-der-baukonstruktionsklausur.m4a` | `video/bau_plan.mp4` | ✓ | ✓ |
| Gebäudeklassen & Sonderbauten ❗ | `Baukonstruktion/02_Gebaeudeklassen_und_Sonderbauten.md` | `podcast/nlm/die-feuerwehrleiter-als-unsichtbarer-architekt.m4a` | `video/bau_lbo.mp4` | ✓ | ✓ |
| Gründung & Mauerwerk ❗ | `Baukonstruktion/03_Gruendung_und_Mauerwerk.md` | `podcast/nlm/ingenieurslogik-hinter-gruendung-und-achtelmeter-raster.m4a` | `video/bau_wand.mp4` | ✓ | ✓ |
| Stahlbeton, Schalung & Decken ❗ | `Baukonstruktion/04_Stahlbeton_Schalung_und_Decken.md` | `podcast/nlm/warum-stahlbetondecken-nicht-einfach-brechen.m4a` | `video/bau_beton.mp4` | ✓ | ✓ |
| Wandaufbau, Dämmstoffe & Türen ❗ | `Baukonstruktion/05_Wandaufbau_Daemmstoffe_und_Tueren.md` | `podcast/nlm/bauphysik-hinter-wandaufbau-daemmung-und-tueren.m4a` | `video/bau_aw.mp4` | ✓ | ✓ |
| Wärmeschutz & U-Wert ❗ | `Baukonstruktion/06_Waermeschutz_und_U_Wert.md` | `podcast/nlm/u-wert-und-waermeschutz-ohne-klausurfehler-berechnen.m4a` | `video/bau_waerme.mp4` | ✓ | ✓ |
| Feuchte, Wärmebrücken & Schimmel ❗ | `Baukonstruktion/07_Feuchte_Waermebruecken_und_Schimmel.md` | `podcast/nlm/feuchte-und-waermebruecken-in-der-baukonstruktion.m4a` | `video/bau_feuchte.mp4` | ✓ | ✓ |
| Schall & Akustik ❗ | `Baukonstruktion/08_Schall_und_Akustik.md` | `podcast/nlm/bauakustik-und-schallschutz-fuer-die-klausur.m4a` | `video/bau_schall.mp4` | ✓ | ✓ |
| Treppen & Rampen ❗ | `Baukonstruktion/09_Treppen_und_Rampen.md` | `podcast/nlm/die-schrittmassregel-fuer-treppen-und-rampen.m4a` | `video/bau_treppe.mp4` | ✓ | ✓ |
| Dächer ❗ | `Baukonstruktion/10_Daecher.md` | `podcast/nlm/bauphysik-von-steildach-bis-umkehrdach.m4a` | `video/bau_dach.mp4` | ✓ | ✓ |
| Pläne verstehen ❗ | `Baukonstruktion/11_Plaene_verstehen.md` | `podcast/nlm/bauplaene-bemassung-und-schraffuren-richtig-lesen.m4a` | `video/bau_plaene.mp4` | ✓ | ✓ |
| Gebäudehülle, A/V & Geschosshöhen ❗ | `Baukonstruktion/12_Gebaeudehuelle_A_V_und_Geschosshoehen.md` | `podcast/nlm/das-av-verhaeltnis-in-der-baukonstruktion.m4a` | `video/bau_huelle.mp4` | ✓ | ✓ |

### Facility Management

| Thema | Quelle hochladen | Datei Podcast | Datei Video | Podcast da | Video da |
|---|---|---|---|---|---|
| **Ganzes Fach** | `Facility_Management_alle_Themen.md` | `podcast/nlm/facility-management-fuer-die-klausur.m4a`<br>`podcast/nlm/strategie-statt-hausmeister-im-facility-management.m4a` | `video/fm.mp4` | ✓ | ✓ |
| Was ist Facility Management? | `Facility Management/01_Was_ist_Facility_Management.md` | `podcast/nlm/facility-management-ist-kein-hausmeister-job.m4a` | `video/f_def.mp4` | ✓ | ✓ |
| Berufsbild & Einsatzbereiche | `Facility Management/02_Berufsbild_und_Einsatzbereiche.md` | `podcast/nlm/facility-management-ist-kein-hausmeister-job.m4a` | `video/f_beruf.mp4` | ✓ | ✓ |
| FM-Modell DIN EN 15221 | `Facility Management/03_FM_Modell_DIN_EN_15221.md` | `podcast/nlm/das-fm-modell-nach-din-en-15221.m4a` | `video/f_modell.mp4` | ✓ | ✓ |
| Vom Gebäudedienst zum FM-Prozess | `Facility Management/04_Vom_Gebaeudedienst_zum_FM_Prozess.md` | `podcast/nlm/die-verborgene-maschinerie-des-facility-managements.m4a` | `video/f_hist.mp4` | ✓ | ✓ |
| FM vs. Gebäudemanagement | `Facility Management/05_FM_vs_Gebaeudemanagement.md` | `podcast/nlm/facility-management-ist-nicht-gebaeudemanagement.m4a` | `video/f_gm.mp4` | ✓ | ✓ |
| Leistungsmodell (RealFM) | `Facility Management/06_Leistungsmodell_RealFM.md` | `podcast/nlm/realfm-performance-model-exam-prep.m4a` | `video/f_lm.mp4` | ✓ | ✓ |
| Funktionsmodell (RealFM) | `Facility Management/07_Funktionsmodell_RealFM.md` | `podcast/nlm/das-realfm-funktionsmodell-fuer-die-klausur.m4a`<br>`podcast/nlm/die-verborgene-maschinerie-des-facility-managements.m4a` | `video/f_fun.mp4` | ✓ | ✓ |
| Servicegliederung DIN 32736 & EN 15221 | `Facility Management/08_Servicegliederung_DIN_32736_und_EN_15221.md` | `podcast/nlm/klausurwissen-zu-din-32736-und-en-15221.m4a`<br>`podcast/nlm/das-fm-modell-nach-din-en-15221.m4a` | `video/f_din.mp4` | ✓ | ✓ |

### Steuerlehre

| Thema | Quelle hochladen | Datei Podcast | Datei Video | Podcast da | Video da |
|---|---|---|---|---|---|
| **Ganzes Fach** | `Steuerlehre_alle_Themen.md` | `podcast/nlm/die-gemeinsten-klausurfallen-der-steuerlehre.m4a` | `video/steuer.mp4` | ✓ | ✓ |
| Öffentliche Abgaben & Steuerbegriff | `Steuerlehre/01_Oeffentliche_Abgaben_und_Steuerbegriff.md` | `podcast/nlm/steuern-gebuehren-und-beitraege-richtig-unterscheiden.m4a` | `video/s_abg.mp4` | ✓ | ✓ |
| Einteilung der Steuern & Grundbegriffe | `Steuerlehre/02_Einteilung_der_Steuern_und_Grundbegriffe.md` | `podcast/nlm/steuereinteilung-grundbegriffe-und-typische-klausurfallen.m4a` | `video/s_eint.mp4` | ✓ | ✓ |
| Rechtsquellen & wirtschaftliche Betrachtung | `Steuerlehre/03_Rechtsquellen_und_wirtschaftliche_Betrachtung.md` | `podcast/nlm/wirtschaftliche-betrachtungsweise-fuer-die-steuerlehre-klausur.m4a` | `video/s_recht.mp4` | ✓ | ✓ |
| Zuständigkeit der Finanzbehörden | `Steuerlehre/04_Zustaendigkeit_der_Finanzbehoerden.md` | `podcast/nlm/folie-schlaegt-realitaet-in-der-steuerklausur.m4a` | `video/s_verw.mp4` | ✓ | ✓ |
| Bekanntgabe & Fristen | `Steuerlehre/05_Bekanntgabe_und_Fristen.md` | `podcast/nlm/bekanntgabe-und-fristen-im-steuerrecht-richtig-berechnen.m4a` | `video/s_frist.mp4` | ✓ | ✓ |
| Verwaltungsakt, Bescheid & Verjährung | `Steuerlehre/06_Verwaltungsakt_Bescheid_und_Verjaehrung.md` | `podcast/nlm/festsetzungsverjaehrung-und-verwaltungsakt-in-der-steuerklausur.m4a` | `video/s_besch.mp4` | ✓ | ✓ |
| Rechtsbehelfe & Nebenleistungen | `Steuerlehre/07_Rechtsbehelfe_und_Nebenleistungen.md` | `podcast/nlm/fallen-beim-einspruch-in-der-steuerklausur.m4a` | `video/s_einspr.mp4` | ✓ | ✓ |
| Einkommensteuer: Begriffe | `Steuerlehre/08_Einkommensteuer_Begriffe.md` | `podcast/nlm/so-bestehst-du-die-einkommensteuer-klausur.m4a` | `video/s_est.mp4` | ✓ | ✓ |
| Aufgabe 5 & 6: Gewerbe- & Körperschaftsteuer | `Steuerlehre/09_Aufgabe_5_und_6_Gewerbe_und_Koerperschaftsteuer.md` | `podcast/nlm/der-cheatcode-fuer-gewerbesteuer-und-koerperschaftsteuer.m4a` | `video/s_gew.mp4` | ✓ | ✓ |

