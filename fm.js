// ===== Facility Management: FM1 Grundlagen Teil 1–3 (TFM 2026) =====
// nutzt de, tn, mc, mcq, QB, G, SUBJ aus index.html

// Zuordnungsaufgabe: {Kategorie:[Beispiele]} → Beispiel ziehen, Kategorie wählen
function cls(map,q,sol){const ks=Object.keys(map),k=pick(ks),it=pick(map[k]);return withAlt(mc(q(it),k,ks.filter(x=>x!==k),sol?sol(k,it):`Richtig: <b>${k}</b>`),{match:()=>zuo(map,q('…')+'<br><span class="mut">Ordne jede Zeile richtig zu.</span>')})}

const LM_SEQ=['Rahmenvereinbarung','Implementierung','Detailvereinbarung','Arbeitsvorbereitung','Leistungsfreigabe','Leistungserbringung','Leistungskontrolle','Leistungsdokumentation','Leistungsabnahme','Leistungsverwaltung','Leistungsverbesserung'];
const LM_PH={
 'Input-Phase (WAS, WIEVIEL, WANN?)':['Bedarfsermittlung','Anforderungserfassung','Bedarfsumsetzung in Ressourcen und Leistungen','Anforderungsumsetzung in Ressourcen und Leistungen','Beschaffung von Ressourcen und Leistungen'],
 'Leistungserbringungsphase (AUF WELCHE ART UND WEISE?)':LM_SEQ,
 'Output-Phase (reflektieren, optimieren, intensivieren, abbestellen)':['Ressourcen- und Leistungsanalyse (Wirtschaftlichkeit, Effizienz, Effektivität)','Bedarfsreflexion','Anforderungsanalyse','Bedarfsoptimierung','Ressourcen- und Leistungsoptimierung']};
const LZ=['Konzeption','Planung','Errichtung','Vermarktung','Beschaffung','Betrieb & Nutzung','Umbau & Sanierung','Leerstand','Verwertung'];

const FUNK=[['FRM – Facility Resource Management','Organisationsverantwortung','Sicherstellung der Ressourcenverfügbarkeit','Organisations- bzw. Produktlebenszyklus','kerngeschäftsbezogen','Erfüllung der Organisationspflichten','Kerngeschäft → FRM'],
 ['FPM – Facility Performance Management (Dienstleistungssteuerung)','Leistungsverantwortung','Sicherstellung der Bedarfserfüllung','Bedarfszyklus','objektübergreifend','rechtskonforme Delegation sicherstellen','FRM → FPM'],
 ['FOM – Facility Object Management (Objektmanagement)','Objektverantwortung','Sicherstellung der Anforderungserfüllung','Objektlebenszyklus','objektbezogen','Wahrnehmung der Betreiberpflichten sicherstellen','FPM → FOM'],
 ['FSM – Facility Services Management','Auftragsverantwortung','Sicherstellung der Leistungserfüllung','Vereinbarungszyklus','vertragsbezogen','gewerkebezogene Rechtskonformität','FOM → FSM'],
 ['FS – Facility Services','Ausführungsverantwortung','operative Leistungsbereitstellung','Laufzeit der jeweiligen Disposition','servicebezogen','Arbeitspflicht','FSM → FS']];
const FUNK_A=['Verantwortungsbereich','Aufgabe','Horizont','Bezugspunkt','Pflichten','Übergabepunkt'];

const DIN32736={
 'A – Technische Facility Services':['Übernehmen/Inbetriebnehmen','Bedienen','Inspizieren','Warten','Instandsetzen','Prüfen (Sachverständige)','Not- & Stördienste','Dokumentieren','Informieren und konzipieren','Verfolgung der Gewährleistung'],
 'B – Infrastrukturelle Facility Services':['Unterrichten/Beauftragtenwesen','Verpflegungs-/Cateringdienste','DV-Dienstleistungen','Gärtnerdienste','Hausmeisterdienste','Interne Postdienste','Kopier- und Druckereidienste','Reinigungs- und Pflegedienste','Sicherheitsdienste','Beförderungs- und Transportdienste','Umzugsdienste','Waren- und Logistikdienste','Winterdienste','Zentrale Telekommunikationsdienste','Kommunikations-/Versammlungsdienste','Informationsdienste','Entsorgen','Versorgen','Flächenmanagement'],
 'C – Kaufmännische Facility Services':['Vertragsmanagement','Objektbuchhaltung','Beschaffungsmanagement','Steuerung','Betreuungsdienste','Rechnungswesen und Controlling','Akquisitionsdienstleistungen']};
const DIN15221={
 'Nutzungsorientiert: Facility Services an Mensch und Organisation':['Arbeitsplatz-/Mitarbeiterdienste (z. B. Umweltschutz, Brandschutz, IT-Dienste, Catering)','Hausdienste (Hausmeister, Sicherheits- und Empfangsdienste, Schlüsseldienste, Help Desk)','Logistikdienste (Wareneingang, Zutrittskontrolle, Reisedienste, Fuhrpark)','Kommunikations-/Versammlungsdienste (Konferenzraum-, Veranstaltungsdienste)'],
 'Property Services an der Infrastruktur':['Betriebsdienste (Bedienung der Gebäudeausrüstung, Belegungsplanung, Parkraum, Entsorgung)','Wartungs-/Inspektions-/Instandsetzungsdienste (inkl. Pflicht- und Hygieneprüfungen)','Pflege-/Reinigungsdienste (Unterhalts-, Glas- und Fassadenreinigung, Winterdienst)','Bau- und Gestaltungsdienste (Umzüge, Flächenmanagement, Umbau- und Sanierungsprojekte)'],
 'Eigentumsorientiert: Property Services für Vermieter bzw. Eigentümer':['Buchhaltungsdienste (Betriebs- und Nebenkostenabrechnung, Mahnwesen, Kautionen)','Verwaltungsdienste (Mieteranfragen, Gewährleistung, Hausrecht, Versicherungsfälle)','Betreuungsdienste am Mieter (Objektübergaben und -abnahmen, Mieterkommunikation)','Betreuungsdienste am Vermieter/Eigentümer (Leerstandsbetreuung, Eigentümerpflichten, Mieterausbauten)','Anmietungsdienste für den Nutzer (Flächen-, Qualitäts- und Kostensichtung)']};

Object.assign(QB,{
f_def:[
 ['Wie definiert die <b>ISO 41001</b> Facility Management?','Organisatorische Funktion, die Menschen, Orte und Prozesse in der gebauten Umgebung integriert, um die Lebensqualität der Menschen und die Produktivität des Kerngeschäfts zu verbessern',['Das technische, kaufmännische und infrastrukturelle Management von Immobilien','Die Bewirtschaftung von Gebäuden durch den Hausmeister','Die Vermietung und Verwaltung von Gewerbeflächen'],'„people, place and process within the built environment“.'],
 ['Wie definiert die <b>DIN EN 15221-1</b> Facility Management?','Integration von Prozessen innerhalb einer Organisation zur Erbringung und Entwicklung vereinbarter Leistungen, die die Effektivität der Hauptaktivitäten unterstützen und verbessern',['Gesamtheit aller Hausmeister- und Reinigungsdienste','Management der Wertschöpfungsprozesse des Kerngeschäfts','Technisches Gebäudemanagement in der Nutzungsphase'],''],
 ['Wie definiert die <b>GEFMA</b> (650-2) Facility Management?','Aufeinander abgestimmte Tätigkeiten zum Leiten und Lenken von Facility Prozessen im Rahmen eines Facility Management-Systems',['Integration von Menschen, Orten und Prozessen in der gebauten Umgebung','Technisches, infrastrukturelles und kaufmännisches Gebäudemanagement','Bereitstellung von Arbeitsplätzen durch externe Dienstleister'],''],
 ['Warum ist „FM = technisches, kaufmännisches und infrastrukturelles Management von Immobilien“ laut Vorlesung <b>keine</b> gute Definition?','Sie reduziert FM auf operative Gebäudedienste (Bild des „Ölkännchen-Hausmeisters“) – FM ist aber eine am Kerngeschäft ausgerichtete Managementdisziplin',['Weil FM nur kaufmännische Aufgaben umfasst','Weil Immobilien im FM keine Rolle spielen','Weil FM ausschließlich von externen Dienstleistern erbracht wird'],''],
 ['Was ist der <b>Gegenstand</b> des Facility Management?','Serviceprozesse (z. B. Beschaffung, Entsorgung, Logistik) und Infrastruktursysteme (z. B. bauliche Anlagen, Ver- und Entsorgungsanlagen)',['Ausschließlich die Kernprozesse eines Unternehmens','Nur die technische Gebäudeausrüstung','Die Produktentwicklung des Kerngeschäfts'],'Aufgabe: Bereitstellung und Bewirtschaftung der Infrastruktursysteme sowie Planung, Steuerung und Optimierung der Unterstützungsprozesse.'],
 ['Warum sollen die FM-Prozesse eng mit dem Kerngeschäft verzahnt werden?','Damit die wertbildenden Prozesse höchstmögliche Produktivität erreichen – und damit höchstmögliche Wirtschaftlichkeit bzw. Wettbewerbsfähigkeit',['Damit FM selbst zum Kerngeschäft wird','Damit die FM-Abteilung möglichst groß wird','Damit das Kerngeschäft die FM-Aufgaben selbst übernimmt'],'FM-Prozesse sind unterstützende Sekundärprozesse.'],
 ['In welche zwei Anwendungsbereiche gliedern sich die Leistungen des Facility Managers?','Fläche und Infrastruktur sowie Mensch und Organisation',['Technik und Kaufmännisches','Planung und Bau','Eigentümer und Mieter'],''],
 ['Laut Vorlesung: Was bedeutet Management?','Beherrschen der Veränderungen – mit hoher Trefferquote richtiger Entscheidungen',['Verwalten des Bestehenden','Ausführen operativer Tätigkeiten','Minimieren aller Kosten'],'Zyklen (Wirtschafts-, Politik-, Klima-, Organisations-, Produkt-, Lebens-, Markt-, Vertragszyklus) erzeugen Veränderungen.'],
 ['FM stellt sicher, dass die Arbeitsoptionen verfügbar sind – mit welchen Merkmalen?','vereinbarte Funktion, am vereinbarten Ort, zur vereinbarten Zeit, in vereinbarter Qualität, zu vereinbarten Kosten',['zum niedrigsten Marktpreis, unabhängig von der Qualität','nur während der Kernarbeitszeit','ausschließlich durch eigenes Personal'],'Außerdem: beherrschte Risiken und zukunftsfähige Assets.'],
 ['Was braucht das Kerngeschäft vom FM, um seine Ziele zu erreichen?','Arbeitsoptionen, Ambiente, Umfeld, Atmosphäre, Engagement, Unterstützung',['Möglichst niedrige Mieten','Eigene Hausmeister in jeder Abteilung','Ausschließlich Einzelbüros'],'Ziele der Entscheidungsträger: Kunden, Risiken, Liquidität, Lösungen, Veränderungen, Prozesse, Image, Mitarbeiter.'],
 ['Welches ist ein Merkmal für <b>gutes</b> FM?','Ein an der Unternehmensstrategie ausgerichtetes Zielbild mit wirksamen Steuerungskennzahlen',['Möglichst wenige Berichte','Kein Kontakt zum Kerngeschäft','Möglichst viele Eigenleistungen um jeden Preis'],'Weitere: aussagekräftige Berichte, nachhaltige Lösungen, transparenter Status der Assets, direkte Kommunikation, motivierte Mitarbeiter, professionelle externe Vertragspartner.'],
 ['Fazit der Vorlesung: Facility Management ist …','das Management aller Prozesse, die nicht zu den Kernprozessen gehören – und ein kritischer Faktor für den nachhaltigen Unternehmenserfolg',['die Ausführung aller Hausmeisterdienste','ein Teilbereich des Marketings','das Management der Kernprozesse'],''],
 ['Wann ist es sinnvoll, eine bisher selbst erbrachte Dienstleistung <b>outzusourcen</b>?','Wenn ein Dienstleister sie zum gleichen Anforderungsniveau günstiger oder zu gleichen Kosten in höherer (notwendiger) Qualität erbringen kann',['Immer, weil Fremdleistung grundsätzlich billiger ist','Nur wenn die Leistung zum Kerngeschäft gehört','Wenn das eigene Personal ausgelastet ist – unabhängig von Kosten und Qualität'],''],
 ['Wer steht nach GEFMA im Mittelpunkt des FM?','der Mensch – Komfort und Wohlfühlfaktoren für den Nutzer (Kunden)',['das Gebäude','der Eigentümer','die Technik'],''],
 ['Welche Norm(enreihe) regelt FM international?','ISO 41001 ff. (z. B. 41001 Managementsysteme, 41011 Begriffe, 41012 Sourcing, 41014 FM-Strategie)',['ISO 9001','DIN 276','ISO 14001'],'Weitere „Definierer“ von FM: GEFMA, DIN, IFMA, EuroFM, RealFM.'],
 ['Wo gibt es Facility Management?','In jedem Unternehmen (Handel, Dienstleistung, Industrie), jeder Organisation und bei der öffentlichen Hand',['Nur in großen Bürogebäuden','Nur bei Immobilienunternehmen','Nur in der Industrie'],''],
],
f_beruf:[
 ['Ein Facility Manager arbeitet bei einer Bank und definiert die Anforderungen des Kerngeschäfts an die Gebäude. Einsatzbereich?','beim Nutzer der Infrastruktursysteme (Eigennutzer)',['beim Immobilienverwalter','beim FM-Dienstleister','in der Bauaufsicht'],'Typisch: enge Bindung an die Kernprozesse, Abstimmung zwischen Primär- und Sekundärprozessen.'],
 ['Ein Facility Manager sorgt im Auftrag des Eigentümers für ausgelastete, effizient betriebene Objekte und zufriedene Mieter. Einsatzbereich?','beim Immobilienverwalter (Eigentümer bzw. Betreiber)',['beim Nutzer der Infrastruktursysteme','beim FM-Dienstleister','beim Energieversorger'],'Überwiegend Managementleistungen im Sinne des Property Management; Gebäudedienste werden vergeben. Ziel: Renditeinteresse des Eigentümers.'],
 ['Bei welchem Einsatzbereich liegt die Gesamtverantwortung für Anforderungsdefinition und Controlling <b>beim Auftraggeber</b>?','beim FM-Dienstleister',['beim Nutzer','beim Immobilienverwalter','bei allen gleichermaßen'],'Einsatz als Objektmanager, im Vertrieb, in der Kalkulation oder Einsatzplanung des Dienstleisters.'],
 ['Wodurch grenzt sich der Facility Manager von Architekten, Bauingenieuren oder Versorgungstechnikern ab?','Er plant, koordiniert, steuert, kontrolliert und beauftragt deren Leistungen',['Er führt deren Arbeiten selbst aus','Er hat keinerlei technische Qualifikation','Er ist nur in der Planungsphase tätig'],'Quereinstieg aus diesen Berufsfeldern ist vereinfacht möglich.'],
 ['Welche drei zentralen Rollen enthält das <b>Interaktionsmodell</b>?','Auftraggebende, Dienstleistende, Nutzende',['Eigentümer, Mieter, Makler','Planer, Bauherr, Architekt','Investor, Bank, Staat'],'Auftraggebende: Leistungsbeschaffung · Dienstleistende: Leistungserbringung · Nutzende: Leistungsbezug.'],
 ['Wer zählt im Interaktionsmodell zu den <b>Nutzenden</b>?','Nicht nur Mietende, sondern alle temporär anwesenden Personen wie Mitarbeitende, Besuchende, Patienten',['Nur die Mieter mit Mietvertrag','Nur der Eigentümer','Nur die Dienstleister'],''],
 ['Wie beschaffen Auftraggebende FM- und FS-Leistungen?','im Einladungsverfahren oder über öffentliche Ausschreibungen (objekt- und nutzungsspezifisch)',['ausschließlich über Zuruf','gar nicht – Leistungen entstehen automatisch','nur über den Mieterverein'],''],
 ['Welche <b>Doppelrolle</b> hat der Facility Manager in Bauprojekten?','Als pbFM (planungs- und baubegleitendes FM) bringt er die künftigen Nutzeranforderungen ein – als Auftragnehmer setzt er sie mit den Fachplanern um',['Er ist zugleich Bauherr und Architekt','Er ist Bauleiter und Statiker','Er vertritt Mieter und Vermieter vor Gericht'],''],
 ['Wie hoch ist das FM-Marktvolumen in Deutschland (gefma 2022)?','ca. 152 Mrd. € (≈ 4,5 % des BIP, ca. 5 Mio. Beschäftigte)',['ca. 15 Mrd. € (2 % des BIP)','ca. 1.150 Mrd. €','ca. 18 Mrd. € (4 % des BIP)'],'Global ≈ 1.150 Mrd. US-$; Österreich 18 Mrd. € (4,0 %); Schweiz 15 Mrd. € (2,0 %).'],
 ['Welche vier Arbeitsformen nennt das Berufsbild beim <b>Workplace Management</b>?','Traditionelles Büro, hybrides Büro, Homeoffice, Remote Work',['Großraum, Einzelbüro, Kantine, Lager','Schicht-, Nacht-, Wochenend-, Teilzeitarbeit','Coworking, Hotel, Café, Zug'],'Statt fixer Arbeitsplätze: Arbeitswelten für Activity-Based Working.'],
 ['Was zählt zur <b>digitalen Transformationskompetenz</b> im FM?','Umgang mit IoT, Big Data, KI, BIM und Cybersecurity',['Bedienung einer Schreibmaschine','Nur Excel-Kenntnisse','Programmierung von Videospielen'],''],
 ['Welche großen Hebel zur Reduktion von Treibhausgasen nennt das Berufsbild?','Kreislaufwirtschaft, Energieeinsparung, Wechsel auf erneuerbare Energien',['Mehr Flächen bauen','Längere Arbeitszeiten','Mehr Dienstreisen'],'Neue EU-Klimaziele → neue KPIs und Benchmarks in der Immobilienbranche.'],
 ['Warum gilt FM trotz hoher Digitalisierung als „People Business“?','Weil Kommunikation, Kooperation, Kundenorientierung, Teamfähigkeit und Wertschätzung entscheidend sind',['Weil keine Technik eingesetzt wird','Weil nur Personalvermittlung betrieben wird','Weil FM ausschließlich Catering ist'],'Diversität und Inklusion sind Schlüsselfaktoren für interdisziplinäre Teams.'],
 ['Welche vier Kompetenzbereiche fordert die Vielfalt der FM-Aufgaben?','Fach-, Sozial-, Methoden- und Selbstkompetenz',['Nur Fachkompetenz','Sprach-, Sport-, Musik- und Kunstkompetenz','Hand-, Fuß-, Kopf- und Herzkompetenz'],'Dargestellt im FM-Kompetenzrad; Überblick in gefma 610. Wichtig: Mindset (Offenheit für Neues).'],
 ['Welche Verantwortungsebene ist typischerweise auf Geschäftsleitungsebene angesiedelt und hat unternehmensweite Prozessverantwortung?','strategische Ebene',['taktische Ebene','operative Ebene','ausführende Ebene'],''],
 ['Was gilt für die <b>taktische</b> Ebene?','FM führt operative Aufgaben (z. B. Unterhaltsreinigung) nicht selbst aus, sondern plant, organisiert, steuert und kontrolliert',['Hier wird die Unterhaltsreinigung selbst durchgeführt','Hier wird über das Unternehmensbudget entschieden','Hier werden keine Dienstleister geführt'],'Gliederung in Fläche & Infrastruktur sowie Mensch & Organisation.'],
],
f_hist:[
 ['Was zeigt die Entwicklung Phase I → II → III (GEFMA 650-2)?','Von Gebäudediensten über Gebäudemanagement zum Facility Management – die wesentlichen Entwicklungen fanden im Management statt',['Vom Facility Management zurück zu Gebäudediensten','Vom Neubau zum Abriss','Von externen zu internen Dienstleistungen'],'FM ist heute keine Dienstleistung mit etwas Führung, sondern eine Managementdisziplin mit viel operativer Umsetzung (Struktur aus dem St. Galler Managementmodell).'],
 ['Was ist das Ergebnis eines Facility Prozesses?','ein Facility Produkt (z. B. Funktionsfähigkeit, Verfügbarkeit)',['ein Mietvertrag','eine Rechnung','ein Gebäude'],''],
 ['Wann darf man einen Prozess als „Facility Prozess“ einordnen?','Wenn er durch ein Management geplant, gesteuert und beherrscht wird (Ergebnisse werden überwacht, Korrekturen vorgenommen)',['Sobald ein Gebäude beteiligt ist','Wenn er extern vergeben ist','Wenn er mehr als einen Monat dauert'],''],
 ['Was ist das Facility Management-System?','Die Gesamtheit aus Facility Prozessen und deren Management – der umfassende Rahmen, in dem alle Facility Prozesse koordiniert ablaufen',['Eine CAFM-Software','Das Gebäudeleitsystem','Die Organisationseinheit Hausmeisterei'],'Ein Managementsystem wie Qualitäts-, Umweltschutz- oder Arbeitssicherheitsmanagementsysteme.'],
 ['Welche drei Elemente hat das Management im allgemeinen FM-Prozessmodell (GEFMA 100-1)?','Verantwortung der Leitung, Management von Ressourcen, Messung/Analyse/Verbesserung',['Planung, Bau, Abriss','Einkauf, Verkauf, Lager','Kunde, Lieferant, Bank'],'Kette: Kunden-Anforderungen → Facility Prozesse (Services + Facilities) → Facility Produkte → Nutzen → Zufriedenheit.'],
 ['Welche Kausalkette beschreibt das Qualitätsverständnis im FM?','FM-Prozess (Reinigen) → FM-Produkt (Sauberkeit) → Kundennutzen/-zufriedenheit',['Kunde → Rechnung → Mahnung','Gebäude → Mieter → Rendite','Norm → Audit → Zertifikat'],'ISO 9000 ff. gilt für Produkte und Dienstleistungen, also voll für FM; GEFMA 700 konkretisiert für FM. Primäres Ziel: Kundenzufriedenheit.'],
 ['In Porters Wertekette gehört FM zu den …','sekundären (unterstützenden) Aktivitäten',['primären Aktivitäten','Kernprozessen','Führungsprozessen'],''],
 ['Wie sieht die 3-Teilung im prozessorientierten Managementparadigma (Q-Management) aus?','Führungsprozesse, Kernprozesse, unterstützende Prozesse',['Primär-, Sekundär-, Tertiärprozesse','Planung, Bau, Betrieb','Input, Erbringung, Output'],'2-Teilung nach Porter: Primärprozesse (Wertschöpfungskette) und unterstützende Prozesse.'],
 ['Wie agiert FM im Immobilienlebenszyklus?','lebenszyklus-, standort- und prozessübergreifend',['nur in der Betriebsphase','nur in der Planungsphase','nur bei Leerstand'],'Die lineare Darstellung erlaubt es, jeder Lebenszyklusphase FM-(Haupt-)Prozesse zuzuordnen.'],
 ['Welche Auftraggeber nennt Phase I (Gebäudedienste)?','Selbstnutzer, Vermieter, Mieter (öffentlich oder privat)',['Nur Banken','Nur der Staat','Nur Architekten'],''],
 ['Phase II und III gibt es jeweils als …','Eigenleistung (intern) oder Fremdleistung (extern)',['nur Eigenleistung','nur Fremdleistung','Leasing'],''],
],
f_gm:[
 ['Unterschied Nr. 1 zwischen FM und Gebäudemanagement (GEFMA 650-2)?','FM überspannt alle Lebenszyklusphasen (Zeithorizont), GM nur die Nutzungsphase',['GM ist teurer als FM','FM betrifft nur Technik','Es gibt keinen Unterschied'],''],
 ['Unterschied Nr. 2 zwischen FM und Gebäudemanagement?','FM beinhaltet auch normative und strategische Führung und Entscheidungen (Organisationshorizont)',['GM beinhaltet die Unternehmenspolitik','FM ist rein operativ','GM umfasst alle Lebenszyklusphasen'],''],
 ['Aus welchen Säulen besteht das Gebäudemanagement?','TGM, IGM, KGM – auf dem Fundament Flächenmanagement',['FRM, FPM, FOM','Planung, Bau, Abriss','Strategie, Taktik, Operativ'],'TGM = technisches, IGM = infrastrukturelles, KGM = kaufmännisches Gebäudemanagement.'],
 ['Wie nennt die AIG im VDMA das <b>operative</b> Facility Management?','Gebäudemanagement',['Property Management','Asset Management','Portfolio Management'],''],
 ['Ab wann setzt strategisches Facility Management ein?','bereits bei der Gebäudeplanung und -erstellung',['erst nach der Übergabe','erst bei Leerstand','erst beim Verkauf'],'Strategische Ebene definiert die Rahmenbedingungen der späteren Nutzung.'],
 ['Was ist die oberste Zielsetzung des FM (strategische Aspekte)?','Wirtschaftlichkeit – Relation zwischen Kosten und Nutzen',['Maximale Gebäudegröße','Minimale Mitarbeiterzahl','Maximaler Energieverbrauch'],'Minimalprinzip: bestimmter Nutzen mit minimalen Kosten · Maximalprinzip: bei gleichen Kosten maximaler Nutzen.'],
 ['Ein Gebäude soll bei gleichbleibenden Kosten einen möglichst hohen Nutzen stiften. Welches Prinzip?','Maximalprinzip',['Minimalprinzip','Kostenprinzip','Wertprinzip'],''],
 ['Ein bestimmter Gebäudenutzen soll mit möglichst geringen Kosten erreicht werden. Welches Prinzip?','Minimalprinzip',['Maximalprinzip','Nutzenprinzip','Effektivitätsprinzip'],''],
 ['Welche Funktionen erbringt ein Gebäude (Gebäudenutzen)?','Schutz-, physische, Trag-, Ordnungs-, Ver- und Entsorgungs-, physiologische und psycho-soziale sowie architektonische Funktion',['Nur Wohn- und Arbeitsfunktion','Werbe-, Verkaufs- und Lagerfunktion','Rendite-, Steuer- und Abschreibungsfunktion'],'Schutz wirkt in beide Richtungen: Leistungserstellung vor Witterung und Umwelt vor Lärm, Abgasen, Abwasser.'],
 ['Wo liegt die typische Leistungsgrenze zwischen Auftraggeber (AG) und Auftragnehmer (AN)?','zwischen strategischer Führung FM und operativer Führung',['zwischen Unternehmenspolitik und normativer Führung','innerhalb des Flächenmanagements','zwischen TGM und IGM'],'AG: Anforderungen, Controlling des AG · AN: Prozessplanung/-steuerung, Durchführung, Reporting, QS des AN.'],
 ['Welche GEFMA-Richtlinie beschreibt FM-Studiengänge?','GEFMA 610',['GEFMA 620','GEFMA 630','GEFMA 700'],'620: Fachwirt für FM · 630: Servicekraft FM · 110: FM-Leitung · 112: FM-Consulting.'],
],
f_lm:[
 ['Was beschreibt das <b>Leistungsmodell</b>, was das <b>Funktionsmodell</b> (RealFM)?','Leistungsmodell: WAS zu tun ist · Funktionsmodell: WER welche Verantwortung trägt',['Leistungsmodell: WER · Funktionsmodell: WAS','Beide beschreiben nur die Kosten','Leistungsmodell: Gebäude · Funktionsmodell: Technik'],''],
 ['In welche drei Phasen gliedert sich das Leistungsmodell?','Input-Phase, Leistungserbringungsphase, Output-Phase',['Planung, Bau, Betrieb','Strategisch, taktisch, operativ','Freigabe, Abnahme, Rechnung'],''],
 ['Was klärt die <b>Input-Phase</b>?','WAS, WIEVIEL und WANN Leistungen erbracht werden sollen',['AUF WELCHE ART UND WEISE die Leistung erbracht wird','Ob die Leistung abbestellt wird','Wer die Rechnung bezahlt'],''],
 ['Was umfasst die <b>Output-Phase</b>?','alle Elemente, um die Leistung zu reflektieren, zu optimieren, zu intensivieren oder abzubestellen',['die eigentliche Leistungserbringung','die Bedarfsermittlung','die Rahmenvereinbarung'],''],
 ['Wofür gilt das Leistungsmodell?','für jede Dienstleistung (technisch, infrastrukturell, kaufmännisch), in jeder Branche und für jedes Gewerk – aber nur für Betriebsservices',['nur für technische Leistungen','auch für die Bereitstellung (den Bau) von Objekten','nur für die Reinigung'],'Die Bereitstellung von Objekten wird nicht abgebildet, immer nur deren Betrieb.'],
 ['Wie ist der Ablauf des Leistungsmodells zu verstehen?','iterativ und dauerhaft – in der Praxis laufen viele Leistungsprozesse parallel',['einmalig und linear','nur einmal pro Jahr','nur bei Störungen'],''],
 ['Welche Schleife führt von der Leistungskontrolle zurück zur Leistungserbringung?','Leistungskorrekturschleife',['Leistungsausführungs- und Optimierungsschleife','Bedarfsschleife','Abnahmeschleife'],'Die Leistungsausführungs- und Optimierungsschleife führt von der Leistungsverbesserung zurück zur Detailvereinbarung.'],
 ['Welche Schleife führt von der Leistungsverbesserung zurück zur Detailvereinbarung?','Leistungsausführungs- und Optimierungsschleife',['Leistungskorrekturschleife','Implementierungsschleife','Beschaffungsschleife'],''],
 ['Welche Abschnitte durchläuft der Leistungszyklus (Balken unter dem Modell) in der richtigen Reihenfolge?','Leistungsfeststellung → Leistungsplanung → Leistungsausführung → Leistungsabschluss → Leistungsentwicklung',['Leistungsplanung → Leistungsfeststellung → Leistungsabschluss → Leistungsausführung','Leistungsausführung → Leistungsplanung → Leistungsentwicklung','Leistungsentwicklung → Leistungsabschluss → Leistungsfeststellung'],''],
 ['Welche zwei Elemente der Erbringungsphase sind als <b>Meilensteine</b> hervorgehoben?','Leistungsfreigabe und Leistungsabnahme',['Rahmenvereinbarung und Leistungsverwaltung','Arbeitsvorbereitung und Leistungskontrolle','Detailvereinbarung und Leistungsverbesserung'],''],
 ['Was ist ein <b>Nutzen</b> des Leistungsmodells?','Ein serviceartenunabhängiger Standardablauf wird sichtbar – revisions- und controllingfeste Abläufe',['Es ersetzt alle Verträge','Es senkt automatisch die Energiekosten','Es macht Dokumentation überflüssig'],'Weitere: Sichtbarkeit der Leistungselemente, Struktur für die Rechtskonformität der Leistungserbringung (nicht nur des Ergebnisses), Basis für Prozesslandkarten, Grundvoraussetzung für ein präventives Steuerungsmodell.'],
 ['Wofür kann das Leistungsmodell angewendet werden?','Leistungsbeschreibungen, Positionsbeschreibungen, Dokumentations-Strukturbaum, Prozesslandkarten, Pflichtenhefte für IT, Verantwortungsdiagramme',['Nur für Mietverträge','Nur für Bauzeichnungen','Nur für Gehaltsabrechnungen'],''],
],
f_fun:[
 ['Aus wie vielen Funktionen besteht das Funktionsmodell und wie sind sie aufgebaut?','5 Funktionen: 4 kaskadisch aufeinander aufbauende Managementebenen und 1 ausführende Ebene',['3 Funktionen auf einer Ebene','5 gleichrangige Managementebenen','4 ausführende Ebenen'],'FRM → FPM → FOM → FSM → FS; abgeleitet aus der Normenreihe EN 15221.'],
 ['Welche Funktion ist die <b>erste Managementebene</b> über der operativen Leistungserbringung?','Facility Services Management (FSM)',['Facility Resource Management (FRM)','Facility Object Management (FOM)','Facility Performance Management (FPM)'],''],
 ['Welche Ressourcen verantwortet das FRM?','Personal, Geldmittel, Material, Zeit, Flächen, Infrastruktur, Richtlinien/übergeordnete Vertragselemente',['Nur Flächen','Nur das Budget','Nur das eigene Personal'],''],
 ['Was ist der Kern des Facility Resource Management?','Ausrichtung der FM-Strategie an den Unternehmenszielen des Kerngeschäfts und Ableitung der Leistungsanforderungen an die Unterstützungsprozesse',['Ausführung der Reinigung','Objektkontrolle einzelner Anlagen','Schulung der Arbeitskräfte'],''],
 ['Warum muss das FRM mit Veränderungen umgehen?','Weil Produkt- und Organisationslebenszyklus i. d. R. nicht synchron sind – neue Produkte und Märkte ändern Bedarfe und Anforderungen',['Weil Gebäude jedes Jahr neu gebaut werden','Weil Dienstleister ständig wechseln','Weil Gesetze nie gelten'],''],
 ['Wer definiert die <b>SLAs</b> in Richtung der Nutzer?','Facility Performance Management (FPM)',['Facility Services (FS)','Facility Services Management (FSM)','die Nutzer selbst'],''],
 ['Welche gesetzlichen Auftraggeberpflichten verantwortet der Facility Performance Manager besonders?','Regelungen zum Werkvertrag, Entsende- und Mindestlohngesetz, Betriebssicherheitsverordnung',['Nur das Mietrecht','Nur das Steuerrecht','Nur die Straßenverkehrsordnung'],''],
 ['Was unterscheidet FPM und FOM in der Sichtweise?','FPM: objektübergreifend die Art und Weise der Leistungserbringung · FOM: Wirkung der Leistungen auf den rechtskonformen Zustand konkreter Objekte',['FPM ist operativ, FOM strategisch','Beide sind objektübergreifend','FOM ist für SLAs zuständig, FPM für Objekte'],''],
 ['Wo ist der Facility Object Manager besonders gefordert?','an der Schnittstelle zwischen interner und externer Leistungserfüllung – lückenlos, widerspruchs- und überschneidungsfrei',['bei der Festlegung der Unternehmensstrategie','bei der Ausführung der Reinigung','bei der Kreditaufnahme'],'Objektverantwortung: von der Objektübernahme über den Regelbetrieb bis zur Anpassung von Leistungen.'],
 ['Was umfasst der <b>Vereinbarungszyklus</b> des FSM?','die Laufzeit einer Vereinbarung zwischen Auftraggeber und Dienstleister von Anfang bis Ende',['den Lebenszyklus des Gebäudes','den Produktlebenszyklus','die tägliche Arbeitszeit'],''],
 ['Was gehört zu den Aufgaben des FSM?','Schulung sowie An- und Unterweisung der Arbeitskräfte, Leistungskontrollpflichten, Beherrschung von Planänderungen',['Festlegung der Unternehmensstrategie','Definition der SLAs mit den Nutzern','Bereitstellung des Kapitals'],''],
 ['Was gilt für die Ebene <b>Facility Services</b> (FS)?','Ausführungsebene, keine Managementebene – weisungsgebundene Mitarbeiter oder Nachunternehmer',['Oberste Managementebene','Strategische Ebene','Kontrollebene des Eigentümers'],'Hier wird Werkvertrag vs. Dienstvertrag relevant.'],
 ['Welche Funktion entspricht auf der <b>Properties</b>-Seite (Immobilienwirtschaft) dem FRM?','Portfolio und Asset Management (Cash-Flow- und Werteverantwortung, Renditeerfüllung)',['Property Management','Objektmanagement','Facility Services'],'FPM ↔ Property Management (Eigentumsverantwortung, mieterseitige Bedarfserfüllung).'],
 ['Welche Funktionen gehören zur <b>Leistungssteuerung</b>?','Facility Performance Management und Facility Object Management',['FRM und FS','FSM und FS','nur FRM'],'Leistungsvorgabe: FRM · Leistungssteuerung: FPM, FOM · Leistungserbringung: FSM, FS.'],
],
f_din:[
 ['In welche drei Gruppen gliedert DIN 32736 die Facility Services?','Technische, infrastrukturelle und kaufmännische Facility Services',['Strategische, taktische, operative Services','Interne, externe und gemischte Services','Primäre, sekundäre, tertiäre Services'],''],
 ['DIN EN 15221 unterscheidet …','nutzungsorientierte Services und eigentumsorientierte Services',['technische und kaufmännische Services','interne und externe Services','primäre und sekundäre Services'],'Dazwischen: Property Services an der Infrastruktur.'],
 ['Wie viele infrastrukturelle Facility Services listet DIN 32736 (B.1–B.?)?','19',['10','7','25'],'A: 10 technische · B: 19 infrastrukturelle · C: 7 kaufmännische.'],
],
});
for(const k of ['f_def','f_beruf','f_hist','f_gm','f_lm','f_fun','f_din'])G['q_'+k]=()=>mcq(k);

Object.assign(G,{
fLeist(){return cls({'Fläche und Infrastruktur':['Bedarfsgerechte Flächen bereitstellen, verwalten, optimieren und verwerten','Arbeitsplätze bereitstellen und ihre anforderungsgerechte Ausstattung sichern','Funktionssicherheit der technischen Infrastruktur gewährleisten','Hygiene und Sauberkeit auf den Flächen sichern'],
 'Mensch und Organisation':['Gesundheit, Arbeitsschutz und Sicherheit aller Arbeitskräfte und Gäste gewährleisten','Büroservices und Verpflegungsdienste bereitstellen','Effiziente Informations- und Kommunikationstechnik bereitstellen','Den Logistikbedarf der Organisation decken']},
 it=>`Zu welchem Anwendungsbereich der FM-Leistungen gehört: <b>${it}</b>?`)},
fEbene(){return cls({'strategisch':['Standards für Flächen, Ausstattung, Prozesse und Services festlegen','Personalkapazität und Weiterbildung im FM sichern','Risikoanalyse, KVP und Einhaltung von Gesetzen und Richtlinien sicherstellen','Langfristige Ziele und Inhalte des FM definieren','Effiziente Bewirtschaftungskonzepte entwickeln','Auswirkungen der Facilities auf Kerngeschäft, Umgebung und Gemeinschaft kontrollieren'],
 'taktisch':['Externe Serviceunternehmen und das FM-Team führen','Richtlinien, Budgets und Geschäftsziele an die operative Ebene vermitteln','Ressourcenplanung','Qualität, Risiken, Werte und Managementleistung ermitteln','Tägliche Serviceaufgaben steuern und Qualität sichern','FM-Projekte und FM-Prozesse managen'],
 'operativ':['Serviceaufträge erhalten','Facilities mit Produkten oder Services versorgen','Daten zu Status und Nutzeranforderungen erheben','Unterhaltsreinigung ausführen','Winterdienst durchführen','Catering und Verpflegung erbringen','Sicherheitsdienst leisten']},
 it=>`Auf welcher Ebene (DIN EN 15221 / Berufsbild) liegt die Aufgabe: <b>${it}</b>?`,
 k=>({strategisch:'Strategie: Vorgaben, Standards, Personal, Risiken, Gesetze – unternehmensweit.',taktisch:'Taktik: plant, organisiert, steuert, kontrolliert – setzt Strategie in Maßnahmen um, führt aber nicht selbst aus.',operativ:'Operativ: Erbringung der Facility Services nach vertraglich vereinbarten Rahmenbedingungen.'})[k])},
fPhase(){return cls({'Phase I – Gebäudedienste (Nachfrage nach Diensten)':['Dienste wie gefordert: keine Planung, Steuerung, Strategie oder Reporting','keine Übernahme von Verantwortung, keine Transparenz oder Budgetierbarkeit','Auftraggeber fordert Reinigungs-, Hausmeister-, Gärtnerdienste – mehr nicht'],
 'Phase II – Gebäudemanagement (Nachfrage nach Resultaten)':['Definierte Leistungen mit definierten Ergebnissen','Operatives Management: Planung, Steuerung, Messung, Analyse, Reporting','Transparenz, Vergleichbarkeit, Planbarkeit/Budgetierbarkeit, Kostensenkung'],
 'Phase III – Facility Management (Nachfrage nach Problemlösungen)':['Normatives Management: FM-Ziele, FM-Standards, FM-Controlling','Strategisches Management: Entwicklung von FM-Strategien','Beiträge zum Unternehmenserfolg, lebenszyklusübergreifende Leistungen, Unterstützung der Kernprozesse']},
 it=>`GEFMA 650-2: Zu welcher Entwicklungsphase passt <b>${it}</b>?`)},
fFacServ(){return cls({'Facilities':['Gebäude','Anlagen','Einrichtungen','Ausstattungen','Geräte','Infrastrukturen','Energie','Hard- und Software','Werkzeuge und Messgeräte','Ersatz- und Verschleißteile'],
 'Services':['Versorgungsdienstleistungen','Entsorgungsdienstleistungen','Transportdienstleistungen','Sicherungsdienstleistungen','Reinigungs- und Pflegedienstleistungen','Planungs- und Beratungsdienstleistungen','Keilriemen auswechseln']},
 it=>`GEFMA 650-2: Ist <b>${it}</b> eine Facility oder ein Service?`,()=>'Facilities und Services wirken in Facility Prozessen zusammen (z. B. Anlagen inspizieren & warten) → Ergebnis: Facility Produkt.')},
fLz(){const i=ri(0,7),r=LZ[i+1],w=shuffle(LZ.filter((_,j)=>j!==i&&j!==i+1)).slice(0,3);
 return mc(`Welche Phase folgt im Immobilienlebenszyklus auf <b>${LZ[i]}</b>?`,r,w,LZ.map((p,j)=>j===i+1?`<b>${j+1} ${p}</b>`:`${j+1} ${p}`).join(' → '))},
fGm(){return cls({'Unternehmenspolitik – weder FM noch GM':['Oberste Entscheidungsebene von Unternehmen oder Politik','Entscheidung über das jährliche FM-Budget'],
 'normative Führung FM – nur FM':['Umsetzung in Vorgaben für das FM','Schaffung aller notwendigen Voraussetzungen','Entscheidung über Leistungsstandards, Service Levels und Eigen- oder Fremdleistung'],
 'strategische Führung FM – nur FM':['Entwicklung von Strategien','Anwendung von Methoden','Einführung CAFM','Controlling des Auftraggebers'],
 'operative Führung und Leistungen – FM und GM':['Objekt- und prozessbezogene Planung und Steuerung','Reporting','Qualitätssicherung','Durchführung von TGM, IGM und KGM']},
 it=>`Abgrenzung FM – GM: Auf welche Ebene gehört <b>${it}</b> – und ist das FM, GM oder beides?`,()=>'GM ist nur die operative Ebene in der Nutzungsphase; FM umfasst zusätzlich normative und strategische Führung und alle Lebenszyklusphasen.')},
fLmPhase(){return cls(LM_PH,it=>`Leistungsmodell (RealFM): In welche Phase gehört das Element <b>${it}</b>?`)},
fLmNext(){const i=ri(0,LM_SEQ.length-2),back=Math.random()<.4,a=back?LM_SEQ[i+1]:LM_SEQ[i],r=back?LM_SEQ[i]:LM_SEQ[i+1],w=shuffle(LM_SEQ.filter(x=>x!==a&&x!==r)).slice(0,3);
 return mc(`Leistungserbringungsphase: Welches Element kommt direkt <b>${back?'vor':'nach'}</b> „${a}“?`,r,w,'Input → '+LM_SEQ.map(x=>x===r?`<b>${x}</b>`:x).join(' → ')+' → Output')},
fFunk(){const f=ri(0,4),a=ri(1,6),v=FUNK[f][a],A=FUNK_A[a-1];
 if(Math.random()<.5)return mc(`Funktionsmodell: Welche Funktion hat als ${A} <b>${v}</b>?`,FUNK[f][0],shuffle(FUNK.filter((_,j)=>j!==f).map(x=>x[0])).slice(0,3),`${FUNK[f][0]}: ${FUNK_A.map((n,j)=>n+' = '+FUNK[f][j+1]).join(' · ')}`);
 return mc(`Funktionsmodell: Was ist der <b>${A}</b> von ${FUNK[f][0]}?`,v,shuffle(FUNK.filter((_,j)=>j!==f).map(x=>x[a])).slice(0,3),FUNK.map(x=>x[0].split(' –')[0]+': '+x[a]).join(' · '))},
fDin(){return cls(DIN32736,it=>`Servicegliederung nach DIN 32736: Wohin gehört <b>${it}</b>?`,(k,it)=>`${k[0]}.${DIN32736[k].indexOf(it)+1} ${it}`)},
fDin15221(){return cls(DIN15221,it=>`Servicegliederung nach DIN EN 15221: Wohin gehören <b>${it}</b>?`)},
});


const FM_TOPICS=[
 {id:'f_def',emo:'🏢',name:'Was ist Facility Management?',gens:['q_f_def','q_f_def','q_f_def','fLeist'],theory:`
<h3>Definitionen</h3><b>ISO 41001:</b> organisatorische Funktion, die <b>Menschen, Orte und Prozesse</b> in der gebauten Umgebung integriert, um die Lebensqualität der Menschen und die Produktivität des Kerngeschäfts zu verbessern.<br><b>DIN EN 15221-1:</b> Integration von Prozessen innerhalb einer Organisation zur Erbringung und Entwicklung vereinbarter Leistungen, die die Effektivität der Hauptaktivitäten unterstützen und verbessern.<br><b>GEFMA 650-2:</b> aufeinander abgestimmte Tätigkeiten zum Leiten und Lenken von Facility Prozessen im Rahmen eines FM-Systems.<br>❌ Nicht: „technisches, kaufmännisches und infrastrukturelles Management von Immobilien“ – das ist das Hausmeister-Bild.
<h3>Aufgabe & Gegenstand</h3>Aufgabe: Bereitstellung und Bewirtschaftung von <b>Infrastruktursystemen</b> sowie Planung, Steuerung und Optimierung von <b>Unterstützungsprozessen</b> im Wertschöpfungsprozess. Gegenstand: Serviceprozesse + Infrastruktursysteme. Ziel der Verzahnung mit dem Kerngeschäft: höchste Produktivität → Wirtschaftlichkeit/Wettbewerbsfähigkeit.
<h3>Leistungen</h3><b>Fläche & Infrastruktur:</b> Flächen bereitstellen/verwalten/verwerten, Arbeitsplätze & Ausstattung, Funktionssicherheit der technischen Infrastruktur, Hygiene & Sauberkeit.<br><b>Mensch & Organisation:</b> Gesundheit, Arbeitsschutz, Sicherheit; Büroservices & Verpflegung; IuK-Technik; Logistik.
<h3>Anwendersicht</h3>Ziele der Entscheider: Kunden, Risiken, Liquidität, Lösungen, Veränderungen, Prozesse, Image, Mitarbeiter. Das Kerngeschäft braucht: Arbeitsoptionen, Ambiente, Umfeld, Atmosphäre, Engagement, Unterstützung.<br>FM liefert Arbeitsoptionen mit vereinbarter <b>Funktion, Ort, Zeit, Qualität, Kosten</b> + beherrschte Risiken + zukunftsfähige Assets.<br>Management = <b>Beherrschen der Veränderungen</b> (Zyklen: Wirtschaft, Politik, Klima, Organisation, Produkt, Lebens-, Markt-, Vertragszyklus).
<h3>Outsourcing</h3>Wenn ein Dritter die Leistung bei gleichem Anforderungsniveau <b>günstiger</b> oder bei gleichen Kosten in <b>höherer</b> (notwendiger) Qualität erbringt.
<h3>Fazit</h3>FM = Management aller Prozesse, die nicht zu den Kernprozessen gehören; kritischer Faktor für nachhaltigen Unternehmenserfolg. Verbände/Normen: GEFMA, DIN, ISO (41001 ff.), IFMA, EuroFM, RealFM.`},
 {id:'f_beruf',emo:'👷',name:'Berufsbild & Einsatzbereiche',gens:['q_f_beruf','q_f_beruf','fEbene'],theory:`
<h3>Einsatzbereiche</h3><b>Beim Nutzer</b> (Eigennutzer): enge Bindung an die Kernprozesse, definiert die Anforderungen, stimmt Primär- und Sekundärprozesse ab.<br><b>Beim Immobilienverwalter</b> (Eigentümer/Betreiber): Property Management, vergibt Gebäudedienste, sorgt für Auslastung und zufriedene Nutzer → Renditeinteresse; Verträge, Kosten, Koordination.<br><b>Beim FM-Dienstleister:</b> Gesamtverantwortung für Anforderungen und Controlling liegt beim <b>Auftraggeber</b>; Objektmanager, Vertrieb, Kalkulation, Einsatzplanung.
<h3>Verantwortungsebenen</h3><b>Strategisch:</b> meist Geschäftsleitung, unternehmensweite Prozessverantwortung, Standards, Personal, Gesetze/Betreiberverantwortung.<br><b>Taktisch:</b> plant, organisiert, steuert, kontrolliert (führt nicht selbst aus), QS, Projekte, Dienstleister führen.<br><b>Operativ:</b> Erbringung der Facility Services (Reinigung, Winterdienst, Catering, Sicherheit, Instandhaltung …).<br>(Teil 1 unterscheidet strategische und administrative Ebene.)
<h3>Kompetenzen</h3>Fach-, Sozial-, Methoden-, Selbstkompetenz (FM-Kompetenzrad, gefma 610) + Mindset. Digitale Transformation (IoT, Big Data, KI, BIM, Cybersecurity) · Workplace Management (traditionelles Büro, hybrides Büro, Homeoffice, Remote Work; Activity-Based Working) · Nachhaltigkeit (Kreislaufwirtschaft, Energie sparen, Erneuerbare) · „People Business“.
<h3>Rollen</h3><b>Interaktionsmodell:</b> Auftraggebende (Leistungsbeschaffung) – Dienstleistende (Leistungserbringung) – Nutzende (Leistungsbezug; alle anwesenden Personen).<br><b>Bauprojekt:</b> Doppelrolle – als pbFM Nutzeranforderungen einbringen, als Auftragnehmer mit Fachplanern umsetzen.<br>Abgrenzung zu Architekten, Ingenieuren usw.: FM <b>plant, koordiniert, steuert, kontrolliert und beauftragt</b> deren Leistungen.
<h3>Markt</h3>Global ≈ 1.150 Mrd. US-$ · D 152 Mrd. € (4,5 % BIP, 5 Mio. Beschäftigte) · A 18 Mrd. € (4,0 %) · CH 15 Mrd. € (2,0 %).`},
 {id:'f_modell',emo:'🔄',name:'FM-Modell DIN EN 15221',gens:['fEbene','fEbene','q_f_def'],theory:`
<h3>Zwei Hauptteile</h3><b>Kerngeschäftsprozess</b> (wertschöpfend) und <b>FM-Prozess</b> (unterstützend). Kommunikation und Information über die <b>strategische, taktische und operative</b> Ebene. Der Bedarf an Facilities (Fläche, Services) wird vom Kerngeschäft ausgelöst – FM steuert Bedarf und Nachfrage.<br>Kernstück: Planungsprozess (<b>top-down</b>) und Serviceplanung (<b>bottom-up</b>).
<h3>Ebenen des top-down-Prozesses</h3><b>Strategie:</b> Vorgaben zu Entscheidungen des Kerngeschäfts, Standards für Flächen/Ausstattung/Prozesse/Services, Personalkapazität & Weiterbildung, Flexibilität, Schlüsselqualifikationen, Risikoanalyse/KVP/Gesetze, Auswirkungen kontrollieren.<br><b>Taktik:</b> Projekte, Prozesse, Vereinbarungen, externe Dienstleister und FM-Team führen; Richtlinien & Budgets vermitteln; Ressourcenplanung; Qualität, Risiken, Werte ermitteln.<br><b>Operativ:</b> erhält Serviceaufträge, versorgt die Facilities mit Produkten/Services, erhebt Daten zu Status und Nutzeranforderungen.
<h3>Zyklen erzeugen Veränderungen</h3>Wirtschafts-, Politik-, Klima-, Organisations-, Produkt-, Lebens-, Markt-, Vertragszyklus → beide Prozesse müssen Veränderungen zulassen und durchführen.`},
 {id:'f_hist',emo:'🏛️',name:'Vom Gebäudedienst zum FM-Prozess',gens:['fPhase','fPhase','fFacServ','fLz','q_f_hist','q_f_hist','q_f_hist'],theory:`
<h3>GEFMA 650-2: drei Phasen</h3><b>Phase I – Gebäudedienste:</b> AG fordert Dienste (Reinigung, Hausmeister, Instandhaltung, Gärtner) → keine Planung, Steuerung, Strategie, Optimierung, Verantwortung, Reporting, Transparenz, Budgetierbarkeit.<br><b>Phase II – Gebäudemanagement:</b> AG fordert <b>Resultate</b> → definierte Leistungen, Transparenz, Planbarkeit, Verantwortung, KVP, Kostensenkung; operatives Mgmt (Planung, Steuerung, Ressourcen, Messung/Analyse, Reporting).<br><b>Phase III – Facility Management:</b> AG fordert <b>Problemlösungen</b> → normatives Mgmt (FM-Ziele, -Standards, -Controlling), strategisches Mgmt (FM-Strategien), alle Facilities & Services, Unterstützung der Kernprozesse, lebenszyklusübergreifend.<br>II und III jeweils als Eigen- oder Fremdleistung. Kernaussage: Entwicklung fand im <b>Management</b> statt (St. Galler Managementmodell).
<h3>Bausteine</h3><b>Facilities</b> (Gebäude, Anlagen, Einrichtungen, Geräte, Energie, Hard-/Software …) + <b>Services</b> (Ver-/Entsorgung, Transport, Sicherung, Reinigung, Pflege, Planung, Beratung …) → wirken im <b>Facility Prozess</b> zusammen → Ergebnis <b>Facility Produkt</b> (Funktionsfähigkeit, Verfügbarkeit).<br>Ein <b>Management</b> (planen, steuern, beherrschen) ist Voraussetzung für einen Facility Prozess. Prozesse + Management = <b>FM-System</b> (wie QM-, UM-System).
<h3>FM-Modell (GEFMA 100-1)</h3>Kunden-Anforderungen → FM-System [Verantwortung der Leitung · Management von Ressourcen · Messung, Analyse, Verbesserung] → Facility Produkte → Nutzen → Zufriedenheit.<br>Qualität: ISO 9000 ff. voll anwendbar, GEFMA 700 FM-spezifisch. Kausalkette: Reinigen → Sauberkeit → Zufriedenheit.
<h3>Prozessparadigma</h3>Porter: primäre vs. sekundäre (unterstützende) Aktivitäten. 2-Teilung (Porter): Primär- / unterstützende Prozesse. 3-Teilung (QM): Führungs-, Kern-, unterstützende Prozesse.
<h3>Lebenszyklus</h3>1 Konzeption · 2 Planung · 3 Errichtung · 4 Vermarktung · 5 Beschaffung · 6 Betrieb & Nutzung · 7 Umbau & Sanierung · 8 Leerstand · 9 Verwertung. FM wirkt lebenszyklus-, standort- und prozessübergreifend.`},
 {id:'f_gm',emo:'🏗️',name:'FM vs. Gebäudemanagement',gens:['fGm','fGm','q_f_gm','q_f_gm','q_f_gm'],theory:`
<h3>Abgrenzung FM – GM (GEFMA 650-2)</h3><div style="overflow-x:auto;font-size:.85em"><table class="h"><tr><td><b>Ebene</b></td><td><b>Inhalt</b></td><td><b>FM</b></td><td><b>GM</b></td></tr>
<tr><td>Unternehmenspolitik</td><td>oberste Entscheidungsebene, jährliches FM-Budget</td><td>–</td><td>–</td></tr>
<tr><td>normative Führung FM</td><td>Vorgaben für das FM, Voraussetzungen; Leistungsstandards, Service Levels, Eigen-/Fremdleistung</td><td>x</td><td>–</td></tr>
<tr><td>strategische Führung FM</td><td>Strategien, Methoden, CAFM-Einführung, Controlling</td><td>x</td><td>–</td></tr>
<tr><td>operative Führung & Leistungen</td><td>objekt-/prozessbezogene Planung & Steuerung, Reporting, QS</td><td>x</td><td>x</td></tr></table></div>
<b>Unterschied 1:</b> FM überspannt alle Lebenszyklusphasen (Zeithorizont). <b>Unterschied 2:</b> FM beinhaltet normative und strategische Führung (Organisationshorizont).<br>GM = <b>TGM · IGM · KGM</b> auf dem Fundament <b>Flächenmanagement</b> (AIG/VDMA: operatives FM = GM). Typische Leistungsgrenze AG/AN: zwischen strategischer und operativer Führung.
<h3>Strategische vs. operative Dimension</h3>Strategisch: Rahmenbedingungen der späteren Nutzung, setzt schon bei Planung und Erstellung ein. Operativ: Nutzungsphase.
<h3>Wirtschaftlichkeit</h3>Oberste Zielsetzung = Relation Kosten/Nutzen. Minimalprinzip (Nutzen fix → Kosten min), Maximalprinzip (Kosten fix → Nutzen max).<br>Gebäudefunktionen: Schutz-, physische, Trag-, Ordnungs-, Ver-/Entsorgungs-, physiologische & psycho-soziale, architektonische Funktion. Gebraucht werden Raumquantitäten und -qualitäten.
<h3>Qualifikationsebenen</h3>Normativ: Investor · Strategisch: FM-Leitung (GEFMA 110), FM-Consulting (112), Studiengänge (610) · Operativ: Objektmanager, Fachwirt FM (620) · Zuarbeitend: Servicekraft FM (630) · Ausführend.`},
 {id:'f_lm',emo:'⚙️',name:'Leistungsmodell (RealFM)',gens:['fLmNext','fLmNext','fLmPhase','fLmPhase','q_f_lm','q_f_lm','q_f_lm'],theory:`
<h3>Grundidee</h3>Leistungsmodell = <b>WAS</b> zu tun ist · Funktionsmodell = <b>WER</b> welche Verantwortung trägt. Gilt für jede Dienstleistung, Branche, jedes Gewerk – aber nur für den <b>Betrieb</b> (nicht die Bereitstellung von Objekten). Ablauf iterativ und dauerhaft, viele parallel.
<h3>Input-Phase – WAS, WIEVIEL, WANN</h3>Bedarfsermittlung · Anforderungserfassung · Bedarfs- und Anforderungsumsetzung in Ressourcen und Leistungen · Beschaffung von Ressourcen und Leistungen.
<h3>Leistungserbringungsphase – AUF WELCHE ART UND WEISE</h3>Rahmenvereinbarung → Implementierung → Detailvereinbarung → Arbeitsvorbereitung → <b>Leistungsfreigabe</b> → Leistungserbringung → Leistungskontrolle → Leistungsdokumentation → <b>Leistungsabnahme</b> → Leistungsverwaltung → Leistungsverbesserung<br>Schleifen: <b>Leistungskorrekturschleife</b> (Kontrolle → zurück zur Erbringung), <b>Leistungsausführungs- und Optimierungsschleife</b> (Verbesserung → zurück zur Detailvereinbarung).
<h3>Output-Phase – reflektieren, optimieren, intensivieren, abbestellen</h3>Ressourcen- und Leistungsanalyse (Wirtschaftlichkeit, Effizienz, Effektivität) · Bedarfsreflexion · Anforderungsanalyse · Bedarfsoptimierung · Ressourcen- und Leistungsoptimierung.
<h3>Leistungszyklus</h3>Leistungsfeststellung → Leistungsplanung → Leistungsausführung → Leistungsabschluss → Leistungsentwicklung.
<h3>Nutzen & Anwendung</h3>Serviceartenunabhängiger Standardablauf, revisions- und controllingfest, Sichtbarkeit der Leistungselemente und der Rechtskonformität der Leistungs<b>erbringung</b>, Basis für Prozesslandkarten und präventive Steuerung.<br>Anwendung: Leistungsbeschreibungen, Positionsbeschreibungen, Dokumentations-Strukturbaum, Prozesslandkarten, Pflichtenhefte für IT, Verantwortungsdiagramme.`},
 {id:'f_fun',emo:'🧩',name:'Funktionsmodell (RealFM)',gens:['fFunk','fFunk','fFunk','q_f_fun','q_f_fun','q_f_fun'],theory:`
<h3>Fünf Funktionen</h3>4 kaskadische Managementebenen + 1 Ausführungsebene (aus EN 15221 abgeleitet). Leistungs<b>vorgabe</b>: FRM · Leistungs<b>steuerung</b>: FPM, FOM · Leistungs<b>erbringung</b>: FSM, FS.
<div style="overflow-x:auto;font-size:.85em"><table class="h"><tr><td></td><td><b>Verantwortung</b></td><td><b>Funktion</b></td><td><b>Horizont</b></td><td><b>Bezug</b></td></tr>
${FUNK.map(f=>`<tr><td><b>${f[0].split(' –')[0]}</b></td><td>${f[1]}</td><td>${f[2]}</td><td>${f[3]}</td><td>${f[4]}</td></tr>`).join('')}</table></div>
Pflichten: FRM Organisationspflichten · FPM rechtskonforme Delegation · FOM Betreiberpflichten · FSM gewerkebezogene Rechtskonformität · FS Arbeitspflicht.<br>Übergabepunkte: Kerngeschäft → FRM → FPM → FOM → FSM → FS.
<h3>Die Funktionen im Detail</h3><b>FRM</b>: FM-Strategie an Unternehmenszielen ausrichten, Standards/Richtlinien, Ressourcen (Personal, Geld, Material, Zeit, Flächen, Infrastruktur, Richtlinien), Wertemanagement, Konformitätskontrolle. Produkt- und Organisationslebenszyklus sind nicht synchron.<br><b>FPM</b> (Dienstleistungssteuerung): objektübergreifende Steuerung, definiert die <b>SLAs</b> mit den Nutzern, Auftraggeberpflichten (Werkvertrag, Entsende-/Mindestlohngesetz, BetrSichV), stichprobenartige Kontrolle.<br><b>FOM</b> (Objektmanagement): objektkonkret qualitätsgerechter, wirtschaftlicher Betrieb, rechtskonformer Zustand, Betreiberverantwortung; Schnittstelle intern/extern lückenlos, widerspruchs- und überschneidungsfrei.<br><b>FSM</b>: erste Managementebene; aus vielen Tätigkeiten entsteht das vereinbarte Werk; Schulung, Unterweisung, Leistungskontrolle, Planänderungen.<br><b>FS</b>: Ausführungsebene, keine Managementebene – weisungsgebundene Mitarbeiter oder Nachunternehmer (Werk- vs. Dienstvertrag).
<h3>Corporates vs. Properties</h3>FRM ↔ Portfolio & Asset Management (Cash-Flow-/Werteverantwortung) · FPM ↔ Property Management (Eigentumsverantwortung) · FOM ↔ Objektmanagement · FSM und FS gleich.`},
 {id:'f_din',emo:'📋',name:'Servicegliederung DIN 32736 & EN 15221',gens:['fDin','fDin','fDin','fDin15221','fDin15221','q_f_din'],theory:`
<h3>DIN 32736</h3><b>A Technische FS (10):</b> ${DIN32736['A – Technische Facility Services'].join(', ')}.<br><b>B Infrastrukturelle FS (19):</b> ${DIN32736['B – Infrastrukturelle Facility Services'].join(', ')}.<br><b>C Kaufmännische FS (7):</b> ${DIN32736['C – Kaufmännische Facility Services'].join(', ')}.
<h3>DIN EN 15221</h3>${Object.entries(DIN15221).map(([k,v])=>`<b>${k}:</b> ${v.join(' · ')}`).join('<br>')}`},
];

SUBJ.fm={emo:'🏢',name:'Facility Management',short:'FM',desc:'FM1 Grundlagen: Definitionen, Berufsbild, FM vs. GM, Leistungs- & Funktionsmodell, DIN 32736 …',topics:()=>FM_TOPICS,
  card:`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">🎯 Die Modelle aus FM1</h3>Die Kernmodelle der Grundlagen: <b>Leistungsmodell</b> und <b>Funktionsmodell</b> (RealFM), <b>Abgrenzung FM – GM</b>, <b>Phasen I–III</b> (GEFMA 650-2) und die <b>Servicegliederung</b> nach DIN 32736 / DIN EN 15221.<div class="row"><button onclick="start('f_lm')">Leistungsmodell</button><button onclick="start('f_fun')">Funktionsmodell</button><button onclick="start('f_gm')">FM vs. GM</button><button onclick="start('f_din')">DIN 32736</button></div></div>`,
  hint:'Alle FM-Aufgaben sind Auswahlfragen – die Zuordnungsaufgaben werden bei jedem Durchgang neu gemischt.'};

// ---------- Erklärungen: wie man die Aufgaben eines Themas löst und warum ----------
Object.entries({
f_def:`
<h3>🎯 Worum geht's – und wozu?</h3>Facility Management (FM) sorgt dafür, dass das <b>Kerngeschäft</b> eines Unternehmens (z. B. Autos bauen, Patienten behandeln) ungestört und produktiv laufen kann: mit passenden Räumen, funktionierender Technik und Services wie Reinigung oder Catering. FM ist <b>mehr als Hausmeister</b> – es ist Management.
<h3>🛠️ Die drei Definitionen auseinanderhalten</h3>Achte auf die <b>Schlüsselwörter</b>:<ul>
<li><b>ISO 41001</b>: „<b>Menschen, Orte und Prozesse</b> integrieren“ – Lebensqualität und Produktivität.</li>
<li><b>DIN EN 15221-1</b>: „Integration von <b>Prozessen</b> … vereinbarte Leistungen … <b>Effektivität der Hauptaktivitäten</b>“.</li>
<li><b>GEFMA 650-2</b>: „<b>Leiten und Lenken</b> von <b>Facility Prozessen</b> im Rahmen eines FM-Systems“.</li></ul>
Und die Falle: „technisches, kaufmännisches und infrastrukturelles Management von Immobilien“ ist laut Vorlesung <b>falsch</b> – das beschreibt nur operative Gebäudedienste, nicht die Steuerung im Sinne des Kerngeschäfts.
<h3>🛠️ Leistungen zuordnen (Zuordnungsaufgabe)</h3>Frag: <b>Geht es um Räume und Technik – oder um Menschen und Abläufe?</b><ul><li>Flächen bereitstellen, Arbeitsplätze ausstatten, Technik funktionsfähig halten, Sauberkeit → <b>Fläche & Infrastruktur</b></li><li>Arbeitsschutz, Sicherheit, Büroservices, Verpflegung, IT/Kommunikation, Logistik → <b>Mensch & Organisation</b></li></ul>
<h3>🧠 Warum Outsourcing?</h3>Nur wenn ein Dienstleister <b>gleiche Qualität billiger</b> oder <b>bessere (benötigte) Qualität zum gleichen Preis</b> liefert. Sonst bringt es nichts.
<h3>🧠 Merksatz</h3>FM = Management aller Prozesse, die <b>nicht</b> Kernprozesse sind, aber das Kerngeschäft unterstützen. Management heißt dabei vor allem: <b>Veränderungen beherrschen</b>.`,

f_beruf:`
<h3>🎯 Worum geht's – und wozu?</h3>Facility Manager arbeiten an unterschiedlichen Stellen und auf unterschiedlichen Ebenen. Die Aufgaben fragen meist: <b>Wo arbeitet diese Person?</b> und <b>auf welcher Ebene?</b>
<h3>🛠️ Einsatzbereich erkennen – für wen arbeitet er?</h3><ul>
<li>Für das Unternehmen, das das Gebäude <b>selbst nutzt</b> (Bank, Klinik) und Anforderungen des Kerngeschäfts definiert → <b>beim Nutzer</b>.</li>
<li>Für den <b>Eigentümer</b>, damit Objekte vermietet, ausgelastet und rentabel sind → <b>beim Immobilienverwalter</b>.</li>
<li>Für eine Firma, die FM-Leistungen <b>verkauft</b> (Objektmanager, Kalkulation, Einsatzplanung) → <b>beim FM-Dienstleister</b>. Achtung: Die Gesamtverantwortung für Anforderungen und Controlling bleibt beim <b>Auftraggeber</b>.</li></ul>
<h3>🛠️ Verantwortungsebene erkennen</h3>Frag: <b>Wird entschieden, gesteuert oder ausgeführt?</b><ul>
<li>Unternehmensweite Vorgaben, Standards, Personal, Gesetze, Geschäftsleitung → <b>strategisch</b></li>
<li>Planen, organisieren, steuern, kontrollieren, Dienstleister führen – aber <b>nicht selbst ausführen</b> → <b>taktisch</b></li>
<li>Selbst reinigen, Winterdienst, Catering, Instandhaltung → <b>operativ</b></li></ul>
<h3>🧠 Interaktionsmodell</h3>Drei Rollen: <b>Auftraggebende</b> beschaffen die Leistung, <b>Dienstleistende</b> erbringen sie, <b>Nutzende</b> beziehen sie – und das sind <b>alle</b>, die im Gebäude sind (auch Besucher).
<h3>🧠 Abgrenzung zu Architekten & Ingenieuren</h3>Die planen und bauen selbst. Der Facility Manager <b>plant, koordiniert, steuert, kontrolliert und beauftragt</b> deren Leistungen – er ist der Dirigent, nicht der Musiker.
<h3>🧠 Kompetenzen</h3>Fach-, Sozial-, Methoden- und Selbstkompetenz. FM bleibt trotz Digitalisierung ein „<b>People Business</b>“, weil Kommunikation und Kundenorientierung entscheidend sind.`,

f_modell:`
<h3>🎯 Worum geht's – und wozu?</h3>Das FM-Modell der DIN EN 15221 zeigt, wie <b>Kerngeschäft</b> und <b>FM</b> zusammenarbeiten: Das Kerngeschäft löst einen Bedarf aus (mehr Fläche, neue Services), das FM erfüllt ihn – auf drei Ebenen.
<h3>🧠 Zwei Richtungen</h3><ul><li><b>Top-down</b> (Planung): Von der Strategie über die Taktik zur operativen Ausführung – „von oben werden Vorgaben gemacht“.</li><li><b>Bottom-up</b> (Serviceplanung): Von unten kommen Daten über Zustand und Nutzerwünsche zurück – „unten weiß man, was gebraucht wird“.</li></ul>
<h3>🛠️ Aussagen den Ebenen zuordnen</h3>Frag: <b>Wie weit reicht die Entscheidung?</b><ul>
<li><b>Strategisch</b>: Grundsatzentscheidungen fürs ganze Unternehmen – Standards für Flächen und Services, Personalkapazität, Flexibilität, Risikoanalyse, Auswirkungen kontrollieren.</li>
<li><b>Taktisch</b>: Strategie in Projekte und Vereinbarungen übersetzen – Dienstleister und FM-Team führen, Budgets und Richtlinien vermitteln, Ressourcen planen, Qualität und Risiken ermitteln.</li>
<li><b>Operativ</b>: Serviceaufträge annehmen, Leistungen erbringen, Daten zum Zustand erheben.</li></ul>
<h3>🧠 Warum ändert sich ständig etwas?</h3>Zyklen (Wirtschaft, Politik, Klima, Organisation, Produkt, Lebens-, Markt-, Vertragszyklus) erzeugen Veränderungen. Kerngeschäft und FM müssen beide flexibel genug sein, sie mitzumachen.`,

f_hist:`
<h3>🎯 Worum geht's – und wozu?</h3>FM ist schrittweise aus einfachen Gebäudediensten entstanden. Die Entwicklung (GEFMA 650-2) zeigt, was FM heute ausmacht: Der Fortschritt lag im <b>Management</b>, nicht in neuen Tätigkeiten.
<h3>🛠️ Phase I, II oder III? – Was fordert der Auftraggeber?</h3><ul>
<li><b>Dienste</b> („Putz bitte das Büro“): einzelne Tätigkeiten, keine Planung, kein Reporting → <b>Phase I – Gebäudedienste</b>.</li>
<li><b>Resultate</b> („Das Büro soll sauber sein“): definierte Leistungen, Transparenz, Planbarkeit, Kostensenkung → <b>Phase II – Gebäudemanagement</b> (operatives Management).</li>
<li><b>Problemlösungen</b> („Unterstütze unser Kerngeschäft optimal“): Ziele, Standards, Strategien, über den ganzen Lebenszyklus → <b>Phase III – Facility Management</b> (normatives + strategisches Management).</li></ul>
<h3>🛠️ Facility oder Service?</h3>Frag: <b>Ist es ein Ding oder eine Tätigkeit?</b> Gebäude, Anlagen, Geräte, Energie, Software → <b>Facilities</b>. Reinigen, Transportieren, Sichern, Beraten → <b>Services</b>. Beide wirken im <b>Facility Prozess</b> zusammen; das Ergebnis ist ein <b>Facility Produkt</b> (z. B. Sauberkeit, Verfügbarkeit).<br>Kausalkette: Reinigen (Prozess) → Sauberkeit (Produkt) → Zufriedenheit (Nutzen).
<h3>🛠️ Lebenszyklus der Immobilie – als Geschichte</h3>Idee haben (<b>Konzeption</b>) → <b>planen</b> → bauen (<b>Errichtung</b>) → verkaufen/vermieten (<b>Vermarktung</b>) → jemand übernimmt es (<b>Beschaffung</b>) → <b>Betrieb & Nutzung</b> (längste Phase) → <b>Umbau & Sanierung</b> → <b>Leerstand</b> → <b>Verwertung</b> (Abriss/Verkauf).
<h3>🧠 Prozesse</h3>Porter: FM gehört zu den <b>unterstützenden</b> (sekundären) Aktivitäten. 3-Teilung im Qualitätsmanagement: Führungs-, Kern-, unterstützende Prozesse. Prozesse + ihr Management = <b>FM-System</b>.`,

f_gm:`
<h3>🎯 Worum geht's – und wozu?</h3>„Facility Management“ und „Gebäudemanagement“ werden oft verwechselt. GEFMA 650-2 grenzt sie klar ab: <b>GM ist der operative Teil</b> des FM.
<h3>🧠 Zwei Unterschiede – Zeit und Organisation</h3><ol><li><b>Zeithorizont</b>: FM umfasst <b>alle Lebenszyklusphasen</b> (schon ab der Planung), GM nur die Nutzungsphase.</li><li><b>Organisationshorizont</b>: FM umfasst auch die <b>normative und strategische</b> Führung, GM nur die operative.</li></ol>
<h3>🛠️ Aufgabe einer Ebene zuordnen</h3>Gehe die Ebenen von oben nach unten durch:<ul>
<li>Oberste Unternehmensentscheidungen, jährliches FM-Budget → <b>Unternehmenspolitik</b> – weder FM noch GM.</li>
<li>Vorgaben und Rahmen für das FM: Leistungsstandards, Service Levels, Eigen- oder Fremdleistung → <b>normative Führung</b> – nur FM.</li>
<li>Strategien, Methoden, CAFM einführen, Controlling → <b>strategische Führung</b> – nur FM.</li>
<li>Objektbezogen planen und steuern, Reporting, Qualitätssicherung, Leistungen erbringen → <b>operativ</b> – FM <b>und</b> GM.</li></ul>
Typische Leistungsgrenze zwischen Auftraggeber und Dienstleister: zwischen strategischer und operativer Führung – die Strategie gibt man nicht aus der Hand.
<h3>🧠 Gebäudemanagement aufgebaut</h3>Drei Säulen <b>TGM</b> (technisch), <b>IGM</b> (infrastrukturell), <b>KGM</b> (kaufmännisch) auf dem Fundament <b>Flächenmanagement</b>.
<h3>🛠️ Minimal- oder Maximalprinzip?</h3>Wie in der BWL: Nutzen <b>vorgegeben</b>, Kosten minimieren → Minimalprinzip. Kosten <b>vorgegeben</b>, Nutzen maximieren → Maximalprinzip.`,

f_lm:`
<h3>🎯 Worum geht's – und wozu?</h3>Das Leistungsmodell (RealFM) beschreibt <b>WAS</b> bei jeder Dienstleistung zu tun ist – egal ob Reinigung, Wartung oder Catering. (Das Funktionsmodell beschreibt dagegen <b>WER</b> verantwortlich ist.)
<h3>🛠️ Phase bestimmen – welche Frage wird beantwortet?</h3><ul>
<li><b>Was, wie viel, wann</b> wird gebraucht? Bedarf ermitteln, Anforderungen erfassen, in Ressourcen umsetzen, beschaffen → <b>Input-Phase</b>.</li>
<li><b>Auf welche Art und Weise</b> wird geleistet? Vereinbaren, vorbereiten, erbringen, kontrollieren, abnehmen → <b>Leistungserbringungsphase</b>.</li>
<li>War es gut? Was ändern? Analysieren, reflektieren, optimieren (auch: abbestellen) → <b>Output-Phase</b>.</li></ul>
<h3>🛠️ Reihenfolge der Leistungserbringung – als Geschichte</h3>Erst schließt man einen groben Vertrag (<b>Rahmenvereinbarung</b>), richtet die Leistung ein (<b>Implementierung</b>), legt die Details fest (<b>Detailvereinbarung</b>), plant die Arbeit (<b>Arbeitsvorbereitung</b>), gibt sie frei (<b>Leistungsfreigabe</b> ⭐), führt sie aus (<b>Leistungserbringung</b>), prüft sie (<b>Leistungskontrolle</b>), schreibt sie auf (<b>Leistungsdokumentation</b>), nimmt sie ab (<b>Leistungsabnahme</b> ⭐), verwaltet sie (<b>Leistungsverwaltung</b>) und verbessert sie (<b>Leistungsverbesserung</b>).<br>⭐ = die beiden Meilensteine: Freigabe <b>vor</b> der Arbeit, Abnahme <b>nach</b> der Prüfung.
<h3>🧠 Die beiden Schleifen</h3><ul><li>Kontrolle findet Mängel → zurück zur <b>Erbringung</b>: <b>Leistungskorrekturschleife</b> (kurz: nachbessern).</li><li>Verbesserung findet Optimierungsbedarf → zurück zur <b>Detailvereinbarung</b>: <b>Leistungsausführungs- und Optimierungsschleife</b> (lang: Vertrag anpassen).</li></ul>
<h3>🧠 Leistungszyklus</h3>Feststellung → Planung → Ausführung → Abschluss → Entwicklung. Das Modell gilt nur für den <b>Betrieb</b>, läuft dauerhaft und vielfach parallel.`,

f_fun:`
<h3>🎯 Worum geht's – und wozu?</h3>Das Funktionsmodell (RealFM) klärt <b>WER</b> welche Verantwortung trägt. Es hat fünf Funktionen, die wie eine <b>Kaskade</b> aufeinander aufbauen: vier Managementebenen und darunter die Ausführung.
<h3>🧠 Die Kaskade von oben nach unten</h3><table class="h"><tr><td><b>FRM</b> Resource</td><td>Hat das Unternehmen die <b>Ressourcen</b>, die es braucht? (Geld, Personal, Flächen …) – Organisationsverantwortung, kerngeschäftsbezogen</td></tr>
<tr><td><b>FPM</b> Performance</td><td>Wird der <b>Bedarf</b> der Nutzer erfüllt? Definiert die SLAs – objekt<b>übergreifend</b></td></tr>
<tr><td><b>FOM</b> Object</td><td>Läuft <b>dieses eine Objekt</b> richtig und rechtskonform? Betreiberpflichten – objekt<b>bezogen</b></td></tr>
<tr><td><b>FSM</b> Services Mgmt</td><td>Wird <b>der Auftrag</b> erfüllt? Aus vielen Tätigkeiten entsteht das Werk – vertragsbezogen</td></tr>
<tr><td><b>FS</b> Services</td><td><b>Ausführen</b> – keine Managementebene, Arbeitspflicht</td></tr></table>
Eselsbrücke: <b>R-P-O-S-S</b> – vom Großen (Ressourcen des ganzen Unternehmens) zum Kleinen (eine Tätigkeit).
<h3>🛠️ Funktion zu einem Merkmal finden</h3>Die Merkmale passen jeweils zur Ebene:<ul>
<li><b>Bezugspunkt</b> wird von oben nach unten enger: kerngeschäftsbezogen → objektübergreifend → objektbezogen → vertragsbezogen → servicebezogen.</li>
<li><b>Horizont</b> wird kürzer: Organisations-/Produktlebenszyklus → Bedarfszyklus → Objektlebenszyklus → Vereinbarungszyklus → Laufzeit der Disposition.</li>
<li><b>Pflichten</b>: Organisationspflichten → rechtskonforme Delegation → Betreiberpflichten → gewerkebezogene Rechtskonformität → Arbeitspflicht.</li>
<li><b>Übergabepunkt</b>: immer von der Ebene darüber: Kerngeschäft → FRM → FPM → FOM → FSM → FS.</li></ul>
<h3>🧠 Gruppen</h3>Leistungs<b>vorgabe</b>: FRM · Leistungs<b>steuerung</b>: FPM und FOM · Leistungs<b>erbringung</b>: FSM und FS.<br>In der Immobilienwirtschaft heißt FRM „Portfolio & Asset Management“, FPM „Property Management“.`,

f_din:`
<h3>🎯 Worum geht's – und wozu?</h3>Damit alle über dieselben Leistungen reden, gliedern Normen die Facility Services. In der Klausur musst du eine Leistung der richtigen Gruppe zuordnen.
<h3>🛠️ DIN 32736 – drei Gruppen, drei Fragen</h3><ul>
<li><b>A – Technisch</b>: Geht es darum, dass <b>Anlagen funktionieren</b>? Bedienen, Inspizieren, Warten, Instandsetzen, Prüfen, Not- und Störungsdienst, Dokumentieren, Gewährleistung verfolgen.</li>
<li><b>B – Infrastrukturell</b>: Ist es ein <b>Dienst für Menschen oder das Gebäude im Alltag</b>? Reinigung, Sicherheit, Catering, Post, Hausmeister, Winterdienst, Gärtner, Umzüge, Transport, Logistik, Ver- und Entsorgung, Flächenmanagement …</li>
<li><b>C – Kaufmännisch</b>: Geht es um <b>Geld, Verträge oder Einkauf</b>? Vertragsmanagement, Objektbuchhaltung, Beschaffung, Controlling, Akquisition …</li></ul>
Achtung, Fallen: <b>Flächenmanagement</b> ist B (infrastrukturell), <b>DV-Dienstleistungen</b> und <b>Telekommunikation</b> auch B. „Dokumentieren“ ist A (technische Anlagen).
<h3>🛠️ DIN EN 15221 – für wen wird die Leistung erbracht?</h3><ul>
<li>Für <b>Mensch und Organisation</b> (Mitarbeiter, Nutzer): Arbeitsplatzdienste, Empfang, Sicherheit, Logistik, Konferenzräume → <b>nutzungsorientiert</b>.</li>
<li>Für das <b>Gebäude selbst</b> (die Infrastruktur): Betrieb der Technik, Wartung, Reinigung, Winterdienst, Umbau → <b>Property Services an der Infrastruktur</b>.</li>
<li>Für <b>Vermieter/Eigentümer</b>: Nebenkostenabrechnung, Mieterbetreuung, Leerstand, Verwaltung → <b>eigentumsorientiert</b>.</li></ul>
<h3>🧠 Zahlen</h3>DIN 32736: 10 technische, <b>19</b> infrastrukturelle, 7 kaufmännische Services.`,
}).forEach(([id,h])=>FM_TOPICS.find(t=>t.id===id).lern=h);

// ---------- Begriffe zum Eintippen (auch als Zuordnen/Ankreuzen): [Beschreibung, Begriff, weitere richtige Schreibweisen …] ----------
const FM_BEGR={
 f_def:[['Norm, nach der FM Menschen, Orte und Prozesse in der gebauten Umgebung integriert, um Lebensqualität und Produktivität des Kerngeschäfts zu verbessern','ISO 41001'],
  ['GEFMA-Richtlinie, nach der FM „aufeinander abgestimmte Tätigkeiten zum Leiten und Lenken von Facility Prozessen“ ist','GEFMA 650-2'],
  ['Fremdvergabe einer Leistung an einen Dritten, wenn er sie bei gleichem Niveau günstiger oder bei gleichen Kosten besser erbringt','Outsourcing'],
  ['Die wertschöpfenden Hauptprozesse eines Unternehmens, die FM unterstützt','Kerngeschäft','Kernprozesse','Kerngeschäftsprozesse'],
  ['Gegenstand des FM neben den Serviceprozessen','Infrastruktursysteme','Infrastruktursystem']],
 f_beruf:[['Verantwortungsebene meist der Geschäftsleitung: unternehmensweite Prozessverantwortung, Standards, Betreiberverantwortung','strategische Ebene','strategisch'],
  ['Verantwortungsebene, die plant, organisiert, steuert und kontrolliert, aber nicht selbst ausführt','taktische Ebene','taktisch'],
  ['Verantwortungsebene, auf der die Facility Services erbracht werden (Reinigung, Winterdienst, Catering …)','operative Ebene','operativ'],
  ['Rolle im Interaktionsmodell, die die Leistung beschafft','Auftraggebende','Auftraggeber'],
  ['Rolle im Interaktionsmodell, die die Leistung bezieht – alle anwesenden Personen','Nutzende','Nutzer'],
  ['Arbeitsform, bei der Mitarbeitende je nach Tätigkeit den passenden Arbeitsplatz wählen','Activity-Based Working']],
 f_modell:[['Planungsrichtung im FM-Modell von der Strategie über die Taktik zur operativen Ausführung','top-down'],
  ['Richtung der Serviceplanung, bei der Daten zu Zustand und Nutzerwünschen von unten zurückkommen','bottom-up'],
  ['Der wertschöpfende der beiden Hauptteile im FM-Modell nach DIN EN 15221','Kerngeschäftsprozess','Kerngeschäft'],
  ['Der unterstützende der beiden Hauptteile im FM-Modell nach DIN EN 15221','FM-Prozess'],
  ['Ebene, die Projekte, Vereinbarungen und Dienstleister führt sowie Richtlinien und Budgets vermittelt','Taktik','taktische Ebene']],
 f_hist:[['Phase I nach GEFMA 650-2: der Auftraggeber fordert nur einzelne Dienste','Gebäudedienste','Gebäudedienst'],
  ['Phase II nach GEFMA 650-2: der Auftraggeber fordert Resultate','Gebäudemanagement'],
  ['Phase III nach GEFMA 650-2: der Auftraggeber fordert Problemlösungen','Facility Management','FM'],
  ['Ergebnis des Facility Prozesses, z. B. Funktionsfähigkeit und Verfügbarkeit','Facility Produkt'],
  ['Prozesse plus Management ergeben ein …','FM-System'],
  ['Managementmodell, aus dem die Entwicklung zum FM abgeleitet wird','St. Galler Managementmodell','St. Galler Modell'],
  ['GEFMA-Richtlinie mit dem FM-spezifischen Qualitätsmanagement','GEFMA 700']],
 f_gm:[['Bündel aus TGM, IGM und KGM auf dem Fundament Flächenmanagement','Gebäudemanagement','GM'],
  ['Unterschied 1 zwischen FM und GM: FM überspannt alle Lebenszyklusphasen','Zeithorizont'],
  ['Unterschied 2 zwischen FM und GM: FM beinhaltet normative und strategische Führung','Organisationshorizont'],
  ['Prinzip: Nutzen ist fest vorgegeben, die Kosten sollen möglichst gering sein','Minimalprinzip'],
  ['Prinzip: Kosten sind fest vorgegeben, der Nutzen soll möglichst groß sein','Maximalprinzip'],
  ['Die Basis, auf der TGM, IGM und KGM stehen','Flächenmanagement']],
 f_lm:[['Modell, das beschreibt, WAS zu tun ist','Leistungsmodell'],
  ['Modell, das beschreibt, WER welche Verantwortung trägt','Funktionsmodell'],
  ['Phase des Leistungsmodells mit den Fragen „Was, wie viel, wann?“','Input-Phase','Input'],
  ['Phase des Leistungsmodells, in der reflektiert, optimiert, intensiviert oder abbestellt wird','Output-Phase','Output'],
  ['Schleife von der Leistungskontrolle zurück zur Leistungserbringung','Leistungskorrekturschleife'],
  ['Erster Schritt der Leistungserbringungsphase','Rahmenvereinbarung'],
  ['Letzter Schritt der Leistungserbringungsphase','Leistungsverbesserung']],
 f_fun:[['Funktion mit Organisationsverantwortung, die die Ressourcenverfügbarkeit sicherstellt','FRM','Facility Resource Management'],
  ['Funktion mit Leistungsverantwortung (Dienstleistungssteuerung), die die Bedarfserfüllung sicherstellt','FPM','Facility Performance Management'],
  ['Funktion mit Objektverantwortung, die die Betreiberpflichten wahrnimmt','FOM','Facility Object Management','Objektmanagement'],
  ['Funktion mit Auftragsverantwortung – die erste Managementebene','FSM','Facility Services Management'],
  ['Ausführungsebene, keine Managementebene','FS','Facility Services'],
  ['Pflicht, die nach dem Funktionsmodell beim FOM liegt','Betreiberpflichten','Betreiberpflicht']],
 f_din:[['Gruppe A der DIN 32736','Technische Facility Services','Technische FS','technisch'],
  ['Gruppe B der DIN 32736','Infrastrukturelle Facility Services','Infrastrukturelle FS','infrastrukturell'],
  ['Gruppe C der DIN 32736','Kaufmännische Facility Services','Kaufmännische FS','kaufmännisch'],
  ['DIN 32736, Gruppe B: Hausmeister-, Reinigungs- und Winterdienste gehören zu den … Facility Services','infrastrukturellen','infrastrukturell','Infrastrukturelle Facility Services'],
  ['DIN 32736, Gruppe C: Vertragsmanagement und Objektbuchhaltung gehören zu den … Facility Services','kaufmännischen','kaufmännisch','Kaufmännische Facility Services'],
  ['DIN 32736, Gruppe A: Warten, Inspizieren und Instandsetzen gehören zu den … Facility Services','technischen','technisch','Technische Facility Services']]};
begriffe(FM_BEGR,FM_TOPICS);
