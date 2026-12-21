// ===== Einstellungen dieser Seite. Alles andere ist in beiden Lern-Repos gleich (Original in facility-management). =====
const SITE={
  title:'Lern-Quest',                                   // Titel im Browser-Tab
  name:'Lern-Quest',                                    // steht über der Fachauswahl
  key:'mq',                                             // Name des Speicherstands im Browser – nie ändern, sonst ist der Fortschritt weg
  medien:'https://elreqanolo.github.io/semester-{n}-fm/',   // Videos & Podcasts: eigenes Repo je Semester (semester-<N>-fm), {n} = Semester
  start:'mathe',                                        // Fach, wenn noch keins gewählt ist
  hue:{mathe:215,bwl:32,bau:12,fm:168,steuer:262,sbv:95},      // Farbton je Fach (0–360), neues Fach: deutlich anderen Wert wählen
  studium:'Facility Management',                        // erscheint in den NotebookLM-Quellen (tools/export-notebooklm.js)
  boss:{mathe:'boss',bwl:'bossBwl'},                    // alte Rekord-Schlüssel im Speicherstand; neue Fächer nutzen boss_<fach>
};
