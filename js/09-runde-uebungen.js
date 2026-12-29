// ---------- Gemeinsame Runden-Steuerung (siehe UMBAU-RUNDE.md) ----------
// Eine Runde R = { aktuell, verlauf, rueck, naechste, zeichnen, ende?, verlassen? }
//   aktuell  = Zustand der jetzigen Aufgabe (ein Objekt, das die Übung selbst festlegt)
//   verlauf  = frühere Aufgaben MIT ihrem Zustand – „‹ Zurück“ zeigt sie wieder als echte Aufgabe
//   rueck    = Stelle im Verlauf, wenn man gerade zurückgeblättert hat, sonst null
//   naechste = () => Zustand der nächsten Aufgabe (null = Rundenende) · zeichnen = () => Bildschirm neu zeichnen · ende = () => Rundenende
//   verlassen(aufgabe) = wird aufgerufen, bevor die jetzige Aufgabe in den Verlauf kommt (z. B. Stand für den Rückblick merken)
// Weiter, Zurück und die Schalter (Sitzt · Aussortiert · Pausiert) gibt es hier genau einmal.
const rundeNeu = (opt) => ({ aktuell: null, verlauf: [], rueck: null, ...opt });
const rundeAufgabe = (R) => (R.rueck != null ? R.verlauf[R.rueck] : R.aktuell); // die gezeigte Aufgabe
const rundeNavigation = (R) => ({ zurueck: R.rueck != null ? R.rueck > 0 : R.verlauf.length > 0, weiter: "Weiter ›" });
function rundeWeiter(R) {
  if (R.rueck != null) { R.rueck = R.rueck + 1 < R.verlauf.length ? R.rueck + 1 : null; return R.zeichnen(); } // in der Vergangenheit: eins weiter, zuletzt zur jetzigen Aufgabe
  if (R.verlassen) R.verlassen(R.aktuell);
  const jetzt = R.aktuell; R.verlauf.push(jetzt);
  const neu = R.naechste();
  if (!neu) { R.verlauf.pop(); return R.ende ? R.ende() : R.zeichnen(); }
  R.aktuell = neu; R.zeichnen();
}
function rundeZurueck(R) { R.rueck = R.rueck != null ? R.rueck - 1 : R.verlauf.length - 1; R.zeichnen(); }
const rundeSchalter = (R, an) => (an ? rundeWeiter(R) : R.zeichnen()); // angeklickt → weiter · weggeklickt → bleibt
// Weiter und Zurück an die Knöpfe der Übungskarte hängen (uk = Suchfunktion für [data-uk="…"])
function rundeVerdrahten(R, uk) { uk("navweiter").onclick = () => rundeWeiter(R); uk("zurueck").onclick = () => rundeZurueck(R); }
// ✓ Sitzt / 🗃️ Aussortiert / ⏸️ Pausiert für die Aufgabe mit diesen Schlüsseln
function rundeSchalterVerdrahten(R, keys) {
  $app.querySelectorAll("[data-qgsitzt],[data-qgaus],[data-qgpause]").forEach((b) => (b.onclick = () => rundeSchalter(R, qgKlick(b, keys))));
}
let satz = null;
// Satzbau: Das erste Wort steht klein, wenn es mitten im Satz auch klein geschrieben würde – sonst verrät der Großbuchstabe den Anfang.
// Namen und Länder (die irgendwo mitten im Satz groß vorkommen, z. B. Anna, Roma, Italia, Lei) bleiben groß.
let GROSS_MITTEN = null;
function kleinAnfang(w) {
  if (!GROSS_MITTEN) {
    GROSS_MITTEN = new Set();
    ALLE_KARTEN.forEach((k) => k.it.split(/\s+/).slice(1).forEach((t) => { const x = t.replace(/^[«"'(]+|[.,;:?!»")]+$/g, ""); if (/^[A-ZÀ-Ý]/.test(x)) GROSS_MITTEN.add(x); }));
  }
  const nackt = w.replace(/[.,;:?!]+$/, "");
  return GROSS_MITTEN.has(nackt) ? w : w.charAt(0).toLowerCase() + w.slice(1);
}
// eine neue Aufgabe: ein Satz mit gemischten Wörtern
function satzNeu(pool) {
  const s = gZiehen(pool, satzKey, 1)[0];
  const woerter = s.it.replace(/[.?!]$/, "").split(" ");
  woerter[0] = kleinAnfang(woerter[0]);
  let gemischt = mischen(woerter.map((w, i) => ({ w, i })));
  if (gemischt.every((x, i) => x.i === i)) gemischt = gemischt.reverse();
  return { s, woerter, gemischt, gewaehlt: [], geprueft: false };
}
function satzbauStart(pool) {
  pool = pool && pool.length ? pool : SAETZE_LISTE;
  satz = rundeNeu({
    pool, zeichnen: satzbauZeigen,
    // weiter: wieder aus allen Sätzen, bei „Schwache Sätze“ aus den jetzt schwachen (sonst aus allen)
    naechste: () => { const p = satz.pool === SAETZE_LISTE ? null : schwacheSaetze(); satz.pool = p && p.length ? p : SAETZE_LISTE; return satzNeu(satz.pool); }
  });
  satz.aktuell = satzNeu(pool);
  satzbauZeigen();
}
function satzbauZeigen() {
  setzeKopf("Satzbau", "grammatik");
  if (!satz) return satzbauStart();
  const a = rundeAufgabe(satz); // die gezeigte Aufgabe: die jetzige oder (nach „‹ Zurück“) eine frühere
  const { s, gemischt, gewaehlt, geprueft } = a;
  const key = satzKey(s);
  const fertig = gewaehlt.length === gemischt.length;
  const eingabe = gewaehlt.map((k) => gemischt[k].w).join(" ");
  const richtig = fertig && eingabe === a.woerter.join(" ");
  zeige(uebungsKarte({
    kopf: "🧩 Bilde den Satz:", haupt: esc(s.de),
    geloest: geprueft, loesung: esc(s.it), ton: geprueft ? s.it : null,
    meldung: geprueft ? { art: a.richtig || (a.uebung && richtig) ? "gut" : "schlecht", ok: !!(a.richtig || (a.uebung && richtig)), text: a.nichtGewusst ? "🤷 Gemerkt – der Satz kommt morgen wieder. Richtig ist:" : (richtig ? "✅ Richtig!" : "❌ Nicht ganz. Richtig ist:") } : null,
    antwort: { art: "ordnen", woerter: gemischt.map((x) => x.w), gewaehlt: gewaehlt.map((k) => gemischt[k].w), benutzt: gewaehlt, geprueft, pruefenAus: !fertig },
    aktionen: { id: key, paarHtml: gQuizKnoepfe(key), nochmal: geprueft ? "sbNochmal" : null, pruefen: geprueft && !richtig && eingabe ? eingabe : null, fehlerKey: geprueft && !richtig ? a.fehlerKey : null },
    nichtGewusst: true, nichtGewusstText: a.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { ...rundeNavigation(satz), primaer: geprueft }
  }));
  const uk = (n) => $app.querySelector(`[data-uk="${n}"]`);
  $app.querySelectorAll('[data-uk="wort"]').forEach((b) => (b.onclick = () => { if (a.geprueft) return; a.gewaehlt.push(+b.dataset.k); satzbauZeigen(); }));
  $app.querySelectorAll('[data-uk="weg"]').forEach((b) => (b.onclick = () => { if (a.geprueft) return; a.gewaehlt.splice(+b.dataset.weg, 1); satzbauZeigen(); }));
  const sbn = document.getElementById("sbNochmal"); if (sbn) sbn.onclick = () => { a.geprueft = false; a.gewaehlt = []; a.uebung = true; a.nichtGewusst = false; satzbauZeigen(); };
  const p = uk("pruefen"); if (p) p.onclick = () => {
    if (!fertig) return;
    if (a.uebung) { a.geprueft = true; satzbauZeigen(); sprich(s.it); return; }
    a.geprueft = true; a.richtig = richtig; gBewerte(key, richtig);
    if (!richtig) a.fehlerKey = fehlerLoggen({ q: "satzbau", id: key, ziel: s.it, ein: eingabe });
    satzbauZeigen(); sprich(s.it);
  };
  const l = uk("leeren"); if (l) l.onclick = () => { a.gewaehlt = []; satzbauZeigen(); };
  rundeVerdrahten(satz, uk);
  rundeSchalterVerdrahten(satz, [key]); // Sitzt / Aussortiert / Pausiert: angeklickt → weiter · weggeklickt → bleibt
  // 🤷 Weiß nicht: Lösung zeigen, zählt als falsch, nächste Wiederholung in einem Tag
  uk("nichtgewusst").onclick = () => {
    if (a.nichtGewusst) return toast("Schon gemerkt – der Satz kommt morgen wieder.", 2500);
    a.nichtGewusst = true;
    if (!a.geprueft) {
      a.geprueft = true; a.richtig = false;
      if (!a.uebung) gBewerte(key, false);
    } else if (a.richtig && !a.uebung) { // schon als richtig gezählt → zurücknehmen
      const st = S.grammatik[key];
      if (st) { st.richtig = Math.max(0, st.richtig - 1); st.falsch++; speichern(); }
      a.richtig = false;
    }
    weissNichtMorgen({ gKey: key }, () => {});
    toast("Gemerkt – der Satz kommt morgen wieder.", 2500);
    satzbauZeigen(); sprich(s.it);
  };
}
// ---------- Hören ----------
function hoerenMenue() {
  setzeKopf("Hören", "start");
  zeige(`
    <p>Das ist „Heute üben“ – nur in der Richtung 🎧 Hören: dieselbe Karteikarte, dieselbe Reihenfolge (Fälliges zuerst) und dasselbe Tageslimit. Du hörst ein Wort oder einen Satz, deckst auf und bewertest dich wie immer. Tipp: 🐢 spielt es langsam ab.</p>
    <p class="leise">Ist in 🎧 nichts fällig, fragt die App, ob du trotzdem üben willst. Alles zählt für denselben Lernstand und dasselbe Tageslimit wie in „Heute üben“.</p>
    <button class="btn voll" id="los" style="margin-top:8px" ${kartenDerThemen(S.einstellungen.themen).length ? "" : "disabled"}>▶ 🎧 Hören üben</button>
    <h2>Themen</h2>
    <p class="leise">Kästchen ☐ antippen = auswählen (dieselbe Auswahl wie bei den Karteikarten) · Zeile antippen = Karten ansehen.</p>
    ${themenAuswahl(gruppenWoerter(), S.einstellungen.themen)}
    <h2>Phrasen</h2>${themenAuswahl(gruppenPhrasen(), S.einstellungen.themen)}`);
  themenKlickbar(hoerenMenue);
  document.getElementById("los").onclick = hoerenStart;
}
// ✍️ Schreiben = „Heute üben“ nur in ✍️: Du siehst Deutsch und tippst den italienischen Satz ein (Übersetzen)
function schreibenMenue() {
  setzeKopf("Schreiben", "start");
  zeige(`
    <p>Das ist „Heute üben“ – nur in der Richtung ✍️ Schreiben: Du siehst Deutsch und tippst den italienischen Wort oder Satz ein. Dieselbe Karteikarte, dieselbe Reihenfolge (Fälliges zuerst), dasselbe Tageslimit und derselbe Lernstand wie in „Heute üben“; Sitzt, Aussortiert und Pausiert gelten für ✍️.</p>
    <p class="leise">Ist beim Schreiben nichts fällig, fragt die App, ob du trotzdem üben willst. Akzente dürfen fehlen.</p>
    <button class="btn voll" id="los" style="margin-top:8px" ${kartenDerThemen(S.einstellungen.themen).length ? "" : "disabled"}>▶ ✍️ Schreiben üben</button>
    <h2>Themen</h2>
    <p class="leise">Kästchen ☐ antippen = auswählen (dieselbe Auswahl wie bei den Karteikarten) · Zeile antippen = Karten ansehen.</p>
    ${themenAuswahl(gruppenWoerter(), S.einstellungen.themen)}
    <h2>Phrasen</h2>${themenAuswahl(gruppenPhrasen(), S.einstellungen.themen)}`);
  themenKlickbar(schreibenMenue);
  document.getElementById("los").onclick = () => schreibenRunde();
}
function schreibenRunde(trotzdem) {
  const pool = kartenDerThemen(S.einstellungen.themen).filter((k) => !langerSatz(k) && richtungOk(k, "de-it-s") && !istWeg(k.id, "de-it-s"));
  if (!pool.length) {
    setzeKopf("Schreiben", "schreiben");
    return zeige(`<div class="karte"><div class="wort">✍️ Noch nichts zum Schreiben</div><p>In den gewählten Themen gibt es keine Karte, die du schreiben kannst. Wähle andere Themen.</p></div><button class="btn voll" data-gehe="schreiben">‹ Zurück</button>`);
  }
  let liste;
  if (trotzdem === true) liste = gewichtetZiehen(nebenPool(pool), (k) => gewicht(k.id, "de-it-s"), 10).map((k) => ({ k, r: "de-it-s" }));
  else { // gleiche Reihenfolge und gleiches Tageslimit wie „Heute üben“
    const ids = new Set(pool.map((k) => k.id)), f = faelligSortiert().filter((x) => x.r === "de-it-s" && ids.has(x.k.id));
    if (!f.length) return nichtsFaelligSeite("Schreiben", "✍️", () => schreibenRunde(true), "schreiben");
    liste = verteilen(f.slice(0, Math.min(heuteAnzahl("wdh"), wdhHeuteUebrig())));
    if (!liste.length) return toast("Das Tageslimit für Wiederholungen ist für heute erreicht.", 3500);
  }
  kartenRunde(liste, { titel: "Schreiben", zurueck: "schreiben", trotzdem: trotzdem === true });
}
// Hören ist die Karteikarte in der Richtung 🎧 – derselbe Plan wie „Heute üben“: Fälliges zuerst, sonst „Trotzdem üben“
function hoerRunde(art, trotzdem) {
  const titel = "Hören", sym = "🎧", zurueck = "hoeren";
  const pool = kartenDerThemen(S.einstellungen.themen).filter((k) => hoerBereit(k.id) && !istWeg(k.id, "it-de-h"));
  if (!pool.length) {
    setzeKopf(titel, zurueck);
    return zeige(`<div class="karte"><div class="wort">${sym} Noch nichts zum Hören</div><p>Hören üben kannst du mit Karten, die du auf der Karteikarte schon einmal gesehen hast. Wähle andere Themen oder übe erst ein paar Karteikarten.</p></div><button class="btn zweit voll" data-zurueck="hoeren">Zurück</button>`);
  }
  let liste;
  if (trotzdem === true) liste = gewichtetZiehen(nebenPool(pool), (k) => hoerGewicht(k), 10).map((k) => ({ k, r: "it-de-h" }));
  else { // Hören üben = „Heute üben“ nur in 🎧: gleiche Reihenfolge, gleiches Tageslimit (gemeinsamer Topf)
    const ids = new Set(pool.map((k) => k.id)), f = faelligSortiert().filter((x) => x.r === "it-de-h" && ids.has(x.k.id));
    if (!f.length) return nichtsFaelligSeite(titel, sym, () => hoerRunde(art, true), zurueck);
    liste = verteilen(f.slice(0, Math.min(heuteAnzahl("wdh"), wdhHeuteUebrig())));
    if (!liste.length) return toast("Das Tageslimit für Wiederholungen ist für heute erreicht.", 3500);
  }
  kartenRunde(liste, { titel, zurueck, trotzdem: trotzdem === true });
}
function hoerenStart() { hoerRunde("hoeren"); }
// Hörübungen (Hören, Diktat, Grammatik & Hören, Thema üben) zählen für 🎧 hören – sobald die Karte einmal gelesen verstanden wurde.
// Vorher (ganz neue Phrase) wie bisher für 👁️ lesen.
const hoerR = (k) => (hoerBereit(k.id) ? "it-de-h" : "it-de");
const hoerGewicht = (k) => gewicht(k.id, hoerR(k));
function hoerErgebnis(k, ok) {
  const r = hoerR(k);
  if (r === "it-de-h" && istNeu(k.id, r)) bewerte(k.id, r, ok ? 2 : 0); // erstes Mal gehört → 🎧 beginnt
  else rueckmeldung(k.id, r, ok);
}
function hoerAufgabe(k, pool) {
  const falsche = aehnlicheUebersetzungen(k, pool);
  return {
    frage: `<div class="leise">Was bedeutet das?</div>
      <div class="mitte-zentriert" style="margin:8px 0;flex-direction:row;justify-content:center">${lautBtn(k.it)}${langsamBtn(k.it)}</div>`,
    deutsch: true, optionen: mischen([k.de, ...falsche]), richtig: k.de, erklaerung: `${k.it} = ${k.de}`,
    beimStart: () => setTimeout(() => sprich(k.it), 250),
    // Neue Phrase richtig erkannt → als Karteikarte aufnehmen (wie "Gut": kommt in 2 Tagen wieder)
    sicher: () => bewerte(k.id, hoerR(k), 4), karte: k, nachHtml: hinweisHtml(k), // Erklärung der Karte nach der Antwort
    beiAntwort: (ok) => { if (ok && istNeu(k.id, "it-de")) bewerte(k.id, "it-de", 2); else { hoerErgebnis(k, ok); geuebt(); } },
    nichtGewusst: () => { if (zustand(k.id, "it-de")) hoerErgebnis(k, false); else bewerte(k.id, "it-de", 0); }
  };
}

// ---------- Sprechen ----------
let sprechen = null;
// eine Karte mit ihrem Zustand (Ergebnis, Fehleranalyse …) – so bleibt sie über „‹ Zurück“ als echte Aufgabe erhalten
const sprechAufgabe = (pos) => ({ pos, k: sprechen.liste[pos], ergebnis: null, status: "", gezeigt: false, gewertet: false, fehlerKey: null, vorgelesen: false, nichtGewusst: false, nichtOk: false, sicher: false });
// nicht gewusst → kommt am Ende der Runde nochmal (höchstens zweimal zusätzlich); ohne „endlich“ geht es im Kreis
function sprechenNaechste() {
  const R = sprechen, a = R.aktuell;
  if (R.endlich && a.nichtOk && (R.wieder[a.k.id] || 0) < 2) { R.wieder[a.k.id] = (R.wieder[a.k.id] || 0) + 1; R.liste.push(a.k); if (R.modi) R.modi.push("gedaechtnis"); }
  else if (R.endlich && a.pos === R.liste.length - 1) return null; // Rundenende
  return sprechAufgabe((a.pos + 1) % R.liste.length);
}
function sprechGewicht(k) {
  const a = S.aussprache[k.id];
  const g = gewicht(k.id, "de-it");
  return g > 0 ? g + (a && a.letzter < 70 ? 3 : 0) + (a ? 0 : 0.5) : 0; // „Sitzt“ / aussortiert bleibt 0
}
// opt.fest: Reihenfolge übernehmen · opt.modusFuer(k): Modus je Satz · opt.endlich: mit Abschluss statt endlos
// opt.danach: wird am Ende aufgerufen (z. B. Fragen am Ende einer Runde) · opt.zurueck: Ziel des Zurück-Knopfs
function sprechenStarten(eintraege, opt = {}) {
  let liste;
  if (opt.fest) liste = eintraege;
  else if (S.einstellungen.sprechenModus === "gedaechtnis" && !opt.trotzdem) { // aus dem Gedächtnis sagen = Lernstand 🗣️: Fälliges zuerst
    const f = faelligInRichtung(eintraege, () => "de-it");
    if (!f.length) return nichtsFaelligSeite("Sprechen", "🗣️", () => sprechenStarten(eintraege, { ...opt, trotzdem: true }), opt.zurueck || "sprechen");
    if (!opt.modusFuer && !opt.endlich && !opt.danach) return kartenRunde(f.slice(0, 12).map((k) => ({ k, r: "de-it" })), { titel: opt.titel || "Sprechen", zurueck: opt.zurueck || "sprechen" }); // dieselbe Karte wie in „Heute üben“
    liste = f;
  } else liste = (() => { const p = nebenPool(eintraege, "de-it"); return gewichtetZiehen(p, sprechGewicht, p.length); })();
  if (!opt.fest && !opt.modusFuer && !opt.endlich && !opt.danach && opt.trotzdem && S.einstellungen.sprechenModus === "gedaechtnis") { // „Trotzdem üben“: junge Karten nach Gewicht, nicht fällige zählen schwach
    return kartenRunde(liste.slice(0, 12).map((k) => ({ k, r: "de-it" })), { titel: opt.titel || "Sprechen", zurueck: opt.zurueck || "sprechen", trotzdem: true });
  }
  sprechen = rundeNeu({ liste, modi: opt.modusFuer ? liste.map(opt.modusFuer) : null,
    endlich: !!opt.endlich, danach: opt.danach || null, zurueck: opt.zurueck || null, titel: opt.titel || "Sprechen", gewusst: 0, gefragt: 0, wieder: {}, verfehlt: [], zeichnen: sprechenZeigen, naechste: sprechenNaechste, ende: sprechenFertig });
  sprechen.aktuell = sprechAufgabe(0);
  geheZu("sprechen-ueben");
}
// Ergebnis aus dem Gedächtnis merken: nicht gewusst → kommt in dieser Runde nochmal und in die Liste „nicht gewusste Sätze“;
// zweimal hintereinander richtig → fällt aus dieser Liste wieder heraus
function sprechMerken(k, ok) {
  const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
  if (ok) { a.serie = (a.serie || 0) + 1; if (a.serie >= 2) a.offen = false; }
  else { a.serie = 0; a.offen = true; }
  S.aussprache[k.id] = a;
  if (!ok && sprechen) { rundeAufgabe(sprechen).nichtOk = true; if (!sprechen.verfehlt.includes(k)) sprechen.verfehlt.push(k); }
}
// Sätze, die zuletzt nicht geklappt haben (ältere Stände ohne „offen“: schwache Aussprache oder oft falsch)
function offeneSprechSaetze() {
  return ALLE_KARTEN.filter((k) => {
    if (!istSatz(k)) return false;
    const a = S.aussprache[k.id];
    if (a && a.offen !== undefined) return a.offen;
    return (a && a.versuche > 0 && a.letzter < 70) || kartenSchwach(zustand(k.id, "de-it"));
  });
}
const nochmalSprechen = (liste, zurueck, titel) =>
  sprechenStarten(liste, { modusFuer: () => "gedaechtnis", endlich: true, zurueck, titel });
// ---------- Sätze sprechen (für „Heute üben“ und die Seite „Sprechen“) ----------
const istSatz = (k) => k.it.trim().split(/\s+/).length >= 3;
function sprechenFertig() {
  const d = sprechen.danach, n = new Set(sprechen.liste).size, g = sprechen.gewusst, f = sprechen.gefragt;
  const verfehlt = sprechen.verfehlt, zurueck = sprechen.zurueck || "sprechen";
  if (d) { toast(`🎤 ${n} Sätze geübt – jetzt noch die Fragen.`, 2500); return d(); }
  setzeKopf(sprechen.titel, sprechen.zurueck || "sprechen");
  zeige(`<div class="ergebnis">
      <div class="gross">🎤</div>
      <h2>${n} Sätze geübt!</h2>
      ${f ? `<p>Aus dem Gedächtnis richtig: <b>${g} von ${f}</b></p>` : ""}
      <p class="leise">Was nicht geklappt hat, kommt bald wieder dran.</p>
    </div>
    ${verfehlt.length ? `<button class="btn voll zweit" id="sNochmal">🔁 ${verfehlt.length === 1 ? "Den nicht gewussten Satz" : `Die ${verfehlt.length} nicht gewussten`} nochmal</button>` : ""}
    ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${zurueck}">Zurück</button></div>`}`);
  const b = document.getElementById("sNochmal");
  if (b) b.onclick = () => nochmalSprechen(mischen(verfehlt.slice()), zurueck, "Nicht gewusste Sätze");
}
// Auswahl fürs Sprechen: die gewählten Themen – standardmäßig nur ganze Sätze (ab 3 Wörtern)
const sprechKarten = () => kartenDerThemen(S.einstellungen.themen).filter((k) => !kurzesWort(k) && (S.einstellungen.nurSaetze === false || istSatz(k)));
function sprechenMenue() {
  setzeKopf("Sprechen", "start");
  const offen = offeneSprechSaetze();
  zeige(`
    ${offen.length ? `<button class="btn voll" id="sOffen" style="margin-bottom:12px">🎯 Nicht gewusste Sätze wiederholen (${offen.length})</button>
    <p class="leise" style="margin-top:-6px">Sätze, die zuletzt nicht geklappt haben – aus dem Gedächtnis. Zweimal hintereinander richtig, dann fällt der Satz aus der Liste.</p>` : ""}
    <div class="meldung info">ℹ️ Gut zu wissen: Die Spracherkennung schreibt auf, was sie verstanden hat, und vergleicht es mit dem Zielsatz. Das ist <b>keine echte Bewertung deiner Aussprache</b>, aber ein guter Hinweis: Wenn das Handy dich versteht, verstehen dich meist auch Menschen. Auf Android braucht die Erkennung meist <b>Internet</b>.</div>
    ${SR ? "" : `<div class="meldung schlecht">Dieser Browser hat keine Spracherkennung. Bitte die App in Chrome öffnen.</div>`}
    <h2>Wie möchtest du üben?</h2>
    ${umschalter("smodus", S.einstellungen.sprechenModus, [["zeigen", "Lesen + hören"], ["hoeren", "Nur hören"], ["gedaechtnis", "Gedächtnis"]])}
    <p class="leise">${{
      zeigen: "Du siehst und hörst den italienischen Satz und sprichst ihn nach – gut für die Aussprache.",
      hoeren: "Du siehst nur den deutschen Satz und hörst den italienischen vorgelesen. Den italienischen Text zeigt die App erst, wenn du auf „Text zeigen“ tippst oder gesprochen hast.",
      gedaechtnis: "Du siehst nur den deutschen Satz und sagst ihn ohne Hilfe auf Italienisch. Das Ergebnis zählt für den Lernstand „selbst sagen“."
    }[S.einstellungen.sprechenModus]} Was dir schwerfällt, kommt bevorzugt dran.</p>
    ${umschalter("snur", S.einstellungen.nurSaetze === false ? "alle" : "saetze", [["saetze", "Nur Sätze"], ["alle", "Wörter und Sätze"]])}
    ${S.einstellungen.sprechenModus === "gedaechtnis" ? "" : nurHoerenSchalter()}
    <button class="btn voll" id="sLos" ${sprechKarten().length ? "" : "disabled"}>🎤 Sprechen starten (${sprechKarten().length} ${S.einstellungen.nurSaetze === false ? "Einträge" : "Sätze"})</button>
    <h2>Was möchtest du sprechen?</h2>
    <p class="leise">Kästchen ☐ antippen = auswählen (mehrere möglich, dieselbe Auswahl wie bei den Karteikarten) · Zeile antippen = Karten ansehen.</p>
    <h2>Phrasen</h2>${themenAuswahl(gruppenPhrasen(), S.einstellungen.themen)}
    <h2>Wortschatz</h2>${themenAuswahl(gruppenWoerter(), S.einstellungen.themen)}`);
  $app.querySelectorAll("#smodus button").forEach((b) => (b.onclick = () => { S.einstellungen.sprechenModus = b.dataset.w; speichern(); ohneSprung(sprechenMenue); }));
  themenKlickbar(sprechenMenue);
  $app.querySelectorAll("#snur button").forEach((b) => (b.onclick = () => { S.einstellungen.nurSaetze = b.dataset.w === "saetze"; speichern(); ohneSprung(sprechenMenue); }));
  nurHoerenVerdrahten(sprechenMenue);
  document.getElementById("sLos").onclick = () => sprechenStarten(sprechKarten());
  const so = document.getElementById("sOffen");
  if (so) so.onclick = () => nochmalSprechen(gewichtetZiehen(offen, sprechGewicht, 20), "sprechen", "Nicht gewusste Sätze");
}
function sprechenZeigen() {
  if (!sprechen) return abgelaufen("sprechen");
  setzeKopf(sprechen.titel || "Sprechen", sprechen.zurueck || "sprechen");
  const R = sprechen, st = rundeAufgabe(R), k = st.k, e = st.ergebnis; // st = Zustand der gezeigten Karte (die jetzige oder eine frühere)
  let modus = sprechen.modi ? sprechen.modi[st.pos] : S.einstellungen.sprechenModus;
  if (modus === "gedaechtnis" && langerSatz(k)) modus = "zeigen"; // lange Sätze: mit Text nachsprechen statt aus dem Gedächtnis
  // nicht gewusst → kommt am Ende der Runde nochmal (höchstens zweimal zusätzlich)
  const nochmal = sprechen.endlich && st.nichtOk && (sprechen.wieder[k.id] || 0) < 2;
  const erstes = !sprechen.wieder || !sprechen.wieder[k.id]; // nur das erste Mal zählt für „aus dem Gedächtnis richtig“
  const letzter = sprechen.endlich && R.rueck == null && st.pos === sprechen.liste.length - 1 && !nochmal;
  const verdeckt = modus === "gedaechtnis";
  // 🙈 Nur hören: auch bei „Lesen + hören“ den Text (italienisch und deutsch) erst auf Wunsch zeigen
  const hoerVerdeckt = !verdeckt && nurHoeren() && !st.gezeigt && !e;
  const zeigeItalienisch = (modus === "zeigen" && !hoerVerdeckt) || st.gezeigt || !!e;
  const zeigeLautsprecher = !verdeckt || zeigeItalienisch;
  let ergebnisHtml = "";
  if (e) {
    const urteil = e.prozent >= 90 ? "🌟 Super!" : e.prozent >= 70 ? "👍 Gut, fast richtig!" : e.prozent >= 40 ? "🙂 Teilweise richtig" : "🔁 Nochmal versuchen";
    ergebnisHtml = `<div class="frage">
      <div class="punkte" style="color:${e.prozent >= 70 ? "var(--gruen)" : e.prozent >= 40 ? "var(--orange)" : "var(--rot)"}">${e.prozent} %</div>
      <div><b>${urteil}</b></div>
      <div class="woerter">${e.woerter.map((w) => `<span class="w-${w.art}">${esc(w.wort)}${(w.art === "fast" || w.art === "falsch") ? `<small>gehört: ${esc(w.gehoert)}</small>` : ""}</span>`).join("")}</div>
      ${e.extra.length ? `<p class="leise">Zusätzlich gehört: ${esc(e.extra.join(" "))}</p>` : ""}
      ${e.ziel && e.ziel !== k.it && e.prozent >= 80 ? `<p class="meldung gut" style="margin:6px 0">✅ Auch richtig – du hast eine andere Variante gesagt: <b>${esc(e.ziel)}</b></p>` : ""}
      <p class="leise">Verstanden wurde: „${esc(e.text)}“</p>
      <div class="legende"><span class="l-ok">richtig</span><span class="l-fast">fast</span><span class="l-falsch">falsch</span><span class="l-fehlt">fehlt</span></div>
    </div>`;
  }
  const hinweisS = zeigeItalienisch && (verdeckt || e) ? (verdeckt ? hinweisHtml(k) : hinweisHtmlOhne(k)).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, "") : ""; // der Frage-Knopf steht schon in der Aktionsleiste
  zeige(uebungsKarte({
    fortschritt: [st.pos + 1, sprechen.liste.length],
    inhalt: `<div class="uk-kopf">${erstes ? "" : "🔁 Noch einmal – "}${hoerVerdeckt ? "🎧 Hör zu und sprich nach:" : "Sag auf Italienisch:"}</div>
      ${hoerVerdeckt ? "" : `<div class="uk-haupt">${esc(k.de)}</div>`}
      ${zeigeItalienisch ? `<div class="uk-trenner"></div><div class="uk-loesung">${esc(k.it)}</div>` : ""}
      ${zeigeLautsprecher ? `<div class="uk-ton">${lautBtn(k.it)}${langsamBtn(k.it)}</div>` : ""}
      ${zeigeItalienisch ? "" : `<button class="btn zweit" data-uk="zeigen">${verdeckt ? "Lösung zeigen" : "👁️ Text einblenden"}</button>`}`,
    geloest: !!(e || st.gezeigt),
    nach: hinweisS,
    antwort: { art: "sprechen", wert: e ? e.text : "", status: st.status || (verdeckt && !zeigeItalienisch ? "Tippe aufs Mikrofon und sag den Satz auf Italienisch." : "Erst anhören, dann aufs Mikrofon tippen und nachsprechen.") },
    unter: ergebnisHtml,
    aktionen: { id: k.id, r: "de-it", fehlerKey: st.fehlerKey, pruefen: e ? e.text : null, nochmal: e ? "nochmalS" : null,
      sicher: sitztSchalter(!!st.sicher, 'data-uk="sitzt"') },
    nichtGewusst: true, nichtGewusstText: st.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { zurueck: rundeNavigation(R).zurueck, weiter: letzter ? "Fertig ✓" : "Weiter ›", primaer: true }
  }));
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  // ✓ Sitzt (nochmal antippen = zurücknehmen)
  const ssk = q("sitzt");
  if (ssk) ssk.onclick = () => { const an = !st.sicher; richtungSicherSetzen(k.id, "de-it", an); st.sicher = an; speichern(); if (an) return rundeWeiter(R); sprechenZeigen(); };
  // Nochmal sprechen: Ergebnis wegräumen und gleich wieder zuhören (zählt nicht noch einmal für den Lernstand)
  const ns = document.getElementById("nochmalS");
  if (ns) ns.onclick = () => { st.ergebnis = null; st.status = ""; sprechenZeigen(); q("mikro").click(); };
  const zeigen = q("zeigen");
  if (zeigen) zeigen.onclick = () => {
    st.gezeigt = true;
    // nachgeschaut: zählt in der Runde als nicht gewusst, ändert aber den Termin der Karte nicht (nur „Nicht gewusst“ tut das)
    if (verdeckt && !st.gewertet) { st.gewertet = true; if (erstes) sprechen.gefragt++; sprechMerken(k, false); speichern(); }
    sprechenZeigen(); if (verdeckt) sprich(k.it);
  };
  // "Nur hören": Satz beim Erscheinen automatisch vorlesen
  if ((modus === "hoeren" || hoerVerdeckt) && !e && !st.vorgelesen) { st.vorgelesen = true; setTimeout(() => sprich(k.it), 300); }
  const auswerten = (alternativen) => {
        // die Variante nehmen, die dem Zielsatz am nächsten kommt – aus dem Gedächtnis zählen auch gleichbedeutende Sätze
        // (z. B. „Che cosa vuol dire?“ statt „Che cosa significa?“); bei Gleichstand gewinnt der Satz der Karte
        const ziele = verdeckt ? gleicheZiele(k).flatMap(zielFormen) : zielFormen(k.it);
        const beste = alternativen.flatMap((t) => ziele.map((z) => ({ t, z, v: vergleiche(z, t) }))).sort((a, b) => b.v.prozent - a.v.prozent)[0];
        st.ergebnis = { ...beste.v, text: beste.t, ziel: beste.z };
        if (verdeckt && beste.v.prozent < 100) fehlerAusText(beste.z, beste.t, true);
        if (beste.v.prozent < 100) st.fehlerKey = fehlerLoggen({ q: "sprechen", id: k.id, r: "de-it", ziel: beste.z, ein: beste.t, gespr: true }); // für „📊 Zur Fehleranalyse“ (alle Modi) // z. B. „vicino di“ statt „vicino a“ merken
        st.status = beste.v.prozent >= 90 ? "Sehr gut! Noch einmal oder weiter." : "Hör dir die richtige Aussprache an und versuch es noch einmal.";
        const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
        a.versuche++; a.letzter = beste.v.prozent; a.bester = Math.max(a.bester, beste.v.prozent);
        S.aussprache[k.id] = a;
        // aus dem Gedächtnis gesprochen → zählt für "selbst sagen" (nur der erste Versuch je Karte)
        if (verdeckt && !st.gezeigt && !st.gewertet) {
          st.gewertet = true;
          const ok = beste.v.prozent >= 80;
          if (erstes) { sprechen.gefragt++; if (ok) sprechen.gewusst++; }
          sprechMerken(k, ok);
          // neue Phrase richtig aus dem Gedächtnis gesagt → als Karteikarte "selbst sagen" aufnehmen (wie "Gut": in 2 Tagen)
          // unter 50 % hat das Mikrofon wahrscheinlich falsch verstanden → Termin bleibt unverändert
          if (ok && istNeu(k.id, "de-it")) bewerte(k.id, "de-it", 2); else if (ok || beste.v.prozent >= 50) rueckmeldung(k.id, "de-it", ok);
        }
        geuebt();
        sprechenZeigen();
        setTimeout(() => sprich(k.it), 500); // nach dem Sprechen immer die richtige Aussprache vorlesen – auch wenn es richtig war
  };
  // Das Mikrofon schreibt den erkannten Text INS FELD (änderbar); gewertet wird erst mit „Prüfen“ – oder man tippt den Satz selbst
  const sFeld = q("feld");
  mikrofonVerdrahten({ knopf: q("mikro"), status: q("status"), feld: sFeld, lang: true, fehler: () => { st.status = ""; } });
  const sPruefen = () => { if (sFeld && sFeld.value.trim()) auswerten([sFeld.value]); };
  q("pruefen").onclick = sPruefen;
  if (sFeld) sFeld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); sPruefen(); } };
  // Von Hand als "nicht gewusst" markieren: zählt als Fehler für "selbst sagen" und für die Auswahl beim Sprechen
  const ng = q("nichtgewusst");
  if (ng) ng.onclick = () => {
    if (st.nichtGewusst) return toast("Schon gemerkt – der Satz kommt öfter wieder.", 2500);
    if (verdeckt && !st.gewertet && erstes) sprechen.gefragt++;
    if (st.gewertet && verdeckt && erstes && !st.gezeigt && st.ergebnis && st.ergebnis.prozent >= 80) sprechen.gewusst--; // doch nicht gewusst
    st.nichtGewusst = true; st.gewertet = true;
    sprechMerken(k, false);
    weissNichtMorgen({ karte: k }, () => { // 🤷: nächste Wiederholung in einem Tag
      if (zustand(k.id, "de-it")) rueckmeldung(k.id, "de-it", false);
      else bewerte(k.id, "de-it", 0); // noch nie gelernt: als Karteikarte aufnehmen
    });
    const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
    a.letzter = 0; S.aussprache[k.id] = a; speichern();
    toast("Gemerkt – der Satz kommt öfter wieder.");
    sprechenZeigen();
  };
  rundeVerdrahten(R, q); // Weiter / Zurück: die Runde merkt sich jede Karte mit ihrem Zustand
}

// ---------- Frage-Antwort-Übung (Gespräch) ----------
// Antwortmuster in Bausteine zerlegen (Schreibweise siehe data/gespraech.js)
function musterBauen(text) {
  return (text.match(/\[[^\]]+\]|\{\w+\}|\S+/g) || []).map((tok) => {
    const frei = tok.match(/^\{(\w+)\}$/);
    if (frei) return { frei: true, art: frei[1], min: frei[1] === "rest" ? 0 : 1, max: frei[1] === "zahl" || frei[1] === "name" ? 3 : frei[1] === "rest" ? 8 : 4 }; // {rest} wird auf echtes Italienisch geprüft, darf daher länger sein
    const opt = /^\[.*\]$/.test(tok), inner = opt ? tok.slice(1, -1) : tok;
    const seq = inner.includes("|") ? [inner.split("|").map(normWort).filter(Boolean)] : woerterVon(inner).map((t) => [t.n]);
    return { opt, seq };
  }).filter((m) => m.frei || m.seq.length);
}
// Alle italienischen Wörter, die die App kennt (aus Karten, Sätzen, Antworten, Wörterbuch, Verbformen) – für die
// Prüfung freier Stellen: {rest} muss Italienisch sein (nicht Deutsch oder Unsinn), {zahl} muss eine Zahl sein.
let BEKANNTE_WOERTER = null, ZAHL_WOERTER = null;
function bekannteWoerter() {
  if (BEKANNTE_WOERTER) return BEKANNTE_WOERTER;
  const s = new Set(), add = (t) => t && woerterVon(String(t)).forEach((w) => s.add(w.n));
  ALLE_KARTEN.forEach((k) => add(k.it)); SAETZE_LISTE.forEach((x) => add(x.it));
  GESPRAECH.forEach((t) => t.fragen.forEach((q) => { add(q.f); add(q.b); q.m.forEach((m) => add(m.replace(/[\[\]{}|]/g, " "))); }));
  woerterbuchListe().forEach((e) => { add(e.it); const vf = verbFormen(e); if (vf) vf.formen.forEach(add); });
  ALLE_VERBEN.forEach((v) => konjugiere(v).forEach(add));
  Object.values(LUECKEN).forEach((set) => set.saetze.forEach((x) => add(lueckeFuellen(x.s, x.a))));
  return (BEKANNTE_WOERTER = s);
}
function istZahlwort(w) {
  if (!ZAHL_WOERTER) { ZAHL_WOERTER = new Set(); for (let n = 0; n <= 2100; n++) ZAHL_WOERTER.add(normWort(zahlwort(n))); }
  return ZAHL_WOERTER.has(w);
}
function freiOk(m, woerter) {
  if (m.art === "zahl") return woerter.every((w) => istZahlwort(w) || w === "anni" || w === "e");
  if (m.art === "rest") {
    const unbekannt = woerter.filter((w) => !bekannteWoerter().has(w) && !istZahlwort(w)).length;
    return unbekannt === 0 || (woerter.length >= 3 && unbekannt === 1); // ein unbekanntes Wort (z. B. ein Name) in längeren Antworten ist ok
  }
  return true; // {x} und {name}: Namen, Orte usw. – alles erlaubt
}
function musterPasst(M, T, i = 0, j = 0) {
  if (i === M.length) return j === T.length;
  const m = M[i];
  if (m.frei) {
    for (let n = m.min; n <= m.max && j + n <= T.length; n++) if (freiOk(m, T.slice(j, j + n)) && musterPasst(M, T, i + 1, j + n)) return true;
    return false;
  }
  if (m.opt && musterPasst(M, T, i + 1, j)) return true;
  const ok = m.seq.every((alts, k) => j + k < T.length && alts.includes(T[j + k]));
  return ok && musterPasst(M, T, i + 1, j + m.seq.length);
}
const GESPRAECH_THEMEN = GESPRAECH.map((t, ti) => ({ ...t, id: "g" + ti, fragen: t.fragen.map((q) => ({ ...q, key: "dialog:" + q.id, muster: q.m.map(musterBauen) })) }));
const ALLE_FRAGEN = GESPRAECH_THEMEN.flatMap((t) => t.fragen);
// Antworten, die man selbst als richtig markiert hat (auf diesem Gerät), in vereinfachter Schreibweise
const antwortNorm = (t) => woerterVon(t).map((x) => x.n).join(" ");
function eigeneAntworten(key) {
  const abgelehnt = ((window.ABGELEHNTE_ANTWORTEN || {})[key] || []).map(antwortNorm);
  return ((S.eigeneAntworten || {})[key] || []).filter((a) => !abgelehnt.includes(a));
}
function pruefeAntwort(q, texte) {
  for (const t of texte) {
    const T = woerterVon(t).map((x) => x.n);
    if (T.length && q.muster.some((M) => musterPasst(M, T))) return { stufe: "richtig", text: t };
    if (T.length && eigeneAntworten(q.key).includes(T.join(" "))) return { stufe: "richtig", text: t, eigene: true };
  }
  const beste = texte.map((t) => ({ t, v: vergleiche(q.b, t) })).sort((a, b) => b.v.prozent - a.v.prozent)[0];
  return { stufe: beste.v.prozent >= 70 ? "fast" : "falsch", text: beste.t, vergleich: beste.v };
}

let gespraech = null;
function gespraechMenue() {
  setzeKopf("Frage & Antwort", "start");
  const f = (fragen) => fragen.filter((q) => { const g = S.grammatik[q.key]; return g && g.faellig <= Date.now(); }).length;
  const z = (n) => (n ? ` · <b>${n} zum Wiederholen</b>` : "");
  zeige(`
    <p>Die App stellt eine Frage auf Italienisch – du antwortest auf Italienisch, gesprochen 🎤 oder getippt.</p>
    <div class="meldung info">ℹ️ Die App kennt für jede Frage typische Antworten (z. B. „Mi chiamo …“ mit beliebigem Namen). Eine ungewöhnliche, aber richtige Antwort erkennt sie vielleicht nicht – dann tippst du auf „❓ War meine Antwort richtig?“. Die Antwort wird geprüft, die Rückmeldung kommt ins 💬 Postfach.</div>
    ${umschalter("gtext", S.einstellungen.gespraechText ? "ja" : "nein", [["ja", "Frage lesen + hören"], ["nein", "Frage nur hören"]])}
    <button class="btn zweit voll" data-gehe="rueckmeldungen" style="margin-bottom:10px">📬 Postfach – Rückmeldungen von Claude${neueNachrichten() ? ` – <b>${neueNachrichten()} neu</b>` : ""}</button>
    <button class="btn voll" id="alle">🎲 10 Fragen aus allen Themen</button>
    <h2>Themen</h2>
    <div class="liste">${GESPRAECH_THEMEN.map((t) => `<button class="zeile" data-gehe="gespraech/${t.id}"><span class="sym">💬</span><span class="mitte">${esc(t.thema)}<small>${t.fragen.length} Fragen${z(f(t.fragen))}</small></span><span class="pfeil">›</span></button>`).join("")}</div>`);
  $app.querySelectorAll("#gtext button").forEach((b) => (b.onclick = () => { S.einstellungen.gespraechText = b.dataset.w === "ja"; speichern(); ohneSprung(gespraechMenue); }));
  const starten = (fragen, n) => {
    gespraechStart(gZiehen(fragen, (q) => q.key, n));
  };
  document.getElementById("alle").onclick = () => starten(ALLE_FRAGEN, 10);
  $app.querySelectorAll("[data-gthema]").forEach((b) => (b.onclick = () => { const t = GESPRAECH_THEMEN.find((x) => x.id === b.dataset.gthema); starten(t.fragen, t.fragen.length); }));
}
// eine Frage mit ihrem Zustand (Antwort, Ergebnis …) – so bleibt sie über „‹ Zurück“ als echte Aufgabe erhalten
const gespraechAufgabe = (q) => ({ q, vorbelegt: "", ergebnis: null, gewertet: false, korrigiert: false, gesendet: "", textGezeigt: false, deGezeigt: false, tippGezeigt: false, vorgelesen: false, status: "", nichtGewusst: false, alsRichtigGezaehlt: false, sicher: false });
function gespraechStart(liste) {
  if (!liste.length) return;
  let i = 1;
  gespraech = rundeNeu({ liste, zeichnen: gespraechZeigen, naechste: () => (i < liste.length ? gespraechAufgabe(liste[i++]) : null), ende: gespraechEnde });
  gespraech.aktuell = gespraechAufgabe(liste[0]);
  geheZu("gespraech-ueben");
}
// Rundenende: Abschlussbild
function gespraechEnde() {
  setzeKopf("Frage & Antwort", "gespraech");
  zeige(`<div class="karte"><div class="wort">🎉 Bravo!</div><p>Du hast ${gespraech.liste.length} Fragen beantwortet.</p></div>
    ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${gespraech.zurueck || "gespraech"}">${gespraech.zurueck ? "Zurück" : "Zurück zu den Themen"}</button><button class="btn zweit" data-heim="1">Startseite</button></div>`}`);
  gespraech = null; return;
}
function gespraechZeigen() {
  if (!gespraech) return abgelaufen("gespraech");
  setzeKopf("Frage & Antwort", "gespraech");
  const R = gespraech, g = rundeAufgabe(R), q = g.q, e = g.ergebnis;
  const frageSichtbar = S.einstellungen.gespraechText || g.textGezeigt || !!e;
  const uk = (name) => $app.querySelector(`[data-uk="${name}"]`);
  const art = e ? (e.stufe === "richtig" ? "gut" : e.stufe === "fast" ? "info" : "schlecht") : null;
  const kopfText = e ? (e.stufe === "richtig" ? (e.eigene ? "✅ Richtig – diese Antwort hast du als richtig markiert." : "✅ Richtig – gute Antwort!") : e.stufe === "fast" ? "🟠 Fast – vergleiche mit der Beispielantwort." : "❌ Das passt noch nicht.") : "";
  const woerter = e && e.stufe === "fast" && e.vergleich ? `<div class="woerter">${e.vergleich.woerter.map((w) => `<span class="w-${w.art}">${esc(w.wort)}${(w.art === "fast" || w.art === "falsch") ? `<small>du: ${esc(w.gehoert)}</small>` : ""}</span>`).join("")}</div>` : "";
  zeige(uebungsKarte({
    fortschritt: [(R.rueck != null ? R.rueck : R.verlauf.length) + 1, R.liste.length],
    inhalt: `<div class="uk-kopf">🗣️ Die Frage:</div>
      ${frageSichtbar ? `<div class="uk-haupt">${esc(q.f)}</div>` : `<div class="leise">(nur hören)</div>`}
      <div class="uk-ton">${lautBtn(q.f)}${langsamBtn(q.f)}</div>
      <div class="reihe" style="justify-content:center;margin:0">${frageSichtbar ? "" : `<button class="btn zweit" data-uk="textzeigen">Text zeigen</button>`}${g.deGezeigt ? `<div class="leise" style="align-self:center">🇩🇪 ${esc(q.de)}</div>` : `<button class="btn zweit" data-uk="dezeigen">🇩🇪 Übersetzung</button>`}</div>
      ${!e ? (g.tippGezeigt ? `<div class="uk-hinweis">💡 Zum Beispiel: <b>${esc(q.b)}</b><br><span class="leise">${esc(q.bde)}</span></div>` : `<button class="btn zweit" data-uk="tipp">💡 Beispielantwort zeigen</button>`) : ""}`,
    geloest: !!e,
    loesung: e ? `<div class="leise" style="font-size:15px;font-weight:400">${e.stufe === "richtig" ? "Eine weitere mögliche Antwort:" : "Beispielantwort:"}</div>${esc(q.b)}<div class="leise" style="font-size:16px;font-weight:400">${esc(q.bde)}</div><div class="uk-ton" style="margin-top:4px">${lautBtn(q.b)}${langsamBtn(q.b)}</div>` : null,
    nach: e ? `${rueckmeldungenZu(q.key).slice(0, 1).map(rueckmeldungHtml).join("")}` : "",
    meldung: e ? { art, ok: art === "gut", text: `<b>${kopfText}</b>`, extra: `<p class="leise" style="text-align:center;margin-bottom:2px">Deine Antwort – du kannst sie ändern:</p><div class="reihe uk-tippen"><textarea rows="2" data-uk="korrektur" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${esc(e.text)}</textarea><button class="btn zweit" data-uk="neupruefen">Neu prüfen</button></div>${woerter}` } : null,
    antwort: e ? null : { art: "tippen", wert: g.vorbelegt || "", zeilen: 2, mikro: !!SR, platzhalter: "Antwort eintippen …" },
    aktionen: { id: q.key, paarHtml: gQuizKnoepfe(q.key), nochmal: e ? "nochmalAntworten" : null, pruefen: e ? e.text : null, pruefenKlick: "warrichtig", fehlerKey: e && e.fehlerKey },
    nichtGewusst: true, nichtGewusstText: g.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { ...rundeNavigation(R), primaer: !!e }
  }));
  if (!g.vorgelesen) { g.vorgelesen = true; setTimeout(() => sprich(q.f), 300); }
  const auswerten = (texte) => {
    const r = pruefeAntwort(q, texte);
    g.ergebnis = r;
    antwortProtokollieren(q, r);
    if (r.stufe !== "richtig") { fehlerAusText(q.b, r.text, true); r.fehlerKey = fehlerLoggen({ q: "gespraech", id: q.key, ziel: q.b, frage: q.f, ein: r.text }); } // z. B. „Abito vicino di Monaco“ → „di statt a“
    if (!g.gewertet) { g.gewertet = true; g.alsRichtigGezaehlt = r.stufe === "richtig"; gBewerte(q.key, g.alsRichtigGezaehlt); } else geuebt();
    gespraechZeigen();
    setTimeout(() => sprich(r.stufe === "richtig" ? "Bravo!" : q.b), 400);
  };
  const klick = (name, fn) => { const el = uk(name) || document.getElementById(name); if (el) el.onclick = fn; };
  klick("textzeigen", () => { g.textGezeigt = true; gespraechZeigen(); });
  klick("dezeigen", () => { g.deGezeigt = true; gespraechZeigen(); });
  klick("tipp", () => { g.tippGezeigt = true; gespraechZeigen(); sprich(q.b); });
  rundeVerdrahten(R, uk); // Weiter / Zurück: die Runde merkt sich jede Frage mit ihrem Zustand
  rundeSchalterVerdrahten(R, [q.key]); // Sitzt / Aussortiert / Pausiert: angeklickt → weiter · weggeklickt → bleibt
  klick("nichtgewusst", () => {
    if (g.nichtGewusst) return toast("Schon gemerkt – die Frage kommt öfter wieder.", 2500);
    g.nichtGewusst = true;
    if (!g.gewertet) { g.gewertet = true; gBewerte(q.key, false); }
    else if (g.alsRichtigGezaehlt) { // schon als richtig gezählt → zurücknehmen
      const st = S.grammatik[q.key];
      if (st) { st.richtig = Math.max(0, st.richtig - 1); st.falsch++; st.intervall = 0; st.faellig = Date.now(); speichern(); }
    }
    g.alsRichtigGezaehlt = false;
    weissNichtMorgen({ gKey: q.key }, () => {}); // 🤷: nächste Wiederholung in einem Tag
    if (!g.ergebnis) g.tippGezeigt = true; // Beispielantwort zeigen
    toast("Gemerkt – die Frage kommt öfter wieder.");
    gespraechZeigen();
    if (!g.ergebnis) sprich(q.b);
  });
  klick("nochmalAntworten", () => { g.vorbelegt = g.ergebnis ? g.ergebnis.text : ""; g.ergebnis = null; g.status = ""; gespraechZeigen(); });
  klick("neupruefen", () => { const t = (uk("korrektur") || {}).value || ""; if (t.trim()) auswerten([t]); });
  klick("warrichtig", () => {
    // Nicht sofort als richtig zählen – die Antwort geht zur Prüfung ins Postfach; ist sie richtig, erkennt die App sie ab der nächsten Version
    const text = (g.ergebnis.text || "").trim();
    if (text && g.gesendet === text) return toast("Diese Antwort ist schon zur Prüfung geschickt – die Rückmeldung kommt ins 💬 Postfach.", 3000);
    g.korrigiert = true; g.gesendet = text; // der Knopf bleibt immer da – auch bei „richtig“ und nach einer geänderten Antwort
    if (text) antwortZurPruefung(q, text);
    g.ergebnis = { ...g.ergebnis, gefragt: true }; gespraechZeigen();
  });
  const feld = uk("feld");
  if (feld) {
    const pruefen = () => { if (feld.value.trim()) auswerten([feld.value]); };
    feld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); pruefen(); } };
    klick("pruefen", pruefen);
  }
  mikrofonVerdrahten({ knopf: uk("mikro"), status: uk("status"), feld, lang: true, ergebnis: auswerten });
}

