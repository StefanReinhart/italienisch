(() => { // eigener Bereich, damit die Namen nicht mit denen der App zusammenstoßen
// Automatische Tests der Italienisch-App. Sie laufen in einem unsichtbaren Chrome (tests/pruefen.ps1, auch beim Veröffentlichen).
// Jeder Test spielt eine Übung wie ein Mensch durch (Knöpfe antippen) und prüft das Ergebnis. Das Ergebnis steht als JSON in <pre id="res">.
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const pruefe = (bed, text) => { if (!bed) throw new Error(text || "Bedingung ist falsch"); };
const gleich = (ist, soll, text) => { if (JSON.stringify(ist) !== JSON.stringify(soll)) throw new Error(`${text || "Wert"}: erwartet ${JSON.stringify(soll)}, war ${JSON.stringify(ist)}`); };
const klick = async (sel) => { const b = document.querySelector(sel); if (!b) throw new Error("Knopf fehlt: " + sel); if (b.disabled) throw new Error("Knopf gesperrt: " + sel); b.click(); await warte(250); };
const text = () => document.getElementById("app").textContent.replace(/\s+/g, " ");
const schalter = () => [...document.querySelectorAll(".al-paar > .btn")].map((b) => b.textContent.trim().replace(/\s+/g, " "));
const qpos = () => (quiz.rueck != null ? quiz.rueck : quiz.verlauf.length); // Stelle in der Quiz-Runde
const RICHT = ["it-de", "de-it", "de-it-s", "it-de-h"];
// Lernstand leeren und 10 Karten in allen Richtungen fällig machen
function frisch() {
  S.karten = {}; S.aussortiert = {}; S.grammatik = {}; S.wdhHeute = { datum: heute(), anzahl: 0 };
  const K = ALLE_KARTEN.filter((k) => !langerSatz(k)).slice(0, 10);
  K.forEach((k, i) => RICHT.forEach((r) => { bewerte(k.id, r, 2); bewerte(k.id, r, 2); const z = S.karten[k.id + "|" + r]; z.faellig = Date.now() - (i + 1) * 3600000; z.wdh = 2; }));
  S.wdhHeute = { datum: heute(), anzahl: 0 };
  S.einstellungen.themen = Object.keys(GRUPPE_NACH_ID);
  speichern(); return K;
}
const runde = (K, r = "it-de", n = 4) => kartenRunde(K.slice(0, n).map((k) => ({ k, r })));

// ---------- Gemeinsame Runden-Steuerung ----------
test("Runden-Steuerung: Weiter, Zurück, Schalter, Ende", async () => {
  let n = 0, gezeichnet = 0, beendet = 0;
  const R = rundeNeu({ zeichnen: () => gezeichnet++, naechste: () => (++n < 4 ? { nr: n } : null), ende: () => beendet++ });
  R.aktuell = { nr: 0 };
  gleich(rundeNavigation(R), { zurueck: false, weiter: "Weiter ›" }, "am Anfang gibt es kein Zurück");
  rundeWeiter(R); rundeWeiter(R); gleich(R.aktuell.nr, 2, "zwei Mal weiter"); gleich(R.verlauf.length, 2, "Verlauf");
  rundeZurueck(R); gleich(rundeAufgabe(R).nr, 1, "Zurück zeigt die vorige Aufgabe"); rundeZurueck(R); gleich(rundeAufgabe(R).nr, 0, "und noch eine zurück"); gleich(rundeNavigation(R).zurueck, false, "ganz am Anfang: kein Zurück mehr");
  rundeWeiter(R); gleich(R.rueck, 1, "in der Vergangenheit: eins weiter"); rundeWeiter(R); gleich(R.rueck, null, "zuletzt zurück zur jetzigen Aufgabe"); gleich(R.aktuell.nr, 2, "die jetzige Aufgabe ist unverändert");
  const g = gezeichnet; rundeSchalter(R, false); gleich(gezeichnet, g + 1, "weggeklickt: bleibt (nur neu gezeichnet)"); gleich(R.aktuell.nr, 2, "weggeklickt: gleiche Aufgabe");
  rundeSchalter(R, true); gleich(R.aktuell.nr, 3, "angeklickt: weiter");
  rundeWeiter(R); gleich(beendet, 1, "Rundenende wird gemeldet"); gleich(R.verlauf.length, 3, "das Ende fügt nichts zum Verlauf hinzu");
});

test("Einstellungen: Regler und Schalter ändern die Einstellungen", async () => {
  frisch(); const E = S.einstellungen, alt = JSON.stringify([E.tempo, E.neueProTag, E.wdhProTag, E.automatischVorlesen, E.heute, S.schluesselInfo]);
  try {
    location.hash = "#einstellungen"; await warte(500);
    const setze = (id, wert, ev) => { const el = document.getElementById(id); el.value = wert; el.dispatchEvent(new Event(ev || "input")); };
    setze("tempo", "0.7"); gleich(E.tempo, 0.7, "Sprechtempo");
    setze("neu", "20"); gleich(E.neueProTag, 20, "Neue Karten pro Tag");
    setze("wdhPT", "150"); gleich(E.wdhProTag, 150, "Wiederholungen pro Tag");
    const auto = document.getElementById("auto"), v0 = E.automatischVorlesen; auto.checked = !v0; auto.dispatchEvent(new Event("change")); gleich(E.automatischVorlesen, !v0, "Automatisch vorlesen");
    const ha = document.querySelector("[data-ha]"); ha.value = ha.max; ha.dispatchEvent(new Event("input")); gleich(E.heute[ha.dataset.ha], +ha.max, "Heute üben: Anzahl");
    setze("ghAblauf", "2027-03-01", "change"); pruefe(S.schluesselInfo && S.schluesselInfo.ablauf > 0, "Ablaufdatum des Schlüssels gemerkt");
    pruefe(document.getElementById("export") && document.getElementById("import") && document.getElementById("reset"), "Sicherungs-Knöpfe sind da");
  } finally { const a = JSON.parse(alt); E.tempo = a[0]; E.neueProTag = a[1]; E.wdhProTag = a[2]; E.automatischVorlesen = a[3]; if (a[4] === undefined) delete E.heute; else E.heute = a[4]; S.schluesselInfo = a[5]; speichern(); }
});

// ---------- Aufbau ----------
test("Alle wichtigen Funktionen und Konstanten sind geladen", async () => {
  const namen = ["laden", "speichern", "bewerte", "faelligeKarten", "faelligSortiert", "kartenRunde", "karteZeigen", "karteNeuBewerten", "quizStarten", "quizZeigen", "quizEnde", "sprechenStarten", "sprechenZeigen", "satzbauStart", "satzbauZeigen", "gespraechStart", "gespraechZeigen", "rundeNeu", "rundeWeiter", "rundeZurueck", "rundeSchalter", "uebungsKarte", "aktionsLeiste", "route", "wortSeite", "themenSeite", "pausiertSeite", "aussortiertSeite", "einstellungen", "postfachSeite", "abgleichen", "schluesselPruefen", "wuenscheSenden", "eigeneKartenEinbauen", "heuteStarten", "fehleranalyseSeite", "hoerenMenue", "schreibenMenue", "istWeg", "pausAn", "ausAn", "ALLE_KARTEN", "THEMEN_LISTE", "KARTE_NACH_ID", "RUNDEN_SEITEN", "S"];
  const fehlen = namen.filter((n) => new Function("return typeof " + n)() === "undefined");
  gleich(fehlen, [], "diese Namen fehlen nach dem Laden (Datei fehlt oder falsche Reihenfolge)");
});

// ---------- Seiten ----------
test("Alle Seiten laden ohne Fehler", async () => {
  frisch();
  const fehlerVorher = window.__f.length;
  for (const h of ["start", "statistik", "statistik/verstehen", "statistik/sicher", "statistik/sagen", "statistik/schreiben", "statistik/hoeren", "statistik/quote", "statistik/neu", "lernen/verstehen", "lernen/sagen", "heute", "claude", "karten", "sprechen", "gespraech", "grammatik", "tabellen", "verben/alle", "themen", "fehler", "fehlerkarten", "fehleranalyse", "aussortiert", "pausiert", "hoeren", "schreiben", "einstellungen", "lernweg", "nachschlagen", "phrasen", "phrasenbuch", "post", "postfach", "postarchiv", "galerie"]) {
    location.hash = "#" + h; await warte(350);
    pruefe(text().length > 50, `Seite #${h} ist leer`);
  }
  gleich(window.__f.slice(fehlerVorher), [], "JavaScript-Fehler beim Laden der Seiten");
});

// ---------- Karteikarten-Runde ----------
test("Karteikarten: Weiter und Zurück zeigen die echte Karte", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(400);
  pruefe(!/Überspringen/.test(text()), "Überspringen darf es nicht mehr geben");
  gleich(schalter().length, 3, "drei Schalter");
  await klick('[data-uk="navweiter"]'); gleich(sitzung.pos, 1, "Weiter ohne Bewertung geht zur nächsten Karte");
  await klick('[data-uk="zurueck"]'); gleich(sitzung.rueck, 0, "Zurück zeigt Karte 1");
  pruefe(/nicht bewertet/.test(document.querySelector(".uk-kopf").textContent), "Rückblick sagt 'nicht bewertet'");
  pruefe(document.querySelector('[data-uk="aufdecken"]'), "die übergangene Karte ist wieder zugedeckt und lässt sich aufdecken und bewerten");
  await klick('[data-uk="navweiter"]'); gleich(sitzung.rueck, null, "Weiter aus dem Rückblick geht zur jetzigen Karte");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]');
  pruefe(sitzung === null && /Geschafft/.test(text()), "nach der letzten Karte endet die Runde");
});
test("Karteikarten: Bewerten", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  const vor = S.karten[K[0].id + "|it-de"].wdh;
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="2"]');
  gleich(sitzung.pos, 1, "nach der Bewertung kommt die nächste Karte");
  pruefe(S.karten[K[0].id + "|it-de"].wdh > vor, "Bewertung wurde gespeichert");
});
test("Karteikarten: Schalter-Regel (angeklickt = weiter, weggeklickt = bleibt)", async () => {
  const K = frisch(); runde(K, "it-de", 6); await warte(300);
  for (const [sel, an, name] of [[".b-pause", (id) => istPausiert(id, "it-de"), "Pausiert"], [".b-aussort", (id) => istAussortiert(id, "it-de"), "Aussortiert"]]) {
    const id = sitzung.liste[sitzung.pos].k.id, pos = sitzung.pos;
    await klick(sel); gleich(sitzung.pos, pos + 1, name + " angeklickt: weiter"); pruefe(an(id), name + " ist gesetzt");
    await klick('[data-uk="zurueck"]'); pruefe(document.querySelector(sel).textContent.includes(name === "Pausiert" ? "⏸️" : "🗃️"), name + " zeigt das Symbol");
    await klick(sel); pruefe(!an(id), name + " ist weggeklickt"); gleich(sitzung.rueck, sitzung.verlauf.length - 1, name + " weggeklickt: bleibt auf der Karte");
    await klick('[data-uk="navweiter"]');
  }
  const id = sitzung.liste[sitzung.pos].k.id;
  await klick(".b-sicher"); pruefe(istSicher(id, "it-de"), "Sitzt ist gesetzt"); pruefe(sitzung.rueck == null, "Sitzt angeklickt: weiter");
  await klick('[data-uk="zurueck"]'); pruefe(/🏆/.test(schalter()[0]), "Sitzt zeigt den Pokal");
  await klick(".b-sicher"); pruefe(!istSicher(id, "it-de"), "Sitzt weggeklickt"); pruefe(sitzung.rueck != null, "Sitzt weggeklickt: bleibt");
});
test("Karteikarten: Schalter sind nie gesperrt", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  pruefe([...document.querySelectorAll(".al-paar > .btn")].every((b) => !b.disabled), "alle drei Schalter sind sofort bedienbar");
});

test("Karteikarten: Nicht gewusst kommt am Ende der Runde nochmal", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="0"]');
  gleich(sitzung.liste.length, 4, "die Karte wird hinten angehängt"); gleich(sitzung.pos, 1, "weiter zur nächsten Karte");
  gleich(S.karten[K[0].id + "|it-de"].falsch > 0, true, "Fehler wurde gezählt");
});
test("Karteikarten: Rückblick – anders bewerten", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="2"]');
  await klick('[data-uk="zurueck"]'); pruefe(/bewertet mit/.test(document.querySelector(".uk-kopf").textContent), "Rückblick nennt die Bewertung");
  const eintrag = sitzung.verlauf[0]; gleich(eintrag.n, 2, "Bewertung gemerkt");
  await klick('[data-n="3"]'); gleich(sitzung.verlauf[0].n, 3, "neu bewertet");
  await klick('[data-uk="navweiter"]'); gleich(sitzung.rueck, null, "Weiter geht zur jetzigen Karte");
});
test("Karteikarten: Schreiben – eigene Antwort steht im Rückblick", async () => {
  const K = frisch(); runde(K, "de-it-s", 3); await warte(300);
  const f = document.querySelector('[data-uk="feld"]'); f.value = "xyzabc"; await klick('[data-uk="pruefen"]');
  pruefe(rundeAufgabe(sitzung).eingabe && rundeAufgabe(sitzung).aufgedeckt, "Antwort ausgewertet, Karte aufgedeckt");
  await klick('[data-n="0"]'); await klick('[data-uk="zurueck"]');
  pruefe(/xyzabc/.test(text()), "Rückblick zeigt deine Antwort");
});
test("Karteikarten: Nochmal deckt die Karte wieder zu", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  await klick('[data-uk="aufdecken"]'); pruefe(rundeAufgabe(sitzung).aufgedeckt, "aufgedeckt");
  await klick("#kNochmal"); pruefe(!rundeAufgabe(sitzung).aufgedeckt && sitzung.pos === 0, "wieder zugedeckt, gleiche Karte");
});
test("Karteikarten: Hören – Text einblenden wechselt auf Lesen", async () => {
  const K = frisch(); runde(K, "it-de-h", 3); await warte(300);
  await klick('[data-uk="text"]'); gleich(rundeAufgabe(sitzung).r, "it-de", "Richtung wird Lesen"); gleich(sitzung.liste[sitzung.pos].r, "it-de", "auch in der Liste");
});
test("Karteikarten: Neues entdecken mit Tagesziel", async () => {
  frisch(); const neue = ALLE_KARTEN.filter((k) => !langerSatz(k)).slice(100, 106);
  kartenRunde(neue.map((k) => ({ k, r: "it-de" })), { entdecken: true, limit: 2 }); await warte(400);
  await klick('[data-uk="aufdecken"]'); await klick('[data-ent="neu"]');
  await klick('[data-uk="aufdecken"]'); await klick('[data-ent="kannte"]');
  pruefe(sitzung === null && /Geschafft/.test(text()) && /2 neue/.test(text()), "nach dem Tagesziel endet die Runde");
});
test("Karteikarten: Runde mit 'danach' ruft den nächsten Schritt auf", async () => {
  const K = frisch(); let danach = 0; kartenRunde(K.slice(0, 2).map((k) => ({ k, r: "it-de" })), { danach: () => danach++ }); await warte(300);
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]'); gleich(danach, 1, "danach wurde aufgerufen");
});

test("Runden-Steuerung: Einhängepunkt verlassen", async () => {
  let n = 0; const verlassen = [];
  const R = rundeNeu({ zeichnen: () => {}, naechste: () => ({ nr: ++n }), verlassen: (a) => verlassen.push(a.nr) });
  R.aktuell = { nr: 0 };
  rundeWeiter(R); gleich(verlassen, [0], "verlassen läuft, bevor die Aufgabe in den Verlauf kommt");
  rundeZurueck(R); rundeWeiter(R); gleich(verlassen, [0], "im Verlauf blättern verlässt nichts neu");
});
test("Karteikarten: Zurückgeblätterte Karte ist die echte Karte (gleicher Bildschirm)", async () => {
  const K = frisch(); runde(K, "it-de", 4); await warte(300);
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="2"]'); await klick('[data-uk="zurueck"]');
  const kopf = document.querySelector(".uk-kopf").textContent; pruefe(/bewertet mit/.test(kopf) && /Was heißt das/.test(kopf), "gleiche Frage wie live, dazu die Bewertung");
  pruefe(document.querySelector("#kNochmal") && !document.querySelector("#kRNochmal"), "gleiche Knopfleiste mit Nochmal");
  pruefe(document.querySelector(".vorschlag") && /Anders bewerten/.test(text()), "bisherige Bewertung ist hervorgehoben");
  await klick("#kNochmal"); pruefe(!rundeAufgabe(sitzung).aufgedeckt && sitzung.rueck === 0, "Nochmal deckt die Karte zu, man bleibt auf ihr");
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="3"]'); gleich(sitzung.verlauf[0].n, 3, "neu bewertet, ersetzt die erste Bewertung");
  const id = rundeAufgabe(sitzung).k.id; await klick(".b-pause"); pruefe(istPausiert(id, "it-de"), "Pause gesetzt"); gleich(sitzung.rueck, null, "angeklickt in der Vergangenheit: weiter zur jetzigen Karte");
});
test("Karteikarten: übergangene Karte lässt sich nachträglich bewerten", async () => {
  const K = frisch(); runde(K, "it-de", 3); await warte(300);
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="zurueck"]');
  await klick('[data-uk="aufdecken"]'); await klick('[data-n="2"]');
  gleich(sitzung.verlauf[0].n, 2, "nachträglich mit Gut bewertet"); pruefe(S.karten[K[0].id + "|it-de"].wdh >= 3, "Lernstand wurde angepasst");
});

test("Neues entdecken: Zurück zeigt die Karte mit normalen Bewertungsknöpfen", async () => {
  frisch(); const neue = ALLE_KARTEN.filter((k) => !langerSatz(k)).slice(100, 104);
  kartenRunde(neue.map((k) => ({ k, r: "it-de" })), { entdecken: true, limit: 3 }); await warte(400);
  await klick('[data-uk="aufdecken"]'); await klick('[data-ent="kannte"]'); await klick('[data-uk="zurueck"]');
  pruefe(document.querySelectorAll("[data-n]").length >= 4 && !document.querySelector("[data-ent]"), "in der Vergangenheit: Schwer/Gut/Leicht statt Kannte/Neu");
  await klick('[data-n="0"]'); gleich(sitzung.verlauf[0].n, 0, "als Nicht gewusst neu bewertet");
});

test("Kartenseite: Lernstand je Richtung mit den drei Schaltern", async () => {
  const K = frisch(), id = K[0].id; location.hash = "#wort/" + encodeURIComponent(id); await warte(500);
  const zeilen = [...document.querySelectorAll(".lernstand-tab tr")]; pruefe(zeilen.length >= 3, "Zeile je Lernstand");
  pruefe(zeilen.every((z) => z.querySelectorAll("td").length === 2 && z.querySelectorAll(".btn").length === 3), "je Zeile Name + drei Schalter, keine weiteren Spalten");
  pruefe(!/Nochmal lernen/.test(text()), "kein 'Nochmal lernen'-Knopf mehr");
  pruefe(/☐ Sitzt/.test(zeilen[0].textContent) && /Aussortiert/.test(zeilen[0].textContent) && /Pausiert/.test(zeilen[0].textContent), "Beschriftung wie in den Lernkarten");
  await klick('[data-pausetoggle="' + id + '|it-de"]'); pruefe(istPausiert(id, "it-de"), "Pausiert gesetzt"); pruefe(/⏸️ Pausiert/.test(text()), "Pausiert zeigt das Symbol");
  await klick('[data-pausetoggle="' + id + '|it-de"]'); pruefe(!istPausiert(id, "it-de"), "Pause weggeklickt");
  await klick('[data-austoggle="' + id + '|it-de"]'); pruefe(istAussortiert(id, "it-de"), "Aussortiert gesetzt");
  await klick('[data-austoggle="' + id + '|it-de"]'); pruefe(!istAussortiert(id, "it-de"), "Aussortiert weggeklickt");
});

// ---------- Hören / Schreiben ----------
for (const [seite, r, name] of [["hoeren", "it-de-h", "Hören"], ["schreiben", "de-it-s", "Schreiben"]]) {
  test(`${name} üben: nur die eigene Richtung, gemeinsames Tageslimit`, async () => {
    frisch(); location.hash = "#" + seite; await warte(300);
    pruefe(!document.getElementById("diktat") && !/Überspringen|Diktat/.test(text()), "kein Diktat, kein Überspringen");
    await klick("#los"); gleich(location.hash, "#karte", name + " startet");
    pruefe(sitzung.liste.length > 0 && sitzung.liste.every((x) => x.r === r), "nur Richtung " + r);
    pruefe(sitzung.liste.length <= heuteAnzahl("wdh"), "höchstens so viele wie bei Heute üben");
    S.wdhHeute = { datum: heute(), anzahl: 200 }; location.hash = "#" + seite; await warte(300); await klick("#los");
    gleich(location.hash, "#" + seite, "bei erreichtem Tageslimit startet keine Runde");
  });
}

// ---------- Quiz ----------
test("Quiz: Weiter, Zurück und Sitzt vor der Antwort", async () => {
  const K = frisch(); quizStarten({ aufgaben: K.slice(0, 4).map((k) => kursDeItAufgabe(k, false)), pos: 0, punkte: 0, zurueck: "start", titel: "Test" }); await warte(400);
  pruefe(!/Überspringen/.test(text()), "kein Überspringen");
  gleich(schalter().length, 3, "drei Schalter"); pruefe([...document.querySelectorAll(".al-paar > .btn")].every((b) => !b.disabled), "Schalter vor der Antwort bedienbar");
  await klick('[data-uk="navweiter"]'); gleich(qpos(), 1, "Weiter"); await klick('[data-uk="zurueck"]'); gleich(qpos(), 0, "Zurück");
  await klick('[data-uk="sitzt"]'); pruefe(istSicher(K[0].id, "de-it-s"), "Sitzt gesetzt"); gleich(qpos(), 1, "Sitzt angeklickt: weiter");
  await klick('[data-uk="zurueck"]'); pruefe(/🏆/.test(schalter()[0]), "Pokal sichtbar");
  await klick('[data-uk="sitzt"]'); pruefe(!istSicher(K[0].id, "de-it-s"), "Sitzt weggeklickt"); gleich(qpos(), 0, "Sitzt weggeklickt: bleibt");
  const q0 = qpos(); await klick(".b-pause"); gleich(qpos(), q0 + 1, "Pausiert angeklickt: weiter");
  await klick('[data-uk="zurueck"]'); pruefe(/⏸️/.test(schalter()[2]), "Pause sichtbar"); await klick(".b-pause"); gleich(qpos(), q0, "Pausiert weggeklickt: bleibt");
});
test("Quiz: Auswahl-Antwort, Nicht gewusst und Nochmal", async () => {
  const K = frisch(); quizStarten({ aufgaben: K.slice(0, 3).map((k) => hoerAufgabe(k, K)), pos: 0, punkte: 0, zurueck: "start", titel: "Test" }); await warte(500);
  const optionen = () => [...document.querySelectorAll('[data-uk="option"]')];
  const rich = rundeAufgabe(quiz).richtig; optionen().find((b) => b.dataset.o === rich).click(); await warte(300);
  gleich(quiz.punkte, 1, "richtige Auswahl gibt einen Punkt"); pruefe(/Richtig/.test(text()), "Meldung 'Richtig'");
  await klick('[data-uk="nichtgewusst"]'); gleich(quiz.punkte, 0, "geraten zählt nicht: der Punkt geht zurück"); pruefe(/Gemerkt/.test(text()), "Weiß nicht wird gemerkt");
  await klick("#qNochmal"); pruefe(!rundeAufgabe(quiz)._erg, "Nochmal macht die Aufgabe wieder offen");
  optionen().find((b) => b.dataset.o !== rich).click(); await warte(300);
  pruefe(/Übung – zählt nicht/.test(text()), "zweite Antwort ist Übung"); gleich(quiz.punkte, 0, "Übung gibt keinen Punkt");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="nichtgewusst"]');
  pruefe(/Kein Problem/.test(text()), "Weiß nicht vor der Antwort zeigt die Lösung"); pruefe(rundeAufgabe(quiz)._erg && rundeAufgabe(quiz)._erg.ng, "als 'nicht gewusst' vermerkt");
});
test("Quiz: falsche Auswahl zählt keinen Punkt und wird als Fehler gemerkt", async () => {
  const K = frisch(); quizStarten({ aufgaben: K.slice(0, 2).map((k) => hoerAufgabe(k, K)), pos: 0, punkte: 0, zurueck: "start", titel: "Test" }); await warte(500);
  const rich = rundeAufgabe(quiz).richtig; [...document.querySelectorAll('[data-uk="option"]')].find((b) => b.dataset.o !== rich).click(); await warte(300);
  gleich(quiz.punkte, 0, "kein Punkt"); pruefe(/falsch/.test(text()), "Meldung 'falsch'"); pruefe(rundeAufgabe(quiz)._fk, "Fehler wurde protokolliert");
});
test("Quiz: falsche Antwort tippen, Schalter bleiben bedienbar", async () => {
  const K = frisch(); quizStarten({ aufgaben: K.slice(0, 3).map((k) => kursDeItAufgabe(k, false)), pos: 0, punkte: 0, zurueck: "start", titel: "Test" }); await warte(300);
  const f = document.querySelector('[data-uk="feld"]'); f.value = "xyz"; await klick('[data-uk="pruefen"]');
  pruefe([...document.querySelectorAll(".al-paar > .btn")].every((b) => !b.disabled), "nach falscher Antwort bedienbar");
});
test("Lückensätze: Schalter-Regel", async () => {
  frisch(); location.hash = "#uebung/mehrzahl"; await warte(500);
  const b = [...document.querySelectorAll("button")].find((x) => /üben/.test(x.textContent)); pruefe(b, "Übungs-Knopf fehlt"); b.click(); await warte(500);
  const p0 = qpos(); await klick("[data-qgpause]"); gleich(qpos(), p0 + 1, "Pausiert angeklickt: weiter");
  await klick('[data-uk="zurueck"]'); pruefe(/⏸️/.test(schalter()[2]), "Pause sichtbar");
  const p1 = qpos(); await klick("[data-qgpause]"); gleich(qpos(), p1, "Pausiert weggeklickt: bleibt"); pruefe(/☐/.test(schalter()[2]), "wieder Checkbox");
});

test("Quiz: Antwort bleibt über Zurück erhalten, Punkte, Rundenende", async () => {
  const K = frisch(); let ende = 0;
  quizStarten({ aufgaben: K.slice(0, 2).map((k) => kursDeItAufgabe(k, false)), pos: 0, punkte: 0, zurueck: "start", titel: "Test", beimEnde: () => ende++ }); await warte(400);
  const f = document.querySelector('[data-uk="feld"]'); f.value = K[0].it; await klick('[data-uk="pruefen"]');
  gleich(quiz.punkte, 1, "richtige Antwort gibt einen Punkt"); pruefe(rundeAufgabe(quiz)._erg && rundeAufgabe(quiz)._erg.ok, "Ergebnis gemerkt");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="zurueck"]');
  pruefe(rundeAufgabe(quiz)._erg && /Richtig/.test(text()), "Zurück zeigt die Aufgabe mit dem Ergebnis");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]');
  pruefe(/1 von 2/.test(text()), "am Ende steht das Ergebnis (1 von 2)"); gleich(ende, 1, "beimEnde läuft genau einmal");
  quizZeigen(); await warte(200); gleich(ende, 1, "erneutes Zeichnen ruft beimEnde nicht nochmal auf");
});
test("Quiz: leere Aufgabenliste zeigt das Ergebnis statt abzustürzen", async () => {
  frisch(); quizStarten({ aufgaben: [], pos: 0, punkte: 0, zurueck: "start", titel: "Leer" }); await warte(300);
  pruefe(/0 von 0/.test(text()), "Ergebnisseite erscheint");
});

test("Quiz: die Start-Funktionen der Übungen öffnen eine Aufgabe", async () => {
  frisch(); const fehlerVorher = window.__f.length;
  for (const [name, start] of [["Artikel", () => artikelStart()], ["c'è / ci sono", () => ceStart()], ["Verben im Satz", () => vsatzStart()], ["Zahlen", () => uebungStarten("Zahlen", [{ zahlen: true }], "grammatik", "uebung/zahlen")]]) {
    quiz = null; start(); await warte(500);
    pruefe(quiz && rundeAufgabe(quiz) && quiz.liste.length > 0, name + ": keine Aufgabe");
    pruefe(document.querySelector('[data-uk="navweiter"]'), name + ": keine Karte zu sehen");
    await klick('[data-uk="navweiter"]'); await klick('[data-uk="zurueck"]');
  }
  gleich(window.__f.slice(fehlerVorher), [], "JavaScript-Fehler in den Übungen");
});

// ---------- Satzbau ----------
const loeseSatz = async (a) => { const benutzt = new Set(); for (const w of a.woerter) { const i = a.gemischt.findIndex((x, j) => x.w === w && !benutzt.has(j) && !a.gewaehlt.includes(j)); benutzt.add(i); await klick(`[data-uk="wort"][data-k="${i}"]`); } };
test("Satzbau: lösen, Weiter, Zurück zeigt die echte Aufgabe", async () => {
  frisch(); satzbauStart(null, []); await warte(400);
  const s1 = satz.aktuell.s.de; await loeseSatz(satz.aktuell); await klick('[data-uk="pruefen"]'); gleich(satz.aktuell.richtig, true, "richtig gelöst");
  await klick('[data-uk="navweiter"]'); const s2 = satz.aktuell.s.de; await klick('[data-uk="navweiter"]'); // zweiten Satz überspringen
  await klick('[data-uk="zurueck"]'); pruefe(text().includes(s2) && document.querySelector('[data-uk="wort"]'), "übersprungene Aufgabe ist wieder lösbar");
  const a = satz.verlauf[satz.rueck]; await loeseSatz(a); await klick('[data-uk="pruefen"]'); pruefe(a.geprueft && a.richtig, "nachträglich gelöst");
  await klick('[data-uk="zurueck"]'); pruefe(text().includes(s1) && /Richtig/.test(text()), "erste Aufgabe mit Ergebnis");
  await klick("#sbNochmal"); gleich(satz.verlauf[0].geprueft, false, "Nochmal deckt wieder zu");
});
test("Satzbau: Runde aus schwachen Sätzen läuft weiter", async () => {
  frisch(); satzbauStart([SAETZE_LISTE[0], SAETZE_LISTE[1]]); await warte(300);
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]');
  pruefe(satz.aktuell && satz.verlauf.length === 2 && satz.pool.length > 0, "Runde läuft nach dem Wechsel der Satzquelle weiter");
});
test("Satzbau: Schalter-Regel", async () => {
  frisch(); satzbauStart(null, []); await warte(300);
  await klick("[data-qgpause]"); gleich(satz.verlauf.length, 1, "Pausiert angeklickt: nächster Satz");
  await klick('[data-uk="zurueck"]'); const r = satz.rueck; await klick("[data-qgpause]"); gleich(satz.rueck, r, "Pausiert weggeklickt: bleibt");
});

// ---------- Sprechen / Frage & Antwort ----------
test("Sprechen: Weiter, Zurück, Schalter-Regel", async () => {
  const K = frisch(); sprechenStarten(K.slice(0, 4), { fest: true }); await warte(500);
  pruefe(!/Überspringen/.test(text()), "kein Überspringen");
  await klick('[data-uk="navweiter"]'); const sp = () => rundeAufgabe(sprechen).pos; gleich(sp(), 1, "Weiter"); await klick('[data-uk="zurueck"]'); gleich(sp(), 0, "Zurück");
  await klick('[data-uk="sitzt"]'); gleich(sprechen.rueck, null, "Sitzt angeklickt: weiter zur jetzigen Karte"); gleich(sp(), 1, "Sitzt angeklickt: weiter");
});
test("Frage & Antwort: Weiter, Zurück, Schalter-Regel", async () => {
  frisch(); gespraechStart(gZiehen(ALLE_FRAGEN, (q) => q.key, 3)); await warte(500); const gp = () => (gespraech.rueck != null ? gespraech.rueck : gespraech.verlauf.length);
  pruefe(!/Überspringen/.test(text()), "kein Überspringen");
  await klick('[data-uk="navweiter"]'); gleich(gp(), 1, "Weiter"); await klick('[data-uk="zurueck"]'); gleich(gp(), 0, "Zurück"); pruefe(/Frage/.test(text()), "Zurück zeigt die echte Frage"); await klick('[data-uk="navweiter"]');
  await klick("[data-qgpause]"); gleich(gp(), 2, "Pausiert angeklickt: weiter");
});

test("Frage & Antwort: Antwort bleibt über Zurück erhalten, Rundenende", async () => {
  frisch(); gespraechStart(gZiehen(ALLE_FRAGEN, (q) => q.key, 2)); await warte(500);
  const f = document.querySelector('[data-uk="feld"]'); f.value = "xyz"; await klick('[data-uk="pruefen"]');
  pruefe(rundeAufgabe(gespraech).ergebnis, "Antwort wurde ausgewertet");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="zurueck"]');
  pruefe(rundeAufgabe(gespraech).ergebnis && /Deine Antwort/.test(text()), "Zurück zeigt die Frage mit dem Ergebnis");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]');
  pruefe(gespraech === null && /Bravo/.test(text()), "nach der letzten Frage endet die Runde");
});
test("Sprechen: Antwort eintippen wird ausgewertet, Nicht gewusst wird gemerkt", async () => {
  const K = frisch(); S.einstellungen.sprechenModus = "gedaechtnis"; sprechenStarten(K.slice(0, 3), { fest: true, endlich: true }); await warte(500);
  const feld = document.querySelector('[data-uk="feld"]'); pruefe(feld, "Eingabefeld ist da"); feld.value = rundeAufgabe(sprechen).k.it; await klick('[data-uk="pruefen"]');
  const e = rundeAufgabe(sprechen).ergebnis; pruefe(e && e.prozent === 100, "richtig gesagt: 100 %"); gleich(sprechen.gewusst, 1, "zählt als gewusst"); gleich(sprechen.gefragt, 1, "zählt als gefragt");
  pruefe(/Super/.test(text()), "Urteil wird angezeigt");
  await klick('[data-uk="navweiter"]');
  await klick('[data-uk="nichtgewusst"]'); pruefe(rundeAufgabe(sprechen).nichtGewusst, "als nicht gewusst vermerkt"); pruefe(sprechen.verfehlt.length === 1, "steht in der Liste der nicht gewussten Sätze");
  S.einstellungen.sprechenModus = "zeigen";
});
test("Sprechen: Zustand bleibt über Zurück, nicht gewusst kommt nochmal, Rundenende", async () => {
  const K = frisch(); S.einstellungen.sprechenModus = "gedaechtnis"; sprechenStarten(K.slice(0, 2), { fest: true, endlich: true }); await warte(500);
  await klick('[data-uk="zeigen"]'); pruefe(rundeAufgabe(sprechen).gezeigt, "Lösung gezeigt");
  await klick('[data-uk="navweiter"]'); gleich(sprechen.liste.length, 3, "die nicht gewusste Karte wird hinten angehängt");
  await klick('[data-uk="zurueck"]'); pruefe(rundeAufgabe(sprechen).gezeigt, "Zurück zeigt die Karte mit ihrem Zustand");
  await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]'); await klick('[data-uk="navweiter"]');
  pruefe(/Sätze geübt/.test(text()), "am Ende kommt der Abschluss");
  S.einstellungen.sprechenModus = "zeigen";
});

// ---------- Lernstand-Regeln ----------
test("Pausiert und Aussortiert: Filter, Ablauf, gegenseitiger Ausschluss", async () => {
  const K = frisch(), id = K[0].id;
  const faellig = () => faelligeKarten().some((x) => x.k.id === id && x.r === "it-de");
  pruefe(faellig(), "Karte ist zuerst fällig");
  pausierenSetzen(id, "it-de"); pruefe(istPausiert(id, "it-de") && !istAussortiert(id, "it-de"), "pausiert, nicht aussortiert"); pruefe(!faelligeKarten().some((x) => x.k.id === id && x.r === "it-de"), "pausiert: nicht fällig");
  const bis = S.aussortiert[id + "|it-de"].bis; pruefe(bis > Date.now() + 13 * 86400000 && bis < Date.now() + 29 * 86400000, "Pause dauert 2–4 Wochen");
  S.aussortiert[id + "|it-de"].bis = Date.now() - 1000; pruefe(!istPausiert(id, "it-de") && !istAussortiert(id, "it-de"), "Pause läuft ab");
  aussortierenSetzen(id, true, "it-de"); pruefe(istAussortiert(id, "it-de") && !istPausiert(id, "it-de"), "aussortiert ersetzt Pause");
  pausierenSetzen(id, "it-de"); pruefe(!istAussortiert(id, "it-de") && istPausiert(id, "it-de"), "Pause ersetzt Aussortiert");
  wiederAufnehmen(id, "it-de"); pruefe(!istWeg(id, "it-de"), "wieder aufgenommen");
});

// ---------- Ablauf ----------
(async () => {
  const out = document.getElementById("res"), res = { ok: 0, fehler: [] };
  window.__f = window.__f || [];
  await warte(1500);
  for (const t of tests) {
    try { await t.fn(); res.ok++; } catch (e) { res.fehler.push(`${t.name}: ${e && e.message || e}`); }
    sitzung = null; quiz = null; sprechen = null; satz = null;
  }
  res.jsFehler = window.__f.slice(); res.gesamt = tests.length;
  out.textContent = JSON.stringify(res);
})();
})();
