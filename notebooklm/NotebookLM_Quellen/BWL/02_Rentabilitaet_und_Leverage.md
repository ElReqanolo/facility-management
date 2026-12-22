# BWL – Rentabilität & Leverage

Quelldokument für die Klausurvorbereitung (Thema 2 von 10 im Fach BWL, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen BWL

### Klausur-Schwerpunkte

Laut Vorlesung besonders wichtig: **Rentabilitäten** (EK, GK) berechnen, **Finanzierung**, **Rechtsformen**, **Matrizen** (BCG) und **Unternehmenskultur**. Nicht dran: Entwicklung der Managementlehre, Unternehmensverfassung, Entscheidungstheorie, Standort, Implementierung/Kontrolle.

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Rentabilitäten zeigen, wie gut ein Unternehmen sein Kapital **verzinst**. Der **Leverage-Effekt** erklärt, warum sich Schulden lohnen können – oder gefährlich werden. Das ist ein Klausur-Schwerpunkt!

### 🛠️ Die drei Rentabilitäten (Aufgabe mit Bilanz)

1. **Vorbereiten:** FK-Zinsen $=FK\cdot$ Zinssatz und $GK=EK+FK$ ausrechnen.
2. $r_{EK}=\frac{\text{Gewinn}}{EK}\cdot100$ – Sicht der Eigentümer.
3. $r_{GK}=\frac{\text{Gewinn}+\text{FK-Zinsen}}{GK}\cdot100$ – Sicht **aller** Kapitalgeber.
4. $r_U=\frac{\text{Gewinn}}{\text{Umsatz}}\cdot100$ – wie viel Gewinn bleibt von 100 € Umsatz.

**Warum kommen bei $r_{GK}$ die Zinsen dazu?** Das Gesamtkapital erwirtschaftet nicht nur den Gewinn für die Eigentümer, sondern auch die Zinsen für die Bank. Die Zinsen wurden vom Gewinn schon abgezogen – also addiert man sie wieder.

✍️ Beispiel

EK 1 Mio. €, FK 2 Mio. € zu 5 %, Jahresüberschuss 150.000 €, Umsatz 6 Mio. €.
Zinsen $=100.000$ €, GK $=3$ Mio. €.
$r_{EK}=\frac{150.000}{1.000.000}=15\,\%$ · $r_{GK}=\frac{150.000+100.000}{3.000.000}\approx8{,}33\,\%$ · $r_U=\frac{150.000}{6.000.000}=2{,}5\,\%$.

### 🛠️ Leverage-Effekt

[Grafik: Leverage-Effekt: bei 6 Prozent Zins steigt die Eigenkapitalrendite mit dem Verschuldungsgrad, bei 12 Prozent fällt sie]

Kostet der Kredit weniger, als das Unternehmen verdient, steigt die Rendite der Eigentümer mit jedem geliehenen Euro.

$$r_{EK}=r+(r-r_f)\cdot\frac{FK}{EK}$$**Die Idee:** Jeder Euro Fremdkapital bringt im Unternehmen die Rendite $r$, kostet aber nur den Zins $r_f$. Die **Differenz** $r-r_f$ bekommen die Eigentümer geschenkt – und zwar für jeden geliehenen Euro.

✍️ Beispiel

GK 100.000 €, davon EK 40.000 €, FK 60.000 €, $r=10\,\%$, $r_f=6\,\%$:
$r_{EK}=10+(10-6)\cdot\frac{60.000}{40.000}=10+4\cdot1{,}5=16\,\%$.
Kontrolle zu Fuß: Gewinn vor Zinsen 10.000 €, Zinsen 3.600 € → 6.400 € auf 40.000 € EK = 16 % ✓

- $r>r_f$: mehr Schulden → EK-Rendite steigt (Hebel).
- $rkostet die Eigentümer Geld.

### 🛠️ Investitionsaufgabe (lohnt sich der Kredit?)

1. Gewinn **vorher**: Ertrag − Aufwand.
2. Gewinn **nachher**: (Ertrag + Mehrertrag) − Aufwand − **Zinsen** auf das neue FK.
3. $r_{EK}$ nachher = Gewinn nachher / EK. Das EK bleibt gleich – das Geld kam ja von der Bank!
4. Maximaler Zins: Der Kredit lohnt sich, solange die Zinsen nicht höher sind als der Mehrertrag → $i_{max}=\frac{\text{Mehrertrag}}{FK}\cdot100$.

### ⚠️ Typische Fehler

- Bei $r_{GK}$ die Zinsen nicht addiert.
- Nach der Investition das FK zum EK gezählt.
- Bei der Leverage-Formel FK/EK umgedreht.

## Spickzettel: das Wichtigste kompakt

### Formeln

$$r_{EK}=\frac{G}{EK}\cdot100\qquad r_{GK}=\frac{G+\text{FK-Zinsen}}{GK}\cdot100\qquad r_U=\frac{G}{U}\cdot100\qquad \text{Kapitalumschlag}=\frac{U}{GK}$$ Im Zähler meist der Jahresüberschuss; FK-Zinsen = FK · Zinssatz. GK = EK + FK. Zum Vergleich zweier Töchter eignet sich die **GK-Rentabilität** (unabhängig von der Finanzierung).

### Leverage-Effekt

$$r_{EK}=r+(r-r_f)\cdot\frac{FK}{EK}$$ $r$ = GK-Rendite, $r_f$ = FK-Zins.

- $r>r_f$: mehr FK → EK-Rendite **steigt**
- $r=r_f$: EK-Rendite = $r_f$, egal wie verschuldet
- $rfällt (bis negativ)

| EK | 10.000 | 7.000 | 4.000 | 1.000 |
|---|---|---|---|---|
| FK (5 %) | 0 | 3.000 | 6.000 | 9.000 |
| Gewinn vor Zinsen (10 %) | 1.000 | 1.000 | 1.000 | 1.000 |
| − Zinsen | 0 | 150 | 300 | 450 |
| $r_{EK}$ | 10 % | 12,1 % | 17,5 % | 55 % |

### Typische Investitionsaufgabe

EK 100.000 €, Ertrag 5.000 €, Aufwand 3.000 € → G = 2.000 €, $r_{EK}=r_{GK}=2\,\%$. Mit 20.000 € FK zu 10 % steigt der Ertrag um 1.000 €: G = 6.000 − 3.000 − 2.000 = 1.000 €, $r_{EK}=1\,\%$, $r_{GK}=\frac{1.000+2.000}{120.000}=2{,}5\,\%$. Lohnt sich nur, wenn Zins ≤ 1.000/20.000 = **5 %**.

### Wirtschaftlichkeit / Produktivität

Wirtschaftlichkeit = Umsatz / Summe aller Aufwände (z. B. 15 Mio / 14,2 Mio ≈ 1,06). Produktivität nur mit Mengen.

## Formeln

| EK-Rentabilität | $r_{EK}=\dfrac{G}{EK}\cdot100$ |
|---|---|
| GK-Rentabilität | $r_{GK}=\dfrac{G+\text{FK-Zinsen}}{GK}\cdot100$ |
| Umsatzrentabilität | $r_U=\dfrac{G}{U}\cdot100$ |
| Kapitalumschlag | $\dfrac{U}{GK}$ |
| Gesamtkapital | $GK=EK+FK$ |
| FK-Zinsen | $FK\cdot\text{Zinssatz}$ |
| Gewinn | $G=\text{Ertrag}-\text{Aufwand}$ |
| Leverage-Effekt | $r_{EK}=r+(r-r_f)\cdot\dfrac{FK}{EK}$ |
| Wirtschaftlichkeit | $\dfrac{\text{Ertrag}}{\text{Aufwand}}$ bzw. $\dfrac{\text{Umsatz}}{\text{Kosten}}$ |
| Produktivität | $\dfrac{\text{Output (Menge)}}{\text{Input (Menge)}}$ |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Bilanz: Eigenkapital 1.250.000 €, Fremdkapital 2.250.000 € (Zinssatz 7 %). Jahresüberschuss 500.000 €, Umsatzerlöse 9.100.000 €.
Berechne Eigenkapital-, Gesamtkapital- und Umsatzrentabilität (in %, auf 2 Stellen).

**Ergebnis:** r EK = 40, r GK = 18,786, r U = 5,495

**Lösungsweg:** FK-Zinsen $=2.250.000\cdot7\,\%=157.500$ €, GK $=1.250.000+2.250.000=3.500.000$ € $$r_{EK}=\frac{500.000}{1.250.000}\cdot100=40\,\%\qquad r_{GK}=\frac{500.000+157.500}{3.500.000}\cdot100=18{,}79\,\%$$ $$r_U=\frac{500.000}{9.100.000}\cdot100=5{,}49\,\%$$Kapitalumschlag $=\frac{\text{Umsatz}}{\text{GK}}=2{,}6$. $r_{EK}>r_{GK}$: das Fremdkapital „verdient“ mehr, als es kostet → positiver Leverage-Effekt.

**Beispiel 2:** Bilanz: Eigenkapital 500.000 €, Fremdkapital 500.000 € (Zinssatz 5 %). Jahresüberschuss 75.000 €, Umsatzerlöse 2.700.000 €.
Berechne Eigenkapital-, Gesamtkapital- und Umsatzrentabilität (in %, auf 2 Stellen).

**Ergebnis:** r EK = 15, r GK = 10, r U = 2,778

**Lösungsweg:** FK-Zinsen $=500.000\cdot5\,\%=25.000$ €, GK $=500.000+500.000=1.000.000$ € $$r_{EK}=\frac{75.000}{500.000}\cdot100=15\,\%\qquad r_{GK}=\frac{75.000+25.000}{1.000.000}\cdot100=10\,\%$$ $$r_U=\frac{75.000}{2.700.000}\cdot100=2{,}78\,\%$$Kapitalumschlag $=\frac{\text{Umsatz}}{\text{GK}}=2{,}7$. $r_{EK}>r_{GK}$: das Fremdkapital „verdient“ mehr, als es kostet → positiver Leverage-Effekt.

**Beispiel 3:** Ein Unternehmen erzielt einen Gewinn von **136.125 €**. Das Eigenkapital beträgt **825.000 €**. Berechne die Eigenkapitalrentabilität (in %).

**Ergebnis:** r EK in % = 16,5

**Lösungsweg:** $$r_{EK}=\frac{\text{Gewinn}}{\text{EK}}\cdot100=\frac{136.125}{825.000}\cdot100=16{,}5\,\%$$

**Beispiel 4:** Ein Unternehmen erzielt einen Gewinn von **9.750 €**. Das Eigenkapital beträgt **325.000 €**. Berechne die Eigenkapitalrentabilität (in %).

**Ergebnis:** r EK in % = 3

**Lösungsweg:** $$r_{EK}=\frac{\text{Gewinn}}{\text{EK}}\cdot100=\frac{9.750}{325.000}\cdot100=3\,\%$$

**Beispiel 5:** Gesamtkapital 30.000 €, davon Eigenkapital 30.000 €. Die Gesamtkapitalrendite beträgt 15 %, der Fremdkapitalzins 4 %.
Wie hoch ist die Eigenkapitalrendite (Leverage-Formel)?

**Ergebnis:** r EK in % = 15

**Lösungsweg:** $$r_{EK}=r+(r-r_f)\cdot\frac{FK}{EK}=15+(15-4)\cdot\frac{0}{30.000}=15\,\%$$Kontrolle: Gewinn vor Zinsen $4.500$ €, minus FK-Zinsen $0$ € $=4.500$ € auf 30.000 € EK.
r > r

f

→ mehr Verschuldung erhöht die EK-Rendite.

**Beispiel 6:** Gesamtkapital 60.000 €, davon Eigenkapital 6.000 €. Die Gesamtkapitalrendite beträgt 15 %, der Fremdkapitalzins 6 %.
Wie hoch ist die Eigenkapitalrendite (Leverage-Formel)?

**Ergebnis:** r EK in % = 96

**Lösungsweg:** $$r_{EK}=r+(r-r_f)\cdot\frac{FK}{EK}=15+(15-6)\cdot\frac{54.000}{6.000}=96\,\%$$Kontrolle: Gewinn vor Zinsen $9.000$ €, minus FK-Zinsen $3.240$ € $=5.760$ € auf 6.000 € EK.
r > r

f

→ mehr Verschuldung erhöht die EK-Rendite.

**Beispiel 7:** Ein Unternehmen erzielt mit 150.000 € Eigenkapital einen Ertrag von 14.000 € bei einem Aufwand von 9.000 €. Durch zusätzliches Fremdkapital von 20.000 € (Zins 10 % p. a.) steigt der Ertrag um 2.750 €.
Berechne Gewinn und EK-Rentabilität **nach** der Investition sowie den maximalen FK-Zins, bei dem sich die Investition (Ziel: EK-Rentabilität) noch lohnt.

**Ergebnis:** G neu in € = 5.750, r EK,neu in % = 3,833, i max in % = 13,75

**Lösungsweg:** Vorher: $G=14.000-9.000=5.000$ €, $r_{EK}=3{,}33\,\%$.
Nachher: $G=16.750-9.000-\underbrace{2.000}_{\text{Zinsen}}=5.750$ €, $r_{EK}=\frac{5.750}{150.000}\cdot100=3{,}83\,\%$ (EK bleibt gleich!)
GK-Rentabilität nachher: $\frac{5.750+2.000}{170.000}\cdot100=4{,}56\,\%$
Lohnt sich, solange die Zinsen ≤ Mehrertrag: $i_{max}=\frac{2.750}{20.000}\cdot100=13{,}75\,\%$ → hier lohnt es sich.

**Beispiel 8:** Ein Unternehmen erzielt mit 125.000 € Eigenkapital einen Ertrag von 10.000 € bei einem Aufwand von 4.000 €. Durch zusätzliches Fremdkapital von 30.000 € (Zins 5 % p. a.) steigt der Ertrag um 2.250 €.
Berechne Gewinn und EK-Rentabilität **nach** der Investition sowie den maximalen FK-Zins, bei dem sich die Investition (Ziel: EK-Rentabilität) noch lohnt.

**Ergebnis:** G neu in € = 6.750, r EK,neu in % = 5,4, i max in % = 7,5

**Lösungsweg:** Vorher: $G=10.000-4.000=6.000$ €, $r_{EK}=4{,}8\,\%$.
Nachher: $G=12.250-4.000-\underbrace{1.500}_{\text{Zinsen}}=6.750$ €, $r_{EK}=\frac{6.750}{125.000}\cdot100=5{,}4\,\%$ (EK bleibt gleich!)
GK-Rentabilität nachher: $\frac{6.750+1.500}{155.000}\cdot100=5{,}32\,\%$
Lohnt sich, solange die Zinsen ≤ Mehrertrag: $i_{max}=\frac{2.250}{30.000}\cdot100=7{,}5\,\%$ → hier lohnt es sich.

**Beispiel 9:** In einer Abteilung werden mit 17.000 Arbeitsstunden 25.500 Stück hergestellt. Berechne die **Arbeitsproduktivität** (Stück je Stunde).

**Ergebnis:** P = 1,5

**Lösungsweg:** Produktivität ist ein **Mengen**verhältnis: $$P=\frac{\text{Output (Menge)}}{\text{Input (Menge)}}=\frac{25.500}{17.000}=1{,}5\ \text{Stück/h}$$

**Beispiel 10:** In einer Abteilung werden mit 11.500 Arbeitsstunden 161.000 Stück hergestellt. Berechne die **Arbeitsproduktivität** (Stück je Stunde).

**Ergebnis:** P = 14

**Lösungsweg:** Produktivität ist ein **Mengen**verhältnis: $$P=\frac{\text{Output (Menge)}}{\text{Input (Menge)}}=\frac{161.000}{11.500}=14\ \text{Stück/h}$$

## Prüfungsfragen mit Antworten

**Frage 1:** Formel: EK-Rentabilität

**Antwort:** $r_{EK}=\dfrac{G}{EK}\cdot100$

**Frage 2:** Formel: GK-Rentabilität

**Antwort:** $r_{GK}=\dfrac{G+\text{FK-Zinsen}}{GK}\cdot100$

**Frage 3:** Formel: Umsatzrentabilität

**Antwort:** $r_U=\dfrac{G}{U}\cdot100$

**Frage 4:** Formel: Kapitalumschlag

**Antwort:** $\dfrac{U}{GK}$

**Frage 5:** Formel: Gesamtkapital

**Antwort:** $GK=EK+FK$

**Frage 6:** Formel: FK-Zinsen

**Antwort:** $FK\cdot\text{Zinssatz}$

**Frage 7:** Formel: Gewinn

**Antwort:** $G=\text{Ertrag}-\text{Aufwand}$

**Frage 8:** Formel: Leverage-Effekt

**Antwort:** $r_{EK}=r+(r-r_f)\cdot\dfrac{FK}{EK}$

**Frage 9:** Formel: Wirtschaftlichkeit

**Antwort:** $\dfrac{\text{Ertrag}}{\text{Aufwand}}$ bzw. $\dfrac{\text{Umsatz}}{\text{Kosten}}$

**Frage 10:** Formel: Produktivität

**Antwort:** $\dfrac{\text{Output (Menge)}}{\text{Input (Menge)}}$
