// ---------- Weitere Grammatik-Übungen: Lückensätze und Zahlen ----------
// Setzt die Antwort in die Lücke(n): „a … in“ füllt zwei Lücken nacheinander, ein einzelnes Wort alle Lücken
function lueckeFuellen(s, a) {
  const teile = String(a).split(" … "); let i = 0;
  return s.replace(/___/g, () => teile[Math.min(i++, teile.length - 1)]);
}
function lueckeAufgabe(setId, x) {
  const set = LUECKEN[setId], key = lkKey(setId, x);
  const amAnfang = x.s.startsWith("___");
  const gross = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const optionen = x.o ? mischen(x.o) : set.optionen.map((o) => (amAnfang ? gross(o) : o));
  const ganz = lueckeFuellen(x.s, x.a).replace(" → ", ", ").replace(/\s*\([^)]*\)/g, ""); // Klammer-Hinweise wie „(Sie)“ oder „(a + il)“ nicht mitvorlesen
  return {
    frage: `<div class="leise">${esc(x.de)}</div><div class="gross" style="font-size:24px">${esc(x.s).replace(/___/g, "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div>`,
    optionen, richtig: x.a, auch: x.auch, zwei: optionen.length !== 3, sprechen: ganz, erklaerung: lueckeFuellen(x.s, x.a),
    nachHtml: x.e ? `<p class="meldung info" style="margin-top:6px">💡 ${esc(x.e)}</p>` : "", // Erklärung (e) nach der Antwort
    beiAntwort: (ok) => gBewerte(key, ok), nichtGewusst: () => gBewerte(key, false), sicher: () => gSicher(key), gKey: key
  };
}
const ZAHLEN_POOL = Array.from({ length: 101 }, (_, i) => i).concat([200, 500, 1000]);
function zahlAufgabe(n) {
  const key = "zahl:" + n;
  const nahe = [...new Set([n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10), n + 2].filter((x) => x >= 0 && x !== n && x <= 1000))];
  const optionen = mischen([n, ...mischen(nahe).slice(0, 3)].map(zahlMitAkzent));
  return {
    frage: `<div class="leise">Wie heißt diese Zahl auf Italienisch?</div><div class="gross" style="font-size:44px">${n}</div>`,
    optionen, richtig: zahlMitAkzent(n), sprechen: zahlMitAkzent(n), erklaerung: `${n} = ${zahlMitAkzent(n)}`,
    beiAntwort: (ok) => gBewerte(key, ok), nichtGewusst: () => gBewerte(key, false), sicher: () => gSicher(key), gKey: key
  };
}
// Übungs-Topf (aus den gewählten Übungen): Liste von { key, bau }
// ---------- Grammatik: Übungsart steigt mit dem Lernstand ----------
// neu oder zuletzt falsch → 👁️ auswählen · schon einmal gewusst → ✍️ eintippen oder (bei Sätzen, abwechselnd) 🗣️ ganzen Satz sagen.
// Ein Lernstand je Satz/Form – egal wie geübt wurde. Schalter „Nur auswählen“ (S.einstellungen.nurAuswaehlen) für unterwegs.
let gStufeZaehler = 0;
function gStufe(a, key, art) {
  if (!a || a.tippen || !a.optionen || S.einstellungen.nurAuswaehlen) return a;
  const g = S.grammatik[key];
  if (!g || !g.intervall || ausAn(key)) return a;
  const sagen = art === "satz" && SR && gStufeZaehler++ % 2 === 1;
  const hinweis = sagen ? "🗣️ Sag den ganzen Satz – 🎤 antippen (oder das fehlende Wort eintippen)" : "✍️ Fehlendes Wort eintippen";
  const frage = a.frage.startsWith('<div class="leise">') ? a.frage.replace('<div class="leise">', `<div class="leise">${hinweis} · `) : `<div class="leise">${hinweis}</div>${a.frage}`;
  return { ...a, optionen: null, zwei: false, tippen: true, keinMikro: !sagen, frage };
}
const nurAuswaehlenSchalter = () => `${umschalter("nurausw", S.einstellungen.nurAuswaehlen ? "ja" : "nein", [["nein", "✍️ Schreiben & 🗣️ Sagen"], ["ja", "👁️ Nur auswählen"]])}
  <p class="leise" style="margin-top:-4px">${S.einstellungen.nurAuswaehlen ? "Alle Aufgaben zum Auswählen – praktisch unterwegs." : "Neues und zuletzt Falsches: auswählen · schon Gewusstes: selbst eintippen oder den ganzen Satz sagen."}</p>`;
// in der Übung: ✓ Sitzt und 🗃️ Aussortieren als Schalter (an und wieder aus)
function gQuizKnoepfe(key, sitztErsatz = null) { // sitztErsatz: eigener Sitzt-Knopf (typische Fehler: blendet nur die Aufgabe aus)
  const st = gStand(key).art;
  return (sitztErsatz || sitztSchalter(st === "sitzt", `data-qgsitzt="${esc(key)}"`)) + schalter(st === "aus", "🗃️", "Aussortiert", `data-qgaus="${esc(key)}"`, "b-aussort") + schalter(st === "pause", "⏸️", "Pausiert", `data-qgpause="${esc(key)}"`, "b-pause");
}
function grammatikTopf(specs, themen) {
  const topf = [];
  specs.forEach((sp, gi) => {
    if (sp.verben) sp.verben.forEach((inf) => {
      const v = ALLE_VERBEN.find((x) => x.inf === inf); if (!v) return;
      [0, 1, 2, 3, 4, 5].forEach((p) => topf.push({ gruppe: gi, key: `verb:${inf}:${p}`, bau: () => gStufe(verbAufgabe(v, p), `verb:${inf}:${p}`, "wort") }));
      VERB_SAETZE.filter((x) => x.inf === inf).forEach((x) => topf.push({ gruppe: gi, key: vsKey(x), bau: () => vsatzAufgabe(x) }));
    });
    if (sp.artikel) {
      let liste = themen ? ARTIKEL_NOMEN.filter((a) => themen.includes("tw_" + a.thema) || themen.includes("tp_" + a.thema)) : ARTIKEL_NOMEN;
      if (liste.length < 6) liste = ARTIKEL_NOMEN;
      liste.forEach((a) => topf.push({ gruppe: gi, key: artKey(a), bau: () => gStufe(artikelAufgabe(a), artKey(a), "wort") }));
    }
    if (sp.ce) CE_CI_SONO.forEach((x) => topf.push({ gruppe: gi, key: ceKey(x), bau: () => gStufe(ceAufgabe(x), ceKey(x), "satz") }));
    if (sp.zahlen) ZAHLEN_POOL.forEach((n) => topf.push({ gruppe: gi, key: "zahl:" + n, bau: () => zahlAufgabe(n) }));
    if (sp.luecke && LUECKEN[sp.luecke]) LUECKEN[sp.luecke].saetze.forEach((x) => topf.push({ gruppe: gi, key: lkKey(sp.luecke, x), bau: () => gStufe(lueckeAufgabe(sp.luecke, x), lkKey(sp.luecke, x), "satz") }));
  });
  return topf;
}
// Zieht n Aufgaben – abwechselnd aus jedem Grammatik-Schwerpunkt, damit ein großer (z. B. Zahlen) die anderen nicht verdrängt
function ausTopf(topf, n) {
  topf = gNurOffen(topf, (x) => x.key); // was sitzt (bis zum Termin) oder aussortiert ist, bleibt draußen
  const gruppen = Object.values(topf.reduce((g, x) => ((g[x.gruppe || 0] = g[x.gruppe || 0] || []).push(x), g), {})).map(mischen);
  const aus = [];
  for (let i = 0; aus.length < n && gruppen.some((g) => g.length); i++) {
    const g = gruppen[i % gruppen.length]; if (!g.length) continue;
    const x = gewichtetZiehen(g, (y) => gGewicht(y.key), 1)[0];
    g.splice(g.indexOf(x), 1); aus.push(x);
  }
  return mischen(aus).map((x) => x.bau());
}
function uebungStarten(titel, specs, zurueck, nochmal) {
  quizStarten({ aufgaben: ausTopf(grammatikTopf(specs), 10), pos: 0, punkte: 0, zurueck, titel, nochmal });
}

// ---------- Thema üben: ein Thema auswählen, gemischte Aufgaben (Hören, Diktat, Lückensätze, Zahlen, Uhrzeit) ----------
// Uhrzeit auf Italienisch: 14:30 → „Sono le due e mezza“
function uhrText(h, m) {
  if (m > 30) return uhrText((h + 1) % 24, 0) + (m === 45 ? " meno un quarto" : " meno " + zahlwort(60 - m));
  const h12 = h % 12 || 12;
  const stunde = h === 0 ? "È mezzanotte" : h === 12 ? "È mezzogiorno" : h12 === 1 ? "È l'una" : "Sono le " + zahlwort(h12);
  return stunde + (m === 0 ? "" : m === 15 ? " e un quarto" : m === 30 ? " e mezza" : " e " + zahlwort(m));
}
function uhrAufgabe(h, m) {
  const key = `uhr:${h}:${m}`, zeit = `${h}:${String(m).padStart(2, "0")}`, richtig = uhrText(h, m);
  const nahe = [[h, (m + 15) % 60], [(h + 1) % 24, m], [h, m === 30 ? 15 : 30], [(h + 23) % 24, m], [h, m === 45 ? 15 : 45]]
    .map(([a, b]) => uhrText(a, b)).filter((t, i, l) => t !== richtig && l.indexOf(t) === i);
  return {
    frage: `<div class="leise">Wie spät ist es? Sag es auf Italienisch:</div><div class="gross" style="font-size:44px">🕐 ${zeit}</div>`,
    optionen: mischen([richtig, ...mischen(nahe).slice(0, 3)]), richtig, sprechen: richtig, erklaerung: `${zeit} = ${richtig}`,
    beiAntwort: (ok) => gBewerte(key, ok), nichtGewusst: () => gBewerte(key, false), sicher: () => gSicher(key), gKey: key
  };
}
const UHR_ZEITEN = [];
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 0].forEach((h) => [0, 15, 30, 45, 10, 20].forEach((m) => UHR_ZEITEN.push([h, m])));
// 🧭 Thema üben starten (themaueben/<Thema>) – ohne Thema: zur Themenliste
function themaUebenSeite(arg) {
  const Th = arg && themaFinden(arg);
  if (!Th) return ersetzeDurch("themen");
  const zurueck = "thema/" + Th.id;
  // Genau wie „Heute üben → Wiederholen“ (derselbe Code), nur mit den Karten dieses Themas:
  // was dran ist, entscheidet allein der Lernstand der Karte (je Richtung) – keine neuen Karten, kein Zufall, nichts mit „Sitzt“.
  const liste = heuteWiederholenListe(new Set(themaAlleKarten(Th).map((k) => k.id)));
  if (!liste.length) { toast(wdhHeuteUebrig() ? "In diesem Thema ist gerade nichts zu wiederholen." : "Das Tageslimit für Wiederholungen ist für heute erreicht.", 3500); return ersetzeDurch(zurueck); }
  themaGeuebtMerken(Th.id);
  heuteAktiv = null;
  return kartenRunde(liste, { zurueck, ersetzen: true });
}

// ---------- Jede Karte gehört zu GENAU EINEM Thema (steht in data/karten.js: Thema und Art in der Zeile der Karte) ----------
function themaAlleKarten(Th) { return THEMA_KARTEN[Th.id] || []; }
// Thema und Art (Wort oder Phrase) einer Karte – daraus bauen sich Wörterbuch und Phrasenbuch von selbst
const themaVonKarte = (k) => THEMA_NACH_ID[k.thema] || null;
const istWortKarte = (k) => k.art === "W";
const themaWahlHtml = (id, wert) => `<select id="${id}" class="themawahl" aria-label="Thema"><option value="">Alle Themen</option>${THEMEN_LISTE.map((t) => `<option value="${t.id}"${t.id === wert ? " selected" : ""}>${t.sym} ${esc(t.name)}</option>`).join("")}</select>`;
function themaStand(Th) {
  const karten = themaAlleKarten(Th);
  const g = themaGefestigt({ _karten: karten });
  return { gesamt: karten.length, kennen: karten.filter((k) => !istNeu(k.id, "it-de") || istAussortiert(k.id, "it-de")).length, prozent: g.prozent };
}
// Zuletzt geübte Themen: S.themenGeuebt = { Thema: Zeitpunkt } (wird abgeglichen). „✨ Neues entdecken“ bei „Heute üben“
// nimmt neue Karten aus den zuletzt geübten Themen (höchstens 3). Noch nie ein Thema geübt → die ersten Themen der Liste.
function themaGeuebtMerken(id) { S.themenGeuebt = S.themenGeuebt || {}; S.themenGeuebt[id] = Date.now(); speichern(); }
// „Neues entdecken“ nimmt neue Karten aus den Themen, die du auf der Themen-Seite angehakt hast – abwechselnd aus allen.
const neuThemaAn = (id) => !!(S.neuThemen[id] && S.neuThemen[id].an);
function neuThemaSetzen(id, an) { S.neuThemen[id] = { an, zuletzt: Date.now() }; speichern(); }
const neuQuellThemen = () => THEMEN_LISTE.filter((t) => neuThemaAn(t.id));
// Karte, bei der noch keine Richtung begonnen oder eingeplant ist
const ganzNeu = (k) => { const alle = lernRichtungenKarte(k); return alle.length > 0 && alle.every((r) => istNeu(k.id, r)); };
// Vorbelegen: Themen, in denen du schon Karten kennst und es noch ganz neue gibt, sind angehakt (noch nichts begonnen: das erste Thema).
// Nur für Themen ohne Eintrag; zuletzt = 1: Jede eigene Wahl (auch von einem anderen Gerät) gilt vor dieser Vorbelegung.
function neuThemenVorbelegen() {
  const erster = !Object.keys(S.neuThemen).length; let neu = false;
  THEMEN_LISTE.forEach((Th) => {
    if (S.neuThemen[Th.id]) return;
    S.neuThemen[Th.id] = { an: themaStand(Th).kennen > 0 && ohneAussortierte(themaAlleKarten(Th)).some(ganzNeu), zuletzt: 1 }; neu = true;
  });
  if (erster && !THEMEN_LISTE.some((t) => neuThemaAn(t.id))) S.neuThemen[THEMEN_LISTE[0].id] = { an: true, zuletzt: 1 };
  if (neu) speichern();
}
function geuebtText(id) {
  const z = (S.themenGeuebt || {})[id]; if (!z) return "";
  const t = Math.round((startDesTages(Date.now()) - startDesTages(z)) / TAG);
  return t <= 0 ? "heute geübt" : t === 1 ? "gestern geübt" : `vor ${t} Tagen geübt`;
}
function themenSeite() {
  setzeKopf("📚 Themen", "start");
  heuteAktiv = null;
  const faellig = new Set(faelligeKarten().map((x) => x.k.id));
  zeige(`
    <div class="liste">${aussortiertZeileHtml()}${pausiertZeileHtml()}</div>
    <p>Thema antippen = alle Karten des Themas, <b>🧭 Thema üben</b> und <b>✨ neue Karten entdecken</b>. Mit dem <b>Häkchen</b> vorn bestimmst du, aus welchen Themen „Heute üben → Neues entdecken“ neue Karten nimmt (abwechselnd aus allen angehakten Themen).</p>
    <div class="liste">${THEMEN_LISTE.map((Th) => {
      const st = themaStand(Th), f = themaAlleKarten(Th).filter((k) => faellig.has(k.id)).length, g = geuebtText(Th.id);
      return `<button class="zeile g-zeile" data-gehe="thema/${Th.id}"><span class="haken haken-gross" data-neuthema="${Th.id}" role="checkbox" aria-checked="${neuThemaAn(Th.id)}" title="Aus diesem Thema neue Karten bei „Neues entdecken“">${neuThemaAn(Th.id) ? "✓" : ""}</span><span class="sym">${Th.sym}</span><span class="mitte">${esc(Th.name)}<small>${st.kennen} von ${st.gesamt} Karten kennengelernt · ${st.prozent} % sitzen fest${f ? ` · <b>${f} fällig</b>` : ""}${g ? ` · ${g}` : ""}</small>${kursBalken(st.prozent)}</span><span class="pfeil">›</span></button>`;
    }).join("")}</div>
    <p class="leise">Karten, die du bei „Neues entdecken“ oder im Thema kennenlernst, kommen ins Lernen und werden bei „Heute üben“ wie alle anderen wiederholt.</p>`);
}
// Kartengruppen eines Themas (Wörter und Phrasen) – antippen = Gruppe ansehen, „✨ Sinnvoll erweitern“
const themaGruppenIds = (Th) => { return ["tw_", "tp_"].map((v) => v + Th.id).filter((id) => GRUPPE_NACH_ID[id] && GRUPPE_NACH_ID[id].eintraege.length); };
function themaGruppenHtml(Th) {
  const ids = themaGruppenIds(Th);
  if (!ids.length) return "";
  return `<h2>🗂️ Kartengruppen</h2><p class="leise" style="margin-top:-6px">Gruppe antippen = ihre Karten ansehen und „✨ Sinnvoll erweitern“.</p>
    <div class="liste">${ids.map((id) => { const g = GRUPPE_NACH_ID[id]; return `<button class="zeile" data-gehe="kategorie/${encodeURIComponent(id)}"><span class="sym">${g.icon || "🗂️"}</span><span class="mitte">${esc(g.kurz || g.name)}<small>${id.startsWith("tw_") ? "einzelne Wörter" : "Phrasen und Sätze"} · ${g.eintraege.length} Karten</small></span><span class="pfeil">›</span></button>`; }).join("")}</div>`;
}
function themaSeite(id) {
  const Th = themaFinden(id); if (!Th) return geheZu("themen");
  setzeKopf(`${Th.sym} ${Th.name}`, "themen");
  heuteAktiv = null;
  const st = themaStand(Th), karten = themaAlleKarten(Th);
  const neueKarten = ohneAussortierte(karten).filter(ganzNeu).length;
  const zust = (k) => {
    if (istAussortiert(k.id)) return "🗃️ aussortiert";
  if (istPausiert(k.id)) return "⏸️ pausiert";
    return RICHTUNGEN.filter((r) => richtungOk(k, r)).map((r) => { const z = zustand(k.id, r); return z ? `${RICHTUNG_SYM[r]} ${istAussortiert(k.id, r) ? "🗃️" : istPausiert(k.id, r) ? "⏸️" : STUFEN_NAMEN[stufeVon(z)]}` : ""; }).filter(Boolean).join(" · ") || "✨ neu";
  };
  zeige(`
    <button class="btn voll" id="thUeben" style="min-height:60px;font-size:19px">🧭 Thema üben</button>
    <p class="leise" style="margin-top:4px">Wiederholt die fälligen Karten dieses Themas – genau wie „Heute üben → Wiederholen“. Welche Karte dran ist, entscheidet nur ihr Lernstand.</p>
    ${neueKarten ? `<button class="btn zweit voll" id="thNeu" style="margin-top:8px">✨ Neue Karten entdecken (${neueKarten} neu im Thema)</button><p class="leise" style="margin-top:4px">Bis zu ${EXTRA_NEUE} Karten, jede nur einmal – sie kommen dann ins Lernen. Sie zählen zu deinen neuen Karten des Tages, aber ohne Sperre.</p>` : ""}
    <div class="fortschritt"><span>${st.kennen} von ${st.gesamt} Karten kennengelernt · ${st.prozent} % sitzen fest</span>${kursBalken(st.prozent)}</div>
    ${themaGruppenHtml(Th)}
    <h2>Alle Karten (${karten.length})</h2>
    <div class="liste">${karten.map((k) => `<button class="zeile" data-gehe="wort/${encodeURIComponent(k.id)}"><span class="mitte">${esc(k.it)}<small>${esc(k.de)} · ${zust(k)}</small></span><span class="pfeil">›</span></button>`).join("")}</div>`);
  document.getElementById("thUeben").onclick = () => geheZu("themaueben/" + Th.id);
  const tn = document.getElementById("thNeu");
  if (tn) tn.onclick = () => {
    const liste = reihumKarten([ohneAussortierte(karten).filter(ganzNeu)], EXTRA_NEUE * 4); // Puffer: „Sitzt“ und „Aussortieren“ zählen nicht mit
    if (!liste.length) return toast("In diesem Thema gibt es keine neuen Karten mehr.", 3000);
    themaGeuebtMerken(Th.id); heuteAktiv = null;
    kartenRunde(liste, { zurueck: "thema/" + Th.id, entdecken: true, limit: EXTRA_NEUE, neuKeys: new Set(liste.map((x) => schluessel(x.k.id, x.r))) });
  };
}
// ---------- Eigene Karten: aus Claudes Vorschlägen per Knopf hinzugefügt ----------
// S.eigeneKarten["<UUID>"] = { it, de, thema (UUID eines Themas), niveau (A1 oder A2), art (W oder P), zuletzt, geloescht }
// Sie werden beim Start in ihr Thema einsortiert und kommen sofort zum Üben dran.

function eigeneKartenEinbauen() {
  Object.entries(S.eigeneKarten || {}).forEach(([id, e]) => {
    if (e.geloescht || KARTE_NACH_ID[id]) return;
    const Th = THEMA_NACH_ID[e.thema] || AUFFANG_THEMA;
    const k = { it: e.it, de: e.de, id, thema: Th.id, niveau: e.niveau === "A2" ? "A2" : "A1", art: e.art === "W" ? "W" : "P" };
    ALLE_KARTEN.push(k); KARTE_NACH_ID[id] = k;
    GRUPPE_NACH_ID[(k.art === "W" ? "tw_" : "tp_") + Th.id].eintraege.push(k); themaKartenBilden(Th.id);
  });
}
// Wort oder Phrase für eine NEUE Karte vorschlagen (die vorhandenen Karten tragen ihre Art in karten.js). Ein „Wort“ ist, was auf Deutsch
// ein Wort ist (fare la spesa = einkaufen), ein einzelnes italienisches Wort oder Artikel + Nomen (il caffè macchiato). Sätze und Fragen sind Phrasen.
function kartenArt(it, de) {
  it = String(it || "").trim();
  if (/[.?!…]$/.test(it)) return "P";
  const artikelDe = /^(der|die|das|ein|eine|einen|einem|einer|dem|den|des)\s+/i;
  const alt = String(de || "").replace(/\([^)]*\)/g, "").split(/[\/,;]/).map((s) => s.trim().replace(artikelDe, "").replace(/^(sich|zu)\s+/i, "")).filter(Boolean);
  const itWoerter = it.replace(/\b(l'|un'|d')/gi, "").split(/\s+/).filter((w) => !/^(il|lo|la|i|gli|le|un|uno|una)$/i.test(w));
  return (alt.length > 0 && alt.every((a) => !/\s/.test(a))) || itWoerter.length === 1 || (/^(il|lo|la|l'|i|gli|le|un|uno|una|un')/i.test(it) && it.split(/\s+/).length <= 3) ? "W" : "P";
}
// Gibt es diesen Satz schon als Karte? (gleicher italienischer Text)
const karteMitText = (it) => ALLE_KARTEN.find((k) => k.it.toLowerCase().trim() === String(it).toLowerCase().trim());
// Karte sofort zum Üben einplanen (beide Richtungen), falls sie noch nie dran war
function karteEinplanen(id) {
  LERN_RICHTUNGEN.forEach((r) => {
    const key = schluessel(id, r);
    if (!S.karten[key]) S.karten[key] = { ease: 2.5, intervall: 0, wdh: 0, faellig: Date.now(), richtig: 0, falsch: 0, vergessen: 0, zuletzt: Date.now() }; // gilt beim ersten Bewerten als ganz neu
  });
}
function eigeneKarteHinzufuegen(v) {
  const ti = satzTeile(v.it), td = satzTeile(v.de || "");
  if (ti.length > 1 && ti.length === td.length) { // mehrere Sätze → jeder Satz eine eigene Karte
    let neu = 0;
    ti.forEach((it, i) => { if (!karteMitText(it)) { neu++; eigeneKarteHinzufuegen({ ...v, it, de: td[i], still: true }); } else karteEinplanen(karteMitText(it).id); });
    speichern();
    return toast(neu ? `➕ ${neu} Karten aufgenommen – jeder Satz einzeln, damit du sie schreiben und sprechen kannst.` : "Diese Sätze gibt es schon als Karten – sie kommen jetzt beim Üben dran.", 4000);
  }
  const da = karteMitText(v.it);
  if (da) { karteEinplanen(da.id); speichern(); return toast("Diese Karte gibt es schon – sie kommt jetzt beim Üben dran.", 3000); }
  const id = neueUuid();
  S.eigeneKarten = S.eigeneKarten || {};
  S.eigeneKarten[id] = { it: v.it, de: v.de, thema: THEMA_NACH_ID[v.thema] ? v.thema : AUFFANG_THEMA.id, niveau: v.niveau === "A2" ? "A2" : "A1", art: v.art || kartenArt(v.it, v.de), zuletzt: Date.now() };
  eigeneKartenEinbauen(); karteEinplanen(id); speichern();
  const g = themaVonKarte(KARTE_NACH_ID[id]);
  if (v.still) return;
  toast(`➕ Als Karte aufgenommen${g ? " – bei „" + g.name + "“" : ""}. Sie kommt gleich beim Üben dran.`, 3500);
}
// Knopf „Als Karte üben“ – zeigt „✓ ist dabei“, wenn es die Karte schon gibt
function karteKnopf(v, text) {
  const k = karteMitText(v.it), ti = satzTeile(v.it);
  if (k && RICHTUNGEN.some((r) => zustand(k.id, r))) return `<span class="leise rm-dabei">✓ als Karte dabei</span>`;
  if (ti.length > 1 && ti.every((t) => { const x = karteMitText(t); return x && RICHTUNGEN.some((r) => zustand(x.id, r)); })) return `<span class="leise rm-dabei">✓ als Karten dabei</span>`;
  return `<button class="btn zweit rm-karte" data-neukarte="${esc(JSON.stringify({ it: v.it, de: v.de, thema: v.thema || "" }))}">➕ ${text || "Als Karte üben"}</button>`;
}
// Wie viel eines Themas sitzt wirklich? Anteil der Karten (in den eingestellten Richtungen), die erst in einem halben Jahr oder später
// wiederkommen. Dazu „im Lernen“: schon einmal gewusst, aber noch nicht fest.
function festTeil(eintraege, istFest, istLernen) {
  let fest = 0, lernen = 0;
  eintraege.forEach((x) => { if (istFest(x)) fest++; else if (istLernen(x)) lernen++; });
  return { gesamt: eintraege.length, fest, lernen };
}
function themaGefestigt(L) { // L._karten = Karten des Themas (oder aller Themen)
  const richt = richtungenFuer(S.einstellungen.richtung);
  const paare = (L._karten || []).flatMap((k) => richt.map((r) => zustand(k.id, r)));
  const karten = festTeil(paare, (z) => stufeVon(z) === 4, (z) => z && z.wdh > 0);
  const anteil = (feld) => (karten.gesamt ? Math.floor((100 * karten[feld]) / karten.gesamt) : 0);
  return { karten, gesamt: karten.gesamt, fest: karten.fest, prozent: anteil("fest"), lernenProzent: anteil("lernen") };
}
// über alle Themen (jede Karte nur einmal gezählt)
function gesamtGefestigt() {
  return themaGefestigt({ _karten: [...new Map(THEMEN_LISTE.flatMap(themaAlleKarten).map((k) => [k.id, k])).values()] });
}
