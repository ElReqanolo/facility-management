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
