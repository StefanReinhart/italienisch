// ---------- Startseite ----------
function startseite() {
  setzeKopf("Italienisch lernen", null);
  heuteAktiv = null;
  const hs = heuteSchritte(), hst = heuteStand();
  const hOffen = hs.filter((s) => !s.leer && !hst.erledigt.includes(s.id)).length;
  const verstanden = ALLE_KARTEN.filter((k) => istGelernt(k.id, "it-de")).length;
  const sagen = ALLE_KARTEN.filter((k) => istGelernt(k.id, "de-it") && richtungOk(k, "de-it")).length;
  const schreiben = ALLE_KARTEN.filter((k) => istGelernt(k.id, "de-it-s") && richtungOk(k, "de-it-s")).length;
  const hoeren = ALLE_KARTEN.filter((k) => istGelernt(k.id, "it-de-h")).length;
  const gram = gFaellig("verb:") + gFaellig("art:") + gFaellig("satz:") + gFaellig("ce:") + gFaellig("vsatz:") + gFaellig("lk:") + gFaellig("zahl:");
  const gespr = gFaellig("dialog:");
  const fehlerZahl = anzahlFehler();
  const la = lernAnalyse();
  const prog = la.prognose && !la.prognose.erreicht ? ` · A1 voraussichtlich ${la.prognose.datum.toLocaleDateString("de-DE", { month: "long", year: "numeric" })}` : la.prognose ? " · A1 erreicht 🎉" : "";
  const lwv = lernwegVorschlag();
  zeige(`${schluesselWarnung()}${sicherungsHinweis()}${empfehlungHinweis(la)}${lernwegHinweis(lwv)}${neueNachrichten() ? `<button class="meldung info voll" id="startPost" style="text-align:left;width:100%;border:0;cursor:pointer">💬 <b>${neueNachrichten()} neue Nachricht${neueNachrichten() === 1 ? "" : "en"}</b> von Claude – antippen oder oben auf 💬</button>` : ""}
    <button class="start-haupt" data-gehe="heute"><b>▶ Heute üben</b>
      <small>${hOffen ? `${hs.length - hOffen} von ${hs.length} Schritten erledigt` : "🎉 Für heute geschafft!"} · ${anzahlFaellig()} Karten fällig · ${serie()} ${serie() === 1 ? "Tag" : "Tage"} am Stück</small></button>
    <button class="start-stand" data-gehe="stand/verstehen"><span>👁️ ${verstanden}</span><span>🎧 ${hoeren}</span><span>🗣️ ${sagen}</span><span>✍️ ${schreiben}</span><small>Lernstand ›</small></button>
    <h3 class="start-gruppe">Lernen</h3>
    <div class="kacheln">
      <button class="kachel breit" data-gehe="themen"><span class="sym">📚</span><span><b>Themen</b><br><small>${gesamtGefestigt().prozent} % sitzen fest · je Thema: alle Karten + 🧭 Thema üben</small></span></button>
      <button class="kachel breit" data-gehe="grammatik"><span class="sym">📘</span><span><b>Grammatik</b><br><small>${gram ? `<b>${gram} zum Wiederholen</b>` : "Verben, Artikel, Satzbau"}</small></span></button>
      <button class="kachel breit" data-gehe="fehler"><span class="sym">🎯</span><span><b>Fehler &amp; Fehleranalyse</b><br><small>${fehlerZahl ? `<b>${fehlerZahl} Dinge, die oft falsch waren</b>` : "Nur das üben, was oft falsch war"}</small></span></button>
    </div>
    <h3 class="start-gruppe">Hören, sprechen &amp; schreiben</h3>
    <div class="kacheln">
      <button class="kachel" data-gehe="hoeren"><span class="sym">🎧</span><b>Hören</b><small>Wie „Heute üben“, nur 🎧</small></button>
      <button class="kachel" data-gehe="schreiben"><span class="sym">✍️</span><b>Schreiben</b><small>Wie „Heute üben“, nur ✍️</small></button>
      <button class="kachel" data-gehe="sprechen"><span class="sym">🎤</span><b>Sprechen</b><small>Nachsprechen, aus dem Gedächtnis</small></button>
      <button class="kachel" data-gehe="gespraech"><span class="sym">🗣️</span><b>Frage &amp; Antwort</b><small>${gespr ? `<b>${gespr} zum Wiederholen</b>` : "Frei antworten"}</small></button>
    </div>
    <h3 class="start-gruppe">Werkzeuge</h3>
    <div class="kacheln">
      <button class="kachel" data-gehe="lernweg"><span class="sym">🛤️</span><b>Lernweg</b><small>Was als Nächstes sinnvoll ist</small></button>
      <button class="kachel" data-gehe="nachschlagen"><span class="sym">🔎</span><b>Wörterbuch</b><small>Alle Wörter suchen</small></button>
      <button class="kachel" data-gehe="phrasenbuch"><span class="sym">💬</span><b>Phrasenbuch</b><small>Alle Phrasen &amp; Sätze</small></button>
      <button class="kachel breit" data-gehe="statistik"><span class="sym">📈</span><span><b>Statistik</b><br><small>${la.jetzt.itde} verstehen · ${la.jetzt.deit} sagen${prog}</small></span></button>
      <button class="kachel breit" data-gehe="claude"><span class="sym">🤖</span><span><b>Mit Claude üben</b><br><small>Rollenspiele, Korrektur, Fragen – über dein Claude-Abo</small></span></button>
    </div>
    ${TTS ? "" : `<div class="meldung info">Dieses Gerät kann nicht vorlesen. Bitte Chrome verwenden.</div>`}
  `);
  lernwegVerdrahten(lwv, startseite);
  // Empfehlung aus der Lern-Analyse annehmen oder auf später verschieben
  const ej = document.getElementById("hEmpfJa"), en = document.getElementById("hEmpfNein");
  if (ej) ej.onclick = () => { S.einstellungen.neueProTag = la.empfehlung.wert; S.empfehlungAntwort = { datum: heute(), art: la.empfehlung.art }; speichern(); toast(`Gespeichert: ${la.empfehlung.wert} neue Karten pro Tag.`); ohneSprung(startseite); };
  if (en) en.onclick = () => { S.empfehlungAntwort = { datum: heute(), art: la.empfehlung.art }; speichern(); ohneSprung(startseite); };
}

// ---------- Themen auswählen (für Karten, Hören, Sprechen) ----------
function themenAuswahl(gruppen, gewaehlt) {
  return `<div class="liste">${gruppen.map((g) => {
    const ids = g.eintraege.map((e) => e.id);
    const vers = ids.filter((id) => istGelernt(id, "it-de")).length, sag = ids.filter((id) => istGelernt(id, "de-it")).length;
    const f = ids.reduce((s, id) => s + RICHTUNGEN.filter((r) => istFaellig(id, r)).length, 0);
    const an = gewaehlt.includes(g.id);
    return `<button class="zeile${an ? " aktiv" : ""}" data-thema="${g.id}">
      <span class="sym">${g.icon}</span>
      <span class="mitte">${esc(g.name)}<small>${ids.length} Einträge · verstehe ${vers} · sage ${sag}${f ? ` · <b>${f} fällig</b>` : ""}</small>
      <span class="balken"><i style="width:${(50 * (vers + sag)) / ids.length}%"></i></span></span>
      <span class="haken haken-gross" data-themahaken="${g.id}" role="checkbox" aria-checked="${an}" title="Zum Üben auswählen">${an ? "✓" : ""}</span></button>`;
  }).join("")}</div>`;
}
// Zeile antippen = alle Karten der Kategorie ansehen · Kästchen antippen = zum Üben auswählen / abwählen
function themenKlickbar(neuZeichnen) {
  $app.querySelectorAll("[data-thema]").forEach((b) => (b.onclick = () => geheZu("kategorie/" + encodeURIComponent(b.dataset.thema))));
  $app.querySelectorAll("[data-themahaken]").forEach((h) => (h.onclick = (ev) => {
    ev.stopPropagation();
    const id = h.dataset.themahaken, liste = S.einstellungen.themen;
    S.einstellungen.themen = liste.includes(id) ? liste.filter((x) => x !== id) : liste.concat(id);
    speichern(); ohneSprung(neuZeichnen);
  }));
}
// Eine Kategorie: alle Karten, üben, und „sinnvoll erweitern“ (Wunsch an Claude über das Postfach)
function kategorieSeite(arg) {
  const g = GRUPPE_NACH_ID[decodeURIComponent(arg || "")];
  if (!g) return geheZu("themen");
  const Th = THEMEN_LISTE.find((t) => themaGruppenIds(t).includes(g.id)); // zu welchem Thema gehört die Gruppe? (Zurück-Pfeil)
  setzeKopf(g.name, Th ? "thema/" + Th.id : "themen");
  const ids = g.eintraege.map((e) => e.id);
  const vers = ids.filter((id) => istGelernt(id, "it-de")).length, neu = ids.filter((id) => RICHTUNGEN.every((r) => istNeu(id, r))).length;
  const neueKarten = ohneAussortierte(g.eintraege).filter(ganzNeu).length;
  const bitte = `Bitte erweitere die Kategorie „${g.name}“ um 20 sinnvolle, hilfreiche Karten.`;
  const gewuenscht = (S.wuensche || []).some((w) => w.nachricht === bitte && !postEingang().some((p) => p.bezug === bitte));
  zeige(`
    <p>${g.icon || ""} <b>${ids.length} Karten</b> · ${vers} verstehst du schon · ${neu} noch nie geübt</p>
    <div class="reihe" style="margin-top:0">
      <button class="btn" id="kUeben">🗂️ Diese Gruppe üben</button>
      ${neueKarten ? `<button class="btn zweit" id="kNeu">✨ Neue Karten entdecken (${neueKarten} neu)</button>` : ""}
    </div>
    <p class="leise" style="margin-top:4px">„Üben“ wiederholt die fälligen Karten dieser Gruppe – genau wie „Heute üben → Wiederholen“, nach dem Lernstand der Karte.</p>
    <button class="btn zweit voll" id="kErweitern" ${gewuenscht ? "disabled" : ""}>${gewuenscht ? "✓ Erweiterung bei Claude angefragt" : "✨ Sinnvoll erweitern (20 Karten)"}</button>
    <p class="leise">„Sinnvoll erweitern“ schickt Claude einen Wunsch: Mit der nächsten Version kommen 20 passende, hilfreiche Karten dazu – die Antwort steht im Postfach.</p>
    <div class="liste">${nachLernstand(g.eintraege).map(kachelMitStand).join("")}</div>
    <p class="leise">Sortiert nach Lernstand: Schwaches oben, Gemeistertes unten. 👁️ lesen · 🗣️ selbst sagen · ✓ sitzt (kommt erst in ½ Jahr wieder) – nochmal antippen nimmt es zurück</p>`);
  const zurueck = "kategorie/" + encodeURIComponent(g.id);
  document.getElementById("kUeben").onclick = () => {
    // derselbe Code wie „Heute üben → Wiederholen“, nur mit den Karten dieser Gruppe – was dran ist, entscheidet allein der Lernstand
    const liste = heuteWiederholenListe(new Set(ids));
    if (!liste.length) return toast(wdhHeuteUebrig() ? "In dieser Gruppe ist gerade nichts zu wiederholen." : "Das Tageslimit für Wiederholungen ist für heute erreicht.", 3500);
    heuteAktiv = null;
    kartenRunde(liste, { zurueck });
  };
  const kn = document.getElementById("kNeu");
  if (kn) kn.onclick = () => {
    const liste = reihumKarten([ohneAussortierte(g.eintraege).filter(ganzNeu)], EXTRA_NEUE * 4); // Puffer: „Sitzt“ und „Aussortieren“ zählen nicht mit
    if (!liste.length) return toast("In dieser Gruppe gibt es keine neuen Karten mehr.", 3000);
    heuteAktiv = null;
    kartenRunde(liste, { zurueck, entdecken: true, limit: EXTRA_NEUE, neuKeys: new Set(liste.map((x) => schluessel(x.k.id, x.r))) });
  };
  const er = document.getElementById("kErweitern");
  if (er && !gewuenscht) er.onclick = () => { nachrichtSenden(bitte); ohneSprung(() => kategorieSeite(arg)); };
}

// ---------- Karteikarten ----------
let sitzung = null;
function kartenMenue() {
  setzeKopf("🗂️ Kartengruppen", "start");
  const gew = S.einstellungen.themen;
  const karten = kartenDerThemen(gew);
  const modus = S.einstellungen.richtung;
  const plan = rundePlanen(karten, modus);
  const f = plan.faellige.length;
  const neu = Math.min(plan.neue.length, neueErlaubt());
  zeige(`
    <p class="leise">Kästchen ☐ antippen = Thema zum Üben auswählen · Zeile antippen = alle Karten des Themas ansehen (und „sinnvoll erweitern“).</p>
    ${umschalter("richtung", modus, [["it-de", "IT → DE"], ["de-it", "DE → IT"], ["beide", "Beide"]])}
    ${nurHoerenSchalter()}
    <button class="btn voll" id="los" ${f + neu ? "" : "disabled"}>Los geht's: ${f} Wiederholungen, ${neu} neue</button>
    ${f + neu ? "" : `<p class="leise">Für die gewählten Themen ist heute nichts mehr zu tun. Wähle weitere Themen oder erhöhe in den Einstellungen die Zahl der neuen Karten pro Tag.</p>
      <button class="btn zweit voll" id="extra">Trotzdem üben (10 zufällige Karten, ohne Wertung)</button>`}
    <details class="hilfe" style="margin-top:12px"><summary>So funktioniert das Wiederholen</summary>
      <p>Jedes Wort hat <b>vier Lernstände</b>: 👁️ lesen (Italienisch → Deutsch), 🎧 hören (Italienisch hören, Deutsch verstehen), 🗣️ sprechen und ✍️ schreiben (Deutsch → Italienisch). Alle vier werden getrennt geplant.</p>
      <p>Nach jeder Karte sagst du, wie gut es ging. Daraus berechnet die App, <b>wann die Karte wiederkommt</b>: kurz bevor du sie vergessen würdest. Was dir leicht fällt, kommt in immer größeren Abständen (Tage, Wochen, Monate), was schwer fällt, öfter.</p>
      <p>Bei „Beide“ kommt ein neues Wort zuerst als Italienisch → Deutsch und erst später auch andersherum.</p>
      <p>Beim Schreiben tippst du die Antwort ein, beim Sprechen sagst du sie ins Mikrofon – das prägt sich besser ein als nur Nachdenken.</p>
      <p>Auch Fehler beim Hören und Sprechen fließen ein: Das Wort kommt dann früher wieder.</p></details>
    <h2>Wortschatz</h2>${themenAuswahl(gruppenWoerter(), gew)}
    <h2>Phrasen</h2>${themenAuswahl(gruppenPhrasen(), gew)}
    <h2>Aussortiert</h2>
    <div class="liste"><button class="zeile" data-gehe="aussortiert"><span class="sym">🗃️</span><span class="mitte">Aussortierte Karten<small>${(() => { const n = aussortierteEintraege().length; return n ? n + (n === 1 ? " Karte" : " Karten") + ", die du nicht mehr lernen musst – antippen zum Ansehen oder Zurückholen" : "noch keine – aussortieren geht bei jeder Karte"; })()}</small></span><span class="pfeil">›</span></button>${pausiertZeileHtml()}</div>
  `);
  themenKlickbar(kartenMenue);
  $app.querySelectorAll("#richtung button").forEach((b) => (b.onclick = () => { S.einstellungen.richtung = b.dataset.w; speichern(); ohneSprung(kartenMenue); }));
  nurHoerenVerdrahten(kartenMenue);
  document.getElementById("los").onclick = () => {
    const neue = plan.neue.slice(0, neu), fa = plan.faellige, liste = [];
    // jede dritte Karte eine neue, damit Neues und Wiederholung gemischt sind
    let d = 0, n = 0;
    while (d < fa.length || n < neue.length) {
      if (n < neue.length && (d >= fa.length || liste.length % 3 === 2)) liste.push(neue[n++]); else liste.push(fa[d++]);
    }
    kartenRunde(liste, { neuKeys: new Set(neue.map((x) => schluessel(x.k.id, x.r))) });
  };
  const extra = document.getElementById("extra");
  if (extra) extra.onclick = () => {
    const richt = richtungenFuer(modus);
    const l = mischen(ohneAussortierte(karten.length ? karten : ALLE_WOERTER)).slice(0, 10).map((k) => ({ k, r: richt[Math.floor(Math.random() * richt.length)] }));
    kartenRunde(l, { frei: true });
  };
}
// Zentral: eine Karteikarten-Runde starten (alle Übungen benutzen diesen Baustein)
// Eine schon gesehene Karte (nach „‹ Zurück“) anders bewerten: Stand von vor der ersten Bewertung wiederherstellen, dann neu bewerten.
// Auch eine ohne Bewertung übergangene Karte (n = null) lässt sich so nachträglich bewerten.
const KARTE_NAMEN = ["✗ Nicht gewusst", "Schwer", "Gut", "Leicht", "✓ Sitzt"];
function karteNeuBewerten(eintrag, m) {
  const { k, r, n } = eintrag;
  if (m === 4 && n === 4) { // Sitzt wieder wegklicken: Stand von vor der Bewertung zurück, man bleibt auf der Karte
    if (eintrag.vorherAlle) Object.entries(eintrag.vorherAlle).forEach(([kk, vv]) => { if (vv) S.karten[kk] = JSON.parse(vv); else delete S.karten[kk]; });
    else if (eintrag.vorher) S.karten[schluessel(k.id, r)] = JSON.parse(JSON.stringify(eintrag.vorher)); else delete S.karten[schluessel(k.id, r)];
    eintrag.n = null; speichern(); return karteZeigen();
  }
  if (m === n) return;
  const key = schluessel(k.id, r);
  if (eintrag.vorherAlle) { // „Neues entdecken“: alle Richtungen der Karte zurücksetzen und die Antwort neu anwenden
    Object.entries(eintrag.vorherAlle).forEach(([kk, vv]) => { if (vv) S.karten[kk] = JSON.parse(vv); else delete S.karten[kk]; });
    const zaehlen = !eintrag.gezaehlt; eintrag.gezaehlt = true; if (zaehlen) sitzung.gezaehlt = (sitzung.gezaehlt || 0) + 1;
    karteEntdecken(k, r, m > 0, m, zaehlen); eintrag.n = m; speichern();
    if (m !== 4) toast(`Neu bewertet: ${KARTE_NAMEN[m]}`, 2000); return m === 4 ? rundeWeiter(sitzung) : karteZeigen();
  }
  if (eintrag.vorher) S.karten[key] = JSON.parse(JSON.stringify(eintrag.vorher)); else delete S.karten[key];
  bewerte(k.id, r, m);
  // „Nicht gewusst“ kommt in dieser Runde nochmal dran – beim Umbewerten entsprechend anpassen
  if (n === 0 && m !== 0) { const j = sitzung.liste.findIndex((x, idx) => idx >= sitzung.pos && x.k.id === k.id && x.r === r); if (j >= 0) sitzung.liste.splice(j, 1); sitzung.fertig++; }
  if (n !== 0 && m === 0) { sitzung.liste.push({ k, r }); sitzung.fertig = Math.max(0, sitzung.fertig - 1); }
  eintrag.n = m; speichern();
  if (m !== 4) toast(`Neu bewertet: ${KARTE_NAMEN[m]}`, 2000);
  if (m === 4) return rundeWeiter(sitzung); // Sitzt angeklickt → weiter
  karteZeigen();
}
// Eine Karte mit ihrem Zustand (aufgedeckt, Eingabe, Ergebnis …): so bleibt sie über „‹ Zurück“ erhalten. Beim Verlassen kommen n (Bewertung), antwort,
// fehlerKey, vorher, vorherAlle, entdeckt, gezaehlt dazu (siehe karteNeuBewerten).
const karteAufgabe = (x) => ({ k: x.k, r: x.r, aufgedeckt: false, eingabe: null, start: null, vorgelesen: false, n: null });
// Stand der Karte (eine oder alle Richtungen) vor einer Bewertung – damit der Rückblick sie zurücksetzen kann
const karteVorher = (k, r) => (S.karten[schluessel(k.id, r)] ? JSON.parse(JSON.stringify(S.karten[schluessel(k.id, r)])) : null);
const karteVorherAlle = (k) => Object.fromEntries(RICHTUNGEN.map((rr) => [schluessel(k.id, rr), S.karten[schluessel(k.id, rr)] ? JSON.stringify(S.karten[schluessel(k.id, rr)]) : null]));
// Karte ohne Bewertung verlassen (Weiter oder ein Schalter): Stand für den Rückblick merken. Bewertete Karten haben ihn schon.
function karteVerlassen(a) {
  if (a.vorher !== undefined) return;
  const R = sitzung;
  Object.assign(a, { n: null, antwort: a.eingabe && a.eingabe.eingabe, fehlerKey: a.eingabe && a.eingabe.fehlerKey, vorher: karteVorher(a.k, a.r), vorherAlle: R.entdecken ? karteVorherAlle(a.k) : undefined, entdeckt: !!R.entdecken, gezaehlt: false });
  R.fertig++; speichern();
}
function karteNaechste() { const R = sitzung; R.pos++; return R.pos < R.liste.length ? karteAufgabe(R.liste[R.pos]) : null; } // pos = Stelle der jetzigen Karte in der Liste
function kartenRunde(liste, extra = {}) {
  sitzung = rundeNeu({ liste, pos: 0, neuKeys: new Set(), gesamt: liste.length, fertig: 0, ...extra, zeichnen: karteZeigen, naechste: karteNaechste, ende: karteEnde, verlassen: karteVerlassen });
  sitzung.aktuell = liste.length ? karteAufgabe(liste[0]) : null;
  return extra.ersetzen ? ersetzeDurch("karte") : geheZu("karte");
}
// Falsche Antworten (deutsche Übersetzungen) zu einer Karte: die ÄHNLICHSTEN anderen Karten statt zufälliger. Ähnlich = gleiche Art (Wort/Phrase),
// ähnliche Länge, gleiche italienische oder deutsche Wörter, gleicher Wortanfang (dagli → dalla, dallo), gleiches Thema. Ein bisschen Zufall bleibt,
// damit nicht immer dieselben drankommen. Richtige Alternativen und Antworten, die in der richtigen stecken (oder umgekehrt), werden nie angeboten.
function aehnlicheUebersetzungen(k, pool, n = 3) {
  const norm = (s) => String(s).toLowerCase().replace(/[.,!?;:¿¡"«»()]/g, " ").replace(/\s+/g, " ").trim();
  const woerter = (s) => norm(s).split(" ").filter(Boolean);
  const kt = woerter(k.it), kd = new Set(woerter(k.de).filter((w) => w.length > 2)), kz = new Set(kt);
  const ziel = norm(k.de), richtig = new Set([ziel, ...((window.KARTEN_ALTERNATIVEN_DE || {})[k.id] || []).map(norm)]);
  const gesehen = new Set(), bewertet = [];
  pool.forEach((x) => {
    const d = norm(x.de);
    if (x.id === k.id || !d || gesehen.has(d) || richtig.has(d) || d.includes(ziel) || ziel.includes(d)) return;
    gesehen.add(d);
    const xt = woerter(x.it);
    let p = x.art === k.art ? 3 : 0;
    p -= Math.abs(xt.length - kt.length) * 1.5 + Math.abs(x.it.length - k.it.length) / 10;
    p += xt.filter((w) => kz.has(w)).length * 3;
    p += xt[0] && kt[0] && xt[0].slice(0, 2) === kt[0].slice(0, 2) ? 1.5 : 0;
    p += woerter(x.de).filter((w) => w.length > 2 && kd.has(w)).length * 1.5;
    p += x.thema && x.thema === k.thema ? 1 : 0;
    bewertet.push({ de: x.de, p: p + Math.random() * 1.5 });
  });
  return bewertet.sort((a, b) => b.p - a.p).slice(0, n).map((b) => b.de);
}
// Rundenende: „Geschafft!“ (oder gleich weiter zum nächsten Schritt)
function karteEnde() {
  setzeKopf(sitzung.titel || "Karteikarten", sitzung.zurueck || "karten");
  if (sitzung.danach) { const d = sitzung.danach; sitzung = null; return d(); } // z. B. nach den Fehler-Karten die typischen Fehler
  // „Heute üben → Wiederholen“: gleich die nächsten fälligen Karten anbieten (baut einen Rückstand schneller ab)
  const naechste = sitzung.wdhRunde && wdhHeuteUebrig() ? heuteWiederholenListe().length : 0;
  const nochRunde = naechste ? `<button class="btn voll" id="nochRunde" style="min-height:56px;font-size:18px">🔁 Noch eine Runde (${naechste} Karten · insgesamt ${anzahlFaellig()} fällig)</button>` : "";
  zeige(`<div class="karte"><div class="wort">🎉 Geschafft!</div><p>Du hast ${sitzung.entdecken && sitzung.limit ? (sitzung.gezaehlt || 0) + " neue" : sitzung.gesamt} Karten ${sitzung.entdecken && sitzung.limit ? "kennengelernt" : "geübt"}.</p></div>${nochRunde}
    ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${sitzung.zurueck || "karten"}">Zurück</button><button class="btn zweit" data-heim="1">Startseite</button></div>`}`);
  sitzung = null;
  const nr = document.getElementById("nochRunde"); if (nr) nr.onclick = () => heuteStarten("wiederholen");
}
function karteZeigen() {
  if (!sitzung) return abgelaufen("karten");
  setzeKopf(sitzung.titel || "Karteikarten", sitzung.zurueck || "karten");
  if (!sitzung.aktuell) return karteEnde();
  const c = karteKontext(); // 1. Daten zusammenstellen
  zeige(uebungsKarte(karteBildschirm(c))); // 2. Bildschirm zeichnen
  karteVerdrahten(c); // 3. Knöpfe verdrahten
}
// 1. Was ist zu zeigen? Die Karte, ihr Zustand und alles, was daraus folgt (Richtung, Eingabe, Vorschlag …)
function karteKontext() {
  const R = sitzung, hist = R.rueck != null, st = rundeAufgabe(R), k = st.k, r = st.r; // st = Zustand der gezeigten Karte: die jetzige oder (nach „‹ Zurück“) eine frühere
  if (!st.start) st.start = Date.now(); // für „schnell gewusst“ → Leicht
  const itDe = r === "it-de" || r === "it-de-h"; // 🎧 hören zeigt wie 👁️ vorne Italienisch – aber erst nur zum Anhören
  // 🙈 Nur hören: bei 👁️ lesen den italienischen Satz erst nur vorlesen – Text auf Wunsch einblenden
  const hoerVerdeckt = r === "it-de-h" && !st.aufgedeckt;
  const vorne = itDe ? k.it : k.de, hinten = itDe ? k.de : k.it;
  const key = schluessel(k.id, r);
  const neu = sitzung.neuKeys.has(key) && istNeu(k.id, r);
  // ✍️ schreiben = eintippen · 🗣️ sprechen = Mikrofon (oder aufdecken) · 👁️ lesen = aufdecken (Mikro: nachsprechen)
  const schreib = r === "de-it-s";
  const tippen = schreib && !sitzung.frei && !sitzung.entdecken;
  const mikro = SR && !sitzung.entdecken && r === "de-it"; // Mikrofon nur, wenn Italienisch gesprochen wird (🗣️ sprechen)
  const ein = st.eingabe;
  // nach einer falschen Antwort: statt „Deine Antwort“ + Lösung die Lösung mit markierten Fehlern zeigen
  const markiert = !!(ein && ein.eingabe && !itDe && !["richtig", "akzent"].includes(ein.stufe));
  // richtig und schnell (unter ~2,5 s + Zeit fürs Tippen) → Vorschlag „Leicht“
  const vorschlag = hist && st.n != null ? st.n : ein ? (ein.stufe === "richtig" && ein.dauer && ein.dauer < 2500 + 250 * k.it.length ? 3 : VORSCHLAG[ein.stufe]) : -1;
  const knopf = (n, cls, name) => ({ n, cls: cls + (n === vorschlag ? " vorschlag" : ""), name, klein: abstandText(hist ? st.vorher || undefined : zustand(k.id, r), n) }); // früher: Abstände vom Stand vor der ersten Bewertung
  const frage = r === "it-de-h" ? "🎧 Was hörst du – was heißt das?" : itDe ? "👁️ Was heißt das?" : r === "de-it-s" ? "✍️ Wie schreibt man das auf Italienisch?" : "🗣️ Wie sagt man das auf Italienisch?";
  const haupt = hoerVerdeckt
    ? `<div class="uk-haupt" style="font-size:22px;color:var(--grau)">🎧 Hör zu …</div><div class="uk-ton">${lautBtn(k.it)}${langsamBtn(k.it)}</div><button class="btn zweit" data-uk="text">👁️ Text einblenden</button>`
    : `<div class="uk-haupt">${esc(vorne)}</div>${itDe ? `<div class="uk-ton">${lautBtn(k.it)}</div>` : ""}`;
  const hilfe = !st.aufgedeckt && !tippen ? `<p class="leise">Überlege die Antwort, dann tippe auf „Aufdecken“${mikro ? " – oder sprich sie mit 🎤" : ""}.</p>` : "";
  const art = ein ? (ein.stufe === "falsch" ? "schlecht" : ein.stufe === "richtig" || ein.stufe === "akzent" ? "gut" : "info") : null;
  const sicherKnopf = sitztSchalter(hist ? st.n === 4 : sitzung.entdecken ? karteSitzt(k) : istSicher(k.id, r), 'data-n="4"');
  return { R, hist, st, k, r, itDe, hoerVerdeckt, vorne, hinten, key, neu, tippen, mikro, ein, markiert, vorschlag, knopf, frage, haupt, hilfe, art, sicherKnopf };
}
// 2. Die Angaben für die Übungskarte (nur Daten, keine Knöpfe verdrahten)
function karteBildschirm(c) {
  const { R, hist, st, k, r, itDe, hoerVerdeckt, vorne, hinten, key, neu, tippen, mikro, ein, markiert, vorschlag, knopf, frage, haupt, hilfe, art, sicherKnopf } = c;
  return {
    fortschritt: sitzung.entdecken && sitzung.limit ? [Math.min((sitzung.gezaehlt || 0) + 1, sitzung.limit), sitzung.limit] : [Math.min(sitzung.fertig + 1, sitzung.gesamt), sitzung.gesamt],
    inhalt: `<div class="uk-kopf">${hist ? "↩️ " + (st.n == null ? "nicht bewertet" : "bewertet mit <b>" + KARTE_NAMEN[st.n] + "</b>") + " · " : ""}${neu ? "✨ Neu · " : ""}${frage}</div>${lernstandHtml(k.id, r)}${haupt}${hilfe}`,
    geloest: !!st.aufgedeckt,
    loesung: markiert ? antwortMarkiertHtml(ein.ziel || k.it, String(ein.eingabe).replace(/^🎤 /, "")) : `${esc(hinten)}${itDe ? "" : lautBtn(k.it)}`,
    nach: hinweisHtml(k).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""), // der Frage-Knopf steht schon in der Aktionsleiste
    meldung: ein && st.aufgedeckt ? { art, ok: art === "gut", text: esc(ein.text), extra: ein.eingabe && !markiert ? `<div class="leise" style="text-align:center">Deine Antwort: <b>${esc(ein.eingabe)}</b></div>` : "" } : null,
    antwort: !st.aufgedeckt
      ? (tippen ? { art: "tippen", wert: "", zeilen: k.it.split(/\s+/).length > 3 ? 2 : 1, platzhalter: "Italienisch eintippen …" } : { art: "aufdecken", mikro: mikro ? (itDe ? "🎤 Nachsprechen" : "🎤 Antwort sprechen") : null, mikroHaupt: r === "de-it", feld: !!mikro && !itDe })
      : sitzung.entdecken && !hist
        ? { art: "bewerten", reihe: true, knoepfe: [{ attr: "data-ent", wert: "kannte", cls: "btn zweit", name: "👍 Kannte ich schon" }, { attr: "data-ent", wert: "neu", cls: "btn", name: "✨ Neu für mich" }], fuss: "Beim ersten Mal zählt nichts als Fehler – „Neu für mich“ kommt bald zum Wiederholen." }
        : { art: "bewerten", knoepfe: [knopf(0, "b-nochmal", "✗ Nicht gewusst"), knopf(1, "b-schwer", "Schwer"), knopf(2, "b-gut", "Gut"), knopf(3, "b-leicht", "Leicht")], titel: hist ? "Anders bewerten (ersetzt die erste Bewertung):" : undefined, fuss: hist ? "Der umrandete Knopf ist deine bisherige Bewertung." : ein ? "Der umrandete Knopf ist der Vorschlag der App – du kannst auch anders bewerten." : null },
    aktionen: { id: k.id, r: sitzung.entdecken ? undefined : r, sicher: sicherKnopf, nochmal: "kNochmal", pruefen: ein && ein.eingabe ? ein.eingabe : null, pruefenAus: r === "it-de-h", fehlerKey: ein && ein.fehlerKey },
    nichtGewusst: true,
    nav: { ...rundeNavigation(R), primaer: hist }
  };
}
// 3. Knöpfe der Karte verdrahten: Weiter · Zurück · Aufdecken · Nochmal · Weiß nicht · Text einblenden
function karteVerdrahten(c) {
  const { R, hist, st, k, r, itDe, hoerVerdeckt, vorne, hinten, key, neu, tippen, mikro, ein, markiert, vorschlag, knopf, frage, haupt, hilfe, art, sicherKnopf } = c;
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  // Zurück = die zuletzt gesehenen Karten noch einmal ansehen · Weiter = nächste Karte (ohne Bewertung; über „‹ Zurück“ wieder erreichbar)
  rundeVerdrahten(R, q); // Weiter / Zurück: ohne Bewertung weiter ist erlaubt, die Karte bleibt über „‹ Zurück“ erreichbar
  // 🤷 Weiß nicht: noch zugedeckt → Lösung zeigen (als falsch) · schon aufgedeckt → wie „Nicht gewusst“ bzw. „Neu für mich“
  q("nichtgewusst").onclick = () => {
    if (!st.aufgedeckt) { st.eingabe = { stufe: "falsch", text: "Kein Problem – so heißt es:", eingabe: "" }; st.aufgedeckt = true; return karteZeigen(); }
    const b = $app.querySelector(sitzung.entdecken ? '[data-ent="neu"]' : '[data-n="0"]'); if (b) b.click();
  };
  if (!st.aufgedeckt && itDe && (S.einstellungen.automatischVorlesen || hoerVerdeckt) && !st.vorgelesen) { st.vorgelesen = true; sprich(k.it); }
  // Text eingeblendet → zählt nicht als 🎧 hören, sondern als 👁️ lesen
  const kt = q("text"); if (kt) kt.onclick = () => { st.r = "it-de"; R.liste[R.pos] = { k, r: "it-de" }; toast("👁️ Mit Text zählt diese Karte für 👁️ lesen.", 2500); ohneSprung(karteZeigen); };
  if (st.aufgedeckt && !itDe && !hist && S.einstellungen.automatischVorlesen) sprich(k.it);
  const auf = q("aufdecken");
  if (auf) auf.onclick = () => { st.aufgedeckt = true; karteZeigen(); };
  // Nochmal: dieselbe Karte noch einmal beantworten (bewertet wird erst mit den Knöpfen darunter); gesprochen → gleich wieder zuhören
  const kn = document.getElementById("kNochmal");
  if (kn) kn.onclick = () => { const gespr = !!(ein && String(ein.eingabe || "").startsWith("🎤")); st.aufgedeckt = false; st.eingabe = null; st.start = Date.now(); karteZeigen(); const m = gespr && q("mikro"); if (m) m.click(); };
  karteEingabeVerdrahten(c, q);
  karteBewertenVerdrahten(c);
}
// Eingabe: eintippen oder sprechen
function karteEingabeVerdrahten(c, q) {
  const { R, hist, st, k, r, itDe, hoerVerdeckt, vorne, hinten, key, neu, tippen, mikro, ein, markiert, vorschlag, knopf, frage, haupt, hilfe, art, sicherKnopf } = c;
  const feld = q("feld");
  if (feld) {
    const pruefen = () => {
      st.eingabe = { ...pruefeEingabe(feld.value, k), eingabe: feld.value.trim(), dauer: Date.now() - (st.start || Date.now()) };
      if (!["richtig", "akzent"].includes(st.eingabe.stufe)) { fehlerAusText(k.it, feld.value); st.eingabe.fehlerKey = fehlerLoggen({ q: "karte", id: k.id, r, ziel: k.it, ein: feld.value }); } // typische Verwechslung merken + wörtlich protokollieren
      st.aufgedeckt = true; karteZeigen();
    };
    feld.focus();
    feld.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); pruefen(); } };
    q("pruefen").onclick = pruefen;
  }
  // Sprechen ist immer Italienisch: bei Deutsch → Italienisch die Antwort, bei Italienisch → Deutsch das Wort nachsprechen (Aussprache)
  const ksp = q("mikro");
  if (ksp) {
    const lang = k.it.split(/\s+/).length > 3; // längere Sätze: weiter zuhören bis „⏹ Fertig“
    const status = q("status");
    const kFeld = itDe ? null : q("feld"); // beim Antworten: erkannter Text im Feld, änderbar – gewertet wird erst mit „Prüfen“
    const mo = {
      knopf: ksp, status, feld: kFeld, lang, hoertText: lang ? "⏹ Fertig" : "🎤 …",
      hoertStatus: itDe ? "Ich höre zu – sprich das italienische Wort nach." : "Ich höre zu – sag die Antwort auf Italienisch.",
      ergebnis: (alternativen) => {
        if (itDe) { // nur Aussprache prüfen – aufgedeckt wird weiter von Hand
          const beste = alternativen.map((t) => ({ t, v: vergleiche(k.it, t) })).sort((a, b) => b.v.prozent - a.v.prozent)[0];
          if (status) status.innerHTML = `${beste.v.prozent >= 90 ? "🌟" : beste.v.prozent >= 70 ? "👍" : "🔁"} Aussprache ${beste.v.prozent} % – verstanden: „${esc(beste.t)}“`;
          mo.nachher = "🎤 Nochmal nachsprechen"; if (beste.v.prozent < 90) setTimeout(() => sprich(k.it), 400);
          return;
        }
        const b = besteSprachAntwort(alternativen, k, false);
        st.eingabe = { ...b.r, eingabe: "🎤 " + b.t, dauer: Date.now() - (st.start || Date.now()) };
        if (!["richtig", "akzent"].includes(b.r.stufe)) { fehlerAusText(k.it, b.t, true); st.eingabe.fehlerKey = fehlerLoggen({ q: "karte", id: k.id, r, ziel: k.it, ein: b.t, gespr: true }); } // typische Verwechslung merken
        st.aufgedeckt = true; karteZeigen();
      }
    };
    mikrofonVerdrahten(mo);
    if (kFeld) {
      const kPruefen = () => { if (kFeld.value.trim()) mo.ergebnis([kFeld.value]); };
      q("pruefen").onclick = kPruefen;
      kFeld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); kPruefen(); } };
    }
  }
}
// Bewerten: Kannte ich schon / Neu für mich (Neues entdecken) und Nicht gewusst · Schwer · Gut · Leicht · Sitzt
function karteBewertenVerdrahten(c) {
  const { R, hist, st, k, r, itDe, hoerVerdeckt, vorne, hinten, key, neu, tippen, mikro, ein, markiert, vorschlag, knopf, frage, haupt, hilfe, art, sicherKnopf } = c;
  // „Neues entdecken“: Kannte ich schon → wie „Gut“ · Neu für mich → kommt bald zum Wiederholen, ohne als Fehler zu zählen
  const vorher = () => karteVorher(k, r), vorherAlle = () => karteVorherAlle(k);

  $app.querySelectorAll("[data-ent]").forEach((b) => (b.onclick = () => {
    const v = vorher(), vAlle = vorherAlle(), kannte = b.dataset.ent === "kannte";
    karteEntdecken(k, r, kannte); // gilt für die ganze Karte – zählt als EINE neue Karte des Tages
    sitzung.gezaehlt = (sitzung.gezaehlt || 0) + 1;
    Object.assign(st, { aufgedeckt: true, n: kannte ? 2 : 0, antwort: null, vorher: v, vorherAlle: vAlle, entdeckt: true, gezaehlt: true });
    sitzung.fertig++; speichern();
    if (sitzung.limit && sitzung.gezaehlt >= sitzung.limit) sitzung.pos = sitzung.liste.length; // Tagesziel erreicht
    rundeWeiter(R);
  }));
  $app.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => {
    const n = +b.dataset.n, v = vorher();
    if (hist) return karteNeuBewerten(st, n); // eine frühere Karte: anders bewerten (ersetzt die erste Bewertung)
    if (n === 4 && (sitzung.entdecken ? karteSitzt(k) : istSicher(k.id, r))) { // Sitzt nochmal angetippt: wieder zurücknehmen
      (sitzung.entdecken ? karteRichtungen(k) : [r]).forEach((x) => richtungSicherSetzen(k.id, x, false)); speichern(); return karteZeigen();
    }
    if (sitzung.entdecken && n === 4) { // ✓ Sitzt im „Neues entdecken“: ganze Karte, alle Richtungen – zählt nicht zu den neuen Karten des Tages
      const vAlle = vorherAlle(); karteGanzSicher(k);
      Object.assign(st, { aufgedeckt: true, n: 4, antwort: null, vorher: v, vorherAlle: vAlle, entdeckt: true, gezaehlt: false });
      sitzung.fertig++; speichern(); return rundeWeiter(R);
    }
    const z0 = zustand(k.id, r), nochNichtFaellig = sitzung.trotzdem && z0 && z0.faellig > Date.now();
    if (nochNichtFaellig && n !== 4) { rueckmeldung(k.id, r, n > 0); geuebt(); }
    else if (!sitzung.frei || n === 4) {
      // "Kann ich sicher" bei einer neuen Karte verbraucht keinen Platz bei den neuen Karten des Tages
      if (n !== 4 && sitzung.neuKeys.has(key) && istNeu(k.id, r)) { neueHeuteUebrig(); S.neueHeute.anzahl++; }
      bewerte(k.id, r, n);
    } else geuebt();
    Object.assign(st, { aufgedeckt: true, n, antwort: st.eingabe && st.eingabe.eingabe, fehlerKey: st.eingabe && st.eingabe.fehlerKey, vorher: v });
    if (n === 0) sitzung.liste.push({ k, r }); else sitzung.fertig++;
    rundeWeiter(R);
  }));
}

