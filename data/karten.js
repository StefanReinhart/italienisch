// Alle Karteikarten – eine Zeile pro Karte:
//   Kennung | Thema | Niveau | Art | Italienisch | Deutsch
// Kennung: eine UUID, bleibt fest, auch wenn sich Text oder Thema ändern (daran hängt der Lernstand). Neue UUID z. B. mit PowerShell: [guid]::NewGuid().ToString()
// Thema:   UUID des Themas aus themen.js (jede Karte gehört zu genau einem Thema; die Überschriften # unten nennen den Namen).
// Niveau:  A1 oder A2 (das A1-Ziel zählt nur Karten mit A1).
// Art:     W = Wort (so wie es im Deutschen ein Wort wäre, z. B. fare la spesa = einkaufen), P = Phrase oder Satz.
// Eine neue Karte = eine neue Zeile. Wörterbuch und Phrasenbuch bauen sich daraus von selbst.
// Zeilen mit # davor sind nur Überschriften.
window.KARTEN = `
# 👋 Begrüßen & Vorstellen – Wörter (19)
db0ed440-ecaf-59bf-8aa1-fd63bb27ca1a | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | infinito | unendlich (Grazie infinite! = tausend Dank)
9f7c3c33-ff77-5fa9-ba43-c0b29a415033 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | darci | uns (einander) geben
a001d746-5330-533c-a606-50107046f667 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | tutto | alles, ganz
897600cd-5dee-590c-a18c-f424a321c00a | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | bene | gut (wie: mir geht es gut)
fd59db54-20b5-5b0c-8dce-a8381dfc3f12 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | lentamente | langsam (wie man etwas tut: langsam fahren)
ba526cea-9885-53d9-bc10-39fbbb97aca5 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | la volta | das Mal
b3905ece-46d7-55eb-9ab3-1a7dfd93dd72 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | la Germania | Deutschland
a160d75d-d8cc-513e-ac80-c87cec77e7f1 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | tedesco | deutsch; der Deutsche
007b0a50-6ebd-57bb-8061-b8726a2924db | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | lento | langsam (Eigenschaft: ein langsamer Zug)
7ff98838-51d2-55cb-bdb9-7de2cafccf63 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | conoscere | kennen, kennenlernen
294f08a9-d110-5998-97b9-7744b1c712fe | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | il cognome | der Nachname
0ae765cb-0b17-5c17-9ff8-deb7a63bcb3f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | dare del tu | duzen
0eaca640-f1aa-58eb-aa21-c5b9c90e876b | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | dare del Lei | siezen
fb299d10-634e-5a30-8bec-806c75d4fea4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | salve | hallo (neutral, auch zu Fremden)
466c9672-25d7-50f2-8c3c-08ef9b2806b9 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | ciao | hallo / tschüss
73d12085-9599-5445-9073-1a744b4e11b4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | buongiorno | guten Tag / guten Morgen
ce575539-fcf6-55d6-8e96-866468afda43 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | buonasera | guten Abend
fce43cac-a16f-5202-9e6a-cb768b813faf | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | buonanotte | gute Nacht
a97d58df-d126-5416-bcb9-a7362b58e9ff | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | W | arrivederci | auf Wiedersehen

# 👋 Begrüßen & Vorstellen – Phrasen (114)
3ad27469-ded4-5eb0-8f1f-1a789f532c42 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Non capisco questa parola. | Ich verstehe dieses Wort nicht.
725c52b3-07cd-5852-8d77-68476e7809e3 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Parla più piano, il bambino dorme. | Sprich leiser, das Kind schläft.
42a9332e-e090-5950-8598-10b31b302f68 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Puoi parlare a voce più bassa? | Kannst du leiser sprechen?
9b364af5-f00b-511e-8cd5-fd48674f576e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Chi è? | Wer ist das?
083b915c-71a0-5e4c-a3a1-17d1214ff227 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Chi è lui? | Wer ist er?
2ad3c9b6-59bc-5858-bad8-907769f8d556 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Chi è lei? | Wer ist sie?
5800ea39-324d-5d1b-b5a5-f065d7803516 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Chi sono? | Wer sind sie?
c6ca6eb2-e8ee-54da-abcf-cd523ffd3651 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Questi sono i miei figli. | Das sind meine Kinder.
9bdfc6eb-7d4b-59db-82ca-efdb909fec5e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come si chiamano i tuoi figli? | Wie heißen deine Kinder?
8d69b812-e348-51ff-86ef-52dc57af880d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Si chiamano Luca e Sara. | Sie heißen Luca und Sara.
1fe5c0c5-9f19-5a9a-ada2-31bdc9073143 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Quanti anni hanno? | Wie alt sind sie?
9e75293b-b46e-5a6d-882d-fa3ca891ce51 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono sposata. | Ich bin verheiratet. (Frau)
9383d6c2-86e6-5128-8d1a-b3d1b294290b | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ho una sorella e un fratello. | Ich habe eine Schwester und einen Bruder.
88042af5-011e-5d5f-b608-79d1dae32806 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Di dove siete? | Woher kommt ihr?
a4f50a3e-c1f5-5acc-927f-4e4349fd256b | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Siamo tedeschi. | Wir sind Deutsche.
4d9d2eb0-f823-5108-8c78-fde1f5e5a2a3 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Dove lavori? | Wo arbeitest du?
5a2f7c25-38d5-5a35-b4df-f998d0e9231d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Che cosa fai nel tempo libero? | Was machst du in deiner Freizeit?
a35d195b-b3af-53e7-8b03-13f01d6c3dff | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Mi piace leggere e viaggiare. | Ich lese und reise gern.
e63ea719-8677-5047-849e-fec342e20e69 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Il mio nome è Anna. | Mein Name ist Anna.
4653a496-167b-5a46-a541-4964e8f738cb | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come ti chiami di cognome? | Wie heißt du mit Nachnamen?
15ff2756-02cc-5fd9-8e0e-c222bd8022d3 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Mi chiamo Anna, Anna Rossi. | Ich heiße Anna, Anna Rossi.
63a4c9e7-5f15-5f8d-b49c-ebf3cb34e91d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono tedesca. | Ich bin Deutsche.
9d8e6617-bc6c-5a8f-a520-9d21f63d733c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sei italiano? | Bist du Italiener?
0c4aed65-9736-5dda-8f08-2fb64dcf3802 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sì, sono italiano, di Roma. | Ja, ich bin Italiener, aus Rom.
ad8fb6b1-9f32-58c1-a412-6bdbf8441bff | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Di che nazionalità sei? | Welche Nationalität hast du?
de94f0df-0c5d-5b64-9056-018ccd00a5f8 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono austriaco. | Ich bin Österreicher.
f6747dca-804b-52c2-ad3a-63b36cb2a7bd | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono svizzera. | Ich bin Schweizerin.
5b0265c6-58e2-579f-b527-bbaef90d9ae1 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Vengo dalla Germania. | Ich komme aus Deutschland.
337b4366-9149-54a6-8c08-14abd2e3530c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Dove abiti? | Wo wohnst du?
1d7d7aef-1fcf-54eb-92ab-bdf108e1b635 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Dove abita Lei? | Wo wohnen Sie?
b994983c-a238-5e75-ac25-29e6af8df7ac | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Abito a Monaco. | Ich wohne in München.
e7b638aa-3a8a-5960-b3b4-8905cf69d2d5 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Parlo tedesco e un po' di inglese. | Ich spreche Deutsch und ein bisschen Englisch.
a788d6ed-2d95-543f-b276-5e5304ed1bc8 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Che lavoro fai? | Was arbeitest du?
d8b4935c-460f-5d17-901b-a4f7fd4663f6 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Che lavoro fa Lei? | Was arbeiten Sie?
17c4a81a-3cfd-5354-b3d6-f686bdcd2749 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono impiegato. | Ich bin Angestellter.
82657df2-de2f-5e17-b020-0095d3668b99 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Lavoro in un ufficio. | Ich arbeite in einem Büro.
7083ed23-740c-5726-86ae-8eaa0953d58f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Questo è il mio amico Paolo. | Das ist mein Freund Paolo.
3cd06b67-bc98-56a9-8f39-8f280e193e06 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Questa è la mia amica Giulia. | Das ist meine Freundin Giulia.
daa0fd67-b0af-5d59-abec-c28eac08899e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Lui si chiama Paolo. | Er heißt Paolo.
2bce053e-dc27-58fe-bd3c-775ee80ee219 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Lei si chiama Giulia. | Sie heißt Giulia.
1c3e4653-003d-556b-8bfe-30300211d6fc | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come si chiama lui? | Wie heißt er?
a1754b78-99a8-5c2d-ae95-cb883dbc7921 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Vi conoscete? | Kennt ihr euch?
6f6af281-bdcd-57ee-931c-8f12cc57e99a | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Conosci Anna? | Kennst du Anna?
189c39cb-6cba-5568-93be-3c0b210d7ba7 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Piacere di conoscerti. | Freut mich, dich kennenzulernen.
a498c30f-b159-584e-a566-a133c28a804b | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Piacere di conoscerLa. | Freut mich, Sie kennenzulernen.
fe5f6afe-7128-5b90-8033-e1cf6acdf32d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Benvenuto! | Willkommen! (zu einem Mann)
b08660a7-42d8-502e-b534-4cfedaa65320 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Benvenuta! | Willkommen! (zu einer Frau)
c7b3bab9-54c8-557e-a583-7892bcd7d018 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Possiamo darci del tu? | Können wir uns duzen?
7b5b51f1-10d5-5d18-b15a-b7c80dbb1138 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ciao, a dopo! | Tschüss, bis später!
100bdf4a-7889-589f-bd18-91a8f355413c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sei qui da molto? | Bist du schon lange hier?
445707fe-fff0-5536-be1d-ad0fe74addb0 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Può parlare un po' più lentamente? | Können Sie etwas langsamer sprechen?
0b77551b-79d9-508e-836a-bb4c3b6362ef | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Puoi parlare un po' più piano? | Kannst du etwas langsamer sprechen?
efccfa48-5a0a-5ad8-890d-5c05d97942aa | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono Marco, e tu? | Ich bin Marco, und du?
3f0a1c67-e349-5154-bd8d-05eab417cf84 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Lei è italiana? | Sind Sie Italienerin?
41aa5c17-ad13-541a-932c-4417f9662189 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | No, non sono italiano. | Nein, ich bin kein Italiener.
26685d05-88c1-50b7-892d-016c82e58bc6 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Noi siamo di Monaco. | Wir sind aus München.
1fb2a3c8-8b8a-578d-b0c3-8bf129bd0707 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Siete in vacanza? | Seid ihr im Urlaub?
f96d7153-6a93-511a-a7f6-f069f5d0a278 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Loro sono amici. | Sie sind Freunde.
82d13c16-7b3c-5403-ba22-8752b6ee19bb | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Siamo amici. | Wir sind Freunde.
2e6cf91b-e42d-5b16-a0a6-2b02a7202a2d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Io sono Marco, lei è Anna. | Ich bin Marco, sie ist Anna.
a30edabd-1981-5bcb-9b26-937a16d56bbd | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come si chiama Lei? | Wie heißen Sie?
f00431e9-a163-5812-98cf-4bacb3a0e47e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Anch'io sono tedesco. | Ich bin auch Deutscher.
5ef7c817-4e07-5117-9fac-9a7330bc2588 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ci vediamo domani! | Wir sehen uns morgen!
d19db920-9972-552c-9d88-86d2aa90aa47 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Non sono di qui. | Ich bin nicht von hier.
bd26efc9-11c3-5193-9240-62b5969a4cc0 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Cosa fai qui? | Was machst du hier?
1f1b8b30-ab30-5138-bb8d-9dedda8cda7d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buongiorno, signora! | Guten Tag (zu einer Frau)!
75f737e7-4197-57d5-bb55-061e1eeeb389 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buonasera, signore! | Guten Abend (zu einem Mann)!
7d19237d-b2f2-5259-aa23-41d9ccacdcdd | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come va? | Wie geht's?
924050c4-c497-5899-a1fc-2f98f554e7f2 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Tutto bene? | Alles gut?
42e85faf-d894-59b1-8421-3dc00e1bfa4f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Tutto bene, grazie. | Alles gut, danke.
8bbb26fe-75c6-58a3-8cbc-b95a0aa0656c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Benissimo! | Sehr gut!
9f7ed9ab-15e7-53b0-8ff0-bed37b997a5f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Così così. | So lala.
a096cdeb-ef0e-5e72-905d-bfadf7093cc5 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Abbastanza bene. | Ziemlich gut.
bcec64d1-5ff8-58ce-b84f-a5021e393326 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | E Lei? | Und Ihnen?
12e89d72-f0f9-5569-a148-c053d795434c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Molto piacere! | Sehr erfreut!
0876ac7a-4536-5906-af17-ee44dd0090e7 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Il piacere è mio. | Ganz meinerseits.
c327e74f-db2e-5f72-9ec3-c41ced5b5352 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Questo è mio marito. | Das ist mein Mann.
47c7ccfd-d621-5de0-8a16-11947917ada7 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Questa è mia moglie. | Das ist meine Frau.
6bb8bf11-564f-5b28-b72c-2f853ee68b36 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Lui è mio marito. | Er ist mein Mann.
008e7a8f-1540-58c6-8c2c-ad4ed64d7dd9 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ti presento Anna. | Ich stelle dir Anna vor.
52fea526-820c-5825-85f8-157c11060fa4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Le presento Anna. | Ich stelle Ihnen Anna vor.
5797fd60-4fb7-52b1-bbe5-c3d0d43c1092 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Puoi ripetere, per favore? | Kannst du das bitte wiederholen?
9c73c495-1ebc-5375-aa3e-83e16099f024 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Di dov'è Lei? | Woher kommen Sie?
6eeb9702-69a4-59ca-9d07-2004f11dc604 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono di Monaco, in Germania. | Ich bin aus München, in Deutschland.
66098349-46f0-539c-9784-7dbf90cf248e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Abito vicino a Monaco. | Ich wohne in der Nähe von München.
2396e1d0-ea6d-50cf-bf15-d6b34070b02f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono qui in vacanza. | Ich bin hier im Urlaub.
6fcf9b16-7493-5209-a3c7-af76c9106d38 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono qui per lavoro. | Ich bin beruflich hier.
77c09f91-480d-5b7f-9134-6df4544bad2c | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | È la prima volta in Italia. | Es ist das erste Mal in Italien.
cba73df8-1a98-5583-8afd-72bc66060724 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Parlo solo un po' di italiano. | Ich spreche nur ein bisschen Italienisch.
067e4edb-4f98-539f-a8df-b326fd9aa9b5 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Può parlare più lentamente? | Können Sie langsamer sprechen?
fb5c714e-0e03-590b-8b98-d57607531f37 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Scusi, non ho capito. | Entschuldigung, ich habe nicht verstanden.
34e3dc19-6043-57d6-a6d6-38fcd12e27db | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Che cosa vuol dire? | Was bedeutet das?
82aecb3c-b6b9-530b-bca4-9d89d2ff99fa | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buona serata! | Einen schönen Abend!
ac4d243d-6a27-5830-ac15-2be90ecfaf0b | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buon fine settimana! | Schönes Wochenende!
2df6505e-bae6-5938-9f1d-64d58e8f9a31 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Arrivederci, a presto! | Auf Wiedersehen, bis bald!
d86bce04-63bd-5e07-941e-fb30907cbae4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ci vediamo! | Wir sehen uns!
4b72a6a2-530a-50b3-a770-585c03c93855 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ciao, come stai? | Hallo, wie geht es dir?
5fca6d8b-2d3e-5942-b0e0-00b8cd152fa4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buongiorno, come sta? | Guten Tag, wie geht es Ihnen?
2b5b78ba-de64-5ed3-8356-a40076bbf41d | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sto bene, grazie. | Mir geht es gut, danke.
ce9483b7-5729-53eb-9fd2-2aca48d73f8f | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Non c'è male. | Nicht schlecht.
8db2b171-cde0-507e-aed1-d19e6e9f3b99 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | E tu? | Und du?
d6184c0e-bb50-5d46-95ad-bb219fb4ec03 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Come ti chiami? | Wie heißt du?
1be04853-fb3b-524f-8680-720542746ebc | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Mi chiamo Marco. | Ich heiße Marco.
0f65c69a-cd15-5b55-bdc0-bebc6bd9f3af | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Piacere! | Freut mich! (...dich kennen zu lernen)
1d38ec26-ffe1-5931-8e7c-8bc93509c5f4 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Di dove sei? | Woher kommst du?
15da252f-962f-58aa-8c3e-b845247ca642 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono tedesco. | Ich bin Deutscher.
4df35400-0620-5b7c-9b00-d5c45ae596d0 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Sono di Berlino. | Ich bin aus Berlin.
26b24f6d-cf0d-52ae-b794-79a01d37c2e7 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Quanti anni hai? | Wie alt bist du?
3cc99c7d-e5d2-5baf-ad81-d281736c6ca9 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ho cinquantaquattro anni. | Ich bin vierundfünfzig Jahre alt.
59d81a01-f84b-527d-a56d-a1954af92583 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | A presto! | Bis bald!
0ee2fca7-4605-56a8-8849-5db82efb6b9e | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | A domani! | Bis morgen!
929b3377-5b8b-5d3d-b205-c99bb92fd82a | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Buona giornata! | Einen schönen Tag!
6a85a571-dd9b-5aa2-8b58-4d05c8233c38 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Quanti anni ha? | Wie alt sind Sie?
444f31f6-550b-5901-a74f-22ec73d866e3 | 6376adc3-f05f-5b2e-b9c8-7f482dcf9c07 | A1 | P | Ho quasi sessant'anni. | Ich bin fast sechzig.

# 🙏 Höflichkeit & Verständigung – Wörter (15)
08fecbb1-2724-58b7-b71d-7f1d9a7244f1 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | niente | nichts
c5e65e7b-19aa-5bc5-bccd-7256855c4d4a | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | piano | langsam, leise
0e1e15f3-209f-5a8b-b3a1-66d3f432797e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | il momento | der Moment
e0d56ea5-04e9-5b5c-8b17-c1cbb83f16c1 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | l'Italia | Italien
0ead07a5-2256-56bf-8179-23a475388297 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | l'inglese | Englisch (Sprache)
a0c639f9-763d-5522-8147-81ff28c65fd6 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | italiano | italienisch
46d485ec-b280-5636-9ce8-990e89e08d9e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | inglese | englisch
6c5517b1-d538-5639-9a78-d6c0a69cfe02 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | significare | bedeuten
4a5739d0-9b99-510f-a9ec-7b7dd11948ef | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | ripetere | wiederholen
90df1498-ae4f-5143-9738-f1bfcaa71ec8 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | entrare | hineingehen
43e8c46c-b3ca-5fc3-a611-def1ba9a342f | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | grazie | danke
84c3e0b7-4a2d-5014-b667-33ec6d437b52 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | prego | bitte (Antwort auf danke)
9d5663d5-a7fd-5cf8-803c-d96b963c1c79 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | per favore | bitte (Bitte)
1b7172f4-4e02-5ae7-bbbc-6ed3508f42e7 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | scusi | Entschuldigung (Sie)
cb57247f-56c5-55bb-befa-07c7ad66070e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | W | scusa | Entschuldigung (du)

# 🙏 Höflichkeit & Verständigung – Phrasen (43)
66ce7e33-bec0-5f6e-827d-a51355f92b26 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parla tedesco? | Sprechen Sie Deutsch?
22d848a3-c335-5a44-9433-42c8e4167ae2 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parla inglese? | Sprechen Sie Englisch?
df281e09-106f-50fd-a34a-5d4ec74da219 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parlo un po' di italiano. | Ich spreche ein bisschen Italienisch.
4e0f21e3-622e-52b1-901d-24d86bb74be1 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Non capisco. | Ich verstehe nicht.
79d52dc9-83c8-56a3-b46e-26fa9a875f12 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Può ripetere, per favore? | Können Sie das bitte wiederholen?
58bd2338-6151-57a8-9d59-6475a7a1b90c | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Più piano, per favore. | Langsamer, bitte.
17519235-f13c-5573-96ce-dcf1c26db275 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Come si dice in italiano? | Wie sagt man das auf Italienisch?
cc10f237-0f84-5cca-919c-159db22513d1 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Che cosa significa? | Was bedeutet das?
6f707149-a528-51db-a54a-f9c2457ab656 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Sto imparando l'italiano. | Ich lerne Italienisch.
8c878a22-23da-5874-89c8-fc711bc55a86 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Non lo so. | Ich weiß es nicht.
5640ab98-5532-5d14-92b3-b26e08559f3e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Accomodati! | Setz dich! / Komm rein!
ac91fd3e-f874-5ded-b7f4-f322b0b3e647 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Si accomodi! | Setzen Sie sich! / Kommen Sie herein!
10615a0f-4d86-5863-b2e1-fd7b91e3137b | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Entra, prego! | Komm bitte rein!
fb2d9704-e2e7-5ad6-87bd-9872d65d22f0 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Entri, prego! | Kommen Sie bitte herein!
2ad9c3f8-35c8-5bee-98b7-70ebf628363f | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Scusami! | Entschuldige (mich)!
4989a476-bfed-57fd-be74-096a3557100b | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Tieni il resto! | Behalte den Rest!
2beb8cd5-8d70-573a-af4a-8a781d39ee52 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Dimmi! | Sag (mal)! / Was gibt's?
69fc04e5-3707-5984-99ad-217d69fa21da | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Chiama un medico! | Ruf einen Arzt!
fa3afc70-e9b8-52a2-9ee3-3c597032c4ec | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Senti! | Hör mal!
0418938e-b471-51a4-ac11-76885c0bd08e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Senta! | Hören Sie! / Entschuldigung … (um jemanden anzusprechen)
389ced85-5899-5e5a-aa1e-1f71d17aa5ce | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Guarda! | Schau mal!
62509e10-65dd-560b-b6c1-3c6e824bf237 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Guardi! | Schauen Sie!
9955d1ec-9305-50aa-8775-9571ee790a1c | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Aspetta un momento! | Warte einen Moment!
2f898abc-fec9-5b91-afff-ee969e6c28b9 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Aspetti un momento! | Warten Sie einen Moment!
8b9fa7f1-db8c-5bfa-b1db-360f397f22fb | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Vieni qui! | Komm her!
ef94a929-f2d0-55f3-b87e-1a2e2133b077 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Venga qui! | Kommen Sie her!
4f943a5d-e668-5d4a-8934-0689d58e938a | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parla più piano! | Sprich langsamer!
0679bbad-2a38-51a7-bd30-9b4aaa04cdd1 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parli più piano! | Sprechen Sie langsamer!
3759cd7e-093b-51b5-a45b-27f49bd4d0ac | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Ripeti, per favore! | Wiederhol bitte!
f9e37c20-cf19-5aec-a68b-d584d64d8846 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Ripeta, per favore! | Wiederholen Sie bitte!
5c664f0f-4df0-5593-a1e3-b146464326c3 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Mi scusi! | Entschuldigen Sie!
fa83aa70-9300-5aa2-83ae-f2e05cd6a358 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Permesso! | Darf ich (vorbei / herein)?
a01d0eb6-bb58-5eb1-9bba-86a20b13cf28 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Grazie mille! | Vielen Dank!
c3e4d1a9-d9f5-5b1c-b848-ab118a45d522 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Di niente. | Keine Ursache.
23c3835c-0376-52a4-bcbd-76992159e1df | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Non fa niente. | Macht nichts.
11d7f912-c108-53b5-b93d-40d1b33dfc9d | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Come si dice? | Wie sagt man?
dd94c428-c6c0-5265-b388-74564a30016c | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Come si scrive? | Wie schreibt man das?
2df3e73e-b945-586f-a158-044562d65178 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Parli inglese? | Sprichst du Englisch?
0df97a13-3f12-55db-917f-a87fdc667181 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Grazie a te! | Ich danke dir!
9ebc7e02-4d98-5697-a6bb-a77de875a472 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Non c'è di che. | Keine Ursache.
0217ac74-f32e-5f93-833b-82f6d21cf584 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | No, grazie. | Nein, danke.
e403bf3b-5f41-5beb-badd-10c50ba11270 | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Ho una domanda. | Ich habe eine Frage.
5971165e-c75c-5f50-b233-2ec6829b234e | d4144f6a-5f54-52ff-93dd-a9d361ffb5ba | A1 | P | Grazie tante! | Vielen Dank!

# 💬 Im Gespräch reagieren – Wörter (7)
bd1eebf0-e98a-5088-9d9e-136e579625b7 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | la ragione | der Grund; die Vernunft (aver ragione = recht haben)
24d3e662-5dd7-5c19-849f-33c5e39eb4b2 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | sì | ja
669ec232-0292-5f1e-9776-3fd56d35b2b3 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | no | nein
5d398a06-09b9-54c7-b0db-07cdbcc17b47 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | certo | sicher, klar
fd595d8f-5db4-5f11-9cee-908de4f5fae2 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | d'accordo | einverstanden
f8d0e8b0-f1af-5dcd-b785-70c2663a60c6 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | forse | vielleicht
b10158d1-b76a-5b6c-b901-c2166f6843f8 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | W | purtroppo | leider

# 💬 Im Gespräch reagieren – Phrasen (42)
4299e7f5-dd51-535e-af41-1cf47f40c7d5 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Non c'è problema. | Kein Problem.
55e2abc2-35b9-5b6a-aac7-b16c6893f7bc | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Va bene, grazie. | In Ordnung, danke.
0e00f0b8-7d1b-5e12-8d85-ec3faed218e2 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Mi piace molto. | Das gefällt mir sehr.
b2eda60d-b17b-5f6d-9f42-ab806e153798 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Davvero? | Wirklich?
9f2683c6-9c38-5dec-a3b9-574cac81b7d8 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Sul serio? | Im Ernst?
56a5e4dc-1540-5760-a9cf-e240863d375e | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Ma dai! | Echt jetzt? / Ach komm!
28f35374-2463-5f92-9c4e-88a74402d7df | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Che bello! | Wie schön!
09347705-27f1-5057-a9c8-5c8fba2048a8 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Che peccato! | Wie schade!
4fe215b5-eabe-5850-8b22-4d708204ea2b | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Meno male! | Zum Glück! / Gott sei Dank!
c873b39b-1658-5b20-acb6-3b8fe2a61318 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Magari! | Schön wär's!
d3d022c7-892c-53c9-8cb0-9fea3607ba51 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Come no! | Aber klar!
a23d76db-eb06-5684-ae6e-41567678b5e3 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Esatto! | Genau!
92cb951e-9f39-5123-a3ce-fa9023295a76 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Infatti. | Eben. / Genau so ist es.
85d79035-186f-5d68-adfe-7324203fff0f | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Perfetto! | Perfekt!
1c81bffa-97fe-525c-8238-3b5c0421c069 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Ottimo! | Sehr gut! / Ausgezeichnet!
299b2ba2-d816-525e-a2ee-ae041f0c908b | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Interessante! | Interessant!
a9fe07d0-a41f-5bba-ad9d-0153014c33db | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Non importa. | Egal. / Macht nichts.
326479c7-916a-511e-aae6-28be1514f022 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Che fortuna! | Was für ein Glück!
9fb1cc51-aadf-5eea-9f8b-4e87dfd4a2f6 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Mamma mia! | Meine Güte!
bb7459c8-1732-5ceb-81b2-4795c514a513 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Figurati! | Keine Ursache! / Aber ich bitte dich!
75054462-b0de-5df9-af76-3896020d8560 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Dai! | Komm schon! / Los!
629d76e7-56d4-5c56-855d-e67194352a6b | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Boh! | Keine Ahnung! (locker)
b30f1bac-33a5-5ddd-9a77-5a077e606e12 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Bravo! | Super gemacht! (zu einem Mann)
bdc656c2-d28a-515b-9b04-6e480edda7a0 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Brava! | Super gemacht! (zu einer Frau)
0d9eec6b-4358-5bed-8d50-bdc45f8e7324 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Complimenti! | Glückwunsch! / Respekt!
a198220d-973c-55b1-b0dc-87042d2d5b19 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Auguri! | Herzlichen Glückwunsch!
dbf6078f-c400-532d-8455-821e9fe47ced | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | In bocca al lupo! | Viel Glück! (wörtlich: in den Mund des Wolfs)
8d2e0c3a-e6b6-5107-abe7-5d54ee4d4013 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Crepi! | Antwort auf „In bocca al lupo“ (danke!)
fc5a5f4b-3179-5df8-95fb-d0628afb44b5 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Cin cin! | Prost!
7485c973-86a8-59d0-8fc0-ebe6a0c9dd6d | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Non vedo l'ora! | Ich kann es kaum erwarten!
69a8cd59-14ab-5638-a00d-764defb8aaae | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Che strano! | Wie seltsam!
5eb605f4-7235-57a8-8f7c-4a33a3437025 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Non ci credo! | Das glaube ich nicht!
b2100aca-b0ba-5c5b-b4d7-81fb6280e80c | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | va bene | in Ordnung
7d76265e-c445-5f9b-bec4-e19697fabcb0 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Sì, certo! | Ja, klar!
1b94691e-3a92-5dcf-b389-8c8620fb2543 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Va bene, d'accordo. | Gut, einverstanden.
405c4115-ca35-5319-bc90-7b51365958c8 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Purtroppo no. | Leider nicht.
de1a9ee2-00c4-557c-ab7e-8d8612b6aa5f | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Avete tempo domani? | Habt ihr morgen Zeit?
55de3926-bfc9-5074-9793-66ae618fd07a | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Non ho tempo. | Ich habe keine Zeit.
bafeb04b-c746-563b-9f9e-4d114879af2e | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Hai tempo oggi? | Hast du heute Zeit?
cc3e11db-4fda-5469-afb7-b28663732271 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Ha ragione. | Sie haben recht.
d2f80b43-c453-5889-b6d9-7331661b77de | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Hai ragione. | Du hast recht.
2fa6654b-3e8e-54a9-b8f4-159ebbf475d5 | 94762c7f-e4cc-512e-8427-1f208cd0b5c4 | A1 | P | Ho fretta. | Ich habe es eilig.

# 🔢 Zahlen – Wörter (68)
dcab3643-ae0e-5baf-aff4-a4776465b70d | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | trentadue | zweiunddreißig
481d2c19-1fee-5045-b40b-873ef586e0a1 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sessantacinque | fünfundsechzig
aaa2d8a4-7115-5767-aebc-07d9526874a1 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | novantanove | neunundneunzig
5d89aba6-a4eb-5499-b548-b8f770027f7f | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | zero | null
71af0a47-791b-5fa6-92f2-d179bfd0b146 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | uno | eins
3c854282-0bc1-5ad1-ac3b-12f3ca3338ae | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | due | zwei
afe48865-3bce-5fcc-b8ba-19b80113f805 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | tre | drei
182fe146-db02-5fc6-8dd6-c5e8d1c80fc1 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quattro | vier
9226a7e0-6144-5a4d-85e5-9da1647c0ad8 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | cinque | fünf
df7ee3f2-2ad5-5bfa-989d-74d4f3e46228 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sei | sechs
d409f43f-54de-51e9-8170-f1fb5bb9546c | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sette | sieben
42c3ac09-08ee-5d6c-9dd8-d43447f62606 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | otto | acht
3f68804c-3e5a-5f12-9114-888fe9acf1ad | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | nove | neun
50049dc1-8332-5e16-89bf-c3054f5e6c13 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | dieci | zehn
01801b11-66ca-5123-8055-5a604b944cac | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | undici | elf
e25e246e-60bb-55d4-9105-1a4417f6a887 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | dodici | zwölf
c107a89b-df6b-5c2e-b691-85c81b8ca772 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | tredici | dreizehn
322e6e0e-df42-5db4-9a06-120788fd79c6 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quattordici | vierzehn
09aeaf2e-241f-544e-a328-42095e8b0d6c | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quindici | fünfzehn
b5dea62d-4c5b-5c91-bb7c-82d6624439b8 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sedici | sechzehn
2f698240-278e-508e-ba4a-36a055e63f0b | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | diciassette | siebzehn
28c5eabf-5406-5e9b-bae9-a3418dd74392 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | diciotto | achtzehn
93328ae9-fefc-58f8-b686-f2a0d5701231 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | diciannove | neunzehn
12edd0ff-5a18-5948-bd66-2d399925d0c7 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | venti | zwanzig
209ebd4d-0e1f-5b72-a331-120421bed472 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | ventuno | einundzwanzig
f505bad7-cc88-5c07-8389-4285b990793f | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | trenta | dreißig
0ff3d18d-c995-53e9-b162-940c31673b54 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quaranta | vierzig
9f48548d-a316-574b-bb83-f6564a8d3c05 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | cinquanta | fünfzig
78d8d074-874f-561f-abcb-47feaf5feb85 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sessanta | sechzig
bcabb69b-4488-53db-bd5f-1fe492d6d13d | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | settanta | siebzig
fd639685-a811-5565-9ecf-477d0914c929 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | ottanta | achtzig
439ed212-f80c-5a42-b2e6-06ed42a33afc | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | novanta | neunzig
6286c398-50b6-5b5d-b7db-9a5c65e19a00 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | cento | hundert
433f7d0c-61d3-572d-b40c-c101b66e8dd8 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | mille | tausend
df5b6968-203f-5a2d-919c-de9bcbf98fda | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | primo | erster
d10cc2da-93a5-51bf-94e5-953bb0e71875 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | secondo | zweiter
dd08ee54-ce18-593c-9a25-f1426a44d146 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | terzo | dritter
1781268c-7845-566e-8e08-43899e9fb1fe | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | ventotto | achtundzwanzig
1ec48f3a-79b9-5995-a38f-575f851273d6 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | settantuno | einundsiebzig
d3a43068-94ce-50a7-80c5-ca4ba9f895b4 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | novantotto | achtundneunzig
bd7f870d-e5ee-5a66-9275-59453e0fe3d5 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | trentatré | dreiunddreißig
4f2ce3b5-5777-5d6b-9194-21c6d8c20377 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | duecento | zweihundert
d21f68a0-3174-5407-8078-0e1a01b8da4d | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | trecento | dreihundert
72e73752-aad7-586c-b4ff-edc6029aa2ea | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | cinquecento | fünfhundert
d3954411-e143-53a9-8024-577a2fb3a250 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | novecento | neunhundert
dd5b17ba-4a3c-5372-a807-3c49ae88e454 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | centouno | einhunderteins
f21dfef9-a88d-5750-a6c4-afacacd7421f | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | centotto | einhundertacht
4bd09b91-8df1-57f6-bd28-b8046c5fd37a | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | centottanta | einhundertachtzig
3d785ea1-0967-5e6d-9414-2aa36a5404f8 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | duecentocinquanta | zweihundertfünfzig
c58174ff-8beb-57b1-9772-53a240e439bb | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | duemila | zweitausend
a5aed070-43ee-5059-abe1-01da1ebfd6d3 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | tremila | dreitausend
e3fd0399-8d5d-5bb0-88d4-75be4d0f87aa | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | centomila | hunderttausend
94ad2bf9-cddb-561d-b950-47721a2e9cc6 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | un milione | eine Million
8913ccb8-6921-5f50-b65f-9da50f7addd3 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quarto | vierter
813c9fbd-8e4a-5811-ab09-54016baeb649 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quinto | fünfter
056279e0-2765-570d-976e-54dcaee7979c | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | sesto | sechster
c0fc2e48-c75a-5473-ab0a-2519827fcbe1 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | settimo | siebter
fdde41cc-bdba-575e-abd8-22d18946c517 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | ottavo | achter
4c727c1d-a99b-507e-87f7-7e576683f1db | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | nono | neunter
bf705046-02ae-5f45-b03b-55b7f7b24331 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | decimo | zehnter
69303507-209a-5269-93ca-1919832ef509 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | la virgola | das Komma (2,5 = due virgola cinque)
8ebbbc0f-cf52-5d1e-b1dd-e08c1940b5e2 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | per cento | Prozent
4d5b8f47-64c4-5ce3-a3c4-e87637d5cde9 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | diviso | geteilt durch
25b8f445-ee34-543b-9e6e-cc9e5173d03c | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | ventitré | dreiundzwanzig
cb271d0f-0df5-5b80-8edc-83a775dd95fa | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | quarantotto | achtundvierzig
8c22f6cc-07c2-5325-921a-ada351b37146 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | il numero | die Nummer, die Zahl
fff62c84-860f-5511-bc02-419aef6ed909 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | il numero di telefono | die Telefonnummer
2e28100d-645b-5177-ae73-2a097944cba7 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | W | l'indirizzo | die Adresse

# 🔢 Zahlen – Phrasen (10)
ab99821b-cca1-5841-938e-b525f360e0d3 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Qual è il tuo numero di telefono? | Was ist deine Telefonnummer?
ce283c2a-b953-53fa-9358-80ee0eb15c9e | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Il mio numero è tre tre otto, uno due tre, quattro cinque sei. | Meine Nummer ist 338 123 456.
b5176d3c-0259-522d-978e-0b6fc9548a6f | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Abito in via Roma, numero dodici. | Ich wohne in der Via Roma Nummer zwölf.
b436dd6e-c3fe-5da2-8c4f-849ee492b553 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Quanto fa venti più trenta? – Cinquanta. | Wie viel ist zwanzig plus dreißig? – Fünfzig.
2ec3a78b-0fcc-5267-876f-a932deae9a71 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Tre per quattro fa dodici. | Drei mal vier ist zwölf.
2761185b-ebc5-56c7-92d1-a0383941e174 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Dieci diviso due fa cinque. | Zehn geteilt durch zwei ist fünf.
18a7e945-99b8-5f37-ab38-2233332f4a93 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Venti meno otto fa dodici. | Zwanzig minus acht ist zwölf.
24197445-aed2-5303-9745-0e6fa24d7cbc | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Cento più cento fa duecento. | Hundert plus hundert ist zweihundert.
f65e8788-442f-5895-98ac-5283eaf083bb | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Siamo nel duemilaventisei. | Wir haben 2026.
d353e8ec-c5cd-5377-aa7f-759dc7edd386 | d0ea8285-6a14-56c3-a761-0409b07e68ed | A1 | P | Oggi è il primo maggio. | Heute ist der erste Mai.

# ⚖️ Mengen, Grad & Maße – Wörter (19)
ae7eb2e0-366c-5d78-a76a-8a022aab4982 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | molto | sehr / viel
6c4e180f-9f1b-5f3c-ac1f-b9e2dcec8c8e | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | poco | wenig
05c312cf-b815-5499-8e9b-4b889bea7155 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | meno | weniger
874650f8-ff04-5c66-a829-6ca4597b3bb6 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | tanto | viel, so viel
4d6bfc2a-89b8-5ab9-acb1-ba2fa9b18c81 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | di più | mehr
308eca3c-f2d8-506a-878e-72b3d173b604 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | di meno | weniger
a85dfafd-4f79-58c2-ba80-c2f68928d3a7 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | piuttosto | ziemlich, eher
57a311bc-5afa-5d41-b74d-33627b03beeb | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | il grammo | das Gramm
a371e6d5-5aa2-55b4-bb38-3eb735c1da28 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | l'etto | 100 Gramm
db5c9ece-1d51-5855-96b0-f496fdf513ee | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | il metro | der Meter
4248c19a-4114-5cb6-89fa-a87083189b85 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | il centimetro | der Zentimeter
2cede364-13d0-5480-86c5-566d6485161f | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | il chilometro | der Kilometer
b015e81f-c40f-5387-8573-fd687e9d1c0c | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | la metà | die Hälfte
c2582903-0d9d-5317-af6f-846238ed48af | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | il doppio | das Doppelte
d446895f-b8cb-5469-8c2a-7c500277b251 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | un quarto | ein Viertel
c9c4af68-fbd3-52c6-ae3e-0f6ac441fbd2 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | mezzo | halb
82b1e67a-f1f1-5ad8-9cc8-fbcdd75576e9 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | un po' | ein bisschen
9143dd97-21dd-50b5-bfd9-bb502af0e22f | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | quasi | fast
b60e0975-ea72-575e-b5ff-4585f04219a0 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | W | abbastanza | ziemlich; genug

# ⚖️ Mengen, Grad & Maße – Phrasen (18)
72e23e0e-3244-57ca-81bc-4bc3fc5ebdfd | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | È troppo! | Das ist zu viel!
c1371e3b-3cfd-5132-9d3a-5d44a2c0f552 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Ancora un po', per favore. | Noch ein bisschen, bitte.
e86ffe69-a272-5b21-af04-9c9782e86a58 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Tutto qui. | Das ist alles.
324673cf-f9d6-53ae-8258-b53a0130b115 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Niente di speciale. | Nichts Besonderes.
251c7c99-eeeb-56e3-9961-4695321e65c5 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Vorrei cinquecento grammi di prosciutto. | Ich hätte gern 500 Gramm Schinken.
0131f9f9-5e8e-52c8-a2d9-6d32f0490c86 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Due litri d'acqua, per favore. | Zwei Liter Wasser, bitte.
78711725-84ae-5553-9327-f9d27fcea572 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Mezzo litro di vino, per favore. | Einen halben Liter Wein, bitte.
f1dc1b16-7513-52c4-8f9c-48bb39d55d41 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Sono alto un metro e ottanta. | Ich bin 1,80 m groß.
45a9e63d-4d7b-57dd-ae36-5ddcf212c087 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | La strada è lunga tre chilometri. | Die Straße ist drei Kilometer lang.
c430e65d-b845-5540-8f22-6b3f31cfc408 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Prendo la metà. | Ich nehme die Hälfte.
8503ce6b-8169-591a-b323-e95edb3eb764 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Vorrei il doppio. | Ich hätte gern das Doppelte.
4619f2d7-a576-54b0-8287-efc7b42a508e | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | È troppo piccolo. | Es ist zu klein.
b294db1a-4110-5e47-832c-472babc017ea | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Non è abbastanza grande. | Es ist nicht groß genug.
21fbbbba-f2e8-5c5d-acbb-5426635e593b | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | È piuttosto caro. | Es ist ziemlich teuer.
7bd4c848-c809-577d-a0dc-26fe91e8c8e2 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | È abbastanza importante. | Es ist ziemlich wichtig.
399523e8-b389-51f4-a44c-8b98bd5ad7d4 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Questo è molto più grande. | Das ist viel größer.
be9deddb-93ef-5a87-9561-5723a545ee39 | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | Ho molto meno tempo. | Ich habe viel weniger Zeit.
39a2ef14-1c36-5e47-a278-ebb0f2639bff | cb9d6c1e-4a73-5499-95c9-ba58c288f523 | A1 | P | C'è poco latte. | Es ist wenig Milch da.

# ❓ Fragewörter & Verbindungswörter – Wörter (24)
e6f5c0a2-7754-5126-8045-560fd0aa92dd | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | e | und
4beb400a-0c15-5102-b781-140185ee4f89 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | o | oder
eff10740-86e0-59a2-9c8f-3464636579b8 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | ma | aber
1854d90f-e17c-5b1a-8037-b45d87c84374 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | perché | weil (Begründung)
0a6c5dbd-04a9-518a-b345-b8c04403e29b | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | anche | auch
befcb18e-80fe-5ca7-a7e3-948e0ecf509f | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | allora | also, dann
d0deded9-79cd-5057-aa89-9fc6ba7a6bff | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | però | aber, jedoch
ccbc478d-93b2-5622-9dbd-be5d10226e20 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quindi | deshalb, also
71cec53a-c7e5-5ee8-ad3f-e64e839d5b0c | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | se | wenn, falls
18587c81-2a1e-55a4-946e-2ed918f6973d | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | né … né | weder … noch
0a794010-5ce6-57bc-9817-d84f38562dc9 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | con | mit
f10b1c49-6bb5-56aa-bd25-7d68e4187749 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | senza | ohne
6798f84b-6eaa-5e37-bd14-042b0403de1b | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | chi | wer
d01e0a6d-105c-5a20-ade0-50cd60fc1ae1 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | che cosa | was
fa00b196-0c54-5a49-8e45-32ab44d8b242 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | dove | wo
36ef381f-4633-5f60-a059-fc647081ebc7 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | da dove | woher
1e3dde60-1dd8-5b77-8f1a-78d85be21b82 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quando | wann
300e30e1-e274-5d12-a792-32b589ea20a0 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | come | wie
dacc23b2-603d-5c47-b29b-c434e47ada37 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quanto | wie viel
9d849a5e-264d-5aaf-a500-add9233310b3 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quanti | wie viele
c2e30428-a342-56a7-a092-6a4aeb9166d5 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quanta | wie viel (vor weiblichen Wörtern: Quanta acqua?)
e887661d-0dd6-52fa-bec6-a91551136fb1 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quante | wie viele (vor weiblichen Wörtern: Quante persone?)
87121c93-926a-5e39-bd96-6c28313e9b2b | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | quale | welcher / welche
cd8704ca-c458-56d3-9231-596e8c8ea234 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | W | perché | warum

# ❓ Fragewörter & Verbindungswörter – Phrasen (10)
9b50a953-a271-57f5-b871-17e3a6dcccd8 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | e poi | und dann
d0a4c9e0-c5a6-50c7-b862-340394abf4c2 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Perché no? | Warum nicht?
680845d7-b099-53c6-961f-e351883fae44 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Se vuoi … | Wenn du willst …
01083e1d-0341-5e2c-920d-fc5725a2b616 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Allora, andiamo? | Also, gehen wir?
9033f74a-d76b-515c-8bed-50a9cd38aa3b | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Sono stanco, quindi resto a casa. | Ich bin müde, deshalb bleibe ich zu Hause.
67692e9a-9e47-53e6-b38f-2b46c5d4fba6 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Mi piace, però è caro. | Es gefällt mir, aber es ist teuer.
d45b56a7-cf4e-5781-af7c-38866d0eb3a1 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Prima mangiamo, e poi andiamo al cinema. | Zuerst essen wir, und dann gehen wir ins Kino.
cc19881b-2001-5e00-be9a-3ef05109154b | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Non bevo né caffè né tè. | Ich trinke weder Kaffee noch Tee.
4ab1bbb4-ab11-5256-abdf-dee273a97522 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | Vengo anch'io. | Ich komme auch mit.
df9ef8a0-02a6-5f53-aaa2-3a2605e61bd4 | d0807af9-a73e-59d4-bcaf-f5ed57aa8a91 | A1 | P | a che ora | um wie viel Uhr

# ☕ Im Café & Restaurant – Wörter (48)
9e3368ee-3d7c-5db3-9a7a-334ea6f56c1a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il ristorante | das Restaurant
b5a89c23-34cb-5557-96ad-b9a981a83398 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il bar | die Bar / das Café
e457e48b-2af9-58f9-83f6-0c21b3912aac | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il cameriere | der Kellner
dba6afc2-24be-54ee-880d-b4d2af4e631a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il menù | die Speisekarte
3ed0e4a8-c053-562f-8208-57326bffe47c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il tavolo | der Tisch
e8e222c0-4879-5e6a-bdc5-c3fb1bcb9964 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la sedia | der Stuhl
03202121-6780-5bd1-944c-65262f5e87b5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il conto | die Rechnung
10e8127e-0ad6-5d1f-b417-1ad2366a45bf | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la mancia | das Trinkgeld
d00cae24-f131-5c92-87b4-605358c2dd0b | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il piatto | der Teller / das Gericht
90558ec3-7b05-52a9-9e8f-36117b21a8dd | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il coltello | das Messer
10ebc830-1609-5c8e-b161-803887cc09c5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la forchetta | die Gabel
a32e7b35-d4f3-57b2-9f77-84db1793886a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il cucchiaio | der Löffel
94c7d0ca-2313-5580-bd6b-66d5f2a1bbd5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il tovagliolo | die Serviette
f44530a8-c284-5b04-9182-2e7393cf9b20 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | l'antipasto | die Vorspeise
63a85ab5-ce20-5e3d-a392-40ef82a70ed7 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il primo | der erste Gang
974a0faf-fdcb-52ac-b369-01e7321f3ce2 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il secondo | der Hauptgang
86f5d6b0-f53d-51cc-8de9-70c7782bbb7d | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il contorno | die Beilage
771f9d82-cbb9-52c4-9c3e-d5492ab29346 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la prenotazione | die Reservierung
7dc7da87-c7fc-50df-95f1-339dbc7b22f1 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la cassa | die Kasse
1602697e-15da-58cf-8b79-0af9a81f6196 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il coperto | das Gedeck (Brot und Gedeck auf der Rechnung)
47b72fd4-2996-528a-a629-c9f87d79a6b3 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | antico | alt (bei Dingen und Gebäuden; weiblich: antica)
ddf7ea36-3578-5f62-ad92-18bdb862ea77 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | qualcosa | etwas
6e3b67f7-ed8c-5276-841a-e87b6ab16c00 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | altro | andere; noch etwas
ae184076-b4c5-5fc4-a37e-3bfee7323034 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | stesso | gleich, derselbe
1f7b430d-4018-5b01-8312-8bacde5900a5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | ancora | noch; wieder
b54c24c3-ebbe-5c50-9481-2a4cc65bdd9a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | fuori | draußen
16876814-e2ee-51d1-9278-a2dfefe5f981 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | ecco | hier ist, da ist
830b5837-45b1-54af-a909-b7e8c789cb27 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | così | so
9a243e96-23ec-5a01-aa86-0a55b7e9c6cb | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | separatamente | getrennt
cb2b62f4-afbb-5186-85a1-5684a2ffccd0 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | basta | genug, es reicht
ede77e53-7f21-517f-9030-cca2c225a692 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | vorrei | ich hätte gern, ich möchte (von volere)
a1f63e74-2a49-5bad-9881-1b39556828f5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | l'appetito | der Appetit
19065cf3-d1af-5333-a1e1-16d54bbc3a82 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | l'attenzione | die Aufmerksamkeit; Achtung!
625c523e-df1b-59a6-b2d6-e726ba69cbbc | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la fame | der Hunger
dd05f559-f709-5613-9d46-97bfafd277d4 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la persona | die Person
68a12dbe-04af-5645-bedc-4c2a1e98eaa2 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il sangue | das Blut
7f5b2d1c-6bf7-588f-b269-841af0f8b389 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il servizio | die Bedienung, der Service
9f0f77ce-b9e7-5058-984a-819232f6d572 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | la specialità | die Spezialität
ebf9fa0f-0a26-5460-a035-360939e026dc | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | delizioso | köstlich
f32a846d-3a7d-5b23-ab8e-2224fd3edf1f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | libero | frei
502ea707-80e3-5275-aea7-2d9d0e720d3d | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | pieno | voll; satt
4d2a18a4-a79f-54c5-97cb-f4d0cbad9d95 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | vegetariano | vegetarisch
7ebd3e6c-d5d9-5dbc-a359-d88f6e42e7a5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | consigliare | empfehlen
ee69b06e-b1c4-5db2-8817-89cca308743d | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | ordinare | bestellen
7ca205b4-44fb-53f2-8853-06ed0b20f604 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | prenotare | reservieren
165d0d3c-1045-5f25-8573-0ddadba52321 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | desiderare | wünschen
c05470ea-38ca-556e-8c7b-1664994f204a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | il pasto | die Mahlzeit
f8d58004-b380-5998-b968-fb349fd8d628 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | W | sedersi | sich setzen

# ☕ Im Café & Restaurant – Phrasen (84)
9d691dc5-4da1-55ef-b73d-4c57e9641dae | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | al banco | an der Theke
813a0453-81b3-5db1-a456-c640fe8dc61c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | al tavolo | am Tisch
c1a92af2-6e5d-55a1-b1ee-da5ef663aa3e | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un tavolo per due, per favore. | Einen Tisch für zwei, bitte.
2798da11-3448-5d8f-93b1-dea7d8bacba2 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Ho una prenotazione. | Ich habe eine Reservierung.
0154e173-8842-5139-bfbc-819335efe5fc | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Il menù, per favore. | Die Speisekarte, bitte.
1655e110-5412-5acf-b196-1e3d7ef60b15 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Che cosa ci consiglia? | Was empfehlen Sie uns?
a4b1a33e-cd2d-5df1-9432-b2b9e00435b3 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Che cosa mi consiglia? | Was empfehlen Sie mir?
e056e4a2-3055-5c84-82a2-2a2b49c2e230 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Qual è la specialità della casa? | Was ist die Spezialität des Hauses?
9a0dcc0b-a09e-557c-afe8-8deafec9562f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Vorrei una pizza margherita. | Ich hätte gern eine Pizza Margherita.
0ef1b145-df26-5e0f-b31f-1c7e2102fd7a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per me una pasta, per favore. | Für mich bitte Nudeln.
4ab25927-c9e3-5995-ab6d-89873cb7f178 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un bicchiere di vino rosso. | Ein Glas Rotwein.
55e1a0a5-1654-56df-bf27-637c3c3d4280 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Una bottiglia d'acqua naturale. | Eine Flasche stilles Wasser.
31a97316-c4ee-5140-83b9-cc761458eae6 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un caffè, per favore. | Einen Espresso, bitte.
838adff2-f472-5be7-b5eb-d150432b0d50 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | È delizioso! | Das ist köstlich!
f1947523-a458-5e70-b2a6-245d95b6038c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Il conto, per favore. | Die Rechnung, bitte.
8c57ee2e-907d-5ec2-bb17-747dfa168668 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Posso pagare con la carta? | Kann ich mit Karte zahlen?
844237f9-8dc9-5522-9af9-91371fe8a2c6 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Sono vegetariano. | Ich bin Vegetarier.
e42405c6-c161-5ef9-b1a1-0c79ee782796 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Dov'è il bagno? | Wo ist die Toilette?
68307dee-ab68-5298-a028-f9c9c59c7ff7 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Dove sono i bagni? | Wo sind die Toiletten?
9d21ced6-86ed-59d4-8bbb-77d67aaeccb9 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Vorrei un cappuccino e un cornetto. | Ich hätte gern einen Cappuccino und ein Hörnchen.
daaa6cc0-43ce-5a05-b147-d687f90e1331 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un'acqua naturale, per favore. | Ein stilles Wasser, bitte.
0a1e935e-b7fa-50d6-b3a3-8bf2848dcebc | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Prendo un tè al limone. | Ich nehme einen Zitronentee.
67c55eb1-f58e-5cfe-a7a4-c1c52c43a534 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Quant'è? | Was macht das?
c5c2bebc-225d-5bc1-a333-2245e6812fba | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Pago alla cassa. | Ich zahle an der Kasse.
d78949b5-9c31-5c87-b7e5-d1ef9b4e46c1 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Senza zucchero, grazie. | Ohne Zucker, danke.
e2a32b24-f664-5588-8054-40e9f1036cf7 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Ecco a Lei! | Bitte schön (für Sie)!
21d648f7-db4f-577f-8d14-b50b3049ac4c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Al banco o al tavolo? | An der Theke oder am Tisch?
8e2fdecb-8401-5e56-9bce-150ae825b77c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per me una spremuta d'arancia. | Für mich einen frisch gepressten Orangensaft.
ad5f102f-a863-541c-8c17-7104f0f40ad7 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Cosa prende? | Was nehmen Sie?
781d9e81-15ad-5211-8bb6-7e79531bdf67 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Vuole qualcosa da bere? | Möchten Sie etwas zu trinken?
0185f597-65c2-50d1-98c7-54a7cd1ad1ab | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Cosa prendi da bere? | Was nimmst du zu trinken?
5d3fb73f-ee5b-568e-9627-0d772de578ad | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un caffè macchiato, per favore. | Einen Espresso mit Milchschaum, bitte.
ba7f172e-1235-54af-96af-04f7e9451515 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un decaffeinato, grazie. | Einen koffeinfreien Kaffee, danke.
51fa557a-4778-555c-8ccd-875b78df080f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Anche per me. | Für mich auch.
c6133a08-414a-593d-809b-b9483416cf0c | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Lo stesso, per favore. | Das Gleiche, bitte.
2c07eabb-9e77-5d28-b864-bb338a87e12f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per me niente, grazie. | Für mich nichts, danke.
9c0a2b0e-0a3c-5078-aeb3-a9bdd6cd9024 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Vorrei un panino al prosciutto. | Ich hätte gern ein Schinkenbrötchen.
547f01d1-5fe0-5a9e-bc1c-eb70e88e6531 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Avete qualcosa da mangiare? | Haben Sie etwas zu essen?
3c12a281-2176-5e58-9680-f01884dd08c6 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Che cosa avete? | Was haben Sie da?
2fe7cd53-973b-5e4e-873c-65e0d4692df1 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Con ghiaccio? | Mit Eis?
8d38472d-c1be-5ec3-8869-fdd5654f22ec | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Senza ghiaccio, per favore. | Ohne Eis, bitte.
a8a742ac-a2c3-557d-8720-6a88980f3a22 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un bicchiere d'acqua, per favore. | Ein Glas Wasser, bitte.
0df33c56-a3e4-5f45-8789-fe0eb906dd20 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Posso sedermi qui? | Kann ich mich hier hinsetzen?
bd46430d-f8ff-5b6e-9970-99e7e95194da | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | È libero questo tavolo? | Ist dieser Tisch frei?
f484aa43-7ab9-5886-b783-3c4ce9f21a88 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Basta così, grazie. | Das ist alles, danke.
2eb913e0-8bc3-5ac9-94a7-b5c75d109b32 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Quanto le devo? | Was schulde ich Ihnen?
f757630e-274d-5d83-b108-9581678dfdcb | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Tenga il resto. | Behalten Sie den Rest.
c8515085-c34d-5081-bccf-54098071d186 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un altro caffè, per favore. | Noch einen Kaffee, bitte.
fb4e741c-8778-544f-927e-127098447d87 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Prendiamo due cappuccini. | Wir nehmen zwei Cappuccini.
9d0703f9-6c0e-57ef-879c-8b2b6d7ecf37 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Attenzione, è caldo! | Vorsicht, das ist heiß!
95bdb018-9b5c-5587-b2f4-08c1bc36f9b4 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Prego, accomodati. | Bitte, nimm Platz.
a72dd304-752b-5e86-ba9c-4330546a28df | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Siediti! | Setz dich!
f0adf90b-c399-569b-9a71-65a486fe8ad4 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Che cosa mi consigli? | Was empfiehlst du mir?
ef728995-f2a2-5bfe-b21a-c613c4f11e33 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Ti consiglio la pasta. | Ich empfehle dir die Pasta.
c451cc8f-21eb-55db-857b-57b3a241e140 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Prego, si accomodi. | Bitte, nehmen Sie Platz.
cad9c6b0-d156-52eb-8043-e1d0068ab006 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Abbiamo prenotato un tavolo per due persone. | Wir haben einen Tisch für zwei Personen reserviert.
8c2b8b05-a85d-562b-843d-6584cb6a5141 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Sì, a nome Rossi. Per le otto. | Ja, auf den Namen Rossi. Für acht Uhr.
20698031-f5f4-5354-9cfe-5b8bffb07803 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Sì, a nome Rossi. | Ja, auf den Namen Rossi.
65b7d320-074b-5625-9bed-dfb09f8a51e7 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per le otto. | Für acht Uhr.
c5d8b2a9-1250-597f-8482-efe20c0e8546 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Buon appetito! | Guten Appetit!
f8c6d744-160b-5423-b27a-67728aeccb0a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Grazie, altrettanto. | Danke, gleichfalls.
09111f0e-cfe9-5c57-b55a-d138f647b9b5 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Salute! | Prost! / Gesundheit!
7688ba0c-8122-587b-8130-32609fc75f47 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Avete un tavolo libero? | Haben Sie einen Tisch frei?
97f71800-a671-5cab-aab8-1e064d2767ec | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Possiamo sederci fuori? | Können wir draußen sitzen?
290ea3a5-b1c1-5c09-abad-d061fb45a022 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Siete pronti per ordinare? | Möchten Sie bestellen?
569d7d53-13c8-5a29-a056-1eec1efae45f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Non ancora, un momento. | Noch nicht, einen Moment.
c70fae78-a784-5648-94f2-b44d56d3341a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Da bere? | Zu trinken?
ef63631a-3202-5ed4-b931-08b1adeea679 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Desidera qualcosa da bere? | Möchten Sie etwas trinken?
fa47bbdf-41bc-583c-a139-851889cdc426 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Mezzo litro di vino della casa. | Einen halben Liter Hauswein.
1eac469b-7b14-594a-88c5-6f0fa18cf73d | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Che cos'è questo? | Was ist das?
b8178979-3bc4-5b11-921b-13af75c0dd23 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Senza carne, per favore. | Ohne Fleisch, bitte.
fb022f33-6642-5489-86f8-fee343402bed | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | La bistecca al sangue, per favore. | Das Steak blutig, bitte.
61a5b320-7649-5e10-91fe-db78605cfa8e | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Ancora un po' di pane, per favore. | Noch etwas Brot, bitte.
c2cfd003-f537-55cb-a878-95f2766bbae4 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Era tutto buonissimo, grazie. | Es war alles köstlich, danke.
11c1beb3-fc01-5ee2-8a92-86de7c4917a6 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Basta, sono pieno. | Danke, ich bin satt.
f9c99f93-cb5c-50fe-87f1-07fffee3c706 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Il servizio è incluso? | Ist die Bedienung inbegriffen?
b7b32ea6-da86-536f-9807-6e905b5d3029 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Possiamo pagare separatamente? | Können wir getrennt zahlen?
4a4e209a-b3bd-5065-90eb-27cccd568053 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Offro io! | Ich lade ein!
9d20c8ad-c279-577e-a0d5-59dbd4af11a9 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per primo prendo gli spaghetti. | Als ersten Gang nehme ich Spaghetti.
236d31c5-1657-5ae1-b810-fb2afd672916 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Per secondo vorrei il pollo. | Als Hauptgang hätte ich gern das Hähnchen.
612c5313-2e85-56db-b347-1525f925e7bb | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Come dolce, un tiramisù. | Als Nachtisch ein Tiramisu.
552c0596-33ed-52fe-a34d-68580e940e7f | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Siamo in quattro. | Wir sind zu viert.
5939061d-6a34-5e8d-b80b-c15c2b3e27a8 | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Un tavolo per quattro, per favore. | Einen Tisch für vier, bitte.
8832906c-e6c1-50d3-a320-e9d7760bf40a | 0566f9b3-5638-5395-b69b-98f585d161b1 | A1 | P | Quante persone? | Wie viele Personen?

# 🥖 Grundnahrungsmittel – Wörter (27)
c33d903b-9806-55dd-b876-0125c2a7ee13 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il pane | das Brot
6891378c-ece1-590e-b5fa-8a72a7b9af81 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la pasta | die Nudeln
0cc98429-2962-512a-8387-c149caf9ffdb | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il riso | der Reis
2cd59092-1679-5f64-b32d-9e8676633c8c | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la carne | das Fleisch
40e81760-3e2f-5ade-8150-92c2cd680f6d | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il pesce | der Fisch
fb7bb601-4c40-5ae4-9773-3cfc2cfb5951 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il pollo | das Hähnchen
a4a92d24-9ad4-59d8-8a75-d0237f804dbf | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il prosciutto | der Schinken
27356f0b-05f0-5148-b857-90fc84a9beb1 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il formaggio | der Käse
64841cc0-3605-5988-848a-0014e13d11e4 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | l'uovo | das Ei
c38789a7-949a-5764-8bd8-c8f4d0f27a9a | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | le uova | die Eier
ddd7d98c-05c4-52a4-b731-dcd771519b7d | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la verdura | das Gemüse
2155b4c2-e400-5cc8-ab57-b5d556ff688e | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la frutta | das Obst
e0592ee0-dcbe-5ab7-b4fe-de345b4b9e6f | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la mela | der Apfel
0b797f0a-b752-5861-964a-de8fa266785a | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la pera | die Birne
2fc2bc3b-4b3f-5154-be98-a72aa4a5402d | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la banana | die Banane
5be71a1d-8264-5f39-afe0-47ee5561254c | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | l'arancia | die Orange
53aa9ac2-1881-5357-9c85-6976632e88d3 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il pomodoro | die Tomate
bee491ba-57b7-5249-8ba1-951f2e32d843 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la patata | die Kartoffel
be49cb57-8ffc-5490-99fd-de35e3447e73 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | l'insalata | der Salat
7cfc8937-f46f-5aea-9ee8-9735f222a489 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | la cipolla | die Zwiebel
85b708ff-2840-5a84-b83e-282bd644fe83 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | l'aglio | der Knoblauch
6826da3f-f21a-5e8c-b781-3488599eadce | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il burro | die Butter
bd4be174-36b1-5f95-9a37-edfbd70480fb | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | l'olio | das Öl
99739d71-9da9-55bd-9ce9-27e91704ee51 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il sale | das Salz
f5825ee8-bee2-5223-a92b-3e7ffc18219d | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il pepe | der Pfeffer
af323d5f-0fbb-5c8b-a564-0d1353f8ccbf | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | lo zucchero | der Zucker
1f3fe308-e06e-5436-a32b-a1423ada47c7 | 53e71eba-66d9-5d4f-8d97-52cdc084b050 | A1 | W | il limone | die Zitrone

# 🍎 Essen & Trinken – Wörter (47)
cd776662-497c-55d1-a552-138dbb17ad71 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la pizza | die Pizza
87567373-341e-5189-b146-b7ab25141678 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il dolce | die Süßspeise / der Nachtisch
55e61393-7c1f-507f-a10b-19e92aaaa833 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il gelato | das Eis
ec64acd0-3733-58af-8563-fb74e22824bb | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la torta | der Kuchen
b15bfc45-9710-5e97-8fbc-b28433c343a3 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la colazione | das Frühstück
c4ab8535-a068-536f-834f-03783fe160ef | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il pranzo | das Mittagessen
d1ad5b07-610e-56a2-afec-91b4915fb28c | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la cena | das Abendessen
2d0c83d0-38ff-525b-8877-96d027c234b9 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la zuppa | die Suppe
19dcab2d-bd4b-5e32-9ead-d798dc606009 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il cornetto | das Hörnchen (Croissant)
63d46392-fec3-5eb8-85c3-958910f5cf96 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il panino | das belegte Brötchen
e2c15501-84b4-5d8d-9803-f789abdec586 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il tramezzino | das (dreieckige) Sandwich
9401e0de-f5a5-5461-830e-4425fef7c1fe | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la brioche | das süße Hörnchen
3d74f841-da97-5a19-b571-101d851b8ad0 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la bistecca | das Steak
5c148dc9-50d8-5fdd-9148-0b65285e6c97 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il risotto | das Risotto
1b6aa091-f2be-546b-88c2-7fafaf830200 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la marmellata | die Marmelade
1e202354-3bba-58e9-b202-832275b7360d | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | gli spaghetti | die Spaghetti
ed39f0af-8a8a-522e-8c89-ced6bd02c817 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il tiramisù | das Tiramisu
be4db43b-1fe9-52df-a3c9-8b0d169e6943 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il piatto preferito | das Lieblingsgericht
b5c7b571-3463-5625-adc1-2dfe12158978 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | fresco | frisch
9cec295f-ce25-5a50-8403-64e7ffbe484d | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | crudo | roh
91f9fd1c-e9b6-5aaa-af1a-eeabda2baa3f | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | cotto | gekocht
fb5e2134-4709-51e1-a8da-cc0ece8164b3 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | piccante | scharf
60ef6f6a-9192-5134-a8e7-8db531178f1f | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | buonissimo | sehr gut, köstlich
39fb9396-6f1a-5d9f-b3e4-4e09e5571f1f | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | l'acqua | das Wasser
6c7cfe98-7e46-5770-9858-ddb91aae80ce | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | l'acqua frizzante | das Sprudelwasser
8b4d7804-7e77-5a14-8205-bde9860cd212 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | l'acqua naturale | das stille Wasser
efa5cc2b-2628-5641-8894-e1c05d2e5f44 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il caffè | der Kaffee
cab42c81-0dd0-5b58-b8f7-090218185509 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il cappuccino | der Cappuccino
c2d9e99e-6e9f-5cb1-8d2a-2ba9776d5af9 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il tè | der Tee
0cb15742-4cd6-552e-ad9f-ac9bff75e963 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il latte | die Milch
9de5f148-d9fd-58a1-ae43-f25b01888f66 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il succo | der Saft
e77026ad-0f49-5e4f-85e2-2b19d25a6d74 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il vino | der Wein
3522a978-cb02-5eea-b505-44cdd9da903d | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il vino rosso | der Rotwein
d23ab729-f128-5bb2-9500-e7b026ca2589 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il vino bianco | der Weißwein
094e1601-4a6e-5fb6-be9c-a1bb5176b15b | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la birra | das Bier
91dc275f-8f7e-5384-80bc-fa0947a684a3 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il bicchiere | das Glas
2837288e-b593-5598-b501-3f1f905dccb4 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la bottiglia | die Flasche
d25d7c11-dadc-5aea-b5ad-698e4e90639d | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la tazza | die Tasse
d678a7bb-e3ed-53b6-9ff5-d5fa76038f92 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la spremuta | der frisch gepresste Saft
626686b5-e3a6-561c-a463-13a83e9083fd | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | l'aranciata | die Orangenlimonade
89268352-8ad5-5d80-a391-133cea6eb5dc | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il caffè macchiato | der Espresso mit etwas Milchschaum
f4c4c708-21b2-5a3a-a5c8-248a4f2b3f95 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il decaffeinato | der koffeinfreie Kaffee
54208bf1-d849-5855-bacf-bde0757aebb5 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il ghiaccio | das Eis (Eiswürfel)
d2640f06-6cf1-5191-8a75-d1b7ac9dcf95 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il vino della casa | der Hauswein
644ad27b-bf8b-5716-b430-b136515dfd4b | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | la lasagna | die Lasagne
a6b1e235-1d51-420b-afcc-b21509019c01 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | l'aceto | der Essig
b5e949f2-0292-4987-940f-781c7e905051 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | W | il cibo | das Essen, die Nahrung

# 🍎 Essen & Trinken – Phrasen (15)
46f33b71-a492-569e-b7b8-878c220bcbcf | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Mi piace molto la pasta. | Ich mag Nudeln sehr.
16d5b578-31cc-5ebe-9aad-34c13324326f | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Mi piacciono gli spaghetti al pomodoro. | Ich mag Spaghetti mit Tomatensoße.
b0a976c4-ac8e-512f-90ef-36321620a482 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Non mi piace il pesce. | Ich mag keinen Fisch.
8805aa4d-48dd-5c09-85dc-28e9de7cf9a7 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Ti piace il vino rosso? | Magst du Rotwein?
6e1cfe85-cb04-54f3-8a83-de437a097a3b | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Le patate non mi piacciono. | Kartoffeln mag ich nicht.
378a685a-ac07-5a2d-a606-194ece64b390 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Il prosciutto crudo è buonissimo. | Der luftgetrocknete Schinken ist köstlich.
edb81d0b-6aab-58a4-953d-75fbd54d1cd4 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | La pizza è buonissima! | Die Pizza ist köstlich!
f476caaf-ee67-5fea-a031-c22904fbf467 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | È piccante? | Ist das scharf?
a69717fc-a29e-5c48-9bce-5c2478a5b759 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | È fresco il pesce? | Ist der Fisch frisch?
4cf81f6a-e688-5584-bc33-3d051302453f | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Qual è il tuo piatto preferito? | Was ist dein Lieblingsgericht?
640445b7-7441-5c9f-8752-14ce26763a8d | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Il mio piatto preferito è la lasagna. | Mein Lieblingsgericht ist Lasagne.
a1f2949c-9ea2-5a09-94ed-4652332a24b8 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | A colazione mangio pane e marmellata. | Zum Frühstück esse ich Brot mit Marmelade.
2ad63f9e-5b91-54fe-ba70-4453227a8a43 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Mi piace cucinare. | Ich koche gern.
7e975413-0cf2-526e-bcb5-cd57f13a8048 | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Mi piace mangiare al ristorante. | Ich esse gern im Restaurant.
96360c49-b15a-5024-b967-4eb6d1f1f1ee | 71404246-41e7-551b-8ace-28398f40db6a | A1 | P | Il caffè è buonissimo! | Der Kaffee ist super!

# 👪 Familie & Personen – Wörter (65)
15552ae9-faa1-5e70-bd54-509292393918 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | io | ich
6eb027da-aa49-5070-aab6-6af6db663ed2 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | tu | du
7b8c77f4-a84a-536a-b1c4-d0f1a29002f4 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | lui | er
8551d539-384c-54b1-a137-194165e2795d | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | lei | sie / Sie
5e368ed3-c4e3-5d07-afea-d8674fc21226 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | noi | wir
09485bf3-02d1-5e09-99c9-dc9952f53f4f | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | voi | ihr
8b1c069d-a73e-5243-a02b-17bc51000dcf | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | loro | sie (Mehrzahl)
6c7bad96-35ae-5345-84c1-1a311dc596c5 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | l'uomo | der Mann
7fd7839f-56c1-56c3-b2eb-8d1e466d5d0c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la donna | die Frau
a65ff9d9-7dca-5e17-be43-b437d5ded57c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il bambino | das Kind (Junge)
72d10264-f90b-5ca9-b1b6-22a2a2f8ead9 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la bambina | das Kind (Mädchen)
ea2bfd23-8554-564d-b90d-4514251f611b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il ragazzo | der Junge
744ef02e-3355-54a3-b2e1-6d79f958a483 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la ragazza | das Mädchen
9065bcce-cf1d-5f8f-9c79-56b10e834646 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la famiglia | die Familie
31a8efcc-0742-544c-83b3-b95034a668f4 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il padre | der Vater
f8e9711f-0224-56b1-a4bd-108d8b696cd8 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la madre | die Mutter
8a9b52bc-7de0-598c-ba6d-3394a9363480 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il figlio | der Sohn
0ad91d15-4e74-5a96-892d-3b7296a9c51c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la figlia | die Tochter
b186bf2c-1f59-5443-9fe0-9eb0d8f8924c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il fratello | der Bruder
d75824af-bb04-5aef-8057-186f855740ad | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la sorella | die Schwester
6cc66e4f-ec6e-5fb1-85a9-0d8ef9413d4d | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il marito | der Ehemann
5ca93954-2d01-5d8e-90e3-036661c04806 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la moglie | die Ehefrau
1b33082f-843d-52a4-a1e4-42286a89b9c9 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il nonno | der Großvater
b1991c7d-7f1d-5653-bcf1-99ce3ce01a9e | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la nonna | die Großmutter
44605c2e-e9a2-5e11-8748-85057b618188 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | lo zio | der Onkel
0c980e8c-0a28-530b-adc8-6d52ed89c009 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la zia | die Tante
15818ce8-f1b5-56aa-974b-aaf70a8c8fc6 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il cugino | der Cousin
36cab47e-02fe-5fbd-8941-45d840ad4362 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | l'amico | der Freund
b97c8dc5-18c6-5f5a-9ee3-9cf522337b80 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | l'amica | die Freundin
202c5014-82bc-5a50-97ea-8bd0eac246b0 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il signore | der Herr
8f8bc507-199c-5351-b4db-4ee72781d717 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la signora | die Dame / Frau
f8ea1e8f-9bd0-558f-8d29-d8e150020af4 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | i genitori | die Eltern
86f7a6ff-a6ed-554b-916d-a7d13162b05d | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la mamma | die Mama (mit Artikel: la mia mamma)
59c1b1f5-72f3-51d8-a1f6-df1fcd83bd73 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il papà | der Papa (mit Artikel: il mio papà)
e158b156-7627-533b-8e1e-f5f7dafe4f0c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la sorellina | die kleine Schwester (la mia sorellina)
7094615c-9ed7-5fd5-8d4d-527b2f4af248 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | già | schon
fb531bce-eeed-59a8-aa11-67b20a67c697 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il maschio | der Junge; männlich
c3473820-b493-5d82-aa64-b5f0ccf86e76 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la femmina | das Mädchen; weiblich
6be359f3-cc68-58da-8deb-026024a5c604 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | salutare | grüßen
bb7ff310-e0ca-5c46-87e0-351c1f561a40 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | un'amica | eine Freundin
690ab98a-c121-5b27-b48e-29d44c6a8920 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la nipote | die Enkelin / die Nichte
95a819f4-363d-52c5-8cc0-a14f39fcf14b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il fidanzato | der feste Freund / der Verlobte
6621b53d-fd4a-542d-b3f1-a4bfada3b1df | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la fidanzata | die feste Freundin / die Verlobte
0693c397-e523-5e53-97ec-8aad9b93ed1b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il compagno | der Partner (Lebensgefährte)
4c92570a-b364-5080-9a9e-2e5dcd45ad2c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la compagna | die Partnerin (Lebensgefährtin)
bcc1df2b-939d-5c09-abd5-699b86fb2c1c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | divorziato | geschieden
be54b527-c83f-5453-ac34-b72133358b3f | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | figlio unico | Einzelkind
48017d2f-37dd-5ab2-bfec-27136ff65f49 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | maggiore | älter (bei Geschwistern)
05af8169-199d-569b-ba4b-b2ac9e53c423 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | minore | jünger (bei Geschwistern)
157efd8c-7804-5c0f-bcb8-5b30e1a5221f | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | gentile | freundlich, nett
8730f797-c176-5e56-9454-e34c4ed10d36 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | carino | hübsch, nett
e3ffc88b-80fb-5992-91f7-10c9b9b8bae8 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | i figli | die Kinder (Söhne und Töchter)
d0f2226e-8aa1-5ec5-9d29-686b92776fc1 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il nipote | der Enkel / der Neffe
d62145ae-1e85-5725-9c21-8dfe3a4c3cf0 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | sposato | verheiratet
c06c6ddf-9f69-597d-8de8-fc612e345a52 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | simpatico | sympathisch
50e05d49-e473-5b17-879e-03cd3904e94e | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | alto | groß (Körpergröße)
9a753e27-6191-51f5-a3d7-81f57ff8d1b3 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | basso | klein (Körpergröße)
c3ad762d-2736-5cd4-a62a-b6b20d878702 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | biondo | blond
508d9342-9945-5308-b5f8-76a3e7f6ec62 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | i parenti | die Verwandten
4d618ad6-98a1-577b-af38-a83cf2b928e5 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il mio fratellino | mein kleiner Bruder
003684dc-2ffa-5837-87fb-c6939d05c849 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | la mia mamma | meine Mama
839d544d-975e-41cd-b49b-cfbb9b112745 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il dottore / la dottoressa | der Arzt / die Ärztin (auch als Titel)
63a5f3ba-49dc-42bb-b477-dddd209384e8 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | l'amore | die Liebe
5a9ebaf6-3091-430c-a87d-f4b746ac9c14 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il bacio | der Kuss
1c6bec8b-f019-4177-940d-18b02c7d188c | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | W | il saluto | der Gruß

# 👪 Familie & Personen – Phrasen (49)
2e2fd8bb-48d7-557c-a154-3cffbf5b6c60 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ho un'amica a Roma e un amico a Milano. | Ich habe eine Freundin in Rom und einen Freund in Mailand.
0146f3b9-aa1d-5733-a4e6-aeee80f13d91 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sei sposato? | Bist du verheiratet?
4da86b60-7f6a-5afb-8674-b328a56a6975 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sì, da trent'anni. | Ja, seit dreißig Jahren.
f3ed7626-e749-5c01-a47b-e2edecae17e2 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Hai figli? | Hast du Kinder?
a86dbae7-4400-5e42-bc48-e3a8026303cf | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Non ho figli. | Ich habe keine Kinder.
4a9eb419-7d06-5f15-a928-9a580aa776fe | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ho un figlio e una figlia. | Ich habe einen Sohn und eine Tochter.
c2bed10b-3ea1-5c8d-acec-2ac92fda961b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Quanti anni hanno i tuoi figli? | Wie alt sind deine Kinder?
4d442d5d-62b8-5f69-9b55-10dd40f1afba | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sono già grandi. | Sie sind schon erwachsen.
a29455a2-dbc8-5e99-952f-9c70fc1bfe46 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Hai fratelli o sorelle? | Hast du Geschwister?
97e553b9-f172-576f-95f7-99fee5efdd43 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ho un fratello e due sorelle. | Ich habe einen Bruder und zwei Schwestern.
803b7bac-9517-57a5-b44a-45e429257f0a | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sono figlio unico. | Ich bin Einzelkind.
5c8bf00a-66e0-5e96-8e97-1099f443472d | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mio fratello è più grande di me. | Mein Bruder ist älter als ich.
c1029f77-f0cc-51d9-8733-c4591461ce19 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mia sorella è più giovane. | Meine Schwester ist jünger.
4c64018b-96ab-5450-9937-abd45afbcc48 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mia figlia abita a Berlino. | Meine Tochter wohnt in Berlin.
1f30dd9d-79c0-570e-aa32-0580328f8f54 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ho tre nipoti. | Ich habe drei Enkel.
e274f4b2-f592-55f7-90ae-0b556ef57a4e | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Vivo da solo. | Ich lebe allein.
2158a5bf-04d8-5121-9e6b-55c90b56a51d | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Vivo con la mia compagna. | Ich lebe mit meiner Partnerin zusammen.
1f16be80-41a6-50fd-a92d-95a6ef4e26b5 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Siamo una famiglia grande. | Wir sind eine große Familie.
28c9f4ed-5037-5723-ae26-0356667160dc | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ecco una foto dei miei figli. | Hier ist ein Foto von meinen Kindern.
cd2bc0ce-377e-50fc-8272-988e10186ce0 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Che bella famiglia! | Was für eine schöne Familie!
139c2f91-6353-55ee-a240-3d73b97d2f86 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Tuo figlio è molto carino. | Dein Sohn ist sehr nett.
97dfb6d3-0038-531f-a34e-90c8ec380f85 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Hai un cane? | Hast du einen Hund?
d79c5fa7-68b9-557e-b0f7-d0af4e438754 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Abbiamo un gatto. | Wir haben eine Katze.
29fb86b7-c4d5-526c-9e11-a2dd5a6360af | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mio padre non c'è più. | Mein Vater lebt nicht mehr.
96201529-00fe-5406-963d-da8e93b8c6bb | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Come stanno i tuoi? | Wie geht es deiner Familie?
7537cc25-8f95-5514-9a96-be53372dc482 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Salutami tua moglie! | Grüß deine Frau von mir!
dfe83c5d-464c-5bdd-b48b-6bcdd4fce42f | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sono sposato e ho due figli. | Ich bin verheiratet und habe zwei Kinder.
f8ac6179-9152-5ffd-a1ec-847618a501ed | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mia moglie si chiama Anna. | Meine Frau heißt Anna.
9e126408-b0ca-5bce-b6f8-20faf0eb503e | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | I miei genitori abitano a Monaco. | Meine Eltern wohnen in München.
cb4faa97-aaa6-5b71-b421-fccc9f24605b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mio fratello è alto e biondo. | Mein Bruder ist groß und blond.
aa2d3cff-5dde-5bbb-8172-c4b1fbd721dd | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mia sorella è molto simpatica. | Meine Schwester ist sehr sympathisch.
1f65e889-e87c-51fb-a7e2-450d85ab3345 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Come si chiama tuo figlio? | Wie heißt dein Sohn?
4da1257e-0a85-50f4-98ac-01e4dc911172 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Sua madre è italiana. | Seine (oder: ihre) Mutter ist Italienerin.
7c23feeb-96f2-5871-a401-e8070f329695 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Le mie figlie sono grandi. | Meine Töchter sind erwachsen.
bb15c721-9e2b-518c-b926-9c552b85ad77 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Questa è la mia famiglia. | Das ist meine Familie.
0b566d68-40ea-566c-a9a3-88c4f1502c36 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | I miei fratelli abitano a Roma. | Meine Brüder wohnen in Rom.
6cea9a6e-c765-55cc-a4ff-c3b921808624 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Le mie sorelle sono simpatiche. | Meine Schwestern sind sympathisch.
7eba7e88-fb65-567c-9b7c-485e2d275b69 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | La loro madre è italiana. | Ihre Mutter (die Mutter der beiden) ist Italienerin.
84c8e94e-d0d1-5fc9-a062-1999ca7e7d73 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | I nonni hanno un grande giardino. | Die Großeltern haben einen großen Garten.
b192885b-8b49-5162-acdf-ca2908bf7a60 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Quanti anni ha lui? | Wie alt ist er?
42b6d088-f303-5fb2-82c8-61586203c0fb | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Quanti anni ha lei? | Wie alt ist sie?
015cd865-7ce1-5457-ad26-06a057ffeb7b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mia figlia ha diciotto anni. | Meine Tochter ist achtzehn.
c13b16bf-3f75-5535-98f0-aca041ed54bf | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Quanti anni ha tuo padre? | Wie alt ist dein Vater?
7eea3ee0-589f-5e4b-97bb-6874bc548fec | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Mio figlio ha venticinque anni. | Mein Sohn ist fünfundzwanzig.
9dc1f96a-9518-5049-ac5a-440f89031e87 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Quanti figli hai? | Wie viele Kinder hast du?
6fe99a5c-1185-55c2-9cc6-d3a93e459d70 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Ho due figli, un maschio e una femmina. | Ich habe zwei Kinder, einen Jungen und ein Mädchen.
ca3b5162-23dd-5a78-8a4b-abec8636a9f6 | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Hanno tre bambini. | Sie haben drei Kinder.
2e372537-a95a-5794-8660-4602008d674b | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Abbiamo una casa a Monaco. | Wir haben ein Haus in München.
6efa784e-2081-5f09-b3cc-caf982684f2e | bea3c62e-0905-578a-b174-9d14e3acf064 | A1 | P | Hai un cellulare? | Hast du ein Handy?

# 🛒 Einkaufen & Kleidung – Wörter (57)
0b583820-c947-574d-a32b-a93cecb24820 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il negozio | das Geschäft
674d8675-dc15-5141-b0b8-53d88cb8a8d9 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il supermercato | der Supermarkt
97d879a7-a54a-5d06-9613-997eefee3cf5 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il mercato | der Markt
2aa6f9b0-ce93-5f49-8343-a16ea4349c6a | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la farmacia | die Apotheke
ae6e5ffd-53d9-5cb5-8fda-09dfb421d7e3 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il panificio | die Bäckerei
bbf0caf0-b9fc-50b9-91c3-292aac5ad56b | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la macelleria | die Metzgerei
12fe2775-f188-55a3-a231-24b9a60c38b2 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il prezzo | der Preis
e1acfed9-26e3-5f96-8c60-d4833325248a | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i soldi | das Geld
d579a39b-9414-5b79-8ecc-cbcea594facc | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | l'euro | der Euro
256d578a-ed15-5aa2-b26f-4ec1b0c7c7fd | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il centesimo | der Cent
f8578727-813b-53da-a976-8bbf901f39ea | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la carta di credito | die Kreditkarte
af837760-57a8-5bf4-a9c8-2e5e35e0f5e4 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | lo scontrino | der Kassenbon
0931ef07-0f4c-528a-8361-a147dfc64694 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la borsa | die Tasche
7388a67b-f28f-5d32-abcc-5e4162569964 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il sacchetto | die Tüte
4feb5495-25dc-521c-a0b7-067c566f2bbf | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il chilo | das Kilo
37001f16-9401-566e-a391-da386176d734 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il litro | der Liter
dd60c7f2-80e2-5de4-a014-76e0bf6078a7 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il pezzo | das Stück
e11dcd99-ce78-5d4d-8129-4aee659daf74 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | lo sconto | der Rabatt
265ec374-bc50-5f00-bb9b-a09e2b33b522 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | aperto | geöffnet
0ae086f1-a587-5d3a-8eb2-ec56971a7602 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | chiuso | geschlossen
b9eb759e-eeaa-5ef4-b7f3-cd3087c5af3b | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i vestiti | die Kleidung
893229f5-9f90-5469-9e7f-745557c6227b | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la maglietta | das T-Shirt
086bd6cf-f89a-573b-93a6-2397deb8f39e | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la camicia | das Hemd
3ce2375a-6722-5760-a154-5389e5033d98 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i pantaloni | die Hose
f2d9350d-9003-56ed-a07e-a19b0df7cd39 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la gonna | der Rock
8e5fe549-b243-59c5-bdf7-41b006f94bcf | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il vestito | das Kleid / der Anzug
5f572acf-8530-5df8-9706-164a2cf89004 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la giacca | die Jacke
509a9772-73b8-5a05-8142-5bc5cd100786 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il cappotto | der Mantel
01cdd636-e5b3-5d17-851a-edf6bda84794 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | le scarpe | die Schuhe
e59804c3-bde9-5d0b-b4fa-d978c3c931b1 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i calzini | die Socken
65210c35-07dc-5977-a9a1-8f6b5090aebe | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il cappello | der Hut
d4d3ee78-9838-5c77-ba50-42f1e4943b68 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la sciarpa | der Schal
bc2bfe4f-d450-5032-9ee9-39fea46f3f31 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | gli occhiali | die Brille
4932415c-8d86-5f2e-a5bc-77918e0a0825 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la taglia | die Größe
ee1812dd-4b61-5e19-abe7-e336ce416bee | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il paio | das Paar (Mehrzahl: le paia)
f5ee9d00-d388-5027-91d1-03c538bbaa80 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | troppo | zu (viel), zu sehr
fcb7ca6f-1222-5dbc-884d-5332a56b3f26 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | più | mehr; (nicht) mehr
67c6588f-fee8-5cc7-a555-3fb226a0184c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il colore | die Farbe
d727d633-0b11-5531-bf85-5182eddbe88a | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | l'oliva | die Olive
5752e56d-5a0a-5c05-8f97-9aee5ccb5f7c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | l'olio d'oliva | das Olivenöl
414fb5ba-f958-537f-a78f-4fbee47d0c86 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | costare | kosten
0728a0b1-4f65-50e8-9019-bd1cc01b065c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | provare | probieren, anprobieren
120499f4-f813-5d32-8d03-ba16bb3890ed | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i contanti | das Bargeld
7ecac2f7-7002-58f4-91a5-72531fc9a4ac | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | più piccolo | kleiner
6f3c1f2a-2109-5e28-8166-39481d87943f | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il commesso | der Verkäufer
45e8ee01-2eab-5a94-8499-48a1bc8040f2 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la commessa | die Verkäuferin
a5a0fcc7-05f1-512a-b8e9-039f0733a8b1 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il camerino | die Umkleidekabine
1c51ad8d-b011-5714-a4f3-a87b555303e2 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | i saldi | der Schlussverkauf
2a29c981-6b9b-522a-bc79-9f47297c0899 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il regalo | das Geschenk
ad0d1c61-c182-595d-8ba8-9b8922712247 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | un paio di | ein Paar
30a1d9d5-7075-5203-8aca-e5209e458041 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | un pacco di | eine Packung
a8922fd4-10ab-59ba-8d0c-ac547c7feba8 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | un etto | 100 Gramm
2f620fa4-dcd6-5280-b47c-0151baa84ab7 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il resto | das Wechselgeld
60dde2c3-4baf-5f21-b521-8291c5d83713 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | questo / questa | dieser / diese
5b7666f2-7f3b-5efd-b2ed-238eedc640a7 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | quello / quella | der / die dort
49f09c92-0c26-4741-bcdf-8ff3782bb6d0 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | la calza | der Strumpf (le calze = Strümpfe, Socken)
1a3aaa96-4d0a-4e2b-9396-3dc553d61f26 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | W | il maglione | der Pullover

# 🛒 Einkaufen & Kleidung – Phrasen (56)
48f6513a-fefc-5980-ba31-30691a32e8cc | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Quanto costa? | Was kostet das?
158474dd-4282-5e22-8d9f-5f828fb59d60 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Quanto costano? | Was kosten die?
87aa1bd9-7393-5c64-9c04-8f1c3f45e4f3 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Vorrei questo. | Ich hätte gern das hier.
e92535a0-8082-53b2-b96d-a545606945f5 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Sto solo guardando. | Ich schaue nur.
16b5db7a-ea2d-5367-b4bb-3eb03e8d22e4 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Avete una taglia più grande? | Haben Sie eine größere Größe?
2436c2ba-71ba-5067-aef9-1059cef059eb | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Posso provarlo? | Kann ich es anprobieren?
3d48afe7-819a-5d19-bd4e-a04fd79200c6 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | È troppo caro. | Das ist zu teuer.
a022d1e6-4990-500e-bc44-604d668f6966 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Lo prendo. | Ich nehme es.
a2328239-7c3e-5d52-bb4b-d4193a24e24a | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Un chilo di mele, per favore. | Ein Kilo Äpfel, bitte.
ee9174e3-2c11-5e01-a4e7-e23356cf5e4c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Nient'altro, grazie. | Sonst nichts, danke.
49ba472e-6593-57bb-9d53-d5467c04bdd2 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | A che ora chiudete? | Um wie viel Uhr schließen Sie?
7541c76b-6aa5-5235-bd48-ea67c7befad5 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Non ho contanti. | Ich habe kein Bargeld.
d53a4fad-e7cf-5f0e-82b4-021a3d8aec6e | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Costa dieci euro. | Es kostet zehn Euro.
f0423991-a6ed-5cad-a2dc-9bf4e19e32a1 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Sono trenta euro. | Das macht dreißig Euro.
2e46355c-b87a-5b44-a51a-e5af95c0b482 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Costa meno di dieci euro. | Es kostet weniger als zehn Euro.
1411387a-86f6-50d7-890b-6edc24cb4018 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Cos'è? | Was ist das?
15b508b8-7ccb-5550-92f0-a4ce0e4e9032 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | È troppo caro. Ha qualcosa di più economico? | Das ist zu teuer. Haben Sie etwas Günstigeres?
9b9840ad-b800-579b-8842-0dd5febf8795 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Ha qualcosa di più economico? | Haben Sie etwas Günstigeres?
23d815c7-0cba-5b91-9278-5c33255e4d18 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Non ho più tempo. | Ich habe keine Zeit mehr.
507ff8ae-1250-56c1-9f85-51c80171e14c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Buongiorno, desidera? | Guten Tag, was wünschen Sie?
9c88fa58-c577-50b0-82ac-7786ae3d5b37 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Mi dica! | Bitte schön? (Was darf es sein?)
f3f55579-8b94-5e54-a2f4-fc848d0d3224 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Altro? | Sonst noch etwas?
481c1702-9f46-50cb-acca-1031214522e7 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Cerco una giacca. | Ich suche eine Jacke.
042aafa5-c5de-5f07-8c00-d293d587e855 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Che taglia porta? | Welche Größe tragen Sie?
a85d80c1-5a29-5b39-a253-3f8e7101d8e4 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Porto la quarantadue. | Ich trage Größe 42.
385c5d9c-d9fd-5b1d-b98a-06fc5c9ba567 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Che numero porta? | Welche Schuhgröße haben Sie?
bc1fba37-c42f-5848-8994-4eac2dbbc675 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Dov'è il camerino? | Wo ist die Umkleidekabine?
e16bc1aa-09bb-5984-b47f-56c8ce6d08a4 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Mi sta bene? | Steht mir das?
79dc1751-0e49-5a27-a3fc-0b0a441bde0a | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Le sta benissimo! | Das steht Ihnen sehr gut!
a10aa9db-1fde-5033-8b3f-12f42fa7e210 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | È troppo piccola. | Sie ist zu klein.
f9c1fd23-6e3b-5431-b325-798f89419ec8 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Ce l'ha in blu? | Haben Sie das in Blau?
6b61c0db-38db-5483-8d69-a19d10496b8c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Non mi piace il colore. | Die Farbe gefällt mir nicht.
7839253e-370b-57f0-b8df-4b855d920abd | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | È un regalo. | Es ist ein Geschenk.
13119d85-c394-5b58-a8d0-b11b95aa995c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Posso cambiarlo? | Kann ich es umtauschen?
41b44240-d08b-5002-9079-c64dcee4275b | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Due etti di formaggio, per favore. | 200 Gramm Käse, bitte.
a7ecf147-138c-57af-aa94-cb4b6f6da3dc | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Un pacco di pasta. | Eine Packung Nudeln.
1b3d88de-f025-5622-b8a0-9bad7827b0b5 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Una bottiglia di olio d'oliva. | Eine Flasche Olivenöl.
04628b87-073a-5653-a918-d2e03d4d63ab | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Sei uova, per favore. | Sechs Eier, bitte.
4b34ebe5-498d-5061-9ca6-3c08d0f561a6 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Un po' di più. | Ein bisschen mehr.
f998d8d6-1614-5b80-91dd-d74f92c73f21 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Va bene così. | So ist es gut.
3d1f619d-92e0-5314-8e60-66df3aae3ac4 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Quant'è in tutto? | Was macht das zusammen?
8131b803-b146-53c1-9a54-a576cbda8086 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Mi fa uno sconto? | Geben Sie mir einen Rabatt?
220d27c3-7159-5e46-aaba-2734abb1e97c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Avete un sacchetto? | Haben Sie eine Tüte?
afc5deb5-6b6c-5d3d-b385-9a28898e5ff9 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | A che ora apre il negozio? | Wann öffnet das Geschäft?
93ec9cec-f8be-5262-883e-e99d7d95340d | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | mezzo chilo | ein halbes Kilo
23339ae0-5663-50c8-aa4c-168f1aeba992 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Quanto costa questa giacca? | Was kostet diese Jacke?
ffcd0ba3-5245-52a4-ad81-483400b45807 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Quanto costano queste scarpe? | Was kosten diese Schuhe?
61130304-d2bf-5877-a590-3e7309d40541 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Vorrei quella maglietta rossa. | Ich hätte gern das rote T-Shirt dort.
43ad595f-cc6e-5d2e-ab17-6676cafdd6d5 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Avete una taglia più piccola? | Haben Sie eine kleinere Größe?
d4f1f578-5ca8-5ee3-a976-cdff6eb38aba | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Un etto di prosciutto, per favore. | 100 Gramm Schinken, bitte.
eebb191a-573c-580b-9428-bc74a9a1bd0c | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Mezzo chilo di pomodori. | Ein halbes Kilo Tomaten.
16a92a6b-1702-5535-beb7-f6fe21d9848d | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | C'è uno sconto? | Gibt es einen Rabatt?
cb3b761d-3953-5628-8354-7dd880f5ce43 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Ci sono scarpe nere? | Gibt es schwarze Schuhe?
a6f277a8-f423-56a7-99c2-8ea3dcc489e3 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Il negozio è chiuso la domenica. | Das Geschäft ist sonntags geschlossen.
1ab11cad-6634-5d81-9fe3-f68f123c82ae | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Ecco il resto. | Hier ist das Wechselgeld.
87cff7bf-5031-5816-bbf1-b9ce1b69de45 | 88a3f032-b0b9-52e2-9710-026bbb9d3d45 | A1 | P | Pago con la carta. | Ich zahle mit Karte.

# 🎨 Farben & Eigenschaften – Wörter (43)
0ac0d5d5-a72f-5293-9c65-847f1d6b5c44 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | rosso | rot
3831cde6-4eb2-5ad6-ba34-e8e6f2755131 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | blu | blau
8721f620-de53-542a-921b-8aa804a8fa14 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | verde | grün
2f53ae07-85bf-5d3f-95be-ca874cbdc2a2 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | giallo | gelb
0a213cf0-bc40-5992-8095-55eb109c08a2 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | bianco | weiß
7bff5ca3-1825-5932-84f7-84af13c2d688 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | nero | schwarz
cf030f76-69dc-5223-a742-97cbe92bc113 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | grigio | grau
5dbb8903-716a-5890-880e-d7b9a3acfc98 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | marrone | braun
6b2fa985-1356-539b-9ef6-1fab648337b9 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | arancione | orange
3fb6b4cb-5f4a-5fb0-b659-dcc71804935a | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | rosa | rosa
5bf097cb-29b7-531b-adbf-4319227ef979 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | grande | groß
1d9424d1-8348-5a0c-ae23-2fb48e6192a2 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | piccolo | klein
13c1559d-c01d-504d-b7e7-8a0e8f79a200 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | nuovo | neu
6be04f67-649a-583e-aa66-9b8ae3b688a0 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | vecchio | alt
a20af5b9-4c55-5270-a625-689f43504c96 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | giovane | jung
63ba7ac5-25f4-58ad-8962-1800ad7af953 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | bello | schön
f095a1c0-61d2-51df-9ff2-79f69220fc42 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | brutto | hässlich
b179d08e-d2ed-56c4-bcae-dfedb09d810a | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | buono | gut
c13e2ec1-0638-54bb-bf4d-878658181b24 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | cattivo | schlecht / böse
bd2c7371-7961-51ff-8169-edda809b0696 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | caldo | warm / heiß
f435e289-736a-5624-aece-343512b9c63f | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | freddo | kalt
c5f4804f-b5d4-589c-aad0-4f882717c10a | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | facile | leicht / einfach
66fbb837-0b3b-5a53-892a-4664215d63f1 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | difficile | schwierig
b3904737-251a-5198-82d1-73d4ed6064e8 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | lungo | lang
5759fea5-0273-50d2-b043-fbe5af5f334c | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | corto | kurz
1cc0915f-7ef9-5be4-aed0-b9f50b705892 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | caro | teuer / lieb
7a7e2559-0d69-5674-98c5-ede1d614d3fb | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | economico | billig
f5d3cd13-e5dc-5ee2-9db5-f8676f261be5 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | felice | glücklich
60288902-858e-54d6-aa07-98c1cdaea408 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | triste | traurig
d591af32-7bf8-54e5-b757-7d474c29f4d8 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | stanco | müde
3b87e118-ac0d-55d1-be58-34a39f0ef516 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | largo | breit
df0ba276-97e7-56cb-bead-c0d4f6ccfca5 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | stretto | eng, schmal
3de5f6ea-df40-502b-b483-e120961f9a21 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | profondo | tief
14a1510a-2b33-50b8-a92b-75d449303403 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | pesante | schwer
2efe6b23-7749-5871-bbd2-15ef8f55861c | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | leggero | leicht
ff99d7d6-5962-4065-a793-79c9aec7cf09 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | castano | (haar)braun
691aaeee-0d10-4920-83c9-708d78cbec65 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | magro | dünn, mager
40a4a076-6990-4773-8572-1b0a95a55220 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | ricco | reich
9ce21d68-e216-40db-88b0-469ecc5450f3 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | sporco | schmutzig
4004551e-4386-435f-9641-7afbf52715ee | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | falso | falsch
16276a33-b0fc-4e0d-9db2-10b7f3e6fdf7 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | vero | wahr, richtig
468b52a1-2a08-4ccf-993b-85fa1f5430b6 | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | intelligente | intelligent
aa3b1019-8d99-4a90-b09c-a792e9a9e05c | 9141073c-8aac-570c-91a2-3ea95729bd41 | A1 | W | straniero | ausländisch; der Ausländer

# 🗺️ Stadt & Weg – Wörter (77)
6ae9d15d-edf0-5d97-a12e-5acaa7ec721d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | qui | hier
73102402-2089-5c5e-98fa-4794d34ee379 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | lì | dort
a1972489-b75b-55d0-a86e-ad8a6c6b5d0c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | giù | unten, nach unten
ab089bff-cee3-51a3-9a02-5b341f685aee | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | sopra | oben, über
0b4b6f76-782d-5788-8f76-ad77dd25bd51 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | sotto | unten, unter
20420dfc-f8e9-5676-a647-5b6fb2a66f9f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | laggiù | dort drüben, da unten
a50a960f-ce92-5f58-ba1c-4ea4d59c47a5 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | da qualche parte | irgendwo
0f264054-adcf-51b1-ba78-96acfb71da5f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | dappertutto | überall
c1da74d5-9220-562d-8155-e8a8e1844510 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | da nessuna parte | nirgendwo
b9feff84-bbc7-5b9e-a61d-28da9902fdca | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la città | die Stadt
71d161c4-50f6-573a-b54f-9cfde9805488 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il paese | das Dorf / das Land
bbbac5c2-db54-5922-9881-4dbf6460cb47 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la strada | die Straße
0e122181-498a-5c47-b84b-05c9cb2bc988 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la via | die Straße (Adresse)
7579169c-bda6-5a34-82a0-d27982c5a4b7 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la piazza | der Platz (in der Stadt)
1cead8cd-f068-5576-a1a0-cd9a9bb063ac | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il centro | das Zentrum
42e36e21-0cb6-504d-8a3e-f751825102ee | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la chiesa | die Kirche
0ab7f3a4-3a12-5c65-acca-12b7b53a293d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il museo | das Museum
c91d3417-32a6-5c43-b897-c83c407014dc | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la banca | die Bank
5a0f6044-183d-56ad-9fc5-28d6771db63d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la posta | die Post
da17330f-15db-5521-8158-0e910dcc3658 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'ospedale | das Krankenhaus
b009eb45-a915-588c-afae-0008a259017e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la scuola | die Schule
29b53cae-9a94-5b48-b66f-c57a372d5687 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'ufficio | das Büro
e33559c0-1fa3-5b05-ba6f-35d76e1ca0eb | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il parco | der Park
ac38390c-57a3-5e73-8c72-18e8d4ad4e90 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il ponte | die Brücke
5710b8f1-e2ff-5d90-9df4-438e06ba981c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la stazione | der Bahnhof
19824ba1-46c4-516d-88e3-25678f804446 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'aeroporto | der Flughafen
32dc694d-1370-5e02-b251-105ab2cdbc81 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il porto | der Hafen
2daaa8de-7c0a-5368-9991-6d14e1ee8249 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'albergo | das Hotel
96ebf4dd-19dd-5a67-a21e-bbe087764c68 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la spiaggia | der Strand
0b480f93-d286-5f2c-9817-c1225c94e757 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il mare | das Meer
885001d3-8f98-5f57-8791-c95afd8bac7c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la montagna | der Berg
43ffb16a-3377-5ce0-9542-2223b8998518 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il lago | der See
2d18af93-18da-5736-affb-f18264abd76f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | a destra | rechts
c6b644d0-7c75-5571-9d70-50bb239520b0 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | a sinistra | links
ca587d24-645e-5482-a260-1ae4bbff0cb4 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | dritto | geradeaus
7dc9e206-edac-512b-a294-6cb8632538d4 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | vicino | nah
f28af0b7-31db-56a4-b49e-1a6f42f6e042 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | lontano | weit
2916a264-9c41-54b0-ab5d-5fcbb57b69b1 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | davanti | vorne / vor
c45b2a98-7e83-5e23-a3ec-57f2680e6fe7 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | dietro | hinten / hinter
d39bb50e-4ff5-595c-b14a-62a458c3c739 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | accanto | neben
5214889b-e5fb-5189-a18a-6850fb0d258f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | di fronte | gegenüber
77513d4b-ba6b-5e2c-81c5-0c4b159ba389 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'angolo | die Ecke
3db58d3c-7cd9-5505-bfee-1126859e0254 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il semaforo | die Ampel
3343c659-ab1a-5979-a853-035480866bb9 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'incrocio | die Kreuzung
7c679b32-8523-56b4-9efe-610b0476a616 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la mappa | die Karte (Stadtplan)
a2daff3e-9d0e-5ea4-bbb0-d8fe9e8f301b | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | girare | abbiegen
2dd9c693-179e-55a3-badc-5f5d8cad2ac0 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | attraversare | überqueren
479791ab-4222-5876-9d33-4550f98b0da1 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | valere la pena | sich lohnen (vale la pena = es lohnt sich)
7b1cdc3d-ddf7-5ea1-a527-aa302da91414 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la capitale | die Hauptstadt
14b2ecc6-f932-5aab-afd6-1f3a6cefaf41 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | eterno | ewig (la Città Eterna = Rom)
1e88de14-eaa2-5048-a977-21edd6b15670 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | d'estate | im Sommer
98261f0a-e4df-5de9-abc9-4481264256d0 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | nessuno | niemand, kein
2a991a02-bed5-55a0-b738-b6e729b82c24 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il posto | der Platz (Sitzplatz, Stelle)
2398b47c-be20-58f9-ad52-0c065867786f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il turista | der Tourist
2495c9fe-11f7-521a-aa78-445ad21d35c7 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | tranquillo | ruhig
8b69394c-443a-5d9b-bf68-f979011efbd6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | bellissimo | wunderschön
6ea398d0-89e3-57a6-83e0-69e0a37afc7e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | distare | entfernt sein
3f2b92e4-263c-573c-8e55-abe498440b32 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | indicare | zeigen, hinweisen
d77963a7-027b-571a-bf26-142814685ae6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la destra | die rechte Seite (sulla destra)
eea99702-f8be-5027-ba59-4442abbe183f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la sinistra | die linke Seite (sulla sinistra)
2509d416-625d-5751-b429-3b423e4a10d0 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il duomo | der Dom
02289b0a-e62b-5cab-b2c9-17df5ac08c88 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il castello | die Burg, das Schloss
ac9a4529-df9a-52cc-8eb0-2d9c46d4e3bb | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la torre | der Turm
d2cad64c-8629-5280-a153-574d8180d3df | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il municipio | das Rathaus
ec2bc9c9-dc2e-5573-9f48-274e63aa35ca | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il centro storico | die Altstadt
12a5bb63-b8b4-51d6-ab61-a1e4bcd84112 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | l'ufficio turistico | die Touristeninformation
bf832320-2060-5af6-a021-fc134a945a52 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | il bancomat | der Geldautomat
1d25ff3f-5403-5fd4-94b2-cd6a4cf73ccd | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | in fondo | am Ende, hinten
2e002ca6-f745-5d52-bf91-d59d858cc392 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la prima / la seconda / la terza | die erste / zweite / dritte
9151a7b4-2d29-5275-9380-da62b9327193 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | fino a | bis (zu)
874b7f25-3c1e-5c9f-ae77-46dc93a185b7 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | poi | dann
26b76b3e-adc1-51ef-ab6a-2b77123daeb8 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | a piedi | zu Fuß
a11c589d-385d-44e3-953c-05f5c648e932 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | la polizia | die Polizei
c684458d-1fb6-456d-b088-d993ab4a228e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | avanti | vorwärts, weiter
3823eb8f-fac0-4584-9d15-5fc218fe1521 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | indietro | zurück, rückwärts
08aa6c91-c46e-46ec-8ed5-570181da9c2d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | qua | hier(her)
a13b8dfa-85fd-4fda-8765-b8e65d947d6f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | W | lo stop | das Stoppschild, Stopp

# 🗺️ Stadt & Weg – Phrasen (65)
b32d1edd-fa9f-526e-bef4-c97e279a33c6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | qui vicino | hier in der Nähe
74c5bb76-ceaa-53b0-98df-5213e8b295e7 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È qui. | Es ist hier.
eb05c277-ead1-5c63-bca8-c5f2f5ff9c80 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È lì, a destra. | Es ist dort, rechts.
0a2ca5bf-668f-5851-8a0c-f47fc85936ee | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Vieni giù! | Komm runter!
ca546cb8-feb2-5f11-9dd0-e6924a821e4a | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Il gatto è sotto il tavolo. | Die Katze ist unter dem Tisch.
e232b41d-8815-5409-b6fc-f0bd0b655291 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Abito qui vicino. | Ich wohne hier in der Nähe.
f99491c8-b88a-5f98-bd6c-9388e9084f82 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Le chiavi sono da qualche parte. | Die Schlüssel sind irgendwo.
f21551c4-debb-56b0-a2f9-5779d3d625ea | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Scusi, dov'è la stazione? | Entschuldigung, wo ist der Bahnhof?
a07e07bf-07a9-553a-a4bc-13931cd1d642 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Come arrivo al centro? | Wie komme ich ins Zentrum?
12ac9cf9-eebb-513a-b776-5a8e4bc2f081 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È lontano? | Ist es weit?
65b16d5f-4797-5c82-8ecc-72b74236693b | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È vicino. | Es ist nah.
2b6fdc74-5f13-54c2-aab9-139e9969d8b6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Vada sempre dritto. | Gehen Sie immer geradeaus.
aa48d977-e6d4-5ffd-b1f5-5077ceacef52 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Giri a destra. | Biegen Sie rechts ab.
8d283c80-6422-540c-8115-5a43ef9ed565 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Giri a sinistra. | Biegen Sie links ab.
deef9de1-5c61-5dc6-a864-9b899fcadcc2 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È dietro l'angolo. | Es ist um die Ecke.
c19e2ede-d45f-5fe4-bf7d-8fb0eab9b15d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Mi sono perso. | Ich habe mich verlaufen.
d583cd04-ada7-5cb0-9879-d04ca0e7f8f6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è una farmacia qui vicino? | Gibt es hier in der Nähe eine Apotheke?
3733bb02-3fce-5dee-b12b-31e0cee3e7c4 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è un bagno qui? | Gibt es hier eine Toilette?
e7a07d99-9501-55d8-98cf-4863994ac593 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Ci sono posti liberi? | Gibt es freie Plätze?
649f15c5-482b-5873-b3db-bc61a10eba56 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è un tavolo per due? | Gibt es einen Tisch für zwei?
1134c3aa-a9cb-50ce-a667-577bde74f58d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è un treno per Milano? | Gibt es einen Zug nach Mailand?
53223d53-167b-5201-a71b-06f3217b2d63 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Non ci sono più biglietti. | Es gibt keine Fahrkarten mehr.
fd7afa52-a96b-552c-a8d6-ac91b0b73cf1 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Ci sono molti turisti oggi. | Heute sind viele Touristen da.
8120ea2d-273b-553b-9014-a6593d0d74c1 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Oggi c'è il sole. | Heute scheint die Sonne.
c2dda718-fb39-52d9-870e-16eb199ccb4e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è il Wi-Fi? | Gibt es WLAN?
d5b97ea4-8848-561a-a490-3621eb480249 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Che cosa c'è da vedere qui? | Was gibt es hier zu sehen?
46c35884-6a7c-54e5-9f7e-c361d2503e03 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Che c'è? | Was ist los?
27da2fd6-4b38-50ce-8a05-a4b142521cfd | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Non c'è nessuno. | Es ist niemand da.
2ccf4177-0745-59b8-9542-b923bbf5cdcb | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Non è male. | Das ist nicht schlecht.
b294cbdd-f8b8-5d19-ba7d-1f4143588588 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Non male! | Nicht übel!
f2d2b0a8-b772-59f5-8f67-dc4aef77e06c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Gira a destra! | Bieg rechts ab!
4d1b8382-d6fb-552c-a12f-16fb7d599d4a | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Prendi la seconda strada! | Nimm die zweite Straße!
62036686-c0cc-5c9c-96b6-7e0c99dd1f58 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Prenda la seconda strada! | Nehmen Sie die zweite Straße!
74c35d91-f18f-5bf6-b63c-b3f2dcabd5b4 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Va' sempre dritto! | Geh immer geradeaus!
016db5d4-f4b4-5f02-9210-4d941fd3feb0 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Puoi indicarmi la strada? | Kannst du mir den Weg zeigen?
211e2f26-6cca-5bce-915e-6c016a6bc1a6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Scusi, sa dov'è il duomo? | Entschuldigung, wissen Sie, wo der Dom ist?
d5df08c4-ee19-5da4-9484-eb39cd71b5d1 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Mi può aiutare? | Können Sie mir helfen?
972c596d-f39d-598f-a787-c05460281620 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Cerco l'ufficio turistico. | Ich suche die Touristeninformation.
df5eef72-e9ae-538a-9d29-eecd1eb97c3b | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | C'è un bancomat qui vicino? | Gibt es hier in der Nähe einen Geldautomaten?
c1a1a4e4-8d19-5b3f-aab4-16c885ba0f1d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Quanto dista la stazione? | Wie weit ist es bis zum Bahnhof?
e5f8411b-6d34-515d-998c-0468ebf14315 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Posso andarci a piedi? | Kann ich zu Fuß hingehen?
6b0fc6e3-fc90-5ff7-bd57-477d17500ca8 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Ci vogliono dieci minuti. | Man braucht zehn Minuten.
ef87c538-561e-5b31-836e-70c50505a58e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Al primo incrocio giri a sinistra. | An der ersten Kreuzung biegen Sie links ab.
a647b442-947b-5179-bf9e-59fd7219fca5 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Attraversi la piazza. | Überqueren Sie den Platz.
181b6031-91e7-5872-8891-0269032f0e19 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Continui dritto fino alla chiesa. | Gehen Sie weiter geradeaus bis zur Kirche.
3fd9dd73-46d0-5f12-8a6e-59828e4645ea | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È in fondo alla strada. | Es ist am Ende der Straße.
6fed0373-a5a8-56da-8ce5-ea4e97937a63 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È sulla destra. | Es ist auf der rechten Seite.
1ce9fe69-1782-54e2-af34-7ec97d49b57e | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Mi dispiace, non lo so. | Tut mir leid, ich weiß es nicht.
a2b444f7-ffb6-56b6-aa77-08ea4df34421 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Può indicarmi la strada? | Können Sie mir den Weg zeigen?
6703fb96-2709-588e-9aaf-932fa4d0c3a2 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Dove posso comprare un biglietto dell'autobus? | Wo kann ich eine Busfahrkarte kaufen?
6ebcf055-03e7-5b72-9c42-ee501653cb1d | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Il centro storico è molto bello. | Die Altstadt ist sehr schön.
3a26dbcc-10f2-5790-a051-9742d879d1cd | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Grazie mille, molto gentile! | Vielen Dank, sehr freundlich!
f12dfb58-c205-5275-913d-187ce972e2e9 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Abito in centro. | Ich wohne im Zentrum.
89fbad69-8966-5882-9663-ccdbedbfe899 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | La mia città è piccola. | Meine Stadt ist klein.
d33a2395-793f-5391-bae7-8b481b82c9f4 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Mi piace passeggiare in centro. | Ich gehe gern im Zentrum spazieren.
5c4fd0da-22d3-5579-b9a4-26852ba69d51 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Scusi, come arrivo in piazza? | Entschuldigung, wie komme ich zum Platz?
98badf86-c810-5f3c-a7d5-e08f690dbffb | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Prenda la seconda strada a destra. | Nehmen Sie die zweite Straße rechts.
0528c8ea-648f-532e-810c-d105ea0a1156 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | La banca è di fronte alla posta. | Die Bank ist gegenüber der Post.
a76eb51b-7a55-5653-aad3-4aa83ad5ac4c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Il museo è accanto alla chiesa. | Das Museum ist neben der Kirche.
87dc46ce-de22-5322-b517-324c6c71ce68 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Vada dritto fino al semaforo. | Gehen Sie geradeaus bis zur Ampel.
d10fce26-891b-5c1c-b9ea-8837e3129e8f | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È a cinque minuti a piedi. | Es ist fünf Minuten zu Fuß.
eb120da0-0e6d-5d41-aeac-3ace481c26e6 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Vengo da Monaco. | Ich komme aus München.
f8579317-54f0-5294-8c41-466b8b089b47 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Vado in centro con un amico. | Ich gehe mit einem Freund ins Zentrum.
a8a6bf7e-cd37-5ec2-bc45-f768f8c82b33 | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | È la chiave di Marco. | Das ist Marcos Schlüssel.
41ce2850-caa2-55a3-8cbc-94531b61639c | 2a0cd955-0dc4-57d2-b7f8-00b8bd46c3f6 | A1 | P | Questo autobus va in centro? | Fährt dieser Bus ins Zentrum?

# 🕐 Tagesablauf & Uhrzeit – Wörter (20)
d0fbf92a-918e-5b8b-8b64-3114ca0c60e6 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | la serata | der Abend (wie er verläuft)
1ab97f4b-4358-5b64-b30a-44dd1f977196 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | la televisione | der Fernseher, das Fernsehen
53d2dc02-1b99-5a21-afa3-8aaee5231f4b | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | svegliare | wecken
25d5ca0d-1f54-56dd-b208-993805190c04 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | la pensione | die Rente; die Pension
3d68607b-93c8-5a81-b3f8-c7f3154263bd | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | la sveglia | der Wecker
0e4b24bb-6835-56a6-88bd-cbd28144f25b | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | l'appuntamento | der Termin, die Verabredung
bed833eb-672c-5b8e-8434-47c9f7f0e6a0 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | la palestra | das Fitnessstudio
431e7f9f-d89c-531d-8e0f-1859b8c7ec2a | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | un quarto d'ora | eine Viertelstunde
49d3768e-f777-5695-a073-9f62d7ddaf89 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | svegliarsi | aufwachen
c0e17a52-bd41-59a7-b143-620dfeb9f6e0 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | vestirsi | sich anziehen
db42f917-73ab-56ea-bfdf-54d4832d2b99 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | riposarsi | sich ausruhen
cec4a7c6-3b5e-5004-a517-166065f55cab | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | fare la doccia | duschen
d0e6c3a1-f333-5249-992e-c04e90c4405e | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | fare colazione | frühstücken
a88933b0-90b8-51c3-ab92-1847ed39489f | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | mezzogiorno | zwölf Uhr mittags
ef5bc9a1-4250-5f55-96f0-947045cf5ce2 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | mezzanotte | Mitternacht
74229fb0-4790-5597-b914-d38449630298 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | e mezza | halb (… Uhr dreißig)
1e306347-3945-5532-81ac-99225294bb22 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | alzarsi | aufstehen
7f05653e-4be2-5f42-839f-b13de88bab3f | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | chiamarsi | heißen
9ce14243-dfe1-5420-a206-132fe0670a0d | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | di solito | normalerweise
aa3e8b6d-e409-4e99-8ebd-2ffe3eb203f6 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | W | l'orologio | die Uhr

# 🕐 Tagesablauf & Uhrzeit – Phrasen (38)
e6227c2a-f2af-510c-8b57-fd75ee9c6645 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Che ore sono? | Wie spät ist es?
8da93c43-f66a-5705-b462-5ad465cd64ed | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono le tre. | Es ist drei Uhr.
2a56746c-28e6-5b20-a7b8-7b524995a566 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Che cosa stai facendo? | Was machst du gerade?
22dd0007-4e1f-5b61-8277-101d042e5f41 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sto leggendo un libro. | Ich lese gerade ein Buch.
52fad881-1b85-59ad-b4bf-9443b4a30fa9 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sto mangiando. | Ich esse gerade.
43bfc99e-fc19-591a-8081-719a9fc4784d | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | andare a letto | ins Bett gehen
aea74958-62f1-5cff-a37d-e0ab61dc4c5d | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | A che ora ti alzi? | Wann stehst du auf?
b2de3e76-1161-505a-a2d8-05ece6588765 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Mi sveglio alle sei e mezza. | Ich wache um halb sieben auf.
3e3b3394-051a-554a-a667-73072adc4237 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Faccio la doccia e mi vesto. | Ich dusche und ziehe mich an.
b7bc6b1f-5ba7-5e63-8164-d3e36ec3e19f | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Pranzo all'una. | Ich esse um eins zu Mittag.
ca51154e-8c27-5aad-9c6b-0308cd0f13b2 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Ceno alle otto di sera. | Ich esse um acht Uhr abends zu Abend.
f575db71-ea11-5577-a088-3413f97051df | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Vado a letto alle undici. | Ich gehe um elf ins Bett.
023ae77e-bc2d-5c1b-888d-f73607f19a85 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Il fine settimana dormo a lungo. | Am Wochenende schlafe ich lange.
d7d7787a-bfa8-5e8a-b63b-c65c84dcea8b | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Che giorno è oggi? | Welcher Tag ist heute?
82d7bf15-b410-56db-98f1-e2a51040e29c | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Oggi è lunedì. | Heute ist Montag.
e9e8d4c6-08a1-5619-9b6c-bd3f31b5cef0 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Alle tre e venti. | Um zwanzig nach drei.
ba678466-a370-5580-9899-f2f95c5915bf | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono le due e dieci. | Es ist zehn nach zwei.
df5c7f60-10da-5bf9-ad36-f725a16bbe7e | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono le sette meno dieci. | Es ist zehn vor sieben.
6dc6f796-da29-54de-95a2-89ffd09f14ac | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | È mezzogiorno. | Es ist Mittag.
12f7cad5-dceb-59e3-b5d5-4b3a10d0f4e1 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Ho un appuntamento alle quattro. | Ich habe um vier einen Termin.
6f7fff96-28e5-5729-8e53-10429e225246 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Lavoro dal lunedì al venerdì. | Ich arbeite von Montag bis Freitag.
059fe4c5-b6f5-5abd-8ffd-eec49286512d | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Il martedì vado in palestra. | Dienstags gehe ich ins Fitnessstudio.
497f8c75-b9de-5652-8bf2-e0b0f207fc02 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono in pensione. | Ich bin in Rente.
81a30ee2-967d-5bdd-87fe-c63ac01edfe2 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Ci vediamo alle otto? | Sehen wir uns um acht?
80287234-60a5-5c52-a7f4-a878bb97f80c | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Va bene, a più tardi! | In Ordnung, bis später!
2f038d5c-3683-53f8-aa89-8a4fbc33d7f5 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | e un quarto | Viertel nach
7f7d6e55-aeea-5a1c-9a8f-a351cad29302 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | meno un quarto | Viertel vor
dbb87d2f-9fc7-5890-812f-8b97225b82d6 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Mi alzo alle sette. | Ich stehe um sieben auf.
fbe7deb7-27b0-53a0-841b-4226768101f3 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono le otto e mezza. | Es ist halb neun.
8449807e-9cb7-528c-8d04-795c3d995dae | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | È l'una e un quarto. | Es ist Viertel nach eins.
a06b3d02-3212-51fb-a724-a28f0fcdbdee | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Sono le dieci meno un quarto. | Es ist Viertel vor zehn.
06b28bf1-20af-5a8e-9851-50eda0d2590e | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Lavoro dalle nove alle cinque. | Ich arbeite von neun bis fünf.
78c39c78-6bf6-5725-9c32-f25630f3cda5 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Mangio a mezzogiorno. | Ich esse um zwölf Uhr mittags.
152c66dc-ac21-5b50-808e-03d8d5b71be2 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | La sera guardo la televisione. | Abends sehe ich fern.
71a3159a-f3c0-55c1-b32e-121f92bc9bdb | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Il sabato compro il pane. | Samstags kaufe ich Brot.
7f0740f3-7c5c-5cfe-a0ac-11d9e79ead27 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Di solito arrivo alle otto. | Normalerweise komme ich um acht an.
447d6f40-11a4-5ce7-864f-8201be113fc4 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Mi lavo e faccio colazione. | Ich wasche mich und frühstücke.
4950718f-9793-5674-839f-4f6a2cbdf9a8 | 4a89fc88-8a59-5dd5-9057-46d44de72ee5 | A1 | P | Noi parliamo italiano. | Wir sprechen Italienisch.

# 📅 Tage, Monate & Zeitangaben – Wörter (54)
b1fa5af1-d6ed-5777-85c3-0b8352d32d9f | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il giorno | der Tag
d4b2e41d-7b7d-51e7-ab53-b474bf601a7b | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la settimana | die Woche
a80c45fa-8aa7-5e14-a0fc-db46f23e7ad6 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il mese | der Monat
c04e9286-16a2-515f-9db2-299a37e2c2a1 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | l'anno | das Jahr
332e8f51-b5fb-52b7-aa34-6352f69f20b5 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | l'ora | die Stunde
019bf059-19ec-563f-8e3b-dce48a186dfc | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il minuto | die Minute
e3ebaaf0-bb8d-5c27-acfe-f847b0b95815 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la mattina | der Morgen
35992c01-3369-57e8-a7c4-b7bf3cd34c29 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il pomeriggio | der Nachmittag
45062bdc-d27c-5ac6-8aed-981c080f7c96 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la sera | der Abend
14c93683-6878-520a-8490-a8155416059d | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la notte | die Nacht
6f4b7cc9-f8c8-5062-8364-140a4e06789f | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | lunedì | Montag
ea0063b1-2e5b-59d8-a6bf-4f3ea4cfcbfd | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | martedì | Dienstag
7205bcdd-cde4-5748-be44-8a7c5e705c69 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | mercoledì | Mittwoch
f23a1b21-65bb-533f-9fb0-754e392e972d | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | giovedì | Donnerstag
0f7aedab-16ec-5f8e-a270-e2ce7a170fb0 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | venerdì | Freitag
8e249d76-e615-5811-b7e9-fbc7c0b5742d | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | sabato | Samstag
ee327931-e0f0-5163-a979-a0f3867765a0 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | domenica | Sonntag
2f9bca00-7986-5b21-8e3d-98f042e216b9 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il fine settimana | das Wochenende
c657a4e3-c1c6-5a99-9927-3b5130fc4ad1 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | gennaio | Januar
639ff40c-9210-524b-91c4-3e1085431ffd | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | febbraio | Februar
e18526df-9731-58eb-9ff4-fbc0ee81d36a | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | marzo | März
81d48cdc-453c-56b5-af37-537550233217 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | aprile | April
c2045942-0983-59cb-97b4-c6ad1350cd52 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | maggio | Mai
5730883e-bc15-5b2b-adbb-38209dd18adc | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | giugno | Juni
ce5c0146-4dff-59b7-91a0-6a667037ed23 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | luglio | Juli
9f58a2f2-530a-5cc1-b960-9080468d0ef7 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | agosto | August
c3021685-83d9-50e4-9d17-f3dd97edac59 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | settembre | September
d30b664f-0739-5d4b-b3ac-b169f50b4939 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | ottobre | Oktober
1b11c086-ac13-5c58-938b-d63fe524f7aa | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | novembre | November
b5b759cb-320b-5c73-a8b7-2c5f64fdc45b | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | dicembre | Dezember
01fc5da1-2b4e-5ff6-8821-9a26ed4306ef | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | presto | früh
5be47264-155c-5034-a2f0-31516ee8d831 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | tardi | spät
174b8a3a-c469-5d04-bfb7-a00c5862fd3c | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | dopo | nachher / nach
a0915ddd-3baf-5f7e-b0ba-d844b065a19b | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | prima | vorher / vor
106c1d60-ac4c-5ce3-931e-cdc4bb056562 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | oggi | heute
d7f1b1ee-1b4e-5841-859f-99da445a2c58 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | domani | morgen
ce158049-a11a-51d0-8771-18fa27777470 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | ieri | gestern
f3ea4f3e-6ab8-5aac-ab9b-b260dc88c8ec | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | adesso | jetzt
86bfb947-ae14-5dca-8bee-e51c06a22f1f | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | sempre | immer
d3d8f031-9d7a-5548-9ce6-67b5e12dee4a | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | mai | nie
8828630f-70d0-5d62-ab9c-32bdfe62f53b | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | subito | sofort
51efc853-151b-5f72-8abe-61924a37ff91 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | più tardi | später
cae5f00d-a268-5df5-99a5-ce2f49a0655b | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | di nuovo | wieder, noch einmal
18c7b991-7e8d-58c3-8b79-dadb5f269432 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | dopodomani | übermorgen
08581a3e-7d53-5556-b6be-17c3cc5df336 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | l'altro ieri | vorgestern
42a9c5a3-0cb7-58d7-8c1a-21940e3d8012 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | stamattina | heute Morgen
45bfc214-ec01-58a7-bc8e-422c2354b7aa | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | stasera | heute Abend
58d241fd-e921-5943-8c6a-a4d105c0fa81 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la prima volta | das erste Mal
ff6c9ff0-69ab-5854-932c-59da1928af3f | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | l'ultima volta | das letzte Mal
a692469d-1aa8-5044-a722-7d6d347f28e2 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il compleanno | der Geburtstag
0be54e42-088b-44c1-aa17-7a7ba999c9a3 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la data | das Datum
b3e25658-fab6-4c27-97dd-e4f9f1f5d59a | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | l'augurio | der Glückwunsch (Auguri! = Alles Gute!)
9b876f72-3b8b-4dc3-ab05-daf4dd4baa34 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | il Natale | Weihnachten
bed8acc8-2c10-4532-83fe-739ddfb39e56 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | W | la Pasqua | Ostern

# 📅 Tage, Monate & Zeitangaben – Phrasen (8)
e42ce3eb-f4f7-5f2d-9231-6c8dfc1f5347 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | ogni giorno | jeden Tag
c44e138f-baf7-5c45-9c40-5a2103e3f2b5 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | non ancora | noch nicht
7971e90f-15f1-59fd-8c03-f0d9bcf36697 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | A più tardi! | Bis später!
53711e5a-3372-5836-893e-424ca19d8307 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | Arrivo subito! | Ich komme sofort!
b6486d5f-8b7d-5f5f-9437-c09d388d0a2d | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | Ci vediamo dopodomani. | Wir sehen uns übermorgen.
432c966b-4619-5997-8162-f50180fe0ae1 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | Lo faccio ogni giorno. | Ich mache das jeden Tag.
c8fe13f1-fea9-5abb-a961-0b974dff1cca | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | Da una settimana. | Seit einer Woche.
814fa3b5-9a2c-5dff-b386-1c5934c8f026 | a2a908bc-9958-50dd-99d9-f416df51d46c | A1 | P | Il mio compleanno è a maggio. | Mein Geburtstag ist im Mai.

# 🔤 Wichtige Verben – Wörter (72)
8587952d-3c00-5d9c-92d6-fc89f0feb327 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | essere | sein
94f4b682-b263-55ad-9e6e-e6eb7cf31943 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | avere | haben
964cf303-082e-5b3b-ab80-a6f593b4f37f | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | fare | machen / tun
184444ab-c4c0-55d1-a40b-96ac773a9abc | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | andare | gehen / fahren
3fd6c01a-bb0f-598d-847c-a63cb79ca6d3 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | venire | kommen
3bfdbc11-8dd4-51e8-9096-9984e6484cc5 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | stare | sein / bleiben / sich befinden
c48533b9-6308-5d34-856f-0f0e9bb81d73 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | volere | wollen
fbfabccf-da48-5005-bdfb-80dd3fc77296 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | potere | können / dürfen
b4bd4c1b-ab7b-5979-964e-b8c238d9dbf1 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | dovere | müssen
51e29ccf-bb1f-57fb-8d3a-2c53fedcc034 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | sapere | wissen / können
59149fc6-fb11-585d-a964-df1c963d1c42 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | dire | sagen
6db0a244-55cd-58a0-9f2c-dcc2c518b1ae | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | dare | geben
9376bb57-4b27-5d7b-9d16-2bf2d7991850 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | parlare | sprechen
8c2f4cfe-07a1-564f-a5b5-ee270041978d | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | mangiare | essen
bc23ac51-e085-5f7f-a476-68c0c625d0a8 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | bere | trinken
8eb1fbf6-28b9-5141-8209-9305cdbdf025 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | dormire | schlafen
c327a567-7830-5273-9ce6-da1f3baa3c9b | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | lavorare | arbeiten
b1a85b34-9ff5-5a51-b3e8-de576b6f1414 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | abitare | wohnen
a6b83859-3929-5af7-8b91-c32d7f5cbb6e | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | comprare | kaufen
56df5a73-9c25-5474-881a-64881a50e506 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | pagare | bezahlen
902a5c11-26d1-5fb4-8c23-a8fe35db5f8c | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | cercare | suchen
0bd896e6-31ce-550d-afcb-389a13b0a80f | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | dimenticare | vergessen
3ff3e96f-793f-5dac-a564-4e71ac9e59c8 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | spiegare | erklären
7a6bd5e3-a997-5cad-95c6-c4f154d32db4 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | cominciare | anfangen, beginnen
c8f9aaf4-170b-5ac3-ab94-253d68ce19b0 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | iniziare | beginnen
03df22af-48fd-5091-ba02-12880ca7e1af | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | viaggiare | reisen
72584f4f-04fc-5902-8799-e2f0a8a6b5cb | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | lasciare | lassen, verlassen
d71a2c50-03e3-53bd-a43c-622d50aa8436 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | studiare | lernen, studieren
59b30b00-d610-5320-b3bc-f920b8a990a7 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | sbagliare | einen Fehler machen, sich irren
112418a5-7f6d-53b8-92ec-65525aaf34fb | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | trovare | finden
ba33c9be-0ada-5122-9f84-bde18f1b50c0 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | prendere | nehmen
fd56c1c6-b26b-5c86-bbf3-11fd7ea81f5f | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | vedere | sehen
0696cb2e-9279-534e-9ecc-53c65e486ffb | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | sentire | hören / fühlen
712a96bd-12af-533a-a28a-b6e41494cb29 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | capire | verstehen
5b336c2b-f872-53d0-a65f-c840f227529b | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | leggere | lesen
81f47af5-375d-5e7c-9afa-7b451443ce47 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | scrivere | schreiben
09e879cf-53ab-53b5-9abc-ca7512d2f148 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | aprire | öffnen
7d50711c-75bc-5899-9963-d08df79b7b4e | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | chiudere | schließen
3c7086e5-4247-5de4-9115-7cfd66a20f87 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | partire | abreisen / losfahren
28be931e-ce21-5ea3-8123-be83401a4e1f | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | arrivare | ankommen
942982d2-0d11-5d04-a9a7-df6bb7a27ca0 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | aspettare | warten
0ba333ea-388a-5fb3-b2d8-2f9d2bbd4f18 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | chiamare | rufen / anrufen
9a5b009a-db6a-51b4-88c9-fb9bee4b3346 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | ascoltare | zuhören
0e5cae8b-5cb7-537d-b947-5076eb1a007a | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | guardare | anschauen
130b90b6-8345-5e74-af3c-07e41e5954e7 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | imparare | lernen
67452052-d41d-5aea-a39c-4f2ff04ffac4 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | amare | lieben
4bd3eb2b-5fd9-587b-9072-da39274d3c99 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | piacere | gefallen
721d1826-816d-5ab3-8100-5b2738b1aa6e | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | uscire | hinausgehen
c7cc4b0b-6379-5d11-81cd-a4b84d25491d | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | offrire | anbieten, spendieren
66714887-b3b2-524b-b171-8008a9eb0333 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | presentare | vorstellen
bcfd513b-07a9-5b9d-83dc-98ce9ce82754 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | perdere | verlieren
6058cceb-33d3-5596-b478-6e81e75f121e | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | tornare | zurückkommen
bdf54fae-8653-5fed-89f1-26b6f0b1acc6 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | visitare | besichtigen, besuchen
f52e177c-de57-59ef-94f0-81252a9d45ea | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | tenere | halten, behalten
c0439008-a12b-5278-8602-0f2d59911c76 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | rimanere | bleiben
ad861765-229b-5297-a224-378322366f92 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | scegliere | auswählen
9b4f431e-804d-52da-955d-532a9b92aed3 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | volerci | brauchen (Zeit: ci vuole, ci vogliono)
c2ec4f41-71d7-55df-90fa-a009afb06db5 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | pranzare | zu Mittag essen
e091fe5f-4780-5ad1-96e6-e4a240794faf | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | accomodarsi | hereinkommen, Platz nehmen (Si accomodi! = Bitte setzen Sie sich / Kommen Sie herein)
36ade8d8-266a-5e26-81f9-1399900e6779 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | lavarsi | sich waschen
7d9257c9-f96a-5b39-829c-e5daf2151591 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | sentirsi | sich fühlen
dc647503-7865-41ba-b55b-69df054f7c88 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | ballare | tanzen
9b1e7c24-1233-461c-b78f-73da07903362 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | cantare | singen
d05721ea-8130-455e-93ee-2d5aba1e92e5 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | fumare | rauchen
fe5dc7eb-41c5-4685-8970-68499a1c7dd2 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | incontrare | treffen, begegnen
fb7899ec-8872-4d10-8a6f-28ea49d81bf5 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | insegnare | unterrichten, lehren
442dbbc6-a5b3-4f04-911f-f648adab4930 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | mettere | legen, stellen, setzen
9cf9d5a5-0ee5-4a02-b20f-708ef0b54ba7 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | morire | sterben
3f5b57f2-1931-411b-9f64-03fd5e5bb22a | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | nascere | geboren werden
ccd20665-f028-4d83-b974-79c977770a5d | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | spedire | schicken, versenden
9537f3e9-7548-40c4-b4cc-8bf9dac531e1 | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | suonare | spielen (ein Instrument), klingeln
5358eccb-3e94-4e31-8aab-faba233fec6b | 8860fcf3-ef5c-5c24-aa44-b8cf92b8fae1 | A1 | W | vedersi | sich sehen, sich treffen

# 🚆 Unterwegs & Reisen – Wörter (45)
b36ac937-08c3-58bd-95a1-9fc048b6ee95 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il treno | der Zug
e463915a-ef45-5360-b9dc-5ab2ae13ee5a | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'autobus | der Bus
977c44fc-8282-5de2-a47e-277953344341 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la macchina | das Auto
5a34f214-d7eb-5c79-900f-152f039f1633 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la bicicletta | das Fahrrad
6156d718-fd41-5d1c-a57d-1b6bcbe38d9e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'aereo | das Flugzeug
202a0870-04da-5f65-8038-f30bc8dbccb2 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la nave | das Schiff
5714ed70-8bf1-5574-9744-2370df36eeb5 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il taxi | das Taxi
25ff41af-e235-5b58-9bbb-282801fd8a7e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la metropolitana | die U-Bahn
f4ccc2ba-f1bc-5120-9130-aa324f9e13fd | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il biglietto | die Fahrkarte / das Ticket
612dcff6-7d58-59dc-b952-493ea5c2366e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il binario | das Gleis
dae83662-b05c-5c7e-a93b-47ab2cd9ff50 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la fermata | die Haltestelle
c1170500-e8a0-53d9-8db7-7fa3455409be | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la partenza | die Abfahrt
9123c326-f7f4-51ef-9d23-e75ad40ab8b0 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'arrivo | die Ankunft
cedb1f02-a8a4-5612-ba01-73b8d0daa063 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il ritardo | die Verspätung
aa8aa4bd-8dbd-5e0c-9278-382db8492b70 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la valigia | der Koffer
5c654fbb-d92d-51d7-b07b-002fb1d402a3 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il passaporto | der Reisepass
81bf4475-23da-5a21-a3d6-770f8e2753bf | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il viaggio | die Reise
6a2fbf9d-ee7e-5cb4-aa29-f1e9c7994a83 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | le vacanze | der Urlaub
4aa0a0b4-2acc-5744-92b3-2955e57b817e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la camera | das Zimmer
f33eaf46-edc2-5576-96c5-c64f7489a2c6 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la chiave | der Schlüssel
dc092926-2821-57fa-93b2-2fecb6e7f40a | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | solo | nur; allein
32d6ca47-5bce-57a4-8d89-bea326069523 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'andata | die Hinfahrt
a2785f9c-27c2-55e3-882c-56b9c60820f0 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il ritorno | die Rückfahrt (andata e ritorno = hin und zurück)
31bea6d0-2f48-52b2-85e5-af2545ba1019 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la vacanza | der Urlaub
b665479a-f654-5d71-9caf-bce6c7fd02b8 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | durare | dauern
54780c83-6a63-5767-a66d-44777006309c | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | noleggiare | mieten (Auto, Fahrrad)
04b312af-e659-54fc-b95f-35ffe50d150a | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | cancellare | streichen, absagen
c8b5d173-7707-53c2-8a3f-3f1a4433d0ee | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | diretto | direkt
961513cf-deb6-5756-8c1a-0213a35e7744 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il volo | der Flug
6a401384-0480-5b59-b3c2-e8c4c5e7cb2c | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la biglietteria | der Fahrkartenschalter
fe305a6a-4b13-58dd-a23a-b10f8c147ccc | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'orario | der Fahrplan; die Uhrzeit
f3fd3017-4de1-56b2-8b00-6173f031be5e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la coincidenza | der Anschluss (Zug)
c7d97df9-26f1-5b25-aa68-76de68e3e772 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | il bagaglio | das Gepäck
33fbfaf8-9e25-529c-a308-6640dd07f417 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | lo sciopero | der Streik
61ef7ebe-76f8-5e7b-aea7-b4c0cbc58d38 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la classe | die Klasse
c8a4b0ba-513f-5547-b1aa-d43b8d0706a2 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | convalidare | entwerten (Fahrkarte)
e69a3a78-f47f-58f5-ae1c-21bc1af343b2 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | scendere | aussteigen
b141b5c6-964e-5717-b674-437b1edb5b1a | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | salire | einsteigen
477b25db-8dec-5d44-91e6-99a74c37ddfe | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | prossimo | nächster
cd2e003f-ab3c-58b2-b94f-39de6e9a23cf | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | cambiare | umsteigen, wechseln
32b583da-7592-58d2-bf7e-819ed8bf89fa | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | in orario | pünktlich
a46670ed-834e-425c-be62-57cd9d913307 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | la moto | das Motorrad
d138e4c0-787f-4185-a6d9-5cb6bb2e6b85 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'estero | das Ausland (all'estero = im Ausland)
d5d3b331-22ec-49e4-a641-953b58acbc53 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'agenzia | die Agentur (l'agenzia di viaggi = das Reisebüro)
21f383d5-6416-4d71-8063-7ff2efcfc522 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | W | l'informazione | die Auskunft, die Information

# 🚆 Unterwegs & Reisen – Phrasen (41)
b397d6b1-99a3-5140-98f5-e609ccc46f5d | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Un biglietto per Roma, per favore. | Eine Fahrkarte nach Rom, bitte.
cc739d84-2a57-5c58-8a6f-f000a0522add | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Solo andata. | Nur Hinfahrt.
e304e455-602e-576d-9f56-553e6caec2b2 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Andata e ritorno. | Hin und zurück.
ffeb5d01-813b-59e3-b72d-1a542b6043cd | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | A che ora parte il treno? | Um wie viel Uhr fährt der Zug ab?
b9d96d1b-17c2-535f-8ce2-1400a6bb57f3 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Da quale binario parte? | Von welchem Gleis fährt er ab?
93247953-e393-58c2-9338-81e63da7efd5 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Il treno è in ritardo. | Der Zug hat Verspätung.
a9e6a70f-6051-5130-9879-292cbd91185f | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Ho prenotato una camera. | Ich habe ein Zimmer reserviert.
68a0d163-f57e-5907-bff4-4c5824dfcfcc | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Avete una camera libera? | Haben Sie ein Zimmer frei?
85c16e32-395c-5c83-8a2c-55f13774b9e8 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | A che ora è la colazione? | Um wie viel Uhr ist das Frühstück?
eb09d131-ae6b-502e-88a9-b3a1bc2d3674 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | La chiave, per favore. | Den Schlüssel, bitte.
4c5b6ce7-b031-56ba-bff6-228405fc566c | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Quanto costa un biglietto per Firenze? | Was kostet eine Fahrkarte nach Florenz?
3f71a113-165c-5b66-a8a0-ead44b17efe5 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Prima o seconda classe? | Erste oder zweite Klasse?
cbb5da4c-926c-57d2-88c1-2a5bccd587d8 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Seconda classe, per favore. | Zweite Klasse, bitte.
b9e74e79-1dd9-549c-b638-bacb44a67ad1 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | C'è un treno diretto? | Gibt es einen Direktzug?
05fa8a36-6262-5048-9006-eac072b609d7 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Quanto dura il viaggio? | Wie lange dauert die Fahrt?
952c80dc-17db-5419-830e-b363ca8e4542 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Dura due ore. | Sie dauert zwei Stunden.
bfd01daf-e6b0-580a-a5de-1f0c1f5d0ace | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Il treno parte dal binario tre. | Der Zug fährt von Gleis drei ab.
92e626cf-bfaa-5a45-a71a-983eaa945cf9 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Devo convalidare il biglietto? | Muss ich die Fahrkarte entwerten?
ce84863b-9c3a-57bb-9b30-52d098a87608 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Questo posto è libero? | Ist dieser Platz frei?
1bf639ab-fedb-54c1-8277-d2d41ec8829f | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Scusi, questo è il mio posto. | Entschuldigung, das ist mein Platz.
f9dbed73-0078-58a5-9f0b-f6578389b826 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | A quale fermata devo scendere? | An welcher Haltestelle muss ich aussteigen?
f0ba9edd-551e-5f38-8c14-95c1dda2a3d3 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Mi chiama un taxi, per favore? | Rufen Sie mir bitte ein Taxi?
79fd0fcc-12a6-5e9d-8a8a-fb359212c8af | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Alla stazione, per favore. | Zum Bahnhof, bitte.
52eaf40f-89c0-551d-b978-1a2cab17ec41 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Il volo è cancellato. | Der Flug ist gestrichen.
a0b931a3-9edf-5ed6-af7d-7b6b43d97ad1 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Oggi c'è sciopero. | Heute ist Streik.
2ea138ca-2a1c-5ffa-9563-0d861bbc7d73 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Ho perso il treno. | Ich habe den Zug verpasst.
6bdb3e24-19e7-5959-9f22-569f7a2ad852 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Dove posso noleggiare una macchina? | Wo kann ich ein Auto mieten?
07294376-d746-5fa0-8f77-69bb229a66b6 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Viaggio spesso in treno. | Ich reise oft mit dem Zug.
995a3494-cebe-54e7-a65c-7bd0930fafeb | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Ho solo un bagaglio a mano. | Ich habe nur Handgepäck.
412931e1-f5dd-518a-8a74-c22293ba888c | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Buon viaggio! | Gute Reise!
802f8c67-d159-51ef-8688-2648c22a1dab | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Vado a Roma in treno. | Ich fahre mit dem Zug nach Rom.
ab55c177-2a71-5a72-b52d-4eafdf16a7d5 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Vieni con me? | Kommst du mit mir?
4134c08a-52f4-5213-90b2-af3165644658 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Il prossimo treno parte alle dieci. | Der nächste Zug fährt um zehn ab.
d4a32b6b-fffc-58f8-88e8-b540a6565ec9 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Devo cambiare a Bologna? | Muss ich in Bologna umsteigen?
e5737574-8ec3-5e5b-a082-b177294f80ed | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Il treno è in orario. | Der Zug ist pünktlich.
b79f0fcc-8c9b-56f2-8122-2d7fd700b95d | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Andiamo in vacanza al mare. | Wir fahren ans Meer in den Urlaub.
fe1501c7-b9c7-5491-879b-2f21aaa5de6e | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Vado al lavoro in bicicletta. | Ich fahre mit dem Rad zur Arbeit.
bd5068ee-34a8-5313-888e-10362a01e811 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Esco di casa alle otto. | Ich gehe um acht aus dem Haus.
1679d45d-cd85-50b9-ad9b-1ac7a1d46983 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Da dove vieni? | Woher kommst du?
5a004cfa-005f-5e1f-9dbc-389eebfc3075 | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Vengono domani. | Sie kommen morgen.
3b619203-bdd8-5c9e-a289-f9117a7efadd | 2a7db0a7-7f51-5cb8-ba2d-4d69bb6f8926 | A1 | P | Dov'è la fermata dell'autobus? | Wo ist die Bushaltestelle?

# 🏨 Im Hotel – Wörter (42)
4ecc1514-595b-5b5b-8c07-085b12d43433 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la casa | das Haus / Zuhause
1b8284c6-348c-505e-8cdc-c054e438d095 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | l'appartamento | die Wohnung
e9384a01-341d-540d-bf8a-f8aa05b26a70 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la porta | die Tür
df44f0f3-e241-51f4-8b8a-9b0b0c8b222a | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la finestra | das Fenster
dbc05723-2ae6-5303-ab4f-68254b57b879 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la cucina | die Küche
65b1e60d-c8c0-56c1-97b9-8dcd8e3bb3a7 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il bagno | das Bad
12945b46-52fc-5a5b-924a-157527662757 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la camera da letto | das Schlafzimmer
ade5ad2c-c98e-5e1b-adfc-877522f3e87a | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il soggiorno | das Wohnzimmer
b3da2d9f-b809-57a9-9005-8e98389e9320 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il letto | das Bett
1a87b301-889b-5daa-b96d-b6ee661d963c | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il divano | das Sofa
d02298fc-ee3e-5d67-a5e6-23c5a4708a2c | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la luce | das Licht
8808a88b-1332-5291-ae61-bee9efaaf183 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il giardino | der Garten
b6c67f9c-cc8f-5f52-b96e-0d0d91cc98c5 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il frigorifero | der Kühlschrank
61299132-2663-5f02-a08a-2394bebe71df | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la doccia | die Dusche
2327f916-83b1-581a-92b0-388e799bbca1 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il telefono | das Telefon
ef700d1a-afaa-5c6f-983e-44ed59374534 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il cellulare | das Handy
5564a01d-ae7f-5cf8-9a76-b4966e8f1f95 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il computer | der Computer
c4d56c05-a317-541d-ba04-d27c198668c4 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il libro | das Buch
bd9e34a5-2fb5-5007-99c6-d83c3b28fd27 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la lettera | der Brief
8b9f9f3a-f3b7-5384-a024-b37d408a890e | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il balcone | der Balkon
713b2bd0-b24d-5aae-88b2-bd6e1f833f7c | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il rumore | der Lärm
8813bc6d-0561-548f-8f2a-cfc0cb577e1a | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il wifi | das WLAN
62de2c38-f074-5058-a4a2-f221bc1efad3 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | incluso | inbegriffen
d4823eda-49e7-5625-a882-13133e4d5c42 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | potrei | ich könnte (von potere)
09b077b0-05dc-5cbf-92e3-df414aa4d769 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | mancare | fehlen
ae5de95c-98d5-5aa3-b4b2-0de900fe3ca8 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il parcheggio | der Parkplatz
6cef5725-98a2-5796-94fa-fd139d7c261c | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la carta igienica | das Toilettenpapier
a9e4b6e6-7f24-5066-9b4c-0540d11963d9 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la reception | die Rezeption
3f9b547b-b46a-5c96-9b6d-59fedd6e2d10 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il documento | der Ausweis
b1214d9f-829f-530a-b4e4-456b7ad673ec | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | l'asciugamano | das Handtuch
73af8385-3985-560b-b5ae-aeab4f0141b2 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il cuscino | das Kopfkissen
fd0f3f85-8698-58ab-be4d-dfe05296d0c9 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | l'aria condizionata | die Klimaanlage
8cdc4334-cbfd-52df-ae18-810d6b813fb7 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il riscaldamento | die Heizung
3b3c1beb-d828-56e0-bcae-435edf040cc5 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la piscina | das Schwimmbad, der Pool
06386f24-520b-5710-9416-24b8235dcdf6 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | il piano | das Stockwerk
a5f9f5ef-dcaf-508c-b25a-dd504eee8331 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la password | das Passwort
ead183bb-33bf-54d0-a37f-8afd0a606b2e | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la camera singola | das Einzelzimmer
7dcfd6c3-40a7-5c92-8d84-4d946460fa3f | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la camera doppia | das Doppelzimmer
c1409c25-a942-5a46-8e11-374363cd8c37 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | la colazione inclusa | Frühstück inklusive
146249a5-53b1-5f81-ac4d-57cc51fc12fc | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | l'ascensore | der Aufzug
55f1f124-35fc-53dd-948e-60ba0557e7c0 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | funzionare | funktionieren
c9126fe7-6476-4244-88ad-c92d16bf3d83 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | W | l'hotel | das Hotel

# 🏨 Im Hotel – Phrasen (28)
d52c2623-f078-5516-a792-e58a7d25af36 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Buonasera, ho una prenotazione a nome Weber. | Guten Abend, ich habe eine Reservierung auf den Namen Weber.
441348f2-a613-5621-b3b0-a95bcb274975 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Per quante notti? | Für wie viele Nächte?
a4a38429-8fd0-5fb1-9f08-fa4f5e88ccf0 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Per due notti, fino a venerdì. | Für zwei Nächte, bis Freitag.
aa29590c-94a5-5d27-987c-68e780592968 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Un documento, per favore. | Einen Ausweis, bitte.
848d1be1-0ed6-5737-903b-a52a8104b19a | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Ecco il mio passaporto. | Hier ist mein Reisepass.
442c31ae-4dbe-5933-be79-4be1bdd609bb | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | La camera è al terzo piano. | Das Zimmer ist im dritten Stock.
31aa9502-ace3-5b8f-bca9-fa690fd62d25 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Qual è la password del wifi? | Wie lautet das WLAN-Passwort?
5079c828-0a48-5990-96b4-f93b510f119a | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | A che ora devo lasciare la camera? | Um wie viel Uhr muss ich das Zimmer räumen?
2a01025a-e313-5f6c-a556-2fbc4eb1e6ef | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | C'è un parcheggio? | Gibt es einen Parkplatz?
f3570ddc-b5d1-50b1-aae8-b00716a4cb46 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Avete una camera più tranquilla? | Haben Sie ein ruhigeres Zimmer?
1826beb4-338b-5670-aef3-b9a8509331bc | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Potrei avere un altro asciugamano? | Könnte ich noch ein Handtuch bekommen?
0c634f29-58d6-5fd1-8fef-cb9f56e3d52b | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | L'aria condizionata non funziona. | Die Klimaanlage funktioniert nicht.
9119fd79-39af-5f87-9d35-9f011bde6a17 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Manca la carta igienica. | Es fehlt Toilettenpapier.
eafcc11c-b7c0-5162-9a37-8234e336517f | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Vorrei pagare il conto. | Ich möchte die Rechnung bezahlen.
d35a32c3-7951-5738-b06e-ef4f6e7bc1dd | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Posso lasciare qui i bagagli? | Kann ich das Gepäck hier lassen?
4ff14df5-8b0f-51a4-b22f-63d321b35425 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Mi può svegliare alle sei? | Können Sie mich um sechs wecken?
f0724dd7-bb11-5452-bd90-369875543302 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | La camera è molto bella. | Das Zimmer ist sehr schön.
c33c7cb8-2863-5137-8cc8-75c4a5f49c01 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Grazie di tutto, arrivederci! | Danke für alles, auf Wiedersehen!
042bc729-bc1d-54a8-bba6-34b06539137c | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Vorrei una camera doppia per tre notti. | Ich hätte gern ein Doppelzimmer für drei Nächte.
f1343d29-b96f-5a61-b408-69b8940f55f4 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | La colazione è inclusa? | Ist das Frühstück inklusive?
6ded35fc-01e9-501e-b501-39e7f4f8c18d | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Posso lasciare la valigia qui? | Kann ich den Koffer hier lassen?
be453cca-ce92-5b29-93e9-cf752c73569b | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Devo pagare adesso? | Muss ich jetzt bezahlen?
52a57256-dba5-5ffb-a8c4-e7dfcc3619f6 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Vogliamo una camera con balcone. | Wir möchten ein Zimmer mit Balkon.
1df1470e-1858-50c8-81c3-11f5b558eef4 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | La doccia non funziona. | Die Dusche funktioniert nicht.
a6587a7f-49b9-5c72-b148-2edcfd5380ec | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Dov'è l'ascensore? | Wo ist der Aufzug?
6176d099-28d4-5760-8abc-bf8eaa605e65 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Può chiamare un taxi? | Können Sie ein Taxi rufen?
2f8b6e4d-514f-5609-a7c6-d674fb9353ba | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Potete aiutarmi? | Könnt ihr mir helfen?
466132c4-0667-5419-ba12-7a29adefb865 | 6e40ce93-15bf-56b1-a2d8-a15080795a32 | A1 | P | Non posso dormire, c'è rumore. | Ich kann nicht schlafen, es ist laut.

# ⚽ Freizeit & Wetter – Wörter (64)
043755f2-ee84-512a-b3d4-3fa0f11168ed | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il tempo | das Wetter / die Zeit
54f9e96d-9cde-5ab7-84b5-ebb68ad19ba7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il sole | die Sonne
c6b5b436-9c77-5eb6-8219-5538f35f1fc7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la pioggia | der Regen
7620ee50-d49a-517f-bbe0-6e4ce3bed470 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la neve | der Schnee
00231aff-db83-5411-bd6f-7639288a41cf | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il vento | der Wind
f598fc47-e412-59ca-a25e-1b96d6eb60b2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la nuvola | die Wolke
820f29bc-c728-5ccf-896e-7c0751734c08 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il cielo | der Himmel
acb578d3-a693-5fff-9a2b-b02848da7560 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'albero | der Baum
004d4534-3179-5233-b619-2733dfd9959c | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il fiore | die Blume
ae3410ff-9991-595e-a6e0-5d8b9686fdc1 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il cane | der Hund
d275bd15-5a02-5cb7-9cb6-779153134c1b | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il gatto | die Katze
1889d8f2-635a-5f76-9f43-0a8998d7ab70 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'uccello | der Vogel
1b088807-1745-5252-af60-334d0d73db88 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la primavera | der Frühling
c37a9cbb-2565-5477-80b3-e91a346acbdb | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'estate | der Sommer
bab2f4d0-9a25-530c-81a0-a866aad09108 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'autunno | der Herbst
77bf0f65-66bb-5341-8a10-005bc62df041 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'inverno | der Winter
1e8651da-c553-552c-b104-004cf0945ff0 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il lavoro | die Arbeit
b4d0db14-239b-5d37-ac3e-4ad62b6910f7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la musica | die Musik
e6b5a1d4-057b-5844-b78f-c25753e82d67 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il film | der Film
e8b7d15e-6320-57cc-a80f-77c7140b4602 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il cinema | das Kino
3c9db22f-47eb-5d6c-a719-a71ee9ddc944 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il teatro | das Theater
689497d2-21b5-5433-8cbe-5522b39d02ca | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | lo sport | der Sport
16ae7450-ee16-5b4a-8711-36885bd5c05e | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il calcio | der Fußball
18bfbaba-dee9-5ac7-905f-e238c13233fb | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la partita | das Spiel (Match, z. B. Fußballspiel)
27b3bfad-c88b-5be2-ae9d-2ede88c21b54 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la canzone | das Lied
f736f887-b04c-54a3-b403-10e755d85b70 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la foto | das Foto
a32434e2-685f-53a3-9b6f-01f10b3dc380 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la lingua | die Sprache
47f578c2-21ec-502f-86d3-316586847a58 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'italiano | Italienisch
6869c46e-dae5-55d8-bfb5-502a08162723 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il tedesco | Deutsch
fc69650c-0e45-5552-b44e-8f339cb623fa | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la parola | das Wort
21cea311-2c05-59d0-b5f8-a086e16e5884 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la domanda | die Frage
773e4e6c-bd64-56dd-9442-90aec434f0e2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la risposta | die Antwort
09063df2-df0d-5613-9127-5ff4eaf97546 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il nome | der Name
c5148409-b1e7-5b51-9012-85b590ed30f0 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il problema | das Problem
0a65e255-52d2-51fe-9b83-4aa1ffc7858f | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'idea | die Idee
4dd4d7f0-b179-5ac9-be8d-cde7f51710fc | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la festa | das Fest / die Party
5ac68276-93d6-5c7f-ac2b-633c18590dee | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | soprattutto | vor allem
b857619e-7774-57d2-939b-7b4b44e04ed2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il grado | der Grad (Ci sono trenta gradi. = Es sind 30 Grad.)
ed3832d6-d40c-5ff2-8c6e-06c0c283972c | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'ombrello | der Regenschirm
9a5ae8e6-0430-51c3-8733-5f631a014ef3 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | d'inverno | im Winter
424cbd11-cb99-5b72-9b16-02edff2baba1 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il gioco | das Spiel (zum Spielen, z. B. Brettspiel)
a7dcce75-ca7f-5c66-b69b-a662f215c6a6 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | cucinare | kochen
9a94f71e-dad8-5750-a8fe-014a6bed5bc7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | mostrare | zeigen
1e811fa4-9366-5474-b28e-66aa18a19532 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il tempo libero | die Freizeit
2cde051e-b9a5-5f63-b43b-4a687feb4f6f | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'hobby | das Hobby
0534e406-52b1-5d24-9468-7bd25968cba2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la spesa | der Einkauf (fare la spesa = einkaufen)
117fa031-e0f7-5bbf-8b2d-9984db8c6e83 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il concerto | das Konzert
94564c1f-bc24-50e3-958f-af3b016cce62 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la mostra | die Ausstellung
792d6b33-2f89-5dfc-b9ad-2241ef139ee2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | nuvoloso | bewölkt
09b19543-9fd1-515f-8153-c4c5c45b53ea | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | scorso | letzter, vergangener
b42d187e-80a0-548c-8b97-0a58e336cff7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | giocare | spielen (Sport, Spiel)
59021675-dc09-51bb-a507-a314fb30e412 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | nuotare | schwimmen
8e457f4e-6b73-55cb-89c1-24f2b749f924 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | camminare | gehen, wandern
1e17c6c9-5910-5acb-a087-145d8b8ab585 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | spesso | oft
8ad629a0-711e-5391-b297-698b189d9d8d | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | qualche volta | manchmal
ed8a241f-a048-51e7-8191-313811612bbc | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | non … mai | nie
ce3c5bee-95a2-5072-9175-2149fe8e45e5 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | piove | es regnet
174004ed-1108-5ee8-a823-2b2678b1f6f5 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | nevica | es schneit
66813a44-14bd-4d87-970b-b2aac191ecd0 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la radio | das Radio
0d48e9c3-2f5f-4916-bcdb-6da6277980b2 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la tv | der Fernseher, das Fernsehen
346d30c1-897d-4efb-aca2-c77858596f5f | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'arte | die Kunst
002c6b7c-2e36-46a1-b163-c08da675a2e3 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | l'animale | das Tier
fcd9e38e-4595-4cae-a9d7-0d454f155503 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | il quadro | das Bild, das Gemälde
def73598-f377-4fd2-9aa1-0a5dbbf635de | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | W | la pianta | die Pflanze

# ⚽ Freizeit & Wetter – Phrasen (25)
0b257213-3f48-5f50-ab7c-3d4c6efbd9a4 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Che tempo fa? | Wie ist das Wetter?
fe029017-62c3-56da-ad4f-1339147bb145 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Fa caldo. | Es ist heiß.
c3629889-5dd8-517a-bfcd-77b2896e198e | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Fa freddo. | Es ist kalt.
31ed6204-686b-5b64-874f-952b64fb07f8 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Che fai stasera? | Was machst du heute Abend?
841ac179-5b38-50fc-b30e-9c1b242fc98d | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Il caffè è caldo, ma fuori fa freddo. | Der Kaffee ist heiß, aber draußen ist es kalt.
a24209ad-0bee-5e0e-8601-b3c561402756 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Che cosa fai il fine settimana? | Was machst du am Wochenende?
dcee4181-8d16-5fe1-8a60-085808706154 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Mi piace fare sport. | Ich treibe gern Sport.
61bf0077-b400-5efb-9f6d-984818d51964 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Faccio una passeggiata nel parco. | Ich mache einen Spaziergang im Park.
f82f9fe3-1727-5530-a953-f6a998e329fe | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Andiamo a un concerto? | Gehen wir zu einem Konzert?
769c33a3-e89e-5bbf-add6-40da975d7cf7 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Volentieri! | Gern!
19c2e62a-2e02-5c00-bc20-a3e4bdf9a5d9 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Oggi è nuvoloso. | Heute ist es bewölkt.
21357b79-af5f-5a81-a5ee-460270690542 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Che bella giornata! | Was für ein schöner Tag!
5e9ffe94-d792-540d-b0ef-e63f818fd9ec | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Fa troppo caldo per me. | Es ist mir zu heiß.
1a80c2e7-3d75-506d-91ca-9a166b689b53 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Nel tempo libero leggo molto. | In der Freizeit lese ich viel.
2b4013d7-344d-589e-8e47-211771b27c2e | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Gioco a calcio il sabato. | Samstags spiele ich Fußball.
c594f3a2-a0c1-5c7a-9da8-d14cba1478bf | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Vado spesso al cinema. | Ich gehe oft ins Kino.
3da7250f-d92d-51de-9743-0a672044f925 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Qualche volta faccio una passeggiata. | Manchmal mache ich einen Spaziergang.
d96be7ae-6542-55e7-af7d-60373a22fb82 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Non guardo mai la televisione. | Ich sehe nie fern.
87a6268f-3d4f-57e3-bd13-323a5d11d45a | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Oggi fa bel tempo. | Heute ist schönes Wetter.
f80d3c72-a2ff-5b00-99a7-94fe50ab01e1 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Domani piove. | Morgen regnet es.
13b19b02-efc6-57a5-8aba-b27c43994e73 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | In inverno nevica in montagna. | Im Winter schneit es in den Bergen.
108c2b61-b9d0-5c42-8c7b-f46f02d83340 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Ascolto la musica italiana. | Ich höre italienische Musik.
23178099-66a6-5a7d-a070-f89c17aa48b9 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Che cosa fai stasera? | Was machst du heute Abend?
478c3391-943f-5aae-b9a6-bcd9b5ff6b99 | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | Preferisco il mare. | Ich bevorzuge das Meer.
7b638a50-9c94-5164-a9ad-d39155cd17ce | d5d371fc-dc9e-55b4-b39c-24b9a8eab904 | A1 | P | La domenica dormo fino alle nove. | Sonntags schlafe ich bis neun.

# 🩺 Körper & Gesundheit – Wörter (47)
7000a71c-be04-520c-a136-db340b98d0cc | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la testa | der Kopf
02f06b84-24c7-56e9-98fa-afc22338509c | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | gli occhi | die Augen
78ca19da-9c85-5645-b879-7336b50f6f4f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il naso | die Nase
d1bef902-df95-501b-a599-22457a622f05 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la bocca | der Mund
01cb20be-36d4-59ee-b0b9-ace8fd9e892e | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | l'orecchio | das Ohr
81f339f1-7f1e-5fa3-9d14-a94b34a43803 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | i denti | die Zähne
2d3e6157-e1cc-5e71-b59d-eb0f1b15e58f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il braccio | der Arm
bfdd3319-8cf5-5d2c-bcf1-61ca680e25b4 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la mano | die Hand
fb346e63-7382-5ac3-a6d2-15c4e0a2ed54 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la gamba | das Bein
bfad455b-0916-5096-b619-392ae920b95a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il piede | der Fuß
e9b0f7c2-1dff-5ec7-a35e-7a9c10bfd04a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la schiena | der Rücken
e66b2896-fe18-505f-912c-ae5b5beed68d | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | lo stomaco | der Magen
145f6982-781e-5d0e-921f-3ce1dc284209 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il medico | der Arzt
d5f284e0-15c3-534d-a3aa-7e2297440408 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la medicina | das Medikament
70e03c78-a1ec-55ae-8993-612b9ba2bd0a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il dolore | der Schmerz
68faa3c9-3f70-5312-9cbf-66d0a897602f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la febbre | das Fieber
2362f83c-3f74-5a19-9344-0322ae395961 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | malato | krank
8750965c-42ce-5192-af09-7e1438c7c33c | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | sano | gesund
6deff447-ac22-5cd6-94cd-3e26f0866b08 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il dito | der Finger (Mehrzahl: le dita)
d2c47198-0818-5368-9d3f-4eb9c509e284 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | fare male | wehtun
7e048480-8089-5f81-8480-451be63ce3f1 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | meglio | besser (wie: es geht mir besser)
bd444f32-5fdb-54b6-be85-e01aa762c3fa | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | dentro | drinnen
d1a62b64-f2a3-589f-91be-0db4acadbcd0 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | male | schlecht (wie: mir geht es schlecht)
5f92d346-c0be-53bb-a89d-809132d6f420 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | l'aiuto | die Hilfe
84b7a5b7-c117-5ba8-911a-6a40e59f9698 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il bisogno | das Bedürfnis (aver bisogno di = brauchen)
cdbe8f17-f8c3-5c4a-a6af-b09a42a22b9a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la sete | der Durst
2f3c4374-3536-528c-8556-411b3d05f9ff | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | pronto | fertig, bereit; hallo (am Telefon)
e2c066cb-2d46-5828-8e4a-184cf89a3cac | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | guarire | gesund werden
77d05912-4eb6-5219-a6b7-88664c719ada | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | farsi male | sich wehtun
4b665201-62b5-5723-aeb1-b48052f88cb1 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | l'ambulanza | der Krankenwagen
26e268ea-8202-54b3-b23b-079e29a80217 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la penicillina | das Penicillin
781a23d4-b2cf-5035-8581-c53543987217 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | allergico | allergisch
9059e395-3163-5161-8594-0b8e81b73a4b | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la farmacia di turno | die Notdienst-Apotheke
d087ff66-abde-5175-a083-a02dd26dd9e3 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il farmacista | der Apotheker
d7b35426-441a-5c2a-9d87-57c0216ffdda | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la pastiglia | die Tablette
53ea7ce8-1bd8-5689-8085-815bf3154c10 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | lo sciroppo | der Hustensaft, der Sirup
bc15e658-2704-5a1c-9a21-39fc2b09ebca | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | l'allergia | die Allergie
73e647bd-18d3-5dfb-824f-f48d55325d66 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il dentista | der Zahnarzt
8af7df00-cbc5-5608-b456-1c80869dda77 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la gola | der Hals (innen)
f509cd8d-89c5-572b-a935-0d98efa297d2 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la pancia | der Bauch
041fbc53-13c0-517f-a02b-de55849fb14f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la pressione | der Blutdruck
24ba64a0-8e2e-5329-b2e9-07c4aa07ef45 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | grave | schlimm, ernst
6bf8fdc2-d787-544d-8528-50fa4bcf8de9 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la tosse | der Husten
375760ca-2ec2-50f7-a47e-f7af1af739b5 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il raffreddore | der Schnupfen, die Erkältung
81c000a1-aac7-542c-9977-83694acca702 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il mal di testa | die Kopfschmerzen
0cd878c8-6989-593b-a867-33422ce120e9 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | la ricetta | das Rezept
8a3f2a4e-41d4-529d-a2e8-1ff6b629cb8b | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | W | il pronto soccorso | die Notaufnahme

# 🩺 Körper & Gesundheit – Phrasen (34)
dc1d9856-8cd3-59dc-b91d-92755645f1ab | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho fame. | Ich habe Hunger.
b73ddbfe-37cd-53bb-b796-7b5a184b8e76 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho sete. | Ich habe Durst.
9020ab36-e55c-523c-8e4d-562b7fee7f4f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Sono stanco. | Ich bin müde.
db37dc1f-ec0f-51fc-890a-7c4be53293fa | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Aiuto! | Hilfe!
2e0c2ed5-7ac5-56ac-9c37-b98a939beaf4 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Chiami un medico! | Rufen Sie einen Arzt!
74e2fb6e-38d5-56b4-ba99-cb7bc5ad998a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi sento male. | Mir geht es schlecht.
c5dae03f-4259-511f-86c5-7eacde68167e | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi fa male la testa. | Mir tut der Kopf weh.
81e3b189-845a-5ea4-ad32-b961fc4eaf1d | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho mal di gola. | Ich habe Halsschmerzen.
3a8cac6d-9dfe-5e04-b796-717e0eee209e | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho mal di pancia. | Ich habe Bauchschmerzen.
584709dc-d731-5738-b379-261ffee2302f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi fa male qui. | Hier tut es mir weh.
0b2e5cdd-7fc4-5d10-bb00-e82d6bb7c6c0 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Da quanto tempo? | Seit wann?
ae520ac6-fc85-534e-808d-68495c309752 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Da tre giorni. | Seit drei Tagen.
581fea6e-8e15-59df-845c-571bdca0313a | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Sono allergico alla penicillina. | Ich bin allergisch gegen Penicillin.
9286b547-510c-5b45-9b16-5decc4cd717e | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ha qualcosa per il raffreddore? | Haben Sie etwas gegen Schnupfen?
61158e3b-95d6-5776-8812-49fd2a1949db | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Quante volte al giorno? | Wie oft am Tag?
ae08bfaa-c84a-510e-95a4-6fade50d62ae | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Due volte al giorno, dopo i pasti. | Zweimal am Tag, nach dem Essen.
150e71bf-885a-561f-880d-ea0a65e10aac | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho bisogno di una ricetta? | Brauche ich ein Rezept?
a44ba225-2ff9-5302-990d-67257e60a742 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi gira la testa. | Mir ist schwindlig.
847206d9-91b2-5870-bcd9-4dd95a9ab75f | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi sono fatto male al piede. | Ich habe mir am Fuß wehgetan.
eead091d-c351-5d0a-8390-63f12572a620 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Non è grave. | Es ist nicht schlimm.
7d60dc58-7966-5ce1-b80f-93c92d0166ab | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Devo andare dal dentista. | Ich muss zum Zahnarzt.
3943f3a9-4eb0-5d39-8354-ab73e6aeedf5 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Chiamate un'ambulanza! | Ruft einen Krankenwagen!
99cc3f1e-440a-5dcc-9a80-9d1b08c21d32 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Guarisci presto! | Gute Besserung!
4af21b86-9cd8-5ee3-b1c9-2bbdcdb6362b | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Non sto bene. | Mir geht es nicht gut.
7cc148f5-3ad3-58ae-be29-72c7db432f70 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho mal di testa. | Ich habe Kopfschmerzen.
2a2c3ea9-9e9c-5e8a-bbce-49e4d18bf5c7 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho la febbre da ieri. | Ich habe seit gestern Fieber.
24c69ed3-b598-5b97-a346-fd80dcb5e9a5 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho il raffreddore e la tosse. | Ich habe Schnupfen und Husten.
0e74fbf9-1120-5230-930c-3f82cad7ac23 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Mi fanno male i piedi. | Mir tun die Füße weh.
3c255a53-e1b2-590d-b1e9-b98abf90e0bd | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho bisogno di un medico. | Ich brauche einen Arzt.
19ffade9-1028-5db6-a750-31677a65b05b | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Devo prendere questa medicina? | Muss ich dieses Medikament nehmen?
b7fe73fe-b8fd-5df9-b125-63a20973ad44 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho freddo. | Mir ist kalt.
7c7b0536-243a-55f7-b3b1-8a0b34730e84 | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Ho caldo. | Mir ist warm.
c9d3fa4f-1100-50d0-8db2-2043aa6c57ad | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Sto meglio, grazie. | Es geht mir besser, danke.
d47fa9e8-462b-59d5-a4b0-3e67bee4c3ae | 317b0653-99d6-510e-a888-0f65338d3ece | A1 | P | Dov'è il pronto soccorso? | Wo ist die Notaufnahme?

# 🎒 Schule, Büro & Post – Wörter (11)
2cd85fe2-2313-450f-991e-7151442a060e | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | l'alfabeto | das Alphabet
c3d2f8a7-f7ca-447f-96b2-220e460505f2 | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | la penna | der Stift, der Kugelschreiber
c2877220-adc6-4e51-8394-5f06a55a7abd | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | la matita | der Bleistift
f6a8f007-bbef-4b30-9592-3e38f207e96e | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | il quaderno | das Heft
89d1aaae-1890-4848-9347-fedea897e45e | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | l'esercizio | die Übung
737ad2d5-119e-405a-9643-ed2c8aa56908 | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | il corso | der Kurs
393f6712-cf7f-4b16-bc6a-f9f7ccf2e36f | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | l'insegnante | der Lehrer, die Lehrerin
83cf3cfa-ff1e-4a0a-9b8d-b6c12aaf39dd | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | l'e-mail | die E-Mail
c6199036-750c-4638-be72-45b0772c3b2f | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | la cartolina | die Postkarte
6b2c7ead-1317-4487-8388-2b7fdf514099 | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | la busta | der Umschlag
7786bf23-510e-49d8-9d55-51e58e080d5e | 8f9119f3-c340-4a15-9ed9-9a1828ee0f5d | A1 | W | il francobollo | die Briefmarke

# 🔗 Präpositionen & feste Wendungen – Wörter (92)
e69969f7-b98c-5fa3-a6f4-37c10d8a667e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | a | in, nach, zu, um (Uhrzeit)
0b2ce001-5de3-515a-82a7-29565106ff6c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | di | von, aus
568d84fc-01c2-58ab-87b3-daa844e2fc3c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | da | von … her, bei, zu (Personen), seit
7715faf9-c236-5145-b95d-d8c45dec296e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in | in, nach (bei Ländern)
f4e3a1bd-a8ec-5844-b88e-2ec39f129e28 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | su | auf, über
376af3f1-f672-583b-9a69-7851cf0cf4ef | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | per | für, nach (Ziel)
23402e5d-1228-51c2-ac04-1989fb32506d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | tra / fra | zwischen; in (Zeit: tra due giorni)
8bf91323-072f-5363-bd90-b2cb3ba184b0 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | al / alla / ai / alle | zum, zur (a + Artikel)
bc637e9a-5da1-5c0e-9da9-8463421c20bd | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | dal / dalla | vom, von der; bei (da + Artikel)
0b267bae-6601-5270-96a9-86394c476026 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | nel / nella | im, in der (in + Artikel)
837fb5ac-465d-54c4-86e9-d153662c3760 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | sul / sulla | auf dem, auf der (su + Artikel)
143e1bdb-ba78-5817-92aa-c0b042a4e9d3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | la giornata | der Tag (wie er verläuft)
60c1c262-3aeb-5155-ab41-2befc938ae71 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | aiutare | helfen
97ce1231-3870-567a-86ac-41957cfa6175 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | pensare | denken
ab963964-1b0a-544a-9fbc-fbd7e5b347ea | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | credere | glauben
29c7e8e3-b907-5c77-9998-23c5caf6799e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | continuare | weitergehen, fortsetzen
5dbb2485-6f6d-586a-bf35-6e849c4d8d6d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | cenare | zu Abend essen
0246b85a-56e1-5cf7-9f73-ad3adcb3e16b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | contento | zufrieden, froh (weiblich: contenta; contento di = froh über)
c845bbe4-d9a4-5fdc-aedc-21fdcc712828 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in centro | im Zentrum / ins Zentrum
1d8c45bc-31ab-57ac-ade3-746539137f7e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in città | in der Stadt
53f3a68d-1dcd-58dc-987b-dad070d1fd77 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in campagna | auf dem Land / aufs Land
ec1f07e8-c5ce-5a18-b83f-3aefc78e2933 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in montagna | in den Bergen / in die Berge
28cbf0d8-277a-5434-bdf0-93f3fdb6185a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in vacanza | im Urlaub / in den Urlaub
3a89e0e4-f77c-5e56-a927-4a209786e043 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in ufficio | im Büro / ins Büro
663e41d9-f196-58f6-89be-d19c75dce2dd | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in banca | in der Bank / zur Bank
21675671-5caa-5518-8643-557cdcce5e4d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in farmacia | in der Apotheke / zur Apotheke
93d0ef48-1224-5c65-b7f0-1dbef5f7cad6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | all'aeroporto | am Flughafen / zum Flughafen
8d3755fb-7840-5252-9651-0f195881803c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in macchina | mit dem Auto
08433111-a467-5a6e-ab11-63a5ecb09a07 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in treno | mit dem Zug
8fad8603-7714-51f7-96f2-b53d6150f5f3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in autobus | mit dem Bus
1151467e-37a1-5a32-9048-e2a87b1815ef | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in aereo | mit dem Flugzeug
a0611ecd-b921-5ab4-8555-d7ee0f6301b2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in bicicletta | mit dem Fahrrad
60d3459f-1290-5bcb-90ca-9f6f5f8d5331 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in estate | im Sommer
6ae0e16d-f3e0-5a75-8cb4-0c141798bbe5 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | di mattina | morgens
2eaadca0-ea09-52bb-a56d-a80f63cb0fd3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | di notte | nachts
c216121c-28b2-5e8a-84c7-a33de7945e6d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in ritardo | zu spät, verspätet
e3216ac8-5069-518a-9dda-f65ae0e9bfd8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in anticipo | zu früh
1b7a7253-6421-5ce7-a510-0fc5fc267fa9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in tempo | rechtzeitig
088d2388-ca38-5177-bc1b-31c03794dbec | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | la crema di pistacchio | die Pistaziencreme
d9655164-d523-57e1-b04c-fe3431633f82 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il gelato al cioccolato | das Schokoladeneis
572b7fe6-7a99-5362-9e43-b5f8bd53e7b5 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il panino al prosciutto | das Schinkenbrötchen
eeff24f8-6d19-5f45-9907-218b9f31b0a7 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | gli occhiali da sole | die Sonnenbrille
972493f4-6e5c-5e2e-9cd0-0bd51ef6836c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | telefonare a | (jemanden) anrufen
edebc4ef-3571-5748-8d5e-23a1489cf334 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in libreria | in der Buchhandlung / in die Buchhandlung
70ba2ab9-2cdf-58be-852f-efb84c3858af | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in pizzeria | in der Pizzeria / in die Pizzeria
a56b4b4a-2127-55ea-9886-338195c15c00 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in panetteria | in der Bäckerei / in die Bäckerei
229ce314-d2fa-5224-8317-7c61484f093d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in macelleria | in der Metzgerei / in die Metzgerei
a62a3eec-5553-53df-b46a-d683d5b687fa | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in gelateria | in der Eisdiele / in die Eisdiele
ae8d1b6c-d272-5177-b113-6f94b3d6609e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in negozio | im Geschäft / ins Geschäft
fb5fd7d8-d26b-5fb5-9edb-5fd238f68aef | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in cucina | in der Küche / in die Küche
50f34084-be66-5049-bb60-a3e7bbdf202a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in bagno | im Bad / ins Bad
639cbe09-441e-5996-b3ef-0aef6d8e422d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in camera | im Zimmer / ins Zimmer
8ea3da74-01ba-58c5-ae25-acb968d0a8c8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in giardino | im Garten / in den Garten
89a58b1b-b8c3-5149-865f-37a5cfc53b02 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in frigo | im Kühlschrank / in den Kühlschrank
0126e25f-8ec3-59e1-ae5c-b66766e25875 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in forno | im Ofen / in den Ofen
2d384af9-b4a6-5783-8a1c-960069e3fff6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in tasca | in der (Hosen-)Tasche
0c8c262e-68bd-5eda-85bb-ad8ffa414f97 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in borsa | in der (Hand-)Tasche
11aec92e-fe8f-58da-94b8-27c4220e7a65 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | nell'armadio | im Schrank
66c0dec2-3836-5a87-aac6-1982840bcfce | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in posta | auf der Post / zur Post
3694edeb-aec4-53c9-b644-a1de8ecabb74 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in chiesa | in der Kirche / in die Kirche
d1d2e2be-7dd0-5c44-ad8c-ead4eecdfa96 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in biblioteca | in der Bibliothek / in die Bibliothek
de459021-9f6a-52bc-82c9-12602484d276 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in palestra | im Fitnessstudio / ins Fitnessstudio
971664f9-4053-5ed2-a6c6-9729f8424990 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in piscina | im Schwimmbad / ins Schwimmbad
c49033b3-68dd-5722-9d53-19084afac1de | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in piazza | auf dem Platz / auf den Platz
248ea8a2-5dfb-5f38-b42b-246db3ed5065 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in Sicilia | auf Sizilien / nach Sizilien
a4b56ad3-5e97-5547-a906-e24d0ccfcd13 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in Toscana | in der Toskana / in die Toskana
fc88fdb2-8b1c-5204-988e-9a3f126f30a4 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | un bicchiere da vino | ein Weinglas (leer)
acdfba19-458a-5a97-bea9-24a47212339b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il costume da bagno | der Badeanzug
6ebf15c7-65e1-5bbe-abd9-9588781d586e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | un biglietto da dieci euro | ein Zehn-Euro-Schein
8f6e1256-1f0c-5096-a65a-83b2dba56b88 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | per lavoro | beruflich
fac0a36c-903a-5f55-ad4a-f8cc2e247411 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | del pane | (etwas) Brot
2269691c-56e7-5623-a0f1-c5eba3d6885d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | dell'acqua | (etwas) Wasser
974f5be1-17f7-5d2f-841e-8a52c486ad12 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il centro della città | das Stadtzentrum
c1f07a6f-3135-573d-9139-5802573cb859 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in due ore | in (innerhalb von) zwei Stunden
2a437c92-65e5-5e3a-8d2b-047afc368ead | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il lunedì | montags
f03f5574-60b1-50c6-8dd6-b32fd51e66e2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | di sera | abends
34415e09-bf25-5f83-90ef-8b9d3e016a2f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in inverno | im Winter
ae495fad-e914-508c-b68f-6058c838e3c9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | lontano da qui | weit weg von hier
93575b35-d1e7-5585-93b7-6973e8f21336 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | provare a | (es) versuchen, ausprobieren
d624de6d-ac9c-5722-92c1-c77f58b1c07b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | imparare a | lernen zu
1f87606f-81a7-5e5e-8e0e-967eea21d728 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | avere bisogno di | brauchen
7bb09f52-2c4f-5777-889e-6cdfd1d55121 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | giocare a | spielen (Sport, Spiel)
01e57210-6a71-50c1-9677-b45fa5c545ec | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | rispondere a | antworten (jemandem)
0e1366c1-e1f4-5f9b-8b54-921e30a9a570 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | in mare | im Meer (im Wasser) / auf See
c6c2aed3-4b4f-5a9a-a5be-ac46a7e30818 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | all'università | an der Uni / zur Uni
0a4b7497-6952-51dd-b050-e75aa99ebde2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | dall'aeroporto | vom Flughafen
66c2a1fc-b43d-5e02-a230-ce605c303752 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | sull'armadio | auf dem Schrank
63609fd2-ce3e-5a37-9e7d-4cb0979b31a6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | all'ingresso | am Eingang
b86f39c4-1e6c-521b-820c-e0c80460f647 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | il numero dell'albergo | die Nummer des Hotels
d6da6c60-4d2f-5976-bc3a-b63ffca3375c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | dall'ospedale | vom Krankenhaus
fffe8d96-1556-54a4-8c3f-88b9dcd4954d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | nell'acqua | im Wasser
71ec2d45-e725-5cae-9869-0398ef8a11a2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | W | sull'albero | auf dem Baum

# 🔗 Präpositionen & feste Wendungen – Phrasen (184)
d268eb38-af81-563f-bed7-00efc853bf8e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | del / dello / della / dell' / dei / degli / delle | vom, von der; einige (di + Artikel)
1cd9c214-a5b7-5a6c-82b2-c546e979a988 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | un libro su Roma | ein Buch über Rom
f16ca2f7-4d29-5bd4-8c5d-f66e4914da3e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sopra il tavolo | über dem Tisch / auf dem Tisch
25bc947c-5b49-56f7-97c7-0f1a3f0be00b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | più di dieci euro | über (mehr als) zehn Euro
4a4d4a50-ae00-5d24-ac96-e1c4fe6d152d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a casa | zu Hause / nach Hause
5be6ddc5-e667-56e1-8b05-4bc52b482546 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a Roma | in Rom / nach Rom
7fa8cff0-09a4-5e24-9294-9aba8ca11fe7 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Sono in Italia. | Ich bin in Italien.
bf33d435-372e-5c4e-989e-26992468e997 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Vado in Italia. | Ich fahre nach Italien.
6bb5bf70-a35e-5435-87df-cddee812614a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al mare | am Meer / ans Meer
f2049aa9-9b13-5c67-a4ce-afc0c7d5d10c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a scuola | in der Schule / zur Schule
d7f2ffb4-6aeb-501b-b7a8-783900dbba0d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a letto | im Bett / ins Bett
3ab3bb85-951b-5736-baa9-283a79f150c9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a teatro | im Theater / ins Theater
c251bf7a-edf2-52a1-83c1-f8d54e21defa | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al cinema | im Kino / ins Kino
1e70b96f-3ad7-5ed9-ad51-5fb88a68d071 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al bar | in der Bar / in die Bar
fb2897a3-342a-5c29-8202-c2b974685232 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al ristorante | im Restaurant / ins Restaurant
697db7c4-2aab-5e2c-a093-225788157128 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alla stazione | am Bahnhof / zum Bahnhof
5c7019bd-dce3-5643-b898-121b040115d7 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal medico | beim Arzt / zum Arzt
806bf178-b03a-5832-96d5-c704f9f8ad3b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da Marco | bei Marco / zu Marco
6119da56-9ed3-573b-9646-52f2f1f1606f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alle otto | um acht (Uhr)
92947825-366d-5a79-a34c-f9382dcc113e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dalle nove alle cinque | von neun bis fünf
6b5c9575-f4bb-5e8d-8a1d-8ddd8d46e4db | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal lunedì al venerdì | von Montag bis Freitag
c6571526-d942-5d04-be83-acac98d3255b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a maggio | im Mai
86875f5b-34fd-5014-a6d2-3ae79212b43f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | fra due giorni | in zwei Tagen
2169aa80-3b47-5019-a592-ab504bdcde0e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | tra poco | gleich, in Kürze
a96a32d5-6f7f-5ac2-b00d-d4286ad67ead | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da tre anni | seit drei Jahren
7be6999f-26e4-5f3f-ac19-10cf0795f3ef | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | per una settimana | eine Woche lang
b0d2c327-8cb1-532c-b3d9-d74712e1cd34 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | una tazza di tè | eine Tasse Tee
81945d0c-6f4c-5ed4-844c-4601713441af | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | gli spaghetti alle vongole | Spaghetti mit Venusmuscheln
e46cce57-dd9b-5133-952f-cd3ddcfa7093 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | qualcosa da bere | etwas zu trinken
6c084e54-4438-55b9-998d-b6c66fc4e2cc | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | qualcosa da mangiare | etwas zu essen
bad9637c-b841-5f72-b923-fccc732ef59e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | pensare a | denken an
2a59f36f-c010-5c6d-b2e6-f0210c4016b2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | parlare di | sprechen über
7bde4e3f-53b2-5bab-971d-3cb52c1572a3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | cominciare a | anfangen zu
88ca3b2d-101e-5ad2-99b7-d46e75d812a8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | smettere di | aufhören zu
7184e464-6e60-57aa-b2ff-8f03f22870c2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Vado dal medico. | Ich gehe zum Arzt.
4f80b41f-a103-521e-84eb-7ca4636219da | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Stasera sono da Marco. | Heute Abend bin ich bei Marco.
ac909ef5-7cde-50ab-b3e2-58728b315157 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Abito in Germania, a Berlino. | Ich wohne in Deutschland, in Berlin.
d9943793-971a-5663-a3b5-942a971aef75 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Il libro è sul tavolo. | Das Buch liegt auf dem Tisch.
ada29e87-369c-50e8-9494-f709d1a9f926 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Le chiavi sono nella borsa. | Die Schlüssel sind in der Tasche.
6ece26c1-d8dd-5bdc-8da3-1143029bb463 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Torno fra un'ora. | Ich bin in einer Stunde zurück.
7aeae099-4213-5976-8765-c34d59019ac7 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Studio italiano da un mese. | Ich lerne seit einem Monat Italienisch.
2b9337a2-7f9a-51b7-8ce6-a215a966ac1f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Penso spesso a te. | Ich denke oft an dich.
4df81661-1c31-542c-a730-ae12bf39d5cf | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal macellaio | beim Metzger / zum Metzger
9909bf30-b12b-5c4e-a7e3-45d9680ea30c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal dentista | beim Zahnarzt / zum Zahnarzt
f314bf94-3574-596e-9f7f-ed4a9b4f76f2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal parrucchiere | beim Friseur / zum Friseur
5605dda8-204f-52ae-9cc1-fe25fe02028a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da me | bei mir / zu mir
0ae56c7c-036b-596b-ad56-a1bad5616d93 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da te | bei dir / zu dir
b5f58010-0a31-5f63-b8e2-cccbe38da47a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nel mio frigo | in meinem Kühlschrank
13f62dfe-081d-58e2-8312-a95a67d8b528 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nel cassetto | in der Schublade
462efdf0-71d5-5730-98cc-c5083338f447 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al supermercato | im Supermarkt / in den Supermarkt
791f8726-29ba-537c-8bad-5bd63f87feb8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al parco | im Park / in den Park
c4a0c067-122d-55a5-b096-69721c4c8f9e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | allo stadio | im Stadion / ins Stadion
849c5000-4205-5de1-9e24-1ebc89b711b9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a tavola | bei Tisch / zu Tisch
6a229719-8b48-54b7-a81a-80401c354c48 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nella banca di mio padre | in der Bank meines Vaters
bea3997b-c20b-54a0-9e69-456e8ac947a5 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a Capri | auf Capri / nach Capri
fdeab295-65c5-5ef1-ab06-7b94d2d46ddc | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | negli Stati Uniti | in den USA / in die USA
f0e16174-710d-5adf-901f-aa93414e3adb | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Sono di Roma. | Ich bin aus Rom. (Herkunft)
abf877c2-9e3c-5ad7-93ea-7be80197502c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Vengo da Roma. | Ich komme (gerade) aus Rom.
3434302d-17fa-53e2-bce5-a5823203a93d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | la macchina di Paolo | Paolos Auto
0084a593-5ead-59f2-9808-8a58e10f1012 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | un bicchiere di vino | ein Glas Wein
2dbc41eb-597d-5c2e-a2ab-2536de9cb3cb | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | un chilo di pane | ein Kilo Brot
64a3d846-b7eb-5de4-9238-8fad2cf1489e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | di legno | aus Holz
06bece49-c780-51c5-be12-d3f07e57e84a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da bambino | als Kind
d294ee94-fee2-5831-bd17-8c89d5c43e5a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | uscire di casa | aus dem Haus gehen
8b0a2c4c-8cbf-5136-a13f-92c78217c442 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | con calma | in Ruhe, ohne Eile
a5266db8-7761-54eb-97ad-0dfef171743a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | per te | für dich
94ffd908-0db8-5c14-8751-cf4144918a81 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il treno per Napoli | der Zug nach Neapel
913b3988-f467-57ed-80fe-49d222825c9b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il treno da Milano | der Zug aus Mailand
47c7afe1-c404-5f84-90d1-3cc871b5655f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sul letto | auf dem Bett
4eccbcbb-1cba-5812-840d-9c81128638e6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alla fermata | an der Haltestelle
e323acb8-a220-5662-b7f7-c46208b20f25 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Scrivo agli amici. | Ich schreibe den Freunden.
45b801b2-a875-529b-83b9-3e76dfb18ced | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | tre anni fa | vor drei Jahren
724771a7-7cf7-5e18-849a-dc994f43f892 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | per tre anni | drei Jahre lang
e6a88be4-f481-568c-b039-2189dfd37bb2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a mezzogiorno | um zwölf Uhr mittags
19214df2-ba27-5e85-9392-b0306719738e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | verso le otto | gegen acht (Uhr)
f415795d-b46d-53f6-b51c-0235e8a9b6b4 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nel 2020 | im Jahr 2020
e2f0cd20-f183-5209-9083-fe1561501f9d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a giugno | im Juni
2831e1bc-be91-5ead-b8af-8ceeda87ffb4 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | prima di cena | vor dem Abendessen
d0c2c7dc-4362-5459-988b-6ea3c8600c72 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dopo cena | nach dem Abendessen
320532a8-015d-5600-a325-fddd93553a09 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | fino a domani | bis morgen
b5ef2c7d-c986-5625-ad39-bc45736b8872 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da ieri | seit gestern
96455f39-337a-5f9e-b256-0e234ba27ca8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | fra un'ora | in einer Stunde
053272f6-fdc7-558b-a310-7c21f3748fc8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | vicino a casa mia | in der Nähe meiner Wohnung
0bfe6e9a-7905-514b-b372-79b9aa086c16 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | accanto alla porta | neben der Tür
a96d9646-d0b5-56bb-87c3-ed05c6bf35e9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | davanti al bar | vor der Bar
db087717-3460-531f-9246-3fe66f8fa54d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | di fronte alla chiesa | gegenüber der Kirche
157e14a9-9488-5820-be27-bbb6900a7b32 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dietro la casa | hinter dem Haus
0321b30f-6eb7-5c27-9cf3-d6b97f319a8d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sotto il tavolo | unter dem Tisch
7f5ab87e-46e4-5a10-b36d-967c242722cf | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a cinque minuti | fünf Minuten entfernt
dff74f22-43f5-579f-8bf4-a7d811eb2784 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a due chilometri | zwei Kilometer entfernt
9f71c90d-fc12-5eac-8850-6eaa513564f5 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | tra la banca e la posta | zwischen der Bank und der Post
2e231a25-b5ba-56f1-8413-178ddbbeebdf | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | finire di | fertig sein mit, aufhören
03b34f10-99df-577f-a69b-f0290074bfc9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | cercare di | versuchen zu
7fd223a1-c8ff-59c9-86dd-4c897853d957 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | riuscire a | schaffen zu
1e508842-70f4-511e-9fba-900abca80461 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | decidere di | beschließen zu
6f322c2d-ce0b-576b-a9aa-caf88ef70f49 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | aiutare a | helfen zu
2cb9563a-39cf-531d-b087-3c6ceb86c446 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | continuare a | weitermachen mit
cd31d085-11cd-5e48-93e5-050c07353bac | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | avere voglia di | Lust haben auf / zu
9f7cb317-41a6-5b76-ad3a-d6a3e5ae1eb0 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | ricordarsi di | sich erinnern an
75507cce-516a-5097-87b7-9b416280c4a6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | credere in | glauben an
7cdc30d4-5197-57b3-bf03-0f4fefe99e23 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | contare su | zählen auf
8786044b-7181-570b-a7f8-0f584a09dde1 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | andare a dormire | schlafen gehen
ef47a249-bf51-581f-b5b2-3ff4cd653091 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | contento di | froh über / froh zu
ec75858e-1a8a-510a-983c-10e59f082088 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | pronto a | bereit zu
dde5b8bd-9cf6-5d1b-a968-e1ae2221376f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | stanco di | es satt haben zu
1485814e-ff3f-51a0-a2cb-b262c2ccc12f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Sono stanco del lavoro. | Ich habe die Arbeit satt.
04c82cab-2df5-54c2-b9da-c8650637a7cc | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | gentile con | nett zu
ea3cf2d9-1e3b-5805-95b9-1aa6f3addffe | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Sono in acqua. | Ich bin im Wasser.
90a38106-41f3-5e71-83c2-5bee744aa8a9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | fare il bagno | baden, schwimmen gehen (im Meer, See)
6fbb0de8-acd0-517d-9f00-94a50f82761f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a messa | in der Messe / zur Messe
8abda743-234b-52ec-9179-c1e093e1d071 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a lezione | im Unterricht / zum Unterricht
cdb9420a-bad7-527c-98b0-46f6f13b061f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a colazione | zum Frühstück / beim Frühstück
2046f7a2-b6b8-5919-b166-6d0d1ef800ce | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a pranzo | zum Mittagessen / beim Mittagessen
4b8ed823-6ace-5048-9212-390a18923881 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a cena | zum Abendessen / beim Abendessen
e90f14e4-b0d2-58a7-b1a6-b36db1a6707b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | a cavallo | zu Pferd, auf dem Pferd
f819f513-88b2-53b0-b879-5ddf2e6dcb31 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Parto per Roma. | Ich fahre nach Rom ab.
72443cf3-9e8c-5147-9f2b-2a8c94f5df44 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Per me un cappuccino. | Für mich einen Cappuccino.
3de8fcec-bde3-5fe0-b627-5eccfd0a3e34 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | con la mia famiglia | mit meiner Familie
6c812dd3-9645-5b8f-9bc1-e2b973295ffc | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Studio per parlare. | Ich lerne, um zu sprechen.
b1b7be45-1ae4-5c4f-a816-c8f1e96abf14 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | su internet | im Internet
3de32bd4-f834-5f25-8991-8886f8219562 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Salgo sulla metro. | Ich steige in die U-Bahn ein.
39e1f687-dfea-56a4-a3ca-775a7e4afbda | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Scendo dalla metro. | Ich steige aus der U-Bahn aus.
ee0a230f-a88a-533d-9653-6fe9beab9fb5 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | esco dall'ufficio | ich verlasse das Büro
f3b31ce1-cc78-5f7f-9332-89b36035e6c0 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dormo da un amico | ich schlafe bei einem Freund
45f6d7f0-329b-56ec-945f-4f6fa017c54e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | A dopo! | Bis später!
276578fd-ecd9-5a59-b4a9-d243a31ef122 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | A giovedì! | Bis Donnerstag!
c5d88b98-ccdf-5ec7-b569-c4f87141aff1 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | da venerdì a domenica | von Freitag bis Sonntag
2636c68e-953a-5de0-b6a7-15677f9b50e6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal 15 al 20 luglio | vom 15. bis 20. Juli
50531f57-892b-5767-a484-1023bc07d47b | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | tra amici | unter Freunden
64942225-6b97-581b-9b72-8c112bbba4b4 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Parto fra una settimana. | Ich reise in einer Woche ab.
23791043-6edf-5804-a42e-faa2619a25f2 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Il divano è tra la libreria e la poltrona. | Das Sofa steht zwischen dem Bücherregal und dem Sessel.
d8a3fd94-059a-54d2-b58e-99613ffdc208 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alla scuola di mio figlio | an der Schule meines Sohnes
18639c22-8b9b-5966-9481-611f2bb47324 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | al lavoro | zur Arbeit
f068c2d6-a8a4-5e9a-92a3-7c10b168e725 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | allo zoo | im Zoo / in den Zoo
9de8be3e-c6ce-53fa-844a-67f47a9306b8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Telefono ai miei genitori. | Ich rufe meine Eltern an.
ae10e9be-58d7-5a36-8369-6add8780feaa | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il prezzo dello zaino | der Preis des Rucksacks
195d2e71-91bf-5d06-8708-12d8e81832eb | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | i prezzi dei biglietti | die Preise der Fahrkarten
b699c575-65bf-501a-b2e2-0929213411cf | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | i libri degli studenti | die Bücher der Studenten
e7c50004-b4d5-514f-96ac-34a859bfb10a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | le chiavi delle camere | die Schlüssel der Zimmer
209b0c8a-6cb9-5205-ae88-638f1b8013ff | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal panettiere | beim Bäcker
4515e585-1353-533e-88b7-a1a8bdc73d28 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dallo stadio | vom Stadion
08c96d88-cdef-534c-94ed-d438b913c43e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Vengo dalla Svizzera. | Ich komme aus der Schweiz.
e47018e3-be91-55c8-b3ee-cbec8d1ffe99 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dai miei genitori | bei meinen Eltern
ede49146-0d52-5550-b45b-b5e4d4d0984a | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dagli amici | bei den Freunden
d1654a36-8894-59c9-96b8-bccd8a3d3d17 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dalle finestre | aus den Fenstern
fd4a965c-b4e3-5cef-93bf-d8afbe8e24b7 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nel giardino di mia nonna | im Garten meiner Oma
9dadcef6-8c27-52dd-8bd9-6743dffdc859 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nello zaino | im Rucksack
98718764-aaa2-5af9-b43b-531c9aed990f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nell'ufficio di mio padre | im Büro meines Vaters
be8d3293-871f-5df0-9d20-411da077c955 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nei negozi | in den Geschäften
a94ddd67-9cd9-59d3-b93e-e3ae26e48799 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | negli ultimi anni | in den letzten Jahren
1dd48c78-ba66-5109-8ce8-78243aec3f7c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nelle borse | in den Taschen
e9ed76c5-4a75-55a0-b180-dd2487339e8d | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sullo scaffale | auf dem Regal
da8e9c60-e6aa-532a-9bd3-049ba72baf9c | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sulla sedia | auf dem Stuhl
9c403071-b0ee-5a78-b40d-05e5e633e515 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sui tavoli | auf den Tischen
fa02ebd0-5162-526a-b354-3e27d26bb408 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sugli scaffali | auf den Regalen
342f58fe-1a60-5fb3-9e4b-c328794c2dbd | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sulle sedie | auf den Stühlen
d75365a5-b8bb-53e8-a655-2d601dcc1e6e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | allo sportello | am Schalter
3c592285-3bb5-5270-9a59-978a96ac2cb9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alla finestra | am Fenster
a60b4a71-8f0f-54ae-8f3c-d380f8ce9799 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Do il libro ai bambini. | Ich gebe den Kindern das Buch.
48c27a07-671e-5403-ae24-531db1a17858 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Parlo agli studenti. | Ich spreche zu den Studenten.
ad0ef82f-2f42-54e8-a02f-d4829da08f56 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | alle sette e mezza | um halb acht
21d59e1c-01de-5958-aa66-ad97d1647efa | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il libro del professore | das Buch des Professors
0325c2a2-9cb2-5f96-a8de-19572e906a1f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il nome dello zio | der Name des Onkels
0c307c32-3a0c-56d4-a7dc-39bb1cc078b3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | la casa della nonna | das Haus der Oma
f21fe938-7242-5ffc-8bf8-38665d409e26 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | le foto dei nonni | die Fotos der Großeltern
a23af1c4-c11d-5870-9aec-16574bb90db8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | le case degli amici | die Häuser der Freunde
bff4cb0b-7d80-54ba-8325-79b52981055e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | il prezzo delle camere | der Preis der Zimmer
1bcc3f43-2191-5645-816b-70189a151e03 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dal fruttivendolo | beim Obsthändler
1c468cdc-9435-5003-906e-a04f5a1e1bca | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dallo zio | beim Onkel
73b8f0d2-762c-5efe-8036-5c02a03cf537 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dalla nonna | bei der Oma
5aa5e264-e602-5c32-87b1-c020d560c896 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dai nonni | bei den Großeltern
6caec26f-5f2b-501b-b3e8-1b9ca6871f09 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | dagli zii | bei Onkel und Tante
a7292273-31c7-5eda-9809-c50eb2e74c7e | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | Torno dalle vacanze. | Ich komme aus dem Urlaub zurück.
5cd89139-f721-59fb-96a6-3c1d6217fad3 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nel cestino | im Papierkorb
d8d0942d-2b95-5b5c-a157-722ac1ca09b9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nello specchio | im Spiegel
e365e3d6-0105-5b6d-98e6-7a877e7dd3df | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nella stanza | im Zimmer
f68d243f-55e3-5041-b0e3-818e91176363 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nei cassetti | in den Schubladen
d72eaf07-d3bd-546e-a752-3acd97053eba | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | negli armadi | in den Schränken
7d2e5897-79e8-53d0-85d2-89e851d7bae6 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | nelle tasche | in den Taschen
7c9c095a-bfbf-57dd-a2b7-43614061bde8 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sullo schermo | auf dem Bildschirm
97d8ca81-8f6f-5ab9-93e2-382726b006ee | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sulla porta | an der Tür
9f6fd506-f241-56fe-90dc-764f50a5a267 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sui giornali | in den Zeitungen
62b3c0ff-ffc2-5990-8e6e-702d01df77c9 | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sugli alberi | auf den Bäumen
a45686e9-8902-5103-aaee-282dac09241f | a540b287-836e-5bc8-a609-351b1acf1e5d | A1 | P | sulle montagne | in den Bergen

# 🧩 fare, avere, stare – Wörter (7)
a2fd40a0-5173-5ed1-9e37-b60077c87948 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | la fretta | die Eile
01e5eaf4-655f-5d13-bfce-3025c849076d | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | la passeggiata | der Spaziergang
c0365fb7-f738-5611-8c10-4349e2206c10 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | passeggiare | spazieren gehen
cbf5e286-3738-5bad-9757-9a757a164eab | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | fare la spesa | einkaufen (Lebensmittel)
a4103b77-8f1d-596c-8942-2c09aec9e3b9 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | fare benzina | tanken
c33fd32a-8348-5f96-b9e9-8491075c4860 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | fare attenzione | aufpassen
4b89bbde-494b-5ed1-91e8-e6b9332e3dd9 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | W | stare attento | aufpassen

# 🧩 fare, avere, stare – Phrasen (46)
cd0fdb0c-f97f-5b71-bc58-07d90a5e60db | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Che cosa fai? | Was machst du?
a703dca4-21c8-59aa-b3b2-dfd7e5c9f6f9 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare la fila | Schlange stehen
e1e67aec-51a5-5a1b-847c-c8d1caa1e901 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una domanda | eine Frage stellen
01468e7d-6651-5524-9ed1-e98d037616b6 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare finta | so tun, als ob
a2706c4f-5aa9-5146-ade3-076d06458687 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare tardi | spät dran sein, lange aufbleiben
d18fed8f-704c-5a6f-aeec-bbc88d10143f | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare le valigie | die Koffer packen
e36404b6-3556-58d4-b11a-7ce8e68a09ae | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare i compiti | Hausaufgaben machen
2fef4519-9e8d-508a-846c-be2e1c6ad32b | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare un esame | eine Prüfung machen
81c73d06-f27e-5c09-8152-1985ff187496 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Non fare complimenti! | Nur keine falsche Bescheidenheit! (Greif zu!)
3e3647cc-0e05-5bc8-89e3-e411ff564dfb | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una passeggiata | spazieren gehen
0ead51c6-4e6d-5b7d-964d-3f82ba1ec05d | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare due passi | ein paar Schritte gehen
4c6d676f-2121-51bf-8105-373b0b4c45d1 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare un giro | eine Runde drehen, sich umsehen
e16b1d0f-b4d7-5a57-b875-f470371df521 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una foto | ein Foto machen
a6f36dd4-0e93-5a88-8814-e27bc5b6a405 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare sport | Sport treiben
43af2f30-bca6-51b1-804d-ec6041122ae5 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una pausa | eine Pause machen
5b78a831-0972-5064-8510-0d46a5a565fc | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una telefonata | einen Anruf machen
9bac11dc-6270-5051-8d49-5de3a5363fcd | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare un viaggio | eine Reise machen
4b82d477-9e70-5dbe-bfcc-79614823bfe2 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una gita | einen Ausflug machen
85b786c0-5bd1-58d5-b47f-667610c93bea | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare una festa | eine Party machen
716c1fc9-0fb7-5cb4-b0fd-18154825707c | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fare da mangiare | Essen machen, kochen
f44ff063-539e-59fd-91fc-7b5088e4b0d6 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Vado a fare la spesa. | Ich gehe einkaufen.
a72975ff-4558-584a-b6ec-926c8de7f33b | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Andiamo a fare una passeggiata? | Gehen wir spazieren?
9af65cdd-0b4e-5122-8dcc-ed1c232892d3 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fa caldo | es ist heiß / warm
be809d92-f327-5792-ae29-eee80153b690 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fa freddo | es ist kalt
bbc56287-009a-5a19-972e-07f55d2fccd3 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fa fresco | es ist kühl
e473ddbb-d57a-5f0c-a3bf-c56006430110 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fa bel tempo | es ist schönes Wetter
9afb775b-c57f-5e2a-a4f6-828791762693 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | fa brutto tempo | es ist schlechtes Wetter
9cd43971-a15b-5766-a4c7-f3cb394ae13d | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Quanto fa? | Wie viel macht das?
a894dbdf-5308-538c-b47b-6d5cce4ff9f2 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | c'è il sole | die Sonne scheint
18fdc9a3-b363-5b92-bbf8-4f3c09d1ef64 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | c'è vento | es ist windig
d2a4e096-f813-57db-a241-02f27d6b8f23 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho caldo | mir ist heiß / warm
2b9995bb-fd3b-5ca5-86da-fd14b548c4ba | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho freddo | mir ist kalt
2d598d48-4692-545f-a099-3d44d3bf51a7 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho fame | ich habe Hunger
b32f54d4-9e68-5776-9ff9-14d338cc2983 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho sete | ich habe Durst
68d45d71-0580-5549-8673-b420280a47a1 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho sonno | ich bin müde (schläfrig)
78add1af-fff1-550e-ace0-e3d55fe1e7ac | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho paura | ich habe Angst
2a621e50-eea1-57f0-a826-cb3d5805067f | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho fretta | ich habe es eilig
e6cb0b89-e55a-5407-b3dd-d3b456ed4587 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho ragione | ich habe recht
259217f3-516e-5da0-88cc-4f928485a771 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | ho torto | ich habe unrecht
c06b88ff-2da4-56f7-9c34-2721962477ae | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Ho trent'anni. | Ich bin dreißig (Jahre alt).
58528a50-c671-5810-b3dd-01ceaf0be16a | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | sto bene | es geht mir gut
ba37c756-c2c5-568c-ba53-f74e9420a96a | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | sto male | es geht mir schlecht
70f448c5-93f4-5acc-bf25-dae6fc5a1464 | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | stare zitto | still sein, schweigen
39dd2486-2b9e-529f-bac0-1916c0e2a27b | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | stare a casa | zu Hause bleiben
be4dfd7c-fc37-5eba-a50f-7782d732eabe | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | sono stanco | ich bin müde (erschöpft)
8cca47a8-f587-5f6c-9649-dfc4b542befe | eb791380-98fc-5e12-9780-0826bcf344f4 | A1 | P | Il caffè è caldo. | Der Kaffee ist heiß.

# 👤 Pronomen – Wörter (16)
1c2b8e50-5d93-5c86-879c-a90195de5da3 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | mi | mir, mich
228a7097-1896-5a37-a979-2b031634c704 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | ti | dir, dich
e2567190-e136-54df-9551-89208f5be835 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | ci | dort, dorthin; uns
9fdaabf8-cf40-5017-99cd-8589db023fdb | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | vi | euch
c48c615c-7803-5bc7-b8fd-1b979a574d5f | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | si | sich; man
acd1a913-8508-54fc-8b59-fc9ad0800cff | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | me | mich, mir (betont: per me)
734072ad-9b1a-586b-a73a-19a3aaf7dbdc | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | te | dich, dir (betont: per te)
87fabace-0923-5b1e-8a00-1b6cc6029c47 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | mio / mia | mein, meine
15099230-7c0f-5bb8-9ae2-4c812c33b419 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | miei / mie | meine (Mehrzahl)
f4224564-d448-56cb-823c-30eb7a6e75a8 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | tuo / tua | dein, deine
2358cef9-1514-59a3-9db2-d1d49c098f56 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | tuoi / tue | deine (Mehrzahl)
bc65cf4f-9582-5cf1-a980-a81a53a53a52 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | suo / sua | sein, seine / ihr, ihre / Ihr, Ihre
f371abef-3a75-5b31-b1f3-d451aa2f81e0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | nostro / nostra | unser, unsere
fd379e64-df37-5090-bd19-f9cf8d1a73dc | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | dispiacere | leidtun (mi dispiace = es tut mir leid)
3e3633af-e7e2-56cf-9c09-c6f42c67faa0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | i miei genitori | meine Eltern (Mehrzahl: mit Artikel)
dca61bab-bc21-5f14-a3c7-8bfc1bf9a803 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | W | il loro padre | ihr Vater (loro: immer mit Artikel)

# 👤 Pronomen – Phrasen (51)
5f0a9b30-946c-5786-9976-7a223de008d5 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Io sono tedesco, e tu? | Ich bin Deutscher, und du?
72891bd2-9df9-5824-84b0-7caa3c8a12d7 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Tu sei italiana? | Bist du Italienerin?
2d2e6280-9f6d-5ca4-aa4f-698f5537b9eb | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Lui è mio fratello. | Er ist mein Bruder.
b0a69d5c-88d6-5ca3-ba30-4046e5e652f5 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Lei è la mia amica. | Sie ist meine Freundin.
800007b7-7705-5008-a854-150b077a93ba | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Noi abitiamo a Berlino. | Wir wohnen in Berlin.
006fe4c5-5a75-5ff1-a6a1-5250396384d4 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Voi siete di Roma? | Seid ihr aus Rom?
33eb5fec-71d6-5b66-a0c8-5388d6b9e0f2 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Loro sono i miei genitori. | Das sind meine Eltern.
ed5a0260-815d-5355-b7d8-6c6d9343aa0c | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Lei è di Milano? | Sind Sie aus Mailand?
653a21d2-fce7-51cb-8bce-3d861947b72e | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Sono io! | Ich bin's!
a9174c4f-e63b-5e02-b062-868c9761e6ab | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Questo è il mio libro. | Das ist mein Buch.
8a4cffd2-27b8-52d9-9ef3-fb020e7bd2b0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Dov'è la tua borsa? | Wo ist deine Tasche?
cd27a0f7-9cd3-591e-b44e-80f9b32dfd98 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ecco il suo passaporto. | Hier ist Ihr Pass (auch: sein / ihr Pass).
ca187dc3-8a0c-5e21-8424-1156e7202eec | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | I miei amici sono qui. | Meine Freunde sind hier.
a107380f-25fa-5e22-a966-4bd76aafd413 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Le tue chiavi sono sul tavolo. | Deine Schlüssel liegen auf dem Tisch.
fa3f1b16-d262-56bb-9834-1a8cf7ea9ad7 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Il mio telefono non funziona. | Mein Telefon funktioniert nicht.
874896df-caab-5861-940e-b65e1c9e0dee | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Questa è la nostra casa. | Das ist unser Haus.
b376502a-36a0-5429-be10-ee869cb06b27 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Dove sono le vostre valigie? | Wo sind eure Koffer?
0c1fc178-cde9-5470-9022-9697defc1150 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Il loro cane è grande. | Ihr Hund ist groß.
787c8c93-c4d2-593b-956a-e800ea35c313 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | I nostri figli studiano a Roma. | Unsere Kinder studieren in Rom.
dba35bb7-928c-588c-a7da-02c5acfbc6ee | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | mia madre | meine Mutter (ohne Artikel)
db8c58c6-f428-5a78-bb03-8cc9da9e7f06 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | mio padre | mein Vater (ohne Artikel)
4d4391a1-4448-5c7d-91bc-1ca4bce841a1 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | tua sorella | deine Schwester (ohne Artikel)
482ece13-bfd1-5e32-a971-3a1d00e34d72 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | suo fratello | sein / ihr Bruder (ohne Artikel)
d6b5b142-3d80-5e9d-b558-e7da8e69bf7c | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | il mio amico Marco | mein Freund Marco (mit Artikel)
ec21872e-42ff-533c-969b-63e0e42001ca | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | la mia amica Anna | meine Freundin Anna (mit Artikel)
603ac001-2d37-52e9-9772-3156944afda0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Mi puoi aiutare? | Kannst du mir helfen?
259ff6d0-f6aa-59ea-870b-bd461e3f7582 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Non ti capisco. | Ich verstehe dich nicht.
eb12d420-f1bd-5513-bf57-ca3dc3623141 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ti piace? | Gefällt es dir? / Magst du es?
4d9130b9-4dfc-564b-8b87-d83b7060bc62 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Mi dispiace. | Es tut mir leid.
6136323c-284a-57ec-b193-adbde23ab847 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ti chiamo domani. | Ich rufe dich morgen an.
c002c4cc-5806-5153-84da-a9424bd33aff | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Vi aspetto qui. | Ich warte hier auf euch.
c0fc552e-7922-5573-8af2-10639d74d4e8 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | La prendo. | Ich nehme sie / es.
bcee52a3-4d89-5db2-a0b8-071dab13e3a2 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Li prendo. | Ich nehme sie (Mehrzahl, männlich).
73101730-7476-5445-a98c-25b25f82b239 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Le prendo. | Ich nehme sie (Mehrzahl, weiblich).
cb64cf29-9503-589e-a207-6a2a09a067fd | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Non lo trovo. | Ich finde ihn / es nicht.
9b6f2954-afb7-5c89-990d-bdb7b56d32b0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Si chiama Anna. | Sie heißt Anna.
221cc539-e8bc-5ad1-b605-31c2de762c4f | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ci chiamiamo Rossi. | Wir heißen Rossi.
e5d9a442-7e7c-5792-a192-a61ca669d0a0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ti lavi le mani. | Du wäschst dir die Hände.
c82db4a2-8766-50d9-8be1-ecbbc6d58906 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Mi sento bene. | Ich fühle mich gut.
b52354f1-8c7a-5881-abc2-99d20636c84f | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Come ti senti? | Wie fühlst du dich?
e9792116-8b26-5440-9571-c17a493bf452 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Mi diverto molto. | Ich habe viel Spaß.
a75389ac-46f6-5cb8-b649-0b9e1473f082 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Questo è per te. | Das ist für dich.
64ab10db-00c4-5689-9002-a383fba2ade7 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Vengo con voi. | Ich komme mit euch.
5d8bffc6-ed7b-58bb-93c5-8a2eb9e20718 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Vado da lui. | Ich gehe zu ihm.
9d6c7c12-4b6b-57d1-9536-2b39461a5856 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | A me piace il caffè. | Mir schmeckt Kaffee.
19b17575-f825-59a2-9cb5-f150319d85cd | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | E a te? | Und dir?
c8462c5a-b830-5e28-8576-df6e396d9ee0 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Tra me e te | zwischen mir und dir
1f915685-068d-5846-a6aa-62f37ee57dd1 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Siamo noi! | Wir sind's!
6a8776da-f04d-5b68-b5b6-51fb26405d0e | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ci vado domani. | Ich gehe morgen hin.
09f69809-8d00-58c5-961b-6bb1d8f49361 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ci sono molti turisti. | Es gibt viele Touristen.
51a4db29-fe32-599b-8067-0bcb1c701062 | 6ab59e53-86b4-5f05-9627-ae728b2b700f | A1 | P | Ci siamo. | Wir sind da. / Jetzt ist es soweit.

# 🧺 Sonstiges – Wörter (3)
eb7d4dc3-17c9-57ab-a990-cc3b0522c9a8 | 2ff2ebb3-02ae-5438-b9fa-2c95a909ba04 | A1 | W | possibilmente | wenn möglich
d413a75d-8706-5099-a4a6-8fdb50ff7971 | 2ff2ebb3-02ae-5438-b9fa-2c95a909ba04 | A1 | W | insieme | zusammen
2f9a9499-c292-508b-8b62-fcfd36fbd80f | 2ff2ebb3-02ae-5438-b9fa-2c95a909ba04 | A1 | W | il diritto | das Recht (Anspruch, Gesetz: avere diritto a = ein Recht haben auf)

# ⏳ Vergangenheit – Phrasen (10)
cf41273f-9da4-5d9d-b2f8-a4e8f32d813d | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Che cosa hai fatto ieri? | Was hast du gestern gemacht?
f8bcf66f-4050-50e4-bae0-82e7aacfaacc | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Ieri ho lavorato in giardino. | Gestern habe ich im Garten gearbeitet.
02615e96-1c63-5159-8bde-c63ce363184c | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Sabato sono andato al cinema. | Am Samstag bin ich ins Kino gegangen.
bace4573-8371-5d54-8a53-4b41b76c34dd | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Ho visto un bel film. | Ich habe einen schönen Film gesehen.
c4697a9e-d55c-5f6d-8085-a392ffdc81a8 | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Domenica siamo andati al mare. | Am Sonntag sind wir ans Meer gefahren.
172705d5-223b-556c-b894-65e079408042 | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Ieri sera ho cucinato per gli amici. | Gestern Abend habe ich für Freunde gekocht.
bcf3c94d-2758-5d22-a199-f33933023392 | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | La settimana scorsa ho letto un libro. | Letzte Woche habe ich ein Buch gelesen.
e2aed77d-02f4-59ca-b281-6b586daa8f15 | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Com'è stato il fine settimana? | Wie war das Wochenende?
29485bfd-a73b-54ec-af14-77cbb305c5f4 | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | È stato bellissimo! | Es war wunderschön!
9c2dac7c-0f16-52d8-8b73-7ea617f3cccd | 8e987ef8-bf91-556f-b823-453b76c210d8 | A2 | P | Non sono mai stato a Roma. | Ich war noch nie in Rom.
`;
