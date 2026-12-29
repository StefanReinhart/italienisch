# Umbau: `app.js` in mehrere Dateien aufteilen (Plan)

Stand: **Schritt 0 und 1 sind erledigt** (Versionen 287 und 288): Die 16 Dateien in `js/` ersetzen `app.js`; ihre Aneinanderreihung ist bitgenau der alte `app.js`. Schritt 2 ist erledigt (Version 289): Es sind jetzt 18 Dateien (Übungskarte und Runden-Steuerung in `05-geruest`, Schalter und Aktionsleiste in `04-bausteine`, Claude und Fehler getrennt); die Tabelle unten zeigt die ursprüngliche Planung, die aktuelle Aufteilung steht in `CLAUDE.md`. Schritt 3 ist erledigt (Version 290): `karteZeigen`, `quizZeigen`, `sprechenZeigen` und `einstellungen` sind in Zusammenstellen (`…Kontext`, `…Anzeigen`) · Zeichnen (`…Bildschirm`, `…Html`) · Verdrahten (`…Verdrahten`) geteilt; die längste Funktion hat jetzt 74 Zeilen. Das Veröffentlichungsskript bricht ab, wenn eine Funktion länger als 90 Zeilen ist. Schritt 4 ist erledigt (Version 291): 17 Variablen für Suchtexte, Ansichten und Entwürfe stehen gebündelt im Objekt `UI` (`js/01-basis.js`); es bleiben nur noch Lernstand, Zwischenspeicher, Sprach-Zustand, die fünf Runden-Variablen und der Sync-Zustand als globale `let`. Schritt 5 (Dokumentation) ist erledigt: `CLAUDE.md` und `ANLEITUNG.md` beschreiben die Dateien und Regeln. **Alle Schritte sind abgeschlossen.** Der Plan setzt auf `UMBAU-RUNDE.md` (fertig) und die Tests in `tests/` auf.

## Ausgangslage (gemessen, Version 284)
- `app.js`: 5.716 Zeilen, 353 Funktionen, 251 Konstanten, 34 globale `let`-Variablen, 61 Abschnitte (nur Kommentare).
- Alles steht in einem gemeinsamen Namensraum; es gibt kein Build-Werkzeug (die App wird als einfache Dateien ausgeliefert).
- Lange Funktionen: `karteZeigen` 136 Zeilen, `einstellungen` 127, `quizZeigen` 119, `sprechenZeigen` 111.

## Ziel
- Mehrere Dateien im Ordner `js/`, jede mit einem Thema (Lernstand, Sprache, Statistik, Karteikarten, Grammatik, Übungen, Fehler, Postfach …).
- Aussehen und Bedienung ändern sich nicht. Die Reihenfolge, in der der Code ausgeführt wird, bleibt in Schritt 1 **bitgenau gleich**.
- Danach: kürzere Funktionen (Zeichnen und Verhalten trennen) und weniger globale Variablen.

## Technische Regeln (warum das ohne Build-Werkzeug geht – und wo es knapp wird)
1. Klassische `<script>`-Dateien teilen sich **einen** globalen Namensraum, auch `const` und `let`. Aufruf von Funktionen und Konstanten aus anderen Dateien geht ohne `import`.
2. Entscheidend ist die **Reihenfolge der `<script>`-Zeilen** in `index.html` (und in der Liste `DATEIEN` in `sw.js`). Solange man den Code in derselben Reihenfolge auf Dateien verteilt, läuft alles wie vorher.
3. Funktionen werden nur **innerhalb einer Datei** vorgezogen („hoisting“). Code, der beim Laden sofort läuft, darf nur Funktionen und Konstanten aus derselben oder einer **früheren** Datei brauchen.
4. Beim Laden sofort ausgeführt wird bisher nur das hier (Zeilen in `app.js`, Version 284):
   - 45, 54: Themen und Gruppen aus den Daten aufbauen (`ALLE_KARTEN.forEach`, `THEMEN_LISTE.forEach`)
   - 88: `let S = laden();` (Lernstand laden)
   - 1010: der Klick-Handler für die ganze App (`$app.addEventListener("click", …)`)
   - 3655: Stundenliste für „Uhrzeit“ (`[1, 2, …].forEach`)
   - 5237–5238: Wunsch-Versand nach Verzögerung und bei Rückkehr in die App
   - 5682–5691: **Start der App** (Karten einsortieren, `route()`, Abgleich) – muss die letzte Datei sein
5. Folge: Die Aufteilung folgt der **heutigen Zeilenreihenfolge**. Verschieben von Blöcken kommt erst danach und einzeln mit Tests.

## Zielstruktur (aufeinanderfolgende Zeilenbereiche, Version 284)
| Datei | Zeilen (ca.) | Inhalt |
|---|---|---|
| `js/01-basis.js` | 1–138 (138) | Hilfsfunktionen, Daten aufbereiten, Kennungen, Speichern |
| `js/02-lernplan.js` | 139–558 (420) | Lernplan Karteikarten, Tagesstatistik, Auswahl-Formel, freies Üben, Lernplan Grammatik |
| `js/03-sprache.js` | 559–939 (381) | Vorlesen, Spracherkennung, Mikrofon, Vergleich, markierte Lösung, Tipp-Prüfung |
| `js/04-bausteine.js` | 940–1127 (188) | Kleine Bausteine für Bildschirme, Klick-Handler der App |
| `js/05-statistik.js` | 1128–1707 (580) | Lernstand-Zahlen, Karten im Lernen, Lernkurve, Statistik-Listen, Tagesstatistik, Lernweg |
| `js/06-start-karten.js` | 1708–2091 (384) | Startseite, Themen auswählen, Karteikarten (`karteZeigen` …) |
| `js/07-grammatik.js` | 2092–2640 (549) | Grammatik, Kurse, Präpositionen, Verben konjugieren |
| `js/08-listen.js` | 2641–2962 (322) | Übersichtslisten mit Stand |
| `js/09-runde-uebungen.js` | 2963–3549 (587) | Runden-Steuerung, Hören, Sprechen, Frage & Antwort (später: Runden-Steuerung als eigene Datei `09a`) |
| `js/10-weitere-uebungen.js` | 3550–3829 (280) | Lückensätze und Zahlen, Grammatik-Stufe, Thema üben, Themen und Karten, eigene Karten |
| `js/11-heute.js` | 3830–4036 (207) | Heute üben |
| `js/12-claude-fehler.js` | 4037–4777 (741) | Mit Claude üben, Fehler für Claude, Fehler wiederholen, Harte Nüsse, typische Fehler, Fehleranalyse (später in zwei Dateien) |
| `js/13-post-sync.js` | 4778–5238 (461) | Hinweise, Rückmeldungen, Postfach, GitHub-Schlüssel, Abgleich zwischen Geräten |
| `js/14-woerterbuch.js` | 5239–5459 (221) | Wörterbuch, Phrasenbuch |
| `js/15-einstellungen.js` | 5460–5661 (202) | Einstellungen, Übungskarte (`uebungsKarte`) |
| `js/16-start.js` | 5662–5716 (55) | Navigation, Offline-Funktion, **Start der App** (immer zuletzt) |

Die Zeilenbereiche sind die heutigen Abschnittsgrenzen; vor dem Schnitt wird jede Grenze noch einmal geprüft.

## Schritte (nach jedem Schritt: Tests grün → veröffentlichen)
**Schritt 0 – Absicherung (vor dem ersten Schnitt) – ERLEDIGT (Version 287)**
- Veröffentlichungsskript prüft: jede Datei in `js/` steht in `index.html` **in der Reihenfolge der Nummern** und in der Liste `DATEIEN` von `sw.js`.
- Die Versionsnummer in den Einstellungen kommt aus dem Offline-Speicher (`sw.js`); im Programmcode muss das Skript nichts mehr ändern (die frühere Ersetzung in `app.js` war wirkungslos und ist entfernt).
- `tests/pruefen.ps1` lädt statt `app.js` alle `js/*.js` in der richtigen Reihenfolge.
- Neuer Test: Alle erwarteten Funktionen und Konstanten sind nach dem Laden vorhanden (Liste der wichtigsten Namen).

**Schritt 1 – mechanischer Schnitt (keine Änderung am Code) – ERLEDIGT (Version 288)**
- Ein einmaliges Skript teilt `app.js` an den Abschnittsgrenzen in die Dateien der Tabelle.
- Nachweis: Die Dateien hintereinander gehängt ergeben **genau** den alten `app.js` (Prüfsumme gleich).
- `app.js` wird gelöscht; `index.html`, `sw.js`, `tests/pruefen.ps1` und die Dokumentation zeigen auf `js/`.
- Tests, lokal im Browser ausprobieren, veröffentlichen, mit dem Handy öffnen (Offline-Cache neu!).

**Schritt 2 – Ordnung in den Dateien (je Datei eine Veröffentlichung)**
- Blöcke an ihren Platz holen, z. B. Runden-Steuerung als eigene Datei (`09a`), „Claude“ und „Fehler“ trennen, Karteikarten von der Startseite trennen.
- Immer erst prüfen, ob beim Laden etwas Sofort-Ausgeführtes von einer späteren Datei abhängt (Regel 3).

**Schritt 3 – Zeichnen und Verhalten trennen**
- `karteZeigen`, `quizZeigen`, `sprechenZeigen`, `einstellungen`: jeweils in „Daten zusammenstellen“, „Bildschirm zeichnen“, „Knöpfe verdrahten“ aufteilen.
- Pro Funktion erst ein Test für das heutige Verhalten, dann umbauen.

**Schritt 4 – weniger globale Variablen (optional)**
- Die 34 globalen `let`-Variablen (z. B. `sitzung`, `quiz`, `sprechen`, `satz`, `gespraech`, Suchtexte) je Datei in ein benanntes Objekt bündeln (`UI.suche`, `Runden.*`). Erst, wenn Schritt 1–3 ruhig laufen.

**Schritt 5 – Dokumentation**
- `CLAUDE.md` und `ANLEITUNG.md`: Dateiübersicht, Regel „neue Datei = in `index.html`, `sw.js` eintragen“, Hinweis auf die Prüfung im Skript.

## Risiken und wie sie abgefangen werden
| Risiko | Gegenmaßnahme |
|---|---|
| Reihenfolge falsch → App startet nicht | Schritt 0 prüft die Reihenfolge; Schritt 1 beweist per Prüfsumme, dass die Reihenfolge gleich blieb |
| Neue Datei fehlt im Offline-Cache → App auf dem Handy bleibt leer oder alt | Veröffentlichungsskript prüft `sw.js` gegen `js/` |
| Sofort-ausgeführter Code braucht Spätes | Liste unter „Technische Regeln“ Punkt 4; Start der App immer als letzte Datei |
| Zwei PCs / zwei Chats ändern `app.js` gleichzeitig → Konflikte | Nur ein Chat gleichzeitig (steht in der Projektanleitung); vor dem Schnitt auf beiden PCs veröffentlichen und synchronisieren |
| Fehlersuche: „Wo stand das vorher?“ | Commit-Beschreibung nennt jede Verschiebung; `git log --follow` hilft bei Dateien nicht, daher Schritt 1 als ein einzelner Commit |
| Handy-Cache alt | Versionsnummer wird wie immer erhöht; nach Schritt 1 einmal die App auf dem Handy neu öffnen und prüfen |

## Regeln für neuen Code (gelten ab jetzt – auch vor der Aufteilung)
1. **Gehört zu einem Abschnitt:** Neuer Code kommt in den Abschnitt (Überschrift `// ---------- … ----------`), zu dem er thematisch passt – nie ans Ende der Datei „weil dort Platz ist“. Passt kein Abschnitt, kommt ein neuer Abschnitt an die passende Stelle (nach der Aufteilung: in die passende Datei; Zuordnung siehe Tabelle oben).
2. **Eine neue Übung** liefert nur ihre Aufgabe (Zustand, Zeichnen, Prüfen, Bewerten) und läuft über `rundeNeu` und `uebungsKarte` (siehe `CLAUDE.md`, Abschnitt Runden-Steuerung). Weiter, Zurück und die Schalter werden nie nachgebaut; es gibt keine Sonderansicht beim Zurückblättern.
3. **Länge:** Eine Funktion hat höchstens etwa **80 Zeilen**. Wird sie länger, wird sie beim Schreiben in „Daten zusammenstellen“, „Bildschirm zeichnen“ und „Knöpfe verdrahten“ geteilt. Bestehende lange Funktionen (`karteZeigen`, `einstellungen`, `quizZeigen`, `sprechenZeigen`) werden in Schritt 3 gekürzt, nicht länger gemacht.
4. **Kein Code beim Laden:** Außer den fünf Stellen unter „Technische Regeln“ Punkt 4 läuft beim Laden nichts. Neue Startaufgaben gehören in `js/16-start.js` (bis zur Aufteilung: an den Anfang des Starts am Ende von `app.js`).
5. **Globale Variablen** nur, wenn sie wirklich über mehrere Bildschirme gelten (Lernstand, Runde). Zustand einer Übung gehört in die Runde bzw. die Aufgabe, nicht in ein neues `let`.
6. **Neue Datei:** In `index.html` (richtige Stelle in der Reihenfolge) **und** in `DATEIEN` in `sw.js` eintragen. Das Veröffentlichungsskript bricht ab, wenn eins fehlt (kommt in Schritt 0).
7. **Test:** Neues Verhalten bekommt einen Test in `tests/tests.js`, bevor es veröffentlicht wird. Gelöscht oder umgebaut wird ein Verhalten nur zusammen mit seinem Test.
8. **Daten statt Code:** Karten, Hinweise, Antwortmuster, Grammatik-Sätze, Postfach gehören in `data/` (siehe `CLAUDE.md`), nicht in `app.js`.
9. **Namen:** Funktionen und Konstanten deutsch und sprechend (`karteNeuBewerten`, `istWeg`); Schlüssel für Lernstand und Aufgaben nur über die vorhandenen Hilfen (`schluessel`, `lkKey`, `satzKey` …), nie von Hand zusammengesetzt.
10. **Aufräumen:** Wer eine Funktion ersetzt, löscht die alte im selben Schritt. Tote Funktionen und Stile werden nicht stehen gelassen.
11. **Ein Chat gleichzeitig** ändert den Code; vor einem Umbau auf beiden PCs veröffentlichen und synchronisieren.

## Was nicht Teil dieses Umbaus ist
- Kein Build-Werkzeug, keine Module (`import`), kein Framework: das bliebe ein eigener, viel größerer Schritt.
- Keine Änderung am Aussehen, an Daten oder am Lernstand.

## Geschätzter Aufwand
- Schritt 0 und 1: eine Sitzung.
- Schritt 2: eine Sitzung, wenn nur Verschiebungen.
- Schritt 3: eine Sitzung je Funktion bzw. zwei Funktionen.
- Schritt 4 und 5: je eine kurze Sitzung.
