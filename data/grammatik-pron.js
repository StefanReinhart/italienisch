// Pronomen-Kurs: Personalpronomen, besitzanzeigende Pronomen, Objekt-, Reflexiv- und betonte Pronomen, ci.
// Aufbau wie die anderen Kurse (siehe KURSE_LISTE in grammatik-a1.js): Lückensätze (LUECKEN), Bausteine, Regelseite, feste Wendungen (Gruppe p_pron in phrasen.js).
Object.assign(window.LUECKEN, {
  pron_person: { titel: "Personalpronomen: io, tu, lui, lei, noi, voi, loro", saetze: [
    { s: "___ sono italiano, e tu?", e: "sono + Einzahl → io (ich). Meist lässt man io weg (Sono italiano); mit io betont man: Ich – und du?", o: ["Io", "Tu", "Lui", "Loro"], a: "Io", de: "Ich bin Italiener, und du?" },
    { s: "___ parli molto bene!", e: "parli → tu (du). Die Endung -i verrät schon: du.", o: ["Tu", "Io", "Lei", "Noi"], a: "Tu", de: "Du sprichst sehr gut!" },
    { s: "Paolo? ___ è alto e biondo.", e: "lui = er. Eine Frau wäre lei (sie): Anna? Lei è alta e bionda.", o: ["Lui", "Lei", "Loro", "Noi"], a: "Lui", de: "Paolo? Er ist groß und blond." },
    { s: "Anna e Giulia? ___ sono sorelle.", e: "mehrere Personen (ohne mich) → loro = sie (Mehrzahl).", o: ["Loro", "Lei", "Noi", "Voi"], a: "Loro", de: "Anna und Giulia? Sie sind Schwestern." },
    { s: "Marco ed io? ___ abitiamo a Berlino.", e: "abitiamo → noi (wir).", o: ["Noi", "Voi", "Loro", "Io"], a: "Noi", de: "Marco und ich? Wir wohnen in Berlin." },
    { s: "Ragazzi, ___ avete fame?", e: "avete → voi (ihr).", o: ["voi", "noi", "loro", "tu"], a: "voi", de: "Jungs, habt ihr Hunger?" },
    { s: "Signora Rossi, ___ è di Milano?", e: "Höflich „Sie“ = Lei (großes L, mit der er/sie-Form des Verbs). Zu Freunden: Tu sei di Milano?", o: ["Lei", "Tu", "Io", "Noi"], a: "Lei", de: "Frau Rossi, sind Sie aus Mailand?" },
    { s: "Tu sei stanco? – Sì, ___ sono molto stanco.", e: "Die Antwort in der ich-Form: io sono.", o: ["io", "tu", "lui", "noi"], a: "io", de: "Bist du müde? – Ja, ich bin sehr müde." },
    { s: "___ abitano a Napoli e lavorano in banca.", e: "abitano / lavorano → loro (sie, Mehrzahl).", o: ["Loro", "Noi", "Voi", "Lui"], a: "Loro", de: "Sie wohnen in Neapel und arbeiten bei einer Bank." }
  ]},
  pron_poss1: { titel: "mio, tuo, suo: mein, dein, sein / ihr", saetze: [
    { s: "Questo è ___ libro.", e: "libro ist männlich, Einzahl → il mio libro. mio / mia / miei / mie richten sich nach der Sache, nicht nach dem Besitzer.", o: ["il mio", "la mia", "i miei", "le mie"], a: "il mio", de: "Das ist mein Buch." },
    { s: "Io ho una borsa nuova: ___ borsa è rossa.", e: "ich → mio; borsa ist weiblich → la mia.", o: ["la mia", "la tua", "la sua", "la nostra"], a: "la mia", de: "Ich habe eine neue Tasche: meine Tasche ist rot." },
    { s: "Tu hai un cane: ___ cane è simpatico.", e: "du → tuo; cane ist männlich → il tuo.", o: ["il tuo", "il mio", "il suo", "il nostro"], a: "il tuo", de: "Du hast einen Hund: dein Hund ist sympathisch." },
    { s: "Ho due fratelli: ___ fratelli abitano a Roma.", e: "Mehrzahl, männlich → i miei (nicht „i mii“).", o: ["i miei", "le mie", "il mio", "la mia"], a: "i miei", de: "Ich habe zwei Brüder: meine Brüder wohnen in Rom." },
    { s: "Maria ha una macchina nuova: ___ macchina è veloce.", e: "suo = sein / ihr (ein Besitzer). Es richtet sich nach macchina (weiblich) → la sua – egal ob der Besitzer ein Mann oder eine Frau ist.", o: ["la sua", "la mia", "la tua", "la loro"], a: "la sua", de: "Maria hat ein neues Auto: ihr Auto ist schnell." },
    { s: "Dove sono ___ chiavi, Marco?", e: "du → tuo; chiavi = weiblich, Mehrzahl → le tue.", o: ["le tue", "i tuoi", "la tua", "il tuo"], a: "le tue", de: "Wo sind deine Schlüssel, Marco?" },
    { s: "Signora, ecco ___ passaporto.", e: "Höflich zu einer Person (Lei) → suo: il suo passaporto = Ihr Pass. Zu Freunden sagt man il tuo.", o: ["il suo", "il mio", "il nostro", "il loro"], a: "il suo", de: "Hier ist Ihr Pass, Signora." },
    { s: "Paolo ha una moglie e due figli: ___ figli studiano.", e: "Mehrzahl, männlich → i suoi. Ein Besitzer (Paolo) → suo, nicht loro.", o: ["i suoi", "i loro", "i nostri", "i miei"], a: "i suoi", de: "Paolo hat eine Frau und zwei Kinder: seine Kinder studieren." }
  ]},
  pron_poss2: { titel: "nostro, vostro, loro: unser, euer, ihr", saetze: [
    { s: "Noi abbiamo una casa: ___ casa è piccola.", e: "noi → nostro; casa ist weiblich → la nostra.", o: ["la nostra", "la vostra", "la loro", "la mia"], a: "la nostra", de: "Wir haben ein Haus: unser Haus ist klein." },
    { s: "Voi avete due figli: ___ figli sono simpatici.", e: "voi → vostro; Mehrzahl, männlich → i vostri.", o: ["i vostri", "i nostri", "i loro", "i miei"], a: "i vostri", de: "Ihr habt zwei Kinder: eure Kinder sind sympathisch." },
    { s: "Marco e Anna hanno un cane: ___ cane è grande.", e: "loro = ihr (mehrere Besitzer) und ändert sich nie: il loro, la loro, i loro, le loro.", o: ["il loro", "il suo", "il nostro", "il vostro"], a: "il loro", de: "Marco und Anna haben einen Hund: ihr Hund ist groß." },
    { s: "Noi abbiamo due figli: ___ figli studiano a Roma.", e: "noi, Mehrzahl männlich → i nostri.", o: ["i nostri", "le nostre", "i vostri", "i loro"], a: "i nostri", de: "Wir haben zwei Kinder: unsere Kinder studieren in Rom." },
    { s: "Voi avete una macchina: ___ macchina è nuova?", e: "voi, weiblich Einzahl → la vostra.", o: ["la vostra", "la nostra", "la loro", "la tua"], a: "la vostra", de: "Ihr habt ein Auto: ist euer Auto neu?" },
    { s: "Loro hanno tre amiche: ___ amiche sono di Roma.", e: "loro bleibt gleich, nur der Artikel ändert sich: le loro amiche.", o: ["le loro", "i loro", "le sue", "le nostre"], a: "le loro", de: "Sie haben drei Freundinnen: ihre Freundinnen sind aus Rom." },
    { s: "Voi siete tedeschi: ___ lingua è il tedesco.", e: "voi → vostro; lingua ist weiblich → la vostra.", o: ["la vostra", "la nostra", "la loro", "la mia"], a: "la vostra", de: "Ihr seid Deutsche: eure Sprache ist Deutsch." },
    { s: "Anna ed io abbiamo un gatto: ___ gatto dorme sempre.", e: "Anna und ich = noi → il nostro (gatto ist männlich).", o: ["il nostro", "il loro", "il vostro", "il suo"], a: "il nostro", de: "Anna und ich haben eine Katze: unsere Katze schläft immer." }
  ]},
  pron_poss3: { titel: "Artikel oder nicht? mia madre – i miei genitori", saetze: [
    { s: "___ madre è italiana.", e: "Einzahl + enge Familie (ohne weiteres Wort) → ohne Artikel: mia madre, tuo padre, suo fratello.", o: ["Mia", "La mia", "Mio", "Il mio"], a: "Mia", de: "Meine Mutter ist Italienerin." },
    { s: "___ genitori abitano a Berlino.", e: "Mehrzahl → mit Artikel: i miei genitori. Ohne Artikel gilt es nur in der Einzahl (mio padre).", o: ["I miei", "Miei", "Mie", "Le mie"], a: "I miei", de: "Meine Eltern wohnen in Berlin." },
    { s: "Ecco ___ padre.", e: "Einzahl + Familie → ohne Artikel: mio padre. (il mio padre sagt man nicht.)", o: ["mio", "il mio", "la mia", "mia"], a: "mio", de: "Hier ist mein Vater." },
    { s: "Dove sono ___ figli, signora?", e: "Mehrzahl → mit Artikel; höflich (Lei) → suo: i suoi figli.", o: ["i suoi", "suoi", "i tuoi", "tuoi"], a: "i suoi", de: "Wo sind Ihre Kinder, Signora?" },
    { s: "___ amico Marco è di Roma.", e: "amico gehört nicht zur engsten Familie → mit Artikel: il mio amico.", o: ["Il mio", "Mio", "La mia", "Mia"], a: "Il mio", de: "Mein Freund Marco kommt aus Rom." },
    { s: "Anna e Marco hanno un padre: ___ padre è medico.", e: "loro ist die Ausnahme: immer mit Artikel, auch bei der Familie – il loro padre.", o: ["il loro", "loro", "suo", "il suo"], a: "il loro", de: "Anna und Marco haben einen Vater: ihr Vater ist Arzt." },
    { s: "Vado da ___ nonno.", e: "da mio nonno – Einzahl, Familie → ohne Artikel.", o: ["mio", "il mio", "la mia", "mia"], a: "mio", de: "Ich gehe zu meinem Opa." },
    { s: "Questa è ___ casa.", e: "Dinge haben den Artikel: la mia casa. Nur die enge Familie macht eine Ausnahme.", o: ["la mia", "mia", "il mio", "mio"], a: "la mia", de: "Das ist mein Haus." }
  ]},
  pron_obj: { titel: "mi, ti, ci, vi, lo, la, li, le: mir, dir, uns, euch, ihn, sie", saetze: [
    { s: "Marco, ___ presento Anna.", e: "ti = dir (du): Ti presento Anna. = Ich stelle dir Anna vor.", o: ["ti", "mi", "ci", "vi"], a: "ti", de: "Marco, ich stelle dir Anna vor." },
    { s: "Signora, ___ presento mio marito.", e: "Höflich (Sie) → Le: Le presento mio marito. Zu Freunden: Ti presento …", o: ["Le", "Mi", "Ci", "Vi"], a: "Le", de: "Signora, ich stelle Ihnen meinen Mann vor." },
    { s: "Scusa, non ___ capisco.", e: "du (scusa) → ti: non ti capisco = ich verstehe dich nicht.", o: ["ti", "mi", "ci", "si"], a: "ti", de: "Entschuldige, ich verstehe dich nicht." },
    { s: "Mi puoi aiutare? – Certo, ___ aiuto volentieri.", e: "Du hast mich gefragt → ich helfe dir → ti aiuto.", o: ["ti", "mi", "ci", "si"], a: "ti", de: "Kannst du mir helfen? – Klar, ich helfe dir gern." },
    { s: "Vuoi il caffè? – Sì, ___ prendo volentieri.", e: "il caffè = männlich, Einzahl → lo: Lo prendo. (la = weiblich, li / le = Mehrzahl)", o: ["lo", "la", "li", "le"], a: "lo", de: "Willst du Kaffee? – Ja, ich nehme ihn gern." },
    { s: "Ti piace la torta? – Sì, ___ mangio volentieri.", e: "la torta = weiblich, Einzahl → la: La mangio.", o: ["la", "lo", "li", "le"], a: "la", de: "Magst du den Kuchen? – Ja, ich esse ihn gern." },
    { s: "Dove sono le chiavi? Non ___ trovo.", e: "le chiavi = weiblich, Mehrzahl → le: Non le trovo.", o: ["le", "li", "la", "lo"], a: "le", de: "Wo sind die Schlüssel? Ich finde sie nicht." },
    { s: "Conosci Marco? – Sì, ___ conosco bene.", e: "Marco = männlich → lo: Lo conosco bene.", o: ["lo", "la", "li", "le"], a: "lo", de: "Kennst du Marco? – Ja, ich kenne ihn gut." },
    { s: "Scusi, ___ può aiutare? Non trovo la stazione.", e: "Ich bitte um Hilfe für mich → mi: Mi può aiutare?", o: ["mi", "ti", "ci", "si"], a: "mi", de: "Entschuldigung, können Sie mir helfen? Ich finde den Bahnhof nicht." },
    { s: "Ragazzi, ___ aspetto qui!", e: "euch (mehrere) → vi: Vi aspetto qui!", o: ["vi", "ti", "mi", "ci"], a: "vi", de: "Jungs, ich warte hier auf euch!" }
  ]},
  pron_refl: { titel: "Reflexiv: mi chiamo, mi alzo, ti senti", saetze: [
    { s: "Come ti chiami? – ___ chiamo Marco.", e: "Reflexiv: io → mi chiamo (wörtlich: ich rufe mich Marco).", o: ["Mi", "Ti", "Si", "Ci"], a: "Mi", de: "Wie heißt du? – Ich heiße Marco." },
    { s: "Lei ___ chiama Anna.", e: "er / sie / Sie → si chiama.", o: ["si", "mi", "ti", "ci"], a: "si", de: "Sie heißt Anna." },
    { s: "Noi ___ chiamiamo Rossi.", e: "noi → ci chiamiamo (ci = uns).", o: ["ci", "mi", "ti", "si"], a: "ci", de: "Wir heißen Rossi." },
    { s: "Voi come ___ chiamate?", e: "voi → vi chiamate.", o: ["vi", "ci", "si", "ti"], a: "vi", de: "Wie heißt ihr?" },
    { s: "Loro ___ chiamano Marco e Luca.", e: "loro → si chiamano.", o: ["si", "ci", "vi", "mi"], a: "si", de: "Sie heißen Marco und Luca." },
    { s: "Tu a che ora ___ svegli?", e: "tu → ti: ti svegli = du wachst auf.", o: ["ti", "mi", "si", "ci"], a: "ti", de: "Um wie viel Uhr wachst du auf?" },
    { s: "Io ___ alzo alle sette.", e: "io → mi: mi alzo = ich stehe auf (wörtlich: ich hebe mich).", o: ["mi", "ti", "si", "ci"], a: "mi", de: "Ich stehe um sieben Uhr auf." },
    { s: "Marco ___ lava le mani.", e: "er → si: si lava le mani = er wäscht sich die Hände.", o: ["si", "mi", "ti", "ci"], a: "si", de: "Marco wäscht sich die Hände." },
    { s: "Come ___ senti? – Mi sento bene.", e: "du → ti: ti senti = du fühlst dich.", o: ["ti", "si", "mi", "ci"], a: "ti", de: "Wie fühlst du dich? – Ich fühle mich gut." }
  ]},
  pron_betont: { titel: "me, te, lui, lei, noi, voi, loro: nach con, per, da, tra", saetze: [
    { s: "Vieni con ___ al cinema?", e: "Nach Präpositionen steht me / te (nicht io / tu): con me, per te.", o: ["me", "io", "mi", "te"], a: "me", de: "Kommst du mit mir ins Kino?" },
    { s: "Questo regalo è per ___, Anna.", e: "per + du → per te.", o: ["te", "tu", "ti", "me"], a: "te", de: "Dieses Geschenk ist für dich, Anna." },
    { s: "Chi è? – Sono ___!", e: "Nach essere steht io (nicht me): Sono io! = Ich bin's! Nur nach Präpositionen heißt es me.", o: ["io", "me", "mi", "mio"], a: "io", de: "Wer ist da? – Ich bin's!" },
    { s: "A ___ piace il caffè, e a te?", e: "a me piace = mir schmeckt / gefällt (betont: a me, a te, a lui …).", o: ["me", "io", "mi", "ti"], a: "me", de: "Mir schmeckt Kaffee, und dir?" },
    { s: "Marco ci aspetta: stasera andiamo da ___.", e: "da + er → da lui.", o: ["lui", "lei", "lo", "li"], a: "lui", de: "Marco erwartet uns: heute Abend gehen wir zu ihm." },
    { s: "Tra ___ e te non ci sono segreti.", e: "tra / fra + Pronomen → me, te: tra me e te = zwischen mir und dir.", o: ["me", "io", "mi", "mio"], a: "me", de: "Zwischen mir und dir gibt es keine Geheimnisse." },
    { s: "Noi andiamo al mare. Venite con ___?", e: "con + wir → con noi.", o: ["noi", "ci", "lui", "loro"], a: "noi", de: "Wir fahren ans Meer. Kommt ihr mit uns?" },
    { s: "Signora, questo libro è per ___.", e: "Höflich: per Lei (großes L) = für Sie.", o: ["Lei", "te", "lui", "voi"], a: "Lei", de: "Signora, dieses Buch ist für Sie." }
  ]},
  pron_ci: { titel: "ci: dort, dorthin, uns", saetze: [
    { s: "Vai a Roma? – Sì, ___ vado domani.", e: "ci = dorthin (ersetzt den Ort): Ci vado = Ich fahre hin.", o: ["ci", "lo", "la", "ne"], a: "ci", de: "Fährst du nach Rom? – Ja, ich fahre morgen hin." },
    { s: "Sei a casa? – Sì, ___ sono.", e: "ci sono = ich bin da (dort).", o: ["ci", "lo", "la", "si"], a: "ci", de: "Bist du zu Hause? – Ja, ich bin da." },
    { s: "___ sono molti turisti in città.", e: "ci sono = es gibt (Mehrzahl). Einzahl: c'è.", o: ["Ci", "Si", "Lo", "Mi"], a: "Ci", de: "In der Stadt gibt es viele Touristen." },
    { s: "Vado in palestra: ___ vado il lunedì e il giovedì.", e: "ci = dorthin (in die Palestra).", o: ["ci", "lo", "la", "mi"], a: "ci", de: "Ich gehe ins Fitnessstudio: ich gehe montags und donnerstags hin." },
    { s: "Ciao! A domani: ___ vediamo domani!", e: "ci vediamo = wir sehen uns (ci = uns).", o: ["ci", "lo", "mi", "si"], a: "ci", de: "Tschüss! Bis morgen: wir sehen uns morgen!" },
    { s: "Conosco Napoli: ___ abito da dieci anni.", e: "ci = dort: ci abito = ich wohne dort.", o: ["ci", "lo", "la", "ne"], a: "ci", de: "Ich kenne Neapel: ich wohne seit zehn Jahren dort." }
  ]},
  pron_mix: { titel: "Pronomen gemischt", saetze: [
    { s: "___ chiamo Marco e ___ sono di Roma.", e: "Mi chiamo = ich heiße (reflexiv), io sono = ich bin (Subjekt).", o: ["Mi … io", "Ti … tu", "Si … lui", "Ci … noi"], a: "Mi … io", de: "Ich heiße Marco und ich bin aus Rom." },
    { s: "Marco, questa è Anna: ___ presento ___ amica.", e: "ti = dir; la mia amica (eine Freundin ist kein Familienmitglied → mit Artikel).", o: ["ti … la mia", "mi … la tua", "ti … mia", "si … la sua"], a: "ti … la mia", de: "Marco, das ist Anna: ich stelle dir meine Freundin vor." },
    { s: "___ alziamo alle sei: la ___ giornata comincia presto.", e: "noi → ci alziamo; la nostra giornata.", o: ["Ci … nostra", "Mi … mia", "Vi … vostra", "Si … loro"], a: "Ci … nostra", de: "Wir stehen um sechs auf: unser Tag beginnt früh." },
    { s: "Vuoi venire con ___? – Sì, vengo con ___.", e: "Nach con steht me / te: con me, con te.", o: ["me … te", "io … tu", "mi … ti", "me … tu"], a: "me … te", de: "Willst du mit mir kommen? – Ja, ich komme mit dir." },
    { s: "___ madre ha due sorelle: ___ sorelle abitano a Roma.", e: "mia madre (Einzahl, Familie: ohne Artikel) – le sue sorelle (Mehrzahl: mit Artikel).", o: ["Mia … le sue", "La mia … sue", "Mia … sue", "La mia … le sue"], a: "Mia … le sue", de: "Meine Mutter hat zwei Schwestern: ihre Schwestern wohnen in Rom." },
    { s: "Dove sono Anna e Marco? Non ___ vedo.", e: "Anna und Marco = mehrere Personen (gemischt) → li: Non li vedo.", o: ["li", "le", "lo", "la"], a: "li", de: "Wo sind Anna und Marco? Ich sehe sie nicht." },
    { s: "Voi ___ divertite? – Sì, ___ divertiamo molto!", e: "voi → vi divertite; noi → ci divertiamo.", o: ["vi … ci", "ci … vi", "si … ci", "vi … si"], a: "vi … ci", de: "Habt ihr Spaß? – Ja, wir haben viel Spaß!" },
    { s: "Questo regalo è per ___: è ___ compleanno!", e: "per te (nach Präposition: te); il tuo compleanno (Sache → mit Artikel).", o: ["te … il tuo", "tu … il tuo", "te … tuo", "ti … il tuo"], a: "te … il tuo", de: "Das Geschenk ist für dich: es ist dein Geburtstag!" },
    { s: "Signora, ___ presento ___ marito.", e: "Le = Ihnen (höflich); mio marito (Einzahl, Familie → ohne Artikel).", o: ["Le … mio", "Le … il mio", "Mi … mio", "Vi … mio"], a: "Le … mio", de: "Signora, ich stelle Ihnen meinen Mann vor." },
    { s: "Noi ___ conosciamo da due anni: ___ amicizia è importante.", e: "noi → ci conosciamo (uns); la nostra amicizia.", o: ["ci … la nostra", "vi … la vostra", "si … la loro", "mi … la mia"], a: "ci … la nostra", de: "Wir kennen uns seit zwei Jahren: unsere Freundschaft ist wichtig." }
  ]}
});

const PRONOMEN_KURS = [
  { id: "person", sym: "🙋", name: "io, tu, lui, lei: wer ist es?", text: "io sono, tu sei, Lei è – und wann man das Pronomen weglässt",
    saetze: ["pron_person"], regeln: ["person"],
    wendungen: ["Io sono tedesco, e tu?", "Tu sei italiana?", "Lui è mio fratello.", "Lei è la mia amica.", "Noi abitiamo a Berlino.", "Voi siete di Roma?", "Loro sono i miei genitori.", "Lei è di Milano?", "Sono io!"] },
  { id: "poss1", sym: "👜", name: "mio, tuo, suo: mein, dein, sein", text: "il mio libro, la tua borsa, i suoi figli – die Form richtet sich nach der Sache",
    saetze: ["pron_poss1"], regeln: ["poss1"],
    wendungen: ["Questo è il mio libro.", "Dov'è la tua borsa?", "Ecco il suo passaporto.", "I miei amici sono qui.", "Le tue chiavi sono sul tavolo.", "Il mio telefono non funziona."] },
  { id: "poss2", sym: "👨‍👩‍👧", name: "nostro, vostro, loro: unser, euer, ihr", text: "la nostra casa, i vostri figli, il loro cane – loro ändert sich nie",
    saetze: ["pron_poss2"], regeln: ["poss2"],
    wendungen: ["Questa è la nostra casa.", "Dove sono le vostre valigie?", "Il loro cane è grande.", "I nostri figli studiano a Roma."] },
  { id: "poss3", sym: "🧓", name: "Artikel oder nicht?", text: "mia madre, aber i miei genitori – und il loro padre",
    saetze: ["pron_poss3"], regeln: ["poss3"],
    wendungen: ["mia madre", "mio padre", "tua sorella", "suo fratello", "i miei genitori", "il mio amico Marco", "la mia amica Anna", "il loro padre", "la mia mamma"] },
  { id: "obj", sym: "🤝", name: "mi, ti, lo, la: mir, dir, ihn, sie", text: "Mi puoi aiutare? · Ti presento Anna · Lo prendo",
    saetze: ["pron_obj"], regeln: ["obj"],
    wendungen: ["Mi puoi aiutare?", "Ti presento Anna.", "Le presento Anna.", "Non ti capisco.", "Ti piace?", "Mi dispiace.", "Ti chiamo domani.", "Vi aspetto qui.", "Lo prendo.", "La prendo.", "Li prendo.", "Le prendo.", "Non lo trovo.", "Non lo so."] },
  { id: "refl", sym: "🪞", name: "mi chiamo, mi alzo: reflexiv", text: "Wie heißt du? – Mi chiamo … · Mi alzo alle sette",
    saetze: ["pron_refl"], regeln: ["refl"],
    wendungen: ["Come ti chiami?", "Mi chiamo Marco.", "Si chiama Anna.", "Ci chiamiamo Rossi.", "Mi alzo alle sette.", "Ti lavi le mani.", "Mi sento bene.", "Come ti senti?", "Mi diverto molto."] },
  { id: "betont", sym: "👉", name: "con me, per te, da lui: betonte Pronomen", text: "nach Präpositionen: me, te, lui, lei, noi, voi, loro",
    saetze: ["pron_betont"], regeln: ["betont"],
    wendungen: ["Vieni con me?", "Questo è per te.", "Vengo con voi.", "Vado da lui.", "A me piace il caffè.", "E a te?", "Tra me e te", "Siamo noi!"] },
  { id: "ci", sym: "📍", name: "ci: dort, dorthin, uns", text: "Ci vado domani · Ci sono molti turisti · Ci vediamo!",
    saetze: ["pron_ci"], regeln: ["ci"],
    wendungen: ["Ci vado domani.", "Ci sono molti turisti.", "Ci siamo.", "Ci vediamo!", "Ci vediamo domani!"] },
  { id: "alle", sym: "🎲", name: "Alles zusammen", text: "alle Pronomen gemischt",
    saetze: ["pron_mix"], regeln: ["uebersicht"],
    wendungen: [] }
];

// Das erste Wort der Wendung, das hier steht, wird abgefragt – zusammen mit seinen „Nachbarn“ zur Auswahl
const PRONOMEN_VERWECHSLUNG = {
  io: ["tu", "lui", "noi"], tu: ["io", "lei", "voi"], lui: ["lei", "loro", "io"], lei: ["lui", "loro", "tu"], noi: ["voi", "loro", "io"], voi: ["noi", "loro", "tu"], loro: ["lui", "noi", "voi"],
  mio: ["tuo", "suo", "mia"], mia: ["tua", "sua", "mio"], miei: ["tuoi", "suoi", "mie"], mie: ["tue", "sue", "miei"],
  tuo: ["mio", "suo", "tua"], tua: ["mia", "sua", "tuo"], tuoi: ["miei", "suoi", "tue"], tue: ["mie", "sue", "tuoi"],
  suo: ["mio", "tuo", "sua"], sua: ["mia", "tua", "suo"], suoi: ["miei", "tuoi", "sue"], sue: ["mie", "tue", "suoi"],
  nostro: ["vostro", "loro", "mio"], nostra: ["vostra", "loro", "mia"], nostri: ["vostri", "loro", "miei"], nostre: ["vostre", "loro", "mie"],
  vostro: ["nostro", "loro", "tuo"], vostra: ["nostra", "loro", "tua"], vostri: ["nostri", "loro", "tuoi"], vostre: ["nostre", "loro", "tue"],
  mi: ["ti", "ci", "si"], ti: ["mi", "ci", "si"], ci: ["mi", "vi", "si"], vi: ["ci", "ti", "si"], si: ["mi", "ti", "ci"],
  lo: ["la", "li", "mi"], la: ["lo", "le", "ti"], li: ["le", "lo", "la"], le: ["li", "la", "lo"],
  me: ["te", "io", "mi"], te: ["me", "tu", "ti"]
};

// ---------- Regelseite ----------
window.GRAMMATIK_HILFE = window.GRAMMATIK_HILFE || {};
window.GRAMMATIK_HILFE.pron = `<p>Pronomen sind die kleinen Wörter für Personen und Sachen: <i>ich, mein, mir, mich</i>. Im Italienischen sind sie oft kurz und stehen manchmal vor dem Verb. Die Abschnitte folgen den Bausteinen im 👤 Pronomen-Kurs.</p>

<h3 data-teil="person">1. io, tu, lui, lei, noi, voi, loro</h3>
<table class="tab"><tr><td>io</td><td>ich</td><td>(io) sono</td></tr>
<tr><td>tu</td><td>du</td><td>(tu) sei</td></tr>
<tr><td>lui / lei</td><td>er / sie</td><td>(lui / lei) è</td></tr>
<tr><td><b>Lei</b></td><td>Sie (höflich, großes L)</td><td>(Lei) è</td></tr>
<tr><td>noi</td><td>wir</td><td>(noi) siamo</td></tr>
<tr><td>voi</td><td>ihr</td><td>(voi) siete</td></tr>
<tr><td>loro</td><td>sie (Mehrzahl)</td><td>(loro) sono</td></tr></table>
<p><b>Meist lässt man das Pronomen weg</b> – die Verbendung verrät die Person: <i>Sono tedesco. Parli italiano. Abitiamo a Berlino.</i> Man setzt es, um etwas zu <b>betonen</b> oder zu unterscheiden: <i>Io sono tedesco, e tu?</i> · <i>Lui parla, lei ascolta.</i></p>
<p><b>du oder Sie?</b> Freunde, Familie, Kinder: <i>tu</i>. Fremde, Ältere, Geschäfte: <i>Lei</i> (mit der er/sie-Form des Verbs): <i>Lei è di Milano?</i> Mehrere Personen: immer <i>voi</i>.</p>

<h3 data-teil="poss1">2. mio, tuo, suo: mein, dein, sein / ihr</h3>
<table class="tab"><tr><th></th><th>männlich</th><th>weiblich</th><th>m. Mehrzahl</th><th>w. Mehrzahl</th></tr>
<tr><td>mein</td><td>il <b>mio</b></td><td>la <b>mia</b></td><td>i <b>miei</b></td><td>le <b>mie</b></td></tr>
<tr><td>dein</td><td>il <b>tuo</b></td><td>la <b>tua</b></td><td>i <b>tuoi</b></td><td>le <b>tue</b></td></tr>
<tr><td>sein / ihr / Ihr</td><td>il <b>suo</b></td><td>la <b>sua</b></td><td>i <b>suoi</b></td><td>le <b>sue</b></td></tr></table>
<p><b>Die Form richtet sich nach der Sache, nicht nach dem Besitzer:</b> <i>la sua macchina</i> = sein Auto <u>und</u> ihr Auto (macchina ist weiblich). <i>suo</i> heißt also „sein“, „ihr“ und – höflich (Lei) – „Ihr“. Wem es gehört, sagt der Zusammenhang.</p>

<h3 data-teil="poss2">3. nostro, vostro, loro: unser, euer, ihr</h3>
<table class="tab"><tr><td>unser</td><td>il <b>nostro</b> · la <b>nostra</b> · i <b>nostri</b> · le <b>nostre</b></td></tr>
<tr><td>euer</td><td>il <b>vostro</b> · la <b>vostra</b> · i <b>vostri</b> · le <b>vostre</b></td></tr>
<tr><td>ihr (mehrere)</td><td>il <b>loro</b> · la <b>loro</b> · i <b>loro</b> · le <b>loro</b> – <b>loro bleibt immer gleich</b></td></tr></table>
<p><i>suo</i> (ein Besitzer) und <i>loro</i> (mehrere Besitzer) nicht verwechseln: <i>Marco ha un cane: il suo cane.</i> · <i>Marco e Anna hanno un cane: il loro cane.</i></p>

<h3 data-teil="poss3">4. Mit Artikel oder ohne?</h3>
<p>Normalerweise steht der Artikel: <i>il mio libro, la mia casa, i miei amici</i>. <b>Ausnahme:</b> Einzahl + enge Familie (und nichts weiter dazu) → <b>ohne Artikel</b>:</p>
<table class="tab"><tr><td><b>mia</b> madre · <b>mio</b> padre</td><td>meine Mutter · mein Vater</td></tr>
<tr><td><b>tua</b> sorella · <b>suo</b> fratello</td><td>deine Schwester · sein / ihr Bruder</td></tr>
<tr><td><b>i miei</b> genitori</td><td>Mehrzahl → mit Artikel</td></tr>
<tr><td><b>il mio</b> amico</td><td>Freunde zählen nicht zur Familie → mit Artikel</td></tr>
<tr><td><b>il loro</b> padre</td><td><i>loro</i> hat immer den Artikel</td></tr>
<tr><td><b>la mia</b> mamma</td><td>Kosewörter (mamma, papà, nonna) → meist mit Artikel</td></tr></table>

<h3 data-teil="obj">5. mi, ti, lo, la: mir, dir, ihn, sie</h3>
<p>Diese kurzen Wörter stehen <b>vor dem Verb</b>: <i>Ti presento Anna.</i> (ich stelle dir Anna vor) · <i>Non ti capisco.</i> (ich verstehe dich nicht).</p>
<table class="tab"><tr><th></th><th>mich / mir</th><th>dich / dir</th><th>uns</th><th>euch</th></tr>
<tr><td></td><td><b>mi</b></td><td><b>ti</b></td><td><b>ci</b></td><td><b>vi</b></td></tr></table>
<p><b>Sie (höflich):</b> <i>Le presento Anna.</i> (ich stelle Ihnen Anna vor) · <i>Mi può aiutare?</i> (können Sie mir helfen?)</p>
<table class="tab"><tr><th>ihn / es</th><th>sie / es</th><th>sie (m. Mehrzahl)</th><th>sie (w. Mehrzahl)</th></tr>
<tr><td><b>lo</b></td><td><b>la</b></td><td><b>li</b></td><td><b>le</b></td></tr></table>
<p>Sie ersetzen eine Sache oder Person, die schon genannt wurde: <i>Il caffè? Lo prendo.</i> · <i>La torta? La mangio.</i> · <i>Le chiavi? Non le trovo.</i></p>

<h3 data-teil="refl">6. Reflexiv: mi chiamo, mi alzo</h3>
<p>Manche Verben beziehen sich auf die handelnde Person selbst: <i>chiamarsi</i> (heißen), <i>alzarsi</i> (aufstehen), <i>sentirsi</i> (sich fühlen), <i>lavarsi</i> (sich waschen), <i>divertirsi</i> (Spaß haben).</p>
<table class="tab"><tr><td>io <b>mi</b> chiamo</td><td>ich heiße</td></tr><tr><td>tu <b>ti</b> chiami</td><td>du heißt</td></tr><tr><td>lui / lei / Lei <b>si</b> chiama</td><td>er / sie heißt, Sie heißen</td></tr>
<tr><td>noi <b>ci</b> chiamiamo</td><td>wir heißen</td></tr><tr><td>voi <b>vi</b> chiamate</td><td>ihr heißt</td></tr><tr><td>loro <b>si</b> chiamano</td><td>sie heißen</td></tr></table>
<p><i>Mi alzo alle sette.</i> = Ich stehe um sieben auf. · <i>Come ti senti?</i> = Wie fühlst du dich?</p>

<h3 data-teil="betont">7. me, te, lui, lei, noi, voi, loro nach Präpositionen</h3>
<p>Nach <i>con, per, da, tra, a …</i> steht <b>me</b> und <b>te</b> (nicht io / tu); die anderen bleiben: <i>lui, lei, noi, voi, loro</i>.</p>
<table class="tab"><tr><td><b>con me</b> · <b>con te</b></td><td>mit mir · mit dir</td></tr><tr><td><b>per te</b> · <b>per Lei</b></td><td>für dich · für Sie</td></tr>
<tr><td><b>da lui</b> · <b>da noi</b></td><td>zu ihm · zu uns (nach Hause)</td></tr><tr><td><b>tra me e te</b></td><td>zwischen mir und dir</td></tr>
<tr><td><b>a me</b> piace · <b>a te</b> piace</td><td>mir gefällt · dir gefällt</td></tr></table>
<p><b>Ausnahme:</b> Nach <i>essere</i> steht <i>io</i>: <i>Sono io!</i> (Ich bin's!) – nicht „Sono me“.</p>

<h3 data-teil="ci">8. ci: dort, dorthin, uns</h3>
<p><b>ci</b> hat zwei Hauptbedeutungen:</p>
<table class="tab"><tr><td><b>dort / dorthin</b> (ersetzt einen Ort)</td><td><i>Vai a Roma? – Sì, <b>ci</b> vado domani.</i> · <i>Ci sono già stato.</i> · <i>Ci abito da dieci anni.</i></td></tr>
<tr><td><b>uns</b></td><td><i><b>Ci</b> vediamo domani!</i> (wir sehen uns) · <i>Ci chiamiamo Rossi.</i></td></tr>
<tr><td><b>ci sono / c'è</b> = es gibt</td><td><i>Ci sono molti turisti.</i> · <i>C'è un bar qui?</i></td></tr></table>

<h3 data-teil="uebersicht">Alles auf einen Blick</h3>
<table class="tab"><tr><th>Person</th><th>Subjekt</th><th>mein …</th><th>mir / mich</th><th>nach Präposition</th></tr>
<tr><td>ich</td><td>io</td><td>mio</td><td>mi</td><td>me</td></tr><tr><td>du</td><td>tu</td><td>tuo</td><td>ti</td><td>te</td></tr>
<tr><td>er / sie</td><td>lui / lei</td><td>suo</td><td>lo / la</td><td>lui / lei</td></tr><tr><td>wir</td><td>noi</td><td>nostro</td><td>ci</td><td>noi</td></tr>
<tr><td>ihr</td><td>voi</td><td>vostro</td><td>vi</td><td>voi</td></tr><tr><td>sie (Mehrzahl)</td><td>loro</td><td>loro</td><td>li / le</td><td>loro</td></tr></table>`;

window.KURSE_LISTE.push({
  id: "pron", titel: "Pronomen", sym: "👤", mixTitel: "Pronomen gemischt", intro: "Ich, mein, mir, mich – die Pronomen in 9 kleinen Bausteinen, jeder einzeln übbar:",
  thema: "6ab59e53-86b4-5f05-9627-ae728b2b700f", regel: "pron", regelTitel: "Regeln der Pronomen", verwechslung: PRONOMEN_VERWECHSLUNG, verwechslungZuletzt: ["lo", "la", "li", "le"],
  einEbene: true, bausteine: PRONOMEN_KURS
});
