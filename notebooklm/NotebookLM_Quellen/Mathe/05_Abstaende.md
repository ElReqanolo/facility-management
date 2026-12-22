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
