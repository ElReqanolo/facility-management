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
