// ---------- Phrasen ansehen ----------

// ---------- Hinweise 💡 zu einzelnen Karten und Wünsche nach Erklärungen ----------
// Hinweise stehen in data/hinweise.js. Fehlt einer, kann man ihn wünschen: Die App merkt sich das
// und schickt die Wünsche (mit GitHub-Schlüssel) in die Datei data/wuensche.json – Claude liest sie
// bei der nächsten Bearbeitung aus und trägt die Erklärungen ein.
const hinweisZu = (id) => (window.HINWEISE || {})[id];
// Typische Fehler haben eine eigene Kennung für Erklärungen – gleich für beide Richtungen: „fehler:a / di“
const fehlerId = (m) => "fehler:" + [m.falsch, m.richtig].sort().join(" / ");
// Wozu gehört eine Kennung? Karte, Wörterbuch-Eintrag oder typischer Fehler
// Grammatik-Aufgaben haben keine Karte: Satz bzw. Form und Übersetzung aus den Daten holen (für Frage, „War richtig?“ und harte Nüsse)
function grammatikZiel(key) {
  const m = String(key).match(/^(lk|vsatz|ce|verb|art|satz|zahl|uhr|dialog):(.*)$/); if (!m) return null;
  const art = m[1], rest = m[2];
  if (art === "lk") { const i = rest.indexOf(":"), x = LUECKEN[rest.slice(0, i)] && LUECKEN[rest.slice(0, i)].saetze.find((y) => y.id === rest.slice(i + 1)); return x ? { id: key, it: lueckeFuellen(x.s, x.a).replace(/\s*\([^)]*\)/g, ""), de: x.de || "" } : null; }
  if (art === "vsatz") { const x = VERB_SAETZE.find((y) => y.id === rest), v = x && ALLE_VERBEN.find((y) => y.inf === x.inf); return x && v ? { id: key, it: x.s.replace("___", konjugiere(v)[x.p]), de: x.de } : null; }
  if (art === "ce") { const x = CE_CI_SONO.find((y) => y.id === rest); return x ? { id: key, it: x.s.replace("___", x.a), de: x.de } : null; }
  if (art === "verb") { const j = rest.lastIndexOf(":"), v = ALLE_VERBEN.find((y) => y.inf === rest.slice(0, j)), p = +rest.slice(j + 1); return v ? { id: key, it: PERSONEN[p].split("/")[0] + " " + konjugiere(v)[p], de: v.inf + " = " + v.de } : null; }
  if (art === "art") { const k = KARTE_NACH_ID[rest]; return k ? { id: key, it: k.it, de: "Artikel – " + k.de } : null; }
  if (art === "dialog") { const x = ALLE_FRAGEN.find((y) => y.key === key); return x ? { id: key, it: x.f, de: x.de || "" } : null; }
  if (art === "satz") { const x = SATZ_NACH_ID[rest] || KARTE_NACH_ID[rest]; return x ? { id: key, it: x.it, de: x.de } : null; }
  if (art === "zahl") return { id: key, it: zahlMitAkzent(+rest), de: rest };
  if (art === "uhr") { const [h, mi] = rest.split(":").map(Number); return { id: key, it: uhrText(h, mi), de: h + ":" + String(mi).padStart(2, "0") }; }
  return null;
}
function wunschZiel(id) {
  const k = KARTE_NACH_ID[id]; if (k) return k;
  const g = grammatikZiel(id); if (g) return g;
  if (String(id).startsWith("fehler:")) {
    const m = fehlerMusterListe().find((x) => fehlerId(x) === id);
    return { id, it: id.slice(7).replace(" / ", " oder "), de: m ? `${m.falsch} statt ${m.richtig}${m.beispiele[0] ? " – z. B. " + m.beispiele[0] : ""}` : "typischer Fehler" };
  }
  return null;
}
const gewuenscht = (id) => (S.wuensche || []).some((w) => w.id === id && w.typ !== "antwort" && !w.nachricht);
// Eintrag in der Wunschliste: Erklärung/Frage zu einer Karte, eine freie Nachricht – oder eine selbst als richtig markierte Antwort zur Prüfung
const wunschSchluessel = (w) => `${w.typ || "erklaerung"}|${w.id}|${w.antwort || w.nachricht || ""}`;
// Eingabefeld für eine Frage an Claude zu einer Karte (leer = nur Erklärung wünschen)
function wunschFormular(knopf) {
  const id = knopf.dataset.wunsch, k = wunschZiel(id);
  const div = document.createElement("div");
  div.className = "wunschform"; div.dataset.vorher = knopf.outerHTML;
  div.innerHTML = `<div class="leise" style="font-size:14px;margin-bottom:4px">✉️ Frage an Claude zu „${esc(k ? k.it : id)}“</div>
    <textarea rows="2" placeholder="z. B. Was heißt po'? · Ist „Cosa fai stasera?“ auch richtig? – leer lassen = einfach eine Erklärung wünschen"></textarea>
    <div class="reihe" style="margin:6px 0 0"><button class="btn" data-wsenden="${esc(id)}">Senden</button><button class="btn zweit" data-wabbruch="1">Abbrechen</button></div>`;
  knopf.replaceWith(div);
  div.querySelector("textarea").focus();
}
function antwortZurPruefung(q, text) {
  const w = { typ: "antwort", id: q.key, frage: q.f, antwort: text, zeit: new Date().toISOString().slice(0, 10), gesendet: false };
  if ((S.wuensche || []).some((x) => wunschSchluessel(x) === wunschSchluessel(w))) return;
  S.wuensche = (S.wuensche || []).concat(w); speichern();
  clearTimeout(wunschHinzufuegen._t); wunschHinzufuegen._t = setTimeout(wuenscheSenden, 2000);
}
// ---------- Rückmeldungen von Claude zu Antworten aus „Frage & Antwort“ ----------
// Jede eigene Antwort geht still in den Postkasten (data/wuensche.json, typ „gespraech“). Claude schreibt bei der nächsten
// Bearbeitung eine Rückmeldung und einen Vorschlag für eine ausführlichere Antwort in data/rueckmeldungen.js.
function antwortProtokollieren(q, r) {
  const text = (r.text || "").trim(); if (!text) return;
  const w = { typ: "gespraech", id: q.key, frage: q.f, antwort: text, stufe: r.stufe, zeit: new Date().toISOString().slice(0, 10), gesendet: false };
  if ((S.wuensche || []).some((x) => wunschSchluessel(x) === wunschSchluessel(w))) return;
  S.wuensche = (S.wuensche || []).concat(w); speichern();
  clearTimeout(wunschHinzufuegen._t); wunschHinzufuegen._t = setTimeout(wuenscheSenden, 4000);
}
// Ins Archiv gelegte (oder gelöschte) Postfach-Nachrichten verschwinden auch bei der Karte
const postWeg = (key) => { const s = ((S.postStatus || {})[key] || {}).status; return s === "archiv" || s === "geloescht"; };
const rueckmeldungenZu = (key) => ((window.RUECKMELDUNGEN || {})[key] || []).filter((r) => !postWeg("r|" + key + "|" + r.datum + "|" + r.antwort)).sort((a, b) => (b.datum || "").localeCompare(a.datum || ""));
function rueckmeldungHtml(r) {
  return `<div class="rueckmeldung">
    <div class="leise">💬 Claude zu deiner Antwort${r.datum ? " vom " + r.datum.split("-").reverse().join(".") : ""}: „${esc(r.antwort)}“</div>
    <div>${esc(r.text)}</div>
    ${r.besser ? `<div class="rm-besser"><span class="leise">Ausführlicher:</span> <b>${esc(r.besser)}</b> ${lautBtn(r.besser, true)}${r.besserDe ? `<div class="leise">${esc(r.besserDe)}</div>` : ""}
      ${karteKnopf({ it: r.besser, de: r.besserDe || "", thema: r.thema })}</div>` : ""}
    ${(r.karten || []).length ? `<div class="rm-teile"><div class="leise">Daraus lohnt sich auch:</div>${r.karten.map((v) => `<div class="rm-teil">
      <span><b>${esc(v.it)}</b> ${lautBtn(v.it, true)}<br><span class="leise">${esc(v.de)}</span></span>${karteKnopf({ thema: r.thema, ...v }, "Karte")}</div>`).join("")}</div>` : ""}
  </div>`;
}
const alleRueckmeldungen = () => Object.entries(window.RUECKMELDUNGEN || {}).flatMap(([key, liste]) => liste.map((r) => ({ key, ...r })))
  .sort((a, b) => (b.datum || "").localeCompare(a.datum || ""));
// ---------- Postfach: Nachrichten an Claude schreiben und Claudes Antworten lesen – alles in einem Verlauf ----------
// Ausgang: S.wuensche (freie Nachrichten, Fragen zu Karten/Fehlern, Antworten aus Frage & Antwort) → data/wuensche.json
// Eingang: data/postfach.js (Antworten auf Nachrichten), data/rueckmeldungen.js (zu Frage & Antwort), Erklärungen (💡 bei Karten)
const POST_VORSCHLAEGE = [
  ["🗂️", "Mache eine Karte: "],
  ["💡", "Erkläre mir: "],
  ["⚖️", "Was ist der Unterschied zwischen … und …?"],
  ["✅", "Ist „…“ auch richtig?"],
  ["🎯", "Ich möchte mehr üben: "]
];
const postZeit = (x) => x.zeitpunkt || x.datum || x.zeit || "";
const postDatum = (d) => { if (!d) return ""; const [tag, uhr] = String(d).replace("T", " ").split(" "); return tag.split("-").reverse().join(".") + (uhr ? " " + uhr.slice(0, 5) : ""); };
const postEingang = () => (window.POSTFACH || []).slice();
const beantworteteFragen = () => (S.wuensche || []).filter((w) => !w.typ && !w.nachricht && hinweisZu(w.id));
function neueNachrichten() {
  const g = S.rueckGesehen || "";
  return alleRueckmeldungen().filter((r) => (r.datum || "") > g).length
    + postEingang().filter((p) => (p.datum || "") > g).length
    + beantworteteFragen().filter((w) => !w.gelesen).length;
}
// 💬 oben in der Kopfleiste: Anzahl neuer Nachrichten
function postSymbol() {
  const b = document.getElementById("post"); if (!b) return;
  const n = neueNachrichten(), z = document.getElementById("postZahl");
  z.hidden = !n; z.textContent = n > 9 ? "9+" : n;
  b.onclick = () => geheZu("postfach");
  const e = document.getElementById("einst"); if (e) e.onclick = () => geheZu("einstellungen");
}
function nachrichtSenden(text) {
  text = String(text || "").trim(); if (!text) return false;
  const w = { typ: "nachricht", id: "allgemein", nachricht: text, zeit: new Date().toISOString().slice(0, 10), zeitpunkt: jetztText(), gesendet: false };
  if ((S.wuensche || []).some((x) => wunschSchluessel(x) === wunschSchluessel(w))) return false;
  S.wuensche = (S.wuensche || []).concat(w); speichern();
  toast(githubSchluessel() ? "Gesendet – die Antwort kommt mit der nächsten Version ins Postfach." : "Gemerkt. (Ohne GitHub-Schlüssel nur auf diesem Gerät – siehe Einstellungen.)", 4000);
  clearTimeout(wunschHinzufuegen._t); wunschHinzufuegen._t = setTimeout(wuenscheSenden, 1500);
  return true;
}
// „2026-11-27 16:40“ – Ortszeit, gut sortierbar
const jetztText = () => { const d = new Date(), z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; };
// Alle Einträge des Postfachs, neueste zuerst – jeder mit fester Kennung (für Archiv / Löschen)
function postEintraege() {
  const aus = [], eingang = postEingang(), g = S.rueckGesehen || "";
  // Antwort gehört zu einer Nachricht: gleicher Text (und bei Fragen zu einer Karte dieselbe Kennung)
  const beantwortet = new Set(eingang.filter((p) => p.bezug).map((p) => (p.id || "") + "|" + p.bezug.trim()));
  // „…“ im Bezug = Platzhalter (z. B. ein Ortsname, der nicht öffentlich in den Daten stehen soll)
  const platzhalter = eingang.filter((p) => p.bezug && p.bezug.includes("…")).map((p) => ({ id: p.id || "",
    re: new RegExp("^" + p.bezug.trim().split("…").map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".+") + "$") }));
  const istBeantwortet = (id, text) => beantwortet.has(id + "|" + text) || platzhalter.some((p) => p.id === id && p.re.test(text));
  // Claudes Antworten auf Nachrichten
  eingang.forEach((p) => aus.push({ key: "p|" + p.datum + "|" + (p.bezug || ""), zeit: p.datum, neu: (p.datum || "") > g, du: p.bezug ? p.bezug + (p.id && wunschZiel(p.id) ? ` – zu „${wunschZiel(p.id).it}“` : "") : "", claude: postAntwortHtml(p) }));
  // Rückmeldungen zu Frage & Antwort
  alleRueckmeldungen().forEach((r) => {
    const f = (ALLE_FRAGEN.find((q) => q.key === r.key) || {}).f || "";
    aus.push({ key: "r|" + r.key + "|" + r.datum + "|" + r.antwort, zeit: r.datum, neu: (r.datum || "") > g, du: `Frage & Antwort – „${f}“: ${r.antwort}`, claude: rueckmeldungHtml(r) });
  });
  // eigene Nachrichten und Fragen: beantwortet (Erklärung bei der Karte) oder noch offen
  let offeneAntworten = 0;
  (S.wuensche || []).forEach((w) => {
    if (w.typ === "gespraech" || w.typ === "antwort") { if (!alleRueckmeldungen().some((r) => r.key === w.id && (musterNorm(r.antwort) === musterNorm(w.antwort) || (r.datum || "") >= (w.zeit || "")))) offeneAntworten++; return; } // beantwortet: Rückmeldung zu dieser Frage von diesem Tag oder später
    if (w.nachricht && (istBeantwortet(w.typ === "nachricht" ? "" : w.id, w.nachricht.trim()) || istBeantwortet("", w.nachricht.trim()))) return; // Antwort steht schon oben
    const z = w.typ === "nachricht" ? null : wunschZiel(w.id);
    const du = w.typ === "nachricht" ? w.nachricht : `${w.nachricht ? w.nachricht : "Erklärung gewünscht"} – zu „${z ? z.it : w.it || w.id}“`;
    const h = !w.typ && !w.nachricht && hinweisZu(w.id);
    aus.push({ key: "w|" + wunschSchluessel(w), zeit: postZeit(w), neu: !!h && !w.gelesen, du, w,
      claude: h ? `<div class="hinweis">💡 ${esc(h)}</div>${KARTE_NACH_ID[w.id] ? `<button class="btn zweit rm-karte" data-wort="${encodeURIComponent(w.id)}">Zur Karte ›</button>` : ""}` : null });
  });
  aus.sort((a, b) => String(b.zeit || "").localeCompare(String(a.zeit || "")));
  return { aus, offeneAntworten };
}
// Claudes Antwort auf eine Nachricht, ggf. mit Karten-Vorschlägen zum Übernehmen
function postAntwortHtml(p) {
  return `<div>${esc(p.text).replace(/\n/g, "<br>")}</div>
    ${(p.karten || []).length ? `<div class="rm-teile">${p.karten.map((v) => `<div class="rm-teil">
      <span><b>${esc(v.it)}</b> ${lautBtn(v.it, true)}<br><span class="leise">${esc(v.de)}</span></span>${karteKnopf({ thema: p.thema || (KARTE_NACH_ID[p.id] || {}).thema, ...v }, "Karte")}</div>`).join("")}</div>` : ""}`;
}
// Archiv / gelöscht: S.postStatus[kennung] = { status: "archiv" | "geloescht" | "", zuletzt }
const postStatus = (key) => ((S.postStatus || {})[key] || {}).status || "";
function postStatusSetzen(keys, status) {
  S.postStatus = S.postStatus || {};
  keys.forEach((k) => (S.postStatus[k] = { status, zuletzt: Date.now() }));
  speichern();
}
// Ein Nachrichten-Paar (deine Nachricht + Claudes Antwort)
function postPaarHtml(e, extra) {
  return `<div class="postpaar${e.neu ? " neu" : ""}">
    ${e.du ? `<div class="blase du"><div class="leise">Du · ${postDatum(e.zeit)}</div>${esc(e.du)}</div>` : ""}
    ${e.claude ? `<div class="blase claude"><div class="leise">Claude${e.du ? "" : " · " + postDatum(e.zeit)}${e.neu ? " · <b>neu</b>" : ""}</div>${e.claude}</div>`
      : `<div class="blase claude wartet"><span class="leise">⏳ Claude antwortet mit einer der nächsten Versionen.</span></div>`}
    ${extra || ""}
  </div>`;
}
function postfachSeite() {
  setzeKopf("Postfach", "start");
  const { aus: alle, offeneAntworten } = postEintraege();
  const aus = alle.filter((e) => !postStatus(e.key));
  const imArchiv = alle.filter((e) => postStatus(e.key) === "archiv").length;
  zeige(`
    <div class="postschreiben">
      <textarea id="postText" rows="3" placeholder="Nachricht an Claude – z. B. „Mache eine Karte: Haben Sie einen Tisch für zwei Personen?“">${esc(postEntwurf)}</textarea>
      <div class="postvorschlaege">${POST_VORSCHLAEGE.map(([sym, t]) => `<button class="chip" data-vorschlag="${esc(t)}">${sym} ${esc(t.replace(/:\s*$/, " …"))}</button>`).join("")}</div>
      <button class="btn voll" id="postSenden">✉️ Senden</button>
      ${githubSchluessel() ? "" : `<p class="leise">Ohne GitHub-Schlüssel bleiben Nachrichten auf diesem Gerät – siehe Einstellungen.</p>`}
    </div>
    <button class="btn zweit voll" data-gehe="postarchiv">🗄️ Archiv${imArchiv ? ` (${imArchiv})` : ""}</button>
    ${offeneAntworten ? `<p class="leise">⏳ ${offeneAntworten} Antwort${offeneAntworten === 1 ? "" : "en"} aus „Frage &amp; Antwort“ warte${offeneAntworten === 1 ? "t" : "n"} auf Claudes Rückmeldung.</p>` : ""}
    ${aus.length ? aus.map((e) => postPaarHtml(e, e.claude ? `<button class="btn zweit post-archiv" data-archiv="${esc(e.key)}">🗄️ Archivieren</button>` : "")).join("")
      : `<p class="leise">Keine Nachrichten im Postfach. Schreib oben einfach los – Claude antwortet hier.</p>`}`);
  const feld = document.getElementById("postText");
  feld.oninput = () => (postEntwurf = feld.value);
  $app.querySelectorAll("[data-vorschlag]").forEach((b) => (b.onclick = () => {
    feld.value = b.dataset.vorschlag; postEntwurf = feld.value; feld.focus();
    const p = feld.value.indexOf("…"); if (p >= 0) feld.setSelectionRange(p, p + 1); else feld.setSelectionRange(feld.value.length, feld.value.length);
  }));
  document.getElementById("postSenden").onclick = () => {
    if (!feld.value.trim()) return toast("Bitte erst eine Nachricht eintippen.");
    if (nachrichtSenden(feld.value)) { postEntwurf = ""; ohneSprung(postfachSeite); }
  };
  $app.querySelectorAll("[data-archiv]").forEach((b) => (b.onclick = () => { postStatusSetzen([b.dataset.archiv], "archiv"); toast("🗄️ Ins Archiv gelegt."); ohneSprung(postfachSeite); }));
  // Angezeigtes gilt als gelesen
  const neuste = [...alleRueckmeldungen().map((r) => r.datum), ...postEingang().map((p) => p.datum)].filter(Boolean).sort().pop();
  let geaendert = false;
  if (neuste && neuste > (S.rueckGesehen || "")) { S.rueckGesehen = neuste; geaendert = true; }
  beantworteteFragen().forEach((w) => { if (!w.gelesen) { w.gelesen = true; geaendert = true; } });
  if (geaendert) speichern();
  postSymbol();
}
let postEntwurf = "";
// Archiv: Nachrichten markieren und löschen oder zurück ins Postfach holen
const postMarkiert = new Set();
function postArchivSeite() {
  setzeKopf("Archiv", "postfach");
  const liste = postEintraege().aus.filter((e) => postStatus(e.key) === "archiv");
  [...postMarkiert].forEach((k) => { if (!liste.some((e) => e.key === k)) postMarkiert.delete(k); });
  const n = postMarkiert.size;
  zeige(`
    ${liste.length ? `<div class="reihe" style="margin-top:0">
      <button class="btn zweit" id="paAlle">${n === liste.length ? "☐ Keine markieren" : "☑ Alle markieren"}</button>
      <button class="btn zweit" id="paZurueck" ${n ? "" : "disabled"}>↩️ Ins Postfach</button>
      <button class="btn rot" id="paLoeschen" ${n ? "" : "disabled"}>🗑️ Löschen${n ? ` (${n})` : ""}</button>
    </div>
    <p class="leise">Tippe auf eine Nachricht, um sie zu markieren.</p>
    ${liste.map((e) => `<div class="post-wahl${postMarkiert.has(e.key) ? " an" : ""}" data-markier="${esc(e.key)}">
      <span class="haken haken-gross" role="checkbox" aria-checked="${postMarkiert.has(e.key)}">${postMarkiert.has(e.key) ? "✓" : ""}</span>
      ${postPaarHtml({ ...e, neu: false })}</div>`).join("")}`
    : `<p class="leise">Das Archiv ist leer. Im Postfach legst du gelesene Nachrichten mit „🗄️ Archivieren“ hier ab.</p>`}`);
  $app.querySelectorAll("[data-markier]").forEach((d) => (d.onclick = (ev) => {
    if (ev.target.closest("button, a")) return; // Knöpfe in der Nachricht (🔊, ➕ …) nicht als Markieren werten
    const k = d.dataset.markier; postMarkiert.has(k) ? postMarkiert.delete(k) : postMarkiert.add(k);
    ohneSprung(postArchivSeite);
  }));
  const alle = document.getElementById("paAlle");
  if (alle) alle.onclick = () => { if (postMarkiert.size === liste.length) postMarkiert.clear(); else liste.forEach((e) => postMarkiert.add(e.key)); ohneSprung(postArchivSeite); };
  const zur = document.getElementById("paZurueck");
  if (zur) zur.onclick = () => { postStatusSetzen([...postMarkiert], ""); toast(`↩️ ${postMarkiert.size} zurück ins Postfach.`); postMarkiert.clear(); ohneSprung(postArchivSeite); };
  const del = document.getElementById("paLoeschen");
  if (del) del.onclick = () => {
    const m = postMarkiert.size;
    if (!confirm(`${m} Nachricht${m === 1 ? "" : "en"} endgültig löschen? Das lässt sich nicht rückgängig machen.`)) return;
    postStatusSetzen([...postMarkiert], "geloescht"); toast(`🗑️ ${m} gelöscht.`); postMarkiert.clear(); ohneSprung(postArchivSeite);
  };
}

// Andere richtige Möglichkeiten (gleiche deutsche Bedeutung oder von Claude bestätigt), z. B. bei „Che cosa significa?“ → „Che cosa vuol dire?“
function auchRichtigHtml(k) {
  if (!KARTE_NACH_ID[k.id]) return "";
  // zuerst die che/cosa-Formen desselben Satzes, dann andere Sätze mit gleicher Bedeutung
  const eigene = wasVarianten(k.it, k).filter((z) => z.toLowerCase() !== k.it.toLowerCase());
  const andere = [...new Set(eigene.concat(gleicheZiele(k)))].filter((z) => z.toLowerCase() !== k.it.toLowerCase());
  if (!andere.length) return "";
  const apo = /^(che )?cos'/i.test(k.it);
  const was = !eigene.length ? "" : `<div class="wastipp">💬 ${apo ? "<b>Cos'è?</b> ist im Gespräch üblich · <b>Che cos'è?</b> ist etwas vollständiger – beides passt immer." : "<b>cosa</b> sagt man im Gespräch am häufigsten · <b>che cosa</b> ist etwas vollständiger und passt immer · <b>che</b> allein ist locker, eher umgangssprachlich."}</div>`;
  return `<div class="auchrichtig">✅ Auch richtig: ${andere.slice(0, 4).map((z) => `<b>${esc(z)}</b>`).join(" · ")}${andere.length > 4 ? " …" : ""}</div>${was}`;
}
function hinweisHtml(k, klein) {
  const auch = klein ? "" : auchRichtigHtml(k);
  if (auch) return auch + hinweisHtmlOhne(k, klein);
  return hinweisHtmlOhne(k, klein);
}
function hinweisHtmlOhne(k, klein) {
  const h = hinweisZu(k.id);
  const frage = `<button class="wunsch${klein ? " klein" : ""}" data-wunsch="${esc(k.id)}">${h ? "✉️ Frage an Claude" : String(k.id).startsWith("fehler:") ? "💡 Erklärung anfordern" : "❓ Erklärung wünschen / Frage stellen"}</button>`;
  if (h) return `<div class="hinweis${klein ? " klein" : ""}">💡 ${esc(h)}</div>${frage}`;
  return frage;
}
function wunschHinzufuegen(id, nachricht, antwort) {
  const k = wunschZiel(id); if (!k) return;
  nachricht = (nachricht || "").trim();
  if (!nachricht && gewuenscht(id)) return;
  const w = { id, it: k.it, de: k.de, zeit: new Date().toISOString().slice(0, 10), gesendet: false };
  if (nachricht) w.nachricht = nachricht;
  // eigene Antwort zur Karte mitschicken (Karteikarte: eingetippt/gesprochen · Sprechen: verstanden), damit Claude sie prüfen kann
  const kAkt = sitzung && rundeAufgabe(sitzung), ein = kAkt && kAkt.eingabe;
  if (antwort) w.antwort = String(antwort);
  else if (kAkt && kAkt.k.id === id && ein && ein.eingabe) w.antwort = String(ein.eingabe).replace(/^🎤 /, "");
  else if (sprechen && rundeAufgabe(sprechen) && rundeAufgabe(sprechen).k.id === id && rundeAufgabe(sprechen).ergebnis) w.antwort = rundeAufgabe(sprechen).ergebnis.text;
  if ((S.wuensche || []).some((x) => wunschSchluessel(x) === wunschSchluessel(w))) return;
  S.wuensche = (S.wuensche || []).concat(w);
  speichern();
  if (!githubSchluessel()) toast("Gemerkt. (Ohne GitHub-Schlüssel nur auf diesem Gerät – siehe Einstellungen.)", 4000);
  clearTimeout(wunschHinzufuegen._t); wunschHinzufuegen._t = setTimeout(wuenscheSenden, 2000);
}
function githubSchluessel() {
  try { const s = (localStorage.getItem("italienisch-github-schluessel") || "").replace(/[^\x21-\x7E]/g, ""); return s.length >= 30 ? s : ""; } catch (e) { return ""; }
}
// ---------- Gilt der GitHub-Schlüssel noch? ----------
// Höchstens einmal am Tag bei GitHub nachfragen. Ungültig → rote Warnung auf der Startseite.
// Das Ablaufdatum kommt aus der Antwort von GitHub (falls lesbar) oder aus dem Feld in den Einstellungen → 14 Tage vorher Hinweis.
async function schluesselPruefen(sofort) {
  const schl = githubSchluessel();
  if (!schl || !navigator.onLine) return;
  const info = S.schluesselInfo || {};
  if (!sofort && info.geprueft === heute()) return;
  try {
    const r = await fetch("https://api.github.com/repos/StefanReinhart/italienisch", { headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + schl }, cache: "no-store" });
    if (r.status !== 401 && !r.ok) return; // GitHub gerade nicht erreichbar o. Ä. – später nochmal
    const ab = r.headers.get("github-authentication-token-expiration"); // z. B. "2027-11-25 10:00:00 UTC"
    const ablauf = ab ? Date.parse(ab.replace(" UTC", "Z").replace(" ", "T")) : NaN;
    S.schluesselInfo = { ...info, geprueft: heute(), ungueltig: r.status === 401, ...(isNaN(ablauf) ? {} : { ablauf }) };
    speichern();
    if (!location.hash || location.hash === "#start") ohneSprung(startseite);
  } catch (e) {}
}
function schluesselWarnung() {
  if (!githubSchluessel()) return "";
  const info = S.schluesselInfo || {};
  if (info.ungueltig) return `<div class="meldung schlecht">🔑 <b>Dein GitHub-Schlüssel gilt nicht mehr</b> (abgelaufen oder gelöscht). Deine Fragen an Claude kommen deshalb nicht an. <a href="#einstellungen">So erneuerst du ihn →</a></div>`;
  if (info.ablauf) {
    const tage = Math.ceil((info.ablauf - Date.now()) / TAG);
    if (tage <= 14) return `<div class="meldung info">🔑 Dein GitHub-Schlüssel läuft ${tage <= 0 ? "heute" : tage === 1 ? "morgen" : `in ${tage} Tagen`} ab (${new Date(info.ablauf).toLocaleDateString("de-DE")}). Danach kommen deine Fragen an Claude nicht mehr an. <a href="#einstellungen">So erneuerst du ihn →</a></div>`;
  }
  return "";
}
// ---------- Lernstand sichern und zwischen Geräten abgleichen (über GitHub) ----------
// Mit GitHub-Schlüssel legt die App den Lernstand als lernstand.json auf einem eigenen Zweig „lernstand“ ab
// (gehört nicht zur Webseite). Jedes Gerät holt beim Öffnen den Stand und führt ihn mit dem eigenen zusammen:
// pro Karte/Aufgabe gilt der zuletzt geübte Stand, Tage werden vereinigt.
const SYNC_API = "https://api.github.com/repos/StefanReinhart/italienisch", SYNC_ZWEIG = "lernstand", SYNC_DATEI = "lernstand.json";
let syncSha = null, syncTimer = null, syncLaeuft = false, syncLetzterInhalt = null, syncStatus = "";
const SYNC_FELDER = ["karten", "grammatik", "aussprache", "nuesse", "aussortiert", "fehlerLog", "eigeneKarten", "postStatus", "fehlerMuster", "typWeg", "neuThemen", "rueckGesehen", "eigeneAntworten", "claudeFehler", "tage", "neueHeute", "heute", "statistik", "verlauf", "themenGeuebt", "lernweg"];
// Inhalt als Text mit sortierten Schlüsseln – so erkennt die App zuverlässig „nichts Neues“ und lädt nicht unnötig hoch
const sortiert = (x) => (Array.isArray(x) ? x.map(sortiert) : x && typeof x === "object" ? Object.fromEntries(Object.keys(x).sort().filter((k) => x[k] !== undefined).map((k) => [k, sortiert(x[k])])) : x);
const syncInhalt = (s) => JSON.stringify(sortiert(Object.fromEntries(SYNC_FELDER.map((f) => [f, s[f]]))));
function syncAnfrage(pfad, opt = {}) {
  return fetch(SYNC_API + pfad, { ...opt, cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + githubSchluessel(), ...(opt.body ? { "Content-Type": "application/json" } : {}) } });
}
function zusammenfuehren(lokal, fern) {
  const mische = (a = {}, b = {}, fn) => { const out = { ...a }; Object.keys(b).forEach((k) => { out[k] = k in a ? fn(a[k], b[k]) : b[k]; }); return out; };
  const juenger = (a, b) => ((b.zuletzt || 0) > (a.zuletzt || 0) ? b : a);
  lokal.karten = mische(lokal.karten, fern.karten, juenger);
  lokal.grammatik = mische(lokal.grammatik, fern.grammatik, (a, b) => (a.zuletzt || b.zuletzt ? juenger(a, b) : (b.richtig + b.falsch > a.richtig + a.falsch ? b : a)));
  lokal.aussprache = mische(lokal.aussprache, fern.aussprache, (a, b) => ((b.versuche || 0) > (a.versuche || 0) ? b : a));
  lokal.nuesse = mische(lokal.nuesse, fern.nuesse, juenger);
  lokal.aussortiert = mische(lokal.aussortiert || {}, fern.aussortiert || {}, juenger);
  lokal.fehlerLog = mische(lokal.fehlerLog || {}, fern.fehlerLog || {}, juenger);
  lokal.eigeneKarten = mische(lokal.eigeneKarten, fern.eigeneKarten, juenger);
  lokal.postStatus = mische(lokal.postStatus, fern.postStatus, juenger);
  lokal.fehlerMuster = mische(lokal.fehlerMuster, fern.fehlerMuster, juenger);
  lokal.typWeg = mische(lokal.typWeg || {}, fern.typWeg || {}, juenger);
  lokal.neuThemen = mische(lokal.neuThemen || {}, fern.neuThemen || {}, juenger);
  if ((fern.rueckGesehen || "") > (lokal.rueckGesehen || "")) lokal.rueckGesehen = fern.rueckGesehen; // gelesene Rückmeldungen
  lokal.tage = mische(lokal.tage, fern.tage, (a, b) => Math.max(a || 0, b || 0));
  // Statistik: je Tag und Gerät – vom selben Gerät gilt der weitere Stand
  lokal.statistik = mische(lokal.statistik, fern.statistik, (a, b) => mische(a, b, (x, y) => (y.w + y.n + (y.g || 0) + (y.a || 0) > x.w + x.n + (x.g || 0) + (x.a || 0) ? y : x)));
  // Verlauf (geschätzter Wortschatz je Tag): echter Messwert schlägt nachträgliche Schätzung, sonst der spätere
  lokal.verlauf = mische(lokal.verlauf, fern.verlauf, (a, b) => (a.geschaetzt && !b.geschaetzt ? b : b.geschaetzt && !a.geschaetzt ? a : (b.zeit || 0) > (a.zeit || 0) ? b : a));
  lokal.eigeneAntworten = mische(lokal.eigeneAntworten, fern.eigeneAntworten, (a, b) => [...new Set([...(a || []), ...(b || [])])]);
  const cf = new Map((lokal.claudeFehler || []).map((f) => [f.text, f])); (fern.claudeFehler || []).forEach((f) => cf.has(f.text) || cf.set(f.text, f)); lokal.claudeFehler = [...cf.values()];
  const tag = (x) => (x && x.datum) || "";
  if (fern.neueHeute && tag(fern.neueHeute) === tag(lokal.neueHeute)) lokal.neueHeute.anzahl = Math.max(lokal.neueHeute.anzahl, fern.neueHeute.anzahl);
  else if (tag(fern.neueHeute) > tag(lokal.neueHeute)) lokal.neueHeute = fern.neueHeute;
  lokal.themenGeuebt = mische(lokal.themenGeuebt, fern.themenGeuebt, (a, b) => Math.max(a || 0, b || 0)); // zuletzt geübte Themen
  { const a = lokal.lernweg || {}, b = fern.lernweg || {}, gr = (x, y) => (String(x || "") > String(y || "") ? x : y); lokal.lernweg = { gemeldet: mische(a.gemeldet, b.gemeldet, gr), spaeter: mische(a.spaeter, b.spaeter, gr) }; }
  if (fern.heute && lokal.heute && tag(fern.heute) === tag(lokal.heute)) lokal.heute.erledigt = [...new Set([...lokal.heute.erledigt, ...fern.heute.erledigt])];
  else if (tag(fern.heute) > tag(lokal.heute)) lokal.heute = fern.heute;
  return lokal;
}
// Stand von GitHub holen und einmischen
async function syncHolen() {
  const r = await syncAnfrage(`/contents/${SYNC_DATEI}?ref=${SYNC_ZWEIG}`);
  if (r.status === 404) { syncSha = null; return false; }
  if (r.status === 401) { S.schluesselInfo = { ...(S.schluesselInfo || {}), ungueltig: true }; throw new Error("GitHub-Schlüssel gilt nicht mehr"); }
  if (!r.ok) throw new Error("GitHub antwortet mit Fehler " + r.status);
  const j = await r.json(); syncSha = j.sha;
  const fern = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g, "")), (c) => c.charCodeAt(0))));
  const vorher = syncInhalt(S);
  dialogMerkerEntfernen(fern);
  zusammenfuehren(S, fern);
  eigeneKartenEinbauen(); // Karten, die auf dem anderen Gerät hinzugefügt wurden
  syncLetzterInhalt = syncInhalt(fern);
  const geaendert = syncInhalt(S) !== vorher;
  if (geaendert) { try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(S)); } catch (e) {} }
  return geaendert;
}
// Zweig „lernstand“ anlegen, falls es ihn noch nicht gibt
async function syncZweigSicherstellen() {
  const r = await syncAnfrage(`/git/ref/heads/${SYNC_ZWEIG}`);
  if (r.ok) return;
  const m = await syncAnfrage("/git/ref/heads/master");
  if (!m.ok) throw new Error("GitHub antwortet mit Fehler " + m.status);
  const sha = (await m.json()).object.sha;
  const neu = await syncAnfrage("/git/refs", { method: "POST", body: JSON.stringify({ ref: `refs/heads/${SYNC_ZWEIG}`, sha }) });
  if (!neu.ok && neu.status !== 422) throw new Error("Zweig anlegen ging nicht (Fehler " + neu.status + ")");
}
async function syncHochladen(versuch = 0) {
  const inhalt = syncInhalt(S);
  if (inhalt === syncLetzterInhalt) return; // nichts Neues
  await syncZweigSicherstellen();
  const autor = { name: "StefanReinhart", email: "154806245+StefanReinhart@users.noreply.github.com" };
  const senden = () => syncAnfrage(`/contents/${SYNC_DATEI}`, { method: "PUT", body: JSON.stringify({ message: "Lernstand", content: btoa(unescape(encodeURIComponent(inhalt))), branch: SYNC_ZWEIG, ...(syncSha ? { sha: syncSha } : {}), author: autor, committer: autor }) });
  let p = await senden();
  if ((p.status === 409 || p.status === 422) && versuch < 2) { await syncHolen(); return syncHochladen(versuch + 1); } // anderes Gerät war schneller: erst zusammenführen
  if (!p.ok) throw new Error("GitHub antwortet mit Fehler " + p.status);
  syncSha = (await p.json()).content.sha; syncLetzterInhalt = inhalt;
}
// Kompletter Abgleich: holen, zusammenführen, hochladen
async function abgleichen(still = true) {
  if (!githubSchluessel() || !navigator.onLine || syncLaeuft) return;
  syncLaeuft = true;
  try {
    const geaendert = await syncHolen();
    await syncHochladen();
    S.letzteSicherung = Date.now();
    try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(S)); } catch (e) {}
    syncStatus = `✓ Abgeglichen ${new Date().toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}`;
    if (geaendert && (!location.hash || location.hash === "#start" || location.hash === "#heute")) ohneSprung(route);
    if (!still) toast(geaendert ? "Abgeglichen – Stand vom anderen Gerät übernommen ✓" : "Abgeglichen ✓");
  } catch (e) { syncStatus = "Abgleich hat nicht geklappt: " + e.message; if (!still) toast(syncStatus, 5000); }
  finally { syncLaeuft = false; }
}
// Nach jeder Änderung: in einer Minute hochladen (sammelt mehrere Änderungen)
function syncVormerken() {
  if (!githubSchluessel()) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(() => abgleichen(), 60 * 1000);
}
// Erinnerung ans Sichern – nur ohne automatischen Abgleich und wenn schon etwas gelernt wurde
function sicherungsHinweis() {
  if (githubSchluessel() || Object.keys(S.karten).length < 20) return "";
  const seit = S.letzteSicherung ? Math.floor((Date.now() - S.letzteSicherung) / TAG) : null;
  if (seit !== null && seit < 7) return "";
  return `<div class="meldung info">💾 ${seit === null ? "Dein Lernstand ist noch nie gesichert worden." : `Letzte Sicherung vor ${seit} Tagen.`} Er liegt nur auf diesem Gerät. <a href="#einstellungen">Jetzt sichern →</a></div>`;
}

// kurze Beschreibung eines Eintrags (Liste in den Einstellungen, Kopieren, Commit-Text)
const wunschText = (w) => w.typ === "antwort" ? `Antwort „${w.antwort}“ prüfen (zu: ${w.frage})`
  : w.typ === "gespraech" ? `Rückmeldung zu „${w.antwort}“ (Frage: ${w.frage})`
  : w.typ === "nachricht" ? `Nachricht: ${w.nachricht}`
  : w.nachricht ? `Frage zu „${w.it}“: ${w.nachricht}` : `Erklärung zu „${w.it}“`;
let wunschStatus = "";
async function wuenscheSenden() {
  const offen = (S.wuensche || []).filter((w) => !w.gesendet), schl = githubSchluessel();
  if (!offen.length || !schl || !navigator.onLine) return;
  const url = "https://api.github.com/repos/StefanReinhart/italienisch/contents/data/wuensche.json";
  const kopf = { Accept: "application/vnd.github+json", Authorization: "Bearer " + schl };
  for (let versuch = 0; versuch < 2; versuch++) {
    try {
      let liste = [], sha;
      const r = await fetch(url + "?ref=master", { headers: kopf, cache: "no-store" });
      if (r.ok) { const j = await r.json(); sha = j.sha; liste = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g, "")), (c) => c.charCodeAt(0))) || "[]"); }
      else if (r.status === 401) { S.schluesselInfo = { ...(S.schluesselInfo || {}), geprueft: heute(), ungueltig: true }; speichern(); throw new Error("der GitHub-Schlüssel gilt nicht mehr (abgelaufen?)"); }
      else if (r.status !== 404) throw new Error("GitHub antwortet mit Fehler " + r.status);
      const vorhanden = new Set(liste.map(wunschSchluessel));
      offen.forEach((w) => {
        if (vorhanden.has(wunschSchluessel(w))) return;
        liste.push(w.typ === "antwort" ? { typ: "antwort", id: w.id, frage: w.frage, antwort: w.antwort, zeit: w.zeit }
          : w.typ === "gespraech" ? { typ: "gespraech", id: w.id, frage: w.frage, antwort: w.antwort, stufe: w.stufe, zeit: w.zeit }
          : w.typ === "nachricht" ? { typ: "nachricht", id: w.id, nachricht: w.nachricht, zeit: w.zeitpunkt || w.zeit }
          : { id: w.id, it: w.it, de: w.de, ...(w.nachricht ? { nachricht: w.nachricht } : {}), ...(w.antwort ? { antwort: w.antwort } : {}), zeit: w.zeit });
      });
      const text = JSON.stringify(liste, null, 1);
      const autor = { name: "StefanReinhart", email: "154806245+StefanReinhart@users.noreply.github.com" };
      const p = await fetch(url, { method: "PUT", headers: { ...kopf, "Content-Type": "application/json" },
        body: JSON.stringify({ message: `Wünsche: ${offen.map(wunschText).join(", ").slice(0, 300)}`, content: btoa(unescape(encodeURIComponent(text))), sha, branch: "master", author: autor, committer: autor }) });
      if (p.status === 409 || p.status === 422) continue; // Datei wurde gleichzeitig geändert – noch einmal versuchen
      if (!p.ok) throw new Error("GitHub antwortet mit Fehler " + p.status);
      offen.forEach((w) => (w.gesendet = true)); speichern();
      wunschStatus = `✓ ${offen.length} Wunsch/Wünsche an GitHub gesendet.`;
      return;
    } catch (e) { wunschStatus = "Senden hat nicht geklappt: " + e.message; return; }
  }
}
setTimeout(wuenscheSenden, 4000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") setTimeout(wuenscheSenden, 2000); });
