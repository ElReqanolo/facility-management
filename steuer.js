// ===== Steuerlehre: Allgemeiner Teil, Verfahrensrecht, Einkommensteuer-Begriffe (Klausur: 30 Min, 30 P, ohne Gesetz, ohne Paragraphen) =====
// nutzt ri, pick, shuffle, mc, mcq, QB, G, SUBJ, cls aus engine.js

// ---------- Daten ----------
const ABGABEN={
 'Steuer':['Einkommensteuer','Hundesteuer','Zölle','Grundsteuer','Energiesteuer','Umsatzsteuer'],
 'Gebühr':['Gebühr für einen neuen Reisepass','Müllabfuhrgebühr','Gebühr für eine Baugenehmigung','Gebühr für die Kfz-Zulassung','Gebühr für eine verbindliche Auskunft des Finanzamts','LKW-Maut'],
 'Beitrag':['Erschließungsbeitrag für eine neue Straße','Kurbeitrag (Kurtaxe)','Pflichtbeitrag zur IHK','Beiträge zur gesetzlichen Rentenversicherung'],
 'Sonderabgabe':['Ausgleichsabgabe für nicht besetzte Schwerbehinderten-Pflichtplätze','Filmförderungsabgabe der Kinobetreiber']};
const NEBEN={
 'steuerliche Nebenleistung':['Verspätungszuschlag','Säumniszuschlag','Nachzahlungszinsen','Zwangsgeld','Verzögerungsgeld','Kosten der Vollstreckung','Stundungszinsen'],
 'Steuer':['Solidaritätszuschlag','Kirchensteuer','Lohnsteuer','Gewerbesteuer']};
// [Steuer, Ertragshoheit, direkt/indirekt, Besitz/Verkehr/Verbrauch, Personen/Real] – null = in der Vorlesung nicht eindeutig, wird nicht abgefragt
const STEUERN=[
 ['Einkommensteuer','Gemeinschaftsteuer (Bund, Länder, Gemeinden)','direkt','Besitzsteuer','Personensteuer'],
 ['Körperschaftsteuer','Gemeinschaftsteuer (Bund, Länder, Gemeinden)','direkt','Besitzsteuer','Personensteuer'],
 ['Umsatzsteuer','Gemeinschaftsteuer (Bund, Länder, Gemeinden)','indirekt',null,null],
 ['Gewerbesteuer','Gemeindesteuer','direkt','Besitzsteuer','Realsteuer (Objektsteuer)'],
 ['Grundsteuer','Gemeindesteuer','direkt','Besitzsteuer','Realsteuer (Objektsteuer)'],
 ['Erbschaft- und Schenkungsteuer','Landessteuer','direkt','Besitzsteuer','Personensteuer'],
 ['Grunderwerbsteuer','Landessteuer',null,'Verkehrsteuer',null],
 ['Biersteuer','Landessteuer','indirekt','Verbrauchsteuer',null],
 ['Kraftfahrzeugsteuer','Bundessteuer','direkt','Verkehrsteuer',null],
 ['Versicherungsteuer','Bundessteuer',null,'Verkehrsteuer',null],
 ['Energiesteuer','Bundessteuer','indirekt','Verbrauchsteuer',null],
 ['Stromsteuer','Bundessteuer','indirekt','Verbrauchsteuer',null],
 ['Tabaksteuer','Bundessteuer','indirekt','Verbrauchsteuer',null],
 ['Kaffeesteuer','Bundessteuer','indirekt','Verbrauchsteuer',null],
 ['Alkoholsteuer','Bundessteuer','indirekt','Verbrauchsteuer',null],
 ['Solidaritätszuschlag','Bundessteuer','direkt','Besitzsteuer','Personensteuer'],
 ['Hundesteuer','Gemeindesteuer','direkt',null,null],
 ['Zweitwohnungsteuer','Gemeindesteuer','direkt',null,null]];
const ST_DIM=[[1,'Wem steht das Aufkommen zu (Ertragshoheit)? – <b>%</b>',['Bundessteuer','Landessteuer','Gemeindesteuer','Gemeinschaftsteuer (Bund, Länder, Gemeinden)']],
 [2,'Ist die <b>%</b> eine direkte oder indirekte Steuer?',['direkt','indirekt']],
 [3,'Besitz-, Verkehr- oder Verbrauchsteuer? – <b>%</b>',['Besitzsteuer','Verkehrsteuer','Verbrauchsteuer']],
 [4,'Personensteuer oder Realsteuer? – <b>%</b>',['Personensteuer','Realsteuer (Objektsteuer)']]];
const ZUST={
 'Wohnsitzfinanzamt':['Einkommensteuer-Erklärung einer angestellten Ingenieurin','Einkommensteuer eines Rentners','Einkommensteuer einer Studentin mit Minijob und Zinseinnahmen'],
 'Geschäftsleitungsfinanzamt':['Körperschaftsteuer einer GmbH','Körperschaftsteuer einer AG'],
 'Betriebsstättenfinanzamt':['Gewerbesteuermessbetrag einer Bäckerei','gesonderte Feststellung des Gewinns einer gewerblichen OHG'],
 'Lagefinanzamt':['Feststellung des Grundsteuerwerts eines Grundstücks','Grundsteuermessbetrag für ein Mietshaus'],
 'Hauptzollamt (Zollverwaltung)':['Kraftfahrzeugsteuer','Energiesteuer auf Heizöl','Tabaksteuer','Einfuhrzölle'],
 'Gemeinde':['Festsetzung und Erhebung der Grundsteuer (Hebesatz)','Festsetzung und Erhebung der Gewerbesteuer (Hebesatz)','Hundesteuer']};
const EKART={
 'Land- und Forstwirtschaft':['Landwirt verkauft Getreide','Forstwirt verkauft Holz aus dem eigenen Wald','Gemüsegärtnerei','Imkerei im Haupterwerb'],
 'Gewerbebetrieb':['Bäckermeister mit eigener Bäckerei','Einzelhändler','Gewinnanteil eines Kommanditisten einer KG','Immobilienmakler','Schreinerei'],
 'selbständige Arbeit':['Ärztin in eigener Praxis','Rechtsanwalt mit eigener Kanzlei','freier Architekt','Steuerberaterin','Schriftsteller'],
 'nichtselbständige Arbeit':['Gehalt einer Angestellten','Weihnachtsgeld vom Arbeitgeber','Beamtenpension','Betriebsrente (Werkspension) vom früheren Arbeitgeber','Vergütung eines dualen Studenten'],
 'Kapitalvermögen':['Zinsen vom Tagesgeldkonto','Dividende einer Aktie','Gewinn aus dem Verkauf von Aktien','Ausschüttung eines Investmentfonds'],
 'Vermietung und Verpachtung':['Miete aus einer vermieteten Eigentumswohnung','Pacht für ein verpachtetes unbebautes Grundstück','Einnahmen aus der zeitlich begrenzten Überlassung eines Patents durch einen Privatmann'],
 'sonstige Einkünfte':['gesetzliche Altersrente','Gewinn aus dem Verkauf eines privaten Grundstücks nach 4 Jahren','Abgeordnetenbezüge','gelegentliche Vermittlungsprovision eines Privatmanns']};
const GEWINN=['Land- und Forstwirtschaft','Gewerbebetrieb','selbständige Arbeit'];
const EST_SEQ=['Summe der Einkünfte','Gesamtbetrag der Einkünfte','Einkommen','zu versteuerndes Einkommen','Einkommensteuer'];
const EST_ABZ=['− Freibeträge (z. B. für Land- und Forstwirte)','− Sonderausgaben und außergewöhnliche Belastungen','− Freibeträge (z. B. Kinder-, Altersfreibeträge)','× progressiver Einkommensteuertarif'];
const VWD={
 'Bundesfinanzbehörde':['Bundesministerium der Finanzen','Bundeszentralamt für Steuern','Generalzolldirektion','Hauptzollamt'],
 'Landesfinanzbehörde':['Finanzministerium des Landes','Oberfinanzdirektion bzw. Landesamt für Steuern','Finanzamt']};
const VWS={'oberste Behörde':['Bundesministerium der Finanzen','Finanzministerium des Landes'],
 'Mittelbehörde':['Generalzolldirektion','Oberfinanzdirektion bzw. Landesamt für Steuern'],
 'örtliche Behörde':['Finanzamt','Hauptzollamt']};
// Folie 11: Grundlegende Begrifflichkeiten
const BEGR={
 'Steuersubjekt – Wer wird besteuert?':['natürliche Person','juristische Person (z. B. GmbH)','Personengesellschaft','Gesamthandsgemeinschaft'],
 'Steuerobjekt – Was wird besteuert?':['das Einkommen','der Gewerbeertrag','der Umsatz','eine Transaktion (z. B. Grundstückskauf)','ein Vermögensübertrag (Erbschaft, Schenkung)'],
 'Steuertarif – Wie und wie hoch wird besteuert?':['einheitlicher Steuersatz','gesplitteter Steuersatz','ermäßigter Steuersatz','progressiver Steuertarif'],
 'Steuerentstehung – Wie wird die Steuer entrichtet?':['jährlich','vierteljährlich','monatlich','je Transaktion','als Vorauszahlung']};
// Folie 13: Rechtsquellen
const RQ={
 'außer- und zwischenstaatliche Rechtsquelle':['Völkerrecht (z. B. Doppelbesteuerungsabkommen)','supranationales Recht (EU-Recht)'],
 'innerstaatliche Rechtsquelle':['Verfassungsrecht (Grundgesetz)','Steuergesetze (z. B. Einkommensteuergesetz)','Rechtsverordnungen','autonome Satzungen (z. B. Hebesatzsatzung der Gemeinde)'],
 'Verwaltungsvorschrift bzw. Rechtsprechung':['Richtlinien (Innenrecht der Verwaltung)','Erlass des Bundesfinanzministeriums','Erlass einer Oberfinanzdirektion','Urteil des Bundesfinanzhofs']};
// Folie 25: Aufgaben zur subjektiven Steuerpflicht (nur eindeutige Fälle)
const SUBJF=[
 ['Prof. Müller, Wohnsitz in Stuttgart','unbeschränkt einkommensteuerpflichtig','Wohnsitz im Inland → Welteinkommen.'],
 ['Flylow GmbH, Sitz in Köln','nicht einkommensteuerpflichtig (Körperschaftsteuer)','Die Einkommensteuer gilt nur für natürliche Personen; die GmbH ist körperschaftsteuerpflichtig.'],
 ['Flaschensammlerin Maja – Grundsicherungsempfängerin, wohnt bei den Eltern','unbeschränkt einkommensteuerpflichtig','Die Steuerpflicht hängt nicht von der Höhe des Einkommens ab; Wohnsitz bei den Eltern genügt.'],
 ['Florian Schön, wohnt bei seiner Freundin','unbeschränkt einkommensteuerpflichtig','Die Wohnung muss nicht ihm gehören – entscheidend ist, dass er sie beibehält und nutzt.'],
 ['Hans und Martha Kienle, Rentner – nach Schenkung ihres Hauses an die Kinder auf Menorca lebend','beschränkt einkommensteuerpflichtig','Kein Wohnsitz und kein gewöhnlicher Aufenthalt mehr im Inland → nur inländische Einkünfte (z. B. deutsche Rente).'],
 ['Uli Höni, wohnt am Starnberger See, umfangreiche Kapitaleinkünfte in der Schweiz','unbeschränkt einkommensteuerpflichtig','Wohnsitz im Inland → Welteinkommensprinzip: auch die Schweizer Kapitaleinkünfte (unter Beachtung des DBA).'],
 ['Udo L., wohnt dauerhaft im Hotel','unbeschränkt einkommensteuerpflichtig','Gewöhnlicher Aufenthalt im Inland (nicht nur vorübergehend).'],
 ['Ed, Ire ohne Wohnsitz in Deutschland, spielt Konzerte in München und Berlin','beschränkt einkommensteuerpflichtig','Kein Wohnsitz/gewöhnlicher Aufenthalt, aber inländische Einkünfte → Inlandseinkunftsprinzip.'],
 ['Tatjana, Russin mit Wohnsitz in Miami, gewinnt ein Tennisturnier in Stuttgart','beschränkt einkommensteuerpflichtig','Inländische Einkünfte ohne Wohnsitz/gewöhnlichen Aufenthalt.'],
 ['Erntehelfer Vazlaw, wohnt in Polen, 4 Monate zur Ernte in Rastatt','beschränkt einkommensteuerpflichtig','Nur 4 Monate → kein gewöhnlicher Aufenthalt (erst ab mehr als 6 Monaten) → nur inländische Einkünfte.']];

// ---------- Datumshilfen (Feiertage Baden-Württemberg) ----------
function ostern(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(y,Math.floor(n/31)-1,n%31+1)}
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const sameD=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
function feiertag(d){const y=d.getFullYear(),o=ostern(y),fix=[[0,1,'Neujahr'],[0,6,'Heilige Drei Könige'],[4,1,'Tag der Arbeit'],[9,3,'Tag der Deutschen Einheit'],[10,1,'Allerheiligen'],[11,25,'1. Weihnachtstag'],[11,26,'2. Weihnachtstag']],
 bew=[[-2,'Karfreitag'],[1,'Ostermontag'],[39,'Christi Himmelfahrt'],[50,'Pfingstmontag'],[60,'Fronleichnam']];
 for(const [m,t,n] of fix)if(d.getMonth()===m&&d.getDate()===t)return n;
 for(const [x,n] of bew)if(sameD(d,addD(o,x)))return n;return ''}
const WT=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const frei=d=>d.getDay()===0||d.getDay()===6||!!feiertag(d);
const warum=d=>feiertag(d)||WT[d.getDay()];
const dfmt=d=>`${WT[d.getDay()].slice(0,2)}, ${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
function werktag(d){const steps=[];while(frei(d)){steps.push(`${dfmt(d)} ist ${warum(d)}`);d=addD(d,1)}return[d,steps]}
function plusMonat(d){const y=d.getFullYear(),m=d.getMonth()+1,last=new Date(y,m+1,0).getDate();return new Date(y,m,Math.min(d.getDate(),last))}
function falsche(r,cands){const seen=new Set([dfmt(r)]),w=[];for(const c of cands){const s=dfmt(c);if(!seen.has(s)){seen.add(s);w.push(s)}if(w.length===3)break}
 for(let k=2;w.length<3;k++){const s=dfmt(addD(r,k%2?k:-k));if(!seen.has(s)){seen.add(s);w.push(s)}}return w}

Object.assign(QB,{
s_abg:[
 ['Wie wurden Steuern früher entrichtet?','als Naturalabgaben (z. B. der „Zehnte“ in der Zehntscheuer) oder als Dienstleistungen (z. B. Kriegsdienst)',['nur in Gold','gar nicht – Steuern gibt es erst seit 1949','nur per Überweisung'],'Heute werden Steuern nur noch in Geld gezahlt.'],
 ['Wie hat sich die Besteuerung der Person historisch entwickelt?','von der Kopfsteuer über die Klassensteuer zur Einkommensteuer',['von der Einkommensteuer zur Kopfsteuer','von der Umsatzsteuer zur Hundesteuer','von der Klassensteuer zur Kopfsteuer'],'Steuern sind die wichtigste Einnahmequelle des Staates – daneben u. a. Bundesbankgewinn, eigene Unternehmen, Zinsen, Privatisierung, Verschuldung.'],
 ['Welche Theorie steht hinter <b>Steuern</b> und <b>Sonderabgaben</b>?','die Opfertheorie – Zahlung ohne Gegenleistung zur Erreichung des Staatszwecks',['die Äquivalenztheorie','die Werttheorie','die Arbeitstheorie'],'Gebühren und Beiträge folgen der <b>Äquivalenztheorie</b> (Gleichwertigkeit von Zahlung und Gegenleistung).'],
 ['Was besagt die <b>Äquivalenztheorie</b>?','Zahlung und Gegenleistung sollen gleichwertig sein – sie gilt für Gebühren und Beiträge',['Alle zahlen den gleichen Betrag','Steuern werden nach Leistungsfähigkeit erhoben','Steuern und Gebühren sind gleichwertig'],''],
 ['Welche Gegenleistung gibt es bei den vier Abgabearten?','Steuern: keine · Gebühren: Gegenleistung · Beiträge: partielle Gegenleistung · Sonderabgaben: keine',['Steuern: Gegenleistung · Gebühren: keine · Beiträge: keine · Sonderabgaben: Gegenleistung','alle vier: keine Gegenleistung','alle vier: volle Gegenleistung'],''],
 ['Was sind Steuern?','Geldleistungen ohne Gegenleistung für eine besondere Leistung, die ein öffentlich-rechtliches Gemeinwesen allen auferlegt, bei denen der gesetzliche Tatbestand zutrifft – zur Erzielung von Einnahmen',['Entgelte für eine konkrete Leistung der Verwaltung','Freiwillige Zahlungen an den Staat','Geldleistungen, die nur Unternehmen auferlegt werden'],'Die Einnahmeerzielung darf auch Nebenzweck sein (Lenkungsteuern, z. B. Tabaksteuer).'],
 ['Was unterscheidet eine <b>Gebühr</b> von einer Steuer?','Die Gebühr ist Gegenleistung für eine konkrete, individuell in Anspruch genommene Leistung der Verwaltung',['Gebühren werden nur von Gemeinden erhoben','Gebühren sind immer höher als Steuern','Gebühren werden ohne Gegenleistung erhoben'],'Beispiel: Reisepass, Baugenehmigung, Müllabfuhr.'],
 ['Was unterscheidet einen <b>Beitrag</b> von einer Gebühr?','Beim Beitrag genügt die <b>Möglichkeit</b> der Inanspruchnahme einer Leistung, bei der Gebühr wird sie tatsächlich in Anspruch genommen',['Beiträge sind freiwillig','Beiträge sind Steuern','Beiträge darf nur der Bund erheben'],'Beispiel: Erschließungsbeitrag – egal, ob der Eigentümer die neue Straße nutzt.'],
 ['Wozu zählen <b>Zölle</b>?','zu den Steuern',['zu den Gebühren','zu den Beiträgen','zu den steuerlichen Nebenleistungen'],'Zölle sind Steuern im Sinne der Abgabenordnung; das Aufkommen steht der EU zu.'],
 ['Sind steuerliche Nebenleistungen (z. B. Säumniszuschläge, Zinsen) Steuern?','Nein – sie sind eigene Ansprüche aus dem Steuerschuldverhältnis, aber keine Steuern',['Ja, sie sind Verbrauchsteuern','Ja, sie sind Gemeindesteuern','Nein, sie sind Gebühren'],'Nebenleistungen: Verzögerungsgelder, Verspätungszuschläge, Zuschläge, Zinsen, Säumniszuschläge, Zwangsgelder, Kosten.'],
 ['Was kennzeichnet eine <b>Sonderabgabe</b>?','Sie wird einer abgegrenzten Gruppe für einen besonderen Zweck auferlegt, der dieser Gruppe zugutekommt (gruppennützig)',['Sie wird von allen Bürgern ohne Zweckbindung erhoben','Sie ist Gegenleistung für eine Amtshandlung','Sie ist eine freiwillige Spende'],'Beispiel: Ausgleichsabgabe für nicht besetzte Schwerbehinderten-Pflichtplätze.'],
 ['Darf eine Steuer auch einen Lenkungszweck haben?','Ja – die Erzielung von Einnahmen darf Nebenzweck sein',['Nein, Steuern dienen nur der Einnahmeerzielung','Nur wenn der Bundestag zustimmt','Nur bei Gemeindesteuern'],'Beispiele: Tabaksteuer (Gesundheit), Energiesteuer (Umwelt).'],
],
s_eint:[
 ['Nach welchen drei Merkmalen teilt die Vorlesung die Steuern ein?','nach dem Empfänger, dem Gegenstand und dem wirtschaftlichen Träger',['nach Höhe, Dauer und Zahlungsart','nach Bund, Land und EU','nach Alter, Einkommen und Familienstand'],'Empfänger: Gemeinschaft-, Bundes-, Landes-, Gemeindesteuern · Gegenstand: Besitz-, Verkehr-, Verbrauch-, Substanzsteuern · Träger: direkt/indirekt.'],
 ['„Mehr Netto vom Brutto!“ – was steckt laut Vorlesung im System dahinter?','eine Verschiebung von direkten zu indirekten Steuern',['eine Abschaffung der Umsatzsteuer','eine Senkung aller Steuern','eine Verschiebung von indirekten zu direkten Steuern'],'Realität laut Folie: rund 65 % der Bevölkerung „verliert“, weil indirekte Steuern alle gleich treffen.'],
 ['Was bedeutet der <b>vertikale Finanzausgleich</b> bei den Gemeinschaftsteuern?','Das Aufkommen wird zwischen den Ebenen Bund, Ländern und Gemeinden aufgeteilt',['Reiche Länder zahlen an arme Länder','Gemeinden zahlen an den Bund','Die EU verteilt die Steuern'],''],
 ['Welche Frage beantwortet das <b>Steuersubjekt</b>?','Wer wird besteuert? (natürliche Person, juristische Person, Personengesellschaft …)',['Was wird besteuert?','Wie hoch wird besteuert?','Wann wird gezahlt?'],'Steuerobjekt: was · Steuertarif: wie hoch · Steuerentstehung: wie/wann entrichtet.'],
 ['Welche steuerlichen Nebenleistungen nennt die Vorlesung?','Verspätungszuschlag, Säumniszuschlag, Zwangsgeld, Zinsen',['Gebühren, Beiträge, Sonderabgaben','Lohnsteuer, Kirchensteuer, Soli','Hebesatz, Messzahl, Freibetrag'],'Verspätungszuschlag: Erklärung zu spät · Säumniszuschlag: Zahlung zu spät · Zwangsgeld: Durchsetzung einer Pflicht · Zinsen: z. B. auf Nachzahlungen.'],
 ['Wann ist eine Steuer <b>direkt</b>?','Wenn Steuerschuldner und Steuerträger dieselbe Person sind',['Wenn sie direkt an den Bund fließt','Wenn sie per Lastschrift gezahlt wird','Wenn sie auf den Preis aufgeschlagen wird'],'Indirekt: Schuldner (Unternehmer) überwälzt die Steuer auf den Träger (Verbraucher), z. B. Umsatzsteuer.'],
 ['Was ist der Unterschied zwischen Personen- und Realsteuern?','Personensteuern berücksichtigen die persönliche Leistungsfähigkeit, Realsteuern knüpfen an ein Objekt an (Gewerbebetrieb, Grundstück)',['Personensteuern zahlen nur Personen über 18','Realsteuern sind immer indirekt','Es gibt keinen Unterschied'],'Realsteuern = Gewerbesteuer und Grundsteuer.'],
 ['Was sind Gemeinschaftsteuern?','Steuern, deren Aufkommen Bund und Ländern (teils auch Gemeinden) gemeinsam zusteht: Einkommen-, Körperschaft-, Umsatzsteuer',['Steuern, die alle Bürger gemeinsam zahlen','Steuern der Europäischen Union','Steuern von Personengesellschaften'],'Einkommensteuer: Bund 42,5 %, Länder 42,5 %, Gemeinden 15 % · Körperschaftsteuer: Bund und Länder je 50 %.'],
 ['Was ist eine <b>Besitzsteuer</b>?','Eine Steuer auf Einkommen, Ertrag oder Vermögen (z. B. Einkommen-, Körperschaft-, Gewerbesteuer)',['Eine Steuer auf den Verbrauch von Waren','Eine Steuer auf Rechtsvorgänge','Eine Steuer auf den Besitz eines Hundes'],'Verkehrsteuern knüpfen an Rechtsvorgänge an (Grunderwerb, Versicherung), Verbrauchsteuern an den Verbrauch (Tabak, Energie, Kaffee).'],
 ['Welche Steuern sind <b>Realsteuern</b>?','Gewerbesteuer und Grundsteuer',['Einkommen- und Körperschaftsteuer','Umsatz- und Grunderwerbsteuer','Erbschaft- und Schenkungsteuer'],'Gemeinden setzen dafür den Hebesatz fest.'],
 ['Was bedeutet <b>Abzugsteuer</b> (Quellensteuer)?','Die Steuer wird an der Quelle von einem Dritten einbehalten und abgeführt, z. B. Lohnsteuer durch den Arbeitgeber, Kapitalertragsteuer durch die Bank',['Die Steuer wird vom Gewinn abgezogen','Die Steuer wird erst nach 10 Jahren gezahlt','Die Steuer wird vom Finanzamt erstattet'],'Gegensatz: Veranlagungsteuern (ESt, KSt, GewSt) – das Finanzamt setzt per Bescheid fest.'],
 ['Wer hat die <b>Gesetzgebungshoheit</b> für fast alle Steuern?','der Bund',['die Länder','die Gemeinden','die EU'],'Die Länder haben sie für örtliche Verbrauch- und Aufwandsteuern (die Gemeinden erheben sie, z. B. Hundesteuer) und bestimmen den Grunderwerbsteuersatz.'],
 ['Was ist eine <b>Veranlagungsteuer</b>?','Eine Steuer, die das Finanzamt nach Abgabe einer Steuererklärung durch Steuerbescheid festsetzt',['Eine Steuer, die vom Arbeitgeber einbehalten wird','Eine Steuer auf Geldanlagen','Eine Steuer, die nur einmal im Leben anfällt'],'Beispiele: Einkommensteuer, Körperschaftsteuer, Gewerbesteuer.'],
 ['Was ist eine <b>Steueranmeldung</b>?','Der Steuerpflichtige berechnet die Steuer selbst und meldet sie dem Finanzamt (z. B. Umsatzsteuer-Voranmeldung, Lohnsteuer-Anmeldung)',['Die erste Anmeldung beim Finanzamt nach Geburt','Die Anmeldung eines Gewerbes bei der Gemeinde','Ein Antrag auf Stundung'],'Sie steht einer Steuerfestsetzung unter Vorbehalt der Nachprüfung gleich.'],
],
s_recht:[
 ['Welcher Grundsatz prägt die <b>wirtschaftliche Betrachtungsweise</b>?','„Substance over form“ – maßgeblich ist der wirtschaftliche Gehalt, nicht die äußere rechtliche Form',['„Form vor Inhalt“','Nur der Wortlaut des Vertrags zählt','Nur das Zivilrecht entscheidet'],''],
 ['Wem wird ein Leasinggegenstand steuerlich zugerechnet, wenn der Leasingnehmer wie ein Eigentümer darüber verfügt?','dem wirtschaftlichen Eigentümer (Leasingnehmer)',['immer dem zivilrechtlichen Eigentümer','niemandem','dem Finanzamt'],'Weitere Beispiele für wirtschaftliches Eigentum: Kauf unter Eigentumsvorbehalt, Sicherungsübereignung.'],
 ['Werden Einkünfte aus gesetzes- oder sittenwidrigem Verhalten besteuert?','Ja – auch dann wird besteuert („pecunia non olet“)',['Nein, illegale Einkünfte sind steuerfrei','Nur wenn sie angezeigt werden','Nur über 10.000 €'],''],
 ['Wie werden <b>unwirksame</b> Rechtsgeschäfte steuerlich behandelt?','Sie werden besteuert, soweit und solange die Beteiligten das wirtschaftliche Ergebnis eintreten und bestehen lassen',['Sie sind steuerlich immer unbeachtlich','Sie werden doppelt besteuert','Sie führen zum Erlass der Steuer'],''],
 ['Wie werden <b>Scheingeschäfte</b> steuerlich behandelt?','Sie sind unbeachtlich – besteuert wird das tatsächlich gewollte (verdeckte) Geschäft',['Das Scheingeschäft wird besteuert','Beide Geschäfte werden besteuert','Keines wird besteuert'],''],
 ['Was gilt bei <b>Steuerumgehung durch Rechtsmissbrauch</b>?','Die Steuer entsteht so, wie sie bei einer angemessenen rechtlichen Gestaltung entstanden wäre',['Die Umgehung ist erlaubt','Die Steuer entfällt','Der Steuerpflichtige muss das Doppelte zahlen'],'Unangemessene Gestaltung ohne außersteuerliche Gründe, nur um Steuern zu sparen.'],
 ['Was sind <b>Richtlinien</b> der Finanzverwaltung?','Innenrecht der Verwaltung – sie binden die Finanzämter, nicht aber Bürger und Gerichte',['Gesetze, die alle binden','Urteile des Bundesfinanzhofs','EU-Verordnungen'],''],
 ['Welche Rechtsquellen sind <b>innerstaatlich</b>?','Verfassungsrecht, Steuergesetze, Rechtsverordnungen, autonome Satzungen',['Völkerrecht und EU-Recht','nur Richtlinien','nur Urteile'],'Außer-/zwischenstaatlich: Völkerrecht (DBA), supranationales Recht (EU) · Dazu Verwaltungsvorschriften (Richtlinien, Erlasse) und höchstrichterliche Rechtsprechung.'],
],
s_verw:[
 ['Was regelt die <b>Struktur</b> der Finanzverwaltung?','den inneren Aufbau eines Finanzamts: Sachbearbeiter – Sachgebietsleiter – Vorsteher',['welche Steuerarten ein Finanzamt bearbeitet','welches Finanzamt örtlich zuständig ist','die Höhe der Steuersätze'],'Sachliche Zuständigkeit: welche Steuerarten bei welchem Amt · örtliche Zuständigkeit: welches Amt konkret (Wohnsitz-, Betriebsstättenfinanzamt …).'],
 ['Wie ist die Finanzverwaltung aufgebaut?','dreistufig: oberste Behörden, Mittelbehörden, örtliche Behörden – jeweils beim Bund und bei den Ländern',['einstufig: nur Finanzämter','zweistufig: Bund und Gemeinden','vierstufig: EU, Bund, Land, Gemeinde'],'Bund: BMF → Generalzolldirektion → Hauptzollämter · Land: Finanzministerium → OFD/Landesamt → Finanzämter.'],
 ['Welche Steuern verwalten die <b>Finanzämter</b>?','Besitz- und Verkehrsteuern (z. B. Einkommen-, Körperschaft-, Umsatzsteuer) – außer der Kfz-Steuer',['Zölle und Verbrauchsteuern','nur Gemeindesteuern','nur die Kfz-Steuer'],'Die Zollverwaltung (Hauptzollämter) verwaltet Zölle, Verbrauchsteuern des Bundes und die Kfz-Steuer.'],
 ['Wer ist bei Gewerbe- und Grundsteuer wofür zuständig?','Das Finanzamt setzt den Steuermessbetrag fest, die Gemeinde wendet den Hebesatz an, setzt die Steuer fest und erhebt sie',['Das Finanzamt erledigt alles','Die Gemeinde erledigt alles','Das Hauptzollamt setzt die Steuer fest'],'Messbetrag × Hebesatz = Steuer.'],
 ['Was regelt die <b>sachliche</b> Zuständigkeit?','welche Art von Behörde (z. B. Finanzamt oder Hauptzollamt) für eine Aufgabe zuständig ist',['welches Finanzamt räumlich zuständig ist','welcher Sachbearbeiter zuständig ist','welches Gericht zuständig ist'],'Die <b>örtliche</b> Zuständigkeit regelt, welches konkrete Finanzamt zuständig ist (Wohnsitz, Geschäftsleitung, Betrieb, Lage).'],
 ['Wo hat jemand einen <b>Wohnsitz</b>?','Wo er eine Wohnung unter Umständen innehat, die darauf schließen lassen, dass er sie beibehalten und benutzen wird',['Nur dort, wo er gemeldet ist','Wo er arbeitet','Wo er die meisten Tage im Jahr verbringt'],'Die Meldung beim Einwohnermeldeamt ist nur ein Indiz – entscheidend sind die tatsächlichen Verhältnisse. Man kann mehrere Wohnsitze haben.'],
 ['Wann hat jemand seinen <b>gewöhnlichen Aufenthalt</b> im Inland?','Wenn er sich nicht nur vorübergehend dort aufhält – stets bei mehr als sechs Monaten zusammenhängend',['Ab dem ersten Tag','Erst nach drei Jahren','Nur mit deutscher Staatsangehörigkeit'],'Kurze Unterbrechungen zählen nicht. Ausnahme: Aufenthalte nur zu Besuchs-, Erholungs- oder Kurzwecken bis zu einem Jahr.'],
 ['Welche Ansprüche gehören zum <b>Steuerschuldverhältnis</b>?','Steueranspruch, Steuervergütungsanspruch, Haftungsanspruch, Anspruch auf steuerliche Nebenleistungen, Erstattungsansprüche',['Nur der Steueranspruch des Staates','Nur Ansprüche des Bürgers auf Erstattung','Mietansprüche des Finanzamts'],''],
 ['Wann <b>entsteht</b> ein Anspruch aus dem Steuerschuldverhältnis?','Sobald der Tatbestand verwirklicht ist, an den das Gesetz die Leistungspflicht knüpft',['Erst mit Bekanntgabe des Steuerbescheids','Erst bei Fälligkeit','Mit Abgabe der Steuererklärung'],'Beispiel Einkommensteuer: entsteht mit Ablauf des Kalenderjahres (Veranlagungszeitraum). Entstehung ≠ Fälligkeit.'],
],
s_frist:[
 ['Wann gilt ein per Post im Inland übermittelter Steuerbescheid als bekannt gegeben?','am vierten Tag nach Aufgabe zur Post',['am Tag der Aufgabe zur Post','am dritten Tag nach Aufgabe zur Post','eine Woche nach Aufgabe zur Post'],'Seit 2025 vier Tage (vorher drei). Fällt der Tag auf Sa, So oder Feiertag, verschiebt er sich auf den nächsten Werktag. Bei Zweifeln am Zugang muss das Finanzamt ihn nachweisen.'],
 ['Wann gilt ein elektronisch bereitgestellter Bescheid (ELSTER-Abruf) als bekannt gegeben?','am vierten Tag nach der Bereitstellung zum Abruf (bzw. nach Absendung)',['am Tag des ersten Logins','sofort mit Bereitstellung','nach einem Monat'],''],
 ['Wann beginnt die Einspruchsfrist?','mit Ablauf des Tages der Bekanntgabe',['am Tag der Aufgabe zur Post','mit Eingang beim Steuerberater','am Tag nach Bekanntgabe um 12 Uhr'],'Fristen, die nach Monaten bemessen sind, enden mit Ablauf des Tages, der durch seine Zahl dem Bekanntgabetag entspricht.'],
 ['Eine Frist würde an einem Samstag enden. Was gilt?','Sie endet mit Ablauf des nächsten Werktags',['Sie endet am Freitag davor','Sie endet trotzdem am Samstag','Sie verlängert sich um eine Woche'],'Gilt für Samstag, Sonntag und gesetzliche Feiertage (am Ort der Behörde).'],
 ['Die Einspruchsfrist beginnt am 31.01. – im Februar gibt es keinen 31. Wann endet sie?','mit Ablauf des letzten Tages im Februar',['am 03.03.','am 31.03.','am 01.03.'],'Fehlt der entsprechende Tag im Folgemonat, endet die Frist am letzten Tag dieses Monats (ggf. Verschiebung auf den nächsten Werktag).'],
 ['Bis wann muss ein nicht beratener Steuerpflichtiger seine Einkommensteuererklärung regulär abgeben?','bis 31. Juli des Folgejahres',['bis 31. Mai des Folgejahres','bis 31. Dezember des Folgejahres','bis Ende Februar des Zweitfolgejahres'],'Mit Steuerberater regulär bis Ende Februar des Zweitfolgejahres. (Für die Corona-Jahre galten Verlängerungen.)'],
 ['Was ist eine <b>Frist</b>, was ein <b>Termin</b>?','Frist = abgegrenzter Zeitraum, in dem etwas getan werden muss · Termin = bestimmter Zeitpunkt, an dem etwas geschehen soll',['Beides ist dasselbe','Frist = Zeitpunkt, Termin = Zeitraum','Termine gibt es im Steuerrecht nicht'],'Beispiel Termin: Fälligkeit der Einkommensteuer-Vorauszahlung am 10.03.'],
 ['Was ist eine <b>Ausschlussfrist</b>?','Eine gesetzliche Frist, die nicht verlängert werden kann (z. B. Einspruchsfrist)',['Eine Frist, die das Finanzamt beliebig verlängern kann','Eine Frist für den Ausschluss aus der Kirche','Eine Frist für Steuerberater'],'Bei unverschuldeter Versäumung hilft nur die Wiedereinsetzung in den vorigen Stand. Behördliche Fristen (z. B. Abgabe von Unterlagen) können verlängert werden.'],
 ['Wann sind die Einkommensteuer-Vorauszahlungen fällig?','am 10.03., 10.06., 10.09. und 10.12.',['monatlich am 10.','einmal am 31.12.','am 15.01., 15.04., 15.07., 15.10.'],''],
],
s_besch:[
 ['In welchem Verhältnis handelt das Finanzamt mit einem Verwaltungsakt?','im öffentlichen Recht im Über-Unterordnungsverhältnis („Befehl“)',['als gleichberechtigter Vertragspartner','privatrechtlich wie ein Unternehmen','nur als Berater'],'Beispiele für Verwaltungsakte: Steuerbescheid, Zwangsgeldbescheid, Ablehnungsbescheid.'],
 ['Was bedeutet <b>Bestandskraft</b> eines Steuerbescheids?','Nach Ablauf der Einspruchsfrist ist der Bescheid unanfechtbar',['Der Bescheid ist nichtig','Der Bescheid steht unter Vorbehalt','Der Bescheid gilt nur ein Jahr'],'Danach ist eine Änderung nur noch in gesetzlich geregelten Fällen möglich.'],
 ['Was ist ein <b>Steuerbescheid</b>?','Ein Verwaltungsakt, durch den das Finanzamt die Steuer festsetzt',['Eine Steuererklärung','Eine Mahnung','Ein Urteil des Finanzgerichts'],'Muss die festgesetzte Steuer nach Art und Betrag und den Steuerschuldner bezeichnen; ihm ist eine Rechtsbehelfsbelehrung beizufügen.'],
 ['Was ist ein <b>Verwaltungsakt</b>?','Eine hoheitliche Maßnahme einer Behörde zur Regelung eines Einzelfalls mit unmittelbarer Rechtswirkung nach außen',['Ein Vertrag zwischen Finanzamt und Bürger','Eine interne Anweisung im Finanzamt','Ein Gesetz'],'Beispiele: Steuerbescheid, Stundung, Festsetzung eines Verspätungszuschlags.'],
 ['Wann wird ein Verwaltungsakt wirksam?','mit seiner Bekanntgabe – mit dem Inhalt, mit dem er bekannt gegeben wird',['mit seiner Unterschrift durch den Sachbearbeiter','mit Eintritt der Bestandskraft','mit Zahlung der Steuer'],''],
 ['Was bewirkt der <b>Vorbehalt der Nachprüfung</b>?','Der gesamte Steuerfall bleibt offen – der Bescheid kann jederzeit geändert werden, solange die Festsetzungsfrist läuft',['Nur einzelne Punkte bleiben offen','Der Bescheid ist nichtig','Der Steuerpflichtige muss erst später zahlen'],'Der Vorbehalt entfällt mit Ablauf der Festsetzungsfrist. Kraft Gesetzes unter Vorbehalt: Vorauszahlungsbescheide und Steueranmeldungen.'],
 ['Was ist eine <b>vorläufige</b> Steuerfestsetzung?','Eine Festsetzung, die nur hinsichtlich bestimmter, ungewisser Punkte offen bleibt (z. B. anhängiges Verfahren beim Bundesverfassungsgericht)',['Der gesamte Fall bleibt offen','Ein Bescheid ohne Rechtsbehelfsbelehrung','Ein Bescheid, der noch nicht bekannt gegeben ist'],'Umfang und Grund der Vorläufigkeit sind anzugeben.'],
 ['Welche Bescheide stehen <b>kraft Gesetzes</b> unter Vorbehalt der Nachprüfung?','Vorauszahlungsbescheide und Steueranmeldungen',['Alle Einkommensteuerbescheide','Einspruchsentscheidungen','Haftungsbescheide'],''],
 ['Was regelt die <b>Festsetzungsverjährung</b>?','Nach Ablauf der Festsetzungsfrist darf eine Steuer nicht mehr festgesetzt, aufgehoben oder geändert werden',['Wie lange gezahlte Steuern erstattet werden','Wie lange Belege aufbewahrt werden müssen','Wann Säumniszuschläge entstehen'],'Davon zu unterscheiden: die Zahlungsverjährung (5 Jahre) für festgesetzte Ansprüche.'],
 ['Wie lang ist die regelmäßige Festsetzungsfrist (z. B. Einkommensteuer)?','4 Jahre',['1 Jahr','5 Jahre','10 Jahre'],'Verbrauchsteuern 1 Jahr · leichtfertige Steuerverkürzung 5 Jahre · Steuerhinterziehung 10 Jahre.'],
 ['Was ist die <b>Anlaufhemmung</b>?','Besteht eine Erklärungspflicht, beginnt die Festsetzungsfrist erst mit Ablauf des Jahres der Abgabe – spätestens mit Ablauf des dritten Jahres nach Entstehung',['Die Frist läuft während eines Einspruchs nicht weiter','Der Bescheid wird erst nach drei Jahren wirksam','Die Frist beginnt mit Bekanntgabe des Bescheids'],'So kann man die Verjährung nicht durch späte Abgabe „abkürzen“.'],
 ['Wie lang ist die <b>Zahlungsverjährung</b>?','5 Jahre',['1 Jahr','4 Jahre','30 Jahre'],'Beginn mit Ablauf des Kalenderjahres, in dem der Anspruch erstmals fällig geworden ist.'],
],
s_einspr:[
 ['Wann ist ein Einspruch <b>zulässig</b>?','wenn er statthaft ist, Frist und Form gewahrt sind und eine Beschwer vorliegt',['wenn er begründet ist','immer','nur mit Steuerberater'],'Zulässig heißt aber nicht automatisch <b>begründet</b> – begründet ist er erst, wenn der Bescheid tatsächlich rechtswidrig ist.'],
 ['Was bedeutet <b>Beschwer</b>?','Der Einspruchsführer muss geltend machen, durch den Verwaltungsakt in seinen Rechten verletzt zu sein',['Er muss sich schriftlich beschweren','Er muss eine Gebühr zahlen','Er muss einen Anwalt beauftragen'],''],
 ['Wann ist eine Klage beim Finanzgericht möglich?','erst nach einem erfolglosen Einspruchsverfahren',['jederzeit, auch ohne Einspruch','nur innerhalb einer Woche nach Bekanntgabe','nur mit Zustimmung des Finanzamts'],''],
 ['Welcher außergerichtliche Rechtsbehelf ist gegen einen Steuerbescheid gegeben?','der Einspruch',['der Widerspruch','die Klage','die Revision'],'Erst nach dem Einspruchsverfahren ist die Klage beim Finanzgericht zulässig.'],
 ['Wie lang ist die Einspruchsfrist?','ein Monat nach Bekanntgabe',['zwei Wochen nach Bekanntgabe','ein Monat nach Aufgabe zur Post','ein Jahr nach Bekanntgabe'],'Fehlt die Rechtsbehelfsbelehrung oder ist sie falsch, gilt eine Jahresfrist.'],
 ['In welcher Form ist der Einspruch einzulegen?','schriftlich oder elektronisch (oder zur Niederschrift beim Finanzamt)',['nur mündlich am Telefon','nur per Einschreiben','nur durch einen Steuerberater'],'Eine Begründung ist nicht zwingend, aber sinnvoll. Eine falsche Bezeichnung (z. B. „Widerspruch“) schadet nicht.'],
 ['Wo ist der Einspruch einzulegen?','bei dem Finanzamt, dessen Verwaltungsakt angefochten wird',['beim Finanzgericht','beim Bundesfinanzhof','beim Finanzministerium'],''],
 ['Kostet das Einspruchsverfahren Gebühren?','Nein, es ist kostenfrei',['Ja, 10 % des Streitwerts','Ja, pauschal 50 €','Nur bei Erfolg'],'Eigene Beraterkosten trägt man aber selbst.'],
 ['Hemmt der Einspruch die Zahlungspflicht?','Nein – dafür muss man <b>Aussetzung der Vollziehung</b> beantragen',['Ja, automatisch','Nur bei Beträgen über 1.000 €','Ja, wenn der Einspruch begründet ist'],'Aussetzung der Vollziehung wird gewährt bei ernstlichen Zweifeln an der Rechtmäßigkeit oder unbilliger Härte.'],
 ['Was ist eine <b>Verböserung</b>?','Das Finanzamt ändert den Bescheid im Einspruchsverfahren zum Nachteil des Steuerpflichtigen – nur nach vorherigem Hinweis',['Der Steuerpflichtige wird beleidigt','Der Bescheid wird aufgehoben','Die Einspruchsfrist wird verkürzt'],'Nach dem Hinweis kann der Steuerpflichtige den Einspruch zurücknehmen und so die Verböserung vermeiden.'],
 ['Wie kann das Einspruchsverfahren enden?','durch Abhilfe (geänderter Bescheid), Einspruchsentscheidung oder Rücknahme des Einspruchs',['nur durch Urteil','nur durch Zahlung','nur durch Fristablauf'],'Gegen die Einspruchsentscheidung: Klage beim Finanzgericht innerhalb eines Monats.'],
 ['Wie ist die Finanzgerichtsbarkeit aufgebaut?','zweistufig: Finanzgericht (Land) und Bundesfinanzhof in München',['dreistufig wie bei Zivilgerichten','einstufig: nur Bundesfinanzhof','Finanzamt, Finanzgericht, Bundesverfassungsgericht'],'Gegen Urteile des Finanzgerichts: Revision zum BFH (wenn zugelassen).'],
 ['Was hilft, wenn die Einspruchsfrist <b>ohne Verschulden</b> versäumt wurde (z. B. plötzlicher Krankenhausaufenthalt)?','Antrag auf Wiedereinsetzung in den vorigen Stand innerhalb eines Monats nach Wegfall des Hindernisses',['Nichts – die Frist ist abgelaufen','Ein neuer Einspruch innerhalb eines Jahres','Eine Klage beim Bundesfinanzhof'],'Die versäumte Handlung (Einspruch) ist innerhalb der Antragsfrist nachzuholen.'],
 ['Wann ist ein <b>Verspätungszuschlag</b> festzusetzen?','wenn die Steuererklärung nicht oder nicht fristgerecht abgegeben wird',['wenn die Steuer zu spät gezahlt wird','wenn der Einspruch zu spät kommt','wenn das Finanzamt zu spät entscheidet'],'Bei Abgabe mehr als 14 Monate nach Ablauf des Jahres grundsätzlich automatisch: 0,25 % der festgesetzten Steuer (abzgl. Vorauszahlungen) je angefangenem Monat, mindestens 25 € je Monat.'],
 ['Wann entsteht ein <b>Säumniszuschlag</b>?','kraft Gesetzes, wenn eine Steuer nicht bis zum Fälligkeitstag gezahlt wird',['nur nach einer Mahnung','wenn die Steuererklärung zu spät kommt','nur auf Antrag des Finanzamts'],'1 % des auf 50 € abgerundeten Rückstands je angefangenem Monat. Bei Überweisung gibt es eine Schonfrist von 3 Tagen (nicht bei Bar- oder Scheckzahlung).'],
],
s_est:[
 ['Was besagt das <b>Inlandseinkunftsprinzip</b>?','Beschränkt Steuerpflichtige werden nur mit ihren inländischen Einkünften besteuert',['Alle Einkünfte weltweit werden besteuert','Nur Inländer zahlen Steuern','Inländische Einkünfte sind steuerfrei'],'Gegenstück bei unbeschränkter Steuerpflicht: Welteinkommensprinzip (mit Anwendung der DBA).'],
 ['Welche zwei Methoden kennt das OECD-Musterabkommen, um Doppelbesteuerung zu vermeiden?','Freistellungsmethode (mit Progressionsvorbehalt) und Anrechnungsmethode',['Splitting- und Grundtabelle','Abzugs- und Zuschlagsmethode','Opfer- und Äquivalenzmethode'],'Einseitig (national): Abzug der ausländischen Steuer bei den Einkünften, Pauschalierung oder Erlass.'],
 ['Was bedeutet <b>Progressionsvorbehalt</b>?','Bestimmte steuerfreie Leistungen (z. B. Krankengeld, Kurzarbeitergeld, Arbeitslosengeld) erhöhen den Steuersatz für das übrige Einkommen',['Die Progression wird abgeschafft','Der Steuersatz sinkt bei steigendem Einkommen','Steuerfreie Einnahmen werden voll besteuert'],''],
 ['Was ist die <b>kalte Progression</b>?','Steuerliche Mehrbelastung, wenn Lohnerhöhungen nur die Inflation ausgleichen, aber in einen höheren Steuersatz führen',['Steuersenkung im Winter','die Reichensteuer','Besteuerung von Heizkosten'],'Gegenmittel: regelmäßige Anhebung des Grundfreibetrags und Verschiebung der Tarifeckwerte.'],
 ['Laut Vorlesung „Politik: Wir haben die Steuersätze gesenkt“ – was steckt im System dahinter?','Der Prozentsatz wurde gesenkt, aber die Bemessungsgrundlage verbreitert (z. B. geringere Abschreibungen)',['Die Steuerlast sinkt für alle','Die Bemessungsgrundlage wurde verkleinert','Es gibt keine Progression mehr'],''],
 ['Sind die <b>sonstigen Einkünfte</b> ein Sammelposten für alle übrigen Einnahmen?','Nein – die Aufzählung ist abschließend (kein Sammelposten)',['Ja, alles Übrige fällt darunter','Ja, aber nur über 1.000 €','Nur für Rentner'],'Darunter z. B. Renten, private Veräußerungsgeschäfte, Unterhaltsleistungen, Abgeordnetenbezüge.'],
 ['Wer ist <b>unbeschränkt</b> einkommensteuerpflichtig?','natürliche Personen mit Wohnsitz oder gewöhnlichem Aufenthalt im Inland',['alle deutschen Staatsangehörigen weltweit','alle Kapitalgesellschaften','nur Arbeitnehmer'],'Sie versteuern ihr <b>Welteinkommen</b> (Welteinkommensprinzip) – Doppelbesteuerungsabkommen können das einschränken.'],
 ['Wer ist <b>beschränkt</b> einkommensteuerpflichtig?','natürliche Personen ohne Wohnsitz und gewöhnlichen Aufenthalt im Inland, die inländische Einkünfte erzielen',['Kinder unter 18 Jahren','Personen mit geringem Einkommen','Rentner'],'Besteuert werden nur die inländischen Einkünfte.'],
 ['Was ist der Veranlagungszeitraum der Einkommensteuer?','das Kalenderjahr',['der Monat','das Wirtschaftsjahr des Arbeitgebers','das Lebensjahr'],'Die Einkommensteuer ist eine Jahressteuer; sie entsteht mit Ablauf des Kalenderjahres.'],
 ['Welche Einkunftsarten sind <b>Gewinneinkünfte</b>?','Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit',['nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung','alle sieben Einkunftsarten','nur Gewerbebetrieb'],'Einkünfte = <b>Gewinn</b> (Betriebsvermögensvergleich oder Einnahmen-Überschuss-Rechnung).'],
 ['Wie ermitteln sich die Einkünfte bei den <b>Überschusseinkunftsarten</b>?','Einnahmen minus Werbungskosten',['Betriebseinnahmen minus Betriebsausgaben','Umsatz minus Umsatzsteuer','Einnahmen minus Sonderausgaben'],'Überschusseinkünfte: nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte.'],
 ['Was sind <b>Werbungskosten</b>?','Aufwendungen zur Erwerbung, Sicherung und Erhaltung der Einnahmen (bei Überschusseinkünften)',['Kosten für Werbung eines Unternehmens','Private Lebenshaltungskosten','Spenden'],'Bei Gewinneinkünften heißen die entsprechenden Aufwendungen <b>Betriebsausgaben</b>.'],
 ['Was ist der Unterschied zwischen <b>Einnahmen</b> und <b>Einkünften</b>?','Einnahmen sind die zugeflossenen Güter in Geld oder Geldeswert; Einkünfte sind Einnahmen nach Abzug der Werbungskosten bzw. der Gewinn',['Es gibt keinen Unterschied','Einkünfte sind immer höher als Einnahmen','Einnahmen sind nur Bargeld'],'Einkünfte → Summe der Einkünfte → Gesamtbetrag der Einkünfte → Einkommen → zu versteuerndes Einkommen.'],
 ['Was zieht man vom Gesamtbetrag der Einkünfte ab, um das <b>Einkommen</b> zu erhalten?','Sonderausgaben und außergewöhnliche Belastungen (und Verlustabzug)',['Werbungskosten','Kinderfreibetrag','Steuerermäßigungen'],''],
 ['Was sind <b>Sonderausgaben</b>?','Bestimmte private Aufwendungen, die der Gesetzgeber zum Abzug zulässt, z. B. Vorsorgeaufwendungen, Kirchensteuer, Spenden',['Ausgaben für den Betrieb','Werbungskosten über 1.000 €','Ausgaben für Sonderangebote'],'Außergewöhnliche Belastungen: zwangsläufige, außergewöhnliche Aufwendungen (z. B. Krankheitskosten).'],
 ['Was ist das <b>Zufluss-/Abflussprinzip</b>?','Einnahmen werden im Jahr des Zuflusses, Ausgaben im Jahr der Zahlung erfasst',['Einnahmen werden im Jahr der Rechnungsstellung erfasst','Alle Zahlungen werden auf 10 Jahre verteilt','Nur Bargeld zählt'],'Gilt bei Überschusseinkünften und der Einnahmen-Überschuss-Rechnung. Ausnahme: regelmäßig wiederkehrende Zahlungen kurz um den Jahreswechsel (10 Tage).'],
 ['Was ist der <b>Grundfreibetrag</b>?','Der Teil des zu versteuernden Einkommens, der steuerfrei bleibt – sichert das Existenzminimum',['Ein Freibetrag nur für Grundstückseigentümer','Der Betrag, ab dem 42 % gelten','Der Werbungskostenpauschbetrag'],'Darüber steigt der Steuersatz progressiv vom Eingangssteuersatz (14 %) bis zum Spitzensteuersatz (42 %, „Reichensteuer“ 45 %).'],
 ['Was ist der <b>Grenzsteuersatz</b>?','Der Steuersatz, mit dem der nächste zusätzlich verdiente Euro belastet wird',['Die Steuer geteilt durch das zu versteuernde Einkommen','Der Höchststeuersatz von 45 %','Der Steuersatz an der Landesgrenze'],'Der <b>Durchschnittssteuersatz</b> = Steuer ÷ zu versteuerndes Einkommen; er ist bei progressivem Tarif immer kleiner als der Grenzsteuersatz.'],
 ['Welche Erhebungsformen der Einkommensteuer gibt es neben der Veranlagung?','Lohnsteuer (vom Arbeitgeber einbehalten) und Kapitalertragsteuer (von der Bank einbehalten)',['Umsatzsteuer und Gewerbesteuer','Grundsteuer und Hundesteuer','Es gibt nur die Veranlagung'],'Die Kapitalertragsteuer hat für private Kapitalerträge meist abgeltende Wirkung (Abgeltungsteuer 25 %).'],
 ['Wie viele Einkunftsarten kennt das Einkommensteuerrecht?','sieben',['drei','fünf','zehn'],'Einkünfte, die unter keine der sieben Einkunftsarten fallen (z. B. Lottogewinn), sind nicht steuerbar.'],
 ['Ist ein Lottogewinn einkommensteuerpflichtig?','Nein – er fällt unter keine der sieben Einkunftsarten (nicht steuerbar)',['Ja, als sonstige Einkünfte','Ja, als Einkünfte aus Kapitalvermögen','Ja, aber nur über 10.000 €'],'Zinsen aus dem angelegten Gewinn sind dagegen Einkünfte aus Kapitalvermögen.'],
],
s_gew:[
 ['Wie ermittelt man den Ausgangswert der Gewerbesteuer beim Einzelunternehmer?','Gewinn nach Einkommensteuerrecht (bei der GmbH nach Körperschaftsteuerrecht)',['Umsatzerlöse','Handelsrechtlicher Jahresüberschuss ohne Korrekturen','Personalaufwand'],'Schema: Gewinn + Hinzurechnungen − Kürzungen = Gewerbeertrag → abrunden auf 100 € → − Freibetrag → × Messzahl 3,5 % = Messbetrag → × Hebesatz = Gewerbesteuer.'],
 ['Warum wird die <b>Gewerbesteuer-Vorauszahlung</b> dem Jahresüberschuss wieder hinzugerechnet?','Weil die Gewerbesteuer seit 2008 keine abzugsfähige Betriebsausgabe mehr ist',['Weil sie zu hoch war','Weil sie erstattet wird','Weil sie eine Sonderausgabe ist'],'Dafür wird sie bei Personenunternehmen auf die Einkommensteuer angerechnet (4-facher Messbetrag).'],
 ['Wie viel der <b>Bewirtungsaufwendungen</b> ist steuerlich nicht abzugsfähig?','30 %',['100 %','70 %','0 %'],'Beispiel Jimmi Schuh: 30 % von 1.800 € = 540 € werden dem Gewinn hinzugerechnet.'],
 ['Mit welchem Anteil werden <b>Zinsen</b> (Entgelte für Schulden) hinzugerechnet?','100 %',['50 %','25 %','20 %'],'Miete/Pacht unbewegliche Wirtschaftsgüter 50 % · Miete/Leasing bewegliche Wirtschaftsgüter 20 % · Lizenzen (Software) 25 %.'],
 ['Mit welchem Anteil wird die <b>Ladenmiete</b> (unbewegliches Wirtschaftsgut) hinzugerechnet?','50 %',['100 %','20 %','25 %'],''],
 ['Mit welchem Anteil wird das <b>PKW-Leasing</b> (bewegliches Wirtschaftsgut) hinzugerechnet?','20 %',['50 %','100 %','25 %'],''],
 ['Mit welchem Anteil werden <b>Softwarekosten</b> (Lizenzen) hinzugerechnet?','25 %',['20 %','50 %','100 %'],''],
 ['Wie geht es weiter, wenn die Summe der Finanzierungsanteile ermittelt ist?','Freibetrag 200.000 € abziehen, davon ¼ hinzurechnen',['Summe voll hinzurechnen','Davon 3,5 % hinzurechnen','Freibetrag 24.500 € abziehen, davon ½ hinzurechnen'],'Jimmi Schuh: 217.800 − 200.000 = 17.800 → ¼ = 4.450 €.'],
 ['Wer bekommt den <b>Freibetrag von 24.500 €</b> beim Gewerbeertrag?','nur Personenunternehmen (Einzelunternehmer, Personengesellschaften)',['nur Kapitalgesellschaften','alle Gewerbebetriebe','niemand mehr seit 2008'],'Deshalb ist die Gewerbesteuer der GmbH (Aufgabe 6) bei gleichem Gewerbeertrag höher.'],
 ['Auf welchen Betrag wird der Gewerbeertrag gerundet?','auf volle 100 € abgerundet',['auf volle Euro aufgerundet','auf volle 1.000 € abgerundet','gar nicht'],''],
 ['Wie hoch ist die <b>Steuermesszahl</b>?','3,5 %',['15 %','5 %','1 %'],'Gewerbeertrag (nach Freibetrag) × 3,5 % = Gewerbesteuermessbetrag.'],
 ['Wie wird der Messbetrag auf mehrere Gemeinden verteilt?','durch Zerlegung – in der Regel nach dem Verhältnis der Arbeitslöhne (Lohnquote)',['nach der Einwohnerzahl','zu gleichen Teilen immer','nach dem Umsatz'],'Jede Gemeinde wendet dann ihren eigenen Hebesatz auf ihren Anteil an.'],
 ['Was ist der Unterschied zwischen Gewerbesteuer-<b>Belastung</b> und -<b>Schuld</b>?','Belastung = gesamte Gewerbesteuer des Jahres · Schuld (Rückstellung) = Belastung minus bereits gezahlte Vorauszahlungen',['Es gibt keinen Unterschied','Schuld = Belastung plus Vorauszahlungen','Belastung = Messbetrag'],'Jimmi Schuh: Belastung 27.974,10 € − Vorauszahlung 13.800 € = Schuld 14.174,10 €.'],
 ['Wie wirkt die Gewerbesteuer beim Einzelunternehmer auf die Einkommensteuer?','Sie wird pauschal mit dem 4-fachen Messbetrag auf die Einkommensteuer angerechnet (höchstens die tatsächliche Gewerbesteuer)',['Sie wird als Betriebsausgabe abgezogen','Gar nicht','Sie wird verdoppelt'],'Bis 2008 war sie Betriebsausgabe (Zirkulationsproblem); danach Faktor 1,8 → 3,8, seit 2020 4,0.'],
 ['Ändert die Gewerbesteuer-Rückstellung den steuerlichen Gewinn?','Nein – sie mindert den handelsrechtlichen Jahresüberschuss, der steuerliche Gewinn bleibt unverändert',['Ja, sie mindert ihn','Ja, sie erhöht ihn','Nur bei der GmbH'],'Jimmi Schuh: neuer HR-Jahresüberschuss 199.225,90 €, steuerlicher Gewinn weiter 227.740 €.'],
],
});
for(const k of ['s_abg','s_eint','s_recht','s_verw','s_frist','s_besch','s_einspr','s_est','s_gew'])G['q_'+k]=()=>mcq(k);

// Aufgaben 5 (Einzelunternehmen, Folie 80/87/88) und 6 (GmbH, Folie 81/89–91): gleiche Struktur, neue Zahlen bei jedem Aufruf
function gewFall(gmbh){
 const k=x=>Math.round(x/1000)*1000,U=k(ri(1900,2800)*1000),Mat=k(U*ri(42,50)/100),Pers=k(ri(380,480)*1000),Afa=ri(3,6)*10000,Zins=ri(1,4)*10000,Bew=ri(10,30)*100,Miete=ri(32,42)*10000,Leas=ri(15,30)*1000,Soft=ri(8,16)*1000,VZ=ri(80,180)*100,Sonst=ri(9,14)*10000,
  hA=ri(38,48)*10,hB=ri(31,37)*10,qA=pick([50,50,60,40,70]),r2=x=>Math.round(x*100)/100,FB=gmbh?0:24500;
 const JU=U-Mat-Pers-Afa-Zins-Bew-Miete-Leas-Soft-VZ-Sonst,G=JU+VZ+Bew*0.3,fin=Zins+Miete*0.5+Leas*0.2+Soft*0.25,HZ=Math.max(0,fin-200000)/4,GE=G+HZ,GEr=Math.floor(GE/100)*100,MB=r2((GEr-FB)*0.035),
  mA=r2(MB*qA/100),mB=r2(MB-mA),stA=r2(mA*hA/100),stB=r2(mB*hB/100),ST=r2(stA+stB),SCH=r2(ST-VZ),
  KST=r2(G*0.15),JU2=r2(JU-SCH-KST),NET=r2(JU2*0.75),ABG=r2(JU2*0.25),VOR=JU+VZ,Q=r2((ST+KST+ABG)/VOR*100);
 if(JU<=0)return gewFall(gmbh);   // Verlustjahr ergibt keine sinnvolle Aufgabe (Steuerquote wäre unendlich/negativ) → neue Zahlen
 const z=x=>de(x,0),c=x=>de(x,2),T=[['Umsatzerlöse',U],['Materialaufwand',Mat],['Personalaufwand',Pers],['Abschreibungen',Afa],['Zinsaufwand',Zins],['Bewirtungsaufwand',Bew],['Ladenmiete',Miete],['PKW-Leasing',Leas],['Softwarekosten',Soft],['Gewerbesteuer-VZ',VZ],['sonstiger Aufwand',Sonst]];
 const q=`<b>${gmbh?'Aufgabe 6 – GmbH':'Aufgabe 5 – Einzelunternehmen'}</b>: ${gmbh?'Ermitteln Sie Gewerbe- und Körperschaftsteuer, die maximale Nettodividende (Vollausschüttung, Abgeltungsteuer 25 %, Sparer-Pauschbetrag verbraucht, ohne Soli/KiSt) und die Steuerquote.':'Ermitteln Sie die Gewerbesteuerbelastung des Schuhhändlers.'}<div style="overflow-x:auto"><table class="h">${T.map(([a,b])=>`<tr><td>${a}</td><td style="text-align:right">${z(b)} €</td></tr>`).join('')}</table></div>Hebesatz Gemeinde A ${hA} %, Gemeinde B ${hB} %. Lohnquote A ${qA} % / B ${100-qA} %. Kürzungen keine.${gmbh?' Bisher keine KSt-Vorauszahlung.':''}`;
 const sol=`1. HR-Jahresüberschuss (vorläufig) = ${z(U)} − Aufwand = <b>${z(JU)} €</b><br>2. ${gmbh?'Körperschaft':'Einkommen'}steuerlicher Gewinn = ${z(JU)} + GewSt-VZ ${z(VZ)} (nicht abzugsfähig) + 30 % Bewirtung ${c(Bew*0.3)} = <b>${c(G)} €</b><br>3. Hinzurechnungen: Zinsen ${z(Zins)} (100 %) + Miete ${c(Miete*0.5)} (50 %) + Leasing ${c(Leas*0.2)} (20 %) + Lizenzen ${c(Soft*0.25)} (25 %) = ${c(fin)}${fin>200000?` − 200.000 = ${c(fin-200000)} → ¼ = <b>${c(HZ)} €</b>`:' ≤ 200.000 → <b>0 €</b>'}<br>4. Gewerbeertrag = ${c(G)} + ${c(HZ)} = <b>${c(GE)} €</b> → abgerundet ${z(GEr)}${gmbh?' – <b>kein</b> Freibetrag (Kapitalgesellschaft)':` − Freibetrag 24.500 = ${z(GEr-FB)}`}<br>5. Messbetrag = ${z(GEr-FB)} × 3,5 % = <b>${c(MB)} €</b><br>6. Zerlegung nach Lohnquote: A ${qA} % = ${c(mA)} × ${hA} % = ${c(stA)} € · B ${100-qA} % = ${c(mB)} × ${hB} % = ${c(stB)} €<br>7. GewSt-Belastung = <b>${c(ST)} €</b> · Schuld = ${c(ST)} − VZ ${z(VZ)} = <b>${c(SCH)} €</b>`
  +(gmbh?`<br>8. KSt = 15 % × ${c(G)} = <b>${c(KST)} €</b> (= Schuld, keine Vorauszahlung)<br>9. Endgültiger JÜ = ${z(JU)} − ${c(SCH)} − ${c(KST)} = ${c(JU2)} € = maximale Dividende → Abgeltungsteuer 25 % = ${c(ABG)} € → Nettodividende <b>${c(NET)} €</b><br>10. Steuerquote = (GewSt ${c(ST)} + KSt ${c(KST)} + ESt ${c(ABG)}) ÷ Gewinn vor Steuern ${z(VOR)} (JÜ + GewSt-VZ) = <b>${de(Q,2)} %</b>`
  :`<br><span class="mut">Der neue HR-Jahresüberschuss sinkt um die Rückstellung (${c(JU-SCH)} €), der steuerliche Gewinn bleibt unverändert. Bei der ESt wird die GewSt angerechnet (4-facher Messbetrag).</span>`);
 const F=gmbh?[{l:'\\text{Gewerbeertrag}',a:GE,tol:1},{l:'\\text{Messbetrag}',a:MB,tol:0.6},{l:'\\text{GewSt-Belastung}',a:ST,tol:1},{l:'\\text{KSt}',a:KST,tol:1},{l:'\\text{Nettodividende}',a:NET,tol:2},{l:'\\text{Steuerquote in }\\%',a:Q,tol:0.06}]
  :[{l:'\\text{steuerl. Gewinn}',a:G,tol:1},{l:'\\text{Hinzurechnung}',a:HZ,tol:1},{l:'\\text{Gewerbeertrag}',a:GE,tol:1},{l:'\\text{Messbetrag}',a:MB,tol:0.6},{l:'\\text{GewSt-Belastung}',a:ST,tol:1},{l:'\\text{GewSt-Schuld}',a:SCH,tol:1}];
 return{q,fields:F,sol};
}

Object.assign(G,{
sAbg(){return cls(ABGABEN,it=>`Welche Art öffentlicher Abgabe ist <b>${it}</b>?`,k=>({Steuer:'<b>Steuer</b>: keine Gegenleistung – wird allen auferlegt, bei denen der Tatbestand zutrifft.',Gebühr:'<b>Gebühr</b>: Gegenleistung für eine konkret in Anspruch genommene Leistung der Verwaltung.',Beitrag:'<b>Beitrag</b>: schon die <b>Möglichkeit</b> der Inanspruchnahme genügt.',Sonderabgabe:'<b>Sonderabgabe</b>: eine bestimmte Gruppe zahlt für einen Zweck, der dieser Gruppe zugutekommt.'})[k])},
sNeben(){return cls(NEBEN,it=>`Ist <b>${it}</b> eine Steuer oder eine steuerliche Nebenleistung?`,()=>'Steuerliche Nebenleistungen: Verzögerungsgelder, Verspätungszuschläge, Zuschläge, Zinsen, Säumniszuschläge, Zwangsgelder, Kosten. Solidaritätszuschlag und Kirchensteuer sind (Zuschlag-)Steuern, die Lohnsteuer ist eine Erhebungsform der Einkommensteuer.')},
sSteuer(){let s,d;do{s=pick(STEUERN);d=pick(ST_DIM)}while(s[d[0]]===null);
 const r=s[d[0]],w=d[2].filter(x=>x!==r);
 return mc(d[1].replace('%',s[0]),r,w,`<b>${s[0]}</b>: ${[s[1],s[2]&&s[2]+'e Steuer',s[3],s[4]].filter(Boolean).join(' · ')}`)},
sZust(){return cls(ZUST,it=>`Wer ist zuständig für: <b>${it}</b>?`,k=>({'Wohnsitzfinanzamt':'Einkommensteuer natürlicher Personen → Finanzamt am Wohnsitz.','Geschäftsleitungsfinanzamt':'Körperschaftsteuer → Finanzamt am Ort der Geschäftsleitung.','Betriebsstättenfinanzamt':'Gewerbesteuermessbetrag und Gewinnfeststellung gewerblicher Personengesellschaften → Finanzamt, in dessen Bezirk der Betrieb (die Geschäftsleitung) liegt.','Lagefinanzamt':'Grundbesitz (Grundsteuerwert, Grundsteuermessbetrag) → Finanzamt, in dessen Bezirk das Grundstück liegt.','Hauptzollamt (Zollverwaltung)':'Zölle, Verbrauchsteuern des Bundes und Kfz-Steuer → Zollverwaltung (Hauptzollamt).','Gemeinde':'Realsteuern: Finanzamt setzt den Messbetrag fest, die Gemeinde wendet den Hebesatz an und erhebt. Örtliche Aufwandsteuern (Hundesteuer) erhebt die Gemeinde selbst.'})[k])},
sVerw(){return Math.random()<.5?cls(VWD,it=>`Ist <b>${it}</b> eine Bundes- oder Landesfinanzbehörde?`,()=>'Bund: BMF → Generalzolldirektion (+ Bundeszentralamt für Steuern) → Hauptzollämter · Länder: Finanzministerium → OFD/Landesamt für Steuern → Finanzämter.')
 :cls(VWS,it=>`Auf welcher Stufe der Finanzverwaltung steht <b>${it}</b>?`,()=>'Oberste Behörden: BMF und Landesfinanzministerien · Mittelbehörden: Generalzolldirektion, OFD/Landesamt · örtliche Behörden: Hauptzollämter, Finanzämter.')},
sBekannt(){let post;do{post=new Date(ri(2026,2027),ri(0,11),ri(1,28))}while(frei(post));
 const roh=addD(post,4),[bek,st]=werktag(roh);
 const w=falsche(bek,[addD(post,3),roh,addD(post,1),werktag(addD(post,3))[0],addD(bek,1),addD(post,7)]);
 return mc(`Das Finanzamt gibt einen Steuerbescheid am <b>${dfmt(post)}</b> zur Post. Wann gilt er als bekannt gegeben? (Feiertage Baden-Württemberg)`,dfmt(bek),w,
  `Aufgabe zur Post ${dfmt(post)} + 4 Tage = ${dfmt(roh)}${st.length?`<br>${st.join(', ')} → Verschiebung auf den nächsten Werktag`:''}<br>Bekanntgabe: <b>${dfmt(bek)}</b>`)},
sEinspr(){let post;do{post=new Date(ri(2026,2027),ri(0,11),ri(1,28))}while(frei(post));
 const [bek,st1]=werktag(addD(post,4)),roh=plusMonat(bek),[ende,st2]=werktag(roh),kurz=roh.getDate()!==bek.getDate();
 const w=falsche(ende,[roh,werktag(plusMonat(addD(post,4)))[0],werktag(plusMonat(post))[0],werktag(addD(bek,30))[0],werktag(plusMonat(addD(post,3)))[0],addD(ende,1)]);
 return mc(`Ein Steuerbescheid wird am <b>${dfmt(post)}</b> zur Post gegeben. Wann endet die Einspruchsfrist? (Feiertage Baden-Württemberg)`,dfmt(ende),w,
  `1. Bekanntgabe: ${dfmt(post)} + 4 Tage = ${dfmt(addD(post,4))}${st1.length?` → ${st1.join(', ')} → <b>${dfmt(bek)}</b>`:''}<br>2. Frist: ein Monat ab Bekanntgabe → ${dfmt(roh)}${kurz?' (Folgemonat hat keinen '+bek.getDate()+'. → letzter Tag des Monats)':''}<br>${st2.length?`3. ${st2.join(', ')} → nächster Werktag<br>`:''}Fristende: <b>${dfmt(ende)}</b> (24 Uhr)`)},
sFestsetz(){const y=ri(2018,2024),art=pick([['Regelfall',4],['Regelfall',4],['leichtfertige Steuerverkürzung',5],['Steuerhinterziehung',10]]),abg=pick([y+1,y+1,y+2,y+3,y+5,null]);
 const start=abg===null?y+3:Math.min(abg,y+3),r=start+art[1];
 const w=[...new Set([y+art[1],y+1+art[1],(abg||y+3)+art[1]+1,start+4+(art[1]===4?1:0),r-1,r+1].filter(x=>x!==r))].slice(0,3).map(x=>'31.12.'+x);
 return mc(`Einkommensteuer <b>${y}</b> (${art[0]}). Die Erklärung wurde ${abg===null?'<b>nie</b> abgegeben':`im Jahr <b>${abg}</b> abgegeben`}. Mit Ablauf welchen Tages endet die Festsetzungsfrist?`,'31.12.'+r,w,
  `Steuer entsteht mit Ablauf von ${y}. Erklärungspflicht → Anlaufhemmung: Beginn mit Ablauf des Jahres der Abgabe, spätestens mit Ablauf des dritten Jahres nach Entstehung (${y+3}).<br>Beginn: Ablauf ${start}${abg!==null&&abg>y+3?' (Abgabe erst '+abg+' → Höchstgrenze '+(y+3)+')':''}${abg===null?' (keine Abgabe → Höchstgrenze)':''}<br>Frist: ${art[1]} Jahre (${art[0]}) → Ende mit Ablauf des <b>31.12.${r}</b>`)},
sBegr(){return cls(BEGR,it=>`Grundlegende Begrifflichkeiten: Wozu gehört <b>${it}</b>?`,()=>'Steuersubjekt = wer · Steuerobjekt = was · Steuertarif = wie hoch · Steuerentstehung = wie/wann entrichtet.')},
sRq(){return cls(RQ,it=>`Rechtsquellen des Steuerrechts: Wohin gehört <b>${it}</b>?`)},
sSubj(){const [f,r,e]=pick(SUBJF);return mc(`Steuersubjekt: <b>${f}</b>. Wie ist die Einkommensteuerpflicht?`,r,['unbeschränkt einkommensteuerpflichtig','beschränkt einkommensteuerpflichtig','nicht einkommensteuerpflichtig (Körperschaftsteuer)','nicht einkommensteuerpflichtig (kein Einkommen)'].filter(x=>x!==r).slice(0,3),e+'<br>Unbeschränkt: Wohnsitz <b>oder</b> gewöhnlicher Aufenthalt im Inland → Welteinkommen · Beschränkt: <b>weder</b> noch, aber inländische Einkünfte.')},
sVerj(){const am=new Date(2026,ri(0,10),ri(1,28)),art=pick([['Eine Steuerstraftat liegt nicht vor.',4],['Eine Steuerstraftat liegt nicht vor.',4],['Es liegt eine leichtfertige Steuerverkürzung vor.',5],['Es liegt eine Steuerhinterziehung vor.',10]]),y=ri(2012,2024),ende=y+1+art[1],ok=ende>=2026;
 const r=ok?`Ja – die Festsetzungsfrist läuft bis 31.12.${ende}`:`Nein – Festsetzungsverjährung am 31.12.${ende} eingetreten, Einspruch einlegen`;
 const J=x=>`Ja – die Festsetzungsfrist läuft bis 31.12.${x}`,N=x=>`Nein – Festsetzungsverjährung am 31.12.${x} eingetreten, Einspruch einlegen`,w=[...new Set([ok?N(ende-1):J(ende+1),ok?N(y+4+(art[1]===4?-1:0)):J(Math.max(2026,ende+5)),ok?N(y+3):J(y+10+(art[1]===10?1:0)),'Ja – ein Steuerbescheid kann jederzeit geändert werden'])].filter(x=>x!==r).slice(0,3);
 return mc(`Ein Unternehmer erhält am <b>${dfmt(am)}</b> nach einer Betriebsprüfung einen geänderten Einkommensteuerbescheid für <b>${y}</b> (Nachzahlung). Er gibt seine Erklärung immer im Folgejahr ab. ${art[0]} Durfte das Finanzamt den Bescheid noch ändern?`,r,w,
  `Entstehung mit Ablauf ${y} · Abgabe ${y+1} → Fristbeginn mit Ablauf ${y+1} · ${art[1]} Jahre → Ende 31.12.${ende}.<br>${ok?'Bescheid im Jahr 2026 liegt innerhalb der Frist → Änderung zulässig. Prüfen: Einspruch binnen 1 Monat, ggf. Aussetzung der Vollziehung beantragen.':'Bescheid kam erst 2026 → <b>verjährt</b>, der Bescheid ist rechtswidrig → <b>Einspruch</b> innerhalb eines Monats und Aussetzung der Vollziehung beantragen.'}<br><span class="mut">Wie Folie 18 (Fall Claus Fröhlich), ohne Sonderregeln zur Ablaufhemmung.</span>`)},
sGew(){return gewFall(false)},
sGmbH(){return gewFall(true)},
sGewEst(){
 // Folie 80: „Einkommensteuersatz fiktiv 35 %“ → Anrechnung der Gewerbesteuer (4-facher Messbetrag, max. tatsächliche GewSt)
 const G=ri(150,320)*1000+ri(0,9)*10,MB=Math.round((Math.floor(G/100)*100-24500)*0.035*100)/100,hA=ri(32,48)*10,ST=Math.round(MB*hA)/100,anr=Math.min(4*MB,ST),E=Math.round(G*0.35*100)/100,R=Math.round((E-anr)*100)/100;
 return{q:`Einzelunternehmer, steuerlicher Gewinn = Gewerbeertrag = <b>${de(G,0)} €</b> (keine Hinzurechnungen), eine Gemeinde mit Hebesatz <b>${hA} %</b>. Einkommensteuersatz fiktiv <b>35 %</b> (ohne Soli, ohne Kirche). Wie hoch sind Gewerbesteuer, Anrechnungsbetrag und Einkommensteuer nach Anrechnung?`,
  fields:[{l:'\\text{GewSt}',a:ST,tol:1},{l:'\\text{Anrechnung}',a:anr,tol:1},{l:'\\text{ESt}',a:R,tol:1}],
  sol:`Messbetrag = (${de(Math.floor(G/100)*100,0)} − 24.500) × 3,5 % = ${de(MB,2)} € → GewSt = × ${hA} % = <b>${de(ST,2)} €</b><br>Anrechnung = 4 × Messbetrag = ${de(4*MB,2)} €, höchstens die tatsächliche GewSt → <b>${de(anr,2)} €</b><br>ESt = 35 % × ${de(G,0)} = ${de(E,2)} − ${de(anr,2)} = <b>${de(R,2)} €</b><br>Gesamtbelastung ${de(ST+R,2)} € = ${de((ST+R)/G*100,2)} %${hA<=400?' → bis 400 % Hebesatz wird die GewSt praktisch voll angerechnet.':' → über 400 % Hebesatz bleibt ein Teil der GewSt als Mehrbelastung.'}<br><span class="mut">Eigene Herleitung nach Folie 78 (Anrechnung mit dem 4-fachen Messbetrag), keine Lösungsfolie vorhanden.</span>`}},
sEkart(){return cls(EKART,it=>`Zu welcher Einkunftsart gehört: <b>${it}</b>?`,k=>`Einkunftsart: <b>${k}</b> – ${GEWINN.includes(k)?'Gewinneinkunftsart (Einkünfte = Gewinn)':'Überschusseinkunftsart (Einkünfte = Einnahmen − Werbungskosten)'}.`)},
sGewinn(){const k=pick(Object.keys(EKART)),g=GEWINN.includes(k);
 return mc(`Die Einkünfte aus <b>${k}</b> sind …`,g?'Gewinn (Gewinneinkunftsart)':'Überschuss der Einnahmen über die Werbungskosten (Überschusseinkunftsart)',[g?'Überschuss der Einnahmen über die Werbungskosten (Überschusseinkunftsart)':'Gewinn (Gewinneinkunftsart)','Umsatz abzüglich Umsatzsteuer','Einnahmen abzüglich Sonderausgaben'],
  'Gewinneinkünfte: Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit · Überschusseinkünfte: nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte.')},
sSchema(){const i=ri(0,EST_SEQ.length-2);
 if(Math.random()<.5)return mc(`Einkommensteuer-Schema: Welche Größe folgt auf <b>${EST_SEQ[i]}</b>?`,EST_SEQ[i+1],shuffle(EST_SEQ.filter((_,j)=>j!==i&&j!==i+1)).slice(0,3),EST_SEQ.map((x,j)=>j===i+1?`<b>${x}</b>`:x).join(' → '));
 return mc(`Einkommensteuer-Schema: Was führt von <b>${EST_SEQ[i]}</b> zu <b>${EST_SEQ[i+1]}</b>?`,EST_ABZ[i],shuffle(EST_ABZ.filter((_,j)=>j!==i)).slice(0,3),EST_SEQ.map((x,j)=>x+(j<EST_ABZ.length?` <span class="mut">(${j===i?'<b>'+EST_ABZ[j]+'</b>':EST_ABZ[j]})</span>`:'')).join(' → '))},
});

const STEUER_TOPICS=[
 {id:'s_abg',emo:'🏛️',name:'Öffentliche Abgaben & Steuerbegriff',gens:['sAbg','sAbg','q_s_abg','q_s_abg','q_s_abg'],theory:`
<h3>1.1 Historische Entwicklung</h3>Früher Naturalabgaben (Zehntscheuer) oder Dienstleistungen (Kriegsdienst), heute nur Geld. Kopfsteuer → Klassensteuer → Einkommensteuer. Steuern = wichtigste Einnahmequelle des Staates (daneben Bundesbankgewinn, Unternehmen, Zinsen, Privatisierung, Verschuldung).
<h3>1.2 System der öffentlichen Abgaben</h3><div style="overflow-x:auto;font-size:.9em"><table class="h"><tr><td><b>Abgabe</b></td><td><b>Gegenleistung</b></td><td><b>Theorie</b></td><td><b>Beispiele</b></td></tr>
<tr><td><b>Steuern</b></td><td>ohne</td><td>Opfertheorie (Staatszweck)</td><td>ESt, USt, Hundesteuer, Zölle</td></tr>
<tr><td><b>Gebühren</b></td><td>mit Gegenleistung</td><td>Äquivalenztheorie</td><td>Reisepass, Baugenehmigung, Müllabfuhr, LKW-Maut</td></tr>
<tr><td><b>Beiträge</b></td><td>partielle Gegenleistung (Möglichkeit der Nutzung)</td><td>Äquivalenztheorie</td><td>Erschließungsbeitrag, Kurbeitrag, IHK, Sozialversicherung</td></tr>
<tr><td><b>Sonderabgaben</b></td><td>ohne (zweckgebunden, gruppennützig)</td><td>Opfertheorie</td><td>Schwerbehinderten-Ausgleichsabgabe</td></tr></table></div>
<h3>1.3 Definition der Steuer</h3>Vier Merkmale: <b>Geldleistungen</b> (Einnahmeerzielung kann Nebenzweck sein) · <b>nicht Gegenleistung</b> für eine besondere Leistung · vom öffentlich-rechtlichen Gemeinwesen <b>allen auferlegt</b> · bei denen der <b>Tatbestand</b> zutrifft, an den das Gesetz die Leistungspflicht knüpft.`},
 {id:'s_eint',emo:'🗂️',name:'Einteilung der Steuern & Grundbegriffe',gens:['sSteuer','sSteuer','sSteuer','sBegr','sNeben','q_s_eint','q_s_eint'],theory:`
<h3>1.4.1 Einteilung nach …</h3><b>Empfänger:</b> Gemeinschaftsteuern (vertikaler Finanzausgleich: ESt Bund 42,5 · Land 42,5 · Gemeinde 15 %; KSt 50 : 50; USt) · Bundessteuern (Energie, Strom, Tabak, Kaffee, Alkohol, Versicherung, Kfz, Soli) · Landessteuern (Erbschaft/Schenkung, Grunderwerb, Bier) · Gemeindesteuern (Gewerbe, Grund, Hunde, Zweitwohnung).<br><b>Gegenstand:</b> Besitzsteuern (Einkommen, Ertrag: ESt, KSt, GewSt) · Verkehrsteuern (Rechtsvorgänge: Grunderwerb, Versicherung, Kfz) · Verbrauchsteuern (Energie, Tabak, Kaffee, Bier) · Substanzsteuern (Vermögen).<br><b>Wirtschaftlicher Träger:</b> direkt (Schuldner = Träger: ESt, KSt) · indirekt (Überwälzung: USt, Verbrauchsteuern).<br>„Mehr Netto vom Brutto“ = Verschiebung von direkten zu indirekten Steuern.<br><b>Personen-/Realsteuern:</b> Realsteuern = Gewerbe- und Grundsteuer.
<h3>1.4.2 Grundbegriffe</h3><b>Steuersubjekt</b> – wer? (natürliche/juristische Person, PersGes) · <b>Steuerobjekt</b> – was? (Einkommen, Gewerbeertrag, Umsatz, Transaktion, Vermögensübertrag) · <b>Steuertarif</b> – wie hoch? (einheitlich, gesplittet, ermäßigt, progressiv) · <b>Steuerentstehung</b> – wie entrichtet? (jährlich, vierteljährlich, monatlich, je Transaktion, Vorauszahlung).
<h3>1.4.3 Steuerliche Nebenleistungen</h3>Verspätungszuschlag (Erklärung zu spät) · Säumniszuschlag (Zahlung zu spät) · Zwangsgeld · Zinsen. Sie sind <b>keine</b> Steuern.`},
 {id:'s_recht',emo:'📚',name:'Rechtsquellen & wirtschaftliche Betrachtung',gens:['sRq','sRq','q_s_recht','q_s_recht','q_s_recht'],theory:`
<h3>1.5 Rechtsquellen</h3><b>a) Außer-/zwischenstaatlich:</b> Völkerrecht (DBA), supranationales Recht (EU).<br><b>b) Innerstaatlich:</b> Verfassungsrecht, Steuergesetze, Rechtsverordnungen, autonome Satzungen.<br><b>c) Verwaltungsvorschriften & Rechtsprechung:</b> Richtlinien (Innenrecht der Verwaltung), Erlasse (BMF, Landesfinanzminister, OFD), höchstrichterliche Rechtsprechung (BFH).
<h3>1.6 Wirtschaftliche Betrachtungsweise – „Substance over form“</h3>1. <b>Wirtschaftliches Eigentum</b> (Leasing, Eigentumsvorbehalt, Sicherungsübereignung)<br>2. <b>Gesetzes-/sittenwidriges Verhalten</b> wird trotzdem besteuert<br>3. <b>Unwirksame Rechtsgeschäfte</b> werden besteuert, soweit das wirtschaftliche Ergebnis eintritt<br>4. <b>Scheingeschäfte</b> sind unbeachtlich – das verdeckte Geschäft zählt<br>5. <b>Steuerumgehung durch Rechtsmissbrauch</b> → Besteuerung wie bei angemessener Gestaltung`},
 {id:'s_verw',emo:'🏢',name:'Zuständigkeit der Finanzbehörden',gens:['sZust','sZust','sVerw','q_s_verw','q_s_verw'],theory:`
<h3>1.7 Drei Ebenen</h3><b>Sachliche Zuständigkeit:</b> welche Steuerarten bei welchem Amt (Finanzamt: Besitz- und Verkehrsteuern · Hauptzollamt: Zölle, Verbrauchsteuern, Kfz-Steuer · Gemeinde: Hebesatz bei Gewerbe-/Grundsteuer).<br><b>Örtliche Zuständigkeit:</b> welches Amt konkret – Wohnsitzfinanzamt (ESt), Geschäftsleitungsfinanzamt (KSt), Betriebsstättenfinanzamt (GewSt-Messbetrag), Lagefinanzamt (Grundbesitz).<br><b>Struktur:</b> innerer Aufbau – Sachbearbeiter, Sachgebietsleiter, Vorsteher.
<h3>Aufbau der Finanzverwaltung</h3><div style="overflow-x:auto;font-size:.9em"><table class="h"><tr><td></td><td><b>Bund</b></td><td><b>Länder</b></td></tr>
<tr><td>oberste Behörde</td><td>BMF (+ Bundeszentralamt für Steuern)</td><td>Landesfinanzministerium</td></tr>
<tr><td>Mittelbehörde</td><td>Generalzolldirektion</td><td>OFD / Landesamt für Steuern</td></tr>
<tr><td>örtliche Behörde</td><td>Hauptzollämter</td><td>Finanzämter</td></tr></table></div>
<h3>Begriffe</h3><b>Wohnsitz:</b> Wohnung, die man beibehält und benutzt (Meldung nur Indiz). <b>Gewöhnlicher Aufenthalt:</b> nicht nur vorübergehend, stets bei &gt; 6 Monaten. <b>Steuerschuldverhältnis:</b> Anspruch entsteht mit Verwirklichung des Tatbestands (≠ Fälligkeit).`},
 {id:'s_frist',emo:'📅',name:'Bekanntgabe & Fristen',gens:['sBekannt','sBekannt','sEinspr','sEinspr','sEinspr','q_s_frist','q_s_frist'],theory:`
<h3>Bekanntgabe</h3>Per Post bzw. elektronisch: <b>vierter Tag</b> nach Aufgabe zur Post / Bereitstellung (seit 2025; vorher drei Tage). Fällt der Tag auf <b>Sa, So oder Feiertag</b> → nächster Werktag. Der Verwaltungsakt wird mit Bekanntgabe <b>wirksam</b>.
<h3>Fristberechnung</h3>1. Fristbeginn mit <b>Ablauf</b> des Bekanntgabetags.<br>2. Monatsfrist endet am Tag im Folgemonat mit <b>derselben Zahl</b> (fehlt er: letzter Tag des Monats).<br>3. Fristende an Sa/So/Feiertag → <b>nächster Werktag</b>.<br><i>Beispiel:</i> zur Post Mi 04.03.2026 → +4 = So 08.03. → Bekanntgabe Mo 09.03. → Fristende Do 09.04.2026.
<h3>Wichtige Fristen</h3>Einspruch: 1 Monat (ohne/fehlerhafte Rechtsbehelfsbelehrung 1 Jahr) · Klage: 1 Monat · Ausschlussfristen nicht verlängerbar → bei unverschuldeter Versäumung <b>Wiedereinsetzung</b>.`},
 {id:'s_besch',emo:'📄',name:'Verwaltungsakt, Bescheid & Verjährung',gens:['sVerj','sVerj','sFestsetz','sFestsetz','q_s_besch','q_s_besch','q_s_besch'],theory:`
<h3>1.8 Durchführung der Besteuerung</h3><b>Verwaltungsakt:</b> Steuerbescheid, Zwangsgeldbescheid, Ablehnungsbescheid … – das Finanzamt handelt hoheitlich im <b>Über-Unterordnungsverhältnis</b> („Befehl“).<br><b>Bekanntgabe</b> → Wirksamkeit · <b>Bestandskraft</b> nach Ablauf der Einspruchsfrist.<br><b>Vorbehalt der Nachprüfung:</b> ganzer Fall offen (kraft Gesetzes bei Vorauszahlungen und Steueranmeldungen), entfällt mit Ablauf der Festsetzungsfrist.<br><b>Vorläufigkeit:</b> nur bestimmte ungewisse Punkte offen.<br><span class="mut">Korrekturvorschriften sind laut Vorlesung nicht klausurrelevant.</span>
<h3>Festsetzungsverjährung</h3>Fristen: Verbrauchsteuern 1 J. · übrige <b>4</b> J. · leichtfertige Steuerverkürzung <b>5</b> J. · (einfache und besonders schwere) Steuerhinterziehung <b>10</b> J.<br>Beginn: Ende des Jahres der Abgabe der Erklärung, spätestens 3 Jahre nach Ende des Entstehungsjahres. Ende: Ende des Jahres des Fristablaufs.<br><i>Fall Fröhlich (Folie 18):</i> Bescheide vom 10.02.2026, Abgabe immer im Folgejahr, keine Straftat → 2018: Beginn Ende 2019, Ende 31.12.2023 → <b>verjährt</b>, Einspruch · 2022/2023: Frist bis 2027/2028 → Änderung zulässig; Einspruch prüfen, Aussetzung der Vollziehung beantragen.
<h3>Steuerstrafrecht (Abgrenzung)</h3>Strafrechtliche Verjährung: leichtfertig 5 J., einfache Hinterziehung 5 J., besonders schwere 10 J. – Beginn mit Beendigung der Tat (Bekanntgabe des Bescheids), tag-genau.`},
 {id:'s_einspr',emo:'⚖️',name:'Rechtsbehelfe & Nebenleistungen',gens:['q_s_einspr','q_s_einspr','q_s_einspr','sEinspr'],theory:`
<h3>1.9 a) Einspruch (außergerichtlich)</h3><b>Zulässig</b>, wenn: statthaft (gegen Steuerverwaltungsakt) · <b>Frist</b> (1 Monat) · <b>Schriftform</b> (schriftlich/elektronisch) · <b>Beschwer</b>. Zulässig heißt aber nicht <b>begründet</b>!<br>Beim Finanzamt, das den VA erlassen hat · kostenfrei · Begründung nicht Pflicht · Falschbezeichnung schadet nicht.<br><b>Aussetzung der Vollziehung</b>: Einspruch allein stoppt die Zahlung nicht.<br><b>Verböserung</b> nur nach Hinweis (dann Rücknahme möglich). Ende durch Abhilfe, Einspruchsentscheidung oder Rücknahme.<br>Frist ohne Verschulden versäumt → <b>Wiedereinsetzung</b>.
<h3>1.9 b) Klage beim Finanzgericht</h3>Erst nach erfolglosem Einspruchsverfahren, Frist 1 Monat → Revision zum <b>Bundesfinanzhof</b> (München).
<h3>Nebenleistungen</h3><b>Verspätungszuschlag:</b> Erklärung zu spät (0,25 % der Steuer abzgl. Vorauszahlungen je angefangenem Monat, mind. 25 €/Monat).<br><b>Säumniszuschlag:</b> Zahlung zu spät, kraft Gesetzes, 1 % je angefangenem Monat; Schonfrist 3 Tage bei Überweisung.`},
 {id:'s_est',emo:'💶',name:'Einkommensteuer: Begriffe',gens:['sSubj','sSubj','sEkart','sGewinn','sSchema','q_s_est','q_s_est','q_s_est'],theory:`
<h3>1.1 Steuersubjekt – wer?</h3>Jede natürliche Person mit <b>Wohnsitz oder gewöhnlichem Aufenthalt</b> im Inland → <b>unbeschränkt</b> steuerpflichtig → <b>Welteinkommensprinzip</b> (mit Anwendung der DBA).<br><b>Weder</b> Wohnsitz <b>noch</b> gewöhnlicher Aufenthalt → <b>beschränkt</b> → <b>Inlandseinkunftsprinzip</b>.<br>Doppelbesteuerung vermeiden: einseitig (Abzug/Anrechnung der ausländischen Steuer, Pauschalierung, Erlass) · zweiseitig per DBA (OECD-Muster): <b>Freistellungsmethode mit Progressionsvorbehalt</b> oder <b>Anrechnungsmethode</b>.
<h3>1.2 Steuerobjekt – was?</h3><b>Gewinneinkunftsarten</b> (BE − BA): 1 Land- und Forstwirtschaft · 2 Gewerbebetrieb · 3 selbständige Arbeit<br><b>Überschusseinkunftsarten</b> (Einnahmen − Werbungskosten): 4 nichtselbständige Arbeit · 5 Kapitalvermögen · 6 Vermietung und Verpachtung · 7 sonstige Einkünfte (<b>kein Sammelposten</b>)<br>${EST_SEQ.map((x,j)=>`<b>${x}</b>${j<EST_ABZ.length?`<br><span class="mut">${EST_ABZ[j]}</span>`:''}`).join('<br>↓<br>')}<br><span class="mut">Summe der Einkünfte = „Basis der Steuergestaltung“.</span>
<h3>1.7 Der progressive Tarif – wie viel?</h3>Grundfreibetrag (Existenzminimum, 0 %) → progressiv 14 % bis 42 %, „Reichensteuer“ 45 %. <b>Grenzsteuersatz</b> = Belastung des nächsten Euro · <b>Durchschnittssteuersatz</b> = Steuer ÷ zvE.<br><b>Progressionsvorbehalt:</b> steuerfreie Lohnersatzleistungen (Krankengeld, Kurzarbeitergeld, Arbeitslosengeld) erhöhen den Steuersatz. <b>Kalte Progression:</b> Inflationslohnerhöhung führt in höheren Satz.<br>Politik: „Sätze gesenkt“ – System: Bemessungsgrundlage verbreitert.`},
 {id:'s_gew',emo:'🧮',name:'Aufgabe 5 & 6: Gewerbe- & Körperschaftsteuer',gens:['sGew','sGew','sGmbH','sGewEst','q_s_gew','q_s_gew','q_s_gew'],theory:`
<h3>Schema (Folie 77)</h3>Gewinn lt. EStG bzw. KStG<br>+ Hinzurechnungen − Kürzungen<br>= <b>Gewerbeertrag</b> → abrunden auf volle 100 €<br>− Freibetrag <b>24.500 €</b> (nur Personenunternehmen, <b>nicht</b> GmbH)<br>× Steuermesszahl <b>3,5 %</b> = <b>Messbetrag</b><br>→ Zerlegung auf die Gemeinden (i. d. R. nach Lohnquote)<br>× Hebesatz der Gemeinde = <b>Gewerbesteuer</b>
<h3>Vom Jahresüberschuss zum Gewinn</h3>+ Gewerbesteuer-Vorauszahlung (seit 2008 keine Betriebsausgabe) · + 30 % der Bewirtung (nicht abzugsfähig).
<h3>Hinzurechnungen (Finanzierungsanteile)</h3>Zinsen <b>100 %</b> · Miete/Pacht unbeweglich (Ladenmiete) <b>50 %</b> · Miete/Leasing beweglich (PKW) <b>20 %</b> · Lizenzen (Software) <b>25 %</b> → Summe − <b>200.000 €</b> → davon <b>¼</b>.
<h3>Lösung Aufgabe 5 (Folie 88)</h3>JÜ 213.400 → Gewinn 227.740 · Hinzurechnung 217.800 − 200.000 = 17.800 → ¼ = 4.450 · Gewerbeertrag 232.190 → 232.100 − 24.500 = 207.600 · Messbetrag 7.266 · A: 3.633 × 440 % = 15.985,20 · B: 3.633 × 330 % = 11.988,90 · <b>Belastung 27.974,10 €</b> / Schuld 14.174,10 € (nach VZ).<br>Bei der ESt: Anrechnung mit dem <b>4-fachen Messbetrag</b> (max. tatsächliche GewSt).
<h3>Lösung Aufgabe 6 – GmbH (Folie 90/91)</h3>Kein Freibetrag → Messbetrag 8.123,50 → GewSt 31.275,48 € (Schuld 17.475,48) · <b>KSt 15 %</b> × 227.740 = 34.161 € · JÜ 161.764 = max. Dividende · Abgeltungsteuer 25 % → <b>netto 121.323 €</b> · Gesamtsteuer ≈ 105.878 € → <b>Steuerquote 46,60 %</b> (bezogen auf JÜ vor Steuern + VZ = 227.200).`},
];

SUBJ.steuer={emo:'🧾',name:'Steuerlehre',short:'Steuer',desc:'Grundlagen & Verfahrensrecht (Teil I 1.1–1.9), Einkommensteuer-Begriffe, Aufgabe 5/6 Gewerbe- & Körperschaftsteuer',topics:()=>STEUER_TOPICS,
  card:`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">🎯 Klausur Steuerlehre</h3><b>30 Minuten · 30 Punkte · ohne Gesetz · ohne Paragraphen</b> – 3 Aufgaben aus 3 Themengebieten, die Punkte können ungleich verteilt sein:<ul style="margin:.4rem 0"><li><b>Rechenaufgabe im Stil von Aufgabe 5/6</b> (Folie 80/81) – andere Zahlen, gleiches Schema</li><li><b>Verfahrensrecht & allgemeiner Teil</b> (Teil I 1.1–1.8 ohne Korrekturen, Fragestellung wie 1.9)</li><li><b>Einkommensteuer</b> 1.1, 1.2, 1.7 – nur Begriffe, nicht rechnen</li></ul><div class="row"><button onclick="start('s_gew')">Aufgabe 5/6 rechnen</button><button class="sec" onclick="start('s_besch')">Verjährung</button><button class="sec" onclick="start('s_frist')">Fristen</button></div></div>`,
  hint:'Aufgabe 5/6 wird bei jedem Aufruf mit neuen Zahlen gewürfelt. Die Fristaufgaben nutzen echte Kalenderdaten 2026/27 mit Feiertagen in Baden-Württemberg.'};

// ---------- Erklärungen ----------
Object.entries({
s_abg:`
<h3>🎯 Worum geht's – und wozu?</h3>Der Staat finanziert sich über <b>öffentliche Abgaben</b>. Typische Klausurfrage: „Stellen Sie das System der öffentlichen Abgaben dar.“ Dafür brauchst du die vier Arten, die Gegenleistung und die Theorie dahinter.
<h3>🛠️ Abgabe zuordnen – frag nach der Gegenleistung</h3>${BILD.s_abgaben}<ol><li><b>Bekomme ich eine konkrete Leistung, die ich nutze?</b> → Gebühr (Pass, Baugenehmigung, LKW-Maut) – Äquivalenztheorie.</li><li><b>Könnte ich eine Leistung nutzen?</b> → Beitrag, „partielle Gegenleistung“ (Erschließung, Kurtaxe, Sozialversicherung) – Äquivalenztheorie.</li><li><b>Gar keine Gegenleistung?</b> → Steuer – Opfertheorie. Zahlt nur eine bestimmte Gruppe zweckgebunden → Sonderabgabe – ebenfalls Opfertheorie.</li></ol>
<h3>✍️ Steuerdefinition – die vier Pfeile (Folie 9)</h3>Geldleistung (Einnahmezweck kann Nebenzweck sein) · keine Gegenleistung für besondere Leistung · vom öffentlich-rechtlichen Gemeinwesen allen auferlegt · Tatbestand, an den das Gesetz die Leistungspflicht knüpft. Ohne Paragraphen, aber mit diesen vier Merkmalen!
<h3>🧠 Fallen</h3><ul><li><b>Zölle</b> sind Steuern.</li><li><b>Säumniszuschläge, Zinsen</b> sind Nebenleistungen, keine Steuern.</li><li>Historisch: Naturalabgaben → Geld; Kopfsteuer → Klassensteuer → Einkommensteuer.</li></ul>`,
s_eint:`
<h3>🎯 Worum geht's – und wozu?</h3>Die Vorlesung teilt Steuern nach <b>Empfänger, Gegenstand und wirtschaftlichem Träger</b> ein. In der Klausur nennst du das Kriterium und ordnest Beispiele zu.
<h3>🛠️ Für jedes Kriterium eine Frage</h3>${BILD.s_traeger}<ul>
<li><b>Empfänger</b> – Wer bekommt das Geld? Bund, Land, Gemeinde oder gemeinsam (ESt, KSt, USt → vertikaler Finanzausgleich).</li>
<li><b>Gegenstand</b> – Woran knüpft sie an? Einkommen/Ertrag → Besitz. Rechtsvorgang → Verkehr. Verbrauch einer Ware → Verbrauch. Vermögen → Substanz.</li>
<li><b>Wirtschaftlicher Träger</b> – Trägt der Schuldner sie selbst (direkt) oder wird sie über den Preis weitergegeben (indirekt)?</li></ul>
<h3>🛠️ Grundbegriffe (Folie 11) – vier W-Fragen</h3><b>Wer?</b> Steuersubjekt · <b>Was?</b> Steuerobjekt · <b>Wie hoch?</b> Steuertarif · <b>Wie entrichtet?</b> Steuerentstehung (jährlich, vierteljährlich, monatlich, je Transaktion, Vorauszahlung).
<h3>🧠 Merkhilfe</h3>Gemeinschaftsteuern <b>E-K-U</b> · Gemeinden <b>G-G</b> + Hund · Länder: Erbschaft, Grunderwerb, Bier. Nebenleistungen: <b>V-S-Z-Z</b> (Verspätungszuschlag, Säumniszuschlag, Zwangsgeld, Zinsen).`,
s_recht:`
<h3>🎯 Worum geht's – und wozu?</h3>Woher kommt das Steuerrecht (Rechtsquellen), und wie wird ein Sachverhalt gewürdigt (wirtschaftliche Betrachtungsweise)?
<h3>🛠️ Rechtsquelle einordnen</h3>Frag: <b>Wer hat sie erlassen und wen bindet sie?</b><ul><li>Staaten untereinander oder EU → <b>außer-/zwischenstaatlich</b></li><li>Parlament, Regierung, Gemeinde → <b>innerstaatlich</b> (Verfassung, Gesetz, Verordnung, Satzung)</li><li>Verwaltung intern oder Gerichte → <b>Verwaltungsvorschriften/Rechtsprechung</b>. Richtlinien binden nur die Verwaltung!</li></ul>
<h3>🛠️ Wirtschaftliche Betrachtungsweise</h3>Leitsatz: <b>„Substance over form“</b> – was wirtschaftlich passiert, zählt. Fünf Fälle: wirtschaftliches Eigentum (Leasing!), illegales Verhalten wird besteuert, unwirksame Geschäfte werden besteuert, wenn sie wirtschaftlich durchgeführt werden, Scheingeschäfte zählen nicht (das verdeckte Geschäft schon), Rechtsmissbrauch → Besteuerung wie bei angemessener Gestaltung.`,
s_verw:`
<h3>🎯 Worum geht's – und wozu?</h3>Welche Behörde ist zuständig? Die Vorlesung unterscheidet drei Ebenen: <b>sachlich, örtlich, Struktur</b>.
<h3>🛠️ Zuständigkeit bestimmen</h3>${BILD.s_aemter}Erst <b>sachlich</b>: Verbrauchsteuern, Zölle, Kfz-Steuer → Hauptzollamt; sonst Finanzamt. Dann <b>örtlich</b>, je nachdem woran die Steuer anknüpft:<ul><li>Person → <b>Wohnsitz</b>finanzamt (ESt)</li><li>Kapitalgesellschaft → <b>Geschäftsleitungs</b>finanzamt (KSt)</li><li>Gewerbebetrieb → <b>Betriebsstätten</b>finanzamt</li><li>Grundstück → <b>Lage</b>finanzamt</li></ul>Gewerbe- und Grundsteuer: FA setzt den Messbetrag fest, die Gemeinde den Hebesatz.
<h3>🧠 Struktur</h3>Innerer Aufbau eines Amtes: Sachbearbeiter → Sachgebietsleiter → Vorsteher.`,
s_frist:`
<h3>🎯 Worum geht's – und wozu?</h3>„Bescheid zur Post am …, bis wann Einspruch?“ – reine Kalenderarbeit in <b>drei Schritten</b>.
<h3>🛠️ Rezept</h3>${BILD.s_fristen}<ol><li><b>Bekanntgabe</b>: Aufgabe zur Post + <b>4 Tage</b>. Sa/So/Feiertag? → nächster Werktag.</li><li><b>Fristende</b>: gleicher Tag im <b>nächsten Monat</b>. Gibt es den nicht (31.), dann der letzte Tag des Monats.</li><li>Fristende Sa/So/Feiertag? → <b>nächster Werktag</b>.</li></ol>
<h3>✍️ Beispiel</h3>Zur Post Fr 26.06.2026 → +4 = Di 30.06. → Bekanntgabe 30.06. → Fristende Do 30.07.2026, 24 Uhr.
<h3>🧠 Fallen</h3><ul><li>Seit 2025 <b>vier</b> statt drei Tage.</li><li>Ab Bekanntgabe rechnen, nicht ab Aufgabe zur Post.</li><li>„Ein Monat“, nicht „30 Tage“.</li><li>In Baden-Württemberg zählen auch 6.1., Fronleichnam und 1.11.</li></ul>`,
s_besch:`
<h3>🎯 Worum geht's – und wozu?</h3>Die <b>Fragestellung 1.9</b> (Fall Fröhlich) kombiniert: Darf das Finanzamt einen Bescheid noch ändern (Verjährung)? Was kann der Steuerpflichtige tun (Einspruch, Aussetzung der Vollziehung)?
<h3>🛠️ Rezept Festsetzungsverjährung</h3>${BILD.s_verjaehrung}<ol><li>Steuerjahr = Jahr der Entstehung.</li><li>Beginn: Ende des Jahres, in dem die Erklärung abgegeben wurde – <b>spätestens</b> Ende des 3. Jahres nach dem Steuerjahr.</li><li>+ Frist: 4 Jahre (keine Straftat), 5 (leichtfertig), 10 (Hinterziehung).</li><li>Kam der Bescheid danach? → <b>verjährt</b> → Bescheid rechtswidrig → Einspruch.</li></ol>
<i>Fröhlich:</i> ESt 2018, Abgabe 2019 → Ende 31.12.2023 → Bescheid 2026 zu spät.
<h3>✍️ Klausur-Gliederung für so einen Fall</h3>1. Verwaltungsakt bekannt gegeben (wann?) · 2. Festsetzungsfrist je Jahr prüfen · 3. Ergebnis: zulässig/verjährt · 4. Möglichkeiten: Einspruch (Frist, Form), Aussetzung der Vollziehung, ggf. Zinsen bedenken.
<h3>🧠 Vorbehalt oder vorläufig?</h3>Ganzer Fall offen → Vorbehalt der Nachprüfung. Nur ein Punkt offen → vorläufig.`,
s_einspr:`
<h3>🎯 Worum geht's – und wozu?</h3>Gegen einen Bescheid wehrt man sich mit dem <b>Einspruch</b>. Die Folie prüft: <b>statthaft – Frist – Form – Beschwer</b> → zulässig. Danach erst: begründet?
<h3>🛠️ Prüfschema</h3>${BILD.s_einspruch}<ol><li><b>Statthaft?</b> Gegen einen Steuerverwaltungsakt.</li><li><b>Frist?</b> 1 Monat ab Bekanntgabe.</li><li><b>Form?</b> schriftlich/elektronisch.</li><li><b>Beschwer?</b> In eigenen Rechten verletzt.</li></ol>→ alles erfüllt = <b>zulässig</b>. Begründet nur, wenn der Bescheid wirklich falsch ist.
<h3>🧠 Zahlen muss man trotzdem</h3>Einspruch stoppt die Zahlung nicht → <b>Aussetzung der Vollziehung</b> beantragen. Achtung <b>Verböserung</b> (nach Hinweis).
<h3>🧠 Zuschläge nicht verwechseln</h3><b>Verspätungs</b>zuschlag → Erklärung zu spät. <b>Säumnis</b>zuschlag → Zahlung zu spät.`,
s_est:`
<h3>🎯 Worum geht's – und wozu?</h3>Bei der Einkommensteuer wird in der Klausur <b>nicht gerechnet</b>. Gefragt: Wer ist steuerpflichtig (1.1), was wird besteuert (1.2), wie ist der Tarif (1.7)?
<h3>🛠️ Steuerpflicht prüfen (wie Folie 25)</h3>${BILD.s_pflicht}<ol><li>Natürliche Person? Nein (GmbH) → keine ESt, sondern KSt.</li><li>Wohnsitz <b>oder</b> gewöhnlicher Aufenthalt (&gt; 6 Monate) im Inland? → <b>unbeschränkt</b>, Welteinkommen. Einkommenshöhe egal!</li><li>Sonst, aber inländische Einkünfte? → <b>beschränkt</b>, nur Inlandseinkünfte.</li></ol>
<h3>🛠️ Einkunftsart erkennen</h3>Angestellt/Beamter → nichtselbständig · Freiberufler → selbständig · Handel, Handwerk, Mitunternehmer → Gewerbe · Acker, Wald → LuF · Zinsen, Dividenden → Kapital · Miete, Pacht → V+V · Rente, private Veräußerung → sonstige.
<h3>🧠 Fallen</h3><ul><li>Gewinneinkünfte: BE − BA · Überschusseinkünfte: Einnahmen − Werbungskosten.</li><li>Sonstige Einkünfte sind <b>kein Sammelposten</b>.</li><li>Grenzsteuersatz ≠ Durchschnittssteuersatz; Progressionsvorbehalt ≠ kalte Progression.</li></ul>`,
s_gew:`
<h3>🎯 Worum geht's – und wozu?</h3>Die Klausur enthält eine Rechenaufgabe <b>im Stil von Aufgabe 5 bzw. 6</b> (Folie 80/81): andere Zahlen, gleiches Schema. Wer das Schema sicher kann, holt hier die meisten Punkte.
<h3>🛠️ Rezept in 7 Schritten</h3>${BILD.s_schema}<ol><li><b>Jahresüberschuss</b> = Umsatz − alle Aufwendungen.</li><li><b>Steuerlicher Gewinn</b> = JÜ + GewSt-VZ + 30 % Bewirtung.</li><li><b>Hinzurechnung</b>: Zinsen 100 %, Ladenmiete 50 %, Leasing 20 %, Software 25 % → Summe − 200.000 → × ¼.</li><li><b>Gewerbeertrag</b> = Gewinn + Hinzurechnung → auf 100 € abrunden.</li><li>Einzelunternehmen: − 24.500 € · GmbH: kein Freibetrag. × 3,5 % = <b>Messbetrag</b>.</li><li>Messbetrag nach Lohnquote auf die Gemeinden verteilen, je × Hebesatz.</li><li><b>Belastung</b> = Summe · <b>Schuld</b> = Belastung − Vorauszahlung.</li></ol>
<h3>🛠️ Aufgabe 6 (GmbH) zusätzlich</h3>KSt = 15 % × Gewinn · JÜ − GewSt-Schuld − KSt = maximale Dividende · × 75 % = Nettodividende (Abgeltungsteuer 25 %) · Steuerquote = (GewSt + KSt + Abgeltungsteuer) ÷ (JÜ + GewSt-VZ).
<h3>🧠 Fallen</h3><ul><li>Die GewSt-Vorauszahlung steht im Aufwand – sie muss für den Gewinn <b>zurück</b>.</li><li>Freibetrag 24.500 € <b>nur</b> beim Personenunternehmen.</li><li>Erst abrunden, dann Freibetrag, dann Messzahl.</li><li>Jeden Schritt mit Fachbegriff hinschreiben – Paragraphen sind nicht nötig.</li></ul>`,
}).forEach(([id,h])=>STEUER_TOPICS.find(t=>t.id===id).lern=h);

// ---------- Begriffe zum Eintippen (auch als Zuordnen/Ankreuzen): [Beschreibung, Begriff, weitere richtige Schreibweisen …] ----------
const STEUER_BEGR={
 s_abg:[['Öffentliche Abgabe ohne Gegenleistung, z. B. ESt, USt, Hundesteuer','Steuer','Steuern'],
  ['Öffentliche Abgabe mit konkreter Gegenleistung, z. B. Reisepass oder Baugenehmigung','Gebühr','Gebühren'],
  ['Öffentliche Abgabe für die Möglichkeit der Nutzung, z. B. Erschließungs- oder Kurbeitrag','Beitrag','Beiträge'],
  ['Zweckgebundene, gruppennützige Abgabe ohne Gegenleistung, z. B. Schwerbehinderten-Ausgleichsabgabe','Sonderabgabe','Sonderabgaben'],
  ['Theorie hinter Steuern: Abgabe für den Staatszweck ohne Gegenleistung','Opfertheorie'],
  ['Theorie hinter Gebühren und Beiträgen: Leistung und Gegenleistung','Äquivalenztheorie']],
 s_eint:[['Steuern, die Bund, Ländern und Gemeinden gemeinsam zustehen (ESt, KSt, USt)','Gemeinschaftsteuern','Gemeinschaftsteuer','Gemeinschaftssteuern'],
  ['Steuern auf Einkommen und Ertrag, z. B. ESt, KSt, GewSt','Besitzsteuern','Besitzsteuer'],
  ['Steuern auf Rechtsvorgänge, z. B. Grunderwerb- oder Versicherungsteuer','Verkehrsteuern','Verkehrsteuer','Verkehrssteuern'],
  ['Steuern, bei denen Schuldner und wirtschaftlicher Träger dieselbe Person sind (ESt, KSt)','direkte Steuern','direkt'],
  ['Steuern, die auf andere überwälzt werden (USt, Verbrauchsteuern)','indirekte Steuern','indirekt'],
  ['Sammelbegriff für Gewerbe- und Grundsteuer','Realsteuern','Realsteuer'],
  ['Grundbegriff: WER muss die Steuer zahlen?','Steuersubjekt'],
  ['Grundbegriff: WAS wird besteuert?','Steuerobjekt'],
  ['Nebenleistung, wenn die Steuer zu spät gezahlt wird','Säumniszuschlag'],
  ['Nebenleistung, wenn die Steuererklärung zu spät abgegeben wird','Verspätungszuschlag']],
 s_recht:[['Abkommen zwischen Staaten, damit dasselbe Einkommen nicht zweimal besteuert wird','Doppelbesteuerungsabkommen','DBA'],
  ['Innenrecht der Verwaltung, das Gerichte nicht bindet','Richtlinien','Richtlinie','Verwaltungsvorschriften'],
  ['Oberstes Gericht in Steuersachen','Bundesfinanzhof','BFH'],
  ['Grundsatz der wirtschaftlichen Betrachtungsweise auf Englisch','Substance over form'],
  ['Eigentum, das steuerlich zählt, z. B. beim Leasing oder Eigentumsvorbehalt','wirtschaftliches Eigentum'],
  ['Zum Schein abgeschlossenes Geschäft, das steuerlich unbeachtlich ist','Scheingeschäft','Scheingeschäfte']],
 s_verw:[['Behörde für Besitz- und Verkehrsteuern','Finanzamt','Finanzämter'],
  ['Behörde für Zölle, Verbrauchsteuern und Kfz-Steuer','Hauptzollamt','Hauptzollämter'],
  ['Zuständigkeit: welche Steuerarten bei welchem Amt','sachliche Zuständigkeit','sachlich'],
  ['Zuständigkeit: welches Amt konkret, z. B. Wohnsitz- oder Lagefinanzamt','örtliche Zuständigkeit','örtlich'],
  ['Finanzamt, das für die Einkommensteuer zuständig ist','Wohnsitzfinanzamt'],
  ['Finanzamt, das für Grundbesitz zuständig ist','Lagefinanzamt'],
  ['Aufenthalt, der nicht nur vorübergehend ist – stets bei mehr als 6 Monaten','gewöhnlicher Aufenthalt'],
  ['Oberste Bundesbehörde der Finanzverwaltung','Bundesministerium der Finanzen','BMF','Bundesfinanzministerium']],
 s_frist:[['Zeitpunkt, mit dem ein Verwaltungsakt wirksam wird','Bekanntgabe'],
  ['Frist für den Einspruch bei korrekter Rechtsbehelfsbelehrung','1 Monat','ein Monat','einen Monat'],
  ['Einspruchsfrist, wenn die Rechtsbehelfsbelehrung fehlt oder fehlerhaft ist','1 Jahr','ein Jahr'],
  ['Hilfe, wenn eine Frist ohne Verschulden versäumt wurde','Wiedereinsetzung','Wiedereinsetzung in den vorigen Stand'],
  ['Fristen, die nicht verlängert werden können','Ausschlussfristen','Ausschlussfrist']],
 s_besch:[['Hoheitliche Regelung des Finanzamts im Über-Unterordnungsverhältnis, z. B. ein Steuerbescheid','Verwaltungsakt','VA'],
  ['Zustand eines Bescheids nach Ablauf der Einspruchsfrist','Bestandskraft','bestandskräftig'],
  ['Nebenbestimmung, bei der der ganze Fall offen bleibt','Vorbehalt der Nachprüfung'],
  ['Nebenbestimmung, bei der nur bestimmte ungewisse Punkte offen bleiben','Vorläufigkeit','vorläufig'],
  ['Verjährung, nach der eine Steuer nicht mehr festgesetzt oder geändert werden darf','Festsetzungsverjährung'],
  ['Festsetzungsfrist bei Steuerhinterziehung','10 Jahre','zehn Jahre']],
 s_einspr:[['Außergerichtlicher Rechtsbehelf gegen einen Steuerverwaltungsakt','Einspruch'],
  ['Antrag, damit trotz Einspruch vorerst nicht gezahlt werden muss','Aussetzung der Vollziehung','AdV'],
  ['Verschlechterung im Einspruchsverfahren, nur nach vorherigem Hinweis','Verböserung'],
  ['Ende des Einspruchsverfahrens, wenn das Finanzamt dem Einspruch stattgibt','Abhilfe'],
  ['Gericht für die Klage nach erfolglosem Einspruch','Finanzgericht','FG'],
  ['Rechtsmittel gegen ein Urteil des Finanzgerichts zum BFH','Revision']],
 s_est:[['Prinzip bei unbeschränkter Steuerpflicht: das Einkommen aus aller Welt wird besteuert','Welteinkommensprinzip'],
  ['Prinzip bei beschränkter Steuerpflicht: nur inländische Einkünfte werden besteuert','Inlandseinkunftsprinzip','Territorialitätsprinzip'],
  ['Einkünfte − Freibeträge (z. B. Land- und Forstwirte) ergeben den …','Gesamtbetrag der Einkünfte'],
  ['Einkommen − Kinder- und Altersfreibeträge ergeben das …','zu versteuerndes Einkommen','zvE'],
  ['Steuerfreier Betrag für das Existenzminimum','Grundfreibetrag'],
  ['Belastung des nächsten verdienten Euro','Grenzsteuersatz'],
  ['Steuer geteilt durch das zu versteuernde Einkommen','Durchschnittssteuersatz'],
  ['Steuerfreie Lohnersatzleistungen erhöhen den Steuersatz auf das übrige Einkommen','Progressionsvorbehalt'],
  ['Inflationsbedingte Lohnerhöhung führt in einen höheren Steuersatz','kalte Progression'],
  ['Überschuss aus Einnahmen minus diesen Kosten bei den Überschusseinkunftsarten','Werbungskosten']],
 s_gew:[['Gewinn + Hinzurechnungen − Kürzungen ergibt den …','Gewerbeertrag'],
  ['Gewerbeertrag × 3,5 % ergibt den …','Steuermessbetrag','Messbetrag'],
  ['Prozentsatz der Gemeinde, mit dem der Messbetrag multipliziert wird','Hebesatz'],
  ['Verteilung des Messbetrags auf mehrere Gemeinden, meist nach Lohnquote','Zerlegung'],
  ['Steuer auf Dividenden beim Privatanleger, 25 %','Abgeltungsteuer','Abgeltungssteuer']]};
begriffe(STEUER_BEGR,STEUER_TOPICS);
