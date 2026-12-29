// ---------- Übersichtslisten: erst die Liste mit Stand, oben der Knopf zum Üben ----------
// Stand einer Grammatik-Aufgabe/Frage (S.grammatik[key]): sitzt = kommt erst in 7 Tagen oder später wieder
function gStand(key) {
  const g = S.grammatik[key];
  if (ausAn(key)) return { art: "aus", text: "🗃️ aussortiert" };
  if (pausAn(key)) return { art: "pause", text: "⏸️ pausiert" };
  if (!g || !(g.richtig + g.falsch)) return { art: "neu", text: "noch nicht geübt" };
  if (g.faellig <= Date.now()) return { art: "faellig", text: "<b>zum Wiederholen</b>" };
  if (g.intervall >= VERB_SITZT_AB) return { art: "sitzt", text: "✓ sitzt" };
  return { art: "lernen", text: "im Lernen" };
}
function gStandSumme(keys) {
  const s = keys.map((k) => gStand(k).art), n = (a) => s.filter((x) => x === a).length;
  return { sitzt: n("sitzt") + n("aus"), faellig: n("faellig"), neu: n("neu"), gesamt: s.length, prozent: s.length ? Math.round((100 * (n("sitzt") + n("aus"))) / s.length) : 0 };
}
const gStandText = (st, was) => `${st.sitzt} von ${st.gesamt} ${was} sitzen${st.faellig ? ` · <b>${st.faellig} zum Wiederholen</b>` : ""}${st.neu ? ` · ${st.neu} noch nicht geübt` : ""}`;
// Grammatik/Fragen: nur „offene“ Aufgaben ziehen – was sitzt (bis zum Termin) oder aussortiert ist, bleibt draußen.
// Sitzt alles, wird trotzdem geübt (außer Aussortiertem), damit eine bewusst gewählte Übung nie leer ist.
// Aufgaben nur mit Sätzen, die man schon bei einer Karte gesehen hat: Gibt es zu dem Satz eine Karte, die du noch nie geübt hast
// (z. B. „Che cosa stai facendo?“ = Gerundium, oder Vergangenheit), kommt er nicht als Aufgabe dran – solange es andere gibt.
let satzDe = null, kartenText = null, kartenAnzahl = -1;
function ungesehen(key) {
  if (!kartenText || kartenAnzahl !== ALLE_KARTEN.length) { kartenText = new Map(); ALLE_KARTEN.forEach((k) => { const t = k.it.toLowerCase().trim(); if (!kartenText.has(t)) kartenText.set(t, k); }); kartenAnzahl = ALLE_KARTEN.length; }
  if (!satzDe) {
    satzDe = new Map();
    Object.entries(window.LUECKEN || {}).forEach(([id, set]) => (set.saetze || []).forEach((x) => { try { satzDe.set(lkKey(id, x), lueckeFuellen(x.s, x.a)); } catch (e) {} }));
    (window.CE_CI_SONO || []).forEach((x) => { try { satzDe.set(ceKey(x), lueckeFuellen(x.s, x.a)); } catch (e) {} });
  }
  const text = satzDe.get(key) || (String(key).startsWith("satz:") ? (SATZ_NACH_ID[String(key).slice(5)] || KARTE_NACH_ID[String(key).slice(5)] || {}).it : null);
  if (!text) return false;
  const k = kartenText.get(text.toLowerCase().trim());
  return !!k && !RICHTUNGEN.some((r) => zustand(k.id, r));
}
function gNurOffen(liste, keyFn) {
  const gesehen = liste.filter((x) => !ungesehen(keyFn(x))), basis = gesehen.length ? gesehen : liste; // nie leer
  // wie bei den Karten: erst das Fällige und Neue; nur wenn es das nicht gibt, kommen junge Aufgaben nach Gewicht dran
  const fn = basis.filter((x) => { const g = S.grammatik[keyFn(x)]; return gGewicht(keyFn(x)) > 0 && (!g || g.faellig <= Date.now()); });
  const o = fn.length ? fn : basis.filter((x) => gGewicht(keyFn(x)) > 0);
  return o.length ? o : basis.filter((x) => !ausAn(keyFn(x)) && !pausAn(keyFn(x)));
}

const gZiehen = (liste, keyFn, n, faktor) => gewichtetZiehen(gNurOffen(liste, keyFn), (x) => gGewicht(keyFn(x)) * (faktor ? faktor(x) : 1) || 0.3, n);
// ✓ sitzt (Häkchen): an = „kann ich“ (120 Tage, beim nächsten Mal 1 Jahr) · aus = gleich wieder normal üben
// „sitzt“ und „aussortiert“ schließen sich aus: Häkchen setzen holt Aussortiertes zurück (und umgekehrt)
const gSitztEcht = (k) => !ausAn(k) && gStand(k).art === "sitzt";
function gSitztUmschalten(keys) {
  const an = keys.every(gSitztEcht);
  keys.forEach((k) => {
    if (an) { const g = S.grammatik[k]; if (g) { g.intervall = 0; g.faellig = Date.now(); g.zuletzt = Date.now(); } return; }
    if (ausAn(k) || pausAn(k)) { S.aussortiert[k] = { aus: false, zuletzt: Date.now() }; }
    if (!gSitztEcht(k)) gSicher(k);
  });
  speichern();
}
// 🗃️ Aussortieren: kommt nie wieder (nochmal antippen = wieder aufnehmen)
function gAusUmschalten(keys) {
  const aus = !keys.every(ausAn);
  S.aussortiert = S.aussortiert || {};
  keys.forEach((k) => (S.aussortiert[k] = { aus, zuletzt: Date.now() }));
  speichern();
}
// ⏸️ Pausiert (2–4 Wochen) – nochmal antippen = sofort wieder aufnehmen
function gPauseUmschalten(keys) {
  const an = !keys.every(pausAn);
  S.aussortiert = S.aussortiert || {};
  keys.forEach((k) => (S.aussortiert[k] = an ? { aus: true, bis: pausenEnde(), zuletzt: Date.now() } : { aus: false, zuletzt: Date.now() }));
  speichern();
}
// schaltet um und sagt, ob der Schalter jetzt AN ist (Regel: angeklickt → weiter · weggeklickt → bleibt)
const qgKlick = (b, keys) => {
  if (b.dataset.qgsitzt) { gSitztUmschalten(keys); return keys.every(gSitztEcht); }
  if (b.dataset.qgpause) { gPauseUmschalten(keys); return keys.every(pausAn); }
  gAusUmschalten(keys); return keys.every(ausAn);
};
const gKeysAttr = (keys) => esc(keys.join("|||"));
const gHaken = (keys) => { const an = keys.every(gSitztEcht); return `<span class="haken haken-gross" data-gsitzt="${gKeysAttr(keys)}" role="checkbox" aria-checked="${an}" title="Sitzt">${an ? "✓" : ""}</span>`; };
const gAusKnopf = (keys) => `<span class="g-aus${keys.every(ausAn) ? " an" : ""}" data-gaus="${gKeysAttr(keys)}" role="button" title="${keys.every(ausAn) ? "Wieder aufnehmen" : "Aussortieren – kommt nie wieder"}">🗃️</span>`;
// eine Listenzeile für eine Grammatik-Aufgabe: Häkchen · Text · 🗃️
const gZeile = (key, haupt, klein) => { const st = gStand(key), stand = ["sitzt", "aus"].includes(st.art) ? "" : st.text; return `<div class="zeile g-zeile">${gHaken([key])}<span class="mitte">${haupt}<small>${[klein, stand].filter(Boolean).join(" · ")}</small></span>${gAusKnopf([key])}</div>`; };
// Karten: ein Häkchen für alle Lernstände (👁️ 🗣️ ✍️ und 🎧, falls begonnen) – „Kann ich sicher“ (½ Jahr)
const karteRichtungen = (k) => LERN_RICHTUNGEN.filter((r) => richtungOk(k, r)).concat(zustand(k.id, "it-de-h") ? ["it-de-h"] : []);
const karteSitzt = (k) => !istAussortiert(k.id) && karteRichtungen(k).every((r) => istSicher(k.id, r) || istAussortiert(k.id, r));
function richtungSicherSetzen(id, r, an) {
  const key = schluessel(id, r);
  if (!an) {
    if (!istSicher(id, r)) return;
    const z = S.karten[key], vorher = z && z.vorSicher;
    S.karten[key] = vorher ? { ...vorher, zuletzt: Date.now() }
      : { ...fsrsBereit(z), intervall: Math.min(z.intervall, 20), S: Math.min(z.S, 20), faellig: Date.now(), sicher: undefined, zuletzt: Date.now() }; // ohne Sicherung: kommt gleich wieder dran
    delete S.karten[key].sicher;
  } else if (!istSicher(id, r)) {
    const alt = S.karten[key] ? JSON.parse(JSON.stringify(S.karten[key])) : null;
    bewerte(id, r, 4);
    if (alt) S.karten[key].vorSicher = alt; // zum Rückgängigmachen
  }
}
function karteSitztUmschalten(id) {
  const k = KARTE_NACH_ID[id]; if (!k) return;
  if (istAussortiert(id) || istPausiert(id)) S.aussortiert[id] = { aus: false, zuletzt: Date.now() }; // Häkchen holt eine aussortierte oder pausierte Karte zurück
  const an = !karteSitzt(k);
  karteRichtungen(k).forEach((r) => richtungSicherSetzen(id, r, an));
  speichern();
}
// Lückensatz mit fett eingesetzter Lösung (jede Lücke an ihrer Stelle)
function lueckeFett(s, a) { const teile = String(a).split(" … "); let i = 0; return String(s).split("___").map((t) => esc(t)).reduce((aus, t, j) => (j ? aus + "<b>" + esc(teile[Math.min(i++, teile.length - 1)]) + "</b>" + t : t), ""); }
// Lückensätze einer Übung (uebung/<Satz-Set>)
function lueckenSeite(setId) {
  const set = LUECKEN[setId]; if (!set) return geheZu("grammatik");
  setzeKopf("🧷 " + set.titel, "grammatik");
  const keys = set.saetze.map((x) => lkKey(setId, x)), st = gStandSumme(keys);
  zeige(`
    <button class="btn voll" id="lkUeben" style="min-height:60px;font-size:19px">▶ 10 Lückensätze üben</button>
    <p class="leise" style="margin-top:4px">Fälliges und Fehler kommen zuerst dran.</p>
    ${nurAuswaehlenSchalter()}
    <div class="fortschritt"><span>${gStandText(st, "Sätze")}</span>${kursBalken(st.prozent)}</div>
    ${erweiternHtml(erweiternBitte(set.titel))}
    <div class="liste">${set.saetze.map((x, i) => gZeile(keys[i], lueckeFett(x.s, x.a), x.de ? esc(x.de) : "")).join("")}</div>`);
  document.getElementById("lkUeben").onclick = () => uebungStarten(set.titel, [{ luecke: setId }], "uebung/" + setId, () => uebungStarten(set.titel, [{ luecke: setId }], "uebung/" + setId));
  erweiternVerdrahten(erweiternBitte(set.titel), () => lueckenSeite(setId));
}
// Frage & Antwort: Fragen eines Themas (gespraech/<Thema>)
function gespraechThemaSeite(id) {
  const t = GESPRAECH_THEMEN.find((x) => x.id === id); if (!t) return geheZu("gespraech");
  setzeKopf("💬 " + t.thema, "gespraech");
  const st = gStandSumme(t.fragen.map((q) => q.key));
  zeige(`
    <button class="btn voll" id="gtUeben" style="min-height:60px;font-size:19px">▶ Alle ${t.fragen.length} Fragen üben</button>
    <p class="leise" style="margin-top:4px">Fällige und schwierige Fragen kommen zuerst.</p>
    <div class="fortschritt"><span>${gStandText(st, "Fragen")}</span>${kursBalken(st.prozent)}</div>
    <div class="liste">${t.fragen.map((q) => gZeile(q.key, `${esc(q.f)} ${lautBtn(q.f, true)}`, `${esc(q.de || "")}${q.b ? ` · z. B. <i>${esc(q.b)}</i>` : ""}`)).join("")}</div>`);
  document.getElementById("gtUeben").onclick = () => { gespraechStart(gZiehen(t.fragen, (q) => q.key, t.fragen.length)); };
}
function verbTabellen() {
  setzeKopf("Verbtabellen", "grammatik");
  zeige(`<input type="search" id="vsuche" placeholder="Verb suchen …"><div class="liste" id="vliste"></div>`);
  const zeichnen = (q) => {
    document.getElementById("vliste").innerHTML = ALLE_VERBEN.filter((v) => !q || v.inf.includes(q) || v.de.toLowerCase().includes(q)).map((v) => {
      const f = konjugiere(v);
      return `<details class="hilfe"><summary>${esc(v.inf)} – ${esc(v.de)} ${v.unreg ? "⚡" : ""}</summary>
        <table class="tab">${f.map((x, i) => `<tr><td>${PERSONEN[i]}</td><td><b>${esc(x)}</b></td><td style="width:50px">${lautBtn(PERSONEN[i].split("/")[0] + " " + x, true)}</td></tr>`).join("")}</table></details>`;
    }).join("");
  };
  zeichnen("");
  document.getElementById("vsuche").oninput = (e) => zeichnen(e.target.value.trim().toLowerCase());
}
const ARTIKEL_NOMEN = ALLE_WOERTER.map((w) => {
  const m = w.it.match(/^(il|lo|la|i|gli|le) (.+)$/) || w.it.match(/^(l')(.+)$/);
  return m ? { id: w.id, artikel: m[1], nomen: m[2], de: w.de, ganz: w.it, thema: w.thema } : null;
}).filter(Boolean);
function verbAufgabe(v, p) {
  const key = `verb:${v.inf}:${p}`, formen = konjugiere(v), richtig = formen[p];
  const falsche = mischen([...new Set(formen.filter((f) => f !== richtig))]).slice(0, 3);
  return { frage: `<div class="leise">${esc(v.inf)} = ${esc(v.de)}</div><div class="gross">${PERSONEN[p]} ___</div><div class="leise">(${PERSONEN_DE[p]})</div>`,
    optionen: mischen([richtig, ...falsche]), richtig, sprechen: `${PERSONEN[p].split("/")[0]} ${richtig}`, erklaerung: `${PERSONEN[p]} ${richtig}`,
    beiAntwort: (ok) => gBewerte(key, ok), sicher: () => gSicher(key), gKey: key,
    nachHtml: hinweisZu(key) || !verbSchreibregel(v, p) ? hinweisHtml({ id: key }) : `<p class="meldung info" style="margin-top:6px">💡 ${esc(verbSchreibregel(v, p))}</p>` }; // 💡 Erklärung zur Form (z. B. paghiamo)
}
// Schreibregel bei regelmäßigen Verben auf -care/-gare (h vor i und e) und -iare (i fällt vor i weg): Erklärung für „du“ und „wir“ automatisch
function verbSchreibregel(v, p) {
  if (v.unreg || (p !== 1 && p !== 3)) return "";
  const f = konjugiere(v), s = v.inf.slice(0, -3), liste = f.join(", ");
  if (/[cg]are$/.test(v.inf)) return `Regelmäßig! Nur die Schreibung ändert sich: Vor i und e bekommt das Verb ein h, damit das ${v.inf.slice(-4, -3)} hart bleibt (wie in ${f[0]}): ${liste}. Die Endungen sind die ganz normalen -are-Endungen.`;
  if (/iare$/.test(v.inf)) return `Regelmäßig! Das i von -iare fällt weg, wenn die Endung selbst mit i beginnt: ${liste}. Also ${f[p]}, nicht ${p === 1 ? s + "i" : s + "iamo"}.`;
  return "";
}
const artikelAufgabe = (a) => ({
  frage: `<div class="leise">Welcher Artikel passt?</div><div class="gross">___ ${esc(a.nomen)}</div>`,
  optionen: ["il", "lo", "la", "l'", "i", "gli", "le"], richtig: a.artikel, sprechen: a.ganz,
  erklaerung: `${a.ganz} = ${a.de}`, zwei: true, beiAntwort: (ok) => gBewerte(artKey(a), ok), sicher: () => gSicher(artKey(a)), gKey: artKey(a)
});
function artikelStart() {
  const aufgaben = gZiehen(ARTIKEL_NOMEN, artKey, 10).map((a) => gStufe(artikelAufgabe(a), artKey(a), "wort"));
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "grammatik", titel: "Artikel üben", nochmal: "artikel" });
}

// Allgemeines Quiz (Verben, Artikel, Hören)
function quizStarten(q) {
  // die Aufgaben tragen ihren Zustand selbst (_erg, _uebung …) – die Runde merkt sich nur die Reihenfolge und den Verlauf
  let i = 1; const liste = q.aufgaben;
  quiz = rundeNeu({ ...q, liste, zeichnen: () => quizZeigen(), naechste: () => (i < liste.length ? liste[i++] : null), ende: () => quizEnde() });
  quiz.aktuell = liste[0] || null;
  if (location.hash === "#quiz") quizZeigen();
  else if (["#artikel"].includes(location.hash) || location.hash === "#uebung/zahlen" || location.hash.startsWith("#themaueben/")) ersetzeDurch("quiz"); // sonst startet "Zurück" sofort ein neues Quiz
  else geheZu("quiz");
}
// Rundenende: Ergebnis zeigen
function quizEnde() {
  quiz.fertig = true;
  setzeKopf(quiz.titel, quiz.zurueck);
  const n = quiz.aufgaben.length, p = quiz.punkte;
  if (quiz.beimEnde && !quiz.endeErledigt) { quiz.endeErledigt = true; quiz.beimEnde(p, n); }
  const ausHeute = schrittFertig();
  zeige(`<div class="karte"><div class="wort">${p === n ? "🏆" : p >= n * 0.7 ? "👍" : "💪"} ${p} von ${n}</div>
    <p>${p === n ? "Perfetto! Alles richtig." : p >= n * 0.7 ? "Bravo! Sehr gut." : "Weiter üben – das wird!"}</p>
    ${p < n ? `<p class="leise">Die Fehler hat sich die App gemerkt – sie kommen bald wieder.</p>` : ""}</div>
    ${quiz.endeHinweis ? quiz.endeHinweis(p, n) : ""}
    ${ausHeute ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" id="nochmal">Nochmal</button><button class="btn zweit" data-zurueck="${quiz.zurueck}">Zurück</button></div>`}`);
  const nm = document.getElementById("nochmal");
  if (nm) nm.onclick = () => { const z = quiz.nochmal || quiz.zurueck; quiz = null; if (typeof z === "function") return z(); z === "artikel" ? artikelStart() : z === "cecisono" ? ceStart() : z === "verbsatz" ? vsatzStart() : z === "hoeren-neu" ? hoerenStart() : geheZu(z); };
}
function quizZeigen() {
  if (!quiz) return abgelaufen("start");
  setzeKopf(quiz.titel, quiz.zurueck);
  if (quiz.fertig || !quiz.aktuell) return quizEnde();
  const R = quiz, a = rundeAufgabe(R);
  const rueckblick = !!a._erg;
  if (a.beimStart && !rueckblick && quiz.gestartet !== a) a.beimStart(); // nur beim ersten Zeigen (nicht bei jedem Neuzeichnen, z. B. nach einem Schalter)
  quiz.gestartet = a;
  // beantwortet: schon beantwortet (auch nach „Zurück“) – weitere Antworten sind dann Übung und zählen nicht noch einmal
  quizAnzeigen({ R, a, beantwortet: rueckblick, richtigGezaehlt: !!(a._erg && a._erg.ok && !a._erg.ng) });
}
// Ergebnis festhalten (bei Übung: Sitzt/Nicht-gewusst-Stand der ersten Antwort bleibt erhalten) und neu zeichnen
function quizAufloesen(qz, ok, text, wahl, still) {
  const { a } = qz, f = $app.querySelector('[data-uk="feld"]');
  if (a.sprechen && !still) sprich(a.sprechen);
  if (!still) a._erg = { ...(a._uebung && a._erg ? a._erg : {}), ok, text, wahl: wahl || null, eingabe: f ? f.value : null };
  ohneSprung(() => quizAnzeigen(qz));
}
// Eine Antwort entgegennehmen: erste Antwort zählt, jede weitere ist Übung
const quizNochmalAntwort = (qz) => { if (qz.beantwortet) qz.a._uebung = true; qz.beantwortet = true; };
// Zeichnen: die Aufgabe mit ihrem Ergebnis (qz = Zustand dieser Anzeige: Runde, Aufgabe, schon beantwortet, Punkt gezählt)
function quizAnzeigen(qz) {
const { R, a } = qz, e = a._erg, ok = !!(e && e.ok);
  const id = (a.karte && a.karte.id) || a.gKey || null;
  // ✓ Sitzt bei Karten-Aufgaben: nur nach richtiger Antwort; bei Grammatik gibt es ein fertiges Paar (Sitzt + Aussortieren)
  // Typische Fehler (a.typId): ✓ Sitzt blendet nur diese Aufgabe aus – auch bei Lückensätzen mit Grammatik-Kennung
  const sicherKnopf = a.typId || (a.sicher && !a.gKey) ? sitztSchalter(!!(e && e.sicher), 'data-uk="sitzt"') : "";
  const nichtGewusst = a.nichtGewusst || (a.gKey ? () => gBewerte(a.gKey, false) : null);
  qz.e = e; qz.ok = ok; qz.nichtGewusst = nichtGewusst; // für die Knöpfe
  zeige(uebungsKarte({
    fortschritt: [(R.rueck != null ? R.rueck : R.verlauf.length) + 1, R.liste.length],
    inhalt: a.frage,
    geloest: !!e,
    nach: (a.nachHtml || "").replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""), // der Frage-Knopf steht schon in der Aktionsleiste
    meldung: e ? { ok, text: `${e.text} <b>${esc(a.erklaerung)}</b>`, extra: a.tippen && !ok && e.eingabe ? `<div class="loesung loesung-markiert">${antwortMarkiertHtml(a.richtig, e.eingabe)}</div>` : "" } : null,
    antwort: a.tippen ? { art: "tippen", wert: e ? e.eingabe || "" : "", zeilen: String(a.richtig || "").split(/\s+/).length > 3 ? 2 : 1, mikro: !!SR && !a.keinMikro } : { art: "wahl", optionen: a.optionen, zwei: a.zwei, gewaehlt: e && e.wahl, richtig: a.richtig },
    aktionen: { id, r: a.karte && (a.deutsch || a.tippen) ? hoerR(a.karte) : undefined, sicher: sicherKnopf, paarHtml: a.gKey ? gQuizKnoepfe(a.gKey, a.typId ? sicherKnopf : null) : null, nochmal: "qNochmal",
      pruefen: e ? (e.eingabe || e.wahl || null) : null, pruefenAus: !!a.deutsch, fehlerKey: e && !ok ? a._fk : null },
    nichtGewusst: !!nichtGewusst,
    nichtGewusstAus: !!(e && !ok && !e.ng), // falsch qz.beantwortet: Fehler ist schon gezählt
    nichtGewusstText: e && e.ng ? "✓ Gemerkt" : null,
    nav: rundeNavigation(R)
  }));
  quizVerdrahten(qz);
}
// Knöpfe verdrahten: Weiter · Zurück · Nochmal · Schalter · Sitzt (Antworten und Nicht gewusst folgen darunter)
function quizVerdrahten(qz) {
  const { R, a } = qz, q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  rundeVerdrahten(R, q); // Weiter / Zurück: die Runde merkt sich jede Aufgabe mit ihrem Zustand
  // 🔁 Nochmal: dieselbe Aufgabe noch einmal lösen – als Übung, zählt nicht noch einmal
  const nm = document.getElementById("qNochmal");
  if (nm) nm.onclick = () => { a._uebung = true; a._erg = null; a._gesprochen = false; quizZeigen(); };
  rundeSchalterVerdrahten(R, [a.gKey]); // Grammatik: Sitzt / Aussortiert / Pausiert – angeklickt → weiter · weggeklickt → bleibt
  // Karten-Aufgaben: ✓ Sitzt (nochmal antippen = zurücknehmen, Stand von vorher kommt zurück)
  const qs = q("sitzt");
  if (qs) qs.onclick = () => {
    if (!a._erg) a._erg = { ok: true, text: "✓", sicher: false }; // Sitzt auch vor der Antwort
    if (a.typId) { // nur diese Aufgabe in den typischen Fehlern aus- bzw. wieder einblenden
      const an = !a._erg.sicher;
      typWegSetzen(a.typId, an); a._erg.sicher = an; speichern();
      if (an) return rundeWeiter(R);
      return ohneSprung(() => quizAnzeigen(qz));
    }
    if (a._erg.sicher) { // nochmal antippen = zurücknehmen, Stand von vorher kommt zurück
      (a._erg.snap || []).forEach(([key, v]) => { if (v === "null") delete S.karten[key]; else S.karten[key] = JSON.parse(v); });
      a._erg.sicher = false; speichern();
      return ohneSprung(() => quizAnzeigen(qz));
    }
    a._erg.snap = a.karte ? RICHTUNGEN.map((r) => { const key = schluessel(a.karte.id, r); return [key, JSON.stringify(S.karten[key] || null)]; }) : null;
    a.sicher(); a._erg.sicher = true; speichern(); rundeWeiter(R);
  };
  quizAuswahlVerdrahten(qz, q);
  quizTippenVerdrahten(qz, q);
  quizNichtGewusstVerdrahten(qz, q);
}
// Auswahl-Antwort
function quizAuswahlVerdrahten(qz, q) {
  const { a } = qz;
  // Auswahl
  $app.querySelectorAll('[data-uk="option"]').forEach((b) => (b.onclick = () => {
    quizNochmalAntwort(qz);
    const wahl = b.dataset.o, ok = wahl === a.richtig;
    if (a._uebung) return quizAufloesen(qz, ok, (ok ? "✅ Richtig!" : "❌ Leider falsch.") + " <small>(Übung – zählt nicht)</small>", wahl);
    if (!ok && !a.deutsch) { fehlerMerken(wahl, a.richtig, a.erklaerung); speichern(); } // typische Verwechslung merken
    if (!ok) a._fk = fehlerLoggen({ q: a.deutsch ? "hoeren" : "auswahl", id: a.karte && a.karte.id, r: a.deutsch ? "it-de-h" : undefined, ziel: a.erklaerung, ein: wahl, wahl: { falsch: wahl, richtig: a.richtig } }); // für „📊 Zur Fehleranalyse“
    if (ok) { quiz.punkte++; qz.richtigGezaehlt = true; }
    if (a.beiAntwort) a.beiAntwort(ok); else geuebt();
    quizAufloesen(qz, ok, ok ? "✅ Richtig!" : "❌ Leider falsch.", wahl);
  }));
}
// Eintippen und Sprechen
function quizTippenVerdrahten(qz, q) {
  const { a, e } = qz;
  // Eintippen: tolerant bei Groß-/Kleinschreibung; fehlender Akzent zählt als richtig, mit Hinweis
  const feld = q("feld");
  if (feld) {
    if (!e) feld.focus();
    const pruefen = () => {
      if (!feld.value.trim()) return;
      quizNochmalAntwort(qz);
      // „tuo / tua“ gilt auch als „tuo tua“ oder „tuo“; bei Was-Fragen zählen che / cosa / che cosa gleich
      const eing = saeubern(feld.value), formen = zielFormen(a.richtig).concat(a.auch || []).map(saeubern);
      const genau = formen.some((z) => z === eing || wasGleich(eing, z));
      const ok = genau || formen.some((z) => ohneAkzente(eing) === ohneAkzente(z) || wasGleich(ohneAkzente(eing), ohneAkzente(z)));
      const z = genau ? eing : formen[0];
      if (a._uebung) return quizAufloesen(qz, ok, (ok ? "✅ Richtig!" : `❌ Leider falsch (du: „${esc(feld.value.trim())}“). Richtig:`) + " <small>(Übung – zählt nicht)</small>");
      if (!ok && !a.deutsch) { if (a.richtig.split(" ").length <= 3) fehlerMerken(feld.value, a.richtig, a.erklaerung); else fehlerAusText(a.richtig, feld.value); a._fk = fehlerLoggen({ q: "tippen", id: a.karte && a.karte.id, ziel: a.richtig, ein: feld.value }); }
      if (ok) { quiz.punkte++; qz.richtigGezaehlt = true; }
      if (a.beiAntwort) a.beiAntwort(ok); else geuebt();
      quizAufloesen(qz, ok, ok ? (eing === z ? "✅ Richtig!" : "✅ Richtig – achte noch auf den Akzent:") : `❌ Leider falsch (du: „${esc(feld.value.trim())}“). Richtig:`);
    };
    feld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); pruefen(); } };
    q("pruefen").onclick = pruefen;
    // Antwort sprechen: der passendste Erkennungs-Vorschlag kommt INS FELD – dort lässt er sich noch ändern, dann „Prüfen“
    mikrofonVerdrahten({ knopf: q("mikro"), status: q("status"), feld, lang: false,
      wert: (alt) => {
        const zz = ohneAkzente(saeubern(a.richtig));
        // oft erkennt das Handy ganze Sätze – dann das passende Wort darin suchen
        const genau = alt.find((t) => ohneAkzente(saeubern(t)) === zz);
        const imSatz = alt.find((t) => (" " + ohneAkzente(saeubern(t)) + " ").includes(" " + zz + " "));
        return genau || (imSatz ? a.richtig : alt[0]);
      },
      nachFeld: () => { a._gesprochen = true; } });
  }
}
// Nicht gewusst (zählt nur einmal)
function quizNichtGewusstVerdrahten(qz, q) {
  const { a } = qz;
  // 🙈 Nicht gewusst (zählt nur einmal)
  const ng = q("nichtgewusst");
  if (ng) ng.onclick = () => {
    if (a._erg && a._erg.ng) return toast("Schon gemerkt – die Aufgabe kommt öfter wieder.", 2500);
    if (!qz.beantwortet || qz.richtigGezaehlt) weissNichtMorgen(a, qz.nichtGewusst); // falsche Antwort ist schon als Fehler gezählt – Wiederholung in einem Tag
    if (!qz.beantwortet) { qz.beantwortet = true; quizAufloesen(qz, false, "🤷 Kein Problem – so ist es richtig:"); }
    if (a._erg) a._erg.ng = true;
    if (qz.richtigGezaehlt) { quiz.punkte--; qz.richtigGezaehlt = false; } // geraten zählt nicht als gewusst – der Punkt der Runde geht zurück
    toast("Gemerkt – kommt öfter wieder.");
    ohneSprung(() => quizAnzeigen(qz));
  };
}

// Satzbau
