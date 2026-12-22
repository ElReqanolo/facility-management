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
