// Rückmeldungen von Claude zu Antworten aus „Frage & Antwort“ (kommen über den Postkasten, typ „gespraech“).
// Format: "dialog:<Frage>": [{ datum: "JJJJ-MM-TT", antwort, text (Rückmeldung), besser (ausführlichere Antwort), besserDe,
//   gruppe (Phrasen-Gruppe für die Karte, z. B. p_restaurant), lektion (z. B. l5), karten: [{ it, de }] (lohnende Teile als Karten-Vorschlag) }]
// Alle Rückmeldungen bleiben stehen (Verlauf). Datenschutz: Die Datei ist öffentlich – echte Namen o. Ä. durch Platzhalter ersetzen.
window.RUECKMELDUNGEN = {
  "dialog:Avete una prenotazione?": [
    { datum: "2026-11-27", antwort: "si, abbiamo una prenotazione per due persone",
      text: "Sehr gut – richtig und natürlich! Noch üblicher ist abbiamo prenotato (wir haben reserviert). Und den Namen sagt man mit a nome …",
      besser: "Sì, abbiamo prenotato un tavolo per due persone, a nome Rossi. Per le otto.",
      besserDe: "Ja, wir haben einen Tisch für zwei Personen reserviert, auf den Namen Rossi. Für acht Uhr.",
      gruppe: "p_restaurant", lektion: "l5",
      karten: [
        { it: "abbiamo prenotato", de: "wir haben reserviert" },
        { it: "un tavolo per due persone", de: "ein Tisch für zwei Personen" },
        { it: "a nome Rossi", de: "auf den Namen Rossi" }
      ] }
  ],
  "dialog:Ci sono molti turisti nella tua città?": [
    { datum: "2026-11-29 09:00", antwort: "Sì nella tua nella mia",
      text: "Da hat das Handy wohl nur Bruchstücke verstanden. Wichtig ist der Unterschied: Gefragt wird nach „deiner“ Stadt (nella tua città), du antwortest mit „meiner“: nella mia città. Und das „gibt es“ heißt bei mehreren ci sono.",
      besser: "Sì, nella mia città ci sono molti turisti, soprattutto d'estate.",
      besserDe: "Ja, in meiner Stadt gibt es viele Touristen, vor allem im Sommer.",
      gruppe: "p_esgibt", lektion: "l7",
      karten: [
        { it: "nella mia città", de: "in meiner Stadt" },
        { it: "soprattutto d'estate", de: "vor allem im Sommer" }
      ] },
    { datum: "2026-11-29 09:00", antwort: "Sì testate ci sono molti turisti",
      text: "Gut – ci sono molti turisti ist genau richtig! „testate“ war bestimmt d'estate (im Sommer), das hat das Handy nur falsch geschrieben. Schöne Ergänzung wäre der Gegensatz zum Winter.",
      besser: "Sì, d'estate ci sono molti turisti, ma d'inverno è più tranquillo.",
      besserDe: "Ja, im Sommer gibt es viele Touristen, aber im Winter ist es ruhiger.",
      gruppe: "p_esgibt", lektion: "l7",
      karten: [
        { it: "d'estate", de: "im Sommer" },
        { it: "d'inverno", de: "im Winter" },
        { it: "È più tranquillo.", de: "Es ist ruhiger." }
      ] }
  ],
  "dialog:Parli italiano?": [
    { datum: "2026-11-29 09:00", antwort: "Sì parlo un po' di italiano",
      text: "Perfekt – genau so sagt man das! Wer mag, ergänzt noch, dass man gerade lernt: sto imparando (ich lerne gerade) oder ancora (noch).",
      besser: "Sì, parlo un po' di italiano, ma sto ancora imparando.",
      besserDe: "Ja, ich spreche ein bisschen Italienisch, aber ich lerne noch.",
      gruppe: "p_verstaendigung", lektion: "l1",
      karten: [
        { it: "Sto ancora imparando.", de: "Ich lerne noch." },
        { it: "ma", de: "aber" }
      ] }
  ],
  "dialog:Che cosa ti fa male?": [
    { datum: "2026-11-29 09:00", antwort: "Mi fa male la testa",
      text: "Völlig richtig – mi fa male la testa (mir tut der Kopf weh). Beim Arzt hilft es, noch zu sagen, seit wann und was dazukommt.",
      besser: "Mi fa male la testa da ieri sera e ho un po' di febbre.",
      besserDe: "Mir tut seit gestern Abend der Kopf weh, und ich habe ein bisschen Fieber.",
      gruppe: "p_alltag", lektion: "l12",
      karten: [
        { it: "da ieri sera", de: "seit gestern Abend" },
        { it: "Ho un po' di febbre.", de: "Ich habe ein bisschen Fieber." }
      ] }
  ],
  "dialog:Che cosa c'è da vedere nella tua città?": [
    { datum: "2026-11-29 20:00", antwort: "nella mia città ci sono molti musei e il duomo …",
      text: "Sehr gut: nella mia città und ci sono molti musei sind genau richtig (dein erster Versuch „nella mia città“ war nur noch nicht fertig). Kleiner Feinschliff: Für eine Sache (Einzahl) sagt man c'è – also „… e c'è il duomo“.",
      besser: "Nella mia città ci sono molti musei e c'è un duomo bellissimo. Vale la pena vederlo!",
      besserDe: "In meiner Stadt gibt es viele Museen und einen wunderschönen Dom. Es lohnt sich, ihn anzusehen!",
      gruppe: "p_esgibt", lektion: "l7",
      karten: [
        { it: "c'è un duomo bellissimo", de: "es gibt einen wunderschönen Dom" },
        { it: "Vale la pena vederlo!", de: "Es lohnt sich, ihn anzusehen!" }
      ] }
  ],
  "dialog:Ti piace la musica italiana?": [
    { datum: "2026-11-29 20:00", antwort: "Sì mi piace molto la musica italiana",
      text: "Das war richtig – die App hatte es fälschlich als falsch gewertet, ist jetzt behoben. Auch „Sì, la musica italiana mi piace molto“ passt. Bei „… mi piace la musica italiana molto“ steht molto ungewöhnlich am Ende – üblich ist es direkt hinter piace: mi piace molto.",
      besser: "Sì, mi piace molto la musica italiana, soprattutto le canzoni vecchie.",
      besserDe: "Ja, ich mag italienische Musik sehr, vor allem die alten Lieder.",
      gruppe: "p_alltag", lektion: "l11",
      karten: [
        { it: "Mi piace molto la musica italiana.", de: "Ich mag italienische Musik sehr." },
        { it: "le canzoni vecchie", de: "die alten Lieder" }
      ] }
  ],
  "dialog:Quante persone ci sono nella tua famiglia?": [
    { datum: "2026-11-29 20:00", antwort: "nella mia famiglia ci sono cinque persone",
      text: "Perfekt – genau richtig! Im Alltag sagen Italiener dafür auch kurz: Siamo in cinque (wir sind zu fünft).",
      besser: "Nella mia famiglia siamo in cinque: i miei genitori, mia sorella, mio fratello e io.",
      besserDe: "In meiner Familie sind wir zu fünft: meine Eltern, meine Schwester, mein Bruder und ich.",
      gruppe: "lk_l4", lektion: "l4",
      karten: [
        { it: "Siamo in cinque.", de: "Wir sind zu fünft." },
        { it: "i miei genitori", de: "meine Eltern" }
      ] }
  ],
  "dialog:Come stai?": [
    { datum: "2026-11-29 20:00", antwort: "sto bene grazie E tu",
      text: "Perfekt! (Beim ersten Versuch hattest du „wie geht's“ auf Deutsch gesagt – die App hört bei Frage & Antwort nur Italienisch.) Wer möchte, fragt noch etwas dazu.",
      besser: "Sto bene, grazie, e tu? Come va il lavoro?",
      besserDe: "Mir geht es gut, danke, und dir? Wie läuft die Arbeit?",
      gruppe: "p_begruessung", lektion: "l1",
      karten: [
        { it: "Come va il lavoro?", de: "Wie läuft die Arbeit?" }
      ] }
  ],
  "dialog:Come si chiama tua madre?": [
    { datum: "2026-11-29 20:00", antwort: "Mia madre si chiama …",
      text: "Richtig – mia madre (ohne Artikel, weil Familie in der Einzahl) und si chiama sind genau so korrekt. Den Namen hat das Handy vielleicht nicht ganz richtig verstanden – das macht nichts.",
      besser: "Mia madre si chiama Maria e abita vicino a me.",
      besserDe: "Meine Mutter heißt Maria und wohnt in meiner Nähe.",
      gruppe: "lk_l4", lektion: "l4",
      karten: [
        { it: "abita vicino a me", de: "sie/er wohnt in meiner Nähe" }
      ] }
  ]
};
