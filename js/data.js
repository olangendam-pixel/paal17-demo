// Alle gegevens in deze demo zijn verzonnen.

export const AFDELINGEN = [
  { id: "management", naam: "Management", uitleg: "Leiding en planning" },
  { id: "bediening", naam: "Bediening", uitleg: "Terras, zaal en bar" },
  { id: "keuken", naam: "Keuken", uitleg: "Koks en afwas" },
  { id: "bev-keuken", naam: "Bevoorrading keuken", uitleg: "Vers, vis en droog" },
  { id: "bev-algemeen", naam: "Bevoorrading algemeen", uitleg: "Dranken en non food" },
  { id: "facilitair", naam: "Facilitair", uitleg: "Onderhoud en storingen" },
  { id: "schoonmaak", naam: "Schoonmaak", uitleg: "Paviljoen, toiletten en terras" },
  { id: "woningen", naam: "Personeelswoningen", uitleg: "Woonunits voor personeel" },
  { id: "strandhuisjes", naam: "Strandhuisjes", uitleg: "Verhuur en schoonmaak" },
];

export const ALGEMEEN = { id: "algemeen", naam: "Algemeen", uitleg: "Mededelingen voor iedereen" };

export const MENSEN = {
  sanne: { naam: "Sanne", afd: "management", rol: "Bedrijfsleider" },
  jeroen: { naam: "Jeroen", afd: "management", rol: "Chef de partie" },
  lisa: { naam: "Lisa", afd: "bediening", rol: "Bediening" },
  yara: { naam: "Yara", afd: "bediening", rol: "Teamleider bediening" },
  daan: { naam: "Daan", afd: "bediening", rol: "Bediening" },
  fleur: { naam: "Fleur", afd: "bediening", rol: "Bar" },
  milan: { naam: "Milan", afd: "bediening", rol: "Bediening" },
  marta: { naam: "Marta", afd: "bediening", rol: "Bediening", taal: "en" },
  tom: { naam: "Tom", afd: "keuken", rol: "Kok" },
  sofie: { naam: "Sofie", afd: "keuken", rol: "Sous chef" },
  mehmet: { naam: "Mehmet", afd: "keuken", rol: "Afwas" },
  koen: { naam: "Koen", afd: "bev-keuken", rol: "Inkoop vers" },
  bas: { naam: "Bas", afd: "bev-algemeen", rol: "Magazijn" },
  ahmed: { naam: "Ahmed", afd: "facilitair", rol: "Technische dienst" },
  emre: { naam: "Emre", afd: "facilitair", rol: "Klusser" },
  pieter: { naam: "Pieter", afd: "schoonmaak", rol: "Teamleider schoonmaak" },
  anouk: { naam: "Anouk", afd: "schoonmaak", rol: "Schoonmaak" },
  kim: { naam: "Kim", afd: "schoonmaak", rol: "Schoonmaak" },
  ilse: { naam: "Ilse", afd: "woningen", rol: "Beheer woonunits" },
  noor: { naam: "Noor", afd: "strandhuisjes", rol: "Verhuur strandhuisjes" },
};

// Wie je kunt zijn in de demo
export const KIJKERS = ["sanne", "lisa", "marta", "tom", "ahmed"];

export const DAGEN = ["ma", "di", "wo", "do", "vr", "za", "zo"];
export const DAGEN_LANG = ["Maandag 12 juli", "Dinsdag 13 juli", "Woensdag 14 juli", "Donderdag 15 juli", "Vrijdag 16 juli", "Zaterdag 17 juli", "Zondag 18 juli"];
export const VANDAAG = 2; // woensdag
// De demo speelt in juli 2027: maandag 12 juli is de eerste dag van week 28
export const WEEKDAGEN = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"];
export const MAAND = { naam: "juli", jaar: 2027, dagen: 31, eersteWeekdag: 3, eersteWeek: 26, weekBegin: 12 };

// Kleine labels in het dagrooster
export const LABELS = {
  sanne: ["BHV", "Sleutel"],
  yara: ["Sleutel"],
  fleur: ["Kassa"],
  sofie: ["BHV"],
  koen: ["Sleutel"],
  ahmed: ["BHV"],
  emre: ["Sleutel"],
};

export const ROOSTER = {
  sanne: ["09:00 tot 17:00", "09:00 tot 17:00", "09:00 tot 17:00", null, "12:00 tot 22:00", "12:00 tot 22:00", null],
  jeroen: [null, "14:00 tot 23:00", "14:00 tot 23:00", "14:00 tot 23:00", "14:00 tot 23:00", null, "10:00 tot 18:00"],
  lisa: ["10:00 tot 18:00", null, "10:00 tot 18:00", "16:00 tot 00:00", null, "16:00 tot 00:00", "10:00 tot 18:00"],
  yara: ["16:00 tot 00:00", "16:00 tot 00:00", "16:00 tot 00:00", null, null, "10:00 tot 18:00", "10:00 tot 18:00"],
  daan: [null, "10:00 tot 18:00", "16:00 tot 00:00", "10:00 tot 18:00", "16:00 tot 00:00", "16:00 tot 00:00", null],
  fleur: ["10:00 tot 18:00", "10:00 tot 18:00", null, null, "16:00 tot 00:00", "16:00 tot 00:00", "16:00 tot 00:00"],
  marta: ["16:00 tot 00:00", null, "16:00 tot 00:00", "16:00 tot 00:00", null, "10:00 tot 18:00", "10:00 tot 18:00"],
  milan: [null, null, "10:00 tot 18:00", "10:00 tot 18:00", "10:00 tot 18:00", "10:00 tot 18:00", null],
  tom: ["11:00 tot 20:00", "11:00 tot 20:00", "11:00 tot 20:00", null, null, "14:00 tot 23:00", "14:00 tot 23:00"],
  sofie: [null, "14:00 tot 23:00", "14:00 tot 23:00", "14:00 tot 23:00", "14:00 tot 23:00", null, "11:00 tot 20:00"],
  mehmet: ["17:00 tot 00:00", null, "17:00 tot 00:00", "17:00 tot 00:00", "17:00 tot 00:00", "17:00 tot 00:00", null],
  koen: ["07:00 tot 15:00", "07:00 tot 15:00", "07:00 tot 15:00", "07:00 tot 15:00", "07:00 tot 15:00", null, null],
  bas: ["08:00 tot 16:00", "08:00 tot 16:00", "08:00 tot 16:00", null, "08:00 tot 16:00", "08:00 tot 16:00", null],
  ahmed: ["07:30 tot 16:00", "07:30 tot 16:00", "07:30 tot 16:00", "07:30 tot 16:00", null, null, "09:00 tot 13:00"],
  emre: [null, "08:00 tot 16:30", "08:00 tot 16:30", "08:00 tot 16:30", "08:00 tot 16:30", "08:00 tot 16:30", null],
  pieter: ["06:00 tot 12:00", "06:00 tot 12:00", "06:00 tot 12:00", "06:00 tot 12:00", "06:00 tot 12:00", null, null],
  anouk: [null, "07:00 tot 13:00", "07:00 tot 13:00", null, "07:00 tot 13:00", "07:00 tot 13:00", "07:00 tot 13:00"],
  kim: ["17:00 tot 23:00", null, "17:00 tot 23:00", "17:00 tot 23:00", null, "17:00 tot 23:00", "17:00 tot 23:00"],
  ilse: ["09:00 tot 15:00", null, "09:00 tot 15:00", null, "09:00 tot 15:00", null, null],
  noor: [null, null, "10:00 tot 18:00", "10:00 tot 18:00", "10:00 tot 18:00", "10:00 tot 18:00", "10:00 tot 18:00"],
};

const b = (id, van, tekst, tijd, extra = {}) => ({ id, van, tekst, tijd, ...extra });

export const BERICHTEN = {
  algemeen: [
    b("a1", "sanne", "Welkom aan alle nieuwe collega's die deze week zijn begonnen. Vragen? Stel ze in het kanaal van je afdeling.", "ma 09:02", { mededeling: true, gelezen: 47 }),
    b("a2", "sanne", "Code geel voor onweer vanmiddag vanaf 15:00. Parasols op tijd dicht en losse spullen van het terras naar binnen.", "wo 08:15", { urgent: true, mededeling: true, gelezen: 31 }),
  ],
  management: [
    b("m1", "jeroen", "Het contract met de nieuwe visleverancier moet deze week getekend worden.", "di 10:12"),
    b("m2", "sanne", "Zaterdag is het terras volgeboekt. We hebben twee extra mensen nodig in de bediening.", "di 16:40"),
    b("m3", "jeroen", "Omzet gisteren 14% boven vorig jaar. Goed gedaan allemaal.", "wo 08:01"),
  ],
  bediening: [
    b("b1", "yara", "Groep van 24 personen komt om 18:00. Tafels 20 tot en met 25 graag vrijhouden.", "wo 09:10"),
    b("b2", "daan", "De pinautomaat bij de bar valt steeds uit.", "wo 10:05", { taak: "t2" }),
    b("b3", "fleur", "Wie kan zaterdag mijn late dienst overnemen?", "wo 10:30"),
  ],
  keuken: [
    b("k1", "sofie", "De messen zijn bot. Kan de slijper deze week langskomen?", "di 15:20"),
    b("k2", "tom", "Vandaag dagspecial: gegrilde zeebaars met Texelse aardappelen.", "wo 11:00"),
    b("k3", "mehmet", "Afwasmachine geeft een foutcode E4.", "wo 11:45", { urgent: true, taak: "t3" }),
  ],
  "bev-keuken": [
    b("vk1", "koen", "De koelwagen van de groenteman komt voortaan op dinsdag en vrijdag.", "ma 07:40"),
    b("vk2", "tom", "Garnalen bijna op. Voor het weekend 10 kilo extra nodig.", "wo 11:20", { taak: "t5" }),
  ],
  "bev-algemeen": [
    b("va1", "bas", "Levering bier is morgen om 08:00. Graag de achteringang vrijhouden.", "di 14:00"),
    b("va2", "fleur", "Servetten en rietjes zijn bijna op.", "wo 09:30"),
  ],
  facilitair: [
    b("f1", "ahmed", "Koelcel 2 lekt weer. Ik heb een emmer neergezet.", "wo 07:55", { urgent: true, taak: "t1" }),
    b("f2", "emre", "De vlonder bij de strandopgang ligt los. Iemand kan erover struikelen.", "wo 09:35", { suggestie: true }),
    b("f3", "pieter", "De afvalcontainers zijn vol. De ophaaldienst komt pas donderdag.", "wo 10:20"),
  ],
  schoonmaak: [
    b("sc1", "pieter", "Toiletten bij het terras zijn om 07:30 gedaan. Graag aftekenen op de lijst.", "wo 07:35"),
    b("sc2", "anouk", "Er is ranja gemorst bij tafel 12. Ik pak het nu op.", "wo 10:40"),
  ],
  woningen: [
    b("w1", "ilse", "Douche in woonunit 3 doet het niet. Bewoners kunnen tijdelijk in unit 5 douchen.", "di 20:10", { taak: "t4" }),
    b("w2", "ilse", "Schoonmaakrooster van de woonunits hangt bij de ingang.", "wo 09:00"),
  ],
  strandhuisjes: [
    b("s1", "noor", "Strandhuisje 7 en 8 zijn zaterdag vrij gekomen. Ze staan weer online.", "wo 08:40"),
    b("s2", "noor", "Sleutel van huisje 4 kwijt. Reservesleutel ligt bij de receptie.", "wo 10:50"),
  ],
};

export const TAKEN = [
  { id: "t1", titel: "Koelcel 2 lekt", afd: "facilitair", wie: "ahmed", deadline: "Vandaag", status: "bezig", urgent: true, kanaal: "facilitair" },
  { id: "t2", titel: "Pinautomaat bar valt uit", afd: "facilitair", wie: "emre", deadline: "Vandaag", status: "open", urgent: true, kanaal: "bediening" },
  { id: "t3", titel: "Afwasmachine foutcode E4", afd: "facilitair", wie: "ahmed", deadline: "Vandaag", status: "open", urgent: true, kanaal: "keuken" },
  { id: "t4", titel: "Douche woonunit 3 maken", afd: "facilitair", wie: "emre", deadline: "Morgen", status: "open", urgent: false, kanaal: "woningen" },
  { id: "t5", titel: "10 kilo garnalen bestellen", afd: "bev-keuken", wie: "koen", deadline: "Vrijdag", status: "open", urgent: false, kanaal: "bev-keuken" },
  { id: "t6", titel: "Tafels 20 tot en met 25 klaarzetten", afd: "bediening", wie: "lisa", deadline: "Vandaag 17:30", status: "open", urgent: false, kanaal: "bediening" },
  { id: "t7", titel: "Menukaarten nieuwe dagspecial printen", afd: "bediening", wie: "lisa", deadline: "Vandaag", status: "klaar", urgent: false, kanaal: "bediening" },
  { id: "t8", titel: "Mise en place voor groep van 24", afd: "keuken", wie: "tom", deadline: "Vandaag 17:00", status: "bezig", urgent: false, kanaal: "keuken" },
  { id: "t9", titel: "Messen naar de slijper", afd: "keuken", wie: "tom", deadline: "Vrijdag", status: "open", urgent: false, kanaal: "keuken" },
  { id: "t10", titel: "Contract visleverancier tekenen", afd: "management", wie: "sanne", deadline: "Vrijdag", status: "open", urgent: false, kanaal: "management" },
  { id: "t11", titel: "Twee extra mensen zaterdag regelen", afd: "management", wie: "sanne", deadline: "Donderdag", status: "bezig", urgent: false, kanaal: "management" },
  { id: "t13", titel: "Terras opruimen na het onweer", afd: "bediening", wie: "marta", deadline: "Vandaag 18:00", status: "open", urgent: false, kanaal: "bediening" },
  { id: "t14", titel: "Extra ronde toiletten terras", afd: "schoonmaak", wie: "anouk", deadline: "Vandaag 14:00", status: "open", urgent: false, kanaal: "schoonmaak" },
  { id: "t12", titel: "Strandhuisje 4 nieuwe sleutel", afd: "strandhuisjes", wie: "noor", deadline: "Morgen", status: "open", urgent: false, kanaal: "strandhuisjes" },
];

export const VERZOEKEN = [
  { id: "v1", soort: "Dienst ruilen", wie: "fleur", dag: 5, met: "marta", reden: "Wil haar late dienst ruilen met de dagdienst van Marta. Marta vindt het goed.", status: "open" },
  { id: "v2", soort: "Vrij vragen", wie: "tom", dag: 6, reden: "Verjaardag van mijn moeder.", status: "open" },
  { id: "v3", soort: "Vrij vragen", wie: "lisa", dag: 3, reden: "Afspraak bij de tandarts.", status: "open" },
];

export const CHECKLISTS = {
  bediening: { Openen: ["Terrasmeubels neerzetten", "Parasols open (bij weinig wind)", "Kassa en pinautomaat aan", "Menukaarten en dagspecial op tafel", "Koelkasten bar controleren"], Sluiten: ["Terras leeg en parasols dicht", "Kassa tellen", "Bar schoon en koelkasten vol", "Lichten en muziek uit"] },
  keuken: { Openen: ["Temperatuur koelcellen noteren", "Mise en place controleren", "Vis en vers controleren op datum"], Sluiten: ["Alles afgedekt en gelabeld", "Vloer en werkbanken schoon", "Temperatuur koelcellen noteren", "Gas en afzuiging uit"] },
  facilitair: { Openen: ["Rondje over het terrein", "Strandopgang controleren"], Sluiten: ["Hekken op slot"] },
  schoonmaak: { Openen: ["Toiletten schoon en bijgevuld", "Terras en vlonder geveegd", "Prullenbakken leeg"], Sluiten: ["Toiletten schoon", "Afval naar de containers", "Vloer zaal gedweild"] },
  management: { Openen: ["Bezetting van vandaag controleren", "Reserveringen doornemen", "Weerbericht in Algemeen zetten"], Sluiten: ["Omzet noteren", "Rooster morgen controleren"] },
};

export const STANDAARD_AF = {
  "bediening|Openen": { 0: "Lisa 09:58", 1: "Lisa 10:01", 2: "Milan 10:03" },
  "keuken|Openen": { 0: "Tom 11:02" },
  "facilitair|Openen": { 0: "Ahmed 07:40", 1: "Ahmed 07:52" },
  "schoonmaak|Openen": { 0: "Pieter 07:30", 1: "Pieter 07:45" },
  "management|Openen": { 0: "Sanne 09:05", 1: "Sanne 09:10" },
};

export const MELDINGEN = [
  { id: "n1", kanaal: "algemeen", tekst: "Code geel voor onweer vanaf 15:00", tijd: "08:15", soort: "urgent" },
  { id: "n2", kanaal: "facilitair", tekst: "Koelcel 2 lekt weer", tijd: "07:55", soort: "urgent" },
  { id: "n3", kanaal: "keuken", tekst: "Nieuwe taak: Afwasmachine foutcode E4", tijd: "11:46", soort: "taak" },
  { id: "n4", kanaal: "bediening", tekst: "Nieuwe taak: Tafels 20 tot en met 25 klaarzetten", tijd: "09:12", soort: "taak" },
];

// Woorden waaraan de digitale collega herkent dat iets een taak is, en voor welke afdeling
export const HERKENNING = [
  { woorden: ["lekt", "lek", "kapot", "stuk", "verstopt", "doet het niet", "los", "valt uit", "foutcode", "storing", "lamp"], afd: "facilitair" },
  { woorden: ["op is", "bijna op", "leeg", "bestellen", "tekort", "nodig"], afd: "bev-algemeen" },
  { woorden: ["woonunit", "unit "], afd: "woningen" },
  { woorden: ["gemorst", "vies", "schoonmaken", "dweilen", "wc ", "toilet"], afd: "schoonmaak" },
  { woorden: ["strandhuisje", "huisje"], afd: "strandhuisjes" },
];

// Vertalingen die de digitale collega maakt voor wie de app in het Engels leest
export const VERTALINGEN = {
  a1: "Welcome to all new colleagues who started this week. Questions? Ask them in your department's channel.",
  a2: "Code yellow for thunderstorms this afternoon from 15:00. Close the parasols in time and bring loose items inside from the terrace.",
  m1: "The contract with the new fish supplier must be signed this week.",
  m2: "Saturday the terrace is fully booked. We need two extra people in service.",
  m3: "Revenue yesterday 14% above last year. Well done everyone.",
  b1: "Group of 24 arriving at 18:00. Please keep tables 20 to 25 free.",
  b2: "The card machine at the bar keeps shutting down.",
  b3: "Who can take over my late shift on Saturday?",
  k1: "The knives are blunt. Can the sharpener come by this week?",
  k2: "Today's special: grilled sea bass with Texel potatoes.",
  k3: "Dishwasher shows error code E4.",
  vk1: "The vegetable supplier's refrigerated truck now comes on Tuesday and Friday.",
  vk2: "Shrimp almost gone. We need 10 extra kilos for the weekend.",
  va1: "Beer delivery is tomorrow at 08:00. Please keep the back entrance clear.",
  va2: "Napkins and straws are almost gone.",
  f1: "Cold room 2 is leaking again. I put a bucket under it.",
  f2: "The boardwalk at the beach entrance is loose. Someone could trip over it.",
  f3: "The waste containers are full. Collection only comes on Thursday.",
  sc1: "The toilets at the terrace were done at 07:30. Please sign off on the list.",
  sc2: "Someone spilled lemonade at table 12. I'm cleaning it up now.",
  w1: "Shower in living unit 3 is broken. Residents can shower in unit 5 for now.",
  w2: "The cleaning schedule for the living units is posted at the entrance.",
  s1: "Beach huts 7 and 8 became available on Saturday. They are back online.",
  s2: "Key to hut 4 is lost. The spare key is at reception.",
};

// Cijfers van deze week voor de leiding (verzonnen)
export const WEEK = {
  takenAf: 38,
  takenAfVorige: 29,
  opgepaktMinuten: 22,
  opgepaktVorige: 41,
  mededelingGelezen: 88,
  storingen: [["Koelcellen", 6], ["Pinautomaten", 4], ["Woonunits", 3], ["Strandopgang", 2]],
  perDag: [5, 7, 6, 4, 8, 5, 3],
};

// Weer op het strand (voorbeeld). Wind is voor het terras het belangrijkst.
export const WEER = { wind: "ZW 5", windstoten: 7, temp: 21, lucht: "zon en wolken", zee: 18, advies: "Parasols dicht bij windkracht 6 of meer" };

export const TALEN = [["nl", "Nederlands"], ["en", "English"]];
