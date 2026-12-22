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
