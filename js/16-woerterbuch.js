// ---------- Wörterbuch: nur Wörter (keine Sätze), Verben mit ihren Formen ----------
// Alle Wörter stammen aus den Karten (Art W in data/karten.js).
const istEinzelwort = (e) => !/[.?!…]$/.test(e.it.trim()) && e.it.trim().split(/\s+/).length <= 4;
// Das Wörterbuch ist eine Ansicht: alle Karten, die ein Wort sind (wächst mit jeder neuen Karte von selbst), alphabetisch ohne Artikel
let WB_LISTE = null, WB_LISTE_N = -1;
function woerterbuchListe() {
  if (WB_LISTE && WB_LISTE_N === ALLE_KARTEN.length) return WB_LISTE;
  const gesehen = new Set(), aus = [];
  ALLE_KARTEN.filter(istWortKarte).forEach((e) => { const t = e.it.toLowerCase().trim(); if (gesehen.has(t)) return; gesehen.add(t); aus.push(e); });
  const ohneArt = (s) => s.replace(/^(il |lo |la |i |gli |le |l')/i, "");
  WB_LISTE = aus.sort((a, b) => ohneArt(a.it).localeCompare(ohneArt(b.it), "it")); WB_LISTE_N = ALLE_KARTEN.length;
  return WB_LISTE;
}
// Ist der Eintrag ein Verb? Grundform auf -are/-ere/-ire (oder -arsi …) und deutsch klein geschrieben (Hauptwörter sind groß)
const VERB_RE = /^[a-zàèéìòù]+(are|ere|ire|rre|arsi|ersi|irsi)$/;
function verbFormen(e) {
  const it = e.it.trim().toLowerCase();
  if (!VERB_RE.test(it) || !/^(sich )?[a-zäöüß]/.test(e.de.trim())) return null;
  if ((window.VERBEN_FORMEN_EXTRA || {})[it]) return { formen: VERBEN_FORMEN_EXTRA[it], unreg: true };
  const refl = /si$/.test(it), inf = refl ? it.slice(0, -2) + "e" : it;
  const v = ALLE_VERBEN.find((x) => x.inf === inf) || { inf };
  if (/rre$/.test(inf) && !VERBEN_UNREGELMAESSIG[inf]) return null; // tradurre & Co. – nicht automatisch
  const f = konjugiere(v);
  return { formen: refl ? f.map((x, i) => ["mi", "ti", "si", "ci", "vi", "si"][i] + " " + x) : f, unreg: !!VERBEN_UNREGELMAESSIG[inf] };
}
let letzteSuche = "";
function kachelHtml(e, gesucht) {
  const vf = gesucht ? verbFormen(e) : null;
  const form = vf ? vf.formen.findIndex((f) => normWort(f.split(" ").pop()) === gesucht) : -1;
  return `<div class="eintrag kachel-wort" data-wort="${encodeURIComponent(e.id)}" role="button" tabindex="0">${lautBtn(e.it, true)}
    <div class="mitte"><div class="it">${esc(e.it)}</div><div class="de">${esc(e.de)}</div>
      ${form >= 0 ? `<div class="ministand">Form: <b>${esc(vf.formen[form])}</b> (${PERSONEN[form]})</div>` : ""}</div><span class="pfeil">›</span></div>`;
}
const wbEintragHtml = kachelHtml;
// Kleiner Lernstand für die Kartenliste einer Kategorie: 👁️/🗣️/✍️ übereinander (nur Anzeige – eingestellt wird auf der Kartenseite)
function miniStandHtml(id) {
  const zeile = (r, sym) => {
    const z = zustand(id, r), sicher = istSicher(id, r);
    const st = stufeVon(z), n = Math.min(3, st);
    const punkte = pausAn(id + "|" + r) ? `<span class="leise" title="pausiert">⏸️</span>` : ausAn(id + "|" + r) ? `<span class="leise" title="für diesen Lernstand aussortiert">🗃️</span>` : sicher ? `<b class="ms-fest">sitzt</b>` : !z ? `<span class="leise">neu</span>` : `<span title="${STUFEN_NAMEN[st]}">${"●".repeat(n)}<span class="ms-leer">${"○".repeat(3 - n)}</span></span>`;
    return `<div class="ms-zeile">${sym} ${punkte}</div>`;
  };
  if (istAussortiert(id)) return `<div class="ministufen"><span class="aussortiert-hinweis">🗃️ aussortiert</span></div>`;
  if (istPausiert(id)) return `<div class="ministufen"><span class="aussortiert-hinweis">⏸️ pausiert</span></div>`;
  return `<div class="ministufen">${zeile("it-de", "👁️")}${sprechenMoeglich(id) ? zeile("de-it", "🗣️") : ""}${schreibenMoeglich(id) ? zeile("de-it-s", "✍️") : ""}${zustand(id, "it-de-h") ? zeile("it-de-h", "🎧") : ""}</div>`;
}
const kachelMitStand = (e) => kachelHtml(e).replace('<span class="pfeil">›</span>', miniStandHtml(e.id));
// Sortierung nach Lernstand: schwach gelernte oben, gemeisterte (🏆) unten; bei Gleichstand die mit mehr Fehlern zuerst
function standWert(id) {
  return RICHTUNGEN.reduce((s, r) => {
    const z = zustand(id, r);
    if (istAussortiert(id)) return s + 100; // aussortierte ganz unten
    if (istSicher(id, r)) return s + 5;
    return s + (z ? stufeVon(z) : 0);
  }, 0);
}
const fehlerZahl = (id) => RICHTUNGEN.reduce((s, r) => s + ((zustand(id, r) || {}).falsch || 0), 0);
const nachLernstand = (liste) => liste.slice().sort((a, b) => standWert(a.id) - standWert(b.id) || fehlerZahl(b.id) - fehlerZahl(a.id));
// Eine Zeile je Lernstand der Karte: Name + die drei Schalter (wie in den Lernkarten): Sitzt · Aussortiert · Pausiert
function lernstandZeile(id, r) {
  const name = { "it-de": "👁️ lesen", "de-it": "🗣️ sprechen", "de-it-s": "✍️ schreiben", "it-de-h": "🎧 hören" }[r], k = `${esc(id)}|${r}`;
  return `<tr><td>${name}</td><td><div class="al-paar">${sitztSchalter(istSicher(id, r), `data-sicher="${k}"`)}${schalter(istAussortiert(id, r), "🗃️", "Aussortiert", `data-austoggle="${k}"`, "b-aussort")}${schalter(istPausiert(id, r), "⏸️", "Pausiert", `data-pausetoggle="${k}"`, "b-pause")}</div></td></tr>`;
}
// Liste der aussortierten Karten – antippen öffnet die Karte, dort „↩️ Wieder aufnehmen“
// Aussortierte Grammatik-Aufgaben (Verbformen, Zahlen, Artikel …): keine Karten, nur Kennungen wie „verb:avere:0“ ohne „|“
const aussortierteGrammatik = () => Object.keys(S.aussortiert || {}).filter((k) => ausAn(k) && !k.includes("|") && !KARTE_NACH_ID[k]).map((k) => grammatikZiel(k)).filter(Boolean);
// Aussortiert / Pausiert: zwei Zeilen (Themen-Seite ganz oben, im Kartenmenü am Ende)
const aussortiertZeileHtml = () => { const n = aussortierteEintraege().length + aussortierteGrammatik().length; return `<button class="zeile" data-gehe="aussortiert"><span class="sym">🗃️</span><span class="mitte">Aussortiert<small>${n ? n + (n === 1 ? " Eintrag" : " Einträge") + ", die du nicht mehr lernen musst – ansehen oder zurückholen" : "aktuell keine"}</small></span><span class="pfeil">›</span></button>`; };
const pausiertZeileHtml = () => { const n = pausierteEintraege().length + pausierteGrammatik().length; return `<button class="zeile" data-gehe="pausiert"><span class="sym">⏸️</span><span class="mitte">Pausiert<small>${n ? n + (n === 1 ? " Eintrag" : " Einträge") + ", die nach 2–4 Wochen von selbst wieder dran kommen" : "aktuell keine"}</small></span><span class="pfeil">›</span></button>`; };
const pausierteGrammatik = () => Object.keys(S.aussortiert || {}).filter((k) => pausAn(k) && !k.includes("|") && !KARTE_NACH_ID[k]).map((k) => grammatikZiel(k)).filter(Boolean);
function pausiertSeite() {
  setzeKopf("⏸️ Pausiert", "themen");
  const liste = pausierteEintraege(), gl = pausierteGrammatik();
  const wann = (bis) => new Date(bis).toLocaleDateString("de-DE", { day: "numeric", month: "numeric" });
  zeige(`<p>Diese Karten ruhen gerade und kommen nach 2 bis 4 Wochen von selbst wieder dran. Sie zählen weiter zum A1-Ziel, aber nicht als gekonnt. Antippen öffnet die Karte; dort beendest du die Pause mit „↩️ Pause beenden“.</p>
    <div class="liste">${liste.length ? liste.map((x) => kachelHtml(KARTE_NACH_ID[x.id]).replace(`<span class="pfeil">›</span>`, `<span class="leise" style="white-space:nowrap">${x.r ? RICHTUNG_SYM[x.r] + " " : ""}⏸️ ab ${wann(x.bis)}.</span>`)).join("") : gl.length ? "" : `<p class="leise">Noch nichts pausiert. Pausieren geht bei jeder Karte und Übung mit dem Knopf „Pausiert“.</p>`}</div>
    ${gl.length ? `<h2>Pausierte Übungen (Grammatik)</h2><div class="liste">${gl.map((g) => `<div class="eintrag"><div class="mitte"><div class="it">${esc(g.it)}</div><div class="de">${esc(g.de || "")}</div></div><button class="btn zweit" data-gpwieder="${esc(g.id)}">↩️ Pause beenden</button></div>`).join("")}</div>` : ""}`);
  $app.querySelectorAll("[data-gpwieder]").forEach((b) => (b.onclick = () => { S.aussortiert[b.dataset.gpwieder] = { aus: false, zuletzt: Date.now() }; speichern(); ohneSprung(pausiertSeite); }));
}
function aussortiertSeite() {
  setzeKopf("🗃️ Aussortierte Karten", "themen");
  const liste = aussortierteEintraege(), gl = aussortierteGrammatik();
  zeige(`<p>Diese Karten musst du nicht mehr lernen – ganz oder nur für einen Lernstand (z. B. nur 🎧 hören). Dort kommen sie nicht mehr dran. Antippen öffnet die Karte; dort kannst du sie mit „↩️ Wieder aufnehmen“ zurückholen.</p>
    <div class="liste">${liste.length ? liste.map((x) => kachelHtml(KARTE_NACH_ID[x.id]).replace(`<span class="pfeil">›</span>`, `<span class="leise" style="white-space:nowrap">${x.r ? RICHTUNG_SYM[x.r] + " nur " + RICHTUNG_KURZ[x.r] : "🗃️ ganz"}</span>`)).join("") : gl.length ? "" : `<p class="leise">Noch keine Karte aussortiert. Aussortieren geht bei jeder Karte (🗃️ oben links auf der Karteikarte oder auf der Seite der Karte).</p>`}</div>
    ${gl.length ? `<h2>Aussortierte Übungen (Grammatik)</h2><p class="leise">Verbformen, Zahlen und ähnliche Aufgaben – sie kommen in den Übungen nicht mehr dran.</p>
    <div class="liste">${gl.map((g) => `<div class="eintrag"><div class="mitte"><div class="it">${esc(g.it)}</div><div class="de">${esc(g.de || "")}</div></div><button class="btn zweit" data-gwieder="${esc(g.id)}">↩️ Wieder aufnehmen</button></div>`).join("")}</div>` : ""}`);
  $app.querySelectorAll("[data-gwieder]").forEach((b) => (b.onclick = () => {
    S.aussortiert[b.dataset.gwieder] = { aus: false, zuletzt: Date.now() }; speichern();
    toast("Wieder aufgenommen – die Übung kommt wieder dran."); ohneSprung(aussortiertSeite);
  }));
}
function wortSeite(arg) {
  const id = decodeURIComponent(arg || ""), e = KARTE_NACH_ID[id];
  if (!e) return geheZu("nachschlagen");
  const gruppe = KARTE_NACH_ID[id] ? themaVonKarte(e) : null, istKarte = !!KARTE_NACH_ID[id], istWortEintrag = istKarte ? istWortKarte(e) : istEinzelwort(e);
  setzeKopf(istWortEintrag ? "Wort" : "Phrase", istWortEintrag ? "nachschlagen" : "phrasenbuch");
  const vf = verbFormen(e), gesucht = letzteSuche;
  const tabelle = vf ? `<h2>Formen (Gegenwart)${vf.unreg ? " · unregelmäßig" : ""}</h2>
    <table class="tab vformen-tab">${vf.formen.map((f, i) => `<tr${normWort(f.split(" ").pop()) === gesucht ? ' class="treffer"' : ""}><td class="leise">${PERSONEN[i]}</td><td><b>${esc(f)}</b></td><td class="leise">${PERSONEN_DE[i]}</td><td>${lautBtn(f, true)}</td></tr>`).join("")}</table>` : "";
  zeige(`
    <div class="karte" style="text-align:center">
      ${nussBtn(e.id)}
      <div class="wort">${esc(e.it)}</div>
      <div class="mitte-zentriert" style="flex-direction:row;justify-content:center">${lautBtn(e.it)}${langsamBtn(e.it)}</div>
      <div class="loesung" style="font-size:22px">${esc(e.de)}</div>
      ${gruppe ? `<div class="leise" style="margin-top:6px">${gruppe.sym || ""} ${esc(gruppe.name)}</div>` : ""}
      ${hinweisHtml(e)}
    </div>
    ${tabelle}
    <h2>Lernstand</h2>
    ${istKarte ? `<table class="tab lernstand-tab">${lernstandZeile(id, "it-de")}${sprechenMoeglich(id) ? lernstandZeile(id, "de-it") : ""}${schreibenMoeglich(id) ? lernstandZeile(id, "de-it-s") : ""}${lernstandZeile(id, "it-de-h")}</table>${langerSatz(KARTE_NACH_ID[id]) ? `<p class="leise">🗣️ Sprechen und ✍️ Schreiben entfallen: Der Satz ist länger als ${maxAktivWoerter()} Wörter – er kommt nur zum Lesen und Hören dran (einstellbar unter ⚙️). Dein bisheriger Lernstand bleibt gespeichert.</p>` : sprechenMoeglich(id) ? "" : `<p class="leise">🗣️ Sprechen entfällt bei so kurzen Wörtern – das Handy erkennt sie allein kaum.</p>`}
      ${RICHTUNGEN.every((r) => istNeu(id, r)) ? `<button class="btn voll" id="wLernen" style="margin-top:10px">➕ Zum Lernen hinzufügen</button><p class="leise">Kommt dann beim „Wiederholen“ in „Heute üben“ dran.</p>` : `<p class="leise" style="margin:8px 0 0">✓ Ist schon in deinem Lernplan – kommt beim Wiederholen dran, wenn sie fällig ist.</p>`}
      <button class="btn zweit voll" id="wUeben" style="margin-top:10px">🗂️ Diese Karte jetzt üben</button>
      ${istPausiert(id) ? `<p class="meldung info" style="margin-top:10px">⏸️ Diese Karte ist pausiert und kommt am ${new Date(S.aussortiert[id].bis).toLocaleDateString("de-DE", { day: "numeric", month: "numeric" })}. oder später von selbst wieder.</p><button class="btn voll" id="wPause">↩️ Pause beenden</button>` : istAussortiert(id) ? "" : `<button class="btn zweit voll" id="wPause" style="margin-top:10px">⏸️ Pausieren (kommt in 2–4 Wochen wieder)</button>`}
      ${istAussortiert(id) ? `<p class="meldung info" style="margin-top:10px">🗃️ Diese Karte ist aussortiert und kommt nicht mehr dran.</p><button class="btn voll" id="wAussort">↩️ Wieder aufnehmen</button>` : `<button class="btn zweit voll" id="wAussort" style="margin-top:10px">🗃️ Ganz aussortieren (alle Lernstände)</button><p class="leise">Nur einen Lernstand aussortieren: oben in der Tabelle beim jeweiligen Lernstand.</p>`}`
      : `<p class="leise">Für diesen Eintrag gibt es keine eigene Karteikarte.</p>`}`);
  const wp = document.getElementById("wPause");
  if (wp) wp.onclick = () => { if (istPausiert(id)) wiederAufnehmen(id); else pausierenSetzen(id); ohneSprung(() => wortSeite(arg)); };
  const wa = document.getElementById("wAussort");
  if (wa) wa.onclick = () => { aussortierenSetzen(id, !istAussortiert(id)); ohneSprung(() => wortSeite(arg)); };
  const wl = document.getElementById("wLernen");
  if (wl) wl.onclick = () => { karteEinplanen(id); speichern(); toast("➕ Aufgenommen – die Karte kommt beim Wiederholen dran."); ohneSprung(() => wortSeite(arg)); };
  const u = document.getElementById("wUeben");
  if (u) u.onclick = () => {
    const liste = richtungenFuerKarte(e, richtungenFuer(S.einstellungen.richtung)).map((r) => ({ k: e, r }));
    kartenRunde(liste, { neuKeys: new Set(liste.filter((x) => istNeu(e.id, x.r)).map((x) => schluessel(e.id, x.r))), zurueck: "wort/" + arg });
  };
}
function nachschlagen() {
  setzeKopf("Wörterbuch", "start");
  zeige(`<input type="search" id="suche" placeholder="Italienisch oder Deutsch suchen …" autocomplete="off">${themaWahlHtml("wbThema", nachschlagen.thema)}<div class="liste" id="treffer"></div>`);
  const feld = document.getElementById("suche"), aus = document.getElementById("treffer");
  feld.value = nachschlagen.text || ""; // Suchtext bleibt erhalten, wenn man von einem Wort zurückkommt
  const n = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const zeichnen = () => {
    const q = n(feld.value.trim());
    nachschlagen.text = feld.value; letzteSuche = normWort(q);
    const liste = woerterbuchListe().filter((e) => !nachschlagen.thema || (themaVonKarte(e) || {}).id === nachschlagen.thema);
    if (!q) {
      // ohne Suchtext: alle Wörter alphabetisch (ohne Artikel sortiert), mit Buchstaben-Überschriften und Sprungleiste
      const buchstabe = (e) => n(e.it.replace(/^(il |lo |la |i |gli |le |l')/i, "")).charAt(0).toUpperCase();
      const gruppen = [];
      liste.forEach((e) => { const b = buchstabe(e); if (!gruppen.length || gruppen[gruppen.length - 1].b !== b) gruppen.push({ b, eintraege: [] }); gruppen[gruppen.length - 1].eintraege.push(e); });
      aus.innerHTML = `<p class="leise">${liste.length} Wörter, alphabetisch. Oben eintippen zum Filtern, rechts oben nach Thema. Bei Verben siehst du unter „Formen“ alle Formen – und du findest ein Verb auch über eine Form (z. B. „consiglia“ → consigliare). Ganze Sätze stehen im 💬 Phrasenbuch.</p>
        <div class="abc">${gruppen.map((g) => `<button data-abc="${g.b}">${g.b}</button>`).join("")}</div>
        ${gruppen.map((g) => `<h2 class="abc-kopf" id="wb-${g.b}">${g.b}</h2>${g.eintraege.map((e) => wbEintragHtml(e)).join("")}`).join("")}`;
      aus.querySelectorAll("[data-abc]").forEach((b) => (b.onclick = () => document.getElementById("wb-" + b.dataset.abc).scrollIntoView({ behavior: "smooth" })));
      return;
    }
    // Treffer: im Wort, in der Übersetzung oder in einer Verbform; genaue Treffer zuerst
    const treffer = [];
    liste.forEach((e) => {
      const it = n(e.it), de = n(e.de), vf = verbFormen(e), formen = vf ? vf.formen.map((f) => n(f.split(" ").pop())) : [];
      let rang = -1;
      if (it === q || it.replace(/^(il |lo |la |i |gli |le |l')/, "") === q || formen.includes(q)) rang = 0;
      else if (it.startsWith(q) || it.replace(/^(il |lo |la |i |gli |le |l')/, "").startsWith(q) || de.split(/[ ,/;()]+/).includes(q)) rang = 1;
      else if (it.includes(q) || de.includes(q) || formen.some((f) => f.startsWith(q))) rang = 2;
      if (rang >= 0) treffer.push({ e, rang });
    });
    treffer.sort((a, b) => a.rang - b.rang);
    aus.innerHTML = treffer.slice(0, 80).map((t) => wbEintragHtml(t.e, q)).join("") || `<p class="leise">Nichts gefunden. Steht es vielleicht in einem Satz? Schau im <a href="#phrasenbuch">💬 Phrasenbuch</a> – oder frag Claude bei einer Karte.</p>`;
  };
  feld.oninput = zeichnen;
  document.getElementById("wbThema").onchange = (ev) => { nachschlagen.thema = ev.target.value; zeichnen(); };
  zeichnen();
}

// ---------- Phrasenbuch: alle Phrasen und Sätze zum Nachschlagen (das Gegenstück zum Wörterbuch) ----------
let phrasenbuchSuche = "", phrasenbuchAnsicht = "az", phrasenbuchThema = "";
function phrasenbuchListe() {
  const gesehen = new Set(), aus = [];
  ALLE_KARTEN.forEach((k) => { const t = k.it.toLowerCase().trim(); if (gesehen.has(t) || istWortKarte(k)) return; gesehen.add(t); aus.push(k); }); // Wörter stehen im Wörterbuch
  return aus;
}
function phrasenbuchSeite() {
  setzeKopf("Phrasenbuch", "start");
  const alle = phrasenbuchListe();
  const n = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const ohneArt = (t) => n(t.replace(/^(il |lo |la |i |gli |le |l')/i, "").replace(/^[¿¡"„]+/, ""));
  const gruppeVon = (k) => (themaVonKarte(k) || { name: "Sonstiges" }).name;
  zeige(`<p class="leise">${alle.length} Phrasen und Sätze. Oben eintippen zum Suchen (Italienisch, Deutsch oder Thema) · 🔊 zum Anhören · antippen für Erklärung und Lernstand.</p>
    <input type="search" id="psuche" placeholder="Phrase suchen …" autocomplete="off">
    ${themaWahlHtml("pbThema", phrasenbuchThema)}
    ${umschalter("pbAnsicht", phrasenbuchAnsicht, [["az", "A–Z"], ["gruppen", "Nach Themen"]])}
    <div class="liste" id="ptreffer"></div>`);
  const feld = document.getElementById("psuche"), aus = document.getElementById("ptreffer");
  feld.value = phrasenbuchSuche;
  const zeichnen = () => {
    phrasenbuchSuche = feld.value; const q = n(feld.value.trim());
    const liste = alle.filter((k) => (!phrasenbuchThema || (themaVonKarte(k) || {}).id === phrasenbuchThema) && (!q || n(k.it).includes(q) || n(k.de).includes(q) || n(gruppeVon(k)).includes(q)));
    if (!liste.length) { aus.innerHTML = `<p class="leise">Nichts gefunden. Probier ein einzelnes Wort – oder schau im 🔎 Wörterbuch.</p>`; return; }
    if (phrasenbuchAnsicht === "gruppen") {
      const gruppen = [];
      liste.forEach((k) => { const name = gruppeVon(k); let g = gruppen.find((x) => x.name === name); if (!g) gruppen.push((g = { name, icon: (themaVonKarte(k) || {}).sym || "", eintraege: [] })); g.eintraege.push(k); });
      aus.innerHTML = gruppen.map((g) => `<h2 class="abc-kopf">${g.icon} ${esc(g.name)} <small class="leise">· ${g.eintraege.length}</small></h2>${g.eintraege.map((k) => kachelHtml(k)).join("")}`).join("");
    } else {
      const sortiert = liste.slice().sort((a, b) => ohneArt(a.it).localeCompare(ohneArt(b.it), "it"));
      const buchst = (k) => { const c = ohneArt(k.it).charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
      const gruppen = [];
      sortiert.forEach((k) => { const b = buchst(k); if (!gruppen.length || gruppen[gruppen.length - 1].b !== b) gruppen.push({ b, eintraege: [] }); gruppen[gruppen.length - 1].eintraege.push(k); });
      aus.innerHTML = `${q ? "" : `<div class="abc">${gruppen.map((g) => `<button data-abc="${g.b}">${g.b}</button>`).join("")}</div>`}
        ${gruppen.map((g) => `<h2 class="abc-kopf" id="pb-${g.b}">${g.b}</h2>${g.eintraege.map((k) => kachelHtml(k)).join("")}`).join("")}`;
      aus.querySelectorAll("[data-abc]").forEach((b) => (b.onclick = () => document.getElementById("pb-" + b.dataset.abc).scrollIntoView({ behavior: "smooth" })));
    }
  };
  document.getElementById("pbThema").onchange = (ev) => { phrasenbuchThema = ev.target.value; zeichnen(); };
  feld.oninput = zeichnen; zeichnen();
  $app.querySelectorAll("#pbAnsicht button").forEach((b) => (b.onclick = () => { phrasenbuchAnsicht = b.dataset.w; ohneSprung(phrasenbuchSeite); }));
}

const HEUTE_REGLER = [ // [Schlüssel, Name, Einheit, Höchstwert, Schrittweite]
  ["wdh", "🔁 Wiederholen", "Karten", 60, 5],
  ["fehler", "🎯 Fehler wiederholen", "Karten", 40, 5],
  ["nuesse", `${NUSS_ICON} davon harte Nüsse höchstens`, "Karten", 20, 1],
  ["typfehler", "🎯 Aufgaben zu typischen Fehlern", "Aufgaben", 20, 2],
  ["praep", "🎓 Präpositionen gemischt üben", "Aufgaben", 30, 2],
  ["fare", "🔨 fare & Co. gemischt üben", "Aufgaben", 30, 2],
  ["pron", "👤 Pronomen gemischt üben", "Aufgaben", 30, 2],
  ["fragen", "🗣️ Frage & Antwort", "Fragen", 15, 1],
  ["thema", "🧭 Thema üben (frei wählbar)", "Karten", 30, 2]
];
