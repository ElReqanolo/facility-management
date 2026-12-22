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
