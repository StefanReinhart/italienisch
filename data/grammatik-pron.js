// Pronomen-Kurs: Personalpronomen, besitzanzeigende Pronomen, Objekt-, Reflexiv- und betonte Pronomen, ci.
// Aufbau wie die anderen Kurse (siehe KURSE_LISTE in grammatik-a1.js): Lückensätze (LUECKEN), Bausteine, Regelseite, feste Wendungen (Gruppe p_pron in phrasen.js).
Object.assign(window.LUECKEN, {
  pron_person: { titel: "Personalpronomen: io, tu, lui, lei, noi, voi, loro", saetze: [
    { id: "5c42786f-25b6-51fa-a30b-167ed4bdd873", s: "___ sono italiano, e tu?", e: "sono + Einzahl → io (ich). Meist lässt man io weg (Sono italiano); mit io betont man: Ich – und du?", o: ["Io", "Tu", "Lui", "Loro"], a: "Io", de: "Ich bin Italiener, und du?" },
    { id: "7e2c3314-d876-52fd-a5cc-3423c8f1a968", s: "___ parli molto bene!", e: "parli → tu (du). Die Endung -i verrät schon: du.", o: ["Tu", "Io", "Lei", "Noi"], a: "Tu", de: "Du sprichst sehr gut!" },
    { id: "6c6ab61f-9141-5152-90d7-3ecc04502ec3", s: "Paolo? ___ è alto e biondo.", e: "lui = er. Eine Frau wäre lei (sie): Anna? Lei è alta e bionda.", o: ["Lui", "Lei", "Loro", "Noi"], a: "Lui", de: "Paolo? Er ist groß und blond." },
    { id: "3fd3df7d-8134-5cf6-b2db-0e6d48c9d9db", s: "Anna e Giulia? ___ sono sorelle.", e: "mehrere Personen (ohne mich) → loro = sie (Mehrzahl).", o: ["Loro", "Lei", "Noi", "Voi"], a: "Loro", de: "Anna und Giulia? Sie sind Schwestern." },
    { id: "b995175e-0ef0-5e86-a7c5-32d72a77adc4", s: "Marco ed io? ___ abitiamo a Berlino.", e: "abitiamo → noi (wir).", o: ["Noi", "Voi", "Loro", "Io"], a: "Noi", de: "Marco und ich? Wir wohnen in Berlin." },
    { id: "c3678d5e-e0d7-5420-95dc-96fdcef47b24", s: "Ragazzi, ___ avete fame?", e: "avete → voi (ihr).", o: ["voi", "noi", "loro", "tu"], a: "voi", de: "Jungs, habt ihr Hunger?" },
    { id: "3c4a471f-c5f0-507c-a574-9d0f1dce4a96", s: "Signora Rossi, ___ è di Milano?", e: "Höflich „Sie“ = Lei (großes L, mit der er/sie-Form des Verbs). Zu Freunden: Tu sei di Milano?", o: ["Lei", "Tu", "Io", "Noi"], a: "Lei", de: "Frau Rossi, sind Sie aus Mailand?" },
    { id: "4c0a4d3a-bbfb-5680-a1bf-21f600357ae2", s: "Tu sei stanco? – Sì, ___ sono molto stanco.", e: "Die Antwort in der ich-Form: io sono.", o: ["io", "tu", "lui", "noi"], a: "io", de: "Bist du müde? – Ja, ich bin sehr müde." },
    { id: "dea075e0-63d7-597d-bd41-40a3ba183fbb", s: "___ abitano a Napoli e lavorano in banca.", e: "abitano / lavorano → loro (sie, Mehrzahl).", o: ["Loro", "Noi", "Voi", "Lui"], a: "Loro", de: "Sie wohnen in Neapel und arbeiten bei einer Bank." }
  ]},
  pron_poss1: { titel: "mio, tuo, suo: mein, dein, sein / ihr", saetze: [
    { id: "c5d85486-1d11-51b1-9db5-678727afa1e8", s: "Questo è ___ libro.", e: "libro ist männlich, Einzahl → il mio libro. mio / mia / miei / mie richten sich nach der Sache, nicht nach dem Besitzer.", o: ["il mio", "la mia", "i miei", "le mie"], a: "il mio", de: "Das ist mein Buch." },
    { id: "55336427-f184-514c-9a41-11328a15170d", s: "Io ho una borsa nuova: ___ borsa è rossa.", e: "ich → mio; borsa ist weiblich → la mia.", o: ["la mia", "la tua", "la sua", "la nostra"], a: "la mia", de: "Ich habe eine neue Tasche: meine Tasche ist rot." },
    { id: "71376a65-2351-5478-b78d-f6337edc60b2", s: "Tu hai un cane: ___ cane è simpatico.", e: "du → tuo; cane ist männlich → il tuo.", o: ["il tuo", "il mio", "il suo", "il nostro"], a: "il tuo", de: "Du hast einen Hund: dein Hund ist sympathisch." },
    { id: "ca688e34-d116-5d5b-8d21-ce8c9d2a0624", s: "Ho due fratelli: ___ fratelli abitano a Roma.", e: "Mehrzahl, männlich → i miei (nicht „i mii“).", o: ["i miei", "le mie", "il mio", "la mia"], a: "i miei", de: "Ich habe zwei Brüder: meine Brüder wohnen in Rom." },
    { id: "de9476de-6e9a-506c-b1f8-0dc64af9dcb9", s: "Maria ha una macchina nuova: ___ macchina è veloce.", e: "suo = sein / ihr (ein Besitzer). Es richtet sich nach macchina (weiblich) → la sua – egal ob der Besitzer ein Mann oder eine Frau ist.", o: ["la sua", "la mia", "la tua", "la loro"], a: "la sua", de: "Maria hat ein neues Auto: ihr Auto ist schnell." },
    { id: "622ae404-ef21-50bf-9e79-b29ca6a995d6", s: "Dove sono ___ chiavi, Marco?", e: "du → tuo; chiavi = weiblich, Mehrzahl → le tue.", o: ["le tue", "i tuoi", "la tua", "il tuo"], a: "le tue", de: "Wo sind deine Schlüssel, Marco?" },
    { id: "beaf483e-5a8d-5bfc-a7ca-639a3e5af909", s: "Signora, ecco ___ passaporto.", e: "Höflich zu einer Person (Lei) → suo: il suo passaporto = Ihr Pass. Zu Freunden sagt man il tuo.", o: ["il suo", "il mio", "il nostro", "il loro"], a: "il suo", de: "Hier ist Ihr Pass, Signora." },
    { id: "e697e931-197d-56ed-92ef-f423aa18f232", s: "Paolo ha una moglie e due figli: ___ figli studiano.", e: "Mehrzahl, männlich → i suoi. Ein Besitzer (Paolo) → suo, nicht loro.", o: ["i suoi", "i loro", "i nostri", "i miei"], a: "i suoi", de: "Paolo hat eine Frau und zwei Kinder: seine Kinder studieren." }
  ]},
  pron_poss2: { titel: "nostro, vostro, loro: unser, euer, ihr", saetze: [
    { id: "3cb8b575-0f72-5079-a27d-cd23cbffc1bb", s: "Noi abbiamo una casa: ___ casa è piccola.", e: "noi → nostro; casa ist weiblich → la nostra.", o: ["la nostra", "la vostra", "la loro", "la mia"], a: "la nostra", de: "Wir haben ein Haus: unser Haus ist klein." },
    { id: "6592a277-4ef6-5c0b-8d18-25abd3804331", s: "Voi avete due figli: ___ figli sono simpatici.", e: "voi → vostro; Mehrzahl, männlich → i vostri.", o: ["i vostri", "i nostri", "i loro", "i miei"], a: "i vostri", de: "Ihr habt zwei Kinder: eure Kinder sind sympathisch." },
    { id: "c47f7b5b-eae0-5a5a-9f4a-59ca191a10e1", s: "Marco e Anna hanno un cane: ___ cane è grande.", e: "loro = ihr (mehrere Besitzer) und ändert sich nie: il loro, la loro, i loro, le loro.", o: ["il loro", "il suo", "il nostro", "il vostro"], a: "il loro", de: "Marco und Anna haben einen Hund: ihr Hund ist groß." },
    { id: "9ea24a2c-2493-5634-b135-51654d1d3b72", s: "Noi abbiamo due figli: ___ figli studiano a Roma.", e: "noi, Mehrzahl männlich → i nostri.", o: ["i nostri", "le nostre", "i vostri", "i loro"], a: "i nostri", de: "Wir haben zwei Kinder: unsere Kinder studieren in Rom." },
    { id: "78ccf56e-41c3-5e8c-a05c-e7a6d9a99471", s: "Voi avete una macchina: ___ macchina è nuova?", e: "voi, weiblich Einzahl → la vostra.", o: ["la vostra", "la nostra", "la loro", "la tua"], a: "la vostra", de: "Ihr habt ein Auto: ist euer Auto neu?" },
    { id: "78dadb5f-a123-5377-80fb-2fd9e67deae7", s: "Loro hanno tre amiche: ___ amiche sono di Roma.", e: "loro bleibt gleich, nur der Artikel ändert sich: le loro amiche.", o: ["le loro", "i loro", "le sue", "le nostre"], a: "le loro", de: "Sie haben drei Freundinnen: ihre Freundinnen sind aus Rom." },
    { id: "bb8b327b-9c5d-5f19-bdac-633c411e5d6a", s: "Voi siete tedeschi: ___ lingua è il tedesco.", e: "voi → vostro; lingua ist weiblich → la vostra.", o: ["la vostra", "la nostra", "la loro", "la mia"], a: "la vostra", de: "Ihr seid Deutsche: eure Sprache ist Deutsch." },
    { id: "8c54fda5-b7fd-51d5-bfd7-9a20c4bfad98", s: "Anna ed io abbiamo un gatto: ___ gatto dorme sempre.", e: "Anna und ich = noi → il nostro (gatto ist männlich).", o: ["il nostro", "il loro", "il vostro", "il suo"], a: "il nostro", de: "Anna und ich haben eine Katze: unsere Katze schläft immer." }
  ]},
  pron_poss3: { titel: "Artikel oder nicht? mia madre – i miei genitori", saetze: [
    { id: "efad2fa1-8356-51ec-a641-58367ea59031", s: "___ madre è italiana.", e: "Einzahl + enge Familie (ohne weiteres Wort) → ohne Artikel: mia madre, tuo padre, suo fratello.", o: ["Mia", "La mia", "Mio", "Il mio"], a: "Mia", de: "Meine Mutter ist Italienerin." },
    { id: "40ffce68-bd7d-5eb3-a1aa-c366c9b1a083", s: "___ genitori abitano a Berlino.", e: "Mehrzahl → mit Artikel: i miei genitori. Ohne Artikel gilt es nur in der Einzahl (mio padre).", o: ["I miei", "Miei", "Mie", "Le mie"], a: "I miei", de: "Meine Eltern wohnen in Berlin." },
    { id: "3529a172-e81a-5626-b5bf-67e6645c092b", s: "Ecco ___ padre.", e: "Einzahl + Familie → ohne Artikel: mio padre. (il mio padre sagt man nicht.)", o: ["mio", "il mio", "la mia", "mia"], a: "mio", de: "Hier ist mein Vater." },
    { id: "a0e10efc-c3e3-5b6f-bf41-79841ac30ad0", s: "Dove sono ___ figli, signora?", e: "Mehrzahl → mit Artikel; höflich (Lei) → suo: i suoi figli.", o: ["i suoi", "suoi", "i tuoi", "tuoi"], a: "i suoi", de: "Wo sind Ihre Kinder, Signora?" },
    { id: "860ba1c5-8d01-5774-bb88-8d26aed7e039", s: "___ amico Marco è di Roma.", e: "amico gehört nicht zur engsten Familie → mit Artikel: il mio amico.", o: ["Il mio", "Mio", "La mia", "Mia"], a: "Il mio", de: "Mein Freund Marco kommt aus Rom." },
    { id: "9e0b8b57-4d95-5738-b092-fb2a1c94a0cc", s: "Anna e Marco hanno un padre: ___ padre è medico.", e: "loro ist die Ausnahme: immer mit Artikel, auch bei der Familie – il loro padre.", o: ["il loro", "loro", "suo", "il suo"], a: "il loro", de: "Anna und Marco haben einen Vater: ihr Vater ist Arzt." },
    { id: "e29d3abd-3c30-5850-a7b5-6ab85359ce6a", s: "Vado da ___ nonno.", e: "da mio nonno – Einzahl, Familie → ohne Artikel.", o: ["mio", "il mio", "la mia", "mia"], a: "mio", de: "Ich gehe zu meinem Opa." },
    { id: "bd3739cb-b58d-5e44-a4f4-669627375662", s: "Questa è ___ casa.", e: "Dinge haben den Artikel: la mia casa. Nur die enge Familie macht eine Ausnahme.", o: ["la mia", "mia", "il mio", "mio"], a: "la mia", de: "Das ist mein Haus." }
  ]},
  pron_obj: { titel: "mi, ti, ci, vi, lo, la, li, le: mir, dir, uns, euch, ihn, sie", saetze: [
    { id: "397808da-4742-5f16-ac68-66f2bd70cf63", s: "Marco, ___ presento Anna.", e: "ti = dir (du): Ti presento Anna. = Ich stelle dir Anna vor.", o: ["ti", "mi", "ci", "vi"], a: "ti", de: "Marco, ich stelle dir Anna vor." },
    { id: "cd37657c-0687-5835-b09b-98778c36e3ce", s: "Signora, ___ presento mio marito.", e: "Höflich (Sie) → Le: Le presento mio marito. Zu Freunden: Ti presento …", o: ["Le", "Mi", "Ci", "Vi"], a: "Le", de: "Signora, ich stelle Ihnen meinen Mann vor." },
    { id: "e19f188c-1a87-51d4-b859-429394a32e77", s: "Scusa, non ___ capisco.", e: "du (scusa) → ti: non ti capisco = ich verstehe dich nicht.", o: ["ti", "mi", "ci", "si"], a: "ti", de: "Entschuldige, ich verstehe dich nicht." },
    { id: "6a2e7f05-5129-5c6c-b995-123577edc72e", s: "Mi puoi aiutare? – Certo, ___ aiuto volentieri.", e: "Du hast mich gefragt → ich helfe dir → ti aiuto.", o: ["ti", "mi", "ci", "si"], a: "ti", de: "Kannst du mir helfen? – Klar, ich helfe dir gern." },
    { id: "86eed9a5-50ad-5dbf-9877-cccbfd0aba75", s: "Vuoi il caffè? – Sì, ___ prendo volentieri.", e: "il caffè = männlich, Einzahl → lo: Lo prendo. (la = weiblich, li / le = Mehrzahl)", o: ["lo", "la", "li", "le"], a: "lo", de: "Willst du Kaffee? – Ja, ich nehme ihn gern." },
    { id: "e42d8c39-2817-5824-b4a6-c1b27f49d12c", s: "Ti piace la torta? – Sì, ___ mangio volentieri.", e: "la torta = weiblich, Einzahl → la: La mangio.", o: ["la", "lo", "li", "le"], a: "la", de: "Magst du den Kuchen? – Ja, ich esse ihn gern." },
    { id: "a43eabfc-04fc-549b-9c11-0c24ede54053", s: "Dove sono le chiavi? Non ___ trovo.", e: "le chiavi = weiblich, Mehrzahl → le: Non le trovo.", o: ["le", "li", "la", "lo"], a: "le", de: "Wo sind die Schlüssel? Ich finde sie nicht." },
    { id: "b0e73f96-0874-5427-b95a-c8c069bd07ad", s: "Conosci Marco? – Sì, ___ conosco bene.", e: "Marco = männlich → lo: Lo conosco bene.", o: ["lo", "la", "li", "le"], a: "lo", de: "Kennst du Marco? – Ja, ich kenne ihn gut." },
    { id: "7038fcd9-0589-5589-9bc9-c52242f7b835", s: "Scusi, ___ può aiutare? Non trovo la stazione.", e: "Ich bitte um Hilfe für mich → mi: Mi può aiutare?", o: ["mi", "ti", "ci", "si"], a: "mi", de: "Entschuldigung, können Sie mir helfen? Ich finde den Bahnhof nicht." },
    { id: "69aa1650-5bf5-551f-94b6-871b1ac75d1b", s: "Ragazzi, ___ aspetto qui!", e: "euch (mehrere) → vi: Vi aspetto qui!", o: ["vi", "ti", "mi", "ci"], a: "vi", de: "Jungs, ich warte hier auf euch!" }
  ]},
  pron_refl: { titel: "Reflexiv: mi chiamo, mi alzo, ti senti", saetze: [
    { id: "7b577829-151c-5e2c-ad1a-6fb97199aebf", s: "Come ti chiami? – ___ chiamo Marco.", e: "Reflexiv: io → mi chiamo (wörtlich: ich rufe mich Marco).", o: ["Mi", "Ti", "Si", "Ci"], a: "Mi", de: "Wie heißt du? – Ich heiße Marco." },
    { id: "036bc204-eadd-5778-8f5a-b28df121c5b3", s: "Lei ___ chiama Anna.", e: "er / sie / Sie → si chiama.", o: ["si", "mi", "ti", "ci"], a: "si", de: "Sie heißt Anna." },
    { id: "f967822e-b9c2-55cb-af3d-a487a493d94b", s: "Noi ___ chiamiamo Rossi.", e: "noi → ci chiamiamo (ci = uns).", o: ["ci", "mi", "ti", "si"], a: "ci", de: "Wir heißen Rossi." },
    { id: "76898376-ae2d-5c2b-abf5-00ac9ef0aaa1", s: "Voi come ___ chiamate?", e: "voi → vi chiamate.", o: ["vi", "ci", "si", "ti"], a: "vi", de: "Wie heißt ihr?" },
    { id: "c3e6df0d-9585-53aa-b6bc-73287783dc76", s: "Loro ___ chiamano Marco e Luca.", e: "loro → si chiamano.", o: ["si", "ci", "vi", "mi"], a: "si", de: "Sie heißen Marco und Luca." },
    { id: "630bb5b7-79db-5f25-b081-84fc5930960b", s: "Tu a che ora ___ svegli?", e: "tu → ti: ti svegli = du wachst auf.", o: ["ti", "mi", "si", "ci"], a: "ti", de: "Um wie viel Uhr wachst du auf?" },
    { id: "33cb1391-eb40-5aae-8547-69bf52f6f9be", s: "Io ___ alzo alle sette.", e: "io → mi: mi alzo = ich stehe auf (wörtlich: ich hebe mich).", o: ["mi", "ti", "si", "ci"], a: "mi", de: "Ich stehe um sieben Uhr auf." },
    { id: "7c4719ff-cc58-51dc-9833-a46846a07661", s: "Marco ___ lava le mani.", e: "er → si: si lava le mani = er wäscht sich die Hände.", o: ["si", "mi", "ti", "ci"], a: "si", de: "Marco wäscht sich die Hände." },
    { id: "85385da7-64d1-5946-94fd-5ea6cc57e7a6", s: "Come ___ senti? – Mi sento bene.", e: "du → ti: ti senti = du fühlst dich.", o: ["ti", "si", "mi", "ci"], a: "ti", de: "Wie fühlst du dich? – Ich fühle mich gut." }
  ]},
  pron_betont: { titel: "me, te, lui, lei, noi, voi, loro: nach con, per, da, tra", saetze: [
    { id: "8594f30d-1fcf-5e9f-a871-808822f0436f", s: "Vieni con ___ al cinema?", e: "Nach Präpositionen steht me / te (nicht io / tu): con me, per te.", o: ["me", "io", "mi", "te"], a: "me", de: "Kommst du mit mir ins Kino?" },
    { id: "e2484045-69cf-5204-b193-180f9680042c", s: "Questo regalo è per ___, Anna.", e: "per + du → per te.", o: ["te", "tu", "ti", "me"], a: "te", de: "Dieses Geschenk ist für dich, Anna." },
    { id: "02fb58b6-ba0a-5545-b3d7-161bea0514e6", s: "Chi è? – Sono ___!", e: "Nach essere steht io (nicht me): Sono io! = Ich bin's! Nur nach Präpositionen heißt es me.", o: ["io", "me", "mi", "mio"], a: "io", de: "Wer ist da? – Ich bin's!" },
    { id: "6320e419-6b0c-555c-b17d-96661bf3ec4e", s: "A ___ piace il caffè, e a te?", e: "a me piace = mir schmeckt / gefällt (betont: a me, a te, a lui …).", o: ["me", "io", "mi", "ti"], a: "me", de: "Mir schmeckt Kaffee, und dir?" },
    { id: "768ae44c-1eff-5ba4-be74-075844ce4e2c", s: "Marco ci aspetta: stasera andiamo da ___.", e: "da + er → da lui.", o: ["lui", "lei", "lo", "li"], a: "lui", de: "Marco erwartet uns: heute Abend gehen wir zu ihm." },
    { id: "a2618039-ae97-5a1f-982f-87508f4bb53d", s: "Tra ___ e te non ci sono segreti.", e: "tra / fra + Pronomen → me, te: tra me e te = zwischen mir und dir.", o: ["me", "io", "mi", "mio"], a: "me", de: "Zwischen mir und dir gibt es keine Geheimnisse." },
    { id: "636816bd-3ea9-5c9a-af9a-f595265ec377", s: "Noi andiamo al mare. Venite con ___?", e: "con + wir → con noi.", o: ["noi", "ci", "lui", "loro"], a: "noi", de: "Wir fahren ans Meer. Kommt ihr mit uns?" },
    { id: "58a816d5-7a76-534a-bad3-ddd79d240e89", s: "Signora, questo libro è per ___.", e: "Höflich: per Lei (großes L) = für Sie.", o: ["Lei", "te", "lui", "voi"], a: "Lei", de: "Signora, dieses Buch ist für Sie." }
  ]},
  pron_ci: { titel: "ci: dort, dorthin, uns", saetze: [
    { id: "975066d3-4dd9-5e92-998f-32ee50a5f8d6", s: "Vai a Roma? – Sì, ___ vado domani.", e: "ci = dorthin (ersetzt den Ort): Ci vado = Ich fahre hin.", o: ["ci", "lo", "la", "ne"], a: "ci", de: "Fährst du nach Rom? – Ja, ich fahre morgen hin." },
    { id: "eafc744d-75b2-516b-a6b2-593a27aa2c31", s: "Sei a casa? – Sì, ___ sono.", e: "ci sono = ich bin da (dort).", o: ["ci", "lo", "la", "si"], a: "ci", de: "Bist du zu Hause? – Ja, ich bin da." },
    { id: "de2f0f6c-10aa-5fa7-b336-7df2c01a62c3", s: "___ sono molti turisti in città.", e: "ci sono = es gibt (Mehrzahl). Einzahl: c'è.", o: ["Ci", "Si", "Lo", "Mi"], a: "Ci", de: "In der Stadt gibt es viele Touristen." },
    { id: "27158712-c7be-5177-b07b-86c64b431c6e", s: "Vado in palestra: ___ vado il lunedì e il giovedì.", e: "ci = dorthin (in die Palestra).", o: ["ci", "lo", "la", "mi"], a: "ci", de: "Ich gehe ins Fitnessstudio: ich gehe montags und donnerstags hin." },
    { id: "fb39217d-78f3-5e2c-ad4b-8fe14d596588", s: "Ciao! A domani: ___ vediamo domani!", e: "ci vediamo = wir sehen uns (ci = uns).", o: ["ci", "lo", "mi", "si"], a: "ci", de: "Tschüss! Bis morgen: wir sehen uns morgen!" },
    { id: "13df0571-e168-5c18-bd7b-00840015e922", s: "Conosco Napoli: ___ abito da dieci anni.", e: "ci = dort: ci abito = ich wohne dort.", o: ["ci", "lo", "la", "ne"], a: "ci", de: "Ich kenne Neapel: ich wohne seit zehn Jahren dort." }
  ]},
  pron_mix: { titel: "Pronomen gemischt", saetze: [
    { id: "dad9c46f-86b5-5ac6-8534-c937e61a555f", s: "___ chiamo Marco e ___ sono di Roma.", e: "Mi chiamo = ich heiße (reflexiv), io sono = ich bin (Subjekt).", o: ["Mi … io", "Ti … tu", "Si … lui", "Ci … noi"], a: "Mi … io", de: "Ich heiße Marco und ich bin aus Rom." },
    { id: "13179718-3e31-5d4f-bf98-226b54c66bde", s: "Marco, questa è Anna: ___ presento ___ amica.", e: "ti = dir; la mia amica (eine Freundin ist kein Familienmitglied → mit Artikel).", o: ["ti … la mia", "mi … la tua", "ti … mia", "si … la sua"], a: "ti … la mia", de: "Marco, das ist Anna: ich stelle dir meine Freundin vor." },
    { id: "0f4b35c3-f22e-547e-8ed9-a26eb4451ea3", s: "___ alziamo alle sei: la ___ giornata comincia presto.", e: "noi → ci alziamo; la nostra giornata.", o: ["Ci … nostra", "Mi … mia", "Vi … vostra", "Si … loro"], a: "Ci … nostra", de: "Wir stehen um sechs auf: unser Tag beginnt früh." },
    { id: "2cb627d0-2716-5ef3-9d37-ef8a6ace247a", s: "Vuoi venire con ___? – Sì, vengo con ___.", e: "Nach con steht me / te: con me, con te.", o: ["me … te", "io … tu", "mi … ti", "me … tu"], a: "me … te", de: "Willst du mit mir kommen? – Ja, ich komme mit dir." },
    { id: "9df1dd1f-98c4-5644-af5d-92a758762959", s: "___ madre ha due sorelle: ___ sorelle abitano a Roma.", e: "mia madre (Einzahl, Familie: ohne Artikel) – le sue sorelle (Mehrzahl: mit Artikel).", o: ["Mia … le sue", "La mia … sue", "Mia … sue", "La mia … le sue"], a: "Mia … le sue", de: "Meine Mutter hat zwei Schwestern: ihre Schwestern wohnen in Rom." },
    { id: "f35377e6-de79-59fc-902e-960a06462668", s: "Dove sono Anna e Marco? Non ___ vedo.", e: "Anna und Marco = mehrere Personen (gemischt) → li: Non li vedo.", o: ["li", "le", "lo", "la"], a: "li", de: "Wo sind Anna und Marco? Ich sehe sie nicht." },
    { id: "8084f493-b109-5000-a877-645dbb8f239c", s: "Voi ___ divertite? – Sì, ___ divertiamo molto!", e: "voi → vi divertite; noi → ci divertiamo.", o: ["vi … ci", "ci … vi", "si … ci", "vi … si"], a: "vi … ci", de: "Habt ihr Spaß? – Ja, wir haben viel Spaß!" },
    { id: "b398f1f8-21ef-5dff-9c53-12b89178d78b", s: "Questo regalo è per ___: è ___ compleanno!", e: "per te (nach Präposition: te); il tuo compleanno (Sache → mit Artikel).", o: ["te … il tuo", "tu … il tuo", "te … tuo", "ti … il tuo"], a: "te … il tuo", de: "Das Geschenk ist für dich: es ist dein Geburtstag!" },
    { id: "4d147a97-f8c4-5406-bc4f-30ccdafaa7db", s: "Signora, ___ presento ___ marito.", e: "Le = Ihnen (höflich); mio marito (Einzahl, Familie → ohne Artikel).", o: ["Le … mio", "Le … il mio", "Mi … mio", "Vi … mio"], a: "Le … mio", de: "Signora, ich stelle Ihnen meinen Mann vor." },
    { id: "f419d66c-e4ef-5d22-878d-60f0f34ee997", s: "Noi ___ conosciamo da due anni: ___ amicizia è importante.", e: "noi → ci conosciamo (uns); la nostra amicizia.", o: ["ci … la nostra", "vi … la vostra", "si … la loro", "mi … la mia"], a: "ci … la nostra", de: "Wir kennen uns seit zwei Jahren: unsere Freundschaft ist wichtig." }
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
