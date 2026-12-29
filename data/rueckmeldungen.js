// Rückmeldungen von Claude zu Antworten aus „Frage & Antwort“ (kommen über den Postkasten, typ „gespraech“).
// Format: "dialog:<Frage>": [{ datum: "JJJJ-MM-TT", antwort, text (Rückmeldung), besser (ausführlichere Antwort), besserDe,
//   thema (Kennung des Themas aus themen.js, z. B. l3), karten: [{ it, de }] (lohnende Teile als Karten-Vorschlag) }]
// Alle Rückmeldungen bleiben stehen (Verlauf). Datenschutz: Die Datei ist öffentlich – echte Namen o. Ä. durch Platzhalter ersetzen.
window.RUECKMELDUNGEN = {
  "dialog:a4ebfc5b-7e5e-58e9-839c-bddc3d3dcc47": [
    { datum: "2026-11-27", antwort: "si, abbiamo una prenotazione per due persone",
      text: "Sehr gut – richtig und natürlich! Noch üblicher ist abbiamo prenotato (wir haben reserviert). Und den Namen sagt man mit a nome …",
      besser: "Sì, abbiamo prenotato un tavolo per due persone, a nome Rossi. Per le otto.",
      besserDe: "Ja, wir haben einen Tisch für zwei Personen reserviert, auf den Namen Rossi. Für acht Uhr.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "abbiamo prenotato", de: "wir haben reserviert" },
        { it: "un tavolo per due persone", de: "ein Tisch für zwei Personen" },
        { it: "a nome Rossi", de: "auf den Namen Rossi" }
      ] }
  ],
  "dialog:977108a1-4dbc-52a3-87a1-2803e16a9bdd": [
    { datum: "2026-11-29 09:00", antwort: "Sì nella tua nella mia",
      text: "Da hat das Handy wohl nur Bruchstücke verstanden. Wichtig ist der Unterschied: Gefragt wird nach „deiner“ Stadt (nella tua città), du antwortest mit „meiner“: nella mia città. Und das „gibt es“ heißt bei mehreren ci sono.",
      besser: "Sì, nella mia città ci sono molti turisti, soprattutto d'estate.",
      besserDe: "Ja, in meiner Stadt gibt es viele Touristen, vor allem im Sommer.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "nella mia città", de: "in meiner Stadt" },
        { it: "soprattutto d'estate", de: "vor allem im Sommer" }
      ] },
    { datum: "2026-11-29 09:00", antwort: "Sì testate ci sono molti turisti",
      text: "Gut – ci sono molti turisti ist genau richtig! „testate“ war bestimmt d'estate (im Sommer), das hat das Handy nur falsch geschrieben. Schöne Ergänzung wäre der Gegensatz zum Winter.",
      besser: "Sì, d'estate ci sono molti turisti, ma d'inverno è più tranquillo.",
      besserDe: "Ja, im Sommer gibt es viele Touristen, aber im Winter ist es ruhiger.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "d'estate", de: "im Sommer" },
        { it: "d'inverno", de: "im Winter" },
        { it: "È più tranquillo.", de: "Es ist ruhiger." }
      ] }
  ],
  "dialog:6deb688c-4f2b-5569-9a37-965d7e6d8e1e": [
    { datum: "2026-11-29 09:00", antwort: "Sì parlo un po' di italiano",
      text: "Perfekt – genau so sagt man das! Wer mag, ergänzt noch, dass man gerade lernt: sto imparando (ich lerne gerade) oder ancora (noch).",
      besser: "Sì, parlo un po' di italiano, ma sto ancora imparando.",
      besserDe: "Ja, ich spreche ein bisschen Italienisch, aber ich lerne noch.",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba",
      karten: [
        { it: "Sto ancora imparando.", de: "Ich lerne noch." },
        { it: "ma", de: "aber" }
      ] }
  ],
  "dialog:4ee77af5-98fa-5273-950a-58f912ae261e": [
    { datum: "2026-11-29 09:00", antwort: "Mi fa male la testa",
      text: "Völlig richtig – mi fa male la testa (mir tut der Kopf weh). Beim Arzt hilft es, noch zu sagen, seit wann und was dazukommt.",
      besser: "Mi fa male la testa da ieri sera e ho un po' di febbre.",
      besserDe: "Mir tut seit gestern Abend der Kopf weh, und ich habe ein bisschen Fieber.",
      thema: "317b0653-99d6-510e-a888-0f65338d3ece",
      karten: [
        { it: "da ieri sera", de: "seit gestern Abend" },
        { it: "Ho un po' di febbre.", de: "Ich habe ein bisschen Fieber." }
      ] },
    { datum: "2026-12-13 10:00", antwort: "ho mal di testa",
      text: "Richtig! Ho mal di testa (ich habe Kopfschmerzen) und Mi fa male la testa (mir tut der Kopf weh) bedeuten dasselbe. Mit ho mal di … geht es genauso bei Bauch, Hals und Zähnen.",
      besser: "Ho mal di testa e anche un po' di mal di gola.",
      besserDe: "Ich habe Kopfschmerzen und auch ein bisschen Halsschmerzen.",
      thema: "317b0653-99d6-510e-a888-0f65338d3ece",
      karten: [
        { it: "Ho mal di gola.", de: "Ich habe Halsschmerzen." },
        { it: "Ho mal di denti.", de: "Ich habe Zahnschmerzen." }
      ] }
  ],
  "dialog:a9ab2f1b-a61c-57b3-af45-2e14e6b184d1": [
    { datum: "2026-11-29 20:00", antwort: "nella mia città ci sono molti musei e il duomo …",
      text: "Sehr gut: nella mia città und ci sono molti musei sind genau richtig (dein erster Versuch „nella mia città“ war nur noch nicht fertig). Kleiner Feinschliff: Für eine Sache (Einzahl) sagt man c'è – also „… e c'è il duomo“.",
      besser: "Nella mia città ci sono molti musei e c'è un duomo bellissimo. Vale la pena vederlo!",
      besserDe: "In meiner Stadt gibt es viele Museen und einen wunderschönen Dom. Es lohnt sich, ihn anzusehen!",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "c'è un duomo bellissimo", de: "es gibt einen wunderschönen Dom" },
        { it: "Vale la pena vederlo!", de: "Es lohnt sich, ihn anzusehen!" }
      ] },
    { datum: "2026-12-13 14:00", antwort: "nella mia città c'è da vedere un Duomo grande",
      text: "Richtig – und schön, dass du die Wendung c'è da vedere (es gibt … zu sehen) aus der Frage übernommen hast! Feinschliff: duomo schreibt man klein, und „groß“ steht bei Gebäuden gern vorne: un grande duomo. Gibt es in der Stadt nur einen Dom, sagt man eher il duomo.",
      besser: "Nella mia città c'è da vedere il duomo, che è molto grande e antico.",
      besserDe: "In meiner Stadt kann man den Dom anschauen, der sehr groß und alt ist.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "C'è da vedere il duomo.", de: "Man kann den Dom anschauen." },
        { it: "molto grande e antico", de: "sehr groß und alt" }
      ] },
    { datum: "2026-12-16 10:00", antwort: "nella mia città c'è da vedere molti musei",
      text: "Gut verständlich! Kleinigkeit: Bei mehreren Dingen heißt es ci sono statt c'è – am natürlichsten: Nella mia città ci sono molti musei da vedere.",
      besser: "Nella mia città ci sono molti musei da vedere e una bella piazza.",
      besserDe: "In meiner Stadt gibt es viele Museen zu sehen und einen schönen Platz.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "Ci sono molti musei da vedere.", de: "Es gibt viele Museen zu sehen." }
      ] },
    { datum: "2026-12-29 19:30", antwort: "nella mia città c'è da vedere il duomo",
      text: "Richtig – und sehr schön gebaut! „c'è da vedere“ heißt „es gibt etwas zu sehen“ (da + Grundform = zu + Verb, wie in „c'è da fare“ = es gibt etwas zu tun). „nella mia città“ = in meiner Stadt (in + la = nella).",
      besser: "Nella mia città c'è da vedere il duomo e c'è anche un bel museo.",
      besserDe: "In meiner Stadt gibt es den Dom zu sehen, und es gibt auch ein schönes Museum.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [ { it: "c'è anche un bel museo", de: "es gibt auch ein schönes Museum" } ] }
  ],
  "dialog:a893389b-a0c6-5cde-b2c9-12927ea14b31": [
    { datum: "2026-11-29 20:00", antwort: "Sì mi piace molto la musica italiana",
      text: "Das war richtig – die App hatte es fälschlich als falsch gewertet, ist jetzt behoben. Auch „Sì, la musica italiana mi piace molto“ passt. Bei „… mi piace la musica italiana molto“ steht molto ungewöhnlich am Ende – üblich ist es direkt hinter piace: mi piace molto.",
      besser: "Sì, mi piace molto la musica italiana, soprattutto le canzoni vecchie.",
      besserDe: "Ja, ich mag italienische Musik sehr, vor allem die alten Lieder.",
      thema: "d5d371fc-dc9e-55b4-b39c-24b9a8eab904",
      karten: [
        { it: "Mi piace molto la musica italiana.", de: "Ich mag italienische Musik sehr." },
        { it: "le canzoni vecchie", de: "die alten Lieder" }
      ] }
  ],
  "dialog:fc1189ff-77fd-5127-8ada-3ef662a46abb": [
    { datum: "2026-11-29 20:00", antwort: "nella mia famiglia ci sono cinque persone",
      text: "Perfekt – genau richtig! Im Alltag sagen Italiener dafür auch kurz: Siamo in cinque (wir sind zu fünft).",
      besser: "Nella mia famiglia siamo in cinque: i miei genitori, mia sorella, mio fratello e io.",
      besserDe: "In meiner Familie sind wir zu fünft: meine Eltern, meine Schwester, mein Bruder und ich.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Siamo in cinque.", de: "Wir sind zu fünft." },
        { it: "i miei genitori", de: "meine Eltern" }
      ] },
    { datum: "2026-12-13 10:00", antwort: "nella mia famiglia ci sono cinque persone. I meie genitori, miei sorelle e io",
      text: "Sehr gut, schon zwei Sätze! Eine Kleinigkeit: In der Mehrzahl braucht mein/meine den Artikel, und bei weiblichen Wörtern heißt es mie: i miei genitori (meine Eltern), aber le mie sorelle (meine Schwestern). Ohne Artikel geht es nur in der Einzahl: mia sorella.",
      besser: "Nella mia famiglia siamo in cinque: i miei genitori, le mie due sorelle e io.",
      besserDe: "In meiner Familie sind wir zu fünft: meine Eltern, meine zwei Schwestern und ich.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "le mie sorelle", de: "meine Schwestern" },
        { it: "i miei fratelli", de: "meine Brüder / meine Geschwister" }
      ] },
    { datum: "2026-12-17 20:00", antwort: "ci sono miei genitori due sorelle e mio",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Der Anfang stimmt, aber es fehlen die Artikel: In der Mehrzahl heißt es i miei genitori und le mie due sorelle. Am Ende war die Antwort abgeschnitten – vermutlich wolltest du „e io“ sagen. Und bei „Quante persone …?“ passt noch eine Zahl dazu.",
      besser: "Siamo in cinque: ci sono i miei genitori, le mie due sorelle e io.",
      besserDe: "Wir sind zu fünft: meine Eltern, meine zwei Schwestern und ich.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "le mie due sorelle", de: "meine zwei Schwestern" }
      ] }
  ],
  "dialog:2e94720c-02d8-5cb1-ad0c-78885aa10872": [
    { datum: "2026-11-29 20:00", antwort: "sto bene grazie E tu",
      text: "Perfekt! (Beim ersten Versuch hattest du „wie geht's“ auf Deutsch gesagt – die App hört bei Frage & Antwort nur Italienisch.) Wer möchte, fragt noch etwas dazu.",
      besser: "Sto bene, grazie, e tu? Come va il lavoro?",
      besserDe: "Mir geht es gut, danke, und dir? Wie läuft die Arbeit?",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "Come va il lavoro?", de: "Wie läuft die Arbeit?" }
      ] }
  ],
  "dialog:b54477b7-2c98-5c04-b06f-15f158688320": [
    { datum: "2026-11-29 20:00", antwort: "Mia madre si chiama …",
      text: "Richtig – mia madre (ohne Artikel, weil Familie in der Einzahl) und si chiama sind genau so korrekt. Den Namen hat das Handy vielleicht nicht ganz richtig verstanden – das macht nichts.",
      besser: "Mia madre si chiama Maria e abita vicino a me.",
      besserDe: "Meine Mutter heißt Maria und wohnt in meiner Nähe.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "abita vicino a me", de: "sie/er wohnt in meiner Nähe" }
      ] },
    { datum: "2026-12-13 10:00", antwort: "la mia madre si chiama …",
      text: "Fast! Nur das la muss weg: mia madre – bei Familienmitgliedern in der Einzahl steht kein Artikel (mia madre, mio padre, mia sorella). Dein zweiter Versuch „Mia madre si chiama …“ war genau richtig. Ausnahme zum Merken: la mia mamma (Mama) bekommt den Artikel.",
      besser: "Mia madre si chiama … e mio padre si chiama …",
      besserDe: "Meine Mutter heißt … und mein Vater heißt …",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Mio padre si chiama Paolo.", de: "Mein Vater heißt Paolo." },
        { it: "la mia mamma", de: "meine Mama (mit Artikel)" }
      ] },
    { datum: "2026-12-13 10:00", antwort: "Mia madre si chiama …",
      text: "Perfekt – ohne Artikel, genau so. (Den Namen lasse ich hier weg.)",
      besser: "Mia madre si chiama … e ha settant'anni.",
      besserDe: "Meine Mutter heißt … und ist siebzig Jahre alt.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Ha settant'anni.", de: "Sie/Er ist siebzig Jahre alt." }
      ] }
  ],
  "dialog:764d0a9d-dc15-57f5-8636-603d5e73a0e7": [
    { datum: "2026-12-13 10:00", antwort: "Sì è la prima volta in Italia",
      text: "Der Satz ist richtig gebaut! Nur passt das sì nicht ganz: Die Frage heißt „Warst du schon einmal in Italien?“ – wenn es das erste Mal ist, sagt man eher No, è la prima volta. Wer schon da war: Sì, ci sono già stato (ja, ich war schon dort).",
      besser: "No, è la prima volta che vengo in Italia.",
      besserDe: "Nein, es ist das erste Mal, dass ich nach Italien komme.",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "Sì, ci sono già stato.", de: "Ja, ich war schon dort." },
        { it: "È la prima volta che vengo in Italia.", de: "Es ist das erste Mal, dass ich nach Italien komme." }
      ] }
  ],
  "dialog:58b6adf3-25b1-55d8-889f-0a62543fc570": [
    { datum: "2026-12-13 10:00", antwort: "zie sì",
      text: "Hier hat das Handy dich wohl nicht richtig verstanden – „zie“ gibt es so nicht. Kurze Antworten wie „Sì, lì“ erkennt es schlecht; sag lieber einen ganzen Satz, dann klappt es besser.",
      besser: "Sì, certo. Il bagno è in fondo a destra.",
      besserDe: "Ja, natürlich. Die Toilette ist hinten rechts.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "Il bagno è in fondo a destra.", de: "Die Toilette ist hinten rechts." },
        { it: "in fondo", de: "hinten / am Ende" }
      ] },
    { datum: "2026-12-16 10:00", antwort: "Sì il bagno è qui",
      text: "Richtig – diesmal hat das Handy alles verstanden. Als Kellner zeigt man noch kurz die Richtung.",
      besser: "Sì, il bagno è qui a sinistra, accanto alla porta.",
      besserDe: "Ja, die Toilette ist hier links, neben der Tür.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "accanto alla porta", de: "neben der Tür" }
      ] }
  ],
  "dialog:82364612-0d1b-57cf-9ae7-bdc437e60255": [
    { datum: "2026-12-13 10:00", antwort: "l'acqua",
      text: "Richtig – l'acqua. Noch schöner als ganzer Satz: Si dice l'acqua (das hast du beim dritten Versuch genau so gesagt).",
      besser: "In italiano si dice „l'acqua“.",
      besserDe: "Auf Italienisch sagt man „l'acqua“.",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba",
      karten: [
        { it: "In italiano si dice …", de: "Auf Italienisch sagt man …" }
      ] },
    { datum: "2026-12-13 10:00", antwort: "passa in italiano si dice l'acqua",
      text: "Der Satz „in italiano si dice l'acqua“ ist richtig – nur vorne stand ein Wort zu viel (das Handy hörte „passa“, vermutlich hast du „Wasser“ auf Deutsch gesagt). Ab jetzt zählt auch „In italiano si dice l'acqua“ als richtig.",
      besser: "„Wasser“ in italiano si dice „l'acqua“.",
      besserDe: "„Wasser“ heißt auf Italienisch „l'acqua“.",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba" },
    { datum: "2026-12-13 10:00", antwort: "si dice l'acqua",
      text: "Perfekt!",
      besser: "Si dice l'acqua. E „Brot“ si dice il pane.",
      besserDe: "Man sagt l'acqua. Und „Brot“ heißt il pane.",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba" }
  ],
  "dialog:a7b84936-d616-5b77-9f92-d587f525d6c1": [
    { datum: "2026-12-13 10:00", antwort: "Sì ho due sorelle",
      text: "Richtig, beide Versuche („Ho due sorelle“ und „Sì, ho due sorelle“). Mehr erzählen geht so: wie sie heißen oder wo sie wohnen – Achtung, in der Mehrzahl mit Artikel: le mie sorelle.",
      besser: "Sì, ho due sorelle. Le mie sorelle abitano vicino a me.",
      besserDe: "Ja, ich habe zwei Schwestern. Meine Schwestern wohnen in meiner Nähe.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Le mie sorelle abitano vicino a me.", de: "Meine Schwestern wohnen in meiner Nähe." },
        { it: "la sorella maggiore", de: "die ältere Schwester" },
        { it: "la sorella minore", de: "die jüngere Schwester" }
      ] }
  ],
  "dialog:bc0e84d7-adb7-5478-9558-749ece35e33f": [
    { datum: "2026-12-13 10:00", antwort: "Sì ho una figlia",
      text: "Das war richtig – die App hatte „una figlia“ fälschlich als falsch gewertet (sie kannte nur due, tre … als Zahl). Ist behoben: Sì, ho una figlia / un figlio zählt jetzt als richtig.",
      besser: "Sì, ho una figlia. Ha … anni e abita a …",
      besserDe: "Ja, ich habe eine Tochter. Sie ist … Jahre alt und wohnt in …",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Ho una figlia.", de: "Ich habe eine Tochter." },
        { it: "Ho un figlio.", de: "Ich habe einen Sohn." }
      ] }
  ],
  "dialog:e4d3f2dd-7789-59f9-885e-a2475c5183c6": [
    { datum: "2026-12-13 10:00", antwort: "No non sono sposato",
      text: "Richtig! (Der erste Versuch „no non“ war nur abgebrochen.) Wer mag, sagt noch etwas dazu.",
      besser: "No, non sono sposato, ma ho una compagna.",
      besserDe: "Nein, ich bin nicht verheiratet, aber ich habe eine Partnerin.",
      thema: "bea3c62e-0905-578a-b174-9d14e3acf064",
      karten: [
        { it: "Ho una compagna.", de: "Ich habe eine Partnerin." },
        { it: "Sono divorziato.", de: "Ich bin geschieden." }
      ] }
  ],
  "dialog:9793eab5-1e42-5936-979a-869292ff36cc": [
    { datum: "2026-12-13 18:00", antwort: "Buongiorno vorrei una tavola per due persone per favore",
      text: "Fast perfekt – zu deiner Frage „War meine Antwort richtig?“: Satzbau und Höflichkeit stimmen genau. Nur ein Wort: Der Tisch im Restaurant heißt il tavolo (männlich) → un tavolo per due persone. La tavola ist eher der gedeckte Esstisch zu Hause („a tavola!“ = zu Tisch!). Mit Buongiorno vorne zählt die Antwort ab jetzt auch.",
      besser: "Buongiorno, vorrei un tavolo per due persone, per favore. Possibilmente vicino alla finestra.",
      besserDe: "Guten Tag, ich hätte gern einen Tisch für zwei Personen, bitte. Wenn möglich am Fenster.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "Vorrei un tavolo per due persone.", de: "Ich hätte gern einen Tisch für zwei Personen." },
        { it: "vicino alla finestra", de: "am Fenster" },
        { it: "A tavola!", de: "Zu Tisch! (Essen ist fertig)" }
      ] },
    { datum: "2026-12-17 20:00", antwort: "Buongiorno vorrei un caffè e un cornetto di pistacchio",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Ja, das versteht jeder Barista – und der Satz ist richtig gebaut. Noch typischer sagt man al pistacchio (mit Pistazienfüllung): un cornetto al pistacchio, ebenso al cioccolato, alla crema. Die App kannte so lange Bestellungen noch nicht – ab jetzt zählt „Buongiorno, vorrei un …“ mit beliebig langer Bestellung als richtig. (Beim ersten Versuch hat das Mikro „pistacchio“ doppelt gehört.)",
      besser: "Buongiorno, vorrei un caffè e un cornetto al pistacchio, per favore.",
      besserDe: "Guten Morgen, ich hätte gern einen Kaffee und ein Pistazien-Croissant, bitte.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "un cornetto al pistacchio", de: "ein Croissant mit Pistazie" },
        { it: "un cornetto alla crema", de: "ein Croissant mit Vanillecreme" }
      ] }
  ],
  "dialog:8a1e68f1-c77e-58f6-8e01-ddae51c9ea81": [
    { datum: "2026-12-13 18:00", antwort: "la capitale d'Italia è Roma",
      text: "Richtig – ganzer Satz, perfekt!",
      besser: "La capitale d'Italia è Roma, la Città Eterna.",
      besserDe: "Die Hauptstadt Italiens ist Rom, die Ewige Stadt.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "la capitale", de: "die Hauptstadt" }
      ] },
    { datum: "2026-12-16 10:00", antwort: "la capitale d'Italia è Roma",
      text: "Wieder perfekt – der ganze Satz sitzt!",
      besser: "La capitale d'Italia è Roma, ma la mia città preferita è Firenze.",
      besserDe: "Die Hauptstadt Italiens ist Rom, aber meine Lieblingsstadt ist Florenz.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "la mia città preferita", de: "meine Lieblingsstadt" }
      ] }
  ],
  "dialog:a6aaafa4-cd65-5920-9d58-33378cdec1bd": [
    { datum: "2026-12-13 18:00", antwort: "Sì mi piace molto cucinare la pasta",
      text: "Richtig! „Sì, mi piace molto cucinare“ war genau richtig, und mit „la pasta“ dahinter ebenso – das hatte die App nur als „fast“ gewertet; ist behoben. Bei „Sì, mi cucinare“ fehlte piace: mi piace + Grundform = ich … gern.",
      besser: "Sì, mi piace molto cucinare, soprattutto la pasta e il risotto.",
      besserDe: "Ja, ich koche sehr gern, vor allem Pasta und Risotto.",
      thema: "d5d371fc-dc9e-55b4-b39c-24b9a8eab904",
      karten: [
        { it: "Mi piace molto cucinare.", de: "Ich koche sehr gern." },
        { it: "soprattutto la pasta", de: "vor allem Pasta" }
      ] },
    { datum: "2026-12-29 20:00", antwort: "Sì amo cucinare",
      text: "Das war richtig! „amo cucinare“ = ich liebe es zu kochen – sehr natürlich, sogar stärker als „mi piace“. Die App kannte diese Antwort noch nicht; ich habe sie eingetragen, jetzt zählt sie. Zum Unterschied: mi piace = ich mag es gern, amo / adoro = ich liebe es.",
      besser: "Sì, amo cucinare, soprattutto la pasta.",
      besserDe: "Ja, ich liebe es zu kochen, vor allem Pasta.",
      thema: "71404246-41e7-551b-8ace-28398f40db6a",
      karten: [ { it: "amo cucinare", de: "ich liebe es zu kochen" }, { it: "soprattutto la pasta", de: "vor allem Pasta" } ] }
  ],
  "dialog:405ec0f3-a445-5531-95a7-362f1c843f3c": [
    { datum: "2026-12-13 18:00", antwort: "sono di … in Germania",
      text: "Richtig – sono di + Stadt ist genau die Antwort. (Den Ort lasse ich hier weg.) Schön wäre noch ein Komma und ein zweiter Satz.",
      besser: "Sono di …, in Germania. Ma adesso abito a …",
      besserDe: "Ich komme aus …, in Deutschland. Aber jetzt wohne ich in …",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "Sono tedesco.", de: "Ich bin Deutscher." },
        { it: "Ma adesso abito a …", de: "Aber jetzt wohne ich in …" }
      ] },
    { datum: "2026-12-15 10:00", antwort: "sono di …",
      text: "Richtig! (Beim ersten Versuch hat das Handy statt „di“ etwas anderes verstanden – sprich das kleine di ruhig deutlich.)",
      besser: "Sono di …, ma abito a … da dieci anni.",
      besserDe: "Ich komme aus …, aber ich wohne seit zehn Jahren in …",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "da dieci anni", de: "seit zehn Jahren" }
      ] },
    { datum: "2026-12-29 19:30", antwort: "sono di Monaco in Germania",
      text: "Richtig! „Sono di Monaco“ sagt, woher du stammst (essere di + Stadt), „in Germania“ ergänzt das Land – das klingt sehr natürlich. Mit dem Land allein: Vengo dalla Germania.",
      besser: "Sono di Monaco, in Germania. E tu, di dove sei?",
      besserDe: "Ich komme aus München in Deutschland. Und du, woher kommst du?",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [ { it: "E tu, di dove sei?", de: "Und du, woher kommst du?" } ] }
  ],
  "dialog:383a7efd-4d1c-5b7f-b7ab-61e980089593": [
    { datum: "2026-12-15 10:00", antwort: "il tempo è buono",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Man versteht dich, aber so sagt es kein Italiener. Beim Wetter heißt es bello statt buono (buono = gut beim Essen): Il tempo è bello – oder noch typischer mit fare: Fa bel tempo (es ist schönes Wetter). Beide zählen jetzt als richtig.",
      besser: "Oggi fa bel tempo: c'è il sole e fa caldo.",
      besserDe: "Heute ist schönes Wetter: Die Sonne scheint und es ist warm.",
      thema: "d5d371fc-dc9e-55b4-b39c-24b9a8eab904",
      karten: [
        { it: "Fa bel tempo.", de: "Es ist schönes Wetter." },
        { it: "Fa brutto tempo.", de: "Es ist schlechtes Wetter." }
      ] },
    { datum: "2026-12-17 20:00", antwort: "oggi il tempo fa bello fa caldo e c'è il sole",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Fast! „fa caldo e c'è il sole“ ist perfekt. Nur „il tempo fa bello“ mischt zwei Ausdrücke: entweder il tempo è bello oder fa bello / fa bel tempo (ohne „il tempo“ davor). Dein erster Versuch „Oggi il tempo è bello“ war genau richtig.",
      besser: "Oggi fa bel tempo: fa caldo e c'è il sole.",
      besserDe: "Heute ist schönes Wetter: Es ist warm und die Sonne scheint.",
      thema: "d5d371fc-dc9e-55b4-b39c-24b9a8eab904",
      karten: [
        { it: "Fa bello.", de: "Es ist schön (Wetter)." }
      ] }
  ],
  "dialog:0078270d-817e-5ce1-8498-3e9e0d5d29f8": [
    { datum: "2026-12-15 10:00", antwort: "abito a …",
      text: "Richtig – abito a + Stadt. (Der erste Versuch „abito a“ war nur abgeschnitten.) Mit einem zweiten Satz klingt es schon richtig nach Gespräch.",
      besser: "Abito a …, in centro, vicino alla stazione.",
      besserDe: "Ich wohne in …, im Zentrum, in der Nähe des Bahnhofs.",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "Abito in centro.", de: "Ich wohne im Zentrum." },
        { it: "vicino alla stazione", de: "in der Nähe des Bahnhofs" }
      ] },
    { datum: "2026-12-17 20:00", antwort: "abito a … in Germania",
      text: "Richtig – a vor der Stadt, in vor dem Land. Genau so! (Den Ort lasse ich hier weg.)",
      besser: "Abito a …, in Germania, vicino al fiume.",
      besserDe: "Ich wohne in …, in Deutschland, in der Nähe des Flusses.",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "vicino al fiume", de: "in der Nähe des Flusses" }
      ] }
  ],
  "dialog:bdc3cebe-2f5e-513f-bdf6-4bcb46716b0d": [
    { datum: "2026-12-15 10:00", antwort: "nel mio frigorifero ci sono latte e uova",
      text: "Richtig – und gut korrigiert: Die Mehrzahl von l'uovo (das Ei) ist unregelmäßig: le uova (nicht uovi). Genauso: il paio → le paia, il dito → le dita.",
      besser: "Nel mio frigorifero c'è il latte e ci sono sei uova, un po' di formaggio e del burro.",
      besserDe: "In meinem Kühlschrank gibt es Milch, sechs Eier, ein bisschen Käse und Butter.",
      thema: "71404246-41e7-551b-8ace-28398f40db6a",
      karten: [
        { it: "le uova", de: "die Eier" },
        { it: "un po' di formaggio", de: "ein bisschen Käse" }
      ] }
  ],
  "dialog:f1b9899d-215f-5581-b861-7f7ba49cf293": [
    { datum: "2026-12-13 18:00", antwort: "Sì è un supermercato vicino",
      text: "Verständlich, aber hier fehlte ein Wörtchen: è = (er/sie/es) ist, c'è = es gibt. Also: Sì, c'è un supermercato vicino. Dein zweiter Versuch „Sì, c'è un supermercato vicino a casa mia“ war perfekt.",
      besser: "Sì, c'è un supermercato vicino a casa mia, a cinque minuti a piedi.",
      besserDe: "Ja, es gibt einen Supermarkt in der Nähe meiner Wohnung, fünf Minuten zu Fuß.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6",
      karten: [
        { it: "a cinque minuti a piedi", de: "fünf Minuten zu Fuß" },
        { it: "C'è un supermercato vicino.", de: "Es gibt einen Supermarkt in der Nähe." }
      ] },
    { datum: "2026-12-17 20:00", antwort: "Sì c'è un supermercato vicino",
      text: "Richtig – diesmal mit c'è, perfekt!",
      besser: "Sì, c'è un supermercato vicino, a due minuti a piedi.",
      besserDe: "Ja, es gibt einen Supermarkt in der Nähe, zwei Minuten zu Fuß.",
      thema: "2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6" }
  ],
  "dialog:04a32a76-55a0-520b-a480-addecf8df81a": [
    { datum: "2026-12-16 10:00", antwort: "Oggi è lunedì",
      text: "Richtig! Wochentage schreibt man klein, und wer mag, hängt das Datum an: il + Zahl + Monat.",
      besser: "Oggi è lunedì, il quindici dicembre.",
      besserDe: "Heute ist Montag, der fünfzehnte Dezember.",
      thema: "a2a908bc-9958-50dd-99d9-f416df51d46c",
      karten: [
        { it: "Domani è martedì.", de: "Morgen ist Dienstag." },
        { it: "il quindici dicembre", de: "der fünfzehnte Dezember" }
      ] }
  ],
  "dialog:6dead9c2-6e8f-52a9-ad9d-2132aa834a2d": [
    { datum: "2026-12-23 11:00", antwort: "Sì sono molto stanco ho lavorato tutto il giorno",
      text: "Richtig – und genau der Satz, den ich vorgeschlagen hatte. Mit Satzzeichen: Sì, sono molto stanco. Ho lavorato tutto il giorno. (ho lavorato = ich habe gearbeitet, tutto il giorno = den ganzen Tag.) Die App erkannte den zweiten Teil noch nicht – jetzt zählt er. Auch „ogni giorno“ wäre grammatisch richtig, heißt aber „jeden Tag“.",
      besser: "Sì, sono molto stanco. Ho lavorato tutto il giorno.",
      besserDe: "Ja, ich bin sehr müde. Ich habe den ganzen Tag gearbeitet.",
      thema: "4a89fc88-8a59-5dd5-9057-46d44de72ee5" },
    { datum: "2026-12-17 20:00", antwort: "Sì sono molto stanco",
      text: "Richtig! Eine Frau sagt stanca. Mit einem Grund klingt es noch natürlicher.",
      besser: "Sì, sono molto stanco: ho lavorato tutto il giorno.",
      besserDe: "Ja, ich bin sehr müde: Ich habe den ganzen Tag gearbeitet.",
      thema: "4a89fc88-8a59-5dd5-9057-46d44de72ee5",
      karten: [
        { it: "Ho lavorato tutto il giorno.", de: "Ich habe den ganzen Tag gearbeitet." }
      ] }
  ],
  "dialog:e9d7dff4-a0a1-53da-aa07-5459aa9ef64b": [
    { datum: "2026-12-17 20:00", antwort: "Sì ho molto fame",
      text: "Fast! la fame ist weiblich, und molto passt sich hier an wie ein Eigenschaftswort: ho molta fame (großen Hunger). Ebenso: ho molta sete, ho molto sonno (il sonno ist männlich).",
      besser: "Sì, ho molta fame! Andiamo a mangiare?",
      besserDe: "Ja, ich habe großen Hunger! Gehen wir essen?",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "Ho molta fame.", de: "Ich habe großen Hunger." },
        { it: "Ho molta sete.", de: "Ich habe großen Durst." }
      ] },
    { datum: "2026-12-29 19:00", antwort: "Sì ho molta fame",
      text: "Richtig! Diesmal stimmt alles: la fame ist weiblich, darum „molta“. In der Schrift setzt man nach „sì“ ein Komma („Sì, ho molta fame.“) – für die App spielt das keine Rolle, ist aber üblich.",
      besser: "Sì, ho molta fame. Mangiamo qualcosa?",
      besserDe: "Ja, ich habe großen Hunger. Essen wir etwas?",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [ { it: "Mangiamo qualcosa?", de: "Essen wir etwas?" } ] }
  ],
  "dialog:2e035b6d-b35c-5213-b3d4-aaa9a7462286": [
    { datum: "2026-12-17 20:00", antwort: "In italiano si dice guten morgen Buongiorno",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Ja – „In italiano si dice buongiorno“ ist genau richtig. Das Handy hat nur das deutsche „Guten Morgen“ mit aufgeschrieben. Ab jetzt zählt „In italiano si dice buongiorno“ als richtig; das deutsche Wort am besten weglassen.",
      besser: "In italiano si dice buongiorno. E la sera si dice buonasera.",
      besserDe: "Auf Italienisch sagt man buongiorno. Und abends sagt man buonasera.",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07" }
  ],
  "dialog:783d62f2-74d4-5cfb-ba67-f2db1daa5bb6": [
    { datum: "2026-12-17 20:00", antwort: "No grazie Vorrei un cappuccino",
      text: "Zu deiner Frage „War meine Antwort richtig?“: Ja, das war richtig und höflich – die App kannte „No, grazie“ nur ohne Zusatz. Ist behoben: „No, grazie, vorrei …“ zählt jetzt als richtig.",
      besser: "No, grazie, vorrei un cappuccino, se possibile.",
      besserDe: "Nein, danke, ich hätte gern einen Cappuccino, wenn möglich.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1",
      karten: [
        { it: "se possibile", de: "wenn möglich" }
      ] }
  ],
  "dialog:e11a99b2-4edb-54e1-92c6-270df8d528bb": [
    { datum: "2026-12-17 20:00", antwort: "si estò imparando l'italiano per quattro settimane",
      text: "Gute Idee mit sto imparando (ich lerne gerade) – „estò“ ist Spanisch, auf Italienisch nur sto. Und „seit vier Wochen“ heißt da quattro settimane (da = seit), per quattro settimane wäre „für vier Wochen“. Gefragt war aber warum – darauf antwortet man mit perché …",
      besser: "Imparo l'italiano perché amo l'Italia. Sto imparando da quattro settimane.",
      besserDe: "Ich lerne Italienisch, weil ich Italien liebe. Ich lerne seit vier Wochen.",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba",
      karten: [
        { it: "Sto imparando da quattro settimane.", de: "Ich lerne seit vier Wochen." },
        { it: "perché amo l'Italia", de: "weil ich Italien liebe" }
      ] }
  ],
  "dialog:967e4b35-33b0-58c4-95d6-8b2c822ec32d": [
    { datum: "2026-12-17 20:00", antwort: "sto bene grazie E lei",
      text: "Richtig! In der Sie-Form schreibt man Lei gern groß: E Lei?",
      besser: "Sto bene, grazie. E Lei? Tutto bene?",
      besserDe: "Mir geht es gut, danke. Und Ihnen? Alles gut?",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [
        { it: "Tutto bene?", de: "Alles gut?" }
      ] }
  ],
  "dialog:fcfaa5ab-a270-5fe1-a6fd-1fbbeea393b2": [
    { datum: "2026-12-23 11:00", antwort: "la mattina bevo un cappuccino e un bicchiere di acqua naturale",
      text: "Richtig! Eine kleine Verfeinerung: vor einem Selbstlaut kürzt man gern – un bicchiere d'acqua. „di acqua“ versteht jeder, d'acqua klingt natürlicher. Zählt jetzt (auch mit zwei Getränken).",
      besser: "La mattina bevo un cappuccino e un bicchiere d'acqua naturale.",
      besserDe: "Morgens trinke ich einen Cappuccino und ein Glas stilles Wasser.",
      thema: "0566f9b3-5638-5395-b69b-98f585d161b1" }
  ],
  "dialog:318e8fc0-6e24-59d3-9f09-56592aeb1ba2": [
    { datum: "2026-12-23 11:00", antwort: "Sì parlo tedesco e un po' di italiano",
      text: "Richtig! „un po' di italiano“ = ein bisschen Italienisch – genau so sagt man es. Zählt jetzt.",
      besser: "Sì, parlo tedesco e un po' di italiano. E tu?",
      besserDe: "Ja, ich spreche Deutsch und ein bisschen Italienisch. Und du?",
      thema: "d4144f6a-5f54-52ff-93dd-a9d361ffb5ba",
      karten: [ { it: "un po' di italiano", de: "ein bisschen Italienisch" } ] }
  ],
  "dialog:8f744a4c-e44c-5f58-b8fb-be76792fdc8f": [
    { datum: "2026-12-23 11:00", antwort: "nel mio tempo libero faccio il Sport",
      text: "Fast – nur der Artikel stimmt nicht: Bei „Sport machen“ sagt man faccio sport, ganz ohne Artikel. Mit Artikel heißt es lo sport (vor sp- steht lo): Mi piace lo sport. Also: Nel mio tempo libero faccio sport.",
      besser: "Nel mio tempo libero faccio sport e ascolto la musica.",
      besserDe: "In meiner Freizeit mache ich Sport und höre Musik.",
      thema: "4a89fc88-8a59-5dd5-9057-46d44de72ee5",
      karten: [ { it: "Faccio sport.", de: "Ich mache Sport." } ] }
  ],
  "dialog:725b7cf5-b3c5-5f80-9628-362188ae81d5": [
    { datum: "2026-12-29 19:00", antwort: "il mio colore preferito è blu",
      text: "Richtig – ein klarer, natürlicher Satz! Zwei Kleinigkeiten zum Merken: Bei Farben darf man den Artikel setzen („è il blu“, die Farbe als Sache) oder weglassen („è blu“) – beides ist richtig. Und „preferito“ passt sich an: il mio colore preferito (männlich), la mia canzone preferita (weiblich).",
      besser: "Il mio colore preferito è il blu, perché mi ricorda il mare.",
      besserDe: "Meine Lieblingsfarbe ist Blau, weil es mich ans Meer erinnert.",
      thema: "9141073c-8aac-570c-91a2-3ea95729bd41",
      karten: [ { it: "perché mi ricorda il mare", de: "weil es mich ans Meer erinnert" } ] }
  ],
  "dialog:f6b70a07-5dd3-50a2-bbfc-8b055c4d62ce": [
    { datum: "2026-12-29 19:00", antwort: "mi chiamo Marco e tu",
      text: "Richtig – und du hast gleich die Gegenfrage gestellt, das klingt sehr natürlich! Geschrieben würde man es so setzen: „Mi chiamo Marco. E tu?“ (E tu? = Und du?). Bei jemandem, den man siezt, fragt man „E Lei?“.",
      besser: "Mi chiamo Marco, piacere! E tu, come ti chiami?",
      besserDe: "Ich heiße Marco, freut mich! Und du, wie heißt du?",
      thema: "6376adc3-f05f-5b2e-b9c8-7f482dcf9c07",
      karten: [ { it: "E tu?", de: "Und du?" }, { it: "E Lei?", de: "Und Sie?" } ] }
  ],
  "dialog:e009a7ae-1552-58f3-916f-f9ca758d98e9": [
    { datum: "2026-12-29 19:30", antwort: "due + tre fa cinque",
      text: "Richtig! Das Pluszeichen sagt man „più“: due più tre fa cinque. Dazu: meno = minus (cinque meno due fa tre), per = mal, diviso = geteilt durch.",
      besser: "Due più tre fa cinque.",
      besserDe: "Zwei plus drei ist fünf.",
      thema: "d0ea8285-6a14-56c3-a761-0409b07e68ed",
      karten: [ { it: "cinque meno due fa tre", de: "fünf minus zwei ist drei" } ] }
  ],
  "dialog:9adeb716-7266-53cd-9c9b-f8e638a5bcf6": [
    { datum: "2026-12-29 20:00", antwort: "Sì ho bisogno di aiuto",
      text: "Das war richtig! „Ho bisogno di aiuto“ = ich brauche Hilfe (avere bisogno di + Hauptwort). Die App kannte diese Antwort noch nicht; ich habe sie eingetragen, jetzt zählt sie. Zum Merken: bisogno di + Hauptwort (di aiuto, di un medico), aber bisogno di + Grundform (ho bisogno di dormire).",
      besser: "Sì, c'è un problema: ho bisogno di aiuto, per favore.",
      besserDe: "Ja, es gibt ein Problem: Ich brauche Hilfe, bitte.",
      thema: "317b0653-99d6-510e-a888-0f65338d3ece",
      karten: [ { it: "ho bisogno di aiuto", de: "ich brauche Hilfe" } ] }
  ],

};
