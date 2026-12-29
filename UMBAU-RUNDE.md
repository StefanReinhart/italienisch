# Umbau: eine gemeinsame Runden-Steuerung

## Problem
Aussehen und Steuerung der Übungen sind nicht dasselbe. `uebungsKarte()` zeichnet alle Übungsbildschirme gleich, aber hinter jeder Übung
steckt eine eigene „Maschine“ mit eigener Liste, Position, eigenem Verlauf und eigener Behandlung von Weiter, Zurück und den Schaltern
(Sitzt · Aussortiert · Pausiert):

| Maschine | Variable | Übungen |
|---|---|---|
| Karteikarten | `sitzung` (`karteZeigen`, `karteRueckblick`) | Heute üben, Hören, Schreiben, Lesen, Thema üben, Entdecken |
| Quiz | `quiz` (`quizZeigen`) | Lückensätze, Kurs-Übungen, Thema üben (gemischt) |
| Sprechen | `sprechen` (`sprechenZeigen`) | Nachsprechen, aus dem Gedächtnis |
| Satzbau | `satz` (`satzbauZeigen`) | Wörter in Reihenfolge |
| Frage & Antwort | `gespraech` (`gespraechZeigen`) | Frei antworten |

Folge: Jede Regel (z. B. „Schalter angeklickt = weiter, weggeklickt = bleibt“, „kein Überspringen“, „Zurück zeigt die echte Aufgabe“)
musste fünfmal einzeln eingebaut werden.

## Ziel
Eine einzige Runden-Steuerung (`Runde`). Jede Übung liefert nur noch den Inhalt einer Aufgabe:
- `zeigen(aufgabe, zustand)` → Daten für `uebungsKarte`
- `pruefen(aufgabe, eingabe)` → richtig/falsch, Text
- `bewerten(aufgabe, ergebnis)` → Lernstand
- `schluessel(aufgabe)` → Kennung für die Schalter (Karte `id|Richtung` oder Übungs-Kennung)

Die Steuerung selbst gibt es genau einmal: Position, Verlauf mit vollem Zustand jeder Aufgabe, Weiter, Zurück, die drei Schalter
(angeklickt → weiter, weggeklickt → bleibt), Rundenende, Tageslimit.

## Reihenfolge (jeweils: Tests grün → umbauen → Tests grün → veröffentlichen)
0. **Tests** (`tests/tests.js`, `tests/pruefen.ps1`, läuft vor jedem Veröffentlichen) – ERLEDIGT. Sie spielen alle fünf Maschinen durch.
1. **Satzbau** auf `Runde` umstellen – ERLEDIGT (Version 278; die Steuerung steht in `app.js` unter „Gemeinsame Runden-Steuerung“: `rundeNeu`, `rundeWeiter`, `rundeZurueck`, `rundeSchalter`, `rundeVerdrahten`).
2. **Frage & Antwort** und **Sprechen** – ERLEDIGT (Version 279; Zustand je Frage bzw. Karte steht in `gespraechAufgabe` / `sprechAufgabe`, Start über `gespraechStart` / `sprechenStarten`).
3. **Quiz** (Lückensätze, Kurs-Übungen, Thema üben) – ERLEDIGT (Version 280; `quizStarten` baut die Runde, die Aufgaben tragen ihren Zustand selbst, `quizEnde` zeigt das Ergebnis).
4. **Karteikarten** – ERLEDIGT (Version 281; `kartenRunde` baut die Runde, `karteAufgabe` ist der Zustand einer Karte, `karteNaechste` liefert die nächste, `karteEnde` das Rundenende; der Rückblick liest die Verlaufseinträge, die jetzt die Kartenzustände selbst sind).
5. Aufräumen – ERLEDIGT (Version 282; `weiterNachSchalter` und `neuZeichnen` nutzen nur noch die Tabelle `RUNDEN_SEITEN`, die Karteikarten hängen sich über `verlassen` und `beimBlaettern` in die Runde ein).

## Stand
Alle fünf Übungsarten laufen über die gemeinsame Runde. Offen (bewusst): Der Karteikarten-Rückblick (`karteRueckblick`) hat noch eine eigene Zeichenfunktion, weil er „Anders bewerten“ und „Nochmal“ kennt; er liest aber dieselben Zustände aus dem Verlauf.

## Regeln während des Umbaus
- Pro Schritt ein Veröffentlichen; Lernstand und Schlüssel (`uuid|richtung`, `lk:…`, `vsatz:…`, `satz:…`) bleiben unverändert.
- Für jeden Schritt vorher einen Test ergänzen, der das neue Verhalten festhält.
- Nichts am Aussehen ändern, solange es nicht ausdrücklich gewünscht ist.
