---
name: speicherstand-migration
description: Plant Änderungen, die den gespeicherten Lernfortschritt betreffen (umbenannte Themen-IDs, Fächer, Mediendateien oder Felder im Speicherstand). Nur manuell mit /speicherstand-migration starten.
disable-model-invocation: true
---

# Speicherstand-Migration

Der Fortschritt liegt im Browser in `localStorage` unter `SITE.key` (aus `site.js`) als Objekt `S` (z. B. `S.kk` Karteikarten, `S.m` Medien, `S.ax`, `S.fok`). Wer eine ID oder einen Pfad umbenennt, löscht dort still den Fortschritt der Nutzer.

## Vorgehen

1. **Was ändert sich?** Liste alle alten → neuen Namen auf: Themen-IDs, Fach-IDs, Podcast-/Videodateien, Felder in `S`.
2. **Betroffene Stellen finden**: `grep -rn "<alte-id>" --include=*.js .` und in `engine.js` nachsehen, wie `S` die IDs verwendet (nur lesen).
3. **Entscheiden und Lukas vorlegen**, bevor etwas geändert wird:
   - **Am besten:** alte IDs/Pfade behalten, nur Anzeigenamen ändern. Dann ist keine Migration nötig.
   - **Sonst:** Eine Migration beim Laden des Speicherstands, die alte Schlüssel auf neue umschreibt. Die gehört in `engine.js` und damit nach **facility-management** (gemeinsame Datei, Original dort). In diesem Repo nichts an `engine.js` ändern.
4. **Testen**: Mit Playwright einen Speicherstand mit den alten IDs in `localStorage` setzen, Seite laden, prüfen, dass XP, Sterne, Karteikarten und gehörte Medien erhalten bleiben. Danach `node tools/versionen.js` und `npm test`.
5. Im Commit und im PR deutlich vermerken, dass der Speicherstand betroffen ist.
