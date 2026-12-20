# So machst du daraus Podcasts und Videos in Gemini Notebook (früher NotebookLM)

1. notebook.google.com öffnen und pro Fach ein eigenes Notebook anlegen (z. B. „Mathe“).
2. Als Quelle hochladen: entweder die eine Datei `<Fach>_alle_Themen.md` oder die einzelnen Themen-Dateien aus dem Fach-Ordner.
3. Rechts im Studio auf „Audio Overview“ (Podcast) oder „Video Overview“ (Lernvideo) tippen. Über „Anpassen“ Sprache Deutsch wählen und einen Fokus angeben, z. B.:
   „Konzentriere dich nur auf das Thema Lineare Gleichungssysteme. Erkläre es mit Beispielen, beantworte die Klausuraufgabe aus der Quelle Schritt für Schritt und nenne die typischen Fehler.“
4. Für eine Folge pro Thema: im Quellenbereich nur die eine Themen-Datei anhaken und dann die Audio- oder Video-Zusammenfassung erzeugen.
5. Fertige Dateien kommen ins Medien-Repo des Semesters (`semester-<N>-…`, siehe LERN-QUEST.md) nach `podcast/nlm/` bzw. `video/` und werden in `medien.js` (NLM bzw. VIDEO) eingetragen, danach `node tools/versionen.js` – Details im README.
