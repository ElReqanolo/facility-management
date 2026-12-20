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
