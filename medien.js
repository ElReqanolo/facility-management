// ===== Medien: Videos (VIDEO) und NotebookLM-Folgen (NLM) =====
// VIDEO: Fach-ID (Überblicksvideo, erscheint auf der Fachseite) oder Themen-ID (erscheint oben in der Erklärung) → Titel. Datei: video/<id>.mp4
Object.assign(VIDEO,{
  // Überblicksvideos je Fach
  bwl:'BWL-Klausur-Crashkurs',bau:'Baukonstruktion: Klausur-Überblick',fm:'FM: Ultimativer Klausur-Guide',steuer:'Klausur-Guide Steuerlehre',
  // Themenvideos
  s_abg:'Öffentliche Abgaben & Steuern',s_eint:'Einteilung der Steuern & Grundbegriffe',s_recht:'Rechtsquellen & wirtschaftliche Betrachtung',s_verw:'Zuständigkeit der Finanzbehörden',s_frist:'Bekanntgabe & Fristen',s_besch:'Steuerrecht-Bootcamp: Verwaltungsakt & Verjährung',s_einspr:'Rechtsbehelfe',s_est:'Einkommensteuer-Klausur',s_gew:'GewSt & KSt Klausur-Guide',
  b_grund:'BWL-Crashkurs: Grundlagen',b_kenn:'Rentabilität & Leverage-Effekt',b_recht:'Rechtsformen meistern',b_zus:'Zusammenarbeit von Unternehmen',b_org:'Organisation',b_rw:'Rechnungswesen-Crashkurs',b_fin:'Finanzierung & Investition',b_mgmt:'Management & Ziele',b_ana:'Strategische Analyse',b_strat:'Strategien & BCG-Matrix',
  bau_plan:'Architekt, HOAI & Planungsrecht',bau_lbo:'Gebäudeklassen-Playbook',bau_wand:'Gründung & Mauerwerk',bau_beton:'Stahlbeton & Decken',bau_aw:'Wandaufbau, Dämmstoffe & Türen',bau_waerme:'Wärmeschutz & U-Wert',bau_feuchte:'Feuchte, Wärmebrücken & Schimmel',bau_schall:'Schall & Akustik',bau_treppe:'Treppen & Rampen',bau_dach:'Dächer',bau_plaene:'Pläne verstehen',bau_huelle:'Gebäudehülle',
  f_def:'FM: Ultimativer Spickzettel',f_beruf:'FM: Berufsbild & Einsatzbereiche',f_modell:'FM-Modell nach DIN EN 15221',f_hist:'Vom Gebäudedienst zum FM-Prozess',f_gm:'FM vs. Gebäudemanagement',f_lm:'RealFM-Leistungsmodell',f_fun:'RealFM-Funktionsmodell',f_din:'DIN 32736 & EN 15221'});

// NLM: Themen-ID oder Fach-ID (Folgen fürs ganze Fach) → [[Datei in podcast/nlm/ ohne .m4a, Titel], …]
// Neue Folgen: Dateiname = Themen-ID (mehrere: <id>-1, <id>-2). Die älteren Dateien behalten ihren Namen, weil der Speicherstand gehörte Folgen über den Dateipfad merkt. Eine Folge darf an mehreren Themen hängen.
// Hat ein Thema hier Folgen, ersetzen sie die Lena-und-Tom-Folge aus podcast.js.
Object.assign(NLM,{
 b_grund:[["oekonomische-prinzipien-und-kennzahlen-fuer-die-bwl-klausur","Ökonomische Prinzipien und Kennzahlen für die BWL-Klausur"]],
 b_kenn:[["rentabilitaet-und-leverage-effekt-fuer-die-bwl-klausur","Rentabilität und Leverage-Effekt für die BWL-Klausur"]],
 b_recht:[["rechtsformen-und-haftungslogik-fuer-die-bwl-klausur","Rechtsformen und Haftungslogik für die BWL-Klausur"]],
 b_zus:[["wie-kartelle-und-fusionen-den-wettbewerb-ausschalten","Wie Kartelle und Fusionen den Wettbewerb ausschalten"]],
 b_org:[["bwl-organisationslehre-und-typische-klausurfallen","BWL Organisationslehre und typische Klausurfallen"]],
 b_rw:[["auszahlung-ausgabe-und-aufwand-im-rechnungswesen","Auszahlung, Ausgabe und Aufwand im Rechnungswesen"]],
 b_fin:[["leverage-effekt-und-finanzierungsmatrix-fuer-die-bwl-klausur","Leverage-Effekt und Finanzierungsmatrix für die BWL-Klausur"]],
 b_mgmt:[["management-bilanzgewinn-und-unternehmenskultur-fuer-die-klausur","Management Bilanzgewinn und Unternehmenskultur für die Klausur"]],
 b_ana:[["strategische-analyse-von-swot-bis-porter","Strategische Analyse von SWOT bis Porter"]],
 b_strat:[["bcg-matrix-ansoff-und-porter-in-der-bwl-klausur","BCG-Matrix Ansoff und Porter in der BWL-Klausur"]],
 bwl:[["klausurwissen-zu-rentabilitaet-und-bcg-matrix","Klausurwissen zu Rentabilität und BCG Matrix"]],
 bau_plan:[["hoai-und-planungsrecht-in-der-baukonstruktionsklausur","HOAI und Planungsrecht in der Baukonstruktionsklausur"]],
 bau_lbo:[["die-feuerwehrleiter-als-unsichtbarer-architekt","Die Feuerwehrleiter als unsichtbarer Architekt"]],
 bau_wand:[["ingenieurslogik-hinter-gruendung-und-achtelmeter-raster","Ingenieurslogik hinter Gründung und Achtelmeter-Raster"]],
 bau_beton:[["warum-stahlbetondecken-nicht-einfach-brechen","Warum Stahlbetondecken nicht einfach brechen"]],
 bau_aw:[["bauphysik-hinter-wandaufbau-daemmung-und-tueren","Bauphysik hinter Wandaufbau Dämmung und Türen"]],
 bau_waerme:[["u-wert-und-waermeschutz-ohne-klausurfehler-berechnen","U-Wert und Wärmeschutz ohne Klausurfehler berechnen"]],
 bau_feuchte:[["feuchte-und-waermebruecken-in-der-baukonstruktion","Feuchte und Wärmebrücken in der Baukonstruktion"]],
 bau_schall:[["bauakustik-und-schallschutz-fuer-die-klausur","Bauakustik und Schallschutz für die Klausur"]],
 bau_treppe:[["die-schrittmassregel-fuer-treppen-und-rampen","Die Schrittmaßregel für Treppen und Rampen"]],
 bau_dach:[["bauphysik-von-steildach-bis-umkehrdach","Bauphysik von Steildach bis Umkehrdach"]],
 bau_plaene:[["bauplaene-bemassung-und-schraffuren-richtig-lesen","Baupläne Bemaßung und Schraffuren richtig lesen"]],
 bau_huelle:[["das-av-verhaeltnis-in-der-baukonstruktion","Das AV-Verhältnis in der Baukonstruktion"]],
 bau:[["gebaeudeklassen-u-werte-und-die-schrittmassregel","Gebäudeklassen U-Werte und die Schrittmaßregel"]],
 f_def:[["facility-management-ist-kein-hausmeister-job","Facility Management ist kein Hausmeister-Job"]],
 f_beruf:[["facility-management-ist-kein-hausmeister-job","Facility Management ist kein Hausmeister-Job"]],
 f_modell:[["das-fm-modell-nach-din-en-15221","Das FM-Modell nach DIN EN 15221"]],
 f_hist:[["die-verborgene-maschinerie-des-facility-managements","Die verborgene Maschinerie des Facility Managements"]],
 f_gm:[["facility-management-ist-nicht-gebaeudemanagement","Facility Management ist nicht Gebäudemanagement"]],
 f_lm:[["realfm-performance-model-exam-prep","RealFM Performance Model Exam Prep"]],
 f_fun:[["das-realfm-funktionsmodell-fuer-die-klausur","Das RealFM Funktionsmodell für die Klausur"],["die-verborgene-maschinerie-des-facility-managements","Die verborgene Maschinerie des Facility Managements"]],
 f_din:[["klausurwissen-zu-din-32736-und-en-15221","Klausurwissen zu DIN 32736 und EN 15221"],["das-fm-modell-nach-din-en-15221","Das FM-Modell nach DIN EN 15221"]],
 fm:[["facility-management-fuer-die-klausur","Facility Management für die Klausur"],["strategie-statt-hausmeister-im-facility-management","Strategie statt Hausmeister im Facility Management"]],
 s_abg:[["steuern-gebuehren-und-beitraege-richtig-unterscheiden","Steuern, Gebühren und Beiträge richtig unterscheiden"]],
 s_eint:[["steuereinteilung-grundbegriffe-und-typische-klausurfallen","Steuereinteilung Grundbegriffe und typische Klausurfallen"]],
 s_recht:[["wirtschaftliche-betrachtungsweise-fuer-die-steuerlehre-klausur","Wirtschaftliche Betrachtungsweise für die Steuerlehre Klausur"]],
 s_verw:[["folie-schlaegt-realitaet-in-der-steuerklausur","Folie schlägt Realität in der Steuerklausur"]],
 s_frist:[["bekanntgabe-und-fristen-im-steuerrecht-richtig-berechnen","Bekanntgabe und Fristen im Steuerrecht richtig berechnen"]],
 s_besch:[["festsetzungsverjaehrung-und-verwaltungsakt-in-der-steuerklausur","Festsetzungsverjährung und Verwaltungsakt in der Steuerklausur"]],
 s_einspr:[["fallen-beim-einspruch-in-der-steuerklausur","Fallen beim Einspruch in der Steuerklausur"]],
 s_est:[["so-bestehst-du-die-einkommensteuer-klausur","So bestehst du die Einkommensteuer-Klausur"]],
 s_gew:[["der-cheatcode-fuer-gewerbesteuer-und-koerperschaftsteuer","Der Cheatcode für Gewerbesteuer und Körperschaftsteuer"]],
 steuer:[["die-gemeinsten-klausurfallen-der-steuerlehre","Die gemeinsten Klausurfallen der Steuerlehre"]],
});
