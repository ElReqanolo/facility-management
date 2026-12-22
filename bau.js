// ===== Baukonstruktion: Entwurfs- und Baukonstruktionstechnik (Bossmann, TFM 2026) =====
// ❗ = Inhalt steht auf einer Folie mit dem Ausrufezeichen-Männchen (laut Vorlesung besonders wichtig)
// nutzt de, tn, mc, mcq, QB, G, SUBJ aus engine.js

Object.assign(QB,{
bau_plan:[
 ['Wie viele Leistungsphasen hat die HOAI (Gebäude und Innenräume)?','9',['5','7','12'],'LPH 1 Grundlagenermittlung · 2 Vorplanung · 3 Entwurfsplanung · 4 Genehmigungsplanung · 5 Ausführungsplanung · 6 Vorbereitung der Vergabe · 7 Mitwirken bei der Vergabe · 8 Objektüberwachung · 9 Objektbetreuung.'],
 ['Welche Leistungsphase ist LPH 4?','Genehmigungsplanung',['Entwurfsplanung','Ausführungsplanung','Vorplanung'],''],
 ['Welche Leistungsphase ist LPH 8?','Objektüberwachung (Bauüberwachung)',['Objektbetreuung','Mitwirken bei der Vergabe','Ausführungsplanung'],'Mit 32 % der größte Honoraranteil.'],
 ['Welche Leistungsphase hat den größten Honoraranteil nach HOAI 2021?','LPH 8 Objektüberwachung (32 %)',['LPH 5 Ausführungsplanung (25 %)','LPH 3 Entwurfsplanung (15 %)','LPH 2 Vorplanung (7 %)'],'Verteilung: 2 / 7 / 15 / 3 / 25 / 10 / 4 / 32 / 2 %.'],
 ['Wie viel Prozent des Honorars entfallen auf LPH 5 Ausführungsplanung?','25 %',['15 %','32 %','10 %'],''],
 ['Was gilt seit 2019 für die Mindest- und Höchstsätze der HOAI?','Sie sind nicht mehr verbindlich.',['Sie gelten unverändert verpflichtend.','Sie gelten nur noch für öffentliche Bauherren.','Sie wurden verdoppelt.'],'Urteil des EuGH 2019 → HOAI-Honorare nur noch Orientierung.'],
 ['Wovon hängt das Honorar nach HOAI-Prinzip ab?','Leistungsumfang (LPH), Honorarzone (Komplexität) und anrechenbare Kosten',['nur von der Bauzeit','nur von der Grundstücksgröße','von der Anzahl der Gewerke'],''],
 ['Was gibt die <b>GRZ</b> an?','Wie viel m² Grundfläche je m² Grundstücksfläche überbaut werden dürfen',['Die Summe aller Geschossflächen je m² Grundstück','Wie viel m³ Baumasse je m² Grundstück zulässig sind','Die Anzahl der Vollgeschosse'],'GFZ = Geschossfläche aller Vollgeschosse / Grundstücksfläche. BMZ = m³ Baumasse / m² Grundstück.'],
 ['Was gibt die <b>BMZ</b> an?','Wie viel m³ Baumasse je m² Grundstücksfläche zulässig sind',['Wie viel m² Grundfläche je m² Grundstück zulässig sind','Die maximale Gebäudehöhe','Das Verhältnis von Hüllfläche zu Volumen'],''],
 ['Was unterscheidet Baulinie und Baugrenze?','An die Baulinie <b>muss</b> gebaut werden, die Baugrenze darf nicht überschritten werden.',['Beide dürfen nicht überschritten werden, sonst kein Unterschied.','An die Baugrenze muss gebaut werden, die Baulinie ist nur Empfehlung.','Die Baulinie gilt nur für Gewerbegebiete.'],'Baulinie erzwingt z. B. geschlossene Häuserfronten.'],
 ['Was kennzeichnet die <b>geschlossene</b> Bauweise?','Gebäude ohne seitlichen Grenzabstand (von Grenze zu Grenze) bzw. > 50 m lang',['Einzel- und Doppelhäuser mit Abstand, < 50 m','Nur Hochhäuser','Gebäude mit Flachdach'],'Offen: Einzel-, Doppelhäuser, Hausgruppen mit seitlichem Abstand, Länge < 50 m.'],
 ['Wofür steht im Bebauungsplan „MI“?','Mischgebiet',['Industriegebiet','Kerngebiet','Dorfgebiet'],'WR rein. Wohngebiet, WA allg. Wohngebiet, MD Dorf, MI Misch, MK Kern, GE Gewerbe, GI Industrie, SO Sonder.'],
],
bau_lbo:[
 ['Wie wird die maßgebliche Höhe für die Gebäudeklasse gemessen?','Fußboden-Rohbauoberkante des höchsten Geschosses mit (möglichem) Aufenthaltsraum, im Mittel über GOK',['Firsthöhe über GOK','Traufhöhe über Straßenniveau','Gesamthöhe inklusive Schornstein'],'❗ Folie Gebäudeklassen.'],
 ['Ab welcher Höhe ist ein Gebäude ein <b>Hochhaus</b>?','mehr als 22 m',['mehr als 13 m','mehr als 30 m','mehr als 7 m'],'❗ 22 m = Hochhausgrenze (Brüstungshöhe, die die Drehleiter der Feuerwehr gerade noch erreicht, max. ca. 23 m).'],
 ['Gebäudeklasse 1 sind …','freistehende Gebäude bis 7 m Höhe, max. 2 Nutzungseinheiten mit zusammen ≤ 400 m² (oder freistehende land-/forstwirtschaftliche Gebäude)',['alle Gebäude bis 13 m Höhe','Gebäude bis 7 m, beliebig viele Nutzungseinheiten','nicht freistehende Gebäude bis 7 m mit ≤ 2 NE'],'❗ GK 2 = wie GK 1, aber nicht freistehend.'],
 ['Gebäudeklasse 4 sind …','Gebäude bis 13 m Höhe mit Nutzungseinheiten von je ≤ 400 m²',['Gebäude bis 7 m mit ≤ 2 NE','Gebäude bis 22 m beliebiger Größe','Hochhäuser'],'❗'],
 ['Was gehört zur Gebäudeklasse 5?','sonstige Gebäude einschließlich unterirdischer Gebäude',['nur Gebäude bis 7 m','nur freistehende Einfamilienhäuser','nur Garagen'],'❗ Alles, was nicht in GK 1–4 passt (Höhe bis 22 m; darüber Hochhaus = Sonderbau).'],
 ['Ab welcher Höhe sind bauliche Anlagen (keine Gebäude) Sonderbauten?','mehr als 30 m über GOK',['mehr als 22 m','mehr als 13 m','mehr als 50 m'],'❗ Sonderbau Nr. 2.'],
 ['Ab welcher Brutto-Grundfläche (größte Geschossfläche) ist ein Gebäude ein Sonderbau?','mehr als 1.600 m²',['mehr als 400 m²','mehr als 800 m²','mehr als 5.000 m²'],'❗ Sonderbau Nr. 3 (Wohngebäude ausgenommen).'],
 ['Ab welcher Nutzfläche sind Garagen Sonderbauten?','mehr als 1.000 m²',['mehr als 100 m²','mehr als 400 m²','mehr als 1.600 m²'],'❗'],
 ['Welche der folgenden Anlagen ist <b>kein</b> Sonderbau?','ein freistehendes Einfamilienhaus mit 6 m Höhe',['ein Krankenhaus','eine Kita (Tageseinrichtung für Kinder)','eine Hochregalanlage'],'❗ Sonderbauten u. a.: Hochhäuser, bauliche Anlagen > 30 m, > 1.600 m² BGF, Verkaufsstätten, Büro-/Verwaltungsgebäude, Versammlungsstätten, Krankenhäuser, Kitas, Gaststätten/Beherbergung, Schulen/Hochschulen, Justizvollzug, Garagen > 1.000 m², Fliegende Bauten, Camping-/Wochenendplätze, Freizeitparks, Hochregalanlagen, Explosions-/Brandgefahr, sonstige gefährdende Anlagen.'],
 ['Welche Verordnung regelt Bau und Betrieb von Versammlungsstätten?','MVStättV (Muster-Versammlungsstättenverordnung)',['ArbStättV','HOAI','BauNVO'],'❗ Versammlungsstätten = Sonderbau Nr. 6.'],
 ['Was sind „Fliegende Bauten“?','Wiederholt aufstell- und zerlegbare Anlagen (z. B. Fahrgeschäfte, Festzelte) – Sonderbau',['Gebäude auf Stelzen','Dachaufbauten wie Gauben','Gebäude mit auskragenden Geschossen'],'❗ Sonderbau Nr. 13.'],
 ['Wie hoch reicht die Steckleiter der Feuerwehr etwa (Brüstungshöhe)?','ca. 8 m (→ GK 1–3 bis 7 m)',['ca. 23 m','ca. 13 m','ca. 3 m'],'❗ Drehleiter: max. ca. 23 m → Hochhausgrenze 22 m.'],
],
bau_wand:[
 ['Was leitet die Gründung?','Die Lasten des Bauwerks in den Untergrund',['Regenwasser vom Dach ab','Wärme aus dem Keller','Schall in den Boden'],'❗ Flachgründung (Einzel-/Punkt-, Streifenfundament, Gründungsplatte) oder Tiefgründung (Pfähle, Senkkästen).'],
 ['In welcher Tiefe muss eine Gründung mindestens liegen?','frostfrei, ca. 80 cm unter GOK',['ca. 20 cm unter GOK','ca. 2,50 m unter GOK','direkt auf der Geländeoberkante'],'❗ Achtung-Folie: frostfreie Tiefe ca. 80 cm.'],
 ['Welche Gründung ist eine <b>Tief</b>gründung?','Pfahlgründung',['Streifenfundament','Plattenfundament','Punktfundament'],'❗ Tiefgründung: Pfähle oder Senkkästen.'],
 ['Welche Flachgründung trägt eine Stütze?','Punkt- bzw. Einzelfundament',['Streifenfundament','Pfahlrost','Senkkasten'],'❗ Streifenfundament: unter Wänden. Plattenfundament: ganze Fläche.'],
 ['Was sind die Maße eines Normalformat-Steins (NF)?','240 × 115 × 71 mm',['240 × 115 × 52 mm','240 × 115 × 113 mm','490 × 240 × 238 mm'],'❗ DF = 240/115/52, 2DF = 240/115/113, 3DF = 240/175/113, 16DF = 490/240/238.'],
 ['Wofür steht „DF“ bei Mauersteinen?','Dünnformat (240 × 115 × 52 mm)',['Doppelformat','Dämmformat','Deckenformat'],'❗ Größere Formate sind Vielfache: 2DF, 3DF, 8DF, 16DF …'],
 ['Welche Formel gilt für das <b>Außenmaß</b> A im Mauerwerk?','A = x · 12,5 − 1 (cm)',['A = x · 12,5 + 1 (cm)','A = x · 12,5 (cm)','A = x · 25 − 1 (cm)'],'❗ Ö = x · 12,5 + 1, V = x · 12,5. 12,5 cm = Achtelmeter (am), 1 cm = Fuge.'],
 ['Welche Formel gilt für das <b>Öffnungsmaß</b> Ö?','Ö = x · 12,5 + 1 (cm)',['Ö = x · 12,5 − 1 (cm)','Ö = x · 12,5 (cm)','Ö = x · 11,5 + 1 (cm)'],'❗ Öffnung: eine Fuge fehlt → +1 cm.'],
 ['Was ist ein Vorsprungsmaß im Mauerwerk?','x · 12,5 cm (Fugen heben sich auf)',['x · 12,5 − 1 cm','x · 12,5 + 1 cm','immer 24 cm'],'❗'],
 ['Wie werden Öffnungen im Mauerwerk überbrückt?','mit Bogen (z. B. Rundbogen) oder Sturz',['mit Ringanker','mit Dampfsperre','mit Kerndämmung'],'❗ Folie „Bogen und Sturz“.'],
 ['Welche Außenwand ist typischerweise <b>nicht tragend</b>?','vorgehängte Glasfassade',['Ziegelmauerwerk eines Einfamilienhauses','Fachwerkwand','Stahlbetonwand im Keller'],'❗ Unterscheidung Außenwände: 1) tragend 2) nicht tragend.'],
 ['Welche Bauteile zählen zu den Bauelementen eines Gebäudes?','Bodenplatte/Fundamente, Wände, Decken, Dach, Fußbodenaufbau, Fenster/Türen/Treppen, Haustechnik',['nur Wände und Dach','nur tragende Bauteile','nur Ausbau-Gewerke'],'❗ Dazu: Kamin, nutzungsspezifische Einbauten, befestigte Freiflächen.'],
 ['Welche Wanddicken sind im Mauerwerksbau typisch?','11,5 / 17,5 / 24 / 30 / 36,5 cm',['10 / 20 / 30 / 40 cm','12,5 / 25 / 37,5 cm','15 / 25 / 35 cm'],'❗ Auf Achtelmeter-Raster minus Fuge, z. B. 2 · 12,5 − 1 = 24 cm.'],
],
bau_beton:[
 ['Woraus besteht Beton?','Gesteinskörnung, Wasser und Zement',['Sand, Kalk und Gips','Zement und Stahl','Lehm, Stroh und Wasser'],'❗ Härtet durch chemische Reaktion aus.'],
 ['Welche Eigenschaft hat Beton?','sehr druckfest, aber nur geringe Zugfestigkeit',['sehr zugfest, aber kaum druckfest','druck- und zugfest gleichermaßen','weder druck- noch zugfest'],'❗ Bei sorgfältiger Herstellung (keine Hohlstellen/Nester).'],
 ['Wie teilen sich Beton und Stahl die Kräfte im Stahlbeton?','Beton nimmt die Druckkräfte, Stahl die Zugkräfte auf',['Beton nimmt Zug, Stahl Druck auf','Stahl nimmt alles auf, Beton schützt nur','Beide nehmen nur Druck auf'],'❗ Verbundstoff – die Baustoffe ergänzen sich.'],
 ['Was ist die Problematik bei der Stahlbewehrung?','Zu geringe Betondeckung → Stahl korrodiert → Beton platzt ab',['Stahl wird im Beton zu weich','Stahl dehnt sich nie aus','Bewehrung verhindert die Aushärtung'],'❗ Abstandhalter sichern die Betondeckung.'],
 ['Wozu dienen Spannanker mit Kunststoff-Abstandhalter bei der Schalung?','Sie halten die beiden Schalungsseiten zusammen und auf Abstand (Wanddicke)',['Sie bewehren die Wand dauerhaft','Sie dämmen die Wand','Sie leiten Wasser ab'],'❗ Folien Schalungssystem.'],
 ['Was ist ein Vorteil von Stahlbeton als Deckenbaustoff?','beliebige Formgebung, hohe Druckfestigkeit, guter Schallschutz, hohe Feuerwiderstandsdauer',['geringes Gewicht','gute Wärmedämmung','leichte nachträgliche Änderung'],'❗ Nachteile: Änderungen schwierig, geringe Zugfestigkeit des Betons, schlechte Wärmedämmung, hohes Eigengewicht.'],
 ['Was ist ein Nachteil von Stahlbeton?','hohes Konstruktionsgewicht und schlechte Wärmedämmung',['geringe Druckfestigkeit','schlechter Schallschutz','geringe Dauerhaftigkeit'],'❗'],
 ['Welche Eigenschaften hat Stahl im Vergleich zu Stahlbeton?','geringeres Gewicht, hohe Zug- und Druckfestigkeit, gut änderbar – aber Korrosions- und Brandschutz nötig',['schwerer und kaum zugfest','unbrennbar und ohne Korrosion','gute Wärmedämmung'],'❗ Stahl: schlechte Wärmedämmung.'],
 ['Welche Nachteile hat Holz als Deckenbaustoff?','Brand- und Schallschutzmaßnahmen erforderlich, feuchtigkeitsempfindlich',['hohes Gewicht','schwer zu bearbeiten','nicht änderbar'],'❗ Vorteile: leichte Bearbeitung, geringes Gewicht, gut änderbar, behaglicher Eindruck.'],
 ['Was ist eine Plattenbalkendecke?','Stahlbetonplatte mit darunterliegenden Balken (Unterzügen), die gemeinsam tragen',['Holzbalkendecke mit Brettern','Decke aus Fertigteilplatten ohne Balken','abgehängte Decke aus Gipsplatten'],'❗ Plattendecke = reine Platte ohne Balken.'],
 ['Wozu dient eine abgehängte Decke?','Installationsraum (Lüftung, Elektro, Leitungen), Akustik, Revisionierbarkeit',['nur zur Lastabtragung','zur Verbesserung der Statik','als Dampfsperre'],'❗ Beeinflusst die Geschosshöhe (Bürobau 3,40–4,20 m).'],
 ['Was bedeutet „R“ an den Stützen-Anschlüssen im Deckenplan?','Einspannung muss rechnerisch erfasst werden',['Randstütze','Einspannung nur konstruktiv berücksichtigen','Rohbaumaß'],'❗ K = Einspannung braucht nur konstruktiv berücksichtigt zu werden.'],
],
bau_aw:[
 ['Welche Ursache hat der Wärmestrom durch eine Außenwand?','Temperaturunterschiede',['Druckunterschiede','Konzentrationsunterschiede','Schwerkraft'],'❗ Druckunterschiede → Strömung, Konzentrationsunterschiede → Diffusion.'],
 ['Diffusion durch eine Außenwand wird verursacht durch …','Konzentrationsunterschiede',['Temperaturunterschiede','Druckunterschiede','Sonnenstrahlung'],'❗ Transportprozesse: Wärme, Feuchte, Luft (auch Riech-/Ekelstoffe).'],
 ['Welche Außenwandaufbauten werden unterschieden?','einschichtig, mehrschichtig, mehrschichtig hinterlüftet',['tragend, nichttragend, aussteifend','innen, außen, mittig','massiv, leicht, gläsern'],'❗'],
 ['Was liegt bei der zweischaligen gedämmten Außenwand zwischen Hintermauerwerk und Verblender?','Kerndämmplatten (ggf. Luftschicht) und Anker aus nichtrostendem Stahl',['nur Innenputz','eine Dampfsperre aus Bitumen','Stahlbeton'],'❗ Aufbau von innen: Innenputz – tragendes Hintermauerwerk – Kerndämmung – (Luftschicht) – Verblender.'],
 ['Welcher Dämmstoff ist „Styropor“?','EPS',['XPS','PUR','Mineralwolle'],'❗ XPS = Styrodur (druckfest, feuchteunempfindlich), PUR = Polyurethan-Hartschaum/Einspritzdämmung.'],
 ['Welcher Dämmstoff ist „Styrodur“?','XPS',['EPS','PUR','Zellulose'],'❗'],
 ['Welcher Dämmstoff ist aus <b>nachwachsenden</b> Rohstoffen?','Holzfaser',['Mineralwolle','Schaumglas','Blähton'],'❗ Nachwachsend: Hanf, Flachs, Schafwolle, Holzfaser, Zellulose, Kokosfasern. Mineralisch: Perlite, Mineralwolle, Blähton, Schaumglas.'],
 ['Welcher Dämmstoff ist aus <b>mineralischen</b> Rohstoffen?','Schaumglas',['Zellulose','Schafwolle','Kokosfasern'],'❗'],
 ['Welche Außenwandtypen in Massivbauart gibt es?','Sichtmauerwerk, Dämmputz, Verblendmauerwerk mit Kerndämmung, monolithisch verputzt, WDVS, Verblendmauerwerk mit Luftschicht',['nur WDVS','Holzrahmenbau und Stahlskelett','Glasfassade und Pfosten-Riegel'],'❗ WDVS = Wärmedämm-Verbundsystem.'],
 ['Welcher Teil gehört zur Tür und verkleidet die Laibung?','Futter',['Schließblech','Drückergarnitur','Türband'],'❗ Türbestandteile: Türblatt, Türband, Drückergarnitur, Einsteckschloss, Falz- und Zierbekleidung, Futter, Schließblech, Schwelle.'],
 ['Woran hängt das Türblatt drehbar?','an den Türbändern',['am Schließblech','am Futter allein','an der Schwelle'],'❗'],
 ['Wonach werden Türen nach DIN 18050 bzw. DIN 107 unterschieden?','DIN links / DIN rechts (Lage der Bänder auf der Öffnungsseite)',['nach Farbe','nach Brandschutzklasse','nach Schwellenhöhe'],'❗ Bänder links (von der Seite gesehen, zu der die Tür aufgeht) = DIN links.'],
 ['Welche Innenwand ist typischerweise nicht tragend?','Metallständerwand mit Gipskarton (Trockenbau)',['Brandwand aus Stahlbeton','Wohnungstrennwand aus Kalksandstein mit Deckenauflager','Kellerwand'],'❗ Unterscheidung der Innenwände: tragend / nicht tragend.'],
],
bau_waerme:[
 ['Wie erfolgt Wärmeübertragung in festen Stoffen?','durch Wärmeleitung',['durch Konvektion','nur durch Strahlung','durch Diffusion'],'❗ Leitung: Energietransport zwischen benachbarten Molekülen.'],
 ['Was ist Konvektion?','Wärmetransport durch strömende Gase/Flüssigkeiten (frei oder erzwungen, z. B. Pumpe)',['Wärmetransport im Vakuum','Wärmetransport in festen Stoffen','Feuchtetransport durch Kapillaren'],'❗'],
 ['Welche Wärmeübertragung funktioniert auch im Vakuum?','Strahlung',['Leitung','Konvektion','Diffusion'],'❗ Elektromagnetische Strahlung, nicht an Materie gebunden.'],
 ['Einheit der Wärmeleitfähigkeit λ?','W/(m·K)',['W/(m²·K)','m²·K/W','W/m²'],'λ ist materialbezogen (Dämmung ≈ 0,04, Beton ≈ 2,1).'],
 ['Wie berechnet man den Wärmedurchlasswiderstand R einer Schicht?','R = d / λ',['R = λ / d','R = λ · d','R = 1 / (d · λ)'],'Einheit m²K/W. Je größer R, desto besser die Dämmung.'],
 ['Was gilt für den U-Wert?','Je kleiner, desto besser die Wärmedämmung',['Je größer, desto besser die Wärmedämmung','Er ist unabhängig von der Dämmung','Er wird in m²K/W angegeben'],'U = 1/R_T in W/(m²K). Wichtigste Kenngröße im Wärmeschutz.'],
 ['Was ist R<sub>T</sub>?','Wärmedurchgangswiderstand = Rsi + Σ d/λ + Rse',['nur die Summe der Schichten d/λ','der Kehrwert von λ','die Temperaturdifferenz innen–außen'],'Rsi = 0,13, Rse = 0,04 m²K/W (Beispiel Vorlesung).'],
 ['Was beschreibt der Mindestwärmeschutz?','den geringstmöglichen Wärmedurchlasswiderstand R<sub>min</sub>, bei dem die Nutzbarkeit der Räume noch gewährleistet ist',['den maximalen U-Wert nach GEG für Neubauten','die Mindestdicke jeder Dämmung','die Mindest-Raumtemperatur von 20 °C'],'❗ Charakterisiert durch drei Anforderungen an die innere Oberflächentemperatur.'],
 ['Welche drei Anforderungen gehören zum Mindestwärmeschutz?','bauhygienischer Wärmeschutz, Tauwasserschutz, Schimmelpilzfreiheit',['Schallschutz, Brandschutz, Wärmeschutz','Winddichtigkeit, Luftdichtigkeit, Wasserdichtigkeit','Sommer-, Winter-, Übergangszeit'],'❗ Das jeweils strengere Kriterium ist anzuwenden.'],
 ['Welches Kriterium ist beim Mindestwärmeschutz anzuwenden?','das jeweils strengere',['das jeweils günstigere','immer der Tauwasserschutz','der Mittelwert'],'❗'],
 ['Bauhygienischer Wärmeschutz: Optimale Raumluftzustände, wenn …','|ϑ<sub>i</sub> − ϑ<sub>U</sub>| ≤ 2 K',['|ϑ<sub>i</sub> − ϑ<sub>U</sub>| ≤ 5 K','|ϑ<sub>i</sub> − ϑ<sub>e</sub>| ≤ 2 K','ϑ<sub>U</sub> ≥ 20 °C'],'❗ Erträglich: ≤ 5 K. ϑ<sub>U</sub> = mittlere Oberflächentemperatur der Raumumschließungsflächen.'],
 ['Wie hoch ist der U-Wert einer ungedämmten Betonaußenwand (25 cm) etwa?','3,3 W/(m²K)',['0,35 W/(m²K)','0,185 W/(m²K)','5,9 W/(m²K)'],'Einfachfenster 5,9 · Doppelfenster 3,0 · Wärmeschutzverglasung 1,3 · 10 cm Polystyrol 0,35 · 50 cm Hochlochziegel 0,17–0,23.'],
 ['Wie berechnet man die Transmissionswärmestromdichte q?','q = U · (ϑ<sub>i</sub> − ϑ<sub>e</sub>)',['q = U / (ϑ<sub>i</sub> − ϑ<sub>e</sub>)','q = λ · d','q = R · ΔT'],'Einheit W/m².'],
],
bau_feuchte:[
 ['Was sind Wärmebrücken?','thermische Schwachstellen mit örtlich erhöhtem Wärmestrom und reduzierter Oberflächentemperatur',['besonders gut gedämmte Bauteile','Lüftungsöffnungen in der Fassade','Heizkörpernischen mit Strahlungsschirm'],'❗ Folge: höhere Wärmeverluste, Taupunktunterschreitung → Bauschäden/Schimmelpilz.'],
 ['Wann liegt eine <b>geometrische</b> Wärmebrücke vor?','wenn der Innenfläche eine größere Außenfläche gegenübersteht (z. B. Außenecke)',['wenn unterschiedliche Baustoffe im Querschnitt liegen','wenn ein Fenster offen steht','wenn die Dämmung zu dick ist'],'❗'],
 ['Wann liegt eine <b>stoffliche</b> Wärmebrücke vor?','wenn in Wärmestromrichtung unterschiedliche Baustoffe im Querschnitt liegen',['wenn die Außenfläche größer als die Innenfläche ist','wenn die Wand feucht ist','bei jeder Außenecke'],'❗ Beispiel: durchlaufende Balkon-/Geschossdecke aus Stahlbeton.'],
 ['Eine durchlaufende Stahlbeton-Balkonplatte ist eine …','stoffliche (materialbedingte) Wärmebrücke',['geometrische Wärmebrücke','Dampfsperre','Luftschicht'],'❗ Beispiele auf der Folie: Balkon/Geschossdecke, Außenecke.'],
 ['Warum diffundiert Wasserdampf in der Heizperiode von innen nach außen?','Wasserdampfgehalt/Partialdruck innen ist größer als außen (Partialdruckgefälle)',['Weil außen der Luftdruck höher ist','Wegen der Schwerkraft','Weil Wasserdampf immer nach oben steigt'],'❗ Lüftung eingeschränkt, innen wird Wasserdampf freigesetzt.'],
 ['Was passiert, wenn beim Durchgang durch das Bauteil die Taupunkttemperatur unterschritten wird?','Es fällt Tauwasser aus',['Der Dampf verdampft erneut','Die Dämmung wird trockener','Nichts – Wasserdampf kondensiert nur außen'],'❗ → Durchfeuchtung → Wärmeleitfähigkeit steigt, Wärmeleitwiderstand sinkt.'],
 ['Was bewirkt Durchfeuchtung einer Außenwand für den Wärmeschutz?','Wärmeleitfähigkeit steigt, Wärmeleitwiderstand R sinkt',['Wärmeleitfähigkeit sinkt, R steigt','keine Wirkung','U-Wert sinkt'],'❗'],
 ['Welche Schäden kann Feuchte in Bauteilen verursachen?','Schimmel/Hausschwamm, Korrosion der Bewehrung, Frostschäden, Blasenbildung, Verwitterung, Ausblühungen',['nur optische Flecken','nur Geruchsbelästigung','keine – Feuchte trocknet immer folgenlos'],'❗ Frost-Tau-Wechsel → Kristallisationsdruck; gelöste Salze → Ausblühungen.'],
 ['Was sind Ausblühungen?','Salze, die durch Feuchte im Baustoff gelöst und an die Oberfläche transportiert werden',['Schimmelpilzrasen','abgeplatzter Beton','Rost an der Bewehrung'],'❗'],
 ['Was zerstört Bau- und Dämmstoffe beim Frost-Tau-Wechsel?','der Kristallisationsdruck des gefrierenden Wassers',['die Sonnenstrahlung','der Winddruck','die Diffusion'],'❗'],
 ['Welches Verfahren dient zum Feuchteschutznachweis?','Glaser-Verfahren',['Leverage-Verfahren','Hüllflächenverfahren','Schrittmaßregel'],'❗ Fragen: Kondensiert es? Wo? Wie viel? Ist die Kondensatmenge schädlich?'],
 ['Welche Fragen beantwortet das Glaser-Verfahren?','Kondensiert es? Wo? Wie viel? Ist die Menge schädlich?',['Wie hoch ist der U-Wert?','Wie laut ist es im Raum?','Wie hoch sind die Heizkosten?'],'❗'],
 ['Schutz vor Schimmel: Die relative Feuchte an Außenwänden darf nicht längere Zeit über … liegen.','80 % (Richtwert)',['50 %','60 %','95 %'],'Kriterien: kein Kondensat ϑ<sub>oi</sub> > ϑ<sub>T</sub>; kein Schimmel ϑ<sub>oi</sub> > ϑ<sub>80</sub>; behaglich ϑ<sub>oi</sub> > ϑ<sub>i</sub> − 3 K.'],
 ['Was beschreibt die Sättigungsdampfdruckkurve?','die maximale Wasserdampfaufnahme der Luft in Abhängigkeit von der Temperatur',['den Schallpegel über der Frequenz','die Wärmeleitfähigkeit über der Dicke','den Luftdruck über der Höhe'],'Warme Luft kann mehr Wasserdampf aufnehmen als kalte.'],
],
bau_schall:[
 ['Was ist Schall?','mechanische Schwingungen eines elastischen Mediums im Hörbereich des Menschen',['elektromagnetische Wellen','Wärmestrahlung','Luftströmung durch Fugen'],'❗ Teilchen schwingen um eine Ruhelage und koppeln an Nachbarteilchen → Schallwelle.'],
 ['In welcher Einheit wird der Schalldruckpegel gemessen?','Dezibel (dB)',['Pascal (Pa)','Hertz (Hz)','W/m²'],'❗ Logarithmische Größe; der Schalldruck selbst in Pascal.'],
 ['Was entspricht laut Vorlesung einer Erhöhung des Schallpegels um 10 dB?','einer Verdopplung (laut Folie: des Schalldrucks)',['einer Halbierung','einer Verzehnfachung der Frequenz','keiner hörbaren Änderung'],'❗ So steht es auf der Folie. Physikalisch genau: +10 dB ≈ doppelte empfundene Lautstärke, doppelter Schalldruck ≈ +6 dB.'],
 ['Warum nutzt man einen logarithmischen Pegel?','um die große Bandbreite des menschlichen Hörens auf einer handlichen Skala abzubilden',['weil Schall keine Energie hat','weil Pascal nicht messbar ist','nur aus Tradition'],'❗'],
 ['Was beschreibt das Schalldämmmaß R?','das Vermögen eines Bauteils, Schall zu dämmen (Verhältnis auftreffende zu durchgelassener Schallintensität)',['die Lautstärke einer Schallquelle','die Nachhallzeit eines Raums','die Schallgeschwindigkeit'],'❗ Angabe in dB.'],
 ['Was unterscheidet R’ (Bau-Schalldämm-Maß) von R?','R’ berücksichtigt auch Nebenwege (flankierende Wände, Decke, Boden, Fugen)',['R’ gilt nur für Fenster','R’ ist immer größer als R','R’ misst Trittschall'],'❗'],
 ['Wovon hängt die Luftschalldämmung ab?','flächenbezogene Masse, Frequenz/Schalleinfallswinkel, Biegesteifigkeit',['nur von der Farbe','nur von der Wärmeleitfähigkeit','nur von der Raumtemperatur'],''],
 ['Welche Ständerwand dämmt am besten?','Doppelständerwand mit 2 × 12,5 mm Beplankung (R<sub>w,R</sub> ≈ 63 dB)',['einfache Ständerwand, 1 Lage Gipsplatte (R<sub>w</sub> ≈ 47 dB)','Ständerwand mit 2 Lagen Gipsplatte (R<sub>w</sub> ≈ 55 dB)','alle gleich gut'],'Mehr Masse und entkoppelte Schalen → bessere Dämmung.'],
 ['Welcher Schallpegel liegt etwa an der Schmerzschwelle?','ca. 130 dB',['ca. 30 dB','ca. 60 dB','ca. 80 dB'],'Hörschwelle 0 dB, Flüstern ~30, Unterhaltung ~50–60, Hauptverkehrsstraße ~80, Presslufthammer ~100, Düsentriebwerk ~140 dB.'],
 ['Was bewirkt ein höherer Schallpegel?','stärkere Belastung des Gehörs, schneller Hörschäden',['geringere Belastung','bessere Sprachverständlichkeit','geringere Schallgeschwindigkeit'],'❗'],
],
bau_treppe:[
 ['Wie lautet die Schrittmaßregel?','2s + a = 63 cm (59–65 cm)',['s + a = 46 cm','a − s = 12 cm','2a + s = 63 cm'],'❗ Bequemlichkeitsformel a − s = 12 cm, Sicherheitsformel a + s = 46 cm.'],
 ['Wie lautet die Sicherheitsformel für Treppen?','a + s = 46 cm',['2s + a = 63 cm','a − s = 12 cm','a + s = 63 cm'],'❗'],
 ['Wie lautet die Bequemlichkeitsformel?','a − s = 12 cm',['a + s = 46 cm','2s + a = 63 cm','s − a = 12 cm'],'❗'],
 ['Welches Steigungsverhältnis gilt als „normale, sehr bequeme“ notwendige Treppe?','s = 17–18 cm / a = 28–29 cm (z. B. 2 · 17 + 29 = 63)',['s = 20 / a = 23','s = 14 / a = 37','s = 25 / a = 15'],'❗ Tabelle der Folie: steilste notw. Treppe 20/23, flachste 14/37. Notwendige Treppe max. s = 19 bzw. 20 cm (DIN 18065).'],
 ['Was gilt für Räume, die nicht zu ebener Erde liegen?','sie müssen über Treppen zugänglich sein (notwendige Treppen), statt Treppen sind Rampen mit flacher Neigung zulässig',['sie brauchen nur einen Aufzug','sie brauchen keine Treppe','eine Leiter genügt'],'❗ LBO.'],
 ['Sind einschiebbare Treppen und Rolltreppen als notwendige Treppen zulässig?','Nein',['Ja, immer','Nur Rolltreppen','Nur in Hochhäusern'],'❗'],
 ['Wie viele Handläufe brauchen notwendige Treppen?','beidseitig Handläufe (Ausnahme: Wohngebäude GK 1 und 2 sowie in Wohnungen)',['keinen','genau einen, immer links','nur bei mehr als 20 Stufen'],'❗ Alle Treppen: mindestens ein Handlauf, fest und griffsicher.'],
 ['Wo passieren die meisten Treppenunfälle?','am Treppenende',['am Treppenanfang','in der Treppenmitte','vor der Treppe'],'❗ Unfallstellen-Statistik: Treppenende mit Abstand am häufigsten.'],
 ['Wie hoch muss ein Geländer bei einer Absturzhöhe bis 12 m mindestens sein (DIN 18065, Wohngebäude)?','90 cm',['80 cm','110 cm','100 cm'],'❗ Absturzhöhe über 12 m: 110 cm.'],
 ['Wie hoch muss ein Geländer bei einer Absturzhöhe über 12 m mindestens sein?','110 cm',['90 cm','100 cm','120 cm'],'❗'],
 ['Was ist eine Spindeltreppe?','eine gewendelte Treppe um eine Mittelsäule (Spindel)',['eine gerade einläufige Treppe','eine Treppe mit Zwischenpodest','eine Rampe'],'❗ Formen: geradläufig, Podesttreppe, halbgewendelt, Bogentreppe, Spindeltreppe, dreiviertelgewendelt …'],
 ['Maximale Steigung einer barrierefreien Rampe (DIN 18040-1)?','6 %',['8 %','12 %','3 %'],'❗ Kein Quergefälle, Breite ≥ 1,20 m, ab 6 m Länge Zwischenpodest 1,50 × 1,50 m, Radabweiser ≥ 10 cm, Handläufe beidseitig 85–90 cm.'],
 ['Mindestbreite einer barrierefreien Rampe?','1,20 m',['0,90 m','1,50 m','2,00 m'],'❗'],
 ['In welcher Höhe sind die Handläufe einer Rollstuhlrampe anzubringen?','85–90 cm, beidseitig',['1,10 m, einseitig','70 cm, einseitig','1,00 m, beidseitig'],'❗'],
 ['Wie groß muss die Bewegungsfläche vor und nach einer Rampe sein?','1,50 × 1,50 m',['1,20 × 1,20 m','2,00 × 2,00 m','0,90 × 1,20 m'],'❗'],
],
bau_dach:[
 ['Wie heißt die obere waagerechte Schnittkante zweier Dachflächen?','First',['Traufe','Kehle','Ortgang'],'❗ Traufe = untere Dachkante (Regenrinne), Ortgang = seitlicher Dachrand am Giebel.'],
 ['Wie heißt die untere, waagerechte Dachkante (mit Regenrinne)?','Traufe',['First','Grat','Ortgang'],'❗'],
 ['Was ist eine Kehle?','eine nach innen gerichtete Schnittlinie zweier Dachflächen (einspringende Ecke)',['die nach außen gerichtete Schnittkante (z. B. beim Walmdach)','der seitliche Dachrand','ein Dachfenster'],'❗ Grat = nach außen gerichtete, geneigte Schnittkante.'],
 ['Was ist ein Grat?','eine nach außen gerichtete, geneigte Schnittkante zweier Dachflächen',['eine einspringende Schnittlinie','die Dachrinne','der Schornstein'],'❗'],
 ['Wie heißt der seitliche Abschluss der Dachfläche am Giebel?','Ortgang',['Traufe','First','Kehle'],'❗'],
 ['Was ist eine Gaube (Gaupe)?','ein Dachaufbau mit senkrechtem Fenster',['ein liegendes Dachflächenfenster','eine Dachrinne','eine Firstabdeckung'],'❗'],
 ['Was kennzeichnet ein <b>Umkehrdach</b>?','Die Dämmung (XPS) liegt <b>über</b> der Abdichtung',['Die Dämmung liegt unter der Abdichtung','Es ist ein belüftetes Dach','Es hat keine Abdichtung'],'❗ Aufbau von unten: 1 Abdichtung, 2 XPS-Dämmung, 3 Dachvlies, 4 Kies/Plattenbelag.'],
 ['Welcher Dämmstoff ist für das Umkehrdach geeignet?','XPS-Hartschaumplatten',['Mineralwolle','Zellulose','Schafwolle'],'❗ XPS ist druckfest und nimmt kaum Wasser auf.'],
 ['Was kennzeichnet ein <b>Kaltdach</b>?','belüftetes Dach: Luftschicht zwischen Dämmung und Dachabdichtung/-schalung',['Dämmung über der Abdichtung','unbelüftetes Dach mit Dämmung direkt unter der Abdichtung','Dach ohne Dämmung'],'❗ Warmdach = unbelüftet (Tragkonstruktion, Ausgleichsschicht, Dampfsperre, Dämmung, Abdichtung, Auflast).'],
 ['Wo liegt beim Warmdach die Dampfsperre?','unter der Dämmung (warme Seite)',['über der Abdichtung','zwischen Kies und Vlies','gar keine'],'❗ Sie verhindert, dass Wasserdampf von innen in die Dämmung gelangt.'],
 ['Was dient beim Umkehrdach als Auflast und Schutz?','Kiesschüttung oder Plattenbelag',['Dampfsperre','Ausgleichsschicht','Dachschalung'],'❗'],
],
bau_plaene:[
 ['Was ist ein Grundriss?','ein waagerechter Schnitt durch das Geschoss (ca. 1 m über Fußboden), von oben gesehen',['eine senkrechte Außenansicht','ein senkrechter Schnitt','ein Lageplan im Maßstab 1:1000'],'❗ Betrachtungsebenen: Grundriss, Ansicht, Schnitt (Dreitafelprojektion).'],
 ['Was zeigt ein Schnitt A–A?','einen senkrechten Schnitt entlang der im Grundriss eingezeichneten Schnittlinie A–A',['die Nordansicht','einen Detailausschnitt','den Lageplan'],'❗ Längsschnitt / Querschnitt.'],
 ['Wie hängen Grundriss, Ansicht und Schnitt zusammen?','über die Dreitafelprojektion – Maße und Höhen werden geometrisch übertragen',['gar nicht, sie werden unabhängig gezeichnet','nur über die Farbe','nur über den Maßstab'],'❗'],
 ['Was stellt diese Schraffur in einem Bauplan dar: enge diagonale Linien mit Punkten?','Stahlbeton',['Mauerwerk','Wärmedämmung','Erdreich'],'❗ Mauerwerk = diagonale Linien, Dämmung = Zickzack/Wellen, Abdichtung = Strich-Linie.'],
 ['Welche Schraffur steht für Wärmedämmung?','Zickzack- bzw. Wellenlinie',['diagonale Linien','Kreuzschraffur','Punktierung'],'❗ Trittfeste Dämmung: Zickzack mit Rahmen.'],
 ['Wo steht bei der Bemaßung von Öffnungen die Öffnungshöhe?','unter der Maßlinie (Breite darüber)',['über der Maßlinie','neben der Maßhilfslinie','gar nicht'],'❗ Beispiel: 1,13<sup>5</sup> über, 1,38<sup>5</sup> unter der Maßlinie.'],
 ['Was bedeutet die hochgestellte 5 in „1,13<sup>5</sup>“?','5 mm → 1,135 m',['5 cm → 1,18 m','Fußnote Nr. 5','5 Stück'],'❗'],
 ['Wie werden Maßketten im Grundriss angeordnet?','von innen nach außen: Öffnungen/Pfeiler → Wanddicken/Räume → Vor-/Rücksprünge → Gesamtmaß',['von außen nach innen','beliebig','nur Gesamtmaß'],'❗'],
 ['Was bedeutet „BRH“ im Plan?','Brüstungshöhe des Fensters',['Bruttoraumhöhe','Brandriegelhöhe','Bodenrohhöhe'],'❗'],
 ['Wie unterscheiden sich Höhenkoten für Rohbau- und Fertigmaß?','Rohbaumaß: schwarzes (gefülltes) Dreieck, Fertigmaß: leeres Dreieck',['Rohbaumaß: leeres, Fertigmaß: schwarzes Dreieck','beide gleich','Rohbaumaß wird nie angegeben'],'❗ ±0,00 = OK Fertigfußboden EG; Rohbau z. B. −0,08 (Fußbodenaufbau 8 cm).'],
 ['Was zeigt der Pfeil bei einer Treppe im Grundriss?','die Laufrichtung – er zeigt jeweils nach oben',['immer nach unten','Richtung Norden','die Fluchtrichtung'],'❗'],
 ['Wie heißen die Elemente einer Bemaßung?','Maßzahl, Maßlinie, Maßbegrenzung, Maßhilfslinie',['Maßstab, Lineal, Pfeil','Koordinate, Achse, Raster','Kote, Schraffur, Linie'],'❗'],
],
bau_huelle:[
 ['Wovor schützt die Gebäudehülle?','Witterung, Wärmeverluste, Wärmeeintrag, Blendung, Lärm, Immissionen, Brand, Eindringlinge',['nur vor Regen','nur vor Kälte','nur vor Einbruch'],'❗ Funktionen der Gebäudehülle.'],
 ['Welcher Bereich verursacht im unsanierten Bestandsgebäude die größten Energieverluste (Beispiel)?','Außenwände (25 %)',['Fenster (13 %)','Dach (17 %)','Boden (9 %)'],'❗ Dach 17 %, Fenster 13 %, Undichtigkeiten/Lüften 10 %, Heizung 9 %, Warmwasser 9 %, Boden 9 %, Elektrizität 8 %.'],
 ['Was bedeutet ein kleines A/V-Verhältnis?','kompaktes Gebäude → wenig Hüllfläche je Volumen → geringere Wärmeverluste',['großes Gebäudevolumen bei viel Fassade','schlechte Energieeffizienz','viele Vor- und Rücksprünge'],'❗ Ideal: Kugel bzw. Halbkugel.'],
 ['Welcher Körper hat bei gleichem Volumen das kleinste A/V-Verhältnis?','Halbkugel',['Würfel','L-förmiger Körper','langgestreckter Quader'],'❗ Gegliederte Formen (Vor-/Rücksprünge) erhöhen A/V.'],
 ['Wie ändert sich A/V, wenn man mehrere gleiche Bausteine zu einem größeren Gebäude zusammensetzt?','es sinkt',['es steigt','es bleibt gleich','es wird negativ'],'❗ Großes kompaktes Gebäude: 0,27 – einzelner Baustein: 0,7.'],
 ['Wie hoch muss die lichte Höhe von Aufenthaltsräumen nach LBO BW mindestens sein?','2,30 m (im Dachraum 2,20 m über mind. der Hälfte der Fläche)',['2,10 m','2,50 m','3,00 m'],'Raumteile bis 1,50 m lichte Höhe bleiben außer Betracht.'],
 ['Wie groß müssen notwendige Fenster in Aufenthaltsräumen mindestens sein (Rohbaumaß)?','1/10 der Grundfläche',['1/8 der Grundfläche','1/20 der Grundfläche','1/4 der Grundfläche'],''],
 ['Wonach richtet sich laut ArbStättV die lichte Höhe von Arbeitsräumen?','nach der Größe der Grundfläche',['nach der Zahl der Fenster','nach der Gebäudeklasse','nach dem Baujahr'],'❗ Luftraum nach Art der Beanspruchung und Anzahl der Beschäftigten.'],
 ['Welche Geschosshöhe ist bei Bürogebäuden mit Lüftungstechnik typisch?','ca. 3,70 m',['ca. 2,50 m','ca. 3,00 m','ca. 6,00 m'],'Gering installiert 3,00–3,10 m · Installation ohne Lüftung 3,40 m · mit Lüftung 3,70 m · Großraum mit kreuzenden Kanälen ca. 4,20 m.'],
 ['Was zählt zu den Anforderungen an die Gebäudehülle?','Raumabschluss, Sichtverbindung, Wärme-/Schall-/Brandschutz, Wasser- und Luftdichtigkeit, Einbruchhemmung, Ästhetik',['nur Ästhetik','nur Statik','nur Brandschutz'],'❗'],
],
});
for(const k of Object.keys(QB).filter(k=>k.startsWith('bau_')))G['q_'+k]=()=>mcq(k);

// ---------- Rechenaufgaben ----------
const BK=['Gebäudeklasse 1','Gebäudeklasse 2','Gebäudeklasse 3','Gebäudeklasse 4','Gebäudeklasse 5','Hochhaus (Sonderbau)'];
Object.assign(G,{
bauMauer(){const x=ri(2,16);
  return{q:`Eine Mauerwerkswand soll mit dem Achtelmeter-Raster (12,5 cm, Fuge 1 cm) geplant werden, ${x} Achtelmeter. Berechne Außenmaß, Öffnungsmaß und Vorsprungsmaß in cm.`,
   fields:[{l:'A\\text{ in cm}',a:x*12.5-1,tol:0.01},{l:'Ö\\text{ in cm}',a:x*12.5+1,tol:0.01},{l:'V\\text{ in cm}',a:x*12.5,tol:0.01}],
   sol:`❗ $$A=x\\cdot12{,}5-1=${x}\\cdot12{,}5-1=${tn(x*12.5-1)}\\qquad Ö=x\\cdot12{,}5+1=${tn(x*12.5+1)}\\qquad V=x\\cdot12{,}5=${tn(x*12.5)}$$Außenmaß: eine Fuge zu wenig (−1), Öffnung: eine Fuge zu viel (+1), Vorsprung: Fugen heben sich auf.`}},
bauGK(){const k=ri(0,5);let h,ne,fl,fs,d;
  if(k===0){h=ri(4,7);ne=ri(1,2);fl=ri(12,40)*10;d=`freistehendes Wohnhaus, ${ne} Wohnung${ne>1?'en':''} mit zusammen ${fl} m²`}
  else if(k===1){h=ri(4,7);ne=ri(1,2);fl=ri(12,40)*10;d=`Reihenmittelhaus (nicht freistehend), ${ne} Wohnung${ne>1?'en':''} mit zusammen ${fl} m²`}
  else if(k===2){h=ri(4,7);ne=ri(3,6);fl=ne*ri(60,120);d=`${pick(['freistehendes','angebautes'])} Mehrfamilienhaus mit ${ne} Wohnungen, zusammen ${fl} m²`}
  else if(k===3){h=ri(8,13);ne=ri(3,12);fl=ri(6,39)*10;d=`Wohngebäude mit ${ne} Wohnungen, jede höchstens ${fl} m²`}
  else if(k===4){h=pick([ri(14,22),ri(9,13)]);fl=h>13?ri(6,30)*10:ri(45,120)*10;d=h>13?`Wohngebäude mit ${ri(6,20)} Wohnungen à ${fl} m²`:`Gebäude mit einer Nutzungseinheit von ${fl} m²`}
  else{h=ri(23,60);d=`Wohngebäude mit ${ri(20,90)} Wohnungen`}
  const r=BK[k],w=shuffle(BK.filter(x=>x!==r)).slice(0,3);
  return mc(`${d}. Fußbodenoberkante des höchsten Aufenthaltsraums im Mittel <b>${h} m</b> über GOK. Welche Einstufung nach LBO?`,r,w,
   `❗ GK 1: freistehend, ≤ 7 m, ≤ 2 NE ≤ 400 m² · GK 2: wie GK 1, nicht freistehend · GK 3: sonstige ≤ 7 m · GK 4: ≤ 13 m, NE je ≤ 400 m² · GK 5: sonstige (bis 22 m) · > 22 m: Hochhaus (Sonderbau).<br>Hier: <b>${r}</b>.`)},
bauGRZ(){const g=ri(8,24)*50,gf=Math.round(g*ri(15,45)/100/5)*5,n=ri(1,4);
  return{q:`Ein Grundstück hat ${de(g,0)} m². Das geplante Gebäude hat eine Grundfläche von ${gf} m² und ${n} Vollgeschoss${n>1?'e':''} (gleiche Fläche je Geschoss). Berechne GRZ und GFZ.`,
   fields:[{l:'GRZ',a:gf/g,tol:0.006},{l:'GFZ',a:gf*n/g,tol:0.006}],
   sol:`$$GRZ=\\frac{\\text{Grundfläche}}{\\text{Grundstück}}=\\frac{${gf}}{${g}}=${tn(gf/g,3)}\\qquad GFZ=\\frac{\\text{Geschossfläche aller Vollgeschosse}}{\\text{Grundstück}}=\\frac{${n}\\cdot${gf}}{${g}}=${tn(gf*n/g,3)}$$`}},
bauR(){const d1=ri(10,30),d2=ri(6,20),l1=pick([2.1,0.99,1.2]),l2=pick([0.04,0.035,0.045]),r1=d1/100/l1,r2=d2/100/l2;
  return{q:`Eine Wand besteht aus ${d1} cm ${l1===2.1?'Beton':l1===0.99?'Kalksandstein':'Vollziegel'} (λ = ${de(l1)} W/mK) und ${d2} cm Dämmung (λ = ${de(l2,3)} W/mK). Berechne die Wärmedurchlasswiderstände (m²K/W, 3 Nachkommastellen).`,
   fields:[{l:'R_1',a:r1,tol:0.003},{l:'R_2',a:r2,tol:0.01},{l:'R_{ges}',a:r1+r2,tol:0.012}],
   sol:`$$R=\\frac{d}{\\lambda}:\\quad R_1=\\frac{${tn(d1/100)}}{${tn(l1)}}=${tn(r1,4)}\\qquad R_2=\\frac{${tn(d2/100)}}{${tn(l2,3)}}=${tn(r2,4)}\\qquad R_{ges}=${tn(r1+r2,4)}\\ \\tfrac{m^2K}{W}$$Die dünnere Dämmschicht dämmt viel besser als die dicke Wand – λ entscheidet.`}},
bauU(){const M=pick([['Vollziegelmauerwerk',1.2],['Kalksandstein',0.99],['Stahlbeton',2.1],['Hochlochziegel',0.21]]),D=pick([['Mineraldämmplatte',0.04],['EPS',0.035],['Holzfaser',0.045]]),
   dp=1.5,dm=pick([17.5,24,30]),dd=ri(4,24),da=2,ti=20,te=pick([-15,-10,-5,0]),
   L=[['Kalk-Innenputz',dp,0.7],[M[0],dm,M[1]],[D[0],dd,D[1]],['Kalkzement-Außenputz',da,1.0]],R=L.map(([,d,l])=>d/100/l),RT=0.13+R.reduce((a,b)=>a+b,0)+0.04,U=1/RT;
  return{q:`Außenwand (von innen): ${L.map(([n,d,l])=>`${n} ${de(d)} cm (λ = ${de(l,3)})`).join(', ')}. R<sub>si</sub> = 0,13, R<sub>se</sub> = 0,04 m²K/W. Innen ${ti} °C, außen ${te} °C.<br>Berechne R<sub>T</sub>, den U-Wert und die Wärmestromdichte q.`,
   fields:[{l:'R_T\\ [m^2K/W]',a:RT,tol:0.01+0.002*RT},{l:'U\\ [W/m^2K]',a:U,tol:0.006},{l:'q\\ [W/m^2]',a:U*(ti-te),tol:0.006*(ti-te)+0.05}],
   sol:`$$R_T=R_{si}+\\sum\\frac{d}{\\lambda}+R_{se}=0{,}13+${R.map(r=>tn(r,4)).join('+')}+0{,}04=${tn(RT,3)}\\ \\tfrac{m^2K}{W}$$
$$U=\\frac{1}{R_T}=\\frac{1}{${tn(RT,3)}}=${tn(U,3)}\\ \\tfrac{W}{m^2K}\\qquad q=U\\cdot(\\vartheta_i-\\vartheta_e)=${tn(U,3)}\\cdot${ti-te}=${tn(U*(ti-te))}\\ \\tfrac{W}{m^2}$$`}},
bauTreppe(){const n=ri(14,18),s=ri(165,190)/10,H=Math.round(n*s);const sx=H/n,a=63-2*sx;
  return{q:`Geschosshöhe (OK FFB bis OK FFB) ${H} cm, die Treppe soll ${n} Steigungen haben. Berechne die Steigung s und den Auftritt a nach der Schrittmaßregel (cm, 2 Nachkommastellen).`,
   fields:[{l:'s\\text{ in cm}',a:sx,tol:0.03},{l:'a\\text{ in cm}',a:a,tol:0.06}],
   sol:`❗ $$s=\\frac{${H}}{${n}}=${tn(sx)}\\text{ cm}\\qquad 2s+a=63\\Rightarrow a=63-2\\cdot${tn(sx)}=${tn(a)}\\text{ cm}$$Kontrolle: Sicherheit $a+s=${tn(a+sx)}$ (Soll 46), Bequemlichkeit $a-s=${tn(a-sx)}$ (Soll 12).`}},
bauRampe(){const h=ri(6,30)*5,L=h/6,p=L>6?Math.ceil(L/6)-1:0;
  return{q:`Ein Höhenunterschied von ${h} cm soll mit einer barrierefreien Rampe (DIN 18040-1, max. Steigung) überwunden werden. Wie lang muss die Rampe mindestens sein (m), und wie viele Zwischenpodeste braucht sie mindestens (je Lauf max. 6 m)?`,
   fields:[{l:'L\\text{ in m}',a:L,tol:0.02},{l:'\\text{Zwischenpodeste}',a:p,tol:0}],
   sol:`❗ Max. 6 % Steigung: $$L=\\frac{${tn(h/100)}\\text{ m}}{0{,}06}=${tn(L)}\\text{ m}$$Ab 6 m Länge Zwischenpodest (1,50 × 1,50 m) → ${p} Podest${p===1?'':'e'}. Dazu Bewegungsflächen 1,50 × 1,50 m oben und unten, Breite ≥ 1,20 m.`}},
bauAV(){const a=ri(2,8)*5,b=ri(2,4)*5,h=ri(1,6)*3,A=2*(a*b+a*h+b*h),V=a*b*h;
  return{q:`Ein quaderförmiges Gebäude ist ${a} m lang, ${b} m breit und ${h} m hoch. Berechne Hüllfläche A, Volumen V und das A/V-Verhältnis.`,
   fields:[{l:'A\\text{ in m}^2',a:A,tol:0.5},{l:'V\\text{ in m}^3',a:V,tol:0.5},{l:'A/V\\text{ in 1/m}',a:A/V,tol:0.006}],
   sol:`❗ $$A=2(ab+ah+bh)=2(${a*b}+${a*h}+${b*h})=${A}\\text{ m}^2\\qquad V=${a}\\cdot${b}\\cdot${h}=${V}\\text{ m}^3\\qquad \\frac{A}{V}=${tn(A/V,3)}\\ \\tfrac1m$$Kleineres A/V = kompakter = weniger Wärmeverlust über die Hülle.`}},
});

const BAU_TOPICS=[
 {id:'bau_plan',emo:'📜',name:'Architekt, HOAI & Planungsrecht',gens:['q_bau_plan','q_bau_plan','bauGRZ'],formeln:FS([`Grundflächenzahl`,`$GRZ=\\dfrac{\\text{Grundfläche}}{\\text{Grundstücksfläche}}$`],[`Geschossflächenzahl`,`$GFZ=\\dfrac{\\text{Geschossfläche aller Vollgeschosse}}{\\text{Grundstücksfläche}}$`],[`Baumassenzahl`,`$BMZ=\\dfrac{\\text{Baumasse in m}^3}{\\text{Grundstücksfläche}}$`]),theory:`
<h3>HOAI – Leistungsphasen</h3><table class="h"><tr><td><b>LPH</b></td><td><b>Bezeichnung</b></td><td><b>Anteil</b></td></tr>
<tr><td>1</td><td>Grundlagenermittlung</td><td>2 %</td></tr><tr><td>2</td><td>Vorplanung</td><td>7 %</td></tr><tr><td>3</td><td>Entwurfsplanung</td><td>15 %</td></tr><tr><td>4</td><td>Genehmigungsplanung</td><td>3 %</td></tr><tr><td>5</td><td>Ausführungsplanung</td><td>25 %</td></tr><tr><td>6</td><td>Vorbereitung der Vergabe</td><td>10 %</td></tr><tr><td>7</td><td>Mitwirken bei der Vergabe</td><td>4 %</td></tr><tr><td>8</td><td>Objektüberwachung</td><td>32 %</td></tr><tr><td>9</td><td>Objektbetreuung</td><td>2 %</td></tr></table>
Mindest-/Höchstsätze seit 2019 <b>nicht mehr verbindlich</b>. Honorar-Prinzip: Leistungsumfang (LPH) × Honorarzone (Komplexität) × anrechenbare Kosten. Architekt: Sonderposition, Koordinationspflicht, Mediator.
<h3>Planungsebenen</h3>Regionalplan → Flächennutzungsplan (Bauflächen W, M, G, S) → Bebauungsplan (Baugebiete WS, WR, WA, WB, MD, MI, MK, GE, GI, SO).
<h3>Maß der baulichen Nutzung (BauNVO)</h3>$$GRZ=\\frac{\\text{Grundfläche}}{\\text{Grundstücksfläche}}\\qquad GFZ=\\frac{\\text{Geschossfläche aller Vollgeschosse}}{\\text{Grundstücksfläche}}\\qquad BMZ=\\frac{\\text{Baumasse in m}^3}{\\text{Grundstücksfläche}}$$
<b>Baulinie:</b> es <b>muss</b> daran gebaut werden. <b>Baugrenze:</b> darf nicht überschritten werden (+ Abstandsflächen). Bauweise: offen (Einzel-/Doppelhäuser, Hausgruppen, &lt; 50 m) oder geschlossen (Grenze zu Grenze).`},
 {id:'bau_lbo',emo:'🏙️',name:'Gebäudeklassen & Sonderbauten ❗',gens:['bauGK','bauGK','q_bau_lbo','q_bau_lbo'],theory:`
<h3>Gebäudeklassen ❗</h3>Höhe = Fußboden-Rohbauoberkante des höchsten Geschosses mit (möglichem) Aufenthaltsraum, im Mittel über GOK.
<table class="h"><tr><td><b>GK</b></td><td><b>Definition</b></td></tr>
<tr><td>1</td><td>freistehend, ≤ 7 m, ≤ 2 Nutzungseinheiten mit zusammen ≤ 400 m² (oder freistehend land-/forstwirtschaftlich)</td></tr>
<tr><td>2</td><td>wie GK 1, aber nicht freistehend</td></tr>
<tr><td>3</td><td>sonstige Gebäude ≤ 7 m</td></tr>
<tr><td>4</td><td>≤ 13 m, Nutzungseinheiten je ≤ 400 m²</td></tr>
<tr><td>5</td><td>sonstige Gebäude inkl. unterirdischer</td></tr>
<tr><td>Hochhaus</td><td>&gt; 22 m (Sonderbau)</td></tr></table>
Grenzen kommen von der Feuerwehr: Steckleiter ca. 8 m, Drehleiter ca. 23 m.
<h3>Sonderbauten ❗</h3><ol><li>Hochhäuser (&gt; 22 m)</li><li>bauliche Anlagen &gt; 30 m ü. GOK</li><li>Gebäude &gt; 1.600 m² BGF (größtes Geschoss)</li><li>Verkaufsstätten</li><li>Büro- und Verwaltungsgebäude</li><li>Versammlungsstätten (MVStättV)</li><li>Krankenhäuser</li><li>Tageseinrichtungen für Kinder</li><li>Schank-/Speisegaststätten, Beherbergungsbetriebe</li><li>Schulen, Hochschulen</li><li>Justizvollzug/Maßregelvollzug</li><li>Garagen &gt; 1.000 m² Nutzfläche</li><li>Fliegende Bauten</li><li>Zelt-, Camping-, Wochenendplätze</li><li>Freizeit- und Vergnügungsparks</li><li>…</li><li>Hochregalanlagen</li><li>Explosions- oder erhöhte Brandgefahr</li><li>sonstige gefährdende/belästigende Anlagen</li></ol>`},
 {id:'bau_wand',emo:'🧱',name:'Gründung & Mauerwerk ❗',gens:['q_bau_wand','q_bau_wand','bauMauer'],formeln:FS([`Außenmaß`,`$A=x\\cdot12{,}5-1$ cm`],[`Öffnungsmaß`,`$Ö=x\\cdot12{,}5+1$ cm`],[`Vorsprungsmaß`,`$V=x\\cdot12{,}5$ cm`]),theory:`
<h3>Bauelemente ❗</h3>Bodenplatte & Fundamente, Wände, Decken, Fußbodenaufbau, Dach, Kamin, Fenster/Türen/Treppen, Haustechnik, nutzungsspezifische Einbauten, befestigte Freiflächen.
<h3>Gründung ❗</h3>Leitet die Lasten in den Untergrund. <b>Flachgründung:</b> a) Punkt-/Einzelfundament (Stützen), b) Streifenfundament (Wände), c) Plattenfundament. <b>Tiefgründung:</b> Pfähle, Senkkästen.<br><b>Achtung: frostfreie Tiefe ca. 80 cm unter GOK!</b>
<h3>Außenwände ❗</h3>1) tragend (Mauerwerk, Fachwerk) · 2) nicht tragend (z. B. Glasfassade).
<h3>Steinformate ❗</h3><table class="h"><tr><td>DF (Dünnformat)</td><td>240/115/52</td></tr><tr><td>NF (Normalformat)</td><td>240/115/71</td></tr><tr><td>2DF</td><td>240/115/113</td></tr><tr><td>3DF</td><td>240/175/113</td></tr><tr><td>16DF / 20DF</td><td>490/240/238 · 490/300/238</td></tr></table>
<h3>Mauermaße ❗ (Achtelmeter 12,5 cm)</h3>$$A=x\\cdot12{,}5-1\\qquad Ö=x\\cdot12{,}5+1\\qquad V=x\\cdot12{,}5\\quad(\\text{cm})$$Außenmaß (z. B. Wanddicke 24 = 2·12,5−1), Öffnungsmaß (z. B. 1,01 m), Vorsprungsmaß. Typische Dicken 11,5 / 17,5 / 24 / 36,5 cm.
<h3>Bogen & Sturz ❗</h3>Öffnungen werden mit Bogen (Rundbogen) oder Sturz überbrückt.`},
 {id:'bau_beton',emo:'🏗️',name:'Stahlbeton, Schalung & Decken ❗',gens:['q_bau_beton'],theory:`
<h3>Beton & Stahlbeton ❗</h3>Beton = Gesteinskörnung + Wasser + Zement, härtet chemisch aus. <b>Sehr druckfest, kaum zugfest.</b><br>Stahlbeton = Verbundstoff: <b>Beton nimmt Druck, Stahl nimmt Zug auf!</b>
<h3>Schalung & Bewehrung ❗</h3>Schalungssystem: Schalung, Spannanker mit Kunststoff-Abstandhalter, Schwerter, Drängbretter. <b>Problematik Bewehrung:</b> zu geringe Betondeckung → Korrosion → Abplatzungen; Abstandhalter sichern die Deckung.
<h3>Decken ❗</h3>Plattendecke (reine Stahlbetonplatte, Leitungen/Leerrohre einbetoniert) · Plattenbalkendecke (Platte + Balken/Unterzüge). R = Einspannung rechnerisch erfassen, K = nur konstruktiv berücksichtigen.
<table class="h"><tr><td></td><td><b>Vorteile</b></td><td><b>Nachteile</b></td></tr>
<tr><td>Stahlbeton</td><td>beliebige Form, hohe Druckfestigkeit, guter Schallschutz, dauerhaft, hohe Feuerwiderstandsdauer</td><td>Änderungen schwierig, geringe Zugfestigkeit des Betons, schlechte Wärmedämmung, hohes Gewicht</td></tr>
<tr><td>Stahl</td><td>geringeres Gewicht, hohe Zug- und Druckfestigkeit, änderbar</td><td>Korrosions- und Brandschutz nötig, schlechte Wärmedämmung</td></tr>
<tr><td>Holz</td><td>leichte Bearbeitung, geringes Gewicht, änderbar, behaglich</td><td>Brand- und Schallschutz nötig, feuchtigkeitsempfindlich</td></tr></table>
<h3>Abgehängte Decke ❗</h3>Installationsraum (Lüftung, Elektro, Leitungen), Akustik, Revisionierbarkeit – bestimmt die Geschosshöhe mit.`},
 {id:'bau_aw',emo:'🧥',name:'Wandaufbau, Dämmstoffe & Türen ❗',gens:['q_bau_aw'],theory:`
<h3>Transportprozesse durch die Außenwand ❗</h3>Temperaturunterschiede → <b>Wärmestrom</b> · Druckunterschiede → <b>Strömung</b> · Konzentrationsunterschiede → <b>Diffusion</b>. Transportiert werden Wärme, Feuchte, Luft (auch Riech-/Ekelstoffe).
<h3>Aufbauten ❗</h3>einschichtig · mehrschichtig · mehrschichtig hinterlüftet.<br><b>Zweischalig gedämmt:</b> Innenputz – tragendes Hintermauerwerk – Kerndämmplatten – (Luftschicht) – Verblender, verbunden mit Ankern aus nichtrostendem Stahl. Alternativ: Putzfassade mit Armierung.<br>Massivbau-Typen: Sichtmauerwerk, Dämmputz, Verblendmauerwerk mit Kerndämmung, monolithisch verputzt, WDVS verputzt, Verblendmauerwerk mit Luftschicht.
<h3>Dämmstoffe ❗</h3>Synthetisch: <b>EPS</b> (Styropor), <b>XPS</b> (Styrodur), <b>PUR</b> (Hartschaumplatten, Einspritzdämmung).<br>Mineralisch: Perlite, Mineralwolle, Blähton, Schaumglas. Nachwachsend: Hanf/Flachs, Schafwolle, Holzfaser, Zellulose, Kokosfasern.
<h3>Türen ❗</h3>Türblatt, Türband, Drückergarnitur, Einsteckschloss, Falzbekleidung, Zierbekleidung, Futter, Schließblech, Schwelle. Öffnungsarten: DIN links / DIN rechts. Bemaßung: Rohbaumaß der Wandöffnung (z. B. 1,01 × 2,13<sup>5</sup>).
<h3>Innenwände ❗</h3>1) tragend · 2) nicht tragend (Trockenbau: Metallständerwerk + Gipskarton; Brandwand als Sonderfall).`},
 {id:'bau_waerme',emo:'🌡️',name:'Wärmeschutz & U-Wert ❗',gens:['bauU','bauU','bauR','q_bau_waerme','q_bau_waerme'],formeln:FS([`Wärmedurchlasswiderstand`,`$R=\\dfrac{d}{\\lambda}\\ \\Big[\\tfrac{m^2K}{W}\\Big]$ ($d$ in m)`],[`Wärmedurchlasskoeffizient`,`$\\Lambda=\\dfrac1R$`],[`Wärmedurchgangswiderstand`,`$R_T=R_{si}+\\sum\\dfrac{d_i}{\\lambda_i}+R_{se}$, $R_{si}=0{,}13$, $R_{se}=0{,}04$`],[`U-Wert`,`$U=\\dfrac{1}{R_T}\\ \\Big[\\tfrac{W}{m^2K}\\Big]$`],[`Wärmestromdichte`,`$q=U\\cdot(\\vartheta_i-\\vartheta_e)\\ \\Big[\\tfrac{W}{m^2}\\Big]$`],[`bauhygienisch`,`$|\\vartheta_i-\\bar\\vartheta_U|\\le2\\,K$ (optimal), $\\le5\\,K$ (erträglich)`]),theory:`
<h3>Wärmeübertragung ❗</h3><b>Leitung</b> (feste Stoffe, Molekül zu Molekül) · <b>Konvektion</b> (Gase/Flüssigkeiten, Strömung frei oder erzwungen) · <b>Strahlung</b> (elektromagnetisch, auch im Vakuum).
<h3>Kenngrößen</h3>
$$\\lambda\\ \\Big[\\tfrac{W}{mK}\\Big]\\quad R=\\frac{d}{\\lambda}\\ \\Big[\\tfrac{m^2K}{W}\\Big]\\quad \\Lambda=\\frac1R\\quad R_T=R_{si}+\\sum\\frac{d_i}{\\lambda_i}+R_{se}\\quad U=\\frac{1}{R_T}\\ \\Big[\\tfrac{W}{m^2K}\\Big]$$
$R_{si}=0{,}13$, $R_{se}=0{,}04$. <b>Je kleiner U, desto besser gedämmt.</b> $\\dot q=U\\cdot(\\vartheta_i-\\vartheta_e)$ in W/m².
<h3>Beispiel aus der Vorlesung</h3>1,5 cm Kalkputz (λ 0,7) + 24 cm Vollziegel (1,2) + 20 cm Mineraldämmplatte (0,04) + 2 cm Kalkzementputz (1,0):<br>$R_T=0{,}13+0{,}0214+0{,}2+5+0{,}02+0{,}04=5{,}411$ → $U=0{,}185\\ \\tfrac{W}{m^2K}$.
<table class="h"><tr><td>Beton 25 cm ungedämmt</td><td>3,3</td></tr><tr><td>Hochlochziegel 50 cm</td><td>0,17–0,23</td></tr><tr><td>Massivholz 20,5 cm</td><td>0,5</td></tr><tr><td>Einfachfenster</td><td>5,9</td></tr><tr><td>Doppelfenster</td><td>3,0</td></tr><tr><td>Wärmeschutzverglasung</td><td>1,3</td></tr><tr><td>Polystyrol 10 cm</td><td>0,35</td></tr></table>
<h3>Mindestwärmeschutz ❗</h3>Geringstmöglicher Wärmedurchlasswiderstand $R_{min}$, bei dem die Nutzbarkeit noch gewährleistet ist. Drei Anforderungen an die innere Oberflächentemperatur:<ul><li>bauhygienischer Wärmeschutz</li><li>Tauwasserschutz</li><li>Schimmelpilzfreiheit</li></ul><b>Das jeweils strengere Kriterium ist anzuwenden.</b>
<h3>Bauhygienischer Wärmeschutz ❗</h3>Differenz zwischen mittlerer Oberflächentemperatur und Raumluft klein halten: optimal $|\\vartheta_i-\\bar\\vartheta_U|\\le 2\\,K$, erträglich $\\le 5\\,K$.`},
 {id:'bau_feuchte',emo:'💧',name:'Feuchte, Wärmebrücken & Schimmel ❗',gens:['q_bau_feuchte'],formeln:FS([`kein Tauwasser`,`$\\vartheta_{oi}>\\vartheta_T$`],[`kein Schimmel`,`$\\vartheta_{oi}>\\vartheta_{80}$ (rel. Feuchte ≤ 80 %)`],[`behaglich`,`$\\vartheta_{oi}>\\vartheta_i-3\\,K$`]),theory:`
<h3>Wärmebrücken ❗</h3>Thermische Schwachstellen: örtlich höhere Wärmestromdichte → erhöhte Wärmeverluste; Oberflächentemperatur reduziert → Taupunktunterschreitung → Bauschäden/Schimmelpilz.<br><b>Geometrisch:</b> Innenfläche steht größere Außenfläche gegenüber (Außenecke).<br><b>Stofflich:</b> unterschiedliche Baustoffe in Wärmestromrichtung (durchlaufende Balkon-/Geschossdecke).
<h3>Feuchteverhalten in der Heizperiode ❗</h3>Lüftung eingeschränkt, Wasserdampf innen &gt; außen → <b>Partialdruckgefälle</b> → Diffusion nach außen → <b>Taupunktunterschreitung → Tauwasser</b> → Durchfeuchtung → Wärmeleitfähigkeit ↑, Wasserdampfdurchlässigkeit ↑, Wärmeleitwiderstand ↓.
<h3>Folgen ❗</h3><ul><li>Bauschäden, Zerstörung nicht feuchteresistenter Dämmstoffe (Fäulnis)</li><li>Schimmel und Hausschwamm</li><li>Korrosion der Bewehrung → Konstruktionsversagen</li><li>Frost-Tau-Wechsel → Kristallisationsdruck</li><li>Sonne auf feuchte Oberfläche → Verdampfung, Blasen</li><li>Verwitterung, gelöste Salze → Ausblühungen</li></ul>
<h3>Glaser-Verfahren ❗</h3>Feuchteschutznachweis. Uns interessiert: <b>Kondensiert es? Wo? Wie viel? Ist die Menge schädlich?</b>
<h3>Schimmel</h3>Relative Feuchte an Außenwänden nicht längere Zeit über <b>80 %</b>. Kein Kondensat: $\\vartheta_{oi}>\\vartheta_T$; kein Schimmel: $\\vartheta_{oi}>\\vartheta_{80}$; behaglich: $\\vartheta_{oi}>\\vartheta_i-3\\,K$. Sättigungsdampfdruckkurve: warme Luft nimmt mehr Wasserdampf auf.`},
 {id:'bau_schall',emo:'🔊',name:'Schall & Akustik ❗',gens:['q_bau_schall'],theory:`
<h3>Schall ❗</h3>Mechanische Schwingungen eines elastischen Mediums im Hörbereich; Teilchen schwingen um die Ruhelage und koppeln an Nachbarn → Schallwelle. Schallgeschwindigkeit in m/s.
<h3>Schalldruckpegel ❗</h3>Logarithmische Größe $L_p$ in <b>dB</b>; Schalldruck selbst in Pa. Laut Folie: <b>+10 dB ≙ Verdopplung</b> (Merksatz der Folie: „des Schalldrucks“; physikalisch: doppelte empfundene Lautstärke). Je höher der Pegel, desto schneller Hörschäden.<br>Beispiele: 0 Hörschwelle · 30 Flüstern · 50–60 Unterhaltung · 80 Hauptstraße · 100 Presslufthammer · 130 Schmerzschwelle · 140 Düsentriebwerk.
<h3>Schalldämmmaß R ❗</h3>Vermögen eines Bauteils, Schall zu dämmen: Verhältnis auftreffende / durchgelassene Schallintensität (in dB). <b>R’</b> (Bau-Schalldämm-Maß) inkl. Nebenwege (Wände, Decke, Boden, Fugen).<br>Einfluss: flächenbezogene Masse, Frequenz/Einfallswinkel, Biegesteifigkeit. Ständerwände: 1 Lage GK 47 dB · 2 Lagen 55 dB · Doppelständerwand 63 dB.`},
 {id:'bau_treppe',emo:'🪜',name:'Treppen & Rampen ❗',gens:['bauTreppe','bauRampe','q_bau_treppe','q_bau_treppe'],formeln:FS([`Steigung`,`$s=\\dfrac{\\text{Geschosshöhe}}{\\text{Anzahl Steigungen}}$`],[`Schrittmaßregel`,`$2s+a=63$ cm`],[`Bequemlichkeit`,`$a-s=12$ cm`],[`Sicherheit`,`$a+s=46$ cm`],[`Rampenlänge (max. 6 %)`,`$L=\\dfrac{\\Delta h}{0{,}06}$, ab 6 m Zwischenpodest`]),theory:`
<h3>Anforderungen (LBO) ❗</h3>Räume nicht zu ebener Erde → über Treppen erreichbar (<b>notwendige Treppen</b>, alternativ flache Rampen). Einschiebbare Treppen und Rolltreppen als notwendige Treppen <b>unzulässig</b>. Mind. ein Handlauf; notwendige Treppen <b>beidseitig</b> (außer Wohngebäude GK 1/2 und in Wohnungen).
<h3>Steigungsverhältnis ❗</h3>$$2s+a=63\\text{ cm}\\qquad a-s=12\\text{ cm (Bequemlichkeit)}\\qquad a+s=46\\text{ cm (Sicherheit)}$$
<table class="h"><tr><td>steilste notwendige Treppe</td><td>20/23 → 63</td></tr><tr><td>normal (bequem)</td><td>18/26 → 62</td></tr><tr><td>normal (sehr bequem)</td><td>19/27 → 65</td></tr><tr><td>flachste notwendige</td><td>14/37 → 65</td></tr></table>
<h3>Formen, Risiko, Geländer ❗</h3>Spindel-, Podest-, halbgewendelte, Bogen-, geradläufige, dreiviertelgewendelte Treppe. Die meisten Unfälle am <b>Treppenende</b>. Geländerhöhe (DIN 18065): Absturzhöhe ≤ 12 m → <b>90 cm</b>, &gt; 12 m → <b>110 cm</b>.
<h3>Rampen DIN 18040-1 ❗</h3>Max. <b>6 %</b>, kein Quergefälle, Breite ≥ <b>1,20 m</b>, ab <b>6 m</b> Länge Zwischenpodest 1,50 × 1,50 m, Bewegungsfläche davor/danach 1,50 × 1,50 m, Entwässerung, Radabweiser ≥ 10 cm, Handläufe beidseitig <b>85–90 cm</b>.`},
 {id:'bau_dach',emo:'🏠',name:'Dächer ❗',gens:['q_bau_dach'],theory:`
<h3>Begriffe am Steildach ❗</h3><b>First</b> (oben, waagerecht) · <b>Traufe</b> (untere Kante, Rinne) · <b>Ortgang</b> (seitlicher Rand am Giebel) · <b>Grat</b> (geneigte Außenkante, Walmdach) · <b>Kehle</b> (einspringende Kante) · Walmfläche · Giebel · Gaube · Dachflächenfenster · Schneefanggitter · Schornstein.
<h3>Flachdach ❗</h3><table class="h"><tr><td><b>Warmdach</b> (unbelüftet)</td><td>Tragkonstruktion – Ausgleichsschicht – Dampfsperre – Dämmung – Trennschicht – Dachabdichtung – Auflast</td></tr>
<tr><td><b>Kaltdach</b> (belüftet)</td><td>Dämmung zwischen belüfteter Balkenlage, Luftschicht, Dachschalung, Abdichtung</td></tr>
<tr><td><b>Umkehrdach</b></td><td>1 Abdichtung – 2 Dämmung (XPS) – 3 Dachvlies – 4 Kies/Platten: Dämmung <b>über</b> der Abdichtung</td></tr></table>`},
 {id:'bau_plaene',emo:'📐',name:'Pläne verstehen ❗',gens:['q_bau_plaene'],theory:`
<h3>Betrachtungsebenen ❗</h3>Grundriss (waagerechter Schnitt ca. 1 m über Fußboden), Ansicht, Schnitt (Längs-/Querschnitt). Dreitafelprojektion: Maße und Höhen geometrisch übertragen. Schnittlinie A–A im Grundriss, Nordpfeil.
<h3>Schraffuren ❗</h3>Stahlbeton (enge Diagonalen + Punkte) · Beton unbewehrt · Betonfertigteil · <b>Mauerwerk</b> (Diagonalen) · Holz · Stahl · Putz/Mörtel · Sand · Kies · <b>Erdreich</b> · <b>Wärmedämmung</b> (Zickzack) · trittfeste Dämmung · <b>Abdichtung</b> · abzubrechende Bauteile.
<h3>Bemaßung ❗</h3>Maßzahl, Maßlinie, Maßbegrenzung (Strich, Punkt, Pfeil), Maßhilfslinie. Öffnungen: <b>Breite über, Höhe unter</b> der Maßlinie. Hochgestellte Zahl = mm (1,13<sup>5</sup> = 1,135 m).<br>Maßketten von <b>innen nach außen</b>: 1 Pfeiler & Öffnungen · 2 Mauerdicken & Räume · 3 Vor-/Rücksprünge · 4 Gesamtmaß · 5 Brüstungshöhe (BRH).
<h3>Höhenkoten & Treppen ❗</h3>Rohbaumaß = <b>schwarzes</b> Dreieck, Fertigmaß = <b>leeres</b> Dreieck, ±0,00 = OK FFB EG; dazu OK Gelände. Treppenpfeil zeigt immer <b>nach oben</b>; Angabe Anzahl Steigungen und s/a (z. B. 16 Stg 17,2/28).`},
 {id:'bau_huelle',emo:'🏢',name:'Gebäudehülle, A/V & Geschosshöhen ❗',gens:['bauAV','q_bau_huelle','q_bau_huelle'],formeln:FS([`A/V-Verhältnis`,`$\\dfrac{A}{V}=\\dfrac{\\text{wärmeübertragende Hüllfläche}}{\\text{beheiztes Volumen}}\\ \\Big[\\tfrac1m\\Big]$`],[`Quader: Hülle`,`$A=2(ab+ah+bh)$`],[`Quader: Volumen`,`$V=a\\cdot b\\cdot h$`]),theory:`
<h3>Funktionen der Gebäudehülle ❗</h3>Schutz vor Witterung, Wärmeverlusten, Wärmeeintrag, Blendung, Lärm, Immissionen, Brand, Eindringlingen.<br>Anforderungen: Raumabschluss, Wegverbindung, Sichtverbindung, Ästhetik, Wärme-, Schall-, Blend-, Brandschutz, Wasser- und Luftdichtigkeit, Einbruchhemmung.<br>Energieverluste Bestand: Außenwände 25 % · Dach 17 % · Fenster 13 % · Lüften/Undichtigkeiten 10 % · Heizung, Warmwasser, Boden je 9 % · Elektrizität 8 %.
<h3>A/V-Verhältnis ❗</h3>$$\\frac{A}{V}=\\frac{\\text{wärmeübertragende Hüllfläche}}{\\text{beheiztes Volumen}}$$Kleiner = kompakter = weniger Verluste. Gleiches Volumen: Halbkugel 1,00 … gegliederte Form 1,78. Große kompakte Gebäude: kleines A/V (0,27), kleine/gegliederte: groß (0,7).
<h3>Geschosshöhen</h3>LBO BW § 34: lichte Höhe Aufenthaltsräume ≥ <b>2,30 m</b> (Dachraum 2,20 m über ½ der Fläche), notwendige Fenster ≥ 1/10 der Grundfläche. ArbStättV: lichte Höhe abhängig von der Grundfläche.<br>Bürobau: 3,00–3,10 m (wenig Installation) · 3,40 m (Installation ohne Lüftung) · 3,70 m (Lüftung) · 4,20 m (Großraum, kreuzende Kanäle). <b>Abgehängte Decke ❗</b> = Installationsraum.`},
];

SUBJ.bau={emo:'🏛️',name:'Baukonstruktion',desc:'Entwurfs- & Baukonstruktionstechnik: Gebäudeklassen, Mauerwerk, U-Wert, Feuchte, Schall, Treppen, Dächer, Pläne',topics:()=>BAU_TOPICS,
  card:`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">❗ Klausur-Schwerpunkte</h3>Alles mit <b>❗</b> stand auf Folien mit dem Ausrufezeichen-Männchen – laut Vorlesung besonders wichtig: <b>Gebäudeklassen & Sonderbauten</b>, <b>Mauermaße</b>, <b>Stahlbeton</b>, <b>Mindestwärmeschutz & Wärmebrücken</b>, <b>Feuchte/Glaser</b>, <b>Schall</b>, <b>Treppen & Rampen</b>, <b>Flachdächer</b>, <b>Pläne lesen</b>, <b>A/V</b>.<div class="row"><button onclick="start('bau_lbo')">Gebäudeklassen</button><button onclick="start('bau_waerme')">U-Wert</button><button onclick="start('bau_feuchte')">Feuchte</button><button onclick="start('bau_treppe')">Treppen</button><button onclick="start('bau_plaene')">Pläne</button></div></div>`,
  hint:'Eingaben: Zahlen mit Komma oder Punkt (0,185). Einheiten stehen am Feld – nur die Zahl eintippen.'};

// ---------- Erklärungen: wie man die Aufgaben eines Themas löst und warum ----------
Object.entries({
bau_plan:`
<h3>🎯 Worum geht's – und wozu?</h3>Bevor gebaut wird, regeln zwei Dinge den Rahmen: die <b>HOAI</b> (was der Architekt in welcher Phase leistet und wie er bezahlt wird) und das <b>Planungsrecht</b> (was auf einem Grundstück überhaupt gebaut werden darf).
<h3>🧠 HOAI-Leistungsphasen als Geschichte</h3>Erst klären, was gewollt ist (1 Grundlagen) → Ideen skizzieren (2 Vorplanung) → richtig durchplanen (3 Entwurf) → Bauantrag (4 Genehmigung) → Pläne für die Baustelle (5 Ausführung) → Ausschreibung schreiben (6) → Angebote vergeben (7) → Baustelle überwachen (8) → nach dem Bau betreuen (9).<br><b>Prozente verstehen statt pauken:</b> Am meisten Arbeit steckt in der Bauüberwachung (<b>LPH 8: 32 %</b>) und der Ausführungsplanung (<b>LPH 5: 25 %</b>), dann im Entwurf (<b>LPH 3: 15 %</b>). Die Randphasen 1 und 9 sind mit je 2 % am kleinsten.
<h3>🛠️ GRZ und GFZ berechnen</h3>${BILD.bau_grz}<ul><li>$GRZ=\\frac{\\text{Grundfläche des Gebäudes}}{\\text{Grundstücksfläche}}$ – <b>wie viel vom Grundstück überbaut</b> ist (der „Fußabdruck“).</li><li>$GFZ=\\frac{\\text{Geschossfläche aller Vollgeschosse}}{\\text{Grundstücksfläche}}$ – <b>wie dicht</b> gebaut wird (alle Stockwerke zusammen).</li></ul>
<h4>✍️ Beispiel</h4>Grundstück 600 m², Gebäude 180 m² Grundfläche, 2 Vollgeschosse:<br>$GRZ=\\frac{180}{600}=0{,}3$ · $GFZ=\\frac{2\\cdot180}{600}=0{,}6$.<br>Merke: Bei gleicher Fläche je Geschoss ist $GFZ=GRZ\\cdot\\text{Anzahl Geschosse}$.
<h3>🧠 Baulinie vs. Baugrenze</h3>Baulinie = Linie, an die man bauen <b>muss</b> (z. B. einheitliche Straßenfront). Baugrenze = Linie, die man nicht <b>überschreiten</b> darf – dahinter bleiben ist erlaubt.
<h3>⚠️ Typische Fehler</h3><ul><li>Bei der GFZ nur ein Geschoss gerechnet.</li><li>GRZ in Prozent angegeben – sie ist eine Verhältniszahl (0,3, nicht 30).</li></ul>`,

bau_lbo:`
<h3>🎯 Worum geht's – und wozu?</h3>Die Landesbauordnung teilt Gebäude in <b>Gebäudeklassen</b> ein. Je höher die Klasse, desto strenger die Brandschutzanforderungen. Der Grund ist die <b>Feuerwehr</b>: Mit der Steckleiter erreicht sie ca. 8 m, mit der Drehleiter ca. 23 m. Danach richten sich die Grenzen 7 m und 22 m.
<h3>🛠️ Gebäudeklasse bestimmen – Entscheidungsbaum</h3>${BILD.bau_gk}Höhe = Fußboden des höchsten Geschosses mit Aufenthaltsraum, im Mittel über Gelände (nicht die Firsthöhe!).<ol>
<li><b>Höher als 22 m?</b> → Hochhaus (Sonderbau).</li>
<li><b>Höher als 13 m?</b> → GK 5.</li>
<li><b>7 bis 13 m:</b> Jede Nutzungseinheit ≤ 400 m²? → GK 4, sonst GK 5.</li>
<li><b>Bis 7 m:</b><ul><li>höchstens 2 Nutzungseinheiten mit <b>zusammen</b> ≤ 400 m² und <b>freistehend</b> → GK 1</li><li>dasselbe, aber <b>nicht freistehend</b> (Reihen-/Doppelhaus) → GK 2</li><li>sonst (mehr Wohnungen oder mehr Fläche) → GK 3</li></ul></li></ol>
<h4>✍️ Beispiele</h4>Freistehendes EFH, 6 m, 1 Wohnung 180 m² → <b>GK 1</b>. Reihenmittelhaus, 6 m, 1 Wohnung → <b>GK 2</b>. Mehrfamilienhaus 6 m mit 4 Wohnungen → <b>GK 3</b>. 11 m, Wohnungen je 90 m² → <b>GK 4</b>. 18 m → <b>GK 5</b>. 30 m → <b>Hochhaus</b>.
<h3>🧠 Sonderbauten – Logik</h3>Sonderbau ist, was <b>besonders gefährlich</b> ist: viele Menschen (Versammlungsstätten, Schulen, Verkaufsstätten), Menschen, die sich nicht selbst retten können (Krankenhäuser, Kitas, Gefängnisse), sehr groß oder hoch (&gt; 22 m Hochhaus, &gt; 30 m Anlagen, &gt; 1.600 m² Geschossfläche, Garagen &gt; 1.000 m²) oder besondere Brand-/Explosionsgefahr.
<h3>⚠️ Typische Fehler</h3><ul><li>Bei GK 1 die Fläche <b>pro</b> Wohnung statt <b>zusammen</b> geprüft – bei GK 4 ist es umgekehrt: <b>je</b> Nutzungseinheit.</li><li>„Freistehend“ übersehen – das ist der einzige Unterschied zwischen GK 1 und 2.</li></ul>`,

bau_wand:`
<h3>🎯 Worum geht's – und wozu?</h3>Die <b>Gründung</b> leitet alle Lasten des Hauses in den Boden. Das <b>Mauerwerk</b> wird in einem festen Raster geplant, damit man Steine nicht zersägen muss – deshalb die „krummen“ Maße wie 24 cm oder 1,01 m.
<h3>🧠 Gründung</h3>${BILD.bau_fund}Welches Fundament trägt was? Stütze → <b>Punkt-/Einzelfundament</b> · Wand → <b>Streifenfundament</b> · ganzes Haus/schlechter Boden → <b>Plattenfundament</b> · tragfähiger Boden erst tief unten → <b>Tiefgründung</b> (Pfähle).<br>Warum mindestens ca. <b>80 cm tief</b>? Darüber kann der Boden gefrieren. Gefrierendes Wasser dehnt sich aus und würde das Fundament anheben.
<h3>🛠️ Mauermaße im Achtelmeter-Raster</h3>${BILD.bau_mass}Ein Stein (11,5 cm) plus eine Fuge (1 cm) ergibt genau <b>12,5 cm = ⅛ m</b>. Die Frage ist immer: <b>Wie viele Fugen fehlen oder kommen dazu?</b><ul>
<li><b>Außenmaß</b> (Mauerstück von Kante zu Kante): bei $x$ Köpfen gibt es nur $x-1$ Fugen – die letzte Fuge fehlt → $A=x\\cdot12{,}5-1$.</li>
<li><b>Öffnungsmaß</b> (Loch zwischen zwei Mauerstücken): an beiden Seiten liegt Fuge – eine Fuge zu viel → $Ö=x\\cdot12{,}5+1$.</li>
<li><b>Vorsprungsmaß</b>: Fugen heben sich auf → $V=x\\cdot12{,}5$.</li></ul>
<h4>✍️ Beispiel</h4>$x=8$: $A=8\\cdot12{,}5-1=99$ cm · $Ö=101$ cm · $V=100$ cm. Daher kommen die typischen Türöffnungen „1,01 m“ und Wanddicken „24 cm“ ($2\\cdot12{,}5-1$).
<h3>🧠 Steinformate</h3>Alle beginnen mit 240 × 115 mm, nur die Höhe wächst: DF 52 → NF 71 → 2DF 113 mm. Größere Formate (16DF, 20DF) sind 490 mm lang.
<h3>⚠️ Typische Fehler</h3><ul><li>+1 und −1 vertauscht. Eselsbrücke: Die <b>Öffnung</b> ist ein Loch – Löcher sind „großzügig“ → +1.</li><li>Bei 36,5 cm vergessen, dass das $3\\cdot12{,}5-1$ ist.</li></ul>`,

bau_beton:`
<h3>🎯 Worum geht's – und wozu?</h3>Beton ist der wichtigste Baustoff für Decken, Wände und Fundamente. Seine Schwäche: Er hält enormen <b>Druck</b> aus, reißt aber schon bei wenig <b>Zug</b>. Deshalb legt man Stahl hinein – den <b>Stahlbeton</b>.
<h3>🧠 Druck und Zug – das wichtigste Bild</h3>${BILD.bau_beton}Leg ein Lineal auf zwei Bücher und drück in der Mitte: Es biegt sich durch. Die <b>Oberseite wird gestaucht</b> (Druck), die <b>Unterseite gedehnt</b> (Zug). Bei einer Betondecke reißt also die Unterseite – deshalb liegt die Bewehrung <b>unten</b>. Faustregel: <b>Beton nimmt Druck, Stahl nimmt Zug.</b>
<h3>🧠 Betondeckung – warum so wichtig?</h3>Der Beton schützt den Stahl vor Rost. Ist die Schicht darüber zu dünn, kommen Wasser und Luft an den Stahl → er <b>rostet</b>, dehnt sich aus und <b>sprengt</b> den Beton ab. Abstandhalter sorgen dafür, dass der Stahl beim Betonieren nicht an den Rand rutscht.
<h3>🧠 Deckenbaustoffe vergleichen</h3>Leite Vor- und Nachteile aus den Eigenschaften ab:<ul><li><b>Stahlbeton:</b> schwer und massiv → guter Schall- und Brandschutz, dafür hohes Gewicht und schlechte Wärmedämmung; nach dem Gießen schwer änderbar.</li><li><b>Stahl:</b> leicht und fest, aber rostet und verliert im Feuer schnell seine Festigkeit → Korrosions- und Brandschutz nötig.</li><li><b>Holz:</b> leicht, einfach zu bearbeiten, behaglich – aber brennbar, leicht (schlechter Schallschutz) und feuchteempfindlich.</li></ul>
<h3>🧠 Decken und Schalung</h3>Plattendecke = reine Platte. Plattenbalkendecke = Platte + Balken (Unterzüge) darunter für größere Spannweiten. Die Schalung ist die „Gussform“; Spannanker halten beide Seiten zusammen, damit der flüssige Beton sie nicht auseinanderdrückt.<br>Abgehängte Decke = Hohlraum für Leitungen und Lüftung, besserer Raumklang, Revisionsöffnungen – macht das Geschoss aber höher.
<h3>🛠️ So knackst du die Auswahlfragen</h3>Bei Vor-/Nachteil-Fragen immer fragen: Folgt das aus <b>Gewicht</b>, <b>Festigkeit</b>, <b>Brennbarkeit</b> oder <b>Feuchte</b>? Dann ist die Antwort fast immer eindeutig.`,

bau_aw:`
<h3>🎯 Worum geht's – und wozu?</h3>Die Außenwand trennt warm von kalt, feucht von trocken. Dabei wandern durch sie <b>Wärme, Feuchte und Luft</b>. Der Wandaufbau mit Dämmung soll genau diese Transporte im Griff behalten.
<h3>🧠 Drei Transporte – jeweils ein Unterschied als Ursache</h3><ul><li>Unterschied in der <b>Temperatur</b> → <b>Wärmestrom</b></li><li>Unterschied im <b>Druck</b> (Wind) → <b>Strömung</b> von Luft</li><li>Unterschied in der <b>Konzentration</b> (Wasserdampf) → <b>Diffusion</b></li></ul>Natur gleicht Unterschiede immer aus – das ist die ganze Logik.
<h3>🧠 Zweischalige Wand von innen nach außen</h3>${BILD.bau_wand2}Innenputz → tragendes Hintermauerwerk → Kerndämmung → (Luftschicht) → Verblendmauerwerk. Die beiden Schalen werden mit Ankern aus <b>nichtrostendem</b> Stahl verbunden – rostende Anker würden in der feuchten Außenschale schnell versagen.
<h3>🛠️ Dämmstoffe einordnen</h3>Frag: <b>Woraus</b> ist er gemacht?<ul><li>Erdöl/Kunststoff → <b>synthetisch</b>: EPS (= Styropor, weiß, Kügelchen), XPS (= Styrodur, dichter, nimmt kaum Wasser auf), PUR.</li><li>Gestein/Glas → <b>mineralisch</b>: Mineralwolle, Schaumglas, Perlite, Blähton.</li><li>Pflanzen/Tiere → <b>nachwachsend</b>: Holzfaser, Zellulose, Hanf, Flachs, Schafwolle, Kokos.</li></ul>
<h3>🧠 Tür-Begriffe</h3><b>Türblatt</b> = der bewegliche Flügel, hängt an den <b>Bändern</b>. <b>Futter</b> = verkleidet die Laibung (die Wanddicke in der Öffnung), <b>Bekleidung</b> = die Blende auf der Wand. DIN links/rechts: Man steht auf der Seite, zu der sich die Tür öffnet – sind die Bänder links, ist es DIN links.
<h3>⚠️ Typische Fehler</h3><ul><li>Diffusion mit Strömung verwechselt: Diffusion braucht keinen Wind, nur einen Konzentrationsunterschied.</li><li>EPS und XPS vertauscht – Merkhilfe: <b>X</b>PS e<b>x</b>trudiert, dichter, für Bereiche mit Feuchte (Umkehrdach, Perimeter).</li></ul>`,

bau_waerme:`
<h3>🎯 Worum geht's – und wozu?</h3>Der <b>U-Wert</b> sagt, wie viel Wärme durch 1 m² Bauteil verloren geht, wenn innen und außen 1 Grad Unterschied ist. <b>Kleiner U-Wert = gut gedämmt.</b> Damit vergleicht man Wände und Fenster und weist den Wärmeschutz nach.
<h3>🛠️ U-Wert einer Wand – Schritt für Schritt</h3>${BILD.bau_uwert}<ol>
<li><b>Dicken in Meter</b> umrechnen (24 cm = 0,24 m)!</li>
<li>Für jede Schicht $R=\\frac{d}{\\lambda}$ – wie stark diese Schicht bremst.</li>
<li>Alles addieren plus die Übergangswiderstände: $R_T=R_{si}+\\sum\\frac{d}{\\lambda}+R_{se}$ mit $R_{si}=0{,}13$ (innen) und $R_{se}=0{,}04$ (außen).</li>
<li>$U=\\frac{1}{R_T}$.</li>
<li>Falls gefragt: Wärmestromdichte $q=U\\cdot(\\vartheta_i-\\vartheta_e)$ in W/m².</li></ol>
<b>Warum addieren?</b> Die Wärme muss nacheinander durch <b>jede</b> Schicht – wie Wasser durch mehrere Filter hintereinander. Die Widerstände summieren sich. $R_{si}$ und $R_{se}$ sind die dünnen Luftschichten an den Oberflächen, die auch etwas bremsen.
<h4>✍️ Beispiel (Vorlesung)</h4>1,5 cm Kalkputz (λ 0,7), 24 cm Vollziegel (1,2), 20 cm Mineraldämmung (0,04), 2 cm Kalkzementputz (1,0):<br>$R$: $\\frac{0{,}015}{0{,}7}=0{,}0214$ · $\\frac{0{,}24}{1{,}2}=0{,}2$ · $\\frac{0{,}20}{0{,}04}=5$ · $\\frac{0{,}02}{1{,}0}=0{,}02$<br>$R_T=0{,}13+0{,}0214+0{,}2+5+0{,}02+0{,}04=5{,}411$ → $U=\\frac{1}{5{,}411}\\approx0{,}185\\ \\frac{W}{m^2K}$.<br>Bei 20 °C innen und −10 °C außen: $q=0{,}185\\cdot30\\approx5{,}5\\ \\frac{W}{m^2}$.<br>Sieh dir an, wer die Arbeit macht: Die 20 cm Dämmung liefern $R=5$, die 24 cm Ziegel nur $0{,}2$. <b>λ entscheidet, nicht die Dicke.</b>
<h3>🧠 Wärmeübertragung</h3>Fester Stoff → <b>Leitung</b>. Strömende Luft/Wasser → <b>Konvektion</b>. Ohne Stoff, auch im Vakuum → <b>Strahlung</b> (wie Sonnenwärme).
<h3>🧠 Mindestwärmeschutz</h3>Die Innenoberfläche darf nicht zu kalt werden – sonst friert man (bauhygienisch: max. 2 K kälter als die Raumluft optimal), es bildet sich Tauwasser oder Schimmel. Es gilt das <b>strengere</b> der drei Kriterien.
<h3>⚠️ Typische Fehler</h3><ul><li>Dicke in cm eingesetzt → U-Wert 100-mal zu klein.</li><li>$R_{si}$ und $R_{se}$ vergessen.</li><li>U-Werte der einzelnen Schichten addiert – addiert werden nur die <b>R</b>-Werte!</li></ul>`,

bau_feuchte:`
<h3>🎯 Worum geht's – und wozu?</h3>Feuchte ist eine der häufigsten Ursachen für Bauschäden und Schimmel. Wer versteht, <b>wann</b> Wasserdampf zu Wasser wird, versteht auch, warum Wärmebrücken so gefährlich sind.
<h3>🧠 Die Kernidee: Warme Luft hält mehr Wasser</h3>Luft kann umso mehr Wasserdampf aufnehmen, je wärmer sie ist (Sättigungsdampfdruckkurve). Kühlt feuchte Raumluft an einer kalten Stelle ab, steigt ihre relative Feuchte – bis 100 %. Diese Temperatur heißt <b>Taupunkt</b>; darunter fällt <b>Tauwasser</b> aus (wie an einer kalten Flasche aus dem Kühlschrank).<br>Schimmel braucht nicht einmal Tauwasser: Liegt die relative Feuchte an der Oberfläche längere Zeit über <b>80 %</b>, wächst er schon.
<h3>🛠️ Drei Temperatur-Bedingungen für die Innenoberfläche $\\vartheta_{oi}$</h3>${BILD.bau_taupunkt}<ul><li>kein Tauwasser: $\\vartheta_{oi}>\\vartheta_T$ (Taupunkt)</li><li>kein Schimmel: $\\vartheta_{oi}>\\vartheta_{80}$ (Temperatur, bei der 80 % rel. Feuchte erreicht werden) – das ist strenger als der Taupunkt</li><li>behaglich: $\\vartheta_{oi}>\\vartheta_i-3\\,K$</li></ul>
<h3>🛠️ Wärmebrücke erkennen – geometrisch oder stofflich?</h3>${BILD.bau_wbruecke}Frag: <b>Liegt es an der Form oder am Material?</b><ul><li><b>Form</b>: Außen ist mehr Fläche als innen (Außenecke) – die kleine Innenfläche „heizt“ eine große Außenfläche → <b>geometrisch</b>.</li><li><b>Material</b>: Ein gut leitender Stoff stößt durch die Dämmung (durchlaufende Balkonplatte aus Stahlbeton) → <b>stofflich</b>.</li></ul>
An beiden Stellen ist die Innenoberfläche kälter → genau dort entstehen Tauwasser und Schimmel.
<h3>🧠 Feuchte in der Heizperiode</h3>Innen ist mehr Wasserdampf als außen (Kochen, Duschen, Atmen) → Partialdruckgefälle → Dampf <b>diffundiert nach außen</b> durch die Wand. Wird er unterwegs unter den Taupunkt abgekühlt, kondensiert er <b>in</b> der Wand. Nasse Baustoffe leiten Wärme besser → Dämmung wird schlechter → Wand wird noch kälter: ein Teufelskreis.<br>Das <b>Glaser-Verfahren</b> prüft rechnerisch: Kondensiert es? Wo? Wie viel? Ist das schädlich?
<h3>⚠️ Typische Fehler</h3><ul><li>Diffusionsrichtung falsch – im Winter immer von <b>warm/feucht innen</b> nach <b>kalt/trocken außen</b>.</li><li>Nasse Dämmung soll „besser“ dämmen – das Gegenteil ist richtig.</li></ul>`,

bau_schall:`
<h3>🎯 Worum geht's – und wozu?</h3>Schallschutz entscheidet, ob man in einer Wohnung die Nachbarn hört. Dafür muss man wissen, wie Schall gemessen wird (dB) und was eine Wand zum guten Schalldämmer macht.
<h3>🧠 Warum Dezibel?</h3>Das Ohr hört einen riesigen Bereich – vom Flüstern bis zum Düsentriebwerk ist der Schalldruck millionenfach größer. Mit einer <b>logarithmischen</b> Skala passt das auf 0 bis ca. 140 dB. Folge: dB-Werte darf man nicht einfach addieren. Laut Vorlesung entsprechen <b>+10 dB einer Verdopplung</b> (empfunden: doppelt so laut).
<h3>🧠 Pegel zum Einordnen</h3>${BILD.bau_db}0 Hörschwelle · 30 Flüstern · 50–60 Unterhaltung · 80 Hauptstraße · 100 Presslufthammer · 130 Schmerzschwelle · 140 Düsentriebwerk.
<h3>🧠 Schalldämmmaß R und R’</h3>${BILD.bau_flanken}$R$ gibt an, wie viel ein <b>Bauteil allein</b> dämmt (Labor). $R'$ ist der Wert <b>am Bau</b> – inklusive aller Nebenwege, über die Schall um die Wand herum läuft (flankierende Wände, Decke, Fugen). Deshalb ist $R'$ immer kleiner oder gleich $R$.
<h3>🧠 Was dämmt gut?</h3><ul><li><b>Masse</b>: Schwere Wände werden vom Schall kaum in Schwingung versetzt.</li><li><b>Entkopplung</b>: Zwei getrennte Schalen (Doppelständerwand, 63 dB) dämmen viel besser als eine (1 Lage GK: 47 dB, 2 Lagen: 55 dB) – der Schall muss zweimal „übersetzen“.</li><li>Dazu spielen Frequenz und Biegesteifigkeit eine Rolle.</li></ul>
<h3>🛠️ So knackst du die Auswahlfragen</h3>Bei Vergleichsfragen: mehr Masse oder mehr getrennte Schalen → bessere Dämmung. Bei R vs. R’: Steht „am Bau“ oder „Nebenwege“ dabei → R’.`,

bau_treppe:`
<h3>🎯 Worum geht's – und wozu?</h3>Treppen müssen sicher und bequem sein – also zur <b>Schrittlänge</b> des Menschen passen. Daraus kommen die Formeln. Rampen ersetzen Treppen für Rollstühle und Kinderwagen und dürfen deshalb nur flach sein.
<h3>🧠 Warum $2s+a=63$ cm?</h3>Ein normaler Schritt in der Ebene ist etwa 63 cm lang. Auf der Treppe kostet Hochsteigen doppelt so viel Kraft wie Vorwärtsgehen – deshalb zählt die Steigung $s$ doppelt.
<h3>🛠️ Treppe berechnen</h3>${BILD.bau_treppe}<ol><li>Steigungshöhe: $s=\\frac{\\text{Geschosshöhe}}{\\text{Anzahl Steigungen}}$ (Geschosshöhe von Fertigfußboden zu Fertigfußboden).</li><li>Auftritt aus der Schrittmaßregel: $a=63-2s$.</li><li>Kontrolle: Sicherheit $a+s\\approx46$ cm, Bequemlichkeit $a-s\\approx12$ cm.</li></ol>
<h4>✍️ Beispiel</h4>Geschosshöhe 280 cm, 16 Steigungen: $s=\\frac{280}{16}=17{,}5$ cm, $a=63-35=28$ cm. Kontrolle: $a+s=45{,}5$ (≈ 46 ✓), $a-s=10{,}5$ (etwas steiler als „bequem“).
<h3>🛠️ Rampe berechnen</h3>${BILD.bau_rampe}Max. <b>6 %</b> Steigung heißt: 6 cm Höhe auf 100 cm Länge. Also $L=\\frac{\\Delta h}{0{,}06}$ – Höhe in <b>Meter</b> einsetzen.<br>Alle <b>6 m</b> Lauflänge braucht man ein Zwischenpodest (1,50 × 1,50 m) zum Ausruhen. Anzahl Podeste = Anzahl Teilstücke − 1.
<h4>✍️ Beispiel</h4>60 cm Höhe: $L=\\frac{0{,}60}{0{,}06}=10$ m → zwei Läufe (6 m + 4 m) → <b>1 Zwischenpodest</b>. Bei genau 6 m braucht man noch keines.
<h3>🧠 Was du dir merken musst</h3>Notwendige Treppen: keine Rolltreppen oder Einschiebtreppen, Handläufe beidseitig (Ausnahme: Wohngebäude GK 1/2 und innerhalb von Wohnungen). Geländer 90 cm, ab 12 m Absturzhöhe 110 cm. Rampe: ≥ 1,20 m breit, Handläufe 85–90 cm, Bewegungsfläche 1,50 × 1,50 m oben und unten.
<h3>⚠️ Typische Fehler</h3><ul><li>Beim Auftritt $63-s$ statt $63-2s$ gerechnet.</li><li>Rampenhöhe in cm durch 0,06 geteilt → Länge 100-mal zu groß.</li><li>Ein Podest zu viel gezählt: 10 m Rampe = 2 Läufe = 1 Podest.</li></ul>`,

bau_dach:`
<h3>🎯 Worum geht's – und wozu?</h3>Das Dach muss Regen ableiten und Wärme halten. Beim <b>Steildach</b> geht es vor allem um die Begriffe, beim <b>Flachdach</b> um die richtige Reihenfolge der Schichten – und die folgt einer klaren Logik.
<h3>🧠 Begriffe am Steildach – am Haus „ablaufen“</h3>${BILD.bau_dachteile}<ul><li>Ganz oben, waagerecht: <b>First</b>.</li><li>Unten, waagerecht, mit Regenrinne: <b>Traufe</b> (dort „träufelt“ das Wasser ab).</li><li>Seitlicher Rand am Giebel: <b>Ortgang</b>.</li><li>Geneigte Kante, die <b>nach außen</b> zeigt (wie ein Bergrücken): <b>Grat</b>.</li><li>Geneigte Kante, die <b>nach innen</b> zeigt (wie ein Tal, dort sammelt sich Wasser): <b>Kehle</b>.</li><li>Dachaufbau mit senkrechtem Fenster: <b>Gaube</b>.</li></ul>
<h3>🧠 Flachdach: Warum liegt welche Schicht wo?</h3>${BILD.bau_flachdach}Regel: Die <b>Dampfsperre</b> liegt immer auf der <b>warmen Seite</b> der Dämmung – sie hält den Wasserdampf von innen ab, bevor er in die kalte Dämmung kommt und dort kondensiert.<ul>
<li><b>Warmdach</b> (unbelüftet): Decke → Dampfsperre → Dämmung → Abdichtung → Auflast. Die Abdichtung liegt oben und schützt alles darunter.</li>
<li><b>Kaltdach</b> (belüftet): Über der Dämmung liegt eine <b>Luftschicht</b>, die Feuchte abtransportiert, darüber Schalung und Abdichtung.</li>
<li><b>Umkehrdach</b>: „umgekehrt“ – die Dämmung liegt <b>über</b> der Abdichtung. Die Abdichtung ist so vor Sonne, Frost und Beschädigung geschützt. Die Dämmung liegt aber im Regen → sie muss Wasser aushalten → <b>XPS</b>. Kies oder Platten beschweren sie, damit sie nicht aufschwimmt oder wegfliegt.</li></ul>
<h3>⚠️ Typische Fehler</h3><ul><li>Grat und Kehle vertauscht (Grat = Bergrücken, Kehle = Rinne).</li><li>Beim Umkehrdach EPS gewählt – EPS saugt Wasser auf, nur XPS geht.</li></ul>`,

bau_plaene:`
<h3>🎯 Worum geht's – und wozu?</h3>Baupläne sind die Sprache, in der alle am Bau sich verständigen. Wer die Regeln kennt, kann jeden Plan lesen: welche Ansicht, welches Material, welches Maß.
<h3>🧠 Grundriss, Schnitt, Ansicht</h3><ul><li><b>Grundriss</b>: Das Haus wird waagerecht in ca. 1 m Höhe aufgeschnitten, man schaut von oben hinein – so sieht man Wände, Türen und Fenster.</li><li><b>Schnitt</b>: senkrecht aufgeschnitten, entlang der Schnittlinie A–A im Grundriss – zeigt Höhen, Decken, Treppen.</li><li><b>Ansicht</b>: das Haus von außen.</li></ul>Alle drei hängen über die <b>Dreitafelprojektion</b> zusammen: Maße lassen sich von einer Ansicht in die andere übertragen.
<h3>🛠️ Schraffuren erkennen</h3>Merke dir die auffälligen: <b>Zickzack/Wellen</b> = Wärmedämmung (weich und luftig) · <b>Diagonalen</b> = Mauerwerk · <b>enge Diagonalen mit Punkten</b> = Stahlbeton (Punkte = Gesteinskörnung) · Erdreich mit eigenem Muster · Abdichtung als dicke Linie.
<h3>🛠️ Bemaßung lesen</h3>${BILD.bau_plan}<ul><li>Bei Öffnungen: <b>Breite über</b> der Maßlinie, <b>Höhe unter</b> der Maßlinie.</li><li>Hochgestellte Zahl = Millimeter: 1,13<sup>5</sup> = 1,135 m.</li><li>Maßketten von <b>innen nach außen</b>: erst Öffnungen und Pfeiler (am detailliertesten), dann Wände und Räume, dann Vorsprünge, ganz außen das Gesamtmaß. Logik: Vom Detail zum Ganzen.</li></ul>
<h3>🧠 Höhenkoten und Treppenpfeil</h3>Rohbau = <b>gefülltes schwarzes</b> Dreieck (noch „roh“, massiv), Fertigmaß = <b>leeres</b> Dreieck. ±0,00 ist die Oberkante des Fertigfußbodens im EG. Der Treppenpfeil zeigt <b>immer nach oben</b> – auch im oberen Geschoss.
<h3>⚠️ Typische Fehler</h3><ul><li>Breite und Höhe bei Öffnungen vertauscht.</li><li>Den Grundriss für eine Draufsicht aufs Dach gehalten – er ist ein Schnitt.</li></ul>`,

bau_huelle:`
<h3>🎯 Worum geht's – und wozu?</h3>Über die Gebäudehülle (Wände, Dach, Fenster, Boden) geht Wärme verloren. Je <b>weniger Hüllfläche</b> ein Gebäude im Verhältnis zu seinem Volumen hat, desto weniger verliert es. Das misst das <b>A/V-Verhältnis</b>.
<h3>🛠️ A/V für einen Quader berechnen</h3><ol><li>Hüllfläche: alle 6 Seiten, $A=2(ab+ah+bh)$ – Boden und Dach zählen mit, weil auch dort Wärme verloren geht.</li><li>Volumen: $V=a\\cdot b\\cdot h$.</li><li>$\\frac{A}{V}$ in 1/m.</li></ol>
<h4>✍️ Beispiel</h4>20 m × 10 m × 6 m: $A=2(200+120+60)=760$ m², $V=1.200$ m³ → $\\frac{A}{V}=\\frac{760}{1.200}\\approx0{,}63\\ \\frac1m$.
<h3>🧠 Warum ist kompakt besser?</h3>${BILD.bau_av}Vergleich: Ein Würfel 10 × 10 × 10 m hat $\\frac{600}{1.000}=0{,}6$. Ein Würfel 20 × 20 × 20 m hat $\\frac{2.400}{8.000}=0{,}3$. <b>Große</b> Gebäude und <b>kompakte</b> Formen haben ein kleineres A/V – die Fläche wächst nur quadratisch, das Volumen aber kubisch. Die kompakteste Form ist die Halbkugel; verwinkelte Gebäude mit Erkern und Vorsprüngen haben das größte A/V.<br>Darum sinkt A/V, wenn man mehrere kleine Häuser zu einem großen zusammensetzt (z. B. Reihenhaus statt Einzelhäuser).
<h3>🧠 Geschosshöhen</h3>Lichte Höhe von Aufenthaltsräumen mind. <b>2,30 m</b> (LBO BW). Im Bürobau wächst die Geschosshöhe mit der Technik: wenig Installation 3,00–3,10 m · Installation 3,40 m · Lüftung 3,70 m · Großraum mit Kanälen 4,20 m. Grund ist der Platz für die abgehängte Decke.
<h3>⚠️ Typische Fehler</h3><ul><li>Nur die 4 Wände als Hüllfläche gezählt.</li><li>„Großes A/V = gut“ – es ist umgekehrt: <b>klein</b> ist gut.</li></ul>`,
}).forEach(([id,h])=>BAU_TOPICS.find(t=>t.id===id).lern=h);

// ---------- Begriffe zum Eintippen (auch als Zuordnen/Ankreuzen): [Beschreibung, Begriff, weitere richtige Schreibweisen …] ----------
const BAU_BEGR={
 bau_plan:[['HOAI-Leistungsphase 1','Grundlagenermittlung'],['HOAI-Leistungsphase 3 (15 %)','Entwurfsplanung'],['HOAI-Leistungsphase 5, mit 25 % die zweitgrößte','Ausführungsplanung'],
  ['HOAI-Leistungsphase 8, mit 32 % die größte','Objektüberwachung','Bauüberwachung'],['Linie im Bebauungsplan, an die gebaut werden muss','Baulinie'],
  ['Linie im Bebauungsplan, die nicht überschritten werden darf','Baugrenze'],['Bauleitplan der Gemeinde mit den Bauflächen W, M, G, S','Flächennutzungsplan','FNP'],
  ['Plan mit den Baugebieten WR, WA, MI, GE …','Bebauungsplan','B-Plan'],['Grundfläche geteilt durch Grundstücksfläche','Grundflächenzahl','GRZ'],['Geschossfläche aller Vollgeschosse geteilt durch Grundstücksfläche','Geschossflächenzahl','GFZ']],
 bau_lbo:[['Gebäude über 22 m – immer ein Sonderbau','Hochhaus'],['Gebäudeklasse für freistehende Gebäude ≤ 7 m mit ≤ 2 Nutzungseinheiten (zusammen ≤ 400 m²)','GK 1','Gebäudeklasse 1','1'],
  ['Gebäudeklasse wie GK 1, aber nicht freistehend','GK 2','Gebäudeklasse 2','2'],['Gebäudeklasse für Gebäude ≤ 13 m mit Nutzungseinheiten je ≤ 400 m²','GK 4','Gebäudeklasse 4','4'],
  ['Feuerwehrgerät, von dem die 22-m-Grenze kommt (ca. 23 m)','Drehleiter'],['Feuerwehrgerät, von dem die 7-m-Grenze kommt (ca. 8 m)','Steckleiter'],
  ['Gebäude mit besonderer Art oder Nutzung, z. B. Krankenhaus, Schule, Versammlungsstätte','Sonderbau','Sonderbauten']],
 bau_wand:[['Gründung, die Lasten über Pfähle oder Senkkästen tief in den Boden leitet','Tiefgründung'],['Fundament unter Wänden','Streifenfundament'],
  ['Fundament unter einer Stütze','Einzelfundament','Punktfundament'],['Frostfreie Gründungstiefe unter GOK','80 cm','0,8 m','80'],
  ['Steinformat 240/115/71','Normalformat','NF'],['Steinformat 240/115/52','Dünnformat','DF'],['Grundmaß im Mauerwerksbau: 12,5 cm','Achtelmeter'],
  ['Bauteil, das eine Öffnung gerade überbrückt','Sturz']],
 bau_beton:[['Gemisch aus Gesteinskörnung, Wasser und Zement','Beton'],['Verbundstoff: Beton nimmt Druck, Stahl nimmt Zug auf','Stahlbeton'],
  ['Folge zu geringer Betondeckung an der Bewehrung','Korrosion'],['Bauteil, das die Betondeckung der Bewehrung sichert','Abstandhalter'],
  ['Decke aus reiner Stahlbetonplatte','Plattendecke'],['Decke aus Platte plus Balken bzw. Unterzügen','Plattenbalkendecke'],['Decke mit Installationsraum darüber für Lüftung und Leitungen','abgehängte Decke']],
 bau_aw:[['Transportprozess durch die Wand aufgrund von Konzentrationsunterschieden','Diffusion'],['Dämmstoff EPS, umgangssprachlich','Styropor'],['Dämmstoff XPS, umgangssprachlich','Styrodur'],
  ['Kurzform für Wärmedämmverbundsystem','WDVS'],['Äußere Mauerschale bei zweischaliger Wand','Verblender','Verblendmauerwerk','Vormauerschale'],
  ['Nichttragende Innenwand aus Metallständerwerk und Gipskarton','Trockenbau','Trockenbauwand','Ständerwand'],['Mineralischer Dämmstoff aus aufgeschäumtem Glas','Schaumglas']],
 bau_waerme:[['Wärmeübertragung durch Strömung in Gasen oder Flüssigkeiten','Konvektion'],['Wärmeübertragung von Molekül zu Molekül in festen Stoffen','Wärmeleitung','Leitung'],
  ['Wärmeübertragung durch elektromagnetische Wellen, auch im Vakuum','Strahlung','Wärmestrahlung'],['Kennwert λ in W/(mK)','Wärmeleitfähigkeit'],
  ['R = d/λ heißt …','Wärmedurchlasswiderstand'],['U = 1/R_T heißt …','Wärmedurchgangskoeffizient','U-Wert'],['Geringstmöglicher Wärmedurchlasswiderstand, bei dem die Nutzbarkeit noch gegeben ist','Mindestwärmeschutz']],
 bau_feuchte:[['Thermische Schwachstelle mit erhöhtem Wärmeverlust, z. B. Außenecke','Wärmebrücke'],['Wärmebrücke, bei der eine kleine Innenfläche einer größeren Außenfläche gegenübersteht','geometrische Wärmebrücke','geometrisch'],
  ['Wärmebrücke durch unterschiedliche Baustoffe, z. B. durchlaufende Balkonplatte','stoffliche Wärmebrücke','stofflich'],['Nachweisverfahren für den Feuchteschutz: kondensiert es, wo, wie viel?','Glaser-Verfahren','Glaserverfahren'],
  ['Wasser, das bei Taupunktunterschreitung im Bauteil ausfällt','Tauwasser','Kondensat'],['Salzablagerungen an der Oberfläche durch gelöste Salze','Ausblühungen','Ausblühung'],['Temperatur, bei der Wasserdampf kondensiert','Taupunkt','Taupunkttemperatur']],
 bau_schall:[['Mechanische Schwingungen eines elastischen Mediums im Hörbereich','Schall'],['Pegel bei ca. 130 dB','Schmerzschwelle'],['Pegel bei 0 dB','Hörschwelle'],
  ['Vermögen eines Bauteils, Schall zu dämmen (R in dB)','Schalldämmmaß','Schalldämm-Maß'],['R′ inklusive Nebenwege heißt …','Bau-Schalldämm-Maß','Bauschalldämmmaß'],['Einheit des Schalldruckpegels','Dezibel','dB']],
 bau_treppe:[['Schrittmaßregel 2s + a = …','63 cm','63'],['Treppe, die als Rettungsweg vorgeschrieben ist','notwendige Treppe'],['Maximale Neigung einer barrierefreien Rampe','6 %','6'],
  ['Geländerhöhe bei Absturzhöhe bis 12 m','90 cm','90'],['Treppenform mit Stufen um eine Mittelsäule','Spindeltreppe'],['Absatz zwischen zwei Treppenläufen','Podest','Zwischenpodest']],
 bau_dach:[['Obere waagerechte Kante des Steildachs','First'],['Untere Dachkante mit der Rinne','Traufe'],['Seitlicher Dachrand am Giebel','Ortgang'],
  ['Einspringende Kante zwischen zwei Dachflächen','Kehle'],['Geneigte Außenkante, z. B. am Walmdach','Grat'],['Flachdach mit Dämmung über der Abdichtung','Umkehrdach'],
  ['Unbelüftetes Flachdach mit Dampfsperre unter der Dämmung','Warmdach'],['Belüftetes Flachdach mit Luftschicht über der Dämmung','Kaltdach']],
 bau_plaene:[['Waagerechter Schnitt ca. 1 m über dem Fußboden','Grundriss'],['Darstellung mit Maßen und Höhen in drei Ansichten','Dreitafelprojektion'],
  ['Schraffur im Zickzack','Wärmedämmung','Dämmung'],['Höhenkote als schwarzes Dreieck','Rohbaumaß','Rohbau'],['Höhenkote als leeres Dreieck','Fertigmaß'],['Abkürzung BRH','Brüstungshöhe']],
 bau_huelle:[['Wärmeübertragende Hüllfläche geteilt durch beheiztes Volumen','A/V-Verhältnis','A/V'],['Bauteil mit dem größten Anteil an den Energieverlusten im Bestand (25 %)','Außenwände','Außenwand'],
  ['Mindestens lichte Höhe von Aufenthaltsräumen nach LBO BW','2,30 m','2,3 m','2,30','2,3'],['Raum über der abgehängten Decke für Leitungen','Installationsraum']]};
begriffe(BAU_BEGR,BAU_TOPICS);
