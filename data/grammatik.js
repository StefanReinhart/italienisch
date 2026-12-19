// Grammatik-Daten: Verben im Präsens (presente)
window.PERSONEN = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
window.PERSONEN_DE = ["ich", "du", "er/sie", "wir", "ihr", "sie"];

// Unregelmäßige Verben: alle sechs Formen
window.VERBEN_UNREGELMAESSIG = {
  "essere":  { de: "sein",            formen: ["sono", "sei", "è", "siamo", "siete", "sono"] },
  "avere":   { de: "haben",           formen: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"] },
  "andare":  { de: "gehen",           formen: ["vado", "vai", "va", "andiamo", "andate", "vanno"] },
  "fare":    { de: "machen",          formen: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"] },
  "stare":   { de: "sein / bleiben",  formen: ["sto", "stai", "sta", "stiamo", "state", "stanno"] },
  "venire":  { de: "kommen",          formen: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"] },
  "volere":  { de: "wollen",          formen: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"] },
  "potere":  { de: "können",          formen: ["posso", "puoi", "può", "possiamo", "potete", "possono"] },
  "dovere":  { de: "müssen",          formen: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"] },
  "sapere":  { de: "wissen",          formen: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"] },
  "dire":    { de: "sagen",           formen: ["dico", "dici", "dice", "diciamo", "dite", "dicono"] },
  "dare":    { de: "geben",           formen: ["do", "dai", "dà", "diamo", "date", "danno"] },
  "bere":    { de: "trinken",         formen: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"] },
  "uscire":  { de: "hinausgehen",     formen: ["esco", "esci", "esce", "usciamo", "uscite", "escono"] }
};

// Regelmäßige Verben (werden automatisch konjugiert)
// "isc" = Verben auf -ire mit Einschub -isc- (capire → capisco)
window.VERBEN_REGELMAESSIG = [
  { inf: "parlare",   de: "sprechen" },
  { inf: "abitare",   de: "wohnen" },
  { inf: "lavorare",  de: "arbeiten" },
  { inf: "comprare",  de: "kaufen" },
  { inf: "aspettare", de: "warten" },
  { inf: "ascoltare", de: "zuhören" },
  { inf: "guardare",  de: "anschauen" },
  { inf: "arrivare",  de: "ankommen" },
  { inf: "amare",     de: "lieben" },
  { inf: "mangiare",  de: "essen" },
  { inf: "cercare",   de: "suchen" },
  { inf: "pagare",    de: "bezahlen" },
  { inf: "prendere",  de: "nehmen" },
  { inf: "vedere",    de: "sehen" },
  { inf: "leggere",   de: "lesen" },
  { inf: "scrivere",  de: "schreiben" },
  { inf: "chiudere",  de: "schließen" },
  { inf: "vivere",    de: "leben" },
  { inf: "dormire",   de: "schlafen" },
  { inf: "sentire",   de: "hören / fühlen" },
  { inf: "aprire",    de: "öffnen" },
  { inf: "partire",   de: "abreisen" },
  { inf: "capire",    de: "verstehen", isc: true },
  { inf: "finire",    de: "beenden", isc: true },
  { inf: "preferire", de: "bevorzugen", isc: true },
  { inf: "pulire",    de: "putzen", isc: true }
];

// Kurze Erklärungen, die in der App angezeigt werden
window.GRAMMATIK_HILFE = {
  praep: `<p><b>Präpositionen</b> sind die kleinen Wörter wie <i>a, in, di, da, su, con, per, tra/fra</i>. Sie passen oft nicht 1:1 zum Deutschen. Vieles folgt aber festen Regeln – die stehen hier, in derselben Reihenfolge wie die 10 Bausteine der Präpositionen. Was keiner Regel folgt, lernt man am besten als feste Wendung.</p>

<h3 data-teil="staedte">1. Städte und Länder: a oder in?</h3>
<p><b>Nur 9 einfache Präpositionen:</b> <i>di, a, da, in, con, su, per, tra, fra</i>. <i>tra</i> und <i>fra</i> bedeuten dasselbe – man nimmt, was besser klingt (<i>fra tre giorni</i> statt <i>tra tre giorni</i>, <i>tra amici</i>).</p>
<p><b>Wo und wohin sind gleich:</b> <i>Sono <b>a</b> Roma</i> (ich bin in Rom) · <i>Vado <b>a</b> Roma</i> (ich fahre nach Rom) · <i>Sono / Vado <b>in</b> Italia</i>. Die deutsche Unterscheidung „in / nach / zu“ gibt es nicht.</p>
<table class="tab">
<tr><td><b>Städte, kleine Inseln → a</b></td><td>a Roma, a Milano, a Capri</td></tr>
<tr><td><b>Länder, Regionen, große Inseln → in</b></td><td>in Italia, in Toscana, in Sicilia · in der Mehrzahl mit Artikel: negli Stati Uniti</td></tr></table>
<p>Merkhilfe: <b>Stadt = a, Land = in.</b> Mit beidem: <i>Abito a Berlino, in Germania.</i></p>
<p><b>Die Präpositionen auf einen Blick</b> (alles weitere kommt in den nächsten Bausteinen):</p>
<table class="tab">
<tr><td><b>di</b><br>von, aus</td><td>Besitz: <i>il libro di Marco</i> · Herkunft mit essere: <i>Sono di Roma</i> · Material und Inhalt: <i>di legno, un bicchiere di vino</i> · Thema: <i>parlare di politica</i> · Vergleich: <i>più alto di me</i> · Tages- und Jahreszeit: <i>di sera, d'estate</i></td></tr>
<tr><td><b>a</b><br>in, nach, zu, um</td><td>Städte: <i>a Roma</i> · Uhrzeit: <i>alle otto</i> · an jemanden: <i>Scrivo a Marco</i> · Entfernung: <i>a cinque minuti</i> · Art: <i>a piedi</i> · Richtung: <i>a destra</i> · Geschmack: <i>gelato al cioccolato</i></td></tr>
<tr><td><b>da</b><br>von her, bei, seit</td><td>Ausgangspunkt: <i>Vengo da Roma</i> · zu / bei Personen: <i>dal medico</i> · seit: <i>da dieci anni</i> · Zweck: <i>qualcosa da bere</i> · Wert: <i>un biglietto da 10 euro</i> · als: <i>da bambino</i></td></tr>
<tr><td><b>in</b><br>in</td><td>Länder: <i>in Italia</i> · Geschäfte, Räume, Orte: <i>in farmacia, in cucina, in banca</i> · Verkehrsmittel: <i>in treno</i> (aber <i>a piedi</i>) · Monate, Jahreszeiten, Jahre: <i>in estate, nel 2020</i> · innerhalb: <i>in due ore</i> · Straßen: <i>in via Roma</i></td></tr>
<tr><td><b>con</b><br>mit</td><td><i>con Maria, con calma, con piacere</i></td></tr>
<tr><td><b>su</b><br>auf, über</td><td>Ort: <i>sul tavolo</i> · Thema: <i>un libro su Roma</i> · ungefähr: <i>sui trent'anni</i> · <i>su internet</i></td></tr>
<tr><td><b>per</b><br>für, durch, wegen</td><td>für: <i>per te</i> · Reiseziel: <i>Parto per Roma</i> · um zu: <i>per imparare</i> · Grund: <i>per la pioggia</i> · durch: <i>passare per Firenze</i></td></tr>
<tr><td><b>tra / fra</b><br>zwischen, in, unter</td><td>zwischen: <i>tra la banca e la posta</i> · in (Zukunft): <i>tra due giorni</i> · unter: <i>tra amici</i></td></tr></table>

<h3 data-teil="orte">2. Orte im Alltag: a, in oder al?</h3>
<p>Ob ein Ort <i>a</i> oder <i>in</i> hat, folgt nur teilweise einer Regel – vieles muss man als feste Wendung lernen. Die größten Gruppen:</p>
<table class="tab">
<tr><td><b>Viele öffentliche Orte → in</b> (ohne Artikel)</td><td>in banca, in posta, in ufficio, in chiesa, in biblioteca, in palestra, in piscina, in piazza, in centro, in città, in campagna, in montagna, in vacanza</td></tr>
<tr><td><b>a + Artikel</b> (auswendig lernen)</td><td>al bar, al ristorante, al cinema, al supermercato, al mare, al parco, alla stazione, all'aeroporto, allo stadio</td></tr>
<tr><td><b>a ohne Artikel</b> (kleine feste Liste – vollständig lernbar)</td><td><b>Orte:</b> a casa, a scuola, a letto, a teatro, a tavola, a messa, a lezione · <b>Mahlzeiten:</b> a colazione, a pranzo, a cena · <b>Fortbewegung:</b> a piedi, a cavallo. Mit Zusatz kommt der Artikel: alla scuola di mio figlio. Achtung: a teatro, aber al cinema · üblich: al lavoro.</td></tr>
<tr><td><b>Verkehrsmittel → in</b></td><td>in treno, in macchina, in autobus, in aereo, in bicicletta (aber zu Fuß: a piedi)</td></tr></table>
<p><b>Im Wasser:</b> <i>in mare</i> = im Meer, im Wasser · <i>al mare</i> = am Meer (Strand, Urlaub) · <i>Sono in acqua</i> = ich bin im Wasser.</p>

<h3 data-teil="personen">3. Läden, Haushalt und Personen</h3>
<table class="tab">
<tr><td><b>Geschäfte auf -ia und -teca → in</b> (ohne Artikel)</td><td>in farmacia, in libreria, in pizzeria, in panetteria, in macelleria, in gelateria, in biblioteca · allgemein: in negozio</td></tr>
<tr><td><b>Räume der Wohnung → in</b></td><td>in cucina, in bagno, in camera, in soggiorno, in giardino</td></tr>
<tr><td><b>Häufige Orte im Haushalt → in</b></td><td>in frigo, in forno, in tasca, in borsa, in valigia, in macchina</td></tr>
<tr><td><b>Zu / bei einer Person → da</b></td><td>da Marco, da me, dal medico, dal dentista, dal parrucchiere</td></tr>
<tr><td><b>Drinnen, mit Artikel</b></td><td>I vestiti sono nell'armadio · Le chiavi sono nel cassetto</td></tr></table>
<p>Gleicher Laden, zwei Sichtweisen: <i><b>in</b> macelleria</i> (im Laden) ↔ <i><b>dal</b> macellaio</i> (beim Metzger) · <i>in farmacia</i> ↔ <i>dal farmacista</i>.</p>
<p><b>Kurzform oder mit Artikel?</b> Der Artikel ist der Normalfall; die Kurzform ohne Artikel gibt es nur bei bestimmten häufigen Orten. <b>Mit Zusatz</b> (Besitzwort, Eigenschaftswort, „von …“) gilt nur noch die Form mit Artikel:</p>
<table class="tab"><tr><th></th><th>ohne Zusatz</th><th>mit Zusatz</th></tr>
<tr><td><b>Nur Kurzform</b></td><td>in Italia, in banca, in ufficio, a casa</td><td>nell'Italia del Sud, nella banca di mio padre</td></tr>
<tr><td><b>Beides geht</b></td><td>in frigo / nel frigo · in giardino / nel giardino</td><td>nel mio frigo</td></tr>
<tr><td><b>Nur mit Artikel</b></td><td>nel cassetto, nell'armadio, al cinema</td><td>nel cassetto della cucina</td></tr></table>
<p>Praktisch: bei Ländern und den festen Orten die Kurzform lernen – sonst ist die Form mit Artikel (<i>nel, nella, al …</i>) fast immer richtig.</p>

<h3 data-teil="di">4. di oder da?</h3>
<table class="tab">
<tr><td><b>di</b><br>von, aus</td><td>Besitz, Verwandtschaft: <i>il fratello di Fiona, la macchina di Paolo</i> · nähere Beschreibung: <i>il corso di italiano, il libro di grammatica</i> (vor Vokal darf man kürzen: <i>il corso d'italiano</i>) · Herkunft mit essere: <i>Sono di Roma</i> · Material und Inhalt: <i>di legno, un bicchiere di vino, un chilo di pane</i> · Mengen: <i>più di dieci euro</i> · regelmäßig: <i>di sera, di martedì</i> (= <i>la sera</i>)</td></tr>
<tr><td><b>da</b><br>aus, von … her</td><td>Ausgangspunkt, besonders mit <i>venire, uscire, scendere</i>: <i>Vengo da Roma, scendo dal treno, esco dall'ufficio</i> · Zweck: <i>qualcosa da bere, occhiali da sole, un bicchiere da vino</i> · Wert: <i>un biglietto da 10 euro</i> · als: <i>da bambino</i> (als Kind) · zu / bei Personen → Baustein 3</td></tr></table>
<p><b>di oder da?</b> <i>Sono <b>di</b> Roma</i> – dort komme ich her (wer ich bin) · <i>Vengo <b>da</b> Roma</i> – von dort komme ich gerade (Bewegung). Inhalt → di: <i>un bicchiere di vino</i> (ein Glas Wein) · Zweck → da: <i>un bicchiere da vino</i> (ein Weinglas).</p>
<p>Feste Wendung: <i>uscire di casa</i> (aus dem Haus gehen). Sonst mit Artikel: <i>esco dall'ufficio, scendo dalla metro</i>.</p>

<h3 data-teil="conper">5. con, per und su</h3>
<table class="tab">
<tr><td><b>con</b><br>mit</td><td><i>con Maria, con la mia famiglia</i> · Art und Weise: <i>con calma, con piacere</i> · dazu: <i>un caffè con latte</i></td></tr>
<tr><td><b>per</b><br>für, um zu, nach</td><td>für: <i>per te, Per me un cappuccino</i> (beim Bestellen) · um zu + Grundform: <i>Studio italiano per parlare con gli italiani</i> · Reiseziel: <i>Parto per Roma, il treno per Napoli</i> – nach <i>partire</i> steht fürs Ziel immer <i>per</i> · Grund: <i>per lavoro, per la pioggia</i> · durch: <i>passare per Firenze</i></td></tr>
<tr><td><b>su</b><br>auf, über</td><td>auf: <i>Il gatto è sul tavolo</i> · einsteigen: <i>Salgo sulla metro</i> (aussteigen: <i>scendo dalla metro</i> – mit da) · Thema: <i>un libro su Roma</i> · ungefähr: <i>sui trent'anni</i> · <i>su internet</i></td></tr></table>
<p><i>con, per</i> und <i>tra/fra</i> verschmelzen nicht mit dem Artikel (<i>con il latte, per la mamma</i>), <i>su</i> schon (<i>sul, sulla</i>).</p>

<h3 data-teil="artikel">6. Verschmelzung mit dem Artikel</h3>
<p><i>a, di, da, in, su</i> + Artikel werden ein Wort:</p>
<table class="tab"><tr><th></th><th>il</th><th>lo</th><th>la</th><th>l'</th><th>i</th><th>gli</th><th>le</th></tr>
<tr><td><b>a</b></td><td>al</td><td>allo</td><td>alla</td><td>all'</td><td>ai</td><td>agli</td><td>alle</td></tr>
<tr><td><b>di</b></td><td>del</td><td>dello</td><td>della</td><td>dell'</td><td>dei</td><td>degli</td><td>delle</td></tr>
<tr><td><b>da</b></td><td>dal</td><td>dallo</td><td>dalla</td><td>dall'</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
<tr><td><b>in</b></td><td>nel</td><td>nello</td><td>nella</td><td>nell'</td><td>nei</td><td>negli</td><td>nelle</td></tr>
<tr><td><b>su</b></td><td>sul</td><td>sullo</td><td>sulla</td><td>sull'</td><td>sui</td><td>sugli</td><td>sulle</td></tr></table>
<p>Muster: <b>a</b> → al-, <b>di</b> → de-, <b>da</b> → dal-, <b>in</b> → ne-, <b>su</b> → su-; die Endung ist die des Artikels (<i>la stazione → alla stazione, lo stadio → allo stadio, l'aeroporto → all'aeroporto</i>). <i>con, per, tra/fra</i> verschmelzen nicht: <i>con il latte, per la mamma, tra i libri</i>.</p>
<p><b>di + Artikel = „etwas, einige“:</b> <i>del pane</i> (etwas Brot), <i>dell'acqua</i>, <i>dei biscotti</i> (ein paar Kekse).</p>
<p><b>Mit Besitzwort immer Artikel:</b> <i>il mio frigorifero → nel mio frigorifero</i>, <i>la casa di mio nonno → nella casa di mio nonno</i>.</p>

<h3 data-teil="zeit1">7. Zeit: wann?</h3>
<table class="tab">
<tr><td><b>alle</b> otto · <b>a</b> mezzogiorno</td><td>um acht · um zwölf (alle Uhrzeiten mit <i>alle</i>; Ausnahmen: <i>a mezzogiorno, a mezzanotte, all'una</i>)</td></tr>
<tr><td><b>verso</b> le otto</td><td>gegen acht</td></tr>
<tr><td><b>a</b> maggio / <b>in</b> maggio · <b>in</b> estate · <b>nel</b> 2020</td><td>im Mai · im Sommer · 2020</td></tr>
<tr><td><b>il</b> lunedì · <b>di</b> sera · di notte · la mattina</td><td>montags · abends · nachts · morgens (regelmäßig: ohne Präposition oder mit <i>di</i>)</td></tr>
<tr><td><b>A</b> dopo! · <b>A</b> domani! · <b>A</b> giovedì!</td><td>Bis später! · Bis morgen! · Bis Donnerstag!</td></tr>
<tr><td><b>in</b> ritardo · <b>in</b> orario · <b>in</b> anticipo · <b>in</b> tempo</td><td>zu spät · pünktlich · zu früh · rechtzeitig</td></tr></table>

<h3 data-teil="zeit2">8. Zeit: seit wann, wie lange, bis wann?</h3>
<table class="tab">
<tr><td><b>da</b> tre anni</td><td>seit drei Jahren (dauert noch an, Verb in der Gegenwart: <i>Abito qui da tre anni</i>)</td></tr>
<tr><td><b>per</b> tre anni</td><td>drei Jahre lang (vorbei: <i>Ho abitato lì per tre anni</i>)</td></tr>
<tr><td><b>tra / fra</b> tre giorni</td><td>in drei Tagen (Zukunft: <i>Parto fra una settimana</i>)</td></tr>
<tr><td>tre anni <b>fa</b></td><td>vor drei Jahren – <i>fa</i> steht dahinter</td></tr>
<tr><td><b>in</b> due ore</td><td>innerhalb von zwei Stunden</td></tr>
<tr><td><b>prima di</b> cena · <b>dopo</b> cena · <b>fino a</b> domani</td><td>vor dem Abendessen · nach dem Abendessen · bis morgen</td></tr></table>
<p><b>Von … bis: da … a</b> – Artikel nur, wenn nötig:</p>
<table class="tab">
<tr><td>Wochentage, einmalig</td><td><i>Vado a Venezia da venerdì a domenica</i> (ohne Artikel)</td></tr>
<tr><td>Wochentage, regelmäßig</td><td><i>Lavoro dal lunedì al venerdì</i> (dal – al)</td></tr>
<tr><td>Uhrzeit</td><td><i>Ho lezione dalle otto alle nove</i> (dalle – alle)</td></tr>
<tr><td>Datum</td><td><i>Sono in vacanza dal 15 al 20 luglio</i> (dal – al)</td></tr></table>
<p>Uhrzeiten haben immer den Artikel <i>le</i> (<i>dalle … alle</i>); Ausnahmen: <i>da / a mezzogiorno, da / a mezzanotte</i> und <i>dall'una / all'una</i> (ein Uhr).</p>

<h3 data-teil="lage">9. Lage und Richtung</h3>
<table class="tab">
<tr><td><b>mit a</b></td><td><i>vicino <b>a</b></i> (in der Nähe von) · <i>accanto <b>a</b></i> (neben) · <i>davanti <b>a</b></i> (vor) · <i>di fronte <b>a</b></i> (gegenüber) · <i>intorno <b>a</b></i> (um … herum)</td></tr>
<tr><td><b>mit da</b></td><td><i>lontano <b>da</b></i> (weit weg von)</td></tr>
<tr><td><b>ohne Präposition</b></td><td><i>dietro</i> (hinter) · <i>sopra</i> (über, auf) · <i>sotto</i> (unter) · <i>dentro</i> (drinnen) · <i>fuori</i> (draußen)</td></tr>
<tr><td><b>zwischen</b></td><td><i>tra / fra</i>: tra la banca e la posta</td></tr>
<tr><td><b>Richtung</b></td><td><i><b>a</b> destra, <b>a</b> sinistra, dritto</i> (geradeaus) · <i><b>in</b> fondo</i> (hinten, am Ende)</td></tr>
<tr><td><b>Entfernung</b></td><td><i><b>a</b> cinque minuti, <b>a</b> due chilometri</i></td></tr></table>
<p>Typische Fehler: <i>vicino <s>di</s></i> → <i>vicino <b>a</b></i> · <i>lontano <s>di</s></i> → <i>lontano <b>da</b></i>.</p>

<h3 data-teil="verben">10. Verben und Eigenschaftswörter mit fester Präposition</h3>
<p>Hier gibt es kaum Regeln – am besten das Verb immer gleich mit seiner Präposition lernen (<i>cominciare a</i>, nie nur <i>cominciare</i>).</p>
<table class="tab">
<tr><td><b>a</b></td><td><i>pensare a</i> (denken an) · <i>telefonare a</i> (anrufen) · <i>rispondere a</i> (antworten) · <i>cominciare a</i> (anfangen zu) · <i>continuare a</i> (weitermachen) · <i>imparare a</i> (lernen zu) · <i>aiutare a</i> (helfen zu) · <i>riuscire a</i> (schaffen) · <i>provare a</i> (versuchen) · <i>giocare a</i> (spielen) · <i>andare a fare</i> (… gehen) · <i>pronto a</i> (bereit zu) · wem? an jemanden: <i>Canto una canzone a Luca, scrivo agli amici</i></td></tr>
<tr><td><b>di</b></td><td><i>parlare di</i> (sprechen über) · <i>avere bisogno di</i> (brauchen) · <i>avere voglia di</i> (Lust haben auf) · <i>ricordarsi di</i> (sich erinnern an) · <i>finire di</i> (aufhören, fertig sein) · <i>smettere di</i> (aufhören zu) · <i>cercare di</i> (versuchen zu) · <i>decidere di</i> (beschließen) · <i>contento di</i> (froh über) · <i>stanco di</i> (satt haben) · <i>capace di</i> (fähig zu)</td></tr>
<tr><td><b>in / su / con</b></td><td><i>credere in</i> (glauben an) · <i>contare su</i> (zählen auf) · <i>gentile con</i> (nett zu)</td></tr></table>
<p><b>Faustregel mit Ausnahmen:</b> Verben des Anfangens, Lernens und Schaffens oft mit <b>a</b> (<i>cominciare a, imparare a, riuscire a</i>), Verben des Aufhörens, Versuchens und Beschließens oft mit <b>di</b> (<i>finire di, smettere di, cercare di, decidere di</i>). Nach Bewegungsverben immer <b>a</b>: <i>vado a mangiare</i>.</p>

<h3 data-teil="verwechslung">Häufige Verwechslungen</h3>
<table class="tab">
<tr><td><b>di oder da</b> (Herkunft)</td><td><i>Sono <b>di</b> Roma</i> – dort komme ich her · <i>Vengo <b>da</b> Roma</i> – von dort komme ich gerade</td></tr>
<tr><td><b>a oder in</b></td><td>Städte <b>a</b>, Länder <b>in</b> · Geschäfte auf -ia und Räume <b>in</b> · Bar, Kino, Bahnhof, Meer <b>a</b> + Artikel</td></tr>
<tr><td><b>in oder da</b></td><td>Laden <b>in</b> (<i>in macelleria</i>) · Person <b>da</b> (<i>dal macellaio</i>)</td></tr>
<tr><td><b>„über“</b></td><td>Mengen: <i><b>più di</b> due ore</i> · Thema: <i>parlare <b>di</b> / un libro <b>su</b></i> · Ort: <i><b>sopra</b> il tavolo</i></td></tr>
<tr><td><b>Zeit: da, per, tra, fa</b></td><td>seit · lang · in · vor</td></tr>
<tr><td><b>Kurzform oder Artikel</b></td><td><i>in banca</i> ↔ <i>nella banca di mio padre</i> · <i>in frigo</i> ↔ <i>nel mio frigo</i></td></tr></table>`,

  fare: `<p><i>fare</i> heißt <b>machen, tun</b> – oft wie im Deutschen (<i>fare i compiti</i> = Hausaufgaben machen). Hier geht es um die Fälle, in denen man auf Italienisch <i>fare</i> sagt, obwohl das Deutsche anders denkt – und um die Abgrenzung zu <i>avere</i>, <i>essere</i> und <i>stare</i>. Die Abschnitte folgen den Bausteinen im 🔨 fare-Kurs.</p>

<h3 data-teil="formen">1. Die Formen von fare</h3>
<table class="tab"><tr><th>Gegenwart</th><th></th><th>Perfekt</th></tr>
<tr><td>io <b>faccio</b></td><td>ich mache</td><td>ho <b>fatto</b></td></tr>
<tr><td>tu <b>fai</b></td><td>du machst</td><td>hai fatto</td></tr>
<tr><td>lui / lei / Lei <b>fa</b></td><td>er / sie macht, Sie machen</td><td>ha fatto</td></tr>
<tr><td>noi <b>facciamo</b></td><td>wir machen</td><td>abbiamo fatto</td></tr>
<tr><td>voi <b>fate</b></td><td>ihr macht</td><td>avete fatto</td></tr>
<tr><td>loro <b>fanno</b></td><td>sie machen</td><td>hanno fatto</td></tr></table>
<p>Gerade tun: <i>sto <b>facendo</b></i> (stare + Gerundium). Aufforderung: <i><b>Fai</b> attenzione!</i> (du, auch <i>Fa'!</i>) · <i><b>Fate</b> attenzione!</i> (ihr). Typische Fehler: <s>facete</s> → <b>fate</b>, <s>faciuto</s> → <b>fatto</b>.</p>

<h3 data-teil="statt">2. fare statt eines eigenen Verbs</h3>
<p>Hier hat das Deutsche ein eigenes Verb – das Italienische sagt <i>fare</i> + Nomen:</p>
<table class="tab">
<tr><td><b>fare colazione</b></td><td>frühstücken</td></tr>
<tr><td><b>fare la spesa</b></td><td>einkaufen (Lebensmittel) · shoppen: fare spese</td></tr>
<tr><td><b>fare la doccia</b> · <b>fare il bagno</b></td><td>duschen · baden, schwimmen gehen</td></tr>
<tr><td><b>fare benzina</b></td><td>tanken</td></tr>
<tr><td><b>fare la fila</b></td><td>Schlange stehen</td></tr>
<tr><td><b>fare attenzione</b></td><td>aufpassen (auch: stare attento)</td></tr>
<tr><td><b>fare una domanda</b></td><td>eine Frage <b>stellen</b> (nicht: chiedere una domanda)</td></tr>
<tr><td><b>fare male</b></td><td>wehtun: <i>mi fa male la testa</i></td></tr>
<tr><td><b>fare finta di</b></td><td>so tun, als ob</td></tr>
<tr><td><b>fare tardi</b></td><td>spät dran sein, lange aufbleiben</td></tr>
<tr><td><b>fare le valigie</b></td><td>die Koffer packen</td></tr>
<tr><td><b>fare un esame</b></td><td>eine Prüfung machen</td></tr></table>

<h3 data-teil="ueblich">3. Wo man meist fare sagt</h3>
<p>Diese gehen wie im Deutschen mit „machen“ – wichtig ist: Auf Italienisch sagt man sie <b>meistens so</b>, auch wenn es ein eigenes Verb gäbe.</p>
<table class="tab">
<tr><td><b>fare una passeggiata</b> · fare due passi · fare un giro</td><td>spazieren gehen · ein paar Schritte gehen · eine Runde drehen</td></tr>
<tr><td><b>fare una foto</b></td><td>ein Foto machen (seltener: fotografare)</td></tr>
<tr><td><b>fare sport</b> · <b>fare una pausa</b></td><td>Sport treiben · eine Pause machen</td></tr>
<tr><td><b>fare una telefonata</b></td><td>einen Anruf machen (oder: telefonare)</td></tr>
<tr><td><b>fare una gita</b> · <b>fare una festa</b></td><td>einen Ausflug machen · eine Party machen</td></tr></table>
<p><b>Muster andare a fare … = „… gehen“:</b> <i>vado a fare la spesa</i> (einkaufen gehen), <i>andiamo a fare una passeggiata</i> (spazieren gehen), <i>vado a fare un giro</i>.</p>
<p><b>Beides üblich:</b> fare un viaggio / viaggiare · fare un errore / sbagliare · fare da mangiare / cucinare.</p>

<h3 data-teil="wetter">4. Wetter und Zeit</h3>
<table class="tab">
<tr><td><b>fa</b> caldo · freddo · fresco</td><td>es <b>ist</b> heiß · kalt · kühl</td></tr>
<tr><td><b>fa</b> bel tempo · brutto tempo</td><td>es ist schönes · schlechtes Wetter</td></tr>
<tr><td>Che tempo <b>fa</b>?</td><td>Wie ist das Wetter?</td></tr>
<tr><td>il tempo <b>è</b> bello / brutto</td><td>das Wetter ist schön / schlecht – mit essere, weil „il tempo“ das Subjekt ist</td></tr>
<tr><td><b>c'è</b> il sole · c'è vento · <b>piove</b> · <b>nevica</b></td><td>die Sonne scheint · es ist windig · es regnet · es schneit</td></tr>
<tr><td>tre anni <b>fa</b></td><td><b>vor</b> drei Jahren – fa steht hinter der Zeitangabe</td></tr>
<tr><td>Quanto <b>fa</b>? · Non <b>fa</b> niente.</td><td>Wie viel macht das? · Das macht nichts.</td></tr></table>

<h3 data-teil="abgrenzung">5. fare, avere, essere oder stare?</h3>
<p><b>Heiß und kalt – drei Verben:</b> Wetter → <i><b>fa</b> caldo</i> · Person → <i><b>ho</b> caldo</i> (mir ist heiß) · Ding → <i>il caffè <b>è</b> caldo</i>.</p>
<table class="tab">
<tr><td><b>avere</b> statt „sein“</td><td>ho fame (Hunger), sete (Durst), sonno (bin schläfrig), caldo, freddo (mir ist heiß / kalt), paura (Angst), fretta (es eilig), ragione / torto (recht / unrecht) · Alter: <i>ho trent'anni</i> (ich <b>bin</b> 30)</td></tr>
<tr><td><b>stare</b></td><td>Befinden: <i>sto bene / male</i> · <i>stare attento</i> (aufpassen), <i>stare zitto</i> (still sein), <i>stare a casa</i> (zu Hause bleiben) · gerade tun: <i>sto mangiando</i></td></tr>
<tr><td><b>essere</b></td><td>Eigenschaft und Zustand mit Eigenschaftswort: <i>sono stanco</i>, <i>è bello</i> · Herkunft: <i>sono di Roma</i> · Ort: <i>sono a casa</i></td></tr>
<tr><td><b>fare</b></td><td>Wetter, Tätigkeiten mit Nomen (<i>fare la spesa</i>), Beruf: <i>faccio il medico</i> (ich bin Arzt)</td></tr></table>
<p>Typische Fehler: <s>sono freddo</s> → <b>ho freddo</b> · <s>sono trenta</s> → <b>ho trent'anni</b> · <s>è bel tempo</s> → <b>fa bel tempo</b> · <s>fare attento</s> → <b>stare attento</b> oder <b>fare attenzione</b>.</p>`,
  verben: `<p><b>So bildet man das Präsens</b> – man nimmt die Endung <b>-are / -ere / -ire</b> ab und hängt an:</p>
<table class="tab"><tr><th></th><th>-are<br><small>parlare</small></th><th>-ere<br><small>prendere</small></th><th>-ire<br><small>dormire</small></th></tr>
<tr><td>io</td><td>parl<b>o</b></td><td>prend<b>o</b></td><td>dorm<b>o</b></td></tr>
<tr><td>tu</td><td>parl<b>i</b></td><td>prend<b>i</b></td><td>dorm<b>i</b></td></tr>
<tr><td>lui/lei</td><td>parl<b>a</b></td><td>prend<b>e</b></td><td>dorm<b>e</b></td></tr>
<tr><td>noi</td><td>parl<b>iamo</b></td><td>prend<b>iamo</b></td><td>dorm<b>iamo</b></td></tr>
<tr><td>voi</td><td>parl<b>ate</b></td><td>prend<b>ete</b></td><td>dorm<b>ite</b></td></tr>
<tr><td>loro</td><td>parl<b>ano</b></td><td>prend<b>ono</b></td><td>dorm<b>ono</b></td></tr></table>
<p>Manche -ire-Verben schieben <b>-isc-</b> ein: capire → cap<b>isc</b>o, cap<b>isc</b>i, cap<b>isc</b>e, capiamo, capite, cap<b>isc</b>ono.</p>
<p>Das Personalwort (io, tu …) lässt man im Italienischen meist weg: <i>Parlo italiano.</i> = Ich spreche Italienisch.</p>`,
  artikel: `<p><b>Der bestimmte Artikel (der / die / das)</b></p>
<table class="tab"><tr><th></th><th>Einzahl</th><th>Mehrzahl</th></tr>
<tr><td>männlich, normal</td><td><b>il</b> libro</td><td><b>i</b> libri</td></tr>
<tr><td>männlich vor s+Mitlaut, z, gn, ps</td><td><b>lo</b> zio, <b>lo</b> studente</td><td><b>gli</b> zii</td></tr>
<tr><td>männlich vor Selbstlaut</td><td><b>l'</b>amico</td><td><b>gli</b> amici</td></tr>
<tr><td>weiblich</td><td><b>la</b> casa</td><td><b>le</b> case</td></tr>
<tr><td>weiblich vor Selbstlaut</td><td><b>l'</b>amica</td><td><b>le</b> amiche</td></tr></table>
<p>Faustregel: Wörter auf <b>-o</b> sind meist männlich, auf <b>-a</b> meist weiblich. Bei <b>-e</b> muss man es lernen.</p>`,
  satz: `<p><b>Satzbau</b> – wie im Deutschen meist: <b>Wer – tut – was</b>.</p>
<p><i>Marco mangia la pizza.</i> = Marco isst die Pizza.</p>
<p><b>Verneinung:</b> einfach <b>non</b> vor das Verb: <i>Non capisco.</i> = Ich verstehe nicht.</p>
<p><b>Fragen</b> haben oft dieselbe Wortstellung, nur die Stimme geht am Ende hoch: <i>Parli italiano?</i></p>
<p><b>Eigenschaftswörter</b> stehen meist <b>hinter</b> dem Hauptwort: <i>il vino rosso</i> = der Rotwein.</p>`,
  ce: `<p><b>c'è / ci sono</b> = „es gibt“ bzw. „da ist / da sind“</p>
<table class="tab"><tr><th></th><th>Italienisch</th><th>Deutsch</th></tr>
<tr><td>eine Sache (Einzahl)</td><td><b>c'è</b> un bar</td><td>es gibt eine Bar</td></tr>
<tr><td>mehrere (Mehrzahl)</td><td><b>ci sono</b> due bar</td><td>es gibt zwei Bars</td></tr>
<tr><td>verneint</td><td><b>non c'è</b> / <b>non ci sono</b></td><td>es gibt kein … / keine …</td></tr>
<tr><td>Frage</td><td><b>C'è</b> un bagno? <b>Ci sono</b> posti liberi?</td><td>Gibt es …?</td></tr></table>
<p><b>c'è</b> ist die Kurzform von <i>ci è</i> („da ist“) – immer mit Apostroph und Akzent.</p>
<p>Merkhilfe: Schau auf das Wort <b>danach</b>. Eins → <b>c'è</b>, mehrere → <b>ci sono</b>.<br>
<i>C'è una farmacia.</i> – <i>Ci sono due farmacie.</i></p>
<p>Feste Wendungen: <i>Non c'è male.</i> = Nicht schlecht. · <i>Non c'è problema.</i> = Kein Problem. · <i>Che c'è?</i> = Was ist los?</p>`
};

// Übung "c'è / ci sono": ___ wird durch die richtige Form ersetzt
window.CE_CI_SONO = [
  { s: "___ una farmacia qui vicino?", de: "Gibt es hier in der Nähe eine Apotheke?", a: "C'è" },
  { s: "___ due bar in piazza.", de: "Es gibt zwei Bars auf dem Platz.", a: "Ci sono" },
  { s: "Non ___ problema.", de: "Kein Problem.", a: "c'è" },
  { s: "___ molti turisti a Roma.", de: "Es gibt viele Touristen in Rom.", a: "Ci sono" },
  { s: "___ un bagno qui?", de: "Gibt es hier eine Toilette?", a: "C'è" },
  { s: "Nel frigorifero ___ il latte.", de: "Im Kühlschrank ist Milch.", a: "c'è" },
  { s: "Nel frigorifero ___ tre uova.", de: "Im Kühlschrank sind drei Eier.", a: "ci sono" },
  { s: "Oggi ___ il sole.", de: "Heute scheint die Sonne. (wörtl.: Heute ist die Sonne da.)", a: "c'è" },
  { s: "___ posti liberi?", de: "Gibt es freie Plätze?", a: "Ci sono" },
  { s: "Non ___ più biglietti.", de: "Es gibt keine Fahrkarten mehr.", a: "ci sono" },
  { s: "In questa città ___ un museo famoso.", de: "In dieser Stadt gibt es ein berühmtes Museum.", a: "c'è" },
  { s: "In questa via ___ molti negozi.", de: "In dieser Straße gibt es viele Geschäfte.", a: "ci sono" },
  { s: "Scusi, ___ un supermercato qui vicino?", de: "Entschuldigung, gibt es hier in der Nähe einen Supermarkt?", a: "c'è" },
  { s: "Nella mia famiglia ___ quattro persone.", de: "In meiner Familie gibt es vier Personen.", a: "ci sono" },
  { s: "Che ___ da mangiare?", de: "Was gibt es zu essen?", a: "c'è" },
  { s: "Sul tavolo ___ due bicchieri.", de: "Auf dem Tisch stehen zwei Gläser.", a: "ci sono" },
  { s: "Non ___ nessuno a casa.", de: "Es ist niemand zu Hause.", a: "c'è" },
  { s: "Al mercato ___ tante cose buone.", de: "Auf dem Markt gibt es viele gute Sachen.", a: "ci sono" },
  { s: "Quanti giorni ___ in una settimana?", de: "Wie viele Tage hat eine Woche? (wörtl.: … gibt es in einer Woche?)", a: "ci sono" },
  { s: "___ un treno per Milano alle otto?", de: "Gibt es einen Zug nach Mailand um acht?", a: "C'è" },
  { s: "Ci scusi, ___ un tavolo per due?", de: "Entschuldigen Sie, gibt es einen Tisch für zwei?", a: "c'è" },
  { s: "Qui non ___ parcheggi.", de: "Hier gibt es keine Parkplätze.", a: "ci sono" }
];

// Übung "Verben im Satz": die richtige Verbform eintippen.
// inf = Grundform, p = Person (0 io, 1 tu, 2 lui/lei, 3 noi, 4 voi, 5 loro)
window.VERB_SAETZE = [
  { s: "Io ___ tedesco.", inf: "essere", p: 0, de: "Ich bin Deutscher." },
  { s: "Tu ___ molto stanco?", inf: "essere", p: 1, de: "Bist du sehr müde?" },
  { s: "Marco ___ italiano.", inf: "essere", p: 2, de: "Marco ist Italiener." },
  { s: "Noi ___ in vacanza.", inf: "essere", p: 3, de: "Wir sind im Urlaub." },
  { s: "Voi ___ di Roma?", inf: "essere", p: 4, de: "Seid ihr aus Rom?" },
  { s: "Loro ___ a casa.", inf: "essere", p: 5, de: "Sie sind zu Hause." },
  { s: "Io ___ due figli.", inf: "avere", p: 0, de: "Ich habe zwei Kinder." },
  { s: "Tu quanti anni ___?", inf: "avere", p: 1, de: "Wie alt bist du?" },
  { s: "Lei ___ una macchina rossa.", inf: "avere", p: 2, de: "Sie hat ein rotes Auto." },
  { s: "Noi ___ fame.", inf: "avere", p: 3, de: "Wir haben Hunger." },
  { s: "Voi ___ una prenotazione?", inf: "avere", p: 4, de: "Habt ihr eine Reservierung?" },
  { s: "Loro ___ un cane.", inf: "avere", p: 5, de: "Sie haben einen Hund." },
  { s: "Io ___ un po' di italiano.", inf: "parlare", p: 0, de: "Ich spreche ein bisschen Italienisch." },
  { s: "Tu ___ a Monaco?", inf: "abitare", p: 1, de: "Wohnst du in München?" },
  { s: "Lui ___ in un ufficio.", inf: "lavorare", p: 2, de: "Er arbeitet in einem Büro." },
  { s: "Noi ___ la pizza stasera.", inf: "mangiare", p: 3, de: "Wir essen heute Abend Pizza." },
  { s: "Voi ___ la televisione?", inf: "guardare", p: 4, de: "Schaut ihr fern?" },
  { s: "Loro ___ il treno.", inf: "prendere", p: 5, de: "Sie nehmen den Zug." },
  { s: "Io ___ un libro.", inf: "leggere", p: 0, de: "Ich lese ein Buch." },
  { s: "Tu ___ bene?", inf: "dormire", p: 1, de: "Schläfst du gut?" },
  { s: "Lei ___ la porta.", inf: "aprire", p: 2, de: "Sie öffnet die Tür." },
  { s: "Noi non ___ la domanda.", inf: "capire", p: 3, de: "Wir verstehen die Frage nicht." },
  { s: "Loro ___ alle otto.", inf: "finire", p: 5, de: "Sie hören um acht auf." },
  { s: "Io ___ al mare.", inf: "andare", p: 0, de: "Ich fahre ans Meer." },
  { s: "Tu ___ la spesa?", inf: "fare", p: 1, de: "Machst du den Einkauf?" },
  { s: "Come ___ Lei?", inf: "stare", p: 2, de: "Wie geht es Ihnen?" },
  { s: "Noi ___ domani alla festa.", inf: "venire", p: 3, de: "Wir kommen morgen zum Fest." },
  { s: "Io ___ un caffè.", inf: "volere", p: 0, de: "Ich will einen Kaffee." },
  { s: "Tu ___ aprire la finestra?", inf: "potere", p: 1, de: "Kannst du das Fenster öffnen?" },
  { s: "Noi ___ partire presto.", inf: "dovere", p: 3, de: "Wir müssen früh losfahren." },
  { s: "Io non lo ___.", inf: "sapere", p: 0, de: "Ich weiß es nicht." },
  { s: "Loro ___ sempre la verità.", inf: "dire", p: 5, de: "Sie sagen immer die Wahrheit." },
  { s: "Voi ___ stasera?", inf: "uscire", p: 4, de: "Geht ihr heute Abend aus?" },
  { s: "Io ___ un bicchiere d'acqua.", inf: "bere", p: 0, de: "Ich trinke ein Glas Wasser." },
  { s: "Lui ___ in Italia ogni anno.", inf: "andare", p: 2, de: "Er fährt jedes Jahr nach Italien." },
  { s: "Voi che cosa ___ domenica?", inf: "fare", p: 4, de: "Was macht ihr am Sonntag?" }
];

// Lückensätze für die Lektionen: ___ wird durch eine der Möglichkeiten ersetzt.
// optionen = Auswahl für alle Sätze des Sets (o = eigene Auswahl für einen Satz), a = richtige Antwort
window.LUECKEN = {
  piacere: { titel: "mi piace / mi piacciono", optionen: ["mi piace", "mi piacciono"], saetze: [
    { s: "___ la pizza.", a: "Mi piace", de: "Ich mag Pizza." },
    { s: "___ gli spaghetti.", a: "Mi piacciono", de: "Ich mag Spaghetti." },
    { s: "Non ___ il pesce.", a: "mi piace", de: "Ich mag keinen Fisch." },
    { s: "___ i dolci.", a: "Mi piacciono", de: "Ich mag Süßspeisen." },
    { s: "___ l'Italia.", a: "Mi piace", de: "Mir gefällt Italien." },
    { s: "___ le mele.", a: "Mi piacciono", de: "Ich mag Äpfel." },
    { s: "Non ___ i pomodori.", a: "mi piacciono", de: "Ich mag keine Tomaten." },
    { s: "___ molto il caffè.", a: "Mi piace", de: "Ich mag Kaffee sehr." },
    { s: "___ cucinare.", a: "Mi piace", de: "Ich koche gern." },
    { s: "___ i film italiani.", a: "Mi piacciono", de: "Ich mag italienische Filme." },
    { s: "___ la musica italiana.", a: "Mi piace", de: "Ich mag italienische Musik." },
    { s: "Non ___ le patate.", a: "mi piacciono", de: "Ich mag keine Kartoffeln." }
  ]},
  mehrzahl: { titel: "Mehrzahl", saetze: [
    { s: "il ragazzo → ___", o: ["i ragazzi", "le ragazze", "gli ragazzi"], a: "i ragazzi", de: "der Junge → die Jungen" },
    { s: "la casa → ___", o: ["le case", "i casi", "le casa"], a: "le case", de: "das Haus → die Häuser" },
    { s: "il treno → ___", o: ["i treni", "le treni", "gli treni"], a: "i treni", de: "der Zug → die Züge" },
    { s: "la mela → ___", o: ["le mele", "i meli", "le mela"], a: "le mele", de: "der Apfel → die Äpfel" },
    { s: "lo zio → ___", o: ["gli zii", "i zii", "lo zii"], a: "gli zii", de: "der Onkel → die Onkel" },
    { s: "l'amico → ___", o: ["gli amici", "i amici", "le amiche"], a: "gli amici", de: "der Freund → die Freunde" },
    { s: "l'amica → ___", o: ["le amiche", "gli amici", "le amice"], a: "le amiche", de: "die Freundin → die Freundinnen" },
    { s: "il padre → ___", o: ["i padri", "le padre", "i padre"], a: "i padri", de: "der Vater → die Väter" },
    { s: "la chiave → ___", o: ["le chiavi", "le chiave", "i chiavi"], a: "le chiavi", de: "der Schlüssel → die Schlüssel" },
    { s: "il bicchiere → ___", o: ["i bicchieri", "le bicchiere", "gli bicchieri"], a: "i bicchieri", de: "das Glas → die Gläser" },
    { s: "lo studente → ___", o: ["gli studenti", "i studenti", "le studente"], a: "gli studenti", de: "der Student → die Studenten" },
    { s: "la figlia → ___", o: ["le figlie", "le figli", "i figlie"], a: "le figlie", de: "die Tochter → die Töchter" }
  ]},
  possessiv: { titel: "mio / mia / miei / mie", optionen: ["mio", "mia", "miei", "mie"], saetze: [
    { s: "Questo è ___ fratello.", a: "mio", de: "Das ist mein Bruder." },
    { s: "Questa è ___ sorella.", a: "mia", de: "Das ist meine Schwester." },
    { s: "Questi sono i ___ amici.", a: "miei", de: "Das sind meine Freunde." },
    { s: "Queste sono le ___ chiavi.", a: "mie", de: "Das sind meine Schlüssel." },
    { s: "Dov'è la ___ borsa?", a: "mia", de: "Wo ist meine Tasche?" },
    { s: "Il ___ libro è qui.", a: "mio", de: "Mein Buch ist hier." },
    { s: "Ecco i ___ biglietti.", a: "miei", de: "Hier sind meine Fahrkarten." },
    { s: "Le ___ scarpe sono nuove.", a: "mie", de: "Meine Schuhe sind neu." },
    { s: "___ moglie si chiama Anna.", a: "Mia", de: "Meine Frau heißt Anna." },
    { s: "Il ___ cane è piccolo.", a: "mio", de: "Mein Hund ist klein." },
    { s: "La ___ casa è grande.", a: "mia", de: "Mein Haus ist groß." },
    { s: "I ___ genitori abitano a Monaco.", a: "miei", de: "Meine Eltern wohnen in München." }
  ]},
  male: { titel: "mi fa male / mi fanno male", optionen: ["mi fa male", "mi fanno male"], saetze: [
    { s: "___ la testa.", a: "Mi fa male", de: "Mir tut der Kopf weh." },
    { s: "___ i piedi.", a: "Mi fanno male", de: "Mir tun die Füße weh." },
    { s: "___ la schiena.", a: "Mi fa male", de: "Mir tut der Rücken weh." },
    { s: "___ gli occhi.", a: "Mi fanno male", de: "Mir tun die Augen weh." },
    { s: "___ lo stomaco.", a: "Mi fa male", de: "Mir tut der Magen weh." },
    { s: "___ i denti.", a: "Mi fanno male", de: "Mir tun die Zähne weh." },
    { s: "___ il braccio.", a: "Mi fa male", de: "Mir tut der Arm weh." },
    { s: "___ le gambe.", a: "Mi fanno male", de: "Mir tun die Beine weh." },
    { s: "___ la mano.", a: "Mi fa male", de: "Mir tut die Hand weh." },
    { s: "___ le orecchie.", a: "Mi fanno male", de: "Mir tun die Ohren weh." }
  ]}
};
