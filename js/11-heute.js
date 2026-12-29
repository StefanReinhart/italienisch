// ---------- Heute üben: ein Tagesablauf von ca. 15 Minuten ----------
let heuteAktiv = null; // Schritt, der gerade aus "Heute üben" heraus läuft
function heuteStand() {
  if (!S.heute || S.heute.datum !== heute()) S.heute = { datum: heute(), erledigt: [] };
  return S.heute;
}
// ---------- „Heute üben“: 1 Wiederholen · 2 Fehler · 3 Neues entdecken · 4 Grammatik & Hören · 5 Frage & Antwort ----------
// Anzahl je Schritt – unter ⚙️ Einstellungen änderbar (S.einstellungen.heute), 0 = Schritt ausgeschaltet
const HEUTE_STANDARD = { wdh: 25, fehler: 15, nuesse: 8, typfehler: 8, praep: 12, fare: 10, pron: 12, fragen: 5, thema: 10 };
function heuteAnzahl(k) { const v = ((S.einstellungen || {}).heute || {})[k]; return Number.isFinite(v) && v >= 0 ? v : HEUTE_STANDARD[k]; }
// 1. Wiederholen: nur Karten, die man schon kennt und die heute fällig sind
// 2. Fehler: oft falsch (nicht schon fällig) + harte Nüsse – danach Aufgaben zu den typischen Fehlern
function heuteFehlerKarten() {
  const richt = richtungenFuer(S.einstellungen.richtung), schon = new Set(), liste = [];
  const dazu = (x) => { const s = schluessel(x.k.id, x.r); if (!schon.has(s)) { schon.add(s); liste.push(x); } };
  mischen(nussListe().flatMap((k) => nussRichtungen(k, richt).map((r) => ({ k, r })))).slice(0, Math.min(heuteAnzahl("nuesse"), heuteAnzahl("fehler"))).forEach(dazu);
  schwacheKarten().filter((x) => !istFaellig(x.k.id, x.r)).forEach((x) => { if (liste.length < heuteAnzahl("fehler")) dazu(x); });
  return verteilen(liste);
}
const heuteTypfehlerAufgaben = () => mischen(fehlerMusterListe().slice(0, 5).flatMap((m) => musterAufgaben(m, 4))).slice(0, heuteAnzahl("typfehler"));
// 3. Neues entdecken: neue Karten aus den angehakten Themen, zuerst in Richtung „verstehen“
function heuteWiederholenListe(nurIds) { // nurIds: nur Karten mit diesen Kennungen (z. B. ein Thema) – sonst alle
  // Schreiben = 👁️ + ✍️ · Sprechen = 👁️ + 🗣️ · Beides = alle drei
  const art = S.einstellungen.wdhArt || "beides";
  const richt = richtungenFuer(S.einstellungen.richtung).filter((r) => !(art === "schreiben" && r === "de-it") && !(art === "sprechen" && r === "de-it-s"));
  return verteilen(faelligeKarten().filter((x) => (!nurIds || nurIds.has(x.k.id)) && (richt.includes(x.r) || x.r === "it-de-h")).slice(0, Math.min(heuteAnzahl("wdh"), wdhHeuteUebrig())));
}
// „Neues entdecken“: jede Karte wird nur EINMAL gezeigt – bevorzugt Deutsch → Italienisch (wer es sagen kann, versteht es auch).
// Deine Antwort gilt für die ganze Karte (siehe karteEntdecken). puffer: so viele Kandidaten mehr, weil „Sitzt“ und „Aussortieren“
// nicht zu den neuen Karten des Tages zählen.
const lernRichtungenKarte = (k) => richtungenFuerKarte(k, richtungenFuer(S.einstellungen.richtung)).filter((r) => !istWeg(k.id, r));
const entdeckRichtung = (alle) => (alle.includes("de-it") ? "de-it" : alle[0]);
function heuteEntdeckenListe(anzahl = neueHeuteUebrig(), puffer = 1) {
  // bis zur Tagesgrenze „Neue Karten pro Tag“ (jede Karte zählt einmal) – danach auf Nachfrage 10 weitere (keine harte Sperre)
  return reihumKarten(neuQuellThemen().map((Th) => ohneAussortierte(themaAlleKarten(Th)).filter(ganzNeu)), anzahl * puffer);
}
// Karten abwechselnd aus mehreren Reihen (Themen) – jede Karte nur einmal
function reihumKarten(reihen, max) {
  const gesehen = new Set(), neue = [];
  for (let i = 0; neue.length < max && reihen.some((x) => i < x.length); i++) {
    reihen.forEach((x) => { if (i < x.length && neue.length < max && !gesehen.has(x[i].id)) { gesehen.add(x[i].id); neue.push({ k: x[i], r: entdeckRichtung(lernRichtungenKarte(x[i])) }); } });
  }
  return neue;
}
// Eine Richtung für später vormerken: gilt beim ersten Bewerten als ganz neu (siehe bewerte), kommt erst an diesem Tag dran
function richtungEinplanen(id, r, tage) {
  const key = schluessel(id, r); if (S.karten[key]) return;
  S.karten[key] = { ease: 2.5, intervall: 0, wdh: 0, faellig: startDesTages(Date.now() + tage * TAG), richtig: 0, falsch: 0, vergessen: 0, zuletzt: Date.now() };
}
// Antwort im „Neues entdecken“ – gilt für die GANZE Karte:
//  · Kannte ich schon (gefragt Deutsch → Italienisch): 👁️ lesen und 🗣️ sprechen beginnen als „Gut“, ✍️ schreiben in 2 Tagen
//  · Kannte ich schon (gefragt Italienisch → Deutsch): 👁️ lesen als „Gut“, 🗣️ sprechen in 1 Tag, ✍️ schreiben in 3 Tagen
//  · Neu für mich: 👁️ lesen kommt in 10 Minuten (kein Fehler), 🗣️ sprechen in 1 Tag, ✍️ schreiben in 3 Tagen
// zaehlen: die Karte zählt zu den neuen Karten des Tages (einmal je Karte, egal wie viele Richtungen)
function karteEntdecken(k, r, kannte, note = 2, zaehlen = true) {
  const alle = ["it-de", "de-it", "de-it-s"].filter((x) => lernRichtungenKarte(k).includes(x));
  const neuR = (x) => alle.includes(x) && istNeu(k.id, x);
  if (zaehlen) { neueHeuteUebrig(); S.neueHeute.anzahl++; }
  let sofort = [];
  if (kannte) {
    sofort = (r === "it-de" ? ["it-de"] : ["it-de", "de-it"]).filter(neuR);
    if (!sofort.length && alle.length) sofort = [alle.find(neuR)].filter(Boolean);
    sofort.forEach((x) => bewerte(k.id, x, note));
  } else {
    const erste = alle.find(neuR);
    if (erste) {
      statZaehlen("neu");
      S.karten[schluessel(k.id, erste)] = { ease: 2.5, intervall: 0, wdh: 0, faellig: Date.now() + 10 * 60 * 1000, richtig: 0, falsch: 0, vergessen: 0, zuletzt: Date.now(), status: "lernen", S: FSRS_START_S[0], D: 5, letzte: Date.now(), fehler: 0 };
      sofort = [erste];
      geuebt();
    }
  }
  alle.filter(neuR).forEach((x) => richtungEinplanen(k.id, x, x === "de-it-s" && sofort.includes("de-it") ? 2 : x === "de-it-s" ? 3 : 1));
}
// ✓ Sitzt im „Neues entdecken“: für ALLE Richtungen (lesen, sprechen, schreiben, hören) – kommt in einem halben Jahr wieder
function karteGanzSicher(k) {
  [...new Set([...LERN_RICHTUNGEN.filter((x) => richtungOk(k, x)), "it-de-h"])].forEach((x) => { if (!istAussortiert(k.id, x)) richtungSicherSetzen(k.id, x, true); });
}
// Die Hör-Dialoge gibt es nicht mehr: ihre Merker (dlg:…) aus dem Lernstand entfernen. Läuft bei jedem Start, ohne Schaden.
function dialogMerkerEntfernen(s = S) { // auch vor dem Abgleich auf den Stand vom anderen Gerät anwenden, sonst kommen die Merker von dort zurück
  const weg = Object.keys(s.grammatik || {}).filter((k) => k.startsWith("dlg:"));
  weg.forEach((k) => delete s.grammatik[k]);
  return weg.length > 0;
}
// Einmalig: Karten, bei denen 👁️ lesen schon läuft, 🗣️ sprechen / ✍️ schreiben aber noch ganz neu sind, werden gestaffelt eingeplant
// (je Tag ein paar Karten) – sie tauchen im „Neues entdecken“ nicht mehr auf, sondern kommen von selbst beim Wiederholen dran.
const EINPLAN_PRO_TAG = 8;
function richtungenEinplanenEinmalig() {
  if (S.einstellungen.richtungenGeplant) return;
  const kandidaten = ALLE_KARTEN.filter((k) => zustand(k.id, "it-de") && !istWeg(k.id) && lernRichtungenKarte(k).some((r) => r !== "it-de" && istNeu(k.id, r)))
    .sort((a, b) => (zustand(a.id, "it-de").zuletzt || 0) - (zustand(b.id, "it-de").zuletzt || 0));
  kandidaten.forEach((k, i) => { const tag = 1 + Math.floor(i / EINPLAN_PRO_TAG), alle = lernRichtungenKarte(k); if (alle.includes("de-it") && istNeu(k.id, "de-it")) richtungEinplanen(k.id, "de-it", tag); if (alle.includes("de-it-s") && istNeu(k.id, "de-it-s")) richtungEinplanen(k.id, "de-it-s", tag + 2); });
  S.einstellungen.richtungenGeplant = true;
  speichern();
}
// „Heute üben“: die Schritte des Tages (Wiederholen, Fehler, Neues entdecken, Frage & Antwort)
function heuteSchritte() {
  const st = heuteStand();
  const nWdh = heuteWiederholenListe().length, nFehler = heuteFehlerKarten().length, nTyp = fehlerMusterListe().length ? Math.min(heuteAnzahl("typfehler"), heuteTypfehlerAufgaben().length) : 0;
  const nNeu = heuteEntdeckenListe().length;
  const art = { schreiben: "schreiben", sprechen: "sprechen", beides: "schreiben oder sprechen" }[S.einstellungen.wdhArt || "beides"];
  // in ⚙️ Einstellungen auf 0 gestellt = Schritt ausgeschaltet
  const aus = { wiederholen: !heuteAnzahl("wdh"), fehler: !heuteAnzahl("fehler") && !heuteAnzahl("typfehler"), gespraech: !heuteAnzahl("fragen") };
  return [
    { id: "wiederholen", sym: "🔁", name: "Wiederholen", leer: !nWdh, text: nWdh ? `${st.erledigt.includes("wiederholen") ? "🔁 Weitere Runde möglich: " : ""}${nWdh} bekannte Karten, die heute fällig sind – ${art}` : !wdhHeuteUebrig() && anzahlFaellig() ? `Höchstzahl für heute erreicht (${S.einstellungen.wdhProTag} Wiederholungen – änderbar unter ⚙️)` : "heute nichts fällig" },
    { id: "fehler", sym: "🎯", name: "Fehler wiederholen", leer: !nFehler && !nTyp,
      text: nFehler || nTyp ? [nFehler ? `${nFehler} Karten (oft falsch und ${NUSS_ICON} harte Nüsse)` : "", nTyp ? `${nTyp} Aufgaben zu typischen Fehlern` : ""].filter(Boolean).join(" + ") : "keine Fehler offen – sehr gut!" },
    { id: "entdecken", sym: "✨", name: "Neues entdecken", leer: !nNeu, extra: !nNeu && !neueHeuteUebrig() && heuteEntdeckenListe(EXTRA_NEUE).length > 0,
      text: nNeu ? `${nNeu} neue Karten zum Aufdecken – nichts zählt als Fehler${anzahlFaellig() > RUECKSTAU_HINWEIS ? ` · Hinweis: ${anzahlFaellig()} Wiederholungen sind fällig – lieber erst wiederholen?` : ""}`
        : !neueHeuteUebrig() && heuteEntdeckenListe(EXTRA_NEUE).length ? `Tagesziel erreicht (${S.einstellungen.neueProTag} neue) – antippen für ${EXTRA_NEUE} weitere` : neuQuellThemen().length ? "in den angehakten Themen gibt es keine neuen Karten mehr – hake unter 📚 Themen weitere an" : "kein Thema angehakt – hake unter 📚 Themen die Themen an, aus denen neue Karten kommen" },
    { id: "gespraech", sym: "🗣️", name: "Frage & Antwort", text: `${heuteAnzahl("fragen")} Fragen frei beantworten` }
  ].map((s) => (aus[s.id] ? { ...s, leer: true, text: "ausgeschaltet (⚙️ Einstellungen)" } : s));
}
let letzterKontext = null;
function schrittFertig() { // am Ende einer Übung aufrufen; true = kam aus "Heute üben"
  let kam = false;
  if (heuteAktiv) {
    const st = heuteStand();
    if (!st.erledigt.includes(heuteAktiv)) st.erledigt.push(heuteAktiv);
    letzterKontext = "heute"; heuteAktiv = null; kam = true;
  }
  if (kam) speichern();
  return kam;
}
function heuteWeiterKnopf() {
  const offen = heuteSchritte().filter((s) => !s.leer && !heuteStand().erledigt.includes(s.id)).length;
  return `<div class="reihe"><button class="btn voll" data-heute-weiter="1">${offen ? "▶ Weiter mit „Heute üben“" : "🎉 Zu „Heute üben“ – alles geschafft!"}</button></div>`;
}
// Zurück zur Seite "Heute üben" springen (statt sie neu anzuhängen), damit "Zurück" danach sauber zur Startseite führt
let heuteTiefe = null;
function zurueckZuHeute() {
  const schritte = heuteTiefe === null ? 0 : heuteTiefe - tiefeJetzt();
  if (schritte < 0) history.go(schritte); else geheZu("heute");
}
// Optionen bei „Heute üben“ (eingeklappt) – kurze Zusammenfassung in der Überschrift
let heuteOptionenOffen = false;
const heuteOptionenText = () => `${{ schreiben: "✍️ Schreiben", sprechen: "🎤 Sprechen", beides: "Schreiben + Sprechen" }[S.einstellungen.wdhArt || "beides"]} · ${nurHoeren() ? "🎧 Hören" : "👁️ Lesen"} · Anzahl je Schritt`;
function heuteMenue() {
  setzeKopf("Heute üben", "start");
  heuteAktiv = null;
  heuteTiefe = tiefeJetzt();
  const st = heuteStand(), schritte = heuteSchritte();
  const offen = schritte.filter((s) => !s.leer && !st.erledigt.includes(s.id));
  const fertig = schritte.length - offen.length;
  zeige(`
    ${offen.length
      ? `<button class="btn voll" id="heuteLos" style="margin-top:14px;min-height:64px;font-size:20px">▶ ${fertig ? "Weiter" : "Los geht's"}: ${offen[0].name}</button>`
      : `<div class="meldung gut" style="margin-top:14px">🎉 <b>Bravissimo!</b> Für heute ist alles geschafft. Du kannst natürlich trotzdem weiter üben.</div>`}
    <div class="fortschritt"><span>${fertig} / ${schritte.length}</span><div class="balken"><i style="width:${(100 * fertig) / schritte.length}%"></i></div></div>
    <div class="liste">${schritte.map((s, i) => {
      const erledigt = st.erledigt.includes(s.id) || s.leer;
      return `<button class="zeile${erledigt ? " aktiv" : ""}" data-hschritt="${s.id}"><span class="sym">${s.sym}</span><span class="mitte">${i + 1}. ${s.name}<small>${esc(s.text)}</small></span><span class="haken haken-gross" data-hhaken="${s.id}" role="checkbox" aria-checked="${erledigt}" title="Abhaken">${erledigt ? "✓" : ""}</span></button>`;
    }).join("")}</div>
    ${heuteAnzahl("thema") ? `<button class="zeile" data-gehe="themen" style="margin-top:14px;width:100%"><span class="sym">🧭</span><span class="mitte">Thema üben – zusätzlich, frei wählbar<small>Themen: Zahlen, Uhrzeit, Familie, Essen …</small></span><span class="pfeil">›</span></button>` : ""}
    <details class="optionen"${heuteOptionenOffen ? " open" : ""}><summary>⚙️ Optionen: ${heuteOptionenText()}</summary>
    <div class="leise" style="margin:-4px 0 4px">Beim Wiederholen antworte ich mit:</div>
    ${umschalter("wdhArt", S.einstellungen.wdhArt || "beides", [["schreiben", "✍️ Schreiben"], ["sprechen", "🎤 Sprechen"], ["beides", "Beides"]])}
    ${nurHoerenSchalter()}
    <button class="btn zweit voll" data-gehe="einstellungen/heute" style="margin-top:10px">⚙️ Anzahl der Karten je Schritt einstellen</button>    </details>`);
  const los = document.getElementById("heuteLos");
  if (los) los.onclick = () => heuteStarten(offen[0].id);
  $app.querySelectorAll("#wdhArt button").forEach((b) => (b.onclick = () => { S.einstellungen.wdhArt = b.dataset.w; heuteOptionenOffen = true; speichern(); ohneSprung(heuteMenue); }));
  const opt = $app.querySelector("details.optionen"); if (opt) opt.ontoggle = () => (heuteOptionenOffen = opt.open);
  nurHoerenVerdrahten(() => { heuteOptionenOffen = true; heuteMenue(); });
  // Zeile antippen = diesen Schritt direkt starten; Kästchen antippen = von Hand abhaken / Haken wegnehmen
  $app.querySelectorAll("[data-hschritt]").forEach((b) => (b.onclick = () => {
    const s = schritte.find((x) => x.id === b.dataset.hschritt);
    if (s.leer && !s.extra) return toast(`${s.name}: ${s.text}.`, 3000);
    heuteStarten(s.id);
  }));
  $app.querySelectorAll("[data-hhaken]").forEach((h) => (h.onclick = (ev) => {
    ev.stopPropagation();
    const id = h.dataset.hhaken, s = schritte.find((x) => x.id === id);
    if (s.leer) return toast(`${s.name}: ${s.text} – gilt automatisch als erledigt.`, 3000);
    st.erledigt = st.erledigt.includes(id) ? st.erledigt.filter((x) => x !== id) : st.erledigt.concat(id);
    speichern(); ohneSprung(heuteMenue);
  }));
}
function heuteStarten(id) {
  heuteAktiv = id;
  const karten = (liste, extra) => kartenRunde(liste, { zurueck: "heute", ...extra });
  if (id === "wiederholen") {
    const liste = heuteWiederholenListe();
    if (!liste.length) { heuteAktiv = null; return heuteMenue(); }
    return karten(liste, { wdhRunde: true });
  }
  if (id === "fehler") {
    const liste = heuteFehlerKarten(), typ = () => {
      const aufgaben = heuteTypfehlerAufgaben();
      if (!aufgaben.length) return false;
      quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "heute", titel: "Typische Fehler", nochmal: "heute" }); return true;
    };
    if (!liste.length) { if (typ()) return; heuteAktiv = null; return heuteMenue(); }
    // erst die Karten, danach (falls vorhanden) die Aufgaben zu den typischen Fehlern
    return karten(liste, { danach: fehlerMusterListe().length ? () => { if (!typ()) { schrittFertig(); zurueckZuHeute(); } } : null });
  }
  if (id === "entdecken") {
    const n = neueAnzahlFragen(); if (!n) { heuteAktiv = null; return heuteMenue(); }
    const liste = heuteEntdeckenListe(n, 4); // mehr Kandidaten als nötig: „Sitzt“ und „Aussortieren“ zählen nicht zu den neuen Karten
    if (!liste.length) { heuteAktiv = null; return heuteMenue(); }
    return karten(liste, { entdecken: true, limit: n, neuKeys: new Set(liste.map((x) => schluessel(x.k.id, x.r))) });
  }
  if (id === "gespraech") {
    return gespraechStart(gZiehen(ALLE_FRAGEN, (q) => q.key, heuteAnzahl("fragen")));
  }
}

