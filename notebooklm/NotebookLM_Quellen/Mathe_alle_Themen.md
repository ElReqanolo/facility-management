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


---

# Mathe – Vektoren & Geraden

Quelldokument für die Klausurvorbereitung (Thema 2 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Ein Vektor ist eine **Verschiebung**: „so weit nach rechts, so weit nach hinten, so weit nach oben“. Damit beschreibst du Punkte, Strecken und Geraden im Raum. Fast alle späteren Themen (Ebenen, Abstände) bauen darauf auf.

### 🛠️ Verbindungsvektor und Länge

[Grafik: Vektor von A nach B als Differenz der Ortsvektoren]

Der direkte Weg von A nach B ist Ziel minus Start.

$\vec{AB}=\vec B-\vec A$ – **„Spitze minus Fuß“**. Warum? Du willst wissen, wie man von A nach B kommt: Ziel minus Start.
Länge = Satz des Pythagoras im Raum: $|\vec v|=\sqrt{v_1^2+v_2^2+v_3^2}$.

✍️ Beispiel

$A(1|2|3)$, $B(4|6|3)$: $\vec{AB}=\begin{pmatrix}3\\4\\0\end{pmatrix}$, $|\vec{AB}|=\sqrt{9+16+0}=5$.

### 🛠️ Mittelpunkt und Schwerpunkt

Einfach **Mittelwert** der Koordinaten bilden: Mittelpunkt = Summe von 2 Punkten durch 2, Schwerpunkt eines Dreiecks = Summe der 3 Ecken durch 3.
Beispiel: Mitte von $A(1|2|3)$ und $B(4|6|3)$ ist $M(2{,}5|4|3)$.

### 🛠️ Punktprobe: Liegt Q auf der Geraden?

1. Punkt mit der Geraden gleichsetzen: $\vec Q=\vec P+t\,\vec r$.
2. Jede Zeile nach $t$ auflösen.
3. Kommt **überall dasselbe** $t$ heraus → Punkt liegt drauf. Sonst nicht.

Warum? Jeder Punkt der Geraden entsteht durch **einen** Wert von $t$ – und der muss in allen drei Koordinaten gleichzeitig passen.
Beispiel: $g:\vec x=\begin{pmatrix}1\\0\\2\end{pmatrix}+t\begin{pmatrix}2\\1\\-1\end{pmatrix}$, $Q(5|2|0)$: $1+2t=5$, $t=2$, $2-t=0$ → jedes Mal $t=2$ ✓ Q liegt auf g.

### 🛠️ Lage zweier Geraden – immer in dieser Reihenfolge

[Grafik: Vier Lagen zweier Geraden: identisch, echt parallel, schneidend, windschief]

Unten links schneiden sich die Geraden wirklich. Unten rechts läuft eine hinter der anderen vorbei, wie Straße und Brücke.

1. **Sind die Richtungsvektoren Vielfache** voneinander ($\vec r_1=k\cdot\vec r_2$)? Dann zeigen beide Geraden in dieselbe Richtung.Stützpunkt von h liegt auf g (Punktprobe) → **identisch**sonst → **echt parallel**
2. **Nicht parallel:** Geraden gleichsetzen (mit **verschiedenen** Parametern $t$ und $s$!). Das gibt 3 Gleichungen mit 2 Unbekannten: Löse zwei davon, prüfe mit der dritten.dritte Gleichung passt → **schneidend** (Schnittpunkt: $t$ in g einsetzen)passt nicht → **windschief**

Warum gibt es „windschief“? In der Ebene schneiden sich nicht-parallele Geraden immer. Im Raum können sie aber aneinander **vorbeilaufen** – wie eine Straße und eine Brücke darüber.

### ⚠️ Typische Fehler

- „Fuß minus Spitze“ gerechnet → Vektor zeigt in die falsche Richtung.
- Beim Gleichsetzen beide Parameter $t$ genannt – dann rechnest du Unsinn.
- Nur zwei der drei Gleichungen geprüft und „schneidend“ gesagt, obwohl sie windschief sind.

## Spickzettel: das Wichtigste kompakt

### Grundlagen

$\vec{AB}=\vec B-\vec A$ („Spitze minus Fuß“), Länge $|\vec v|=\sqrt{v_1^2+v_2^2+v_3^2}$
Mittelpunkt $\vec M=\tfrac12(\vec A+\vec B)$, Schwerpunkt $\vec S=\tfrac13(\vec A+\vec B+\vec C)$

### Gerade

$g:\vec x=\vec P+t\,\vec r$ (Stützvektor + Parameter · Richtungsvektor). Punktprobe: Punkt einsetzen, jede Zeile liefert $t$ – alle gleich?

### Lage zweier Geraden

1. Richtungsvektoren Vielfache? → Punktprobe: **identisch** oder **echt parallel**
2. Sonst gleichsetzen (LGS): Lösung → **schneidend**, keine → **windschief** (gibt's nur im Raum!)

## Formeln

| Verbindungsvektor | $\vec{AB}=\vec B-\vec A$ |
|---|---|
| Länge (Betrag) | $/\vec v/=\sqrt{v_1^2+v_2^2+v_3^2}$ |
| Abstand zweier Punkte | $d(A,B)=/\vec{AB}/$ |
| Mittelpunkt | $\vec M=\tfrac12(\vec A+\vec B)$ |
| Schwerpunkt Dreieck | $\vec S=\tfrac13(\vec A+\vec B+\vec C)$ |
| Geradengleichung | $g:\ \vec x=\vec P+t\,\vec r$ |
| parallel/identisch | $\vec r_1=k\cdot\vec r_2$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Gegeben $A(1\,|\,2\,|\,1)$ und $B(3\,|\,8\,|\,4)$. Berechne $\vec{AB}$ und seine Länge.

**Ergebnis:** v_1 = 2, v_2 = 6, v_3 = 3, |\vec{AB}| = 7

**Lösungsweg:** „Spitze minus Fuß“: $\vec{AB}=\vec B-\vec A=\begin{pmatrix}3\\8\\4\end{pmatrix}-\begin{pmatrix}1\\2\\1\end{pmatrix}=\begin{pmatrix}2\\6\\3\end{pmatrix}$
$|\vec{AB}|=\sqrt{2^2+6^2+3^2}=\sqrt{49}=7$

**Beispiel 2:** Gegeben $A(-1\,|\,-4\,|\,1)$ und $B(2\,|\,2\,|\,-1)$. Berechne $\vec{AB}$ und seine Länge.

**Ergebnis:** v_1 = 3, v_2 = 6, v_3 = -2, |\vec{AB}| = 7

**Lösungsweg:** „Spitze minus Fuß“: $\vec{AB}=\vec B-\vec A=\begin{pmatrix}2\\2\\-1\end{pmatrix}-\begin{pmatrix}-1\\-4\\1\end{pmatrix}=\begin{pmatrix}3\\6\\-2\end{pmatrix}$
$|\vec{AB}|=\sqrt{3^2+6^2+(-2)^2}=\sqrt{49}=7$

**Beispiel 3:** Berechne den Mittelpunkt $M$ der Strecke $AB$ mit $A(1\,|\,-1\,|\,-5)$ und $B(7\,|\,-1\,|\,-11)$.

**Ergebnis:** m_1 = 4, m_2 = -1, m_3 = -8

**Lösungsweg:** $\vec M=\tfrac12(\vec A+\vec B)=\tfrac12\begin{pmatrix}8\\-2\\-16\end{pmatrix}=\begin{pmatrix}4\\-1\\-8\end{pmatrix}$

**Beispiel 4:** Berechne den Mittelpunkt $M$ der Strecke $AB$ mit $A(5\,|\,0\,|\,-4)$ und $B(1\,|\,2\,|\,-10)$.

**Ergebnis:** m_1 = 3, m_2 = 1, m_3 = -7

**Lösungsweg:** $\vec M=\tfrac12(\vec A+\vec B)=\tfrac12\begin{pmatrix}6\\2\\-14\end{pmatrix}=\begin{pmatrix}3\\1\\-7\end{pmatrix}$

**Beispiel 5:** Berechne den Schwerpunkt $S$ des Dreiecks $A(1\,|\,-2\,|\,0),\;B(4\,|\,1\,|\,-5),\;C(-5\,|\,1\,|\,8)$.

**Ergebnis:** s_1 = 0, s_2 = 0, s_3 = 1

**Lösungsweg:** $\vec S=\tfrac13(\vec A+\vec B+\vec C)=\tfrac13\begin{pmatrix}0\\0\\3\end{pmatrix}=\begin{pmatrix}0\\0\\1\end{pmatrix}$

**Beispiel 6:** Berechne den Schwerpunkt $S$ des Dreiecks $A(-3\,|\,5\,|\,-3),\;B(-5\,|\,-1\,|\,-2),\;C(-1\,|\,2\,|\,11)$.

**Ergebnis:** s_1 = -3, s_2 = 2, s_3 = 2

**Lösungsweg:** $\vec S=\tfrac13(\vec A+\vec B+\vec C)=\tfrac13\begin{pmatrix}-9\\6\\6\end{pmatrix}=\begin{pmatrix}-3\\2\\2\end{pmatrix}$

## Prüfungsfragen mit Antworten

**Frage 1:** Wie macht man die Punktprobe bei einer Geraden?

**Antwort:** Punkt für $\vec x$ einsetzen, jede Zeile liefert ein $t$ – nur wenn alle $t$ gleich sind, liegt der Punkt auf der Geraden.

**Frage 2:** Wie bestimmt man die Lage zweier Geraden?

**Antwort:** 1. Richtungsvektoren Vielfache? → Punktprobe: **identisch** oder **echt parallel**. 2. Sonst gleichsetzen: Lösung → **schneidend**, keine → **windschief**.

**Frage 3:** Was heißt windschief?

**Antwort:** Weder parallel noch schneidend – gibt es nur im Raum.

**Frage 4:** Formel: Verbindungsvektor

**Antwort:** $\vec{AB}=\vec B-\vec A$

**Frage 5:** Formel: Länge (Betrag)

**Antwort:** $|\vec v|=\sqrt{v_1^2+v_2^2+v_3^2}$

**Frage 6:** Formel: Abstand zweier Punkte

**Antwort:** $d(A,B)=|\vec{AB}|$

**Frage 7:** Formel: Mittelpunkt

**Antwort:** $\vec M=\tfrac12(\vec A+\vec B)$

**Frage 8:** Formel: Schwerpunkt Dreieck

**Antwort:** $\vec S=\tfrac13(\vec A+\vec B+\vec C)$

**Frage 9:** Formel: Geradengleichung

**Antwort:** $g:\ \vec x=\vec P+t\,\vec r$

**Frage 10:** Formel: parallel/identisch

**Antwort:** $\vec r_1=k\cdot\vec r_2$


---

# Mathe – Skalarprodukt & Winkel

Quelldokument für die Klausurvorbereitung (Thema 3 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Das Skalarprodukt verrechnet zwei Vektoren zu **einer Zahl**. Diese Zahl verrät, wie sehr die Vektoren in dieselbe Richtung zeigen. Damit berechnest du **Winkel** und prüfst, ob etwas **senkrecht** steht – das brauchst du später für Normalenvektoren von Ebenen.

### 🛠️ Skalarprodukt berechnen

Komponenten paarweise multiplizieren und alles addieren: $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$.
Beispiel: $\begin{pmatrix}1\\2\\2\end{pmatrix}\cdot\begin{pmatrix}2\\-1\\2\end{pmatrix}=2-2+4=4$.
Vorzeichen deuten: **positiv** → spitzer Winkel, **null** → rechter Winkel, **negativ** → stumpfer Winkel.

### 🛠️ Winkel zwischen zwei Vektoren

[Grafik: Vorzeichen des Skalarprodukts: positiv bei spitzem, null bei rechtem, negativ bei stumpfem Winkel]

Am Vorzeichen siehst du sofort, was für ein Winkel es ist.

1. Skalarprodukt berechnen.
2. Beide Längen berechnen.
3. $\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$, dann $\alpha=\cos^{-1}(\dots)$ – Taschenrechner auf **DEG**.

Warum? Es gilt auch $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\alpha$. Teilt man durch die Längen, bleibt nur noch der Kosinus des Winkels übrig.
Beispiel von oben: $|\vec a|=\sqrt{1+4+4}=3$, $|\vec b|=\sqrt{4+1+4}=3$ → $\cos\alpha=\frac49$ → $\alpha\approx63{,}61°$.

### 🛠️ Parameter so bestimmen, dass Vektoren senkrecht sind

Senkrecht heißt $\cos90°=0$, also **Skalarprodukt = 0**. Skalarprodukt mit der Unbekannten aufschreiben, gleich null setzen, nach ihr auflösen.
Beispiel: $\begin{pmatrix}2\\1\\3\end{pmatrix}\cdot\begin{pmatrix}a\\4\\-2\end{pmatrix}=2a+4-6=0\Rightarrow a=1$.

### ⚠️ Typische Fehler

- Taschenrechner im Bogenmaß (RAD) → Winkel wie 1,11 statt 63,6°.
- Wurzel bei der Länge vergessen.
- Innenwinkel im Dreieck bei A: Vektoren müssen **beide von A weg** zeigen ($\vec{AB}$ und $\vec{AC}$), sonst bekommst du den Außenwinkel.

## Spickzettel: das Wichtigste kompakt

### Skalarprodukt

$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a|\,|\vec b|\cos\alpha$ (Ergebnis ist eine **Zahl**!)

### Orthogonal

$\vec a\perp\vec b\iff\vec a\cdot\vec b=0$

### Winkel

$\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$. Innenwinkel im Dreieck bei A: Vektoren $\vec{AB}$ und $\vec{AC}$ nehmen.

## Formeln

| Skalarprodukt | $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$ |
|---|---|
| geometrisch | $\vec a\cdot\vec b=/\vec a/\,/\vec b/\cos\alpha$ |
| Winkel | $\cos\alpha=\dfrac{\vec a\cdot\vec b}{/\vec a/\,/\vec b/}$ |
| orthogonal | $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Berechne das Skalarprodukt $\begin{pmatrix}3\\5\\-1\end{pmatrix}\cdot\begin{pmatrix}-4\\2\\-5\end{pmatrix}$.

**Ergebnis:** \vec a\cdot\vec b = 3

**Lösungsweg:** Komponentenweise multiplizieren und addieren: $3\cdot(-4)+5\cdot2+(-1)\cdot(-5)=3$

**Beispiel 2:** Berechne das Skalarprodukt $\begin{pmatrix}-1\\5\\3\end{pmatrix}\cdot\begin{pmatrix}-1\\-5\\-2\end{pmatrix}$.

**Ergebnis:** \vec a\cdot\vec b = -30

**Lösungsweg:** Komponentenweise multiplizieren und addieren: $(-1)\cdot(-1)+5\cdot(-5)+3\cdot(-2)=-30$

**Beispiel 3:** Berechne den Winkel $\alpha$ (in Grad) zwischen $\vec a=\begin{pmatrix}-2\\-1\\3\end{pmatrix}$ und $\vec b=\begin{pmatrix}1\\3\\2\end{pmatrix}$.

**Ergebnis:** \alpha\ (°) = 85,904

**Lösungsweg:** $\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}=\dfrac{1}{\sqrt{14}\cdot\sqrt{14}}\approx0{,}07$ ⇒ $\alpha\approx85{,}9°$

**Beispiel 4:** Berechne den Winkel $\alpha$ (in Grad) zwischen $\vec a=\begin{pmatrix}2\\3\\1\end{pmatrix}$ und $\vec b=\begin{pmatrix}0\\-4\\0\end{pmatrix}$.

**Ergebnis:** \alpha\ (°) = 143,301

**Lösungsweg:** $\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}=\dfrac{-12}{\sqrt{14}\cdot\sqrt{16}}\approx-0{,}8$ ⇒ $\alpha\approx143{,}3°$

**Beispiel 5:** Bestimme $a$ so, dass $\begin{pmatrix}2\\0\\-4\end{pmatrix}$ und $\begin{pmatrix}a\\-2\\-4\end{pmatrix}$ orthogonal sind.

**Ergebnis:** a = -8

**Lösungsweg:** Orthogonal ⇔ Skalarprodukt $=0$: $2\cdot a+0\cdot (-2)+(-4)\cdot (-4)=0$ ⇒ $a=-8$

**Beispiel 6:** Bestimme $a$ so, dass $\begin{pmatrix}2\\-1\\0\end{pmatrix}$ und $\begin{pmatrix}a\\-4\\-1\end{pmatrix}$ orthogonal sind.

**Ergebnis:** a = -2

**Lösungsweg:** Orthogonal ⇔ Skalarprodukt $=0$: $2\cdot a+(-1)\cdot (-4)+0\cdot (-1)=0$ ⇒ $a=-2$

## Prüfungsfragen mit Antworten

**Frage 1:** Was kommt beim Skalarprodukt heraus?

**Antwort:** Eine **Zahl** (kein Vektor).

**Frage 2:** Welche Vektoren nimmt man für den Innenwinkel bei $A$ im Dreieck $ABC$?

**Antwort:** $\vec{AB}$ und $\vec{AC}$ (beide von $A$ aus).

**Frage 3:** Formel: Skalarprodukt

**Antwort:** $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$

**Frage 4:** Formel: geometrisch

**Antwort:** $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\alpha$

**Frage 5:** Formel: Winkel

**Antwort:** $\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$

**Frage 6:** Formel: orthogonal

**Antwort:** $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$


---

# Mathe – Ebenen & Vektorprodukt

Quelldokument für die Klausurvorbereitung (Thema 4 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Eine Ebene ist eine unendlich große, flache Fläche im Raum (Dach, Böschung, Wand). Am bequemsten rechnet man mit der **Koordinatenform** $n_1x_1+n_2x_2+n_3x_3=d$. Dafür braucht man einen **Normalenvektor** $\vec n$, der senkrecht auf der Ebene steht – und den liefert das **Vektorprodukt**.

### 🛠️ Vektorprodukt berechnen

$$\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}$$Merkhilfe: Für die 1. Zeile Zeile 1 abdecken und „über Kreuz“ rechnen (2·3 − 3·2); für die 2. Zeile mit 3 und 1, für die 3. mit 1 und 2.
**Probe:** Das Ergebnis muss mit $\vec a$ und $\vec b$ Skalarprodukt 0 ergeben – denn es steht ja auf beiden senkrecht.

✍️ Beispiel

$\begin{pmatrix}1\\2\\0\end{pmatrix}\times\begin{pmatrix}2\\1\\1\end{pmatrix}=\begin{pmatrix}2\cdot1-0\cdot1\\0\cdot2-1\cdot1\\1\cdot1-2\cdot2\end{pmatrix}=\begin{pmatrix}2\\-1\\-3\end{pmatrix}$. Probe: $2-2+0=0$ ✓, $4-1-3=0$ ✓

### 🛠️ Ebene durch drei Punkte → Koordinatenform

[Grafik: Ebene mit zwei Spannvektoren u und v und dem Normalenvektor n, der auf beiden senkrecht steht]

Das Vektorprodukt liefert einen Vektor, der auf beiden Spannvektoren senkrecht steht.

1. Zwei Spannvektoren: $\vec u=\vec{AB}$, $\vec v=\vec{AC}$.
2. $\vec n=\vec u\times\vec v$.
3. $d$ berechnen, indem du einen Punkt einsetzt: $d=\vec n\cdot\vec A$.
4. Probe mit B und C.

Beispiel: $A(1|1|0),B(2|3|0),C(3|2|1)$: $\vec u=\begin{pmatrix}1\\2\\0\end{pmatrix}$, $\vec v=\begin{pmatrix}2\\1\\1\end{pmatrix}$, $\vec n=\begin{pmatrix}2\\-1\\-3\end{pmatrix}$, $d=2-1-0=1$ → $E:\ 2x_1-x_2-3x_3=1$. Probe C: $6-2-3=1$ ✓

### 🛠️ Spurpunkte

Ein Spurpunkt liegt auf einer Koordinatenachse, dort sind die **anderen beiden Koordinaten 0**. Also zwei Koordinaten null setzen und die dritte ausrechnen.
$2x_1-x_2-3x_3=6$: $S_1(3|0|0)$, $S_2(0|-6|0)$, $S_3(0|0|-2)$.

### 🛠️ Lage Gerade – Ebene

[Grafik: Lage Gerade und Ebene: Schnittpunkt, parallel, liegt in der Ebene]

Ein t heißt Schnittpunkt. Fällt t weg, ist die Gerade parallel (0 = 5) oder liegt in der Ebene (0 = 0).

Gerade zeilenweise in die Koordinatenform einsetzen und nach $t$ auflösen:

- eindeutiges $t$ → **Schnittpunkt** (t in die Gerade einsetzen)
- $t$ fällt weg und es bleibt etwas Falsches ($0=5$) → **parallel**
- $t$ fällt weg und es bleibt etwas Wahres ($0=0$) → Gerade **liegt in** der Ebene

Schnelltest vorab: $\vec n\cdot\vec r=0$ heißt, die Richtung der Geraden steht senkrecht auf $\vec n$ – also läuft sie parallel zur Ebene.

### 🛠️ Schnittgerade zweier Ebenen

Die Schnittgerade liegt in beiden Ebenen, steht also auf **beiden** Normalenvektoren senkrecht → Richtung $\vec n_1\times\vec n_2$.

### 🛠️ Pyramidenvolumen

$V=\frac16|(\vec{AB}\times\vec{AC})\cdot\vec{AS}|$. Warum $\frac16$? $|(\vec a\times\vec b)\cdot\vec c|$ ist das Volumen eines schiefen Quaders (Spat). Ein Dreieck ist die Hälfte des Parallelogramms, eine Pyramide ein Drittel des Prismas: $\frac12\cdot\frac13=\frac16$.

### 🛠️ Ebene parallel zu einer Achse

Wenn die Ebene parallel zur $x_1$-Achse verläuft, kann man in Achsenrichtung beliebig weit gehen → $\vec e_1=\begin{pmatrix}1\\0\\0\end{pmatrix}$ ist ein Spannvektor. Also $\vec n=\vec{PQ}\times\vec e_1$, dann wie oben $d$ bestimmen.

### ⚠️ Typische Fehler

- Mittlere Komponente des Vektorprodukts: $a_3b_1-a_1b_3$ (nicht umgekehrt!).
- Probe mit dem Skalarprodukt vergessen.
- Bei Spurpunkten durch einen Koeffizienten 0 teilen: Fehlt z. B. $x_3$ in der Gleichung, gibt es keinen Spurpunkt auf der $x_3$-Achse.

## Spickzettel: das Wichtigste kompakt

### Vektorprodukt

$\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}$ steht senkrecht auf $\vec a,\vec b$; Länge = Parallelogrammfläche. $\vec a\times\vec b=-\vec b\times\vec a$.

### Ebenenformen

Parameterform $\vec x=\vec A+s\vec u+t\vec v$ · Normalenform $\vec n\cdot(\vec x-\vec A)=0$ · **Koordinatenform** $n_1x_1+n_2x_2+n_3x_3=d$ mit $\vec n=\vec u\times\vec v$, $d=\vec n\cdot\vec A$.

### Spurpunkte

Zwei Koordinaten 0 setzen.

### Gerade & Ebene

$\vec n\cdot\vec r\neq0$ → Schnittpunkt (g einsetzen). $=0$ → parallel oder liegt drin (Punktprobe).

### Pyramide / Spat

$V_{\text{Pyr}}=\frac16|(\vec{AB}\times\vec{AC})\cdot\vec{AS}|$ (Dreiecksgrundfläche), $V_{\text{Spat}}=|(\vec a\times\vec b)\cdot\vec c|$.

### Ebene parallel zu einer Achse

Achsenrichtung (z.B. $\vec e_1$) ist ein Spannvektor ⇒ $\vec n=\vec{PQ}\times\vec e_1$.

### Zwei Ebenen

Schnittgerade hat Richtung $\vec n_1\times\vec n_2$. Beispiel: $y+z=4$ und $x+y+2z=4$ ⇒ LGS mit Parameter $z=t$ lösen.

## Formeln

| Vektorprodukt | $\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}$ |
|---|---|
| Parallelogramm / Dreieck | $A=/\vec a\times\vec b/$, $\ A_\triangle=\tfrac12/\vec{AB}\times\vec{AC}/$ |
| Parameterform | $\vec x=\vec A+s\vec u+t\vec v$ |
| Normalenform | $\vec n\cdot(\vec x-\vec A)=0$ |
| Koordinatenform | $n_1x_1+n_2x_2+n_3x_3=d$ mit $\vec n=\vec u\times\vec v$, $d=\vec n\cdot\vec A$ |
| Gerade ∥ Ebene | $\vec n\cdot\vec r=0$ (sonst Schnittpunkt) |
| Schnittgerade zweier Ebenen | Richtung $\vec n_1\times\vec n_2$ |
| Spatvolumen | $V=/(\vec a\times\vec b)\cdot\vec c/$ |
| Pyramide (Dreieck als Grundfläche) | $V=\tfrac16/(\vec{AB}\times\vec{AC})\cdot\vec{AS}/$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Berechne das Vektorprodukt $\begin{pmatrix}2\\-2\\4\end{pmatrix}\times\begin{pmatrix}1\\-2\\1\end{pmatrix}$.

**Ergebnis:** c_1 = 6, c_2 = 2, c_3 = -2

**Lösungsweg:** $\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}=\begin{pmatrix}(-2)\cdot1-4\cdot(-2)\\4\cdot1-2\cdot1\\2\cdot(-2)-(-2)\cdot1\end{pmatrix}=\begin{pmatrix}6\\2\\-2\end{pmatrix}$
Der Ergebnisvektor steht senkrecht auf $\vec a$ und $\vec b$.

**Beispiel 2:** Berechne das Vektorprodukt $\begin{pmatrix}-3\\3\\-2\end{pmatrix}\times\begin{pmatrix}4\\1\\1\end{pmatrix}$.

**Ergebnis:** c_1 = 5, c_2 = -5, c_3 = -15

**Lösungsweg:** $\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}=\begin{pmatrix}3\cdot1-(-2)\cdot1\\(-2)\cdot4-(-3)\cdot1\\(-3)\cdot1-3\cdot4\end{pmatrix}=\begin{pmatrix}5\\-5\\-15\end{pmatrix}$
Der Ergebnisvektor steht senkrecht auf $\vec a$ und $\vec b$.

**Beispiel 3:** Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$ der Ebene durch $A(-3\,|\,-1\,|\,0),\;B(-1\,|\,0\,|\,3),\;C(0\,|\,3\,|\,-2)$.
(Jedes Vielfache wird akzeptiert.)

**Ergebnis:** a = NaN, b = NaN, c = NaN, d = NaN

**Lösungsweg:** Spannvektoren $\vec{AB}=\begin{pmatrix}2\\1\\3\end{pmatrix},\ \vec{AC}=\begin{pmatrix}3\\4\\-2\end{pmatrix}$.
Normalenvektor $\vec n=\vec{AB}\times\vec{AC}$, gekürzt: $\begin{pmatrix}-14\\13\\5\end{pmatrix}$.
$d$ durch Einsetzen von A: $d=\vec n\cdot\vec A=29$
$E:\;-14x_1 + 13x_2 + 5x_3=29$

**Beispiel 4:** Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$ der Ebene durch $A(3\,|\,-1\,|\,-3),\;B(-3\,|\,2\,|\,-1),\;C(-1\,|\,-2\,|\,-3)$.
(Jedes Vielfache wird akzeptiert.)

**Ergebnis:** a = NaN, b = NaN, c = NaN, d = NaN

**Lösungsweg:** Spannvektoren $\vec{AB}=\begin{pmatrix}-6\\3\\2\end{pmatrix},\ \vec{AC}=\begin{pmatrix}-4\\-1\\0\end{pmatrix}$.
Normalenvektor $\vec n=\vec{AB}\times\vec{AC}$, gekürzt: $\begin{pmatrix}1\\-4\\9\end{pmatrix}$.
$d$ durch Einsetzen von A: $d=\vec n\cdot\vec A=-20$
$E:\;x_1 - 4x_2 + 9x_3=-20$

**Beispiel 5:** Berechne die Spurpunkte (Schnitt mit den Achsen) von $E:\;3x_1 + 2x_2 + 3x_3=12$.
Gib jeweils die Achsenkoordinate an.

**Ergebnis:** S_1 auf x_1 = 4, S_2 auf x_2 = 6, S_3 auf x_3 = 4

**Lösungsweg:** Zwei Koordinaten $0$ setzen, z.B. $x_2=x_3=0$: $3x_1=12\Rightarrow x_1=4$.
$S_1(4\,|\,0\,|\,0),\;S_2(0\,|\,6\,|\,0),\;S_3(0\,|\,0\,|\,4)$ – verbunden ergeben sie das „Spurdreieck“.

**Beispiel 6:** Berechne die Spurpunkte (Schnitt mit den Achsen) von $E:\;-3x_1 + 3x_2 + x_3=6$.
Gib jeweils die Achsenkoordinate an.

**Ergebnis:** S_1 auf x_1 = -2, S_2 auf x_2 = 2, S_3 auf x_3 = 6

**Lösungsweg:** Zwei Koordinaten $0$ setzen, z.B. $x_2=x_3=0$: $-3x_1=6\Rightarrow x_1=-2$.
$S_1(-2\,|\,0\,|\,0),\;S_2(0\,|\,2\,|\,0),\;S_3(0\,|\,0\,|\,6)$ – verbunden ergeben sie das „Spurdreieck“.

**Beispiel 7:** Bestimme einen Richtungsvektor der Schnittgeraden von$$E_1:\;2x_1 + 2x_2=2,\quad E_2:\;-x_1 + 2x_2 - x_3=5$$(Jedes Vielfache zählt.)

**Ergebnis:** r_1 = NaN, r_2 = NaN, r_3 = NaN

**Lösungsweg:** Die Schnittgerade liegt in beiden Ebenen ⇒ ihr Richtungsvektor steht senkrecht auf beiden Normalenvektoren:
$\vec r=\vec n_1\times\vec n_2=\begin{pmatrix}2\\2\\0\end{pmatrix}\times\begin{pmatrix}-1\\2\\-1\end{pmatrix}=\begin{pmatrix}-2\\2\\6\end{pmatrix}$ (gekürzt $\begin{pmatrix}-1\\1\\3\end{pmatrix}$).
Alternativ: LGS aus beiden Gleichungen mit Parameter lösen.

**Beispiel 8:** Bestimme einen Richtungsvektor der Schnittgeraden von$$E_1:\;-x_1 + x_2 - 2x_3=-5,\quad E_2:\;x_1 - x_2 + x_3=2$$(Jedes Vielfache zählt.)

**Ergebnis:** r_1 = NaN, r_2 = NaN, r_3 = NaN

**Lösungsweg:** Die Schnittgerade liegt in beiden Ebenen ⇒ ihr Richtungsvektor steht senkrecht auf beiden Normalenvektoren:
$\vec r=\vec n_1\times\vec n_2=\begin{pmatrix}-1\\1\\-2\end{pmatrix}\times\begin{pmatrix}1\\-1\\1\end{pmatrix}=\begin{pmatrix}-1\\-1\\0\end{pmatrix}$ (gekürzt $\begin{pmatrix}-1\\-1\\0\end{pmatrix}$).
Alternativ: LGS aus beiden Gleichungen mit Parameter lösen.

**Beispiel 9:** Eine Pyramide hat die Grundfläche $A(3\,|\,-3\,|\,-1),;B(1\,|\,-1\,|\,3),;C(-1\,|\,-2\,|\,-3)$ und die Spitze $S(-2\,|\,-1\,|\,2)$. Berechne ihr Volumen.

**Ergebnis:** V = 3

**Lösungsweg:** Spatprodukt: $V=\frac16\left|(\vec{AB}\times\vec{AC})\cdot\vec{AS}\right|$
$\vec{AB}\times\vec{AC}=\begin{pmatrix}-2\\2\\4\end{pmatrix}\times\begin{pmatrix}-4\\1\\-2\end{pmatrix}=\begin{pmatrix}-8\\-20\\6\end{pmatrix}$, $\cdot\,\begin{pmatrix}-5\\2\\3\end{pmatrix}=18$ ⇒ $V=\frac{18}{6}\approx3$ (wie Klausur 2b)

**Beispiel 10:** Eine Pyramide hat die Grundfläche $A(-3\,|\,-3\,|\,0),;B(3\,|\,2\,|\,-1),;C(1\,|\,-1\,|\,2)$ und die Spitze $S(1\,|\,3\,|\,-2)$. Berechne ihr Volumen.

**Ergebnis:** V = 5,333

**Lösungsweg:** Spatprodukt: $V=\frac16\left|(\vec{AB}\times\vec{AC})\cdot\vec{AS}\right|$
$\vec{AB}\times\vec{AC}=\begin{pmatrix}6\\5\\-1\end{pmatrix}\times\begin{pmatrix}4\\2\\2\end{pmatrix}=\begin{pmatrix}12\\-16\\-8\end{pmatrix}$, $\cdot\,\begin{pmatrix}4\\6\\-2\end{pmatrix}=-32$ ⇒ $V=\frac{32}{6}\approx5{,}33$ (wie Klausur 2b)

**Beispiel 11:** Eine Ebene enthält $P(3\,|\,0\,|\,3)$ und $Q(0\,|\,-2\,|\,2)$ und verläuft parallel zur $x_1$-Achse. Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$.
(Jedes Vielfache zählt.)

**Ergebnis:** a = NaN, b = NaN, c = NaN, d = NaN

**Lösungsweg:** Spannvektoren: $\vec{PQ}=\begin{pmatrix}-3\\-2\\-1\end{pmatrix}$ und die Achsenrichtung $\vec e_1$. $\vec n=\vec{PQ}\times\vec e_1$ ⇒ (gekürzt) $\begin{pmatrix}0\\-1\\2\end{pmatrix}$, $d=\vec n\cdot\vec P=6$
$E:;-x_2 + 2x_3=6$ (wie Klausur 2d, Damm)

**Beispiel 12:** Eine Ebene enthält $P(2\,|\,4\,|\,-3)$ und $Q(-1\,|\,0\,|\,3)$ und verläuft parallel zur $x_1$-Achse. Bestimme eine Koordinatenform $ax_1+bx_2+cx_3=d$.
(Jedes Vielfache zählt.)

**Ergebnis:** a = NaN, b = NaN, c = NaN, d = NaN

**Lösungsweg:** Spannvektoren: $\vec{PQ}=\begin{pmatrix}-3\\-4\\6\end{pmatrix}$ und die Achsenrichtung $\vec e_1$. $\vec n=\vec{PQ}\times\vec e_1$ ⇒ (gekürzt) $\begin{pmatrix}0\\3\\2\end{pmatrix}$, $d=\vec n\cdot\vec P=6$
$E:;3x_2 + 2x_3=6$ (wie Klausur 2d, Damm)

## Prüfungsfragen mit Antworten

**Frage 1:** Wie findet man die Spurpunkte einer Ebene?

**Antwort:** Je zwei Koordinaten 0 setzen und die dritte ausrechnen.

**Frage 2:** Wie prüft man die Lage von Gerade und Ebene?

**Antwort:** $\vec n\cdot\vec r\neq0$ → Schnittpunkt (Gerade einsetzen). $\vec n\cdot\vec r=0$ → parallel oder liegt drin (Punktprobe).

**Frage 3:** Wie hängen $\vec a\times\vec b$ und $\vec b\times\vec a$ zusammen?

**Antwort:** $\vec a\times\vec b=-\vec b\times\vec a$ – steht senkrecht auf beiden, Länge = Parallelogrammfläche.

**Frage 4:** Formel: Vektorprodukt

**Antwort:** $\vec a\times\vec b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}$

**Frage 5:** Formel: Parallelogramm / Dreieck

**Antwort:** $A=|\vec a\times\vec b|$, $\ A_\triangle=\tfrac12|\vec{AB}\times\vec{AC}|$

**Frage 6:** Formel: Parameterform

**Antwort:** $\vec x=\vec A+s\vec u+t\vec v$

**Frage 7:** Formel: Normalenform

**Antwort:** $\vec n\cdot(\vec x-\vec A)=0$

**Frage 8:** Formel: Koordinatenform

**Antwort:** $n_1x_1+n_2x_2+n_3x_3=d$ mit $\vec n=\vec u\times\vec v$, $d=\vec n\cdot\vec A$

**Frage 9:** Formel: Gerade ∥ Ebene

**Antwort:** $\vec n\cdot\vec r=0$ (sonst Schnittpunkt)

**Frage 10:** Formel: Schnittgerade zweier Ebenen

**Antwort:** Richtung $\vec n_1\times\vec n_2$

**Frage 11:** Formel: Spatvolumen

**Antwort:** $V=|(\vec a\times\vec b)\cdot\vec c|$

**Frage 12:** Formel: Pyramide (Dreieck als Grundfläche)

**Antwort:** $V=\tfrac16|(\vec{AB}\times\vec{AC})\cdot\vec{AS}|$


---

# Mathe – Abstände

Quelldokument für die Klausurvorbereitung (Thema 5 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Abstand heißt immer: **kürzeste** Entfernung – und die kürzeste Strecke steht immer **senkrecht** auf dem Objekt. Deshalb tauchen hier Normalenvektor, Skalarprodukt und Vektorprodukt wieder auf.

### 🛠️ Punkt – Ebene (Hesse-Formel)

[Grafik: Abstand Punkt Ebene: das Lot von P auf die Ebene]

Jeder schräge Weg ist länger. Der Abstand steht immer senkrecht und zeigt in Richtung von n.

1. Ebene in Koordinatenform $n_1x_1+n_2x_2+n_3x_3=d$.
2. Punkt in die **linke** Seite einsetzen und $d$ abziehen.
3. Betrag nehmen und durch $|\vec n|$ teilen.

Warum? Setzt man einen Punkt ein, kommt 0 heraus, wenn er in der Ebene liegt – sonst etwas, das proportional zu seinem Abstand ist. Teilen durch $|\vec n|$ macht daraus genau den Abstand.

✍️ Beispiel (Probeklausur)

$P(1|-1|0)$, $E:\ x_1-8x_2+4x_3=0$: $|\vec n|=\sqrt{1+64+16}=9$, $d=\frac{|1+8+0-0|}{9}=1$.

### 🛠️ Punkt – Gerade

[Grafik: Abstand Punkt Gerade: d ist die Höhe des Parallelogramms aus Richtungsvektor r und Verbindung P nach Q]

Parallelogrammfläche geteilt durch die Grundseite |r| ergibt die Höhe. Das ist der Abstand d.

**Weg 1 (Formel):** $d=\dfrac{|(\vec Q-\vec P)\times\vec r|}{|\vec r|}$ – die Länge des Vektorprodukts ist eine Parallelogrammfläche, geteilt durch die Grundseite $|\vec r|$ bleibt die Höhe = Abstand.
**Weg 2 (Lotfußpunkt):** allgemeiner Geradenpunkt $F=\vec P+t\vec r$; die Verbindung $\vec{FQ}$ muss senkrecht zu $\vec r$ sein → $(\vec Q-\vec F)\cdot\vec r=0$ nach $t$ auflösen; Abstand $=|\vec{FQ}|$.

✍️ Beispiel

Gerade = $x_1$-Achse ($\vec P=\vec 0$, $\vec r=\begin{pmatrix}1\\0\\0\end{pmatrix}$), $Q(0|3|4)$: $\vec Q\times\vec r=\begin{pmatrix}0\\4\\-3\end{pmatrix}$, Länge 5, $|\vec r|=1$ → $d=5$.

### 🛠️ Windschiefe Geraden

[Grafik: Abstand windschiefer Geraden: das gemeinsame Lot zwischen zwei parallelen Ebenen]

Beide Geraden liegen in parallelen Ebenen. Der Abstand der Ebenen ist der Abstand der Geraden.

1. $\vec n=\vec r_1\times\vec r_2$ steht auf beiden Geraden senkrecht.
2. Verbindung zweier beliebiger Punkte $\vec P_2-\vec P_1$ auf diese Richtung projizieren: $d=\dfrac{|(\vec P_2-\vec P_1)\cdot\vec n|}{|\vec n|}$.

Bild dazu: Man legt durch die eine Gerade eine Ebene parallel zur anderen – dann ist es wieder „Punkt – Ebene“.
Beispiel: $g$ = $x_1$-Achse, $h:\vec x=\begin{pmatrix}0\\0\\3\end{pmatrix}+s\begin{pmatrix}0\\1\\0\end{pmatrix}$: $\vec n=\begin{pmatrix}0\\0\\1\end{pmatrix}$, $d=|3|/1=3$.

### ⚠️ Typische Fehler

- Betrag vergessen → negativer Abstand.
- Nicht durch $|\vec n|$ geteilt.
- Das $d$ der Ebenengleichung mit dem gesuchten Abstand $d$ verwechselt.

## Spickzettel: das Wichtigste kompakt

### Punkt – Ebene (Hesse)

$d=\dfrac{|n_1p_1+n_2p_2+n_3p_3-d|}{|\vec n|}$

### Punkt – Gerade

Lotfußpunkt $F=\vec P+t\vec r$ mit $(\vec F-\vec Q)\cdot\vec r=0$, dann $d=|\vec{FQ}|$. Oder $d=\dfrac{|(\vec Q-\vec P)\times\vec r|}{|\vec r|}$.

### Windschiefe Geraden

$\vec n=\vec r_1\times\vec r_2$, $d=\dfrac{|(\vec P_2-\vec P_1)\cdot\vec n|}{|\vec n|}$. Proxima $L_1,L_2$: $\vec{L_1L_2}$ senkrecht zu beiden Richtungen.

## Formeln

| Punkt – Ebene (Hesse) | $d=\dfrac{/n_1p_1+n_2p_2+n_3p_3-d_E/}{/\vec n/}$ für $E:\ n_1x_1+n_2x_2+n_3x_3=d_E$ |
|---|---|
| Punkt $Q$ – Gerade $\vec P+t\vec r$ | $d=\dfrac{/(\vec Q-\vec P)\times\vec r/}{/\vec r/}$ |
| Lotfußpunkt $F$ | $(\vec F-\vec Q)\cdot\vec r=0$, dann $d=/\vec{FQ}/$ |
| windschiefe Geraden | $\vec n=\vec r_1\times\vec r_2,\quad d=\dfrac{/(\vec P_2-\vec P_1)\cdot\vec n/}{/\vec n/}$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Berechne den Abstand von $P(-1\,|\,4\,|\,2)$ zur Ebene $E:\;-6x_1 + 9x_2 + 2x_3=-11$.

**Ergebnis:** d = 5,182

**Lösungsweg:** Hessesche Normalform: durch $|\vec n|=\sqrt{121}=11$ teilen.
$d=\dfrac{|-6p_1 + 9p_2 + 2p_3-(-11)|}{11}=\dfrac{|46-(-11)|}{11}=5{,}18$

**Beispiel 2:** Berechne den Abstand von $P(4\,|\,2\,|\,-1)$ zur Ebene $E:\;-3x_1 - 4x_3=-9$.

**Ergebnis:** d = 0,2

**Lösungsweg:** Hessesche Normalform: durch $|\vec n|=\sqrt{25}=5$ teilen.
$d=\dfrac{|-3p_1 - 4p_3-(-9)|}{5}=\dfrac{|-8-(-9)|}{5}=0{,}2$

**Beispiel 3:** Berechne den Abstand von $Q(5\,|\,-5\,|\,5)$ zur Geraden $g:\vec x=\begin{pmatrix}-1\\1\\2\end{pmatrix}+t\begin{pmatrix}2\\2\\-3\end{pmatrix}$.

**Ergebnis:** d = 8,731

**Lösungsweg:** Lotfußpunkt $F$: $\vec{FQ}\perp\vec r$ ⇒ $(\vec P+t\vec r-\vec Q)\cdot\vec r=0$ ⇒ $t=\dfrac{(\vec Q-\vec P)\cdot\vec r}{\vec r\cdot\vec r}=\dfrac{-9}{17}$
$F\approx(-2{,}06\,|\,-0{,}06\,|\,3{,}59)$, $d=|\vec{FQ}|\approx8{,}73$
Alternativ: $d=\dfrac{|(\vec Q-\vec P)\times\vec r|}{|\vec r|}$

**Beispiel 4:** Berechne den Abstand von $Q(-5\,|\,1\,|\,4)$ zur Geraden $g:\vec x=\begin{pmatrix}1\\-1\\3\end{pmatrix}+t\begin{pmatrix}-3\\-3\\-2\end{pmatrix}$.

**Ergebnis:** d = 6,038

**Lösungsweg:** Lotfußpunkt $F$: $\vec{FQ}\perp\vec r$ ⇒ $(\vec P+t\vec r-\vec Q)\cdot\vec r=0$ ⇒ $t=\dfrac{(\vec Q-\vec P)\cdot\vec r}{\vec r\cdot\vec r}=\dfrac{10}{22}$
$F\approx(-0{,}36\,|\,-2{,}36\,|\,2{,}09)$, $d=|\vec{FQ}|\approx6{,}04$
Alternativ: $d=\dfrac{|(\vec Q-\vec P)\times\vec r|}{|\vec r|}$

**Beispiel 5:** Berechne den Abstand der windschiefen Geraden$$g:\vec x=\begin{pmatrix}-2\\0\\-1\end{pmatrix}+t\begin{pmatrix}2\\2\\-2\end{pmatrix},\quad h:\vec x=\begin{pmatrix}3\\1\\3\end{pmatrix}+s\begin{pmatrix}-1\\2\\-1\end{pmatrix}$$

**Ergebnis:** d = 5,078

**Lösungsweg:** Gemeinsamer Normalenvektor $\vec n=\vec r_1\times\vec r_2=\begin{pmatrix}2\\4\\6\end{pmatrix}$, $|\vec n|=\sqrt{56}$.
$d=\dfrac{|(\vec P_2-\vec P_1)\cdot\vec n|}{|\vec n|}=\dfrac{|\begin{pmatrix}5\\1\\4\end{pmatrix}\cdot\begin{pmatrix}2\\4\\6\end{pmatrix}|}{\sqrt{56}}=\dfrac{38}{\sqrt{56}}\approx5{,}08$
Die Punkte kleinsten Abstands (Proxima) erhält man über $\vec{L_1L_2}\perp\vec r_1$ und $\perp\vec r_2$ (LGS).

**Beispiel 6:** Berechne den Abstand der windschiefen Geraden$$g:\vec x=\begin{pmatrix}-1\\-2\\1\end{pmatrix}+t\begin{pmatrix}1\\1\\-2\end{pmatrix},\quad h:\vec x=\begin{pmatrix}-1\\1\\3\end{pmatrix}+s\begin{pmatrix}-2\\1\\2\end{pmatrix}$$

**Ergebnis:** d = 2,228

**Lösungsweg:** Gemeinsamer Normalenvektor $\vec n=\vec r_1\times\vec r_2=\begin{pmatrix}4\\2\\3\end{pmatrix}$, $|\vec n|=\sqrt{29}$.
$d=\dfrac{|(\vec P_2-\vec P_1)\cdot\vec n|}{|\vec n|}=\dfrac{|\begin{pmatrix}0\\3\\2\end{pmatrix}\cdot\begin{pmatrix}4\\2\\3\end{pmatrix}|}{\sqrt{29}}=\dfrac{12}{\sqrt{29}}\approx2{,}23$
Die Punkte kleinsten Abstands (Proxima) erhält man über $\vec{L_1L_2}\perp\vec r_1$ und $\perp\vec r_2$ (LGS).

## Prüfungsfragen mit Antworten

**Frage 1:** Was gilt für die Verbindung der Lotfußpunkte zweier windschiefer Geraden?

**Antwort:** $\vec{L_1L_2}$ steht senkrecht auf beiden Richtungsvektoren.

**Frage 2:** Formel: Punkt – Ebene (Hesse)

**Antwort:** $d=\dfrac{|n_1p_1+n_2p_2+n_3p_3-d_E|}{|\vec n|}$ für $E:\ n_1x_1+n_2x_2+n_3x_3=d_E$

**Frage 3:** Formel: Punkt $Q$ – Gerade $\vec P+t\vec r$

**Antwort:** $d=\dfrac{|(\vec Q-\vec P)\times\vec r|}{|\vec r|}$

**Frage 4:** Formel: Lotfußpunkt $F$

**Antwort:** $(\vec F-\vec Q)\cdot\vec r=0$, dann $d=|\vec{FQ}|$

**Frage 5:** Formel: windschiefe Geraden

**Antwort:** $\vec n=\vec r_1\times\vec r_2,\quad d=\dfrac{|(\vec P_2-\vec P_1)\cdot\vec n|}{|\vec n|}$


---

# Mathe – Komplexe Zahlen – Basics

Quelldokument für die Klausurvorbereitung (Thema 6 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Bei $x^2=-1$ gibt es keine reelle Lösung. Man erfindet deshalb eine neue Zahl $i$ mit $i^2=-1$. Damit hat **jede** quadratische Gleichung Lösungen. Eine komplexe Zahl $z=a+bi$ besteht aus Realteil $a$ und Imaginärteil $b$ – man kann sie als **Punkt in einer Ebene** zeichnen.

### 🛠️ Rechnen

- **Plus/Minus:** Realteile und Imaginärteile getrennt: $(3+2i)+(1-i)=4+i$.
- **Mal:** ausmultiplizieren wie Klammern, dann $i^2=-1$ ersetzen: $(3+2i)(1-i)=3-3i+2i-2i^2=3-i+2=5-i$.
- **Geteilt:** mit dem **Konjugierten des Nenners** erweitern. Warum? $(c+di)(c-di)=c^2+d^2$ ist reell – so verschwindet $i$ aus dem Nenner.
$\dfrac{3+2i}{1-i}=\dfrac{(3+2i)(1+i)}{(1-i)(1+i)}=\dfrac{3+5i+2i^2}{2}=\dfrac{1+5i}{2}=0{,}5+2{,}5i$

### 🛠️ Gaußsche Zahlenebene (Klick-Aufgaben)

[Grafik: Gaußsche Zahlenebene mit z=2+i, dem Konjugierten 2−i, −z=−2−i und i·z=−1+2i]

Konjugieren spiegelt an der waagerechten Achse, −z am Ursprung, mal i dreht um 90°.

Realteil nach **rechts**, Imaginärteil nach **oben**: $2-3i$ liegt bei 2 rechts, 3 runter.

- $\bar z$ (konjugiert) = Spiegelung an der waagerechten Achse: Vorzeichen vor $i$ umdrehen.
- $-z$ = Spiegelung am Ursprung: beide Vorzeichen umdrehen.
- $i\cdot z$ = Drehung um 90° gegen den Uhrzeigersinn: $i(2+i)=2i+i^2=-1+2i$.

Erst ausrechnen, dann klicken!

### 🛠️ Quadratische Gleichungen

pq-Formel wie gewohnt: $z=-\frac p2\pm\sqrt{\frac{p^2}{4}-q}$. Ist der Ausdruck unter der Wurzel negativ: $\sqrt{-4}=\sqrt4\cdot\sqrt{-1}=2i$.

✍️ Beispiel

$z^2-6z+13=0$: $p=-6,\ q=13$ → $z=3\pm\sqrt{9-13}=3\pm\sqrt{-4}=3\pm2i$. Die beiden Lösungen sind immer zueinander konjugiert.

### ⚠️ Typische Fehler

- $i^2$ stehen lassen statt durch $-1$ ersetzen.
- Bei der Division nur den Nenner, nicht den Zähler mit dem Konjugierten multipliziert.
- Vorzeichen von $p$ in der pq-Formel: $-\frac p2$ bei $p=-6$ ist $+3$.

## Spickzettel: das Wichtigste kompakt

### Definition

$i^2=-1$, $z=a+bi$ mit Realteil $a$, Imaginärteil $b$. Konjugiert $\bar z=a-bi$, $z\bar z=a^2+b^2=|z|^2$.

### Rechnen

$+,-$: komponentenweise · $\cdot$: ausmultiplizieren, $i^2=-1$ · $:$ mit dem Konjugierten des Nenners erweitern.

### Gaußsche Zahlenebene

Re nach rechts, Im nach oben. $\bar z$ = Spiegelung an der x-Achse, $i\cdot z$ = Drehung um 90°.

### Quadratische Gleichungen

pq-Formel; ist die Diskriminante negativ: $\sqrt{-b^2}=bi$. Beispiel $z^2-6z+13=0\Rightarrow z=3\pm2i$. Bei komplexen Koeffizienten (z.B. $z^2-(1+i)z+i=0$) die Wurzel über die Polarform ziehen ⇒ $z\in\{1,i\}$.

## Formeln

| Imaginäre Einheit | $i^2=-1,\ i^3=-i,\ i^4=1$ |
|---|---|
| Konjugiert | $\bar z=a-bi$ |
| Betrag | $/z/=\sqrt{a^2+b^2},\quad z\bar z=/z/^2$ |
| Multiplikation | $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$ |
| Division | $\dfrac{z_1}{z_2}=\dfrac{z_1\,\bar z_2}{/z_2/^2}$ |
| pq-Formel | $z=-\tfrac p2\pm\sqrt{\tfrac{p^2}4-q}$, negativ: $\sqrt{-D}=i\sqrt D$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Berechne $(1 - 3i)\;+\;(-2 + i)$ und gib das Ergebnis als $a+bi$ an.

**Ergebnis:** Re = -1, Im = -2

**Lösungsweg:** Real- und Imaginärteil getrennt addieren: $-1 - 2i$

**Beispiel 2:** Berechne $(1 + 2i)\;-\;(-3 - i)$ und gib das Ergebnis als $a+bi$ an.

**Ergebnis:** Re = 4, Im = 3

**Lösungsweg:** Real- und Imaginärteil getrennt subtrahieren: $4 + 3i$

**Beispiel 3:** Löse $z^2 + 6z + 13=0$. Die Lösungen sind $z=u\pm vi$ – gib $u$ und $v>0$ an.

**Ergebnis:** u = -3, v = 2

**Lösungsweg:** pq-Formel: $z=-\tfrac p2\pm\sqrt{(\tfrac p2)^2-q}=-3\pm\sqrt{9-13}=-3\pm\sqrt{-4}=-3\pm2i$
Merke: $(z-u)^2=-v^2$, also $z=u\pm vi$. Bei reellen Koeffizienten sind die Lösungen konjugiert.

**Beispiel 4:** Löse $z^2 - 6z + 34=0$. Die Lösungen sind $z=u\pm vi$ – gib $u$ und $v>0$ an.

**Ergebnis:** u = 3, v = 5

**Lösungsweg:** pq-Formel: $z=-\tfrac p2\pm\sqrt{(\tfrac p2)^2-q}=3\pm\sqrt{9-34}=3\pm\sqrt{-25}=3\pm5i$
Merke: $(z-u)^2=-v^2$, also $z=u\pm vi$. Bei reellen Koeffizienten sind die Lösungen konjugiert.

## Prüfungsfragen mit Antworten

**Frage 1:** Was bedeuten $\bar z$ und $i\cdot z$ in der Gaußschen Zahlenebene?

**Antwort:** $\bar z$: Spiegelung an der reellen Achse · $i\cdot z$: Drehung um 90°

**Frage 2:** Wie dividiert man zwei komplexe Zahlen?

**Antwort:** Mit dem **Konjugierten des Nenners** erweitern – der Nenner wird reell ($|z_2|^2$).

**Frage 3:** Lösungen von $z^2-6z+13=0$?

**Antwort:** $z=3\pm2i$ (pq-Formel, $\sqrt{-4}=2i$)

**Frage 4:** Formel: Imaginäre Einheit

**Antwort:** $i^2=-1,\ i^3=-i,\ i^4=1$

**Frage 5:** Formel: Konjugiert

**Antwort:** $\bar z=a-bi$

**Frage 6:** Formel: Betrag

**Antwort:** $|z|=\sqrt{a^2+b^2},\quad z\bar z=|z|^2$

**Frage 7:** Formel: Multiplikation

**Antwort:** $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$

**Frage 8:** Formel: Division

**Antwort:** $\dfrac{z_1}{z_2}=\dfrac{z_1\,\bar z_2}{|z_2|^2}$

**Frage 9:** Formel: pq-Formel

**Antwort:** $z=-\tfrac p2\pm\sqrt{\tfrac{p^2}4-q}$, negativ: $\sqrt{-D}=i\sqrt D$


---

# Mathe – Polarform, Wurzeln & Log

Quelldokument für die Klausurvorbereitung (Thema 7 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Statt „wie weit rechts, wie weit oben“ beschreibt die Polarform eine komplexe Zahl durch **Länge $r$** und **Winkel $\varphi$** (gemessen von der positiven reellen Achse). Vorteil: Multiplizieren, Potenzieren und Wurzelziehen werden ganz einfach – **Längen multiplizieren, Winkel addieren**.

### 🛠️ $a+bi$ → Polarform

[Grafik: Komplexe Zahl z=−2+2i mit Betrag r und Winkel 135 Grad]

Der Taschenrechner zeigt nach rechts unten. Weil a negativ ist, kommen 180° dazu.

1. $r=\sqrt{a^2+b^2}$
2. $\varphi=\arctan\frac ba$
3. **Quadrant prüfen!** Ist $a<0$ (Punkt links), musst du $180°$ addieren – der Taschenrechner kennt nur die rechte Hälfte.

Beispiel $z=-2+2i$: $r=\sqrt8\approx2{,}83$, $\arctan\frac{2}{-2}=-45°$, aber $a<0$ → $\varphi=-45°+180°=135°$. Kontrolle mit Skizze: links oben, passt.

### 🛠️ Polarform → $a+bi$

$a=r\cos\varphi$, $b=r\sin\varphi$ (Euler: $e^{i\varphi}=\cos\varphi+i\sin\varphi$).
$2e^{i\pi/3}=2(\cos60°+i\sin60°)=2\left(\tfrac12+i\tfrac{\sqrt3}{2}\right)=1+i\sqrt3$.

### 🛠️ n-te Wurzeln: $z^n=w$

[Grafik: Die drei Lösungen von z³=8i liegen bei 30, 150 und 270 Grad auf einem Kreis mit Radius 2]

Startwinkel 90° : 3 = 30°, danach immer 360° : 3 = 120° weiter.

1. $w$ in Polarform: $r$, $\varphi$.
2. Betrag aller Lösungen: $\sqrt[n]{r}$.
3. Startwinkel $\frac{\varphi}{n}$, dann immer $\frac{360°}{n}$ weiter: $\varphi_k=\frac{\varphi}{n}+k\cdot\frac{360°}{n}$, $k=0,\dots,n-1$.

**Warum mehrere Lösungen?** Der Winkel $\varphi$ ist dasselbe wie $\varphi+360°$, $\varphi+720°$ … Beim Teilen durch $n$ ergeben diese aber verschiedene Winkel. Die $n$ Lösungen bilden ein regelmäßiges n-Eck.

✍️ Beispiel

$z^3=8i$: $r=8$, $\varphi=90°$ → Betrag $\sqrt[3]8=2$, Winkel $30°,\ 150°,\ 270°$. Probe für $270°$: $z=-2i$, $(-2i)^3=-8i^3=8i$ ✓

### 🛠️ Logarithmus: $e^z=w$

Mit $z=x+iy$ ist $e^z=e^x\cdot e^{iy}$ – also ist $e^x$ der Betrag und $y$ der Winkel von $w$:$$z=\ln r+i(\varphi+2k\pi)$$Beispiel $e^z=2i$: $r=2$, $\varphi=\frac\pi2$ → $z=\ln2+i\frac\pi2\approx0{,}693+1{,}571i$ (für $k=0$). Hier im **Bogenmaß** rechnen!

### ⚠️ Typische Fehler

- +180° bei negativem Realteil vergessen – häufigster Fehler überhaupt.
- Grad und Bogenmaß gemischt.
- Bei Wurzeln nur eine Lösung angegeben oder $360°$ nicht durch $n$ geteilt.

## Spickzettel: das Wichtigste kompakt

### Polarform

$z=r\,e^{i\varphi}=r(\cos\varphi+i\sin\varphi)$ mit $r=\sqrt{a^2+b^2}$, $\varphi=\arctan\frac ba$ **(+π bzw. +180°, falls $a<0$)**.
Multiplizieren: Beträge mal, Winkel plus. $|z^n|=|z|^n$.

### n-te Wurzeln

$z^n=r\,e^{i\varphi}\iff z_k=\sqrt[n]{r}\;e^{i\left(\frac{\varphi}{n}+\frac{2k\pi}{n}\right)}$, $k=0,\dots,n-1$ ⇒ genau $n$ Lösungen auf einem Kreis (regelmäßiges n-Eck).
Beispiel $z^4=1$: $z\in\{1,i,-1,-i\}$. Beispiel $z^3=\sqrt{32}-i\sqrt{32}$: $r=8$, $\varphi=-\frac\pi4$ ⇒ $z_k=2e^{i(-\frac{\pi}{12}+\frac23k\pi)}$.

### Logarithmus

$e^z=r\,e^{i\varphi}\iff z=\ln r+i(\varphi+2k\pi)$, weil $e^{2k\pi i}=1$ ($e^z$ ist $2\pi i$-periodisch).
Beispiel $e^z=-\sqrt{32}-i\sqrt{32}$: $r=8,\ \varphi=\frac{5\pi}4$ ⇒ $z=\ln8+i(\frac{5\pi}{4}+2k\pi)$.

## Formeln

| Polarform | $z=r\,e^{i\varphi}=r(\cos\varphi+i\sin\varphi)$ |
|---|---|
| Betrag & Winkel | $r=\sqrt{a^2+b^2},\ \varphi=\arctan\frac ba$ (+π falls $a<0$) |
| zurück in $a+bi$ | $a=r\cos\varphi,\ b=r\sin\varphi$ |
| Multiplizieren / Dividieren | $z_1z_2=r_1r_2\,e^{i(\varphi_1+\varphi_2)},\ \dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}e^{i(\varphi_1-\varphi_2)}$ |
| Potenz | $z^n=r^n\,e^{in\varphi}$ |
| n-te Wurzeln | $z_k=\sqrt[n]{r}\,e^{i\left(\frac{\varphi}{n}+\frac{2k\pi}{n}\right)},\ k=0,\dots,n-1$ |
| Logarithmus | $e^z=r\,e^{i\varphi}\iff z=\ln r+i(\varphi+2k\pi)$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Bringe $z=-2 - 2i$ in Polarform $z=r\,e^{i\varphi}$. Gib $r$ und $\varphi$ in Grad an.

**Ergebnis:** r = 2,828, \varphi\ (°) = 225

**Lösungsweg:** $r=|z|=\sqrt{(-2)^2+(-2)^2}=\sqrt{8}\approx2{,}83$
$\varphi=\arctan\frac{-2}{-2}$ $+180°$ (weil $a<0$!) $\approx225°$
Achtung: arctan liefert nur Winkel in $(-90°,90°)$ → Quadrant prüfen!

**Beispiel 2:** Bringe $z=-3 + 3i$ in Polarform $z=r\,e^{i\varphi}$. Gib $r$ und $\varphi$ in Grad an.

**Ergebnis:** r = 4,243, \varphi\ (°) = 135

**Lösungsweg:** $r=|z|=\sqrt{(-3)^2+3^2}=\sqrt{18}\approx4{,}24$
$\varphi=\arctan\frac{3}{-3}$ $+180°$ (weil $a<0$!) $\approx135°$
Achtung: arctan liefert nur Winkel in $(-90°,90°)$ → Quadrant prüfen!

**Beispiel 3:** Schreibe $z=\,e^{i\,\frac{\pi}{4}}$ in der Form $a+bi$.
Wurzeln als sqrt(3) oder Dezimalzahl.

**Ergebnis:** a = 0,707, b = 0,707

**Lösungsweg:** Euler: $e^{i\varphi}=\cos\varphi+i\sin\varphi$
$z=1\left(\cos \frac{\pi}{4}+i\sin \frac{\pi}{4}\right)=1\left(\tfrac{\sqrt2}{2}+i\cdot\left(\tfrac{\sqrt2}{2}\right)\right)\approx0{,}71 + 0{,}71i$

**Beispiel 4:** Schreibe $z=\,e^{i\,\frac{7\pi}{4}}$ in der Form $a+bi$.
Wurzeln als sqrt(3) oder Dezimalzahl.

**Ergebnis:** a = 0,707, b = -0,707

**Lösungsweg:** Euler: $e^{i\varphi}=\cos\varphi+i\sin\varphi$
$z=1\left(\cos \frac{7\pi}{4}+i\sin \frac{7\pi}{4}\right)=1\left(\tfrac{\sqrt2}{2}+i\cdot\left(-\tfrac{\sqrt2}{2}\right)\right)\approx0{,}71 - 0{,}71i$

**Beispiel 5:** Löse $z^{4}=-16i$. Gib für die Lösung $z_{1}$ den Betrag und den Winkel (Grad) an.
Lösungen $z_k$ für $k=0,\dots,3$, Winkel von $z^4$ in $[0°,360°)$.

**Ergebnis:** |z_1| = 2, \varphi_1\ (°) = 157,5

**Lösungsweg:** Polarform: $z^4=16\,e^{i\cdot270°}$. Wegen $e^{2k\pi i}=1$:
$z_k=\sqrt[4]{16}\;e^{i\left(\frac{270°+k\cdot360°}{4}\right)}$ ⇒ $|z_k|=2$, Winkel: $\varphi_0=67{,}5°$, $\varphi_1=157{,}5°$, $\varphi_2=247{,}5°$, $\varphi_3=337{,}5°$
Die 4 Lösungen bilden ein regelmäßiges 4-Eck:

[Grafik: Lösungen auf einem Kreis]

**Beispiel 6:** Löse $z^{3}=\,e^{i\,\frac{3\pi}{4}}$. Gib für die Lösung $z_{0}$ den Betrag und den Winkel (Grad) an.
Lösungen $z_k$ für $k=0,\dots,2$, Winkel von $z^3$ in $[0°,360°)$.

**Ergebnis:** |z_0| = 1, \varphi_0\ (°) = 45

**Lösungsweg:** Polarform: $z^3=1\,e^{i\cdot135°}$. Wegen $e^{2k\pi i}=1$:
$z_k=\sqrt[3]{1}\;e^{i\left(\frac{135°+k\cdot360°}{3}\right)}$ ⇒ $|z_k|=1$, Winkel: $\varphi_0=45°$, $\varphi_1=165°$, $\varphi_2=285°$
Die 3 Lösungen bilden ein regelmäßiges 3-Eck:

[Grafik: Lösungen auf einem Kreis]

**Beispiel 7:** Löse $e^{z}=-4i$. Gib $\text{Re}(z)$ und $\text{Im}(z)$ für $k=0$ an (Bogenmaß, z.B. 3pi/4).

**Ergebnis:** Re(z) = 1,386, Im(z) = 4,712

**Lösungsweg:** $w$ in Polarform: $r=4$, $\varphi=\frac{3\pi}{2}$, also $e^z=4\,e^{i\frac{3\pi}{2}}$.
Mit $z=x+iy$: $e^z=e^x e^{iy}$ ⇒ $e^x=4$, $y=\varphi+2k\pi$.
$z=\ln 4+i\left(\frac{3\pi}{2}+2k\pi\right)$ ⇒ $\text{Re}=\ln4\approx1{,}39$. $e^z$ ist $2\pi i$-periodisch, daher unendlich viele Lösungen.

**Beispiel 8:** Löse $e^{z}=i$. Gib $\text{Re}(z)$ und $\text{Im}(z)$ für $k=0$ an (Bogenmaß, z.B. 3pi/4).

**Ergebnis:** Re(z) = 0, Im(z) = 1,571

**Lösungsweg:** $w$ in Polarform: $r=1$, $\varphi=\frac{\pi}{2}$, also $e^z=1\,e^{i\frac{\pi}{2}}$.
Mit $z=x+iy$: $e^z=e^x e^{iy}$ ⇒ $e^x=1$, $y=\varphi+2k\pi$.
$z=\ln 1+i\left(\frac{\pi}{2}+2k\pi\right)$ ⇒ $\text{Re}=\ln1\approx0$. $e^z$ ist $2\pi i$-periodisch, daher unendlich viele Lösungen.

## Prüfungsfragen mit Antworten

**Frage 1:** Wie viele Lösungen hat $z^n=w$ (mit $w\neq0$)?

**Antwort:** Genau $n$ – sie liegen als regelmäßiges n-Eck auf einem Kreis mit Radius $\sqrt[n]{r}$.

**Frage 2:** Wann muss man beim Winkel $\varphi=\arctan\frac ba$ noch $\pi$ addieren?

**Antwort:** Wenn der Realteil $a<0$ ist.

**Frage 3:** Lösungen von $z^4=1$?

**Antwort:** $z\in\{1,\,i,\,-1,\,-i\}$

**Frage 4:** Formel: Polarform

**Antwort:** $z=r\,e^{i\varphi}=r(\cos\varphi+i\sin\varphi)$

**Frage 5:** Formel: Betrag & Winkel

**Antwort:** $r=\sqrt{a^2+b^2},\ \varphi=\arctan\frac ba$ (+π falls $a<0$)

**Frage 6:** Formel: zurück in $a+bi$

**Antwort:** $a=r\cos\varphi,\ b=r\sin\varphi$

**Frage 7:** Formel: Multiplizieren / Dividieren

**Antwort:** $z_1z_2=r_1r_2\,e^{i(\varphi_1+\varphi_2)},\ \dfrac{z_1}{z_2}=\dfrac{r_1}{r_2}e^{i(\varphi_1-\varphi_2)}$

**Frage 8:** Formel: Potenz

**Antwort:** $z^n=r^n\,e^{in\varphi}$

**Frage 9:** Formel: n-te Wurzeln

**Antwort:** $z_k=\sqrt[n]{r}\,e^{i\left(\frac{\varphi}{n}+\frac{2k\pi}{n}\right)},\ k=0,\dots,n-1$

**Frage 10:** Formel: Logarithmus

**Antwort:** $e^z=r\,e^{i\varphi}\iff z=\ln r+i(\varphi+2k\pi)$


---

# Mathe – Polynomdivision & Restsatz

Quelldokument für die Klausurvorbereitung (Thema 8 von 8 im Fach Mathe, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Mathe

### Probeklausur HM1

Die Aufgaben zu euren Themen mit Lösungsweg und Selbstbewertung. Stand: **0 P**

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Polynome kann man wie Zahlen **mit Rest teilen**. Das brauchst du, um Nullstellen abzuspalten (z. B. eine erratene Nullstelle aus einem Polynom 3. Grades herausziehen) und um schnell zu prüfen, ob $x_0$ eine Nullstelle ist.

### 🛠️ Polynomdivision mit dem Horner-Schema

Für die Division durch $(x-x_0)$:

1. Koeffizienten der Reihe nach hinschreiben – **fehlende Potenzen mit 0**.
2. Ersten Koeffizienten herunterholen.
3. Mit $x_0$ multiplizieren, unter den nächsten Koeffizienten schreiben, addieren.
4. Wiederholen. Die **letzte Zahl ist der Rest**, die anderen sind die Koeffizienten von $q(x)$.

✍️ Beispiel

$(x^3-2x^2+3x-4):(x-2)$, also $x_0=2$:

|  | 1 | −2 | 3 | −4 |
|---|---|---|---|---|
| + |  | 2 | 0 | 6 |
|  | **1** | **0** | **3** | **2** |

→ $q(x)=x^2+0x+3$, Rest $2$. Probe: $(x-2)(x^2+3)+2=x^3-2x^2+3x-4$ ✓

### 🛠️ Restsatz: Rest ohne Division

Es gilt $p(x)=(x-x_0)\,q(x)+r$. Setzt du $x=x_0$ ein, wird die Klammer 0 und es bleibt $p(x_0)=r$. Also: **Rest = Funktionswert an der Stelle $x_0$**.
Beispiel: $p(2)=8-8+6-4=2$ → Rest 2 (wie oben).

### 🛠️ Teilbarkeit

Ohne Rest teilbar heißt Rest 0 heißt $p(x_0)=0$ – also genau dann, wenn $x_0$ eine **Nullstelle** ist.

### ⚠️ Typische Fehler

- Bei $(x+3)$ ist $x_0=-3$, nicht $+3$!
- Fehlende Potenz (z. B. kein $x^2$) nicht als 0 eingetragen → alles verschoben.
- Im Horner-Schema subtrahiert statt addiert.

## Spickzettel: das Wichtigste kompakt

### Division mit Rest

$p(x)=(x-x_0)\cdot q(x)+r$. Beispiel $x^2:(x-2)=x+2$ Rest $4$.

### Restsatz

Setzt man $x=x_0$ ein, verschwindet $(x_0-x_0)q(x_0)$ ⇒ $\boxed{r=p(x_0)}$.

### Teilbarkeit

$p(x)$ ist durch $(x-x_0)$ teilbar $\iff p(x_0)=0$ ($x_0$ ist Nullstelle).

### Horner-Schema

Koeffizienten hinschreiben, ersten runterholen, mal $x_0$, zur nächsten Spalte addieren, … letzte Zahl = Rest.

## Formeln

| Division mit Rest | $p(x)=(x-x_0)\cdot q(x)+r$ |
|---|---|
| Restsatz | $r=p(x_0)$ |
| Teilbarkeit | $(x-x_0)\mid p(x)\iff p(x_0)=0$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Welchen Rest lässt $p(x)=x^3 - x^2 + 2x$ bei Division durch $(x - 3)$?

**Ergebnis:** r = 24

**Lösungsweg:** Restsatz: $p(x)=(x-x_0)\,q(x)+r$. Für $x=x_0$ fällt der erste Teil weg ⇒ $r=p(x_0)$.
$r=p(3)=1\cdot3^3+(-1)\cdot3^2+2\cdot3^1+0\cdot3^0=24$

**Beispiel 2:** Welchen Rest lässt $p(x)=x^3 - 2x^2 + 2x + 1$ bei Division durch $(x + 3)$?

**Ergebnis:** r = -50

**Lösungsweg:** Restsatz: $p(x)=(x-x_0)\,q(x)+r$. Für $x=x_0$ fällt der erste Teil weg ⇒ $r=p(x_0)$.
$r=p(-3)=1\cdot(-3)^3+(-2)\cdot(-3)^2+2\cdot(-3)^1+1\cdot(-3)^0=-50$

**Beispiel 3:** Führe die Polynomdivision durch:$$(x^3 - 5x^2 + 3x + 11):(x - 3)=ax^2+bx+c\;\text{ Rest } r$$

**Ergebnis:** a = 1, b = -2, c = -3, r = 2

**Lösungsweg:** Horner-Schema mit $x_0=3$ (runterholen, mal $x_0$, addieren):

|  | 1 | -5 | 3 | 11 |
|---|---|---|---|---|
| 3 |  | 3 | -6 | -9 |
|  | **1** | **-2** | **-3** | **2** |

$q(x)=x^2 - 2x - 3$, Rest $r=2$

**Beispiel 4:** Führe die Polynomdivision durch:$$(x^3 - 4x^2 + 3x - 2):(x - 2)=ax^2+bx+c\;\text{ Rest } r$$

**Ergebnis:** a = 1, b = -2, c = -1, r = -4

**Lösungsweg:** Horner-Schema mit $x_0=2$ (runterholen, mal $x_0$, addieren):

|  | 1 | -4 | 3 | -2 |
|---|---|---|---|---|
| 2 |  | 2 | -4 | -2 |
|  | **1** | **-2** | **-1** | **-4** |

$q(x)=x^2 - 2x - 1$, Rest $r=-4$

## Prüfungsfragen mit Antworten

**Frage 1:** Wie funktioniert das Horner-Schema?

**Antwort:** Koeffizienten hinschreiben, ersten runterholen, mal $x_0$, zur nächsten Spalte addieren, … – die letzte Zahl ist der Rest.

**Frage 2:** $x^2:(x-2)=\,?$

**Antwort:** $x+2$ Rest $4$

**Frage 3:** Formel: Division mit Rest

**Antwort:** $p(x)=(x-x_0)\cdot q(x)+r$

**Frage 4:** Formel: Restsatz

**Antwort:** $r=p(x_0)$

**Frage 5:** Formel: Teilbarkeit

**Antwort:** $(x-x_0)\mid p(x)\iff p(x_0)=0$


---

