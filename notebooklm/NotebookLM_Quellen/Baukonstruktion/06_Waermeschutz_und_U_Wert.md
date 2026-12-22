# Baukonstruktion – Wärmeschutz & U-Wert ❗

Quelldokument für die Klausurvorbereitung (Thema 6 von 12 im Fach Baukonstruktion, Studiengang Facility Management). Inhalt nach deiner Zusammenfassung und den Klausurhinweisen; ❗ = laut Unterlagen klausurrelevant.

## Klausurrahmen Baukonstruktion

### Klausur-Schwerpunkte

Alles mit **❗** stand auf Folien mit dem Ausrufezeichen-Männchen – laut Vorlesung besonders wichtig: **Gebäudeklassen & Sonderbauten**, **Mauermaße**, **Stahlbeton**, **Mindestwärmeschutz & Wärmebrücken**, **Feuchte/Glaser**, **Schall**, **Treppen & Rampen**, **Flachdächer**, **Pläne lesen**, **A/V**.

## Erklärung: worum es geht, Lösungswege, typische Fehler

### 🎯 Worum geht's – und wozu?

Der **U-Wert** sagt, wie viel Wärme durch 1 m² Bauteil verloren geht, wenn innen und außen 1 Grad Unterschied ist. **Kleiner U-Wert = gut gedämmt.** Damit vergleicht man Wände und Fenster und weist den Wärmeschutz nach.

### 🛠️ U-Wert einer Wand – Schritt für Schritt

[Grafik: Wandschnitt mit Temperaturverlauf: fast der ganze Temperaturabfall liegt in der Dämmung]

Die Linie zeigt die Temperatur in der Wand. Im Ziegel fällt sie nur um etwa 1 K, in der Dämmung um fast 28 K.

1. **Dicken in Meter** umrechnen (24 cm = 0,24 m)!
2. Für jede Schicht $R=\frac{d}{\lambda}$ – wie stark diese Schicht bremst.
3. Alles addieren plus die Übergangswiderstände: $R_T=R_{si}+\sum\frac{d}{\lambda}+R_{se}$ mit $R_{si}=0{,}13$ (innen) und $R_{se}=0{,}04$ (außen).
4. $U=\frac{1}{R_T}$.
5. Falls gefragt: Wärmestromdichte $q=U\cdot(\vartheta_i-\vartheta_e)$ in W/m².

**Warum addieren?** Die Wärme muss nacheinander durch **jede** Schicht – wie Wasser durch mehrere Filter hintereinander. Die Widerstände summieren sich. $R_{si}$ und $R_{se}$ sind die dünnen Luftschichten an den Oberflächen, die auch etwas bremsen.

✍️ Beispiel (Vorlesung)

1,5 cm Kalkputz (λ 0,7), 24 cm Vollziegel (1,2), 20 cm Mineraldämmung (0,04), 2 cm Kalkzementputz (1,0):
$R$: $\frac{0{,}015}{0{,}7}=0{,}0214$ · $\frac{0{,}24}{1{,}2}=0{,}2$ · $\frac{0{,}20}{0{,}04}=5$ · $\frac{0{,}02}{1{,}0}=0{,}02$
$R_T=0{,}13+0{,}0214+0{,}2+5+0{,}02+0{,}04=5{,}411$ → $U=\frac{1}{5{,}411}\approx0{,}185\ \frac{W}{m^2K}$.
Bei 20 °C innen und −10 °C außen: $q=0{,}185\cdot30\approx5{,}5\ \frac{W}{m^2}$.
Sieh dir an, wer die Arbeit macht: Die 20 cm Dämmung liefern $R=5$, die 24 cm Ziegel nur $0{,}2$. **λ entscheidet, nicht die Dicke.**

### 🧠 Wärmeübertragung

Fester Stoff → **Leitung**. Strömende Luft/Wasser → **Konvektion**. Ohne Stoff, auch im Vakuum → **Strahlung** (wie Sonnenwärme).

### 🧠 Mindestwärmeschutz

Die Innenoberfläche darf nicht zu kalt werden – sonst friert man (bauhygienisch: max. 2 K kälter als die Raumluft optimal), es bildet sich Tauwasser oder Schimmel. Es gilt das **strengere** der drei Kriterien.

### ⚠️ Typische Fehler

- Dicke in cm eingesetzt → U-Wert 100-mal zu klein.
- $R_{si}$ und $R_{se}$ vergessen.
- U-Werte der einzelnen Schichten addiert – addiert werden nur die **R**-Werte!

## Spickzettel: das Wichtigste kompakt

### Wärmeübertragung ❗

**Leitung** (feste Stoffe, Molekül zu Molekül) · **Konvektion** (Gase/Flüssigkeiten, Strömung frei oder erzwungen) · **Strahlung** (elektromagnetisch, auch im Vakuum).

### Kenngrößen

$$\lambda\ \Big[\tfrac{W}{mK}\Big]\quad R=\frac{d}{\lambda}\ \Big[\tfrac{m^2K}{W}\Big]\quad \Lambda=\frac1R\quad R_T=R_{si}+\sum\frac{d_i}{\lambda_i}+R_{se}\quad U=\frac{1}{R_T}\ \Big[\tfrac{W}{m^2K}\Big]$$ $R_{si}=0{,}13$, $R_{se}=0{,}04$. **Je kleiner U, desto besser gedämmt.** $\dot q=U\cdot(\vartheta_i-\vartheta_e)$ in W/m².

### Beispiel aus der Vorlesung

1,5 cm Kalkputz (λ 0,7) + 24 cm Vollziegel (1,2) + 20 cm Mineraldämmplatte (0,04) + 2 cm Kalkzementputz (1,0):
$R_T=0{,}13+0{,}0214+0{,}2+5+0{,}02+0{,}04=5{,}411$ → $U=0{,}185\ \tfrac{W}{m^2K}$.

| Beton 25 cm ungedämmt | 3,3 |
|---|---|
| Hochlochziegel 50 cm | 0,17–0,23 |
| Massivholz 20,5 cm | 0,5 |
| Einfachfenster | 5,9 |
| Doppelfenster | 3,0 |
| Wärmeschutzverglasung | 1,3 |
| Polystyrol 10 cm | 0,35 |

### Mindestwärmeschutz ❗

Geringstmöglicher Wärmedurchlasswiderstand $R_{min}$, bei dem die Nutzbarkeit noch gewährleistet ist. Drei Anforderungen an die innere Oberflächentemperatur:

- bauhygienischer Wärmeschutz
- Tauwasserschutz
- Schimmelpilzfreiheit

**Das jeweils strengere Kriterium ist anzuwenden.**

### Bauhygienischer Wärmeschutz ❗

Differenz zwischen mittlerer Oberflächentemperatur und Raumluft klein halten: optimal $|\vartheta_i-\bar\vartheta_U|\le 2\,K$, erträglich $\le 5\,K$.

## Formeln

| Wärmedurchlasswiderstand | $R=\dfrac{d}{\lambda}\ \Big[\tfrac{m^2K}{W}\Big]$ ($d$ in m) |
|---|---|
| Wärmedurchlasskoeffizient | $\Lambda=\dfrac1R$ |
| Wärmedurchgangswiderstand | $R_T=R_{si}+\sum\dfrac{d_i}{\lambda_i}+R_{se}$, $R_{si}=0{,}13$, $R_{se}=0{,}04$ |
| U-Wert | $U=\dfrac{1}{R_T}\ \Big[\tfrac{W}{m^2K}\Big]$ |
| Wärmestromdichte | $q=U\cdot(\vartheta_i-\vartheta_e)\ \Big[\tfrac{W}{m^2}\Big]$ |
| bauhygienisch | $/\vartheta_i-\bar\vartheta_U/\le2\,K$ (optimal), $\le5\,K$ (erträglich) |

## Durchgerechnete Beispielaufgaben

**Beispiel 1:** Außenwand (von innen): Kalk-Innenputz 1,5 cm (λ = 0,7), Stahlbeton 24 cm (λ = 2,1), EPS 5 cm (λ = 0,035), Kalkzement-Außenputz 2 cm (λ = 1). R

si

= 0,13, R

se

= 0,04 m²K/W. Innen 20 °C, außen -5 °C.
Berechne R

T

, den U-Wert und die Wärmestromdichte q.

**Ergebnis:** R_T\ [m^2K/W] = 1,754, U\ [W/m^2K] = 0,57, q\ [W/m^2] = 14,251

**Lösungsweg:** $$R_T=R_{si}+\sum\frac{d}{\lambda}+R_{se}=0{,}13+0{,}0214+0{,}1143+1{,}4286+0{,}02+0{,}04=1{,}754\ \tfrac{m^2K}{W}$$ $$U=\frac{1}{R_T}=\frac{1}{1{,}754}=0{,}57\ \tfrac{W}{m^2K}\qquad q=U\cdot(\vartheta_i-\vartheta_e)=0{,}57\cdot25=14{,}25\ \tfrac{W}{m^2}$$

**Beispiel 2:** Außenwand (von innen): Kalk-Innenputz 1,5 cm (λ = 0,7), Hochlochziegel 24 cm (λ = 0,21), EPS 24 cm (λ = 0,035), Kalkzement-Außenputz 2 cm (λ = 1). R

si

= 0,13, R

se

= 0,04 m²K/W. Innen 20 °C, außen 0 °C.
Berechne R

T

, den U-Wert und die Wärmestromdichte q.

**Ergebnis:** R_T\ [m^2K/W] = 8,211, U\ [W/m^2K] = 0,122, q\ [W/m^2] = 2,436

**Lösungsweg:** $$R_T=R_{si}+\sum\frac{d}{\lambda}+R_{se}=0{,}13+0{,}0214+1{,}1429+6{,}8571+0{,}02+0{,}04=8{,}211\ \tfrac{m^2K}{W}$$ $$U=\frac{1}{R_T}=\frac{1}{8{,}211}=0{,}122\ \tfrac{W}{m^2K}\qquad q=U\cdot(\vartheta_i-\vartheta_e)=0{,}122\cdot20=2{,}44\ \tfrac{W}{m^2}$$

**Beispiel 3:** Eine Wand besteht aus 25 cm Vollziegel (λ = 1,2 W/mK) und 16 cm Dämmung (λ = 0,045 W/mK). Berechne die Wärmedurchlasswiderstände (m²K/W, 3 Nachkommastellen).

**Ergebnis:** R_1 = 0,208, R_2 = 3,556, R ges = 3,764

**Lösungsweg:** $$R=\frac{d}{\lambda}:\quad R_1=\frac{0{,}25}{1{,}2}=0{,}2083\qquad R_2=\frac{0{,}16}{0{,}045}=3{,}5556\qquad R_{ges}=3{,}7639\ \tfrac{m^2K}{W}$$Die dünnere Dämmschicht dämmt viel besser als die dicke Wand – λ entscheidet.

**Beispiel 4:** Eine Wand besteht aus 18 cm Beton (λ = 2,1 W/mK) und 12 cm Dämmung (λ = 0,04 W/mK). Berechne die Wärmedurchlasswiderstände (m²K/W, 3 Nachkommastellen).

**Ergebnis:** R_1 = 0,086, R_2 = 3, R ges = 3,086

**Lösungsweg:** $$R=\frac{d}{\lambda}:\quad R_1=\frac{0{,}18}{2{,}1}=0{,}0857\qquad R_2=\frac{0{,}12}{0{,}04}=3\qquad R_{ges}=3{,}0857\ \tfrac{m^2K}{W}$$Die dünnere Dämmschicht dämmt viel besser als die dicke Wand – λ entscheidet.

## Prüfungsfragen mit Antworten

**Frage 1:** Wie erfolgt Wärmeübertragung in festen Stoffen?

**Antwort:** **durch Wärmeleitung**
❗ Leitung: Energietransport zwischen benachbarten Molekülen.

**Frage 2:** Was ist Konvektion?

**Antwort:** **Wärmetransport durch strömende Gase/Flüssigkeiten (frei oder erzwungen, z. B. Pumpe)**
❗

**Frage 3:** Welche Wärmeübertragung funktioniert auch im Vakuum?

**Antwort:** **Strahlung**
❗ Elektromagnetische Strahlung, nicht an Materie gebunden.

**Frage 4:** Einheit der Wärmeleitfähigkeit λ?

**Antwort:** **W/(m·K)**
λ ist materialbezogen (Dämmung ≈ 0,04, Beton ≈ 2,1).

**Frage 5:** Wie berechnet man den Wärmedurchlasswiderstand R einer Schicht?

**Antwort:** **R = d / λ**
Einheit m²K/W. Je größer R, desto besser die Dämmung.

**Frage 6:** Was gilt für den U-Wert?

**Antwort:** **Je kleiner, desto besser die Wärmedämmung**
U = 1/R_T in W/(m²K). Wichtigste Kenngröße im Wärmeschutz.

**Frage 7:** Was ist R

T

?

**Antwort:** **Wärmedurchgangswiderstand = Rsi + Σ d/λ + Rse**
Rsi = 0,13, Rse = 0,04 m²K/W (Beispiel Vorlesung).

**Frage 8:** Was beschreibt der Mindestwärmeschutz?

**Antwort:** **den geringstmöglichen Wärmedurchlasswiderstand Rmin, bei dem die Nutzbarkeit der Räume noch gewährleistet ist**
❗ Charakterisiert durch drei Anforderungen an die innere Oberflächentemperatur.

**Frage 9:** Welche drei Anforderungen gehören zum Mindestwärmeschutz?

**Antwort:** **bauhygienischer Wärmeschutz, Tauwasserschutz, Schimmelpilzfreiheit**
❗ Das jeweils strengere Kriterium ist anzuwenden.

**Frage 10:** Welches Kriterium ist beim Mindestwärmeschutz anzuwenden?

**Antwort:** **das jeweils strengere**
❗

**Frage 11:** Bauhygienischer Wärmeschutz: Optimale Raumluftzustände, wenn …

**Antwort:** **|ϑi − ϑU| ≤ 2 K**
❗ Erträglich: ≤ 5 K. ϑ

U

= mittlere Oberflächentemperatur der Raumumschließungsflächen.

**Frage 12:** Wie hoch ist der U-Wert einer ungedämmten Betonaußenwand (25 cm) etwa?

**Antwort:** **3,3 W/(m²K)**
Einfachfenster 5,9 · Doppelfenster 3,0 · Wärmeschutzverglasung 1,3 · 10 cm Polystyrol 0,35 · 50 cm Hochlochziegel 0,17–0,23.

**Frage 13:** Wie berechnet man die Transmissionswärmestromdichte q?

**Antwort:** **q = U · (ϑi − ϑe)**
Einheit W/m².

**Frage 14:** Formel: Wärmedurchlasswiderstand

**Antwort:** $R=\dfrac{d}{\lambda}\ \Big[\tfrac{m^2K}{W}\Big]$ ($d$ in m)

**Frage 15:** Formel: Wärmedurchlasskoeffizient

**Antwort:** $\Lambda=\dfrac1R$

**Frage 16:** Formel: Wärmedurchgangswiderstand

**Antwort:** $R_T=R_{si}+\sum\dfrac{d_i}{\lambda_i}+R_{se}$, $R_{si}=0{,}13$, $R_{se}=0{,}04$

**Frage 17:** Formel: U-Wert

**Antwort:** $U=\dfrac{1}{R_T}\ \Big[\tfrac{W}{m^2K}\Big]$

**Frage 18:** Formel: Wärmestromdichte

**Antwort:** $q=U\cdot(\vartheta_i-\vartheta_e)\ \Big[\tfrac{W}{m^2}\Big]$

**Frage 19:** Formel: bauhygienisch

**Antwort:** $|\vartheta_i-\bar\vartheta_U|\le2\,K$ (optimal), $\le5\,K$ (erträglich)
