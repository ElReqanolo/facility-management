---
name: thema-ergaenzen
description: Ergänzt in der Lern-Quest ein bestehendes Fach um ein neues Thema, neue Fragen, Generatoren, Begriffe oder Karteikarten oder überarbeitet Spickzettel und Erklärungen. Nutzen bei: Thema hinzufügen, mehr Fragen, neue Aufgaben, Spickzettel/Erklärung verbessern. Für ein komplett neues Fach stattdessen fach-hinzufuegen.
---

# Thema oder Aufgaben in einem bestehenden Fach ergänzen

Antworten auf Deutsch, kurz. Erst `LERN-QUEST.md` und die betroffene Fach-Datei (`<fach>.js`) lesen und deren Stil genau übernehmen.

## Was wo hingehört

- **Nur die Fach-Datei** (`mathe.js`, `bwl.js`, `bau.js`, `fm.js`, `steuer.js`, …) und ggf. `medien.js`/`podcast.js` ändern.
- **Nie** `engine.js`, `engine.css`, `tools/`, `katex/`, `LERN-QUEST.md` ändern: Die kommen aus facility-management und werden beim nächsten Abgleich überschrieben. Fehlt ein Helfer, Lukas sagen, dass das dort gebaut werden muss.
- Alle Fach-Dateien teilen einen globalen Scope: neue Konstanten und Generatoren immer mit Fach-Präfix benennen.

## Neues Thema

1. Themen-ID mit Fach-Präfix (z. B. `b_`, `bau_`, `f_`, `s_`, Mathe ohne Präfix), eindeutig über alle Fächer.
2. Fragenbank: `Object.assign(QB,{<id>:[[Frage, richtig, [3 falsche], Erklärung], …]})`, mindestens 10 Fragen, falsche Antworten plausibel und etwa gleich lang. `q_<id>` in der `for`-Schleife ergänzen.
3. Generatoren für jedes Rechenschema (Zufallszahlen mit `ri`/`pick`, Lösungsweg Schritt für Schritt).
4. Eintrag in `<FACH>_TOPICS` mit `id, emo, name, gens` (inkl. `q_<id>`), `theory` (Spickzettel), ggf. `formeln`, `karten`.
5. Erklärung (`lern`) im Block am Dateiende: Worum geht's, Rezept je Aufgabentyp mit Beispiel, typische Fehler.
6. Begriffsliste (`…_BEGR`) ergänzen, falls das Fach eine hat.
7. README: Themenliste des Fachs ergänzen.

## Nur Fragen oder Aufgaben ergänzen

An die bestehenden Einträge anhängen. Vorhandene Fragen nicht umformulieren und vorhandene Themen-IDs nie umbenennen, sonst geht Lernfortschritt im Speicherstand verloren.

## Abschluss (immer)

```bash
node tools/pdf.js        # Lernzettel-PDFs neu bauen
node tools/versionen.js
npm test
```

Neue Themen ohne Podcast lösen erwartet `Podcast fehlt: <id>` aus; alles andere beheben. Dann committen (Skill commit-message).
