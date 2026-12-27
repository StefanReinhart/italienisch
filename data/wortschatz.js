// Grundwortschatz A1 – Italienisch / Deutsch
// Format je Zeile:  italienisch | deutsch
// Neue Wörter einfach als neue Zeile ergänzen.
window.WORTSCHATZ = [
{ id: "verbindung", name: "Verbindungswörter", icon: "🔗", liste: `
e | und | grundwoerter:e
o | oder | grundwoerter:o
ma | aber | grundwoerter:ma
perché | weil (Begründung) | grundwoerter:perché
anche | auch | grundwoerter:anche
allora | also, dann
però | aber, jedoch
quindi | deshalb, also
se | wenn, falls
né … né | weder … noch
e poi | und dann
Perché no? | Warum nicht?
Se vuoi … | Wenn du willst …
Allora, andiamo? | Also, gehen wir?
Sono stanco, quindi resto a casa. | Ich bin müde, deshalb bleibe ich zu Hause.
Mi piace, però è caro. | Es gefällt mir, aber es ist teuer.
Prima mangiamo, e poi andiamo al cinema. | Zuerst essen wir, und dann gehen wir ins Kino.
Non bevo né caffè né tè. | Ich trinke weder Kaffee noch Tee.
Vengo anch'io. | Ich komme auch mit.
con | mit | grundwoerter:con
senza | ohne | grundwoerter:senza
` },
{ id: "wo", name: "Wo? Hier, dort, oben, unten", icon: "📍", verweise: ["wb:su", "wb:dentro", "wb:fuori", "weg:vicino", "weg:lontano", "weg:davanti", "weg:dietro"], liste: `
qui | hier | grundwoerter:qui
lì | dort | grundwoerter:lì
giù | unten, nach unten
sopra | oben, über
sotto | unten, unter
laggiù | dort drüben, da unten
qui vicino | hier in der Nähe
da qualche parte | irgendwo
dappertutto | überall
da nessuna parte | nirgendwo
È qui. | Es ist hier.
È lì, a destra. | Es ist dort, rechts.
Vieni giù! | Komm runter!
Il gatto è sotto il tavolo. | Die Katze ist unter dem Tisch.
Abito qui vicino. | Ich wohne hier in der Nähe.
Le chiavi sono da qualche parte. | Die Schlüssel sind irgendwo.
` },
{ id: "zahlen_zusatz", name: "Zahlen: Beispiele zum Zusammensetzen", icon: "🔢", liste: `
trentadue | zweiunddreißig | lk_l2:trentadue
sessantacinque | fünfundsechzig | lk_l2:sessantacinque
novantanove | neunundneunzig | lk_l2:novantanove
` },
{ id: "menge", name: "Mengen, Grad & Maße: Wörter", icon: "⚖️", verweise: ["einkaufen:il chilo", "einkaufen:il litro", "einkaufen:il pezzo", "wb:più", "wb:tutto", "wb:niente", "wb:qualcosa", "wb:nessuno", "wb:solo", "lk_l2:quasi", "wb:troppo", "wb:abbastanza", "lk_l1:un po'", "wb:basta", "lk_l3:Basta così, grazie."], liste: `
molto | sehr / viel | grundwoerter:molto
poco | wenig | grundwoerter:poco
meno | weniger
tanto | viel, so viel
di più | mehr
di meno | weniger
piuttosto | ziemlich, eher
il grammo | das Gramm
l'etto | 100 Gramm
il metro | der Meter
il centimetro | der Zentimeter
il chilometro | der Kilometer
la metà | die Hälfte
il doppio | das Doppelte
un quarto | ein Viertel
mezzo | halb
un po' | ein bisschen | lk_l1:un po'
quasi | fast | lk_l2:quasi
` },
{ id: "fragen", name: "Fragewörter", icon: "❓", liste: `
chi | wer
che cosa | was
dove | wo
da dove | woher
quando | wann
come | wie
quanto | wie viel
quanti | wie viele
quanta | wie viel (vor weiblichen Wörtern: Quanta acqua?) | fragen:quanta
quante | wie viele (vor weiblichen Wörtern: Quante persone?) | fragen:quante
quale | welcher / welche
perché | warum
a che ora | um wie viel Uhr
` },
{ id: "personen", name: "Personen & Familie", icon: "👪", verweise: ["wb:il maschio", "wb:la femmina"], liste: `
io | ich
tu | du
lui | er
lei | sie / Sie
noi | wir
voi | ihr
loro | sie (Mehrzahl)
l'uomo | der Mann
la donna | die Frau
il bambino | das Kind (Junge)
la bambina | das Kind (Mädchen)
il ragazzo | der Junge
la ragazza | das Mädchen
la famiglia | die Familie
il padre | der Vater
la madre | die Mutter
il figlio | der Sohn
la figlia | die Tochter
il fratello | der Bruder
la sorella | die Schwester
il marito | der Ehemann
la moglie | die Ehefrau
il nonno | der Großvater
la nonna | die Großmutter
lo zio | der Onkel
la zia | die Tante
il cugino | der Cousin
l'amico | der Freund
l'amica | die Freundin
il signore | der Herr
la signora | die Dame / Frau
i genitori | die Eltern
` },
{ id: "zahlen", name: "Zahlen: Wörter", icon: "🔢", liste: `
zero | null
uno | eins
due | zwei
tre | drei
quattro | vier
cinque | fünf
sei | sechs
sette | sieben
otto | acht
nove | neun
dieci | zehn
undici | elf
dodici | zwölf
tredici | dreizehn
quattordici | vierzehn
quindici | fünfzehn
sedici | sechzehn
diciassette | siebzehn
diciotto | achtzehn
diciannove | neunzehn
venti | zwanzig
ventuno | einundzwanzig
trenta | dreißig
quaranta | vierzig
cinquanta | fünfzig
sessanta | sechzig
settanta | siebzig
ottanta | achtzig
novanta | neunzig
cento | hundert
mille | tausend
primo | erster
secondo | zweiter
terzo | dritter
ventotto | achtundzwanzig
settantuno | einundsiebzig
novantotto | achtundneunzig
trentatré | dreiunddreißig
duecento | zweihundert
trecento | dreihundert
cinquecento | fünfhundert
novecento | neunhundert
centouno | einhunderteins
centotto | einhundertacht
centottanta | einhundertachtzig
duecentocinquanta | zweihundertfünfzig
duemila | zweitausend
tremila | dreitausend
centomila | hunderttausend
un milione | eine Million
quarto | vierter
quinto | fünfter
sesto | sechster
settimo | siebter
ottavo | achter
nono | neunter
decimo | zehnter
la virgola | das Komma (2,5 = due virgola cinque)
per cento | Prozent
diviso | geteilt durch
ventitré | dreiundzwanzig | lk_l2:ventitré
quarantotto | achtundvierzig | lk_l2:quarantotto
il numero | die Nummer, die Zahl | lk_l2:il numero
il numero di telefono | die Telefonnummer | lk_l2:il numero di telefono
l'indirizzo | die Adresse | lk_l2:l'indirizzo
` },
{ id: "zeit", name: "Zeit & Tage", icon: "📅", verweise: ["wb:già", "wb:ancora", "lk_l11:spesso", "lk_l11:qualche volta", "lk_l8:di solito", "p_praep:trapoco", "p_praep:fraduegiorni", "p_praep:alleotto"], liste: `
il giorno | der Tag
la settimana | die Woche
il mese | der Monat
l'anno | das Jahr
l'ora | die Stunde
il minuto | die Minute
la mattina | der Morgen
il pomeriggio | der Nachmittag
la sera | der Abend
la notte | die Nacht
lunedì | Montag
martedì | Dienstag
mercoledì | Mittwoch
giovedì | Donnerstag
venerdì | Freitag
sabato | Samstag
domenica | Sonntag
il fine settimana | das Wochenende
gennaio | Januar
febbraio | Februar
marzo | März
aprile | April
maggio | Mai
giugno | Juni
luglio | Juli
agosto | August
settembre | September
ottobre | Oktober
novembre | November
dicembre | Dezember
presto | früh
tardi | spät
dopo | nachher / nach
prima | vorher / vor
oggi | heute | grundwoerter:oggi
domani | morgen | grundwoerter:domani
ieri | gestern | grundwoerter:ieri
adesso | jetzt | grundwoerter:adesso
sempre | immer | grundwoerter:sempre
mai | nie | grundwoerter:mai
subito | sofort
più tardi | später
di nuovo | wieder, noch einmal
ogni giorno | jeden Tag
non ancora | noch nicht
dopodomani | übermorgen
l'altro ieri | vorgestern
stamattina | heute Morgen
stasera | heute Abend
A più tardi! | Bis später!
Arrivo subito! | Ich komme sofort!
Ci vediamo dopodomani. | Wir sehen uns übermorgen.
Lo faccio ogni giorno. | Ich mache das jeden Tag.
` },
{ id: "farben", name: "Farben & Eigenschaften", icon: "🎨", verweise: ["lk_l4:alto", "lk_l4:basso", "wb:libero"], liste: `
rosso | rot
blu | blau
verde | grün
giallo | gelb
bianco | weiß
nero | schwarz
grigio | grau
marrone | braun
arancione | orange
rosa | rosa
grande | groß
piccolo | klein
nuovo | neu
vecchio | alt
giovane | jung
bello | schön
brutto | hässlich
buono | gut
cattivo | schlecht / böse
caldo | warm / heiß
freddo | kalt
facile | leicht / einfach
difficile | schwierig
lungo | lang
corto | kurz
caro | teuer / lieb
economico | billig
felice | glücklich
triste | traurig
stanco | müde
largo | breit
stretto | eng, schmal
profondo | tief
pesante | schwer
leggero | leicht
` },
{ id: "essen", name: "Gerichte & Mahlzeiten", icon: "🍝", liste: `
la pizza | die Pizza
il dolce | die Süßspeise / der Nachtisch
il gelato | das Eis
la torta | der Kuchen
la colazione | das Frühstück
il pranzo | das Mittagessen
la cena | das Abendessen
la zuppa | die Suppe
il cornetto | das Hörnchen (Croissant) | lk_l3:il cornetto
il panino | das belegte Brötchen | lk_l3:il panino
il tramezzino | das (dreieckige) Sandwich | lk_l3:il tramezzino
la brioche | das süße Hörnchen | lk_l3:la brioche
la bistecca | das Steak | lk_l5:la bistecca
il risotto | das Risotto | lk_l5:il risotto
la marmellata | die Marmelade | lk_l5:la marmellata
gli spaghetti | die Spaghetti | lk_l5:gli spaghetti
il tiramisù | das Tiramisu | lk_l5:il tiramisù
il piatto preferito | das Lieblingsgericht | lk_l5:il piatto preferito
fresco | frisch | lk_l5:fresco
crudo | roh | lk_l5:crudo
cotto | gekocht | lk_l5:cotto
piccante | scharf | lk_l5:piccante
buonissimo | sehr gut, köstlich | lk_l5:buonissimo
` },
{ id: "grundnahrung", name: "Grundnahrungsmittel", icon: "🥖", liste: `
il pane | das Brot | essen:il pane
la pasta | die Nudeln | essen:la pasta
il riso | der Reis | essen:il riso
la carne | das Fleisch | essen:la carne
il pesce | der Fisch | essen:il pesce
il pollo | das Hähnchen | essen:il pollo
il prosciutto | der Schinken | essen:il prosciutto
il formaggio | der Käse | essen:il formaggio
l'uovo | das Ei | essen:l'uovo
le uova | die Eier | essen:le uova
la verdura | das Gemüse | essen:la verdura
la frutta | das Obst | essen:la frutta
la mela | der Apfel | essen:la mela
la pera | die Birne | essen:la pera
la banana | die Banane | essen:la banana
l'arancia | die Orange | essen:l'arancia
il pomodoro | die Tomate | essen:il pomodoro
la patata | die Kartoffel | essen:la patata
l'insalata | der Salat | essen:l'insalata
la cipolla | die Zwiebel | essen:la cipolla
l'aglio | der Knoblauch | essen:l'aglio
il burro | die Butter | essen:il burro
l'olio | das Öl | essen:l'olio
il sale | das Salz | essen:il sale
il pepe | der Pfeffer | essen:il pepe
lo zucchero | der Zucker | essen:lo zucchero
il limone | die Zitrone | lk_l3:il limone
` },
{ id: "trinken", name: "Getränke", icon: "☕", liste: `
l'acqua | das Wasser
l'acqua frizzante | das Sprudelwasser
l'acqua naturale | das stille Wasser
il caffè | der Kaffee
il cappuccino | der Cappuccino
il tè | der Tee
il latte | die Milch
il succo | der Saft
il vino | der Wein
il vino rosso | der Rotwein
il vino bianco | der Weißwein
la birra | das Bier
il bicchiere | das Glas
la bottiglia | die Flasche
la tazza | die Tasse
la spremuta | der frisch gepresste Saft | lk_l3:la spremuta
l'aranciata | die Orangenlimonade | lk_l3:l'aranciata
il caffè macchiato | der Espresso mit etwas Milchschaum | lk_l3:il caffè macchiato
il decaffeinato | der koffeinfreie Kaffee | lk_l3:il decaffeinato
il ghiaccio | das Eis (Eiswürfel) | lk_l3:il ghiaccio
il vino della casa | der Hauswein | lk_l5:il vino della casa
` },
{ id: "restaurant", name: "Café & Restaurant: Wörter", icon: "🍽️", liste: `
il ristorante | das Restaurant
il bar | die Bar / das Café
il cameriere | der Kellner
il menù | die Speisekarte
il tavolo | der Tisch
la sedia | der Stuhl
il conto | die Rechnung
la mancia | das Trinkgeld
il piatto | der Teller / das Gericht
il coltello | das Messer
la forchetta | die Gabel
il cucchiaio | der Löffel
il tovagliolo | die Serviette
l'antipasto | die Vorspeise
il primo | der erste Gang
il secondo | der Hauptgang
il contorno | die Beilage
la prenotazione | die Reservierung
al banco | an der Theke | lk_l3:al banco
al tavolo | am Tisch | lk_l3:al tavolo
la cassa | die Kasse | lk_l3:la cassa
il coperto | das Gedeck (Brot und Gedeck auf der Rechnung) | lk_l5:il coperto
` },
{ id: "einkaufen", name: "Einkaufen", icon: "🛒", liste: `
il negozio | das Geschäft
il supermercato | der Supermarkt
il mercato | der Markt
la farmacia | die Apotheke
il panificio | die Bäckerei
la macelleria | die Metzgerei
il prezzo | der Preis
i soldi | das Geld
l'euro | der Euro
il centesimo | der Cent
la carta di credito | die Kreditkarte
lo scontrino | der Kassenbon
la borsa | die Tasche
il sacchetto | die Tüte
il chilo | das Kilo
il litro | der Liter
il pezzo | das Stück
lo sconto | der Rabatt
aperto | geöffnet
chiuso | geschlossen
` },
{ id: "kleidung", name: "Kleidung", icon: "👕", liste: `
i vestiti | die Kleidung
la maglietta | das T-Shirt
la camicia | das Hemd
i pantaloni | die Hose
la gonna | der Rock
il vestito | das Kleid / der Anzug
la giacca | die Jacke
il cappotto | der Mantel
le scarpe | die Schuhe
i calzini | die Socken
il cappello | der Hut
la sciarpa | der Schal
gli occhiali | die Brille
la taglia | die Größe
` },
{ id: "stadt", name: "Stadt & Orte", icon: "🏙️", liste: `
la città | die Stadt
il paese | das Dorf / das Land
la strada | die Straße
la via | die Straße (Adresse)
la piazza | der Platz (in der Stadt)
il centro | das Zentrum
la chiesa | die Kirche
il museo | das Museum
la banca | die Bank
la posta | die Post
l'ospedale | das Krankenhaus
la scuola | die Schule
l'ufficio | das Büro
il parco | der Park
il ponte | die Brücke
la stazione | der Bahnhof
l'aeroporto | der Flughafen
il porto | der Hafen
l'albergo | das Hotel
la spiaggia | der Strand
il mare | das Meer
la montagna | der Berg
il lago | der See
` },
{ id: "weg", name: "Wegbeschreibung", icon: "🧭", liste: `
a destra | rechts
a sinistra | links
dritto | geradeaus
vicino | nah
lontano | weit
davanti | vorne / vor
dietro | hinten / hinter
accanto | neben
di fronte | gegenüber
l'angolo | die Ecke
il semaforo | die Ampel
l'incrocio | die Kreuzung
la mappa | die Karte (Stadtplan)
girare | abbiegen
attraversare | überqueren
` },
{ id: "verkehr", name: "Verkehr & Reisen", icon: "🚆", verweise: ["wb:la vacanza"], liste: `
il treno | der Zug
l'autobus | der Bus
la macchina | das Auto
la bicicletta | das Fahrrad
l'aereo | das Flugzeug
la nave | das Schiff
il taxi | das Taxi
la metropolitana | die U-Bahn
il biglietto | die Fahrkarte / das Ticket
il binario | das Gleis
la fermata | die Haltestelle
la partenza | die Abfahrt
l'arrivo | die Ankunft
il ritardo | die Verspätung
la valigia | der Koffer
il passaporto | der Reisepass
il viaggio | die Reise
le vacanze | der Urlaub
la camera | das Zimmer
la chiave | der Schlüssel
` },
{ id: "haus", name: "Haus & Wohnung", icon: "🏠", liste: `
la casa | das Haus / Zuhause
l'appartamento | die Wohnung
la porta | die Tür
la finestra | das Fenster
la cucina | die Küche
il bagno | das Bad
la camera da letto | das Schlafzimmer
il soggiorno | das Wohnzimmer
il letto | das Bett
il divano | das Sofa
la luce | das Licht
il giardino | der Garten
il frigorifero | der Kühlschrank
la doccia | die Dusche
il telefono | das Telefon
il cellulare | das Handy
il computer | der Computer
il libro | das Buch
la lettera | der Brief
` },
{ id: "koerper", name: "Körper & Gesundheit", icon: "🩺", verweise: ["wb:fare male", "wb:farsi male"], liste: `
la testa | der Kopf
gli occhi | die Augen
il naso | die Nase
la bocca | der Mund
l'orecchio | das Ohr
i denti | die Zähne
il braccio | der Arm
la mano | die Hand
la gamba | das Bein
il piede | der Fuß
la schiena | der Rücken
lo stomaco | der Magen
il medico | der Arzt
la medicina | das Medikament
il dolore | der Schmerz
la febbre | das Fieber
malato | krank
sano | gesund
` },
{ id: "wetter", name: "Wetter & Natur", icon: "☀️", liste: `
il tempo | das Wetter / die Zeit
il sole | die Sonne
la pioggia | der Regen
la neve | der Schnee
il vento | der Wind
la nuvola | die Wolke
il cielo | der Himmel
l'albero | der Baum
il fiore | die Blume
il cane | der Hund
il gatto | die Katze
l'uccello | der Vogel
la primavera | der Frühling
l'estate | der Sommer
l'autunno | der Herbst
l'inverno | der Winter
` },
{ id: "verben", name: "Wichtige Verben", icon: "🏃", verweise: ["wb:conoscere", "wb:presentare"], liste: `
essere | sein
avere | haben
fare | machen / tun
andare | gehen / fahren
venire | kommen
stare | sein / bleiben / sich befinden
volere | wollen
potere | können / dürfen
dovere | müssen
sapere | wissen / können
dire | sagen
dare | geben
parlare | sprechen
mangiare | essen
bere | trinken
dormire | schlafen
lavorare | arbeiten
abitare | wohnen
comprare | kaufen
pagare | bezahlen
cercare | suchen
dimenticare | vergessen
spiegare | erklären
cominciare | anfangen, beginnen
iniziare | beginnen
viaggiare | reisen
lasciare | lassen, verlassen
studiare | lernen, studieren
sbagliare | einen Fehler machen, sich irren
trovare | finden
prendere | nehmen
vedere | sehen
sentire | hören / fühlen
capire | verstehen
leggere | lesen
scrivere | schreiben
aprire | öffnen
chiudere | schließen
partire | abreisen / losfahren
arrivare | ankommen
aspettare | warten
chiamare | rufen / anrufen
ascoltare | zuhören
guardare | anschauen
imparare | lernen
amare | lieben
piacere | gefallen
uscire | hinausgehen
` },
{ id: "freizeit", name: "Freizeit & Arbeit", icon: "⚽", liste: `
il lavoro | die Arbeit
la musica | die Musik
il film | der Film
il cinema | das Kino
il teatro | das Theater
lo sport | der Sport
il calcio | der Fußball
la partita | das Spiel (Match, z. B. Fußballspiel)
la canzone | das Lied
la foto | das Foto
la lingua | die Sprache
l'italiano | Italienisch
il tedesco | Deutsch
la parola | das Wort
la domanda | die Frage
la risposta | die Antwort
il nome | der Name
il problema | das Problem
l'idea | die Idee
la festa | das Fest / die Party
` },
{ id: "wb", name: "Weitere Wörter", icon: "📖", liste: `
la mamma | die Mama (mit Artikel: la mia mamma)
il papà | der Papa (mit Artikel: il mio papà)
la sorellina | die kleine Schwester (la mia sorellina)
valere la pena | sich lohnen (vale la pena = es lohnt sich)
soprattutto | vor allem
antico | alt (bei Dingen und Gebäuden; weiblich: antica)
possibilmente | wenn möglich
la capitale | die Hauptstadt
eterno | ewig (la Città Eterna = Rom)
infinito | unendlich (Grazie infinite! = tausend Dank)
il dito | der Finger (Mehrzahl: le dita)
il paio | das Paar (Mehrzahl: le paia)
il grado | der Grad (Ci sono trenta gradi. = Es sind 30 Grad.)
l'ombrello | der Regenschirm
fare male | wehtun
d'estate | im Sommer
d'inverno | im Winter
a | in, nach, zu, um (Uhrzeit)
di | von, aus
da | von … her, bei, zu (Personen), seit
in | in, nach (bei Ländern)
su | auf, über
per | für, nach (Ziel)
tra / fra | zwischen; in (Zeit: tra due giorni)
al / alla / ai / alle | zum, zur (a + Artikel)
del / della / dei / delle | vom, von der; einige (di + Artikel)
dal / dalla | vom, von der; bei (da + Artikel)
nel / nella | im, in der (in + Artikel)
sul / sulla | auf dem, auf der (su + Artikel)
mi | mir, mich
ti | dir, dich
ci | dort, dorthin; uns
darci | uns (einander) geben – dare + ci; darci del tu = uns duzen
vi | euch
si | sich; man
me | mich, mir (betont: per me)
te | dich, dir (betont: per te)
mio / mia | mein, meine
miei / mie | meine (Mehrzahl)
tuo / tua | dein, deine
tuoi / tue | deine (Mehrzahl)
suo / sua | sein, seine / ihr, ihre / Ihr, Ihre
nostro / nostra | unser, unsere
tutto | alles, ganz
troppo | zu (viel), zu sehr
niente | nichts
nessuno | niemand, kein
qualcosa | etwas
altro | andere; noch etwas
stesso | gleich, derselbe
ancora | noch; wieder
già | schon
più | mehr; (nicht) mehr
meglio | besser (wie: es geht mir besser)
solo | nur; allein
piano | langsam, leise
fuori | draußen
dentro | drinnen
ecco | hier ist, da ist
così | so
abbastanza | ziemlich; genug
bene | gut (wie: mir geht es gut)
male | schlecht (wie: mir geht es schlecht)
insieme | zusammen
lentamente | langsam (wie man etwas tut: langsam fahren)
separatamente | getrennt
basta | genug, es reicht
vorrei | ich hätte gern, ich möchte (von volere)
l'aiuto | die Hilfe
l'appetito | der Appetit
l'attenzione | die Aufmerksamkeit; Achtung!
il balcone | der Balkon
il bisogno | das Bedürfnis (aver bisogno di = brauchen)
il colore | die Farbe
la fame | der Hunger
la sete | der Durst
la fretta | die Eile
la ragione | der Grund; die Vernunft (aver ragione = recht haben)
il diritto | das Recht (Anspruch, Gesetz: avere diritto a = ein Recht haben auf)
il maschio | der Junge; männlich
la femmina | das Mädchen; weiblich
il gioco | das Spiel (zum Spielen, z. B. Brettspiel)
la giornata | der Tag (wie er verläuft)
la serata | der Abend (wie er verläuft)
la volta | das Mal
la lasagna | die Lasagne
l'oliva | die Olive
l'olio d'oliva | das Olivenöl
la passeggiata | der Spaziergang
la persona | die Person
il posto | der Platz (Sitzplatz, Stelle)
l'andata | die Hinfahrt
il ritorno | die Rückfahrt (andata e ritorno = hin und zurück)
il rumore | der Lärm
il sangue | das Blut
il servizio | die Bedienung, der Service
la televisione | der Fernseher, das Fernsehen
il turista | der Tourist
la vacanza | der Urlaub
il momento | der Moment
la specialità | die Spezialität
il wifi | das WLAN
l'Italia | Italien
la Germania | Deutschland
l'inglese | Englisch (Sprache)
italiano | italienisch
tedesco | deutsch; der Deutsche
inglese | englisch
delizioso | köstlich
incluso | inbegriffen
libero | frei
pieno | voll; satt
pronto | fertig, bereit; hallo (am Telefon)
vegetariano | vegetarisch
lento | langsam (Eigenschaft: ein langsamer Zug)
consigliare | empfehlen
costare | kosten
significare | bedeuten
offrire | anbieten, spendieren
presentare | vorstellen
ordinare | bestellen
cucinare | kochen
ripetere | wiederholen
aiutare | helfen
provare | probieren, anprobieren
salutare | grüßen
prenotare | reservieren
perdere | verlieren
tornare | zurückkommen
visitare | besichtigen, besuchen
entrare | hineingehen
desiderare | wünschen
pensare | denken
credere | glauben
conoscere | kennen, kennenlernen
tenere | halten, behalten
rimanere | bleiben
scegliere | auswählen
potrei | ich könnte (von potere)
mancare | fehlen
svegliare | wecken
guarire | gesund werden
farsi male | sich wehtun
tranquillo | ruhig
bellissimo | wunderschön
il parcheggio | der Parkplatz
la carta igienica | das Toilettenpapier
il pasto | die Mahlzeit
l'ambulanza | der Krankenwagen
la penicillina | das Penicillin
allergico | allergisch
distare | entfernt sein
volerci | brauchen (Zeit: ci vuole, ci vogliono)
indicare | zeigen, hinweisen
mostrare | zeigen
continuare | weitergehen, fortsetzen
passeggiare | spazieren gehen
pranzare | zu Mittag essen
cenare | zu Abend essen
durare | dauern
noleggiare | mieten (Auto, Fahrrad)
cancellare | streichen, absagen
dispiacere | leidtun (mi dispiace = es tut mir leid)
la pensione | die Rente; die Pension
diretto | direkt
la destra | die rechte Seite (sulla destra)
la sinistra | die linke Seite (sulla sinistra)
accomodarsi | hereinkommen, Platz nehmen (Si accomodi! = Bitte setzen Sie sich / Kommen Sie herein)
sedersi | sich setzen
lavarsi | sich waschen
sentirsi | sich fühlen
contento | zufrieden, froh (weiblich: contenta; contento di = froh über)
` }
];
