// ---------- Kleine Bausteine für Bildschirme ----------
function setzeKopf(titel, zurueck) {
  document.getElementById("titel").textContent = titel;
  postSymbol(); // 💬 oben: neue Nachrichten von Claude
  const b = document.getElementById("zurueck");
  b.hidden = !zurueck;
  // Gibt es in der App eine Seite davor, dorthin zurück; sonst (z. B. direkt geöffnet) zur übergeordneten Seite
  b.onclick = () => (tiefeJetzt() > 0 ? history.back() : ersetzeDurch(zurueck));
}
// Jede Seite merkt sich ihre "Tiefe" im Verlauf – so kann man gezielt mehrere Schritte zurückspringen.
const tiefeJetzt = () => (history.state && typeof history.state.tiefe === "number" ? history.state.tiefe : 0);
function geheZu(ziel) {
  if (location.hash === "#" + ziel) return route();
  history.replaceState({ ...(history.state || {}), scroll: window.scrollY }, "", location.href); // Stelle merken – „Zurück“ springt wieder hierhin
  history.pushState({ tiefe: tiefeJetzt() + 1 }, "", "#" + ziel);
  route();
}
function ersetzeDurch(ziel) { history.replaceState({ tiefe: tiefeJetzt() }, "", "#" + ziel); route(); }
// Eine schon beendete Übung ist ein "toter" Eintrag im Verlauf (man kommt nur mit Zurück dorthin).
// Statt nach vorne ins Menü zu springen (dann wirkt Zurück wie kaputt), einfach noch einen Schritt weiter zurückgehen.
function abgelaufen(eltern) {
  const hier = location.hash;
  history.back();
  setTimeout(() => { if (location.hash === hier) ersetzeDurch(eltern); }, 350); // falls es kein "davor" gibt
}
// Neue Seite → nach oben. Beim Auswählen/Umschalten auf derselben Seite (ohneSprung) bleibt die Seite stehen.
let scrollBehalten = false;
function zeige(html) { const y = window.scrollY; $app.innerHTML = html; akzentLeisten(); window.scrollTo(0, scrollBehalten ? y : 0); }
// Unter jedem italienischen Eingabefeld: à è é ì ò ù zum Antippen (nicht jede Handy-Tastatur hat Akzente)
const AKZENTE = ["à", "è", "é", "ì", "ò", "ù", "c'è"];
function akzentLeisten() {
  // Felder in derselben Zeile (z. B. „falsch“ / „richtig“) teilen sich eine Leiste – sie schreibt ins zuletzt benutzte Feld
  const gruppen = new Map();
  $app.querySelectorAll('input[lang="it"], textarea[lang="it"]').forEach((feld) => {
    const ort = feld.closest(".reihe") || feld;
    if (!gruppen.has(ort)) gruppen.set(ort, []);
    gruppen.get(ort).push(feld);
  });
  gruppen.forEach((felder, ort) => {
    let aktiv = felder[0];
    felder.forEach((f) => ["focus", "click", "input"].forEach((ev) => f.addEventListener(ev, () => (aktiv = f))));
    // Manche Handy-Tastaturen geben beim langen Drücken auf i ein „>“ aus – das wird sofort zu ì
    felder.forEach((f) => f.addEventListener("input", () => {
      if (!f.value.includes(">")) return;
      const pos = f.selectionStart; f.value = f.value.replace(/>/g, "ì"); try { f.setSelectionRange(pos, pos); } catch (e) {}
    }));
    const leiste = document.createElement("div");
    leiste.className = "akzente";
    leiste.innerHTML = AKZENTE.map((a) => `<button type="button" data-akzent="${a}" tabindex="-1">${a}</button>`).join("");
    // pointerdown statt click: so bleibt das Feld fokussiert und die Tastatur offen
    leiste.addEventListener("pointerdown", (e) => {
      const b = e.target.closest("[data-akzent]"), feld = felder.includes(document.activeElement) ? document.activeElement : aktiv; if (!b || feld.disabled) return;
      e.preventDefault();
      const a = b.dataset.akzent, s = feld.selectionStart ?? feld.value.length, ende = feld.selectionEnd ?? s;
      feld.value = feld.value.slice(0, s) + a + feld.value.slice(ende);
      feld.focus(); feld.setSelectionRange(s + a.length, s + a.length);
      feld.dispatchEvent(new Event("input", { bubbles: true }));
    });
    ort.insertAdjacentElement("afterend", leiste);
  });
}
function ohneSprung(fn) { scrollBehalten = true; try { fn(); } finally { scrollBehalten = false; } }
// 🙈 Nur hören: italienische Sätze erst einmal nur vorlesen, Text auf Wunsch einblenden (👁️ Karten, Sprechen)
const nurHoeren = () => !!S.einstellungen.nurHoeren;
const nurHoerenSchalter = () => `<div class="leise" style="margin:8px 0 4px">Verstehen üben mit:</div>${umschalter("nurHoerenWahl", nurHoeren() ? "an" : "aus", [["aus", "👁️ Lesen"], ["an", "🎧 Nur hören"]])}`;
function nurHoerenVerdrahten(neu) {
  $app.querySelectorAll("#nurHoerenWahl button").forEach((b) => (b.onclick = () => { S.einstellungen.nurHoeren = b.dataset.w === "an"; speichern(); ohneSprung(neu); }));
}
const lautBtn = (text, klein) => `<button class="lautsprecher${klein ? " klein" : ""}" data-sprich="${esc(text)}" aria-label="Vorlesen">🔊</button>`;
const langsamBtn = (text) => `<button class="lautsprecher" data-sprich="${esc(text)}" data-langsam="1" aria-label="Langsam vorlesen">🐢</button>`;
$app.addEventListener("click", (e) => {
  const b = e.target.closest("[data-sprich]");
  if (b) { e.stopPropagation(); sprich(b.dataset.sprich, b.dataset.langsam === "1"); }
  // Kachel eines Wortes / einer Phrase antippen (nicht den Lautsprecher) → Detailseite
  const kw = e.target.closest("[data-wort]");
  // Kastanie antippen: Karte zu den harten Nüssen legen oder wieder herausnehmen
  const nb = e.target.closest("[data-nuss]");
  if (nb) { e.stopPropagation(); nussUmschalten(nb.dataset.nuss); }
  // 📊 Zur Fehleranalyse: Fehler von Hand aufnehmen (nochmal antippen = wieder heraus)
  const fl = e.target.closest("[data-flog]");
  if (fl) {
    e.stopPropagation();
    const key = fl.dataset.flog, an = !fehlerGespeichert(key);
    fehlerAufnehmen(key, an);
    if (location.hash === "#fehleranalyse") return ohneSprung(route);
    if (fl.classList.contains("al-btn")) fl.innerHTML = `📊<small>${an ? "✓ In der Analyse" : "Fehleranalyse"}</small>`; else fl.textContent = an ? "✓ In der Fehleranalyse" : "📊 Zur Fehleranalyse";
    fl.classList.toggle("an", an);
    toast(an ? "📊 In die Fehleranalyse aufgenommen." : "Aus der Fehleranalyse genommen.", 2000);
    return;
  }
  // 🗃️ Aussortieren: in einer laufenden Karteikarten-Runde fällt die Karte sofort heraus
  // 🗃️ je Lernstand auf der Kartenseite an/aus
  const atg = e.target.closest("[data-austoggle]");
  if (atg) {
    e.stopPropagation();
    const [id, r] = atg.dataset.austoggle.split("|");
    if (istAussortiert(id, r)) wiederAufnehmen(id, r); else aussortierenSetzen(id, true, r);
    ohneSprung(route);
    return;
  }
  const ptg = e.target.closest("[data-pausetoggle]"); // ⏸️ je Lernstand auf der Kartenseite an/aus
  if (ptg) {
    e.stopPropagation();
    const [id, r] = ptg.dataset.pausetoggle.split("|");
    if (istPausiert(id, r)) wiederAufnehmen(id, r); else pausierenSetzen(id, r);
    ohneSprung(route);
    return;
  }
  const ab = e.target.closest("[data-aussort],[data-pause]");
  if (ab) {
    e.stopPropagation();
    const istPause = ab.dataset.pause !== undefined;
    const [id, nurR] = (istPause ? ab.dataset.pause : ab.dataset.aussort).split("|"); // nurR: nur dieser Lernstand
    if (istPause ? istPausiert(id, nurR) : istAussortiert(id, nurR)) { wiederAufnehmen(id, nurR); neuZeichnen(); return; } // weggeklickt → bleibt
    if (istPause) pausierenSetzen(id, nurR); else aussortierenSetzen(id, true, nurR);
    weiterNachSchalter(); // angeklickt → weiter (die Karte bleibt in der Runde und über „‹ Zurück“ erreichbar)
    return;
  }
  // ➕ Vorschlag von Claude als Karte übernehmen
  const nk = e.target.closest("[data-neukarte]");
  if (e.target.closest("#startPost")) document.getElementById("post").click();
  // 🏆 im Mini-Lernstand: „kann ich“ für diese Richtung
  // ✓ sitzt / 🗃️ aussortieren in den Übersichtslisten (Grammatik: Schlüssel mit ||| getrennt · Karten: Kennung)
  const na = e.target.closest("#nurausw [data-w]");
  if (na) { S.einstellungen.nurAuswaehlen = na.dataset.w === "ja"; speichern(); ohneSprung(route); return; }
  const nt = e.target.closest("[data-neuthema]"); // Häkchen auf der Themen-Seite: aus diesem Thema neue Karten bei „Neues entdecken“
  if (nt) { e.stopPropagation(); e.preventDefault(); const tid = nt.dataset.neuthema; neuThemaSetzen(tid, !neuThemaAn(tid)); ohneSprung(route); return; }
  const gs = e.target.closest("[data-gsitzt]"), ga = e.target.closest("[data-gaus]"), ks = e.target.closest("[data-ksitzt]");
  if (gs || ga || ks) {
    e.stopPropagation(); e.preventDefault();
    if (gs) gSitztUmschalten(gs.dataset.gsitzt.split("|||"));
    else if (ga) gAusUmschalten(ga.dataset.gaus.split("|||"));
    else karteSitztUmschalten(ks.dataset.ksitzt);
    ohneSprung(route);
    return;
  }
  const ms = e.target.closest("[data-sicher]");
  if (ms) {
    e.stopPropagation();
    const [id, r] = ms.dataset.sicher.split("|");
    // wie eine Checkbox: an = „kann ich“ (½ Jahr Pause), aus = vorheriger Lernstand zurück
    const key = schluessel(id, r);
    if (istSicher(id, r)) {
      const z = S.karten[key], vorher = z && z.vorSicher;
      S.karten[key] = vorher ? { ...vorher, zuletzt: Date.now() }
        : { ...fsrsBereit(z), intervall: Math.min(z.intervall, 20), S: Math.min(z.S, 20), faellig: Date.now(), sicher: undefined, zuletzt: Date.now() }; // ohne Sicherung: kommt gleich wieder dran
      delete S.karten[key].sicher;
      toast("Haken weg – die Karte wird wieder normal geübt.");
    } else {
      const alt = S.karten[key] ? JSON.parse(JSON.stringify(S.karten[key])) : null;
      bewerte(id, r, 4);
      if (alt) S.karten[key].vorSicher = alt; // zum Rückgängigmachen
      toast("✓ Sitzt – kommt erst in einem halben Jahr wieder.");
    }
    speichern();
    const box = ms.closest(".ministufen"); if (box) box.outerHTML = miniStandHtml(id); else ohneSprung(route); // Kartenseite neu zeichnen
    return;
  }
  if (nk) { e.stopPropagation(); eigeneKarteHinzufuegen(JSON.parse(nk.dataset.neukarte)); nk.outerHTML = `<span class="leise rm-dabei">✓ als Karte dabei</span>`; }
  if (kw && !b && !nb) geheZu("wort/" + kw.dataset.wort);
  const g = e.target.closest("[data-gehe]");
  if (g) geheZu(g.dataset.gehe);
  if (e.target.closest("[data-heute-weiter]")) zurueckZuHeute();
  const pb = e.target.closest("[data-pruefen]");
  // „War meine Antwort richtig?“: eigene Antwort mit der Frage an Claude schicken – Rückmeldung kommt ins Postfach
  if (pb) { e.stopPropagation(); wunschHinzufuegen(pb.dataset.pruefen, "War meine Antwort richtig?", pb.dataset.antwort); pb.outerHTML = `<span class="al-btn an">✓<small>Zur Prüfung geschickt</small></span>`; return; }
  const wb = e.target.closest("[data-wunsch]");
  // „Frage an Claude“: erst ein kleines Eingabefeld öffnen, dann senden
  if (wb) { e.stopPropagation(); wunschFormular(wb); }
  const ws = e.target.closest("[data-wsenden]");
  if (ws) {
    e.stopPropagation();
    const form = ws.closest(".wunschform"), text = form.querySelector("textarea").value.trim();
    wunschHinzufuegen(ws.dataset.wsenden, text);
    form.outerHTML = `<div class="leise" style="font-size:14px">✓ ${text ? "Frage" : "Erklärungs-Wunsch"} an Claude gesendet – die Antwort steht nach der nächsten Bearbeitung hier als 💡.</div>`;
  }
  const wa = e.target.closest("[data-wabbruch]");
  if (wa) { e.stopPropagation(); const f = wa.closest(".wunschform"); f.outerHTML = f.dataset.vorher; }
  // Ergebnis-Seiten: "Zurück" geht einen Schritt zurück, "Startseite" springt ganz an den Anfang – ohne neue Seiten anzuhängen
  const z = e.target.closest("[data-zurueck]");
  if (z) { if (tiefeJetzt() > 0) history.back(); else ersetzeDurch(z.dataset.zurueck); }
  if (e.target.closest("[data-heim]")) { const t = tiefeJetzt(); if (t > 0) history.go(-t); else ersetzeDurch("start"); }
});
const fortschrittsLeiste = (nr, gesamt) => `<div class="fortschritt"><span>${nr} / ${gesamt}</span><div class="balken"><i style="width:${(100 * (nr - 1)) / gesamt}%"></i></div></div>`;
function umschalter(id, wert, optionen) {
  return `<div class="umschalter" id="${id}">${optionen.map(([w, t]) => `<button data-w="${w}" class="${w === wert ? "an" : ""}">${t}</button>`).join("")}</div>`;
}

