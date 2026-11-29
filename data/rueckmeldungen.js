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
  ]
};
