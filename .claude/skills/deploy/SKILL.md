---
name: deploy
description: Veröffentlicht den aktuellen Stand der Lern-Quest auf GitHub Pages. Nur manuell mit /deploy starten.
disable-model-invocation: true
---

# Deploy auf GitHub Pages

Die Seite wird per GitHub Pages aus `main` ausgeliefert. Deploy = geprüfter Stand landet auf `main`.

1. **Stand prüfen**: `git status` muss sauber sein; sonst nachfragen, was mit offenen Änderungen passieren soll.
2. **Prüfsummen**: `node tools/versionen.js`. Hat sich `index.html` geändert, mitcommitten.
3. **Selbsttest**: `npm test` muss **OK** sein. Bei Fehlern abbrechen und berichten, nicht trotzdem deployen.
4. **Zusammenfassen**: Zeige die Commits, die neu live gehen (`git log origin/main..HEAD --oneline`), und frage einmal: „Soll ich das jetzt auf main pushen?“
5. **Erst nach Ja**:
   - Liegt die Arbeit auf einem Branch mit PR: PR mergen (`gh pr merge --squash`).
   - Sonst: `git push origin main`.
6. **Prüfen**: `gh run list --limit 3` (Selbsttest-Workflow grün?) und `gh api repos/{owner}/{repo}/pages/builds/latest --jq .status` (sollte `built` werden). Bei Bedarf Build anstoßen: `gh api -X POST repos/{owner}/{repo}/pages/builds`.
7. Kurz melden: was live ist und ob Test und Pages-Build grün sind.

Nie `--force` pushen.
