# Mathe – Lineare Gleichungssysteme

Quelldokument für die Klausurvorbereitung (Thema 1 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Ein lineares Gleichungssystem (LGS) sind mehrere Gleichungen, die **gleichzeitig** gelten sollen. Gesucht sind die Zahlen, die alle Gleichungen auf einmal erfüllen. Du brauchst das ständig: für Schnittpunkte von Geraden, für Ebenengleichungen und um Funktionen durch gegebene Punkte zu legen.

### 🛠️ Aufgabe „Löse das LGS“ – Gauß-Verfahren

1. Gleichungen untereinander schreiben (I, II, III).
2. Mit Gleichung I die Variable $x$ aus II und III **herauswerfen**: passendes Vielfaches von I abziehen.
3. Mit der neuen II die Variable $y$ aus III herauswerfen → **Stufenform** (unten steht nur noch eine Unbekannte).
4. Von unten nach oben **rückwärts einsetzen**.
5. **Probe** in einer ursprünglichen Gleichung.

**Warum darf man das?** Wer alle alten Gleichungen erfüllt, erfüllt auch ihre Summe oder Differenz – und umgekehrt. Die Lösungsmenge bleibt also gleich, die Gleichungen werden nur einfacher.

✍️ Beispiel

$$\begin{aligned}x+y+z&=6;\text{(I)}\\2x+y-z&=1;\text{(II)}\\x-y+z&=2;\text{(III)}\end{aligned}$$ II − 2·I: $-y-3z=-11$ · III − I: $-2y=-4\Rightarrow y=2$. Einsetzen: $-2-3z=-11\Rightarrow z=3$. Aus I: $x=6-2-3=1$. Probe in II: $2+2-3=1$ ✓

### 🛠️ Aufgabe „Wie viele Lösungen?“

Schau dir die Stufenform Zeile für Zeile an:

- Eine Zeile $0;0;0\,|\,5$ heißt $0=5$ → **Widerspruch, keine Lösung** (keine Zahl macht $0$ zu $5$).
- Eine Nullzeile $0;0;0\,|\,0$ heißt $0=0$ → sagt nichts aus. Dann gibt es weniger echte Gleichungen als Unbekannte → eine Unbekannte bleibt **frei wählbar** (Parameter $t$) → **unendlich viele** Lösungen.
- Sonst: jede Unbekannte ist festgelegt → **genau eine** Lösung.

### 🛠️ Aufgabe „Parabel durch drei Punkte“ (Interpolation)

[Grafik: Parabel f(x)=x²+1 durch die Punkte P(0|1), Q(1|2) und R(2|5)]

Drei Punkte legen genau eine Parabel fest. Jeder Punkt liefert eine Gleichung.

Gesucht sind $a,b,c$ in $f(x)=ax^2+bx+c$. Jeder Punkt $(x|y)$ liefert eine Gleichung $a\,x^2+b\,x+c=y$ → drei Punkte, drei Gleichungen, drei Unbekannte → Gauß.

✍️ Beispiel

$P(0|1),Q(1|2),R(2|5)$: $c=1$, $a+b+c=2$, $4a+2b+c=5$. Mit $c=1$: $a+b=1$ und $4a+2b=4$ → $2a+b=2$ → $a=1,\ b=0$. Also $f(x)=x^2+1$.
Tipp: Ein Punkt mit $x=0$ liefert sofort $c$.

### ⚠️ Typische Fehler

- Beim Abziehen die **rechte Seite** vergessen oder Vorzeichen falsch („minus minus“).
- Nur die Variable eliminieren, aber die anderen Spalten nicht mitrechnen.
- Keine Probe gemacht – sie kostet 20 Sekunden und findet fast jeden Rechenfehler.

## Spickzettel: das Wichtigste kompakt

### Gauß-Verfahren

Ziel: **Dreiecks-/Stufenform** durch erlaubte Umformungen (Gleichung mit Zahl ≠ 0 multiplizieren, Vielfaches einer Gleichung zu einer anderen addieren, Zeilen tauschen). Danach rückwärts einsetzen.

### Lösbarkeit (an der Stufenform ablesen)

- Zeile $0\;0\;0\,|\,c$ mit $c\neq0$ → **keine** Lösung
- Nullzeile $0\;0\;0\,|\,0$, weniger Gleichungen als Unbekannte → **unendlich viele** (Parameter)
- sonst → **genau eine**

### Interpolation / Steckbrief

Parabel $f(x)=ax^2+bx+c$ durch 3 Punkte: jeden Punkt einsetzen → 3 Gleichungen für $a,b,c$. Bedingungen wie „Extremum bei $x_0$“ → $f'(x_0)=0$, „Wendepunkt“ → $f''(x_0)=0$.

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Löse das LGS:$$\begin{aligned}-2x + 2y - z&=1\\-2y - z&=5\\2x - 2y - z&=1\end{aligned}$$

**Ergebnis:** x = -2, y = -2, z = -1

**Lösungsweg:** Gauß-Verfahren: Mit Gleichung I die Variable $x$ in II und III eliminieren, dann mit der neuen II das $y$ in III → **Dreiecksform**, dann von unten rückwärts einsetzen.
Ergebnis: $x=-2,\;y=-2,\;z=-1$
Probe: $(-2)\cdot(-2)+2\cdot(-2)+(-1)\cdot(-1)=1$ ✓
$0\cdot(-2)+(-2)\cdot(-2)+(-1)\cdot(-1)=5$ ✓
$2\cdot(-2)+(-2)\cdot(-2)+(-1)\cdot(-1)=1$ ✓

**Beispiel 2:** Löse das LGS:$$\begin{aligned}2x + 3y&=-9\\-x + y&=2\\-x - y - 3z&=-8\end{aligned}$$

**Ergebnis:** x = -3, y = -1, z = 4

**Lösungsweg:** Gauß-Verfahren: Mit Gleichung I die Variable $x$ in II und III eliminieren, dann mit der neuen II das $y$ in III → **Dreiecksform**, dann von unten rückwärts einsetzen.
Ergebnis: $x=-3,\;y=-1,\;z=4$
Probe: $2\cdot(-3)+3\cdot(-1)+0\cdot4=-9$ ✓
$(-1)\cdot(-3)+1\cdot(-1)+0\cdot4=2$ ✓
$(-1)\cdot(-3)+(-1)\cdot(-1)+(-3)\cdot4=-8$ ✓

**Beispiel 3:** Eine Parabel $f(x)=ax^2+bx+c$ geht durch $P(-2\,|\,15),\;Q(-1\,|\,7),\;R(3\,|\,15)$. Bestimme $a,b,c$.

**Ergebnis:** a = 2, b = -2, c = 3

**Lösungsweg:** Jeder Punkt liefert eine Gleichung $f(x)=y$:$$\begin{aligned}4a - 2b + c&=15\\a - b + c&=7\\9a + 3b + c&=15\end{aligned}$$LGS lösen ⇒ $a=2,\;b=-2,\;c=3$, also $f(x)=2x^2 - 2x + 3$.

**Beispiel 4:** Eine Parabel $f(x)=ax^2+bx+c$ geht durch $P(1\,|\,3),\;Q(2\,|\,4),\;R(3\,|\,7)$. Bestimme $a,b,c$.

**Ergebnis:** a = 1, b = -2, c = 4

**Lösungsweg:** Jeder Punkt liefert eine Gleichung $f(x)=y$:$$\begin{aligned}a + b + c&=3\\4a + 2b + c&=4\\9a + 3b + c&=7\end{aligned}$$LGS lösen ⇒ $a=1,\;b=-2,\;c=4$, also $f(x)=x^2 - 2x + 4$.

## Prüfungsfragen mit Antworten

**Frage 1:** Welche Umformungen sind beim Gauß-Verfahren erlaubt?

**Antwort:** Gleichung mit einer Zahl $\neq0$ multiplizieren · Vielfaches einer Gleichung zu einer anderen addieren · Zeilen tauschen

**Frage 2:** Was ist das Ziel des Gauß-Verfahrens?

**Antwort:** Die **Stufenform** (Dreiecksform) – danach rückwärts einsetzen.

**Frage 3:** Stufenform enthält die Zeile $0\;0\;0\,|\,c$ mit $c\neq0$. Wie viele Lösungen?

**Antwort:** **Keine** Lösung (Widerspruch $0=c$).

**Frage 4:** Stufenform mit Nullzeile, weniger Gleichungen als Unbekannte. Wie viele Lösungen?

**Antwort:** **Unendlich viele** – eine Unbekannte wird zum Parameter $t$.

**Frage 5:** Wie bestimmt man eine Parabel durch 3 Punkte?

**Antwort:** Ansatz $f(x)=ax^2+bx+c$, jeden Punkt einsetzen → LGS mit 3 Gleichungen für $a,b,c$.

**Frage 6:** Steckbrief: Was bedeuten „Extremum bei $x_0$“ und „Wendepunkt bei $x_0$“?

**Antwort:** Extremum: $f'(x_0)=0$ · Wendepunkt: $f''(x_0)=0$
