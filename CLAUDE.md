# Italienisch-Lern-App – Hinweise für Claude

Der Nutzer ist kein Programmierer: einfach erklären, auf Deutsch, ohne Fachbegriffe.

## Bei JEDER Bearbeitung zuerst: Erklärungs-Wünsche abarbeiten

1. `git pull` (die App und die Bearbeiten-Seite schreiben direkt zu GitHub).
2. `data/wuensche.json` lesen. Einträge ohne `typ` sind Karten, zu denen der Nutzer eine Erklärung möchte
   (`id` = feste Kennung, `it`, `de`) – manchmal mit einer **Frage** im Feld `nachricht`.
3. Für jede eine kurze, einfache Erklärung (1–2 Sätze, Deutsch) in `data/hinweise.js` eintragen:
   `"kennung": "Hinweis",` (gibt es schon einen Hinweis, ihn ergänzen). Mit `nachricht`: die Frage beantworten, und zwar
   so, dass der Hinweis auch später allein verständlich ist.
   - Fragt der Nutzer „Ist … auch richtig?“ und es **stimmt**: die Antwort in `window.KARTEN_ALTERNATIVEN`
     (italienisch) bzw. `window.KARTEN_ALTERNATIVEN_DE` (deutsch) unter der Kennung eintragen – dann zählt sie
     beim Prüfen als richtig – und im Hinweis erwähnen. Stimmt es **nicht**: im Hinweis erklären, warum.
   - **Immer auch in die Karten einbauen** (Wunsch des Nutzers): Taucht in der Antwort ein nützliches Wort oder
     eine Wendung auf, die es noch nicht als Karte gibt (z. B. „la prima volta“ aus „È la prima volta …“), sie als
     neue Zeile in `data/karten.js` aufnehmen (Aufbau siehe „Karten“ unter „Wichtige Regeln“) – Karten gibt es automatisch in
     beiden Richtungen, Wörterbuch und Phrasenbuch füllen sich daraus von selbst. Nicht nur erklären, sondern lernbar machen.
   - **Auch die einzelnen Wörter** (Wunsch des Nutzers): Kommen in neuen Sätzen (neue Karten, `besser`-Sätze,
     Postfach-Antworten, Karten-Vorschläge) Wörter vor, die es noch nicht als Karte gibt (z. B. „la febbre“ aus
     „Ho un po' di febbre“), sie als Wort-Karte (Art `W`, Grundform) in `data/karten.js` eintragen, im selben
     Thema wie der Satz. Vorher prüfen, ob es sie schon gibt.
   - Einträge mit `id: "fehler:…"` (z. B. `"fehler:a / di"`) kommen von der Seite „Typische Fehler“: Der Nutzer
     möchte wissen, wann man welches der beiden Wörter nimmt. Erklärung unter genau dieser Kennung in
     `HINWEISE` (data/hinweise.js, Block „Erklärungen zu typischen Fehlern“) eintragen: kurz, mit Merkhilfe und
     Beispielen für BEIDE Wörter. Die Kennung ist immer „fehler:“ + beide Wörter alphabetisch sortiert, mit „ / “.
     Passen neue Beispielsätze, auch als Karten aufnehmen.
   - Einträge mit `"typ": "nachricht"` (`id: "allgemein"`) sind Nachrichten aus dem **Postfach** der App (Wünsche,
     Fragen, „Mache eine Karte: …“, Fehlermeldungen): umsetzen bzw. beantworten; wenn unklar oder größer, erst im
     Chat nachfragen.
   - „Bitte erweitere die Kategorie „<Thema>: Wörter|Phrasen“ um 20 sinnvolle, hilfreiche Karten.“ kommt vom Knopf „Sinnvoll
     erweitern“: genau diesem Thema (Name in `data/themen.js`; „Wörter“ = Art `W`, „Phrasen“ = Art `P`) 20 neue,
     alltagsnahe A1/A2-Karten in `data/karten.js` hinzufügen (Thema, Niveau und Art passend) – vorher auf Doppelte prüfen.
     Danach Antwort ins Postfach.
   - „Bitte erweitere die Übung „<Titel>“ um 10 sinnvolle Sätze.“ kommt vom Knopf „Sinnvoll erweitern“ auf der Übersichtsseite einer
     Grammatik-Übung (Lückensatz-Übung aus `LUECKEN`, „Satzbau“, „Verben im Satz“, „c'è / ci sono“). Die Übung über den Titel finden
     (`titel` im Satz-Set in `data/grammatik*.js`; Satzbau: `data/saetze.js`; Verben im Satz: `VERB_SAETZE`; c'è: `CE_CI_SONO`) und 10 neue
     A1-Sätze ergänzen: je Satz eine neue UUID als `id`, kurze Erklärung `e`, deutsche Übersetzung `de`, bei Auswahl-Aufgaben 4 ähnliche
     Möglichkeiten `o` (genau eine richtig; prüfen, dass keine falsche Möglichkeit im Satz auch stimmt). Vorher auf Doppelte prüfen. Danach
     Antwort ins Postfach (`bezug` = genau der Wunschtext, ohne `id`).
   - **Antwort ins Postfach:** Auf JEDE Nachricht mit Text (`typ: "nachricht"` und Karten-/Fehler-Fragen mit
     `nachricht`) eine Antwort in `data/postfach.js` (`window.POSTFACH`) schreiben:
     `{ datum: "JJJJ-MM-TT HH:MM", id: "<Kennung der Karte, bei freien Nachrichten weglassen>", bezug: "<genau der Text aus nachricht>", text, karten, thema }`.
     `bezug` muss exakt der Nachrichtentext sein (daran hängt die App die Antwort an die Nachricht). Bei „Mache eine
     Karte: …“: die Karte(n) in `karten` vorschlagen (`{ it, de }`, natürliches Italienisch, ggf. du- und Sie-Form)
     – gehört die Antwort zu einer Karte (`id`), landen die Vorschläge automatisch im Thema dieser Karte. Nur bei freien
     Nachrichten (ohne `id`) braucht es `thema` (UUID aus `data/themen.js`, am besten mit dem Namen als Kommentar dahinter);
     ohne `thema` kommt die Karte nach „Sonstiges“. Der Nutzer übernimmt sie per ➕ und sie kommen sofort dran. Alle Antworten stehen lassen (Verlauf).
     Bei reinen Erklärungs-Wünschen ohne Text reicht der Hinweis in hinweise.js (die App zeigt ihn im Postfach an).
     **Wunsch des Nutzers:** Jede Antwort auf eine Frage zu einer Karte steht IMMER zusätzlich als Hinweis (💡) in
     dieser Karte (hinweise.js) – nicht nur im Postfach. Gilt eine genannte Variante als richtig, auch in
     KARTEN_ALTERNATIVEN eintragen.
4. Einträge mit `"typ": "antwort"` sind Antworten aus „Frage & Antwort“, bei denen der Nutzer fragt
   „War meine Antwort richtig?“ (zählen in der App NICHT automatisch als richtig) (`id` = Kennung der Frage, z. B. `dialog:<UUID der Frage>` (UUID steht als `id` in `data/gespraech.js`), `frage`, `antwort`). Prüfen:
   - **Richtig:** in `data/gespraech.js` bei dieser Frage ein passendes, möglichst allgemeines Antwortmuster
     ergänzen (Schreibweise steht oben in der Datei), damit es auf allen Geräten erkannt wird.
   - **Falsch:** in `data/hinweise.js` unter `window.ABGELEHNTE_ANTWORTEN` eintragen
     (`"dialog:…": ["falsche Antwort"]`) – dann zählt sie nicht mehr als richtig – und dem Nutzer den Fehler erklären.
   - **Immer** zusätzlich eine Rückmeldung in `data/rueckmeldungen.js` (wie bei typ „gespraech“) schreiben – sie ist die Antwort im Postfach.
4b. Einträge mit `"typ": "gespraech"` sind ALLE Antworten aus „Frage & Antwort“ (`id` = Kennung der Frage, `frage`,
   `antwort`, `stufe` = wie die App sie bewertet hat). Für jede eine Rückmeldung in `data/rueckmeldungen.js` schreiben
   (`window.RUECKMELDUNGEN["dialog:…"]`, Liste mit `{ datum, antwort, text, besser, besserDe, thema, karten }`):
   - `text`: kurz und freundlich – was gut war, was falsch war (Grammatik, Wortwahl), auf Deutsch. Fehlende Akzente
     (si statt sì) NICHT bemängeln – der Nutzer hat am Handy keinen leichten Zugang zu Akzenten; die App wertet das ohnehin als richtig.
   - `besser`: eine ausführlichere, natürliche Antwort auf A1/A2-Niveau, die auf seiner Antwort aufbaut; `besserDe` = Übersetzung.
   - **Datenschutz:** Die Dateien sind öffentlich. Echte Namen, Adressen, Orte o. Ä. aus seinen Antworten NICHT
     übernehmen – durch Platzhalter ersetzen (z. B. „a nome Rossi“, „Monaco“ ist ok, Familiennamen nicht).
   - `thema`: wohin eine daraus gemachte Karte gehört (UUID aus `data/themen.js`, am besten mit dem Namen als Kommentar dahinter;
     ob Wort oder Phrase, erkennt die App selbst; das Niveau ist A1, wenn nichts anderes dasteht). Der Nutzer
     übernimmt `besser` und die `karten` selbst per Knopf „➕ Als Karte üben“ – dafür NICHT selbst Karten anlegen.
   - `karten`: 2–4 lohnende Teile aus `besser` als eigene Karten-Vorschläge (`{ it, de }`), z. B. „abbiamo prenotato“,
     „a nome Rossi“ – kurze, wiederverwendbare Bausteine, keine Sätze, die es schon als Karte gibt.
   - Gleiche oder sehr ähnliche Antworten zusammenfassen. ALLE Rückmeldungen stehen lassen – sie sind der Verlauf
     (Seite „Nachrichten von Claude“, 💬 oben).
   - War eine richtige Antwort nicht erkannt, Muster in `data/gespraech.js` ergänzen (wie bei Punkt 4).
5. `data/wuensche.json` danach wieder auf `[]` setzen.
6. Dem Nutzer kurz sagen, welche Erklärungen und Antwortmuster dazugekommen sind, und seine Fragen auch im Chat beantworten.

## Veröffentlichen

`veroeffentlichen.ps1 -Nachricht "…" -OhnePause` (erhöht die Version in `sw.js`, committet mit der
anonymen GitHub-Adresse, pusht und wartet, bis die Version online ist).

Vor dem Hochladen laufen automatisch die Datenprüfung und die **automatischen Tests** (`tests/tests.js`, Aufruf einzeln: `tests/pruefen.ps1`, ca. 1 Minute, unsichtbarer Chrome). Schlägt etwas fehl, wird nichts veröffentlicht. Neue Übungsverhalten bekommen einen Test in `tests/tests.js`. Nur im Notfall: `-OhneTests`. Die Übungs-Steuerung ist umgebaut (`UMBAU-RUNDE.md`, fertig).

## Übungen: die gemeinsame Runden-Steuerung

Jede Übung ist eine **Runde** (`rundeNeu` in `js/05-geruest.js`, Abschnitt „Gemeinsame Runden-Steuerung“). Die Runde kennt: `aktuell` (Zustand der jetzigen Aufgabe),
`verlauf` (frühere Aufgaben **mit** ihrem Zustand), `rueck` (Stelle im Verlauf, wenn man zurückgeblättert hat), `naechste()`, `zeichnen()`, `ende()`
und optional `verlassen(aufgabe)` / `beimBlaettern()`. **Weiter, Zurück und die Schalter (Sitzt · Aussortiert · Pausiert) gibt es nur dort** – nie in einer
Übung nachbauen:
- `rundeWeiter(R)`, `rundeZurueck(R)`, `rundeNavigation(R)` (für `uebungsKarte({ nav })`), `rundeVerdrahten(R, uk)`,
  `rundeSchalterVerdrahten(R, [schlüssel])`, `rundeAufgabe(R)` (die gezeigte Aufgabe: jetzige oder frühere).
- Regeln: Schalter angeklickt → weiter, weggeklickt → bleibt. „Weiter“ geht auch ohne Antwort (Aufgabe bleibt über „‹ Zurück“ als echte Aufgabe erreichbar).
  Es gibt kein „Überspringen“. Schalter sind nie gesperrt.
  Zurückgeblättert zeigt jede Übung dieselbe Aufgabe wie live (Karteikarten: `karteZeigen` mit `hist`; eine frühere Karte lässt sich anders bewerten, `karteNeuBewerten`) – nie eine Sonderansicht.
- Die Übungen: Karteikarten `sitzung` (`kartenRunde`, `karteAufgabe`), Quiz `quiz` (`quizStarten`), Sprechen `sprechen` (`sprechenStarten`),
  Satzbau `satz` (`satzbauStart`), Frage & Antwort `gespraech` (`gespraechStart`). Eine neue Übung liefert nur ihre Aufgabe (`zeigen`), das Prüfen und das Bewerten.
- Pausiert: `S.aussortiert[schlüssel] = { aus: true, bis: Datum }` (2–4 Wochen); `ausAn` = nur Aussortiert, `pausAn` = Pause, `istWeg` = beides (fürs Auswählen).
- Hören üben und Schreiben üben sind „Heute üben“ nur mit einer Richtung (gleiche Reihenfolge `faelligSortiert`, gemeinsames Tageslimit).

## Programmdateien (`js/`)

Der Programmcode liegt in 18 Dateien, die **in der Reihenfolge der Nummern** geladen werden (`index.html`, Liste `DATEIEN` in `sw.js`; das Veröffentlichungsskript prüft beides). Aufteilung nach Thema, Details und Regeln: `UMBAU-DATEIEN.md`.

| Datei | Inhalt |
|---|---|
| `01-basis` | Hilfsfunktionen, Daten aufbereiten, Kennungen, Speichern (`laden`, `speichern`, Lernstand `S`) |
| `02-lernplan` | Lernplan Karteikarten (`bewerte`), Tagesstatistik, Auswahl-Formel, freies Üben, Lernplan Grammatik |
| `03-sprache` | Vorlesen, Spracherkennung, Mikrofon, Vergleich, markierte Lösung, Tipp-Prüfung |
| `04-bausteine` | Kleine Bausteine für Bildschirme, Klick-Handler der App, Schalter Sitzt · Aussortiert · Pausiert (`sitztSchalter`, `ausAn`, `istWeg`), Aktionsleiste (`aktionsLeiste`) |
| `05-geruest` | Gerüst aller Übungen: Übungskarte (`uebungsKarte`), Runden-Steuerung (`rundeNeu`, `rundeWeiter` …) |
| `06-statistik` | Lernstand-Zahlen, Karten im Lernen, Lernkurve, Statistik-Listen, Tagesstatistik, Lernweg |
| `07-start-karten` | Startseite, Themen auswählen, Karteikarten (`karteZeigen`, `kartenRunde`) |
| `08-grammatik` | Grammatik, Kurse, Präpositionen, Verben konjugieren |
| `09-listen` | Übersichtslisten mit Stand (Kategorien, Lückensätze-Seite) |
| `10-uebungen` | Satzbau, Hören, Sprechen, Frage & Antwort |
| `11-weitere-uebungen` | Lückensätze und Zahlen, Thema üben, Themen-Seite und Karten-Zuordnung, eigene Karten |
| `12-heute` | Heute üben |
| `13-claude` | Mit Claude üben, Fehler für Claude |
| `14-fehler` | Fehler wiederholen, Harte Nüsse, typische Fehler, Fehlerprotokoll, Fehleranalyse |
| `15-post-sync` | Hinweise, Rückmeldungen, Postfach, GitHub-Schlüssel, Abgleich zwischen Geräten (`zusammenfuehren`) |
| `16-woerterbuch` | Wörterbuch, Phrasenbuch, Wort-Seite (`wortSeite`, `lernstandZeile`), Listen Aussortiert und Pausiert |
| `17-einstellungen` | Einstellungen |
| `18-start` | Navigation, Offline-Funktion, **Start der App** (immer zuletzt) |

## Regeln für neuen Code

Ausführlich in `UMBAU-DATEIEN.md` (Abschnitt „Regeln für neuen Code“). Kurz: neuer Code kommt in den thematisch passenden Abschnitt (nie einfach ans Ende); eine Funktion höchstens etwa 80 Zeilen (das Veröffentlichungsskript bricht bei mehr als 90 ab), längere von Anfang an in Zusammenstellen · Zeichnen · Verdrahten teilen (Vorbild: `karteKontext` · `karteBildschirm` · `karteVerdrahten`); neue Übungen nur über `rundeNeu` und `uebungsKarte`; kein Code, der beim Laden sofort läuft (außer dem Start der App); keine neuen globalen Variablen: Zustand einer Übung gehört in die Runde bzw. die Aufgabe, Suchtexte, Ansichten und Entwürfe einer Seite in das Objekt `UI` (`js/01-basis.js`); neues Verhalten bekommt einen Test, Ersetztes wird im selben Schritt gelöscht; neue Datei = in `index.html` **und** `sw.js` eintragen; Daten gehören nach `data/`.

## Lernstand-Abgleich

Die App sichert den Lernstand (mit GitHub-Schlüssel) als `lernstand.json` auf dem Zweig **`lernstand`**
(nicht master, gehört nicht zur Webseite) und gleicht so Handy und PC ab. Diesen Zweig nie löschen oder
zurücksetzen. Neue Felder im Lernstand, die zwischen Geräten wandern sollen, in `SYNC_FELDER` und
`zusammenfuehren()` in `js/15-post-sync.js` aufnehmen.

## Wichtige Regeln

- Verknüpfungen immer über feste Kennungen (IDs), nie über Texte.
- **Karten** stehen alle in `data/karten.js`, eine Zeile pro Karte: `Kennung | Thema | Niveau | Art | Italienisch | Deutsch`.
  Thema = UUID aus `data/themen.js` (jede Karte genau ein Thema, unsichere nach „Sonstiges“; die Überschriften `#` in `karten.js`
  nennen den Namen). Niveau = `A1` oder `A2` (das A1-Ziel zählt nur A1-Karten). Art = `W` (Wort: was auf Deutsch ein Wort ist,
  z. B. fare la spesa = einkaufen, oder Artikel + Nomen) oder `P` (Phrase/Satz). **Alle Kennungen im Projekt sind UUIDs** (Karten und
  Themen; neue z. B. mit PowerShell `[guid]::NewGuid().ToString()`); eine vorhandene Kennung NIE ändern (daran hängt der Lernstand).
  `veroeffentlichen.ps1` prüft vor dem Hochladen: UUIDs gültig und eindeutig, jedes Thema gibt es, Niveau und Art stimmen. Karte zu einem Text finden: in `data/karten.js` nach dem Text suchen, die UUID steht vorn. Hinweise
  (`data/hinweise.js`) stehen unter der UUID, dahinter als Kommentar der italienische Text (`"<uuid>": "…", // Text`).
  Wörterbuch und Phrasenbuch
  sind Ansichten über alle Karten (Art W bzw. P) – dafür nichts extra pflegen. Neue Grundformen also als `W`-Karte
  eintragen. Unregelmäßige Verben zusätzlich in `data/verbformen.js` (`VERBEN_FORMEN_EXTRA`).
- **Übungsaufgaben** haben ebenfalls eine UUID als `id`: Lückensätze (`LUECKEN`), `VERB_SAETZE`, `CE_CI_SONO` (je Objekt `{ id: "…", s: …`), Satzbau-Sätze
  (`data/saetze.js`, dritte Spalte) und Fragen (`data/gespraech.js`). Schlüssel im Lernstand, in `hinweise.js`, `postfach.js` und `rueckmeldungen.js`:
  `lk:<Übung>:<UUID>`, `vsatz:<UUID>`, `ce:<UUID>`, `satz:<UUID>`, `dialog:<UUID>`, `art:<UUID der Karte>`. Der Satztext darf sich ändern. Neue
  Aufgabe = neue UUID. `veroeffentlichen.ps1` prüft, dass alle UUIDs gültig und im ganzen Projekt eindeutig sind.
- Neue Datendateien in `index.html` UND in die Liste in `sw.js` eintragen.
- Vor dem Veröffentlichen lokal testen (`lokal-starten.ps1 -OhneBrowser`), auch mit leerem Lernstand.

## Ergänzungen (17.12.2026)
- Karten-Fragen in `data/wuensche.json` können ein Feld `antwort` haben (eingetippte oder gesprochene Antwort des Nutzers) – diese Antwort prüfen und in der Postfach-Antwort darauf eingehen.
- Lückensätze (`LUECKEN`) können je Satz eine Erklärung `e` haben – sie erscheint nach der Antwort als 💡. Neue Übungen immer mit `e` und mit kniffligen Auswahlen (`o`, 4 ähnliche Formen).
- Nachrichten, die mit „📊 Bitte meine Fehler auswerten“ beginnen, kommen von der Seite 📊 Fehleranalyse: persönliche Auswertung
  ins Postfach schreiben (häufigste Fehlerarten, Muster, Satzbau) und – wo sinnvoll – eine gezielte neue Übung (LUECKEN mit `e`) bauen.
