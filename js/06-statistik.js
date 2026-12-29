// ---------- Lernstand: die vier Zahlen oben auf der Startseite ----------
// "Kann ich sicher" gedrückt? (Ältere Markierungen ohne Kennzeichen: schon ½ Jahr Abstand nach höchstens 3 Wiederholungen)
const istSicher = (id, r) => stufeVon(zustand(id, r)) === 4;
let standSuche = ""; // Suchtext bleibt erhalten, wenn man von der Karte zurückkommt
// Zeile einer Lernstands-Liste: Vorschau mit Lernstufe – Antippen öffnet die Karte (dort alle Einstellungen)
function standZeile(k, r) {
  const z = zustand(k.id, r), st = stufeVon(z);
  const tage = z ? Math.max(0, Math.round((z.faellig - Date.now()) / TAG)) : 0;
  const wann = !z ? "neu" : z.faellig <= Date.now() ? "heute dran" : tage <= 1 ? "kommt morgen wieder" : `kommt in ${tage < 60 ? tage + " Tagen" : Math.round(tage / 30) + " Monaten"} wieder`;
  const vorne = r === "it-de" || r === "it-de-h" ? k.it : k.de, hinten = r === "it-de" || r === "it-de-h" ? k.de : k.it;
  return `<button class="zeile" data-gehe="wort/${encodeURIComponent(k.id)}"><span class="mitte">${st === 4 ? "✓ " : ""}${esc(vorne)}<small>${esc(hinten)} · ${RICHTUNG_SYM[r]} ${st === 4 ? "sitzt" : punkteHtml(st) + " " + STUFEN_NAMEN[st]} · ${wann}${istNuss(k.id) ? " · " + NUSS_ICON : ""}</small></span><span class="pfeil">›</span></button>`;
}
function standSeite(art) {
  if (art === "faellig") return standFaellig();
  if (art === "serie") return standSerie();
  const r = art === "sagen" ? "de-it" : art === "schreiben" ? "de-it-s" : art === "hoeren" ? "it-de-h" : "it-de";
  setzeKopf(art === "sagen" ? "Kann ich selbst sagen" : art === "schreiben" ? "Kann ich schreiben" : art === "hoeren" ? "Verstehe ich beim Hören" : "Verstehe ich", "start");
  zeige(`
    ${umschalter("standArt", r === "it-de" ? "verstehen" : art, [["verstehen", "👁️ Lesen"], ["hoeren", "🎧 Hören"], ["sagen", "🗣️ Sprechen"], ["schreiben", "✍️ Schreiben"]])}
    <p>Hier stehen alle Karten, die du schon gut kannst (${RICHTUNG_NAME[r]}). Sie kommen nur noch selten dran – immer dann, wenn sie wieder fällig sind.</p>
    <p class="leise">Karte antippen = Karte ansehen. Dort kannst du alles einstellen: ✓ sitzt, ↺ nochmal lernen, ${NUSS_ICON} harte Nuss, 🗃️ aussortieren. Sortiert danach, wann die Karte wiederkommt.</p>
    <button class="btn zweit voll" data-gehe="lernen/${art === "verstehen" || art === "faellig" || art === "serie" ? "verstehen" : art}" style="margin-bottom:8px">📚 Karten im Lernen ansehen (wann kommt welche dran)</button>
    <input type="search" id="ssuche" placeholder="Suchen …" autocomplete="off" value="${esc(standSuche)}">
    <div class="liste" id="sliste"></div>`);
  const feld = document.getElementById("ssuche"), aus = document.getElementById("sliste");
  const n = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const zeichnen = () => {
    standSuche = feld.value; const q = n(feld.value.trim());
    const liste = ALLE_KARTEN.filter((k) => istGelernt(k.id, r) && !istAussortiert(k.id) && richtungOk(k, r))
      .filter((k) => !q || n(k.it).includes(q) || n(k.de).includes(q))
      .sort((a, b) => zustand(a.id, r).faellig - zustand(b.id, r).faellig || a.it.localeCompare(b.it, "it"));
    aus.innerHTML = liste.length ? liste.map((k) => standZeile(k, r)).join("")
      : `<p class="leise">${q ? "Nichts gefunden." : "Noch keine Karte. Eine Karte zählt hier, sobald sie erst nach 3 oder mehr Tagen wiederkommen muss."}</p>`;
  };
  feld.oninput = zeichnen; zeichnen();
  $app.querySelectorAll("#standArt button").forEach((b) => (b.onclick = () => ersetzeDurch("stand/" + b.dataset.w)));
}
// ---------- Karten im Lernen: wann kommt welche Karte dran? ----------
// Zeigt je Richtung alle Karten, die du gerade lernst (begonnen, nicht „Sitzt“, nicht aussortiert).
// Fällige kommen zuerst. Ist nichts fällig und du übst „Trotzdem“, entscheidet das Gewicht – daraus kommt die Prozentzahl.
function lernenSeite(art) {
  art = ["verstehen", "hoeren", "sagen", "schreiben"].includes(art) ? art : "verstehen";
  const r = art === "sagen" ? "de-it" : art === "schreiben" ? "de-it-s" : art === "hoeren" ? "it-de-h" : "it-de";
  setzeKopf("Karten im Lernen", "statistik");
  const jetzt = Date.now();
  const lernend = ALLE_KARTEN.filter((k) => zustand(k.id, r) && richtungOk(k, r) && !istAussortiert(k.id, r))
    .map((k) => { const z = zustand(k.id, r), st = kartenStand(k.id, r); return { k, z, faellig: z.faellig <= jetzt, sicher: st.sicher, w: lernGewicht(st) }; });
  const imLernen = lernend.filter((x) => !x.sicher), sitzt = lernend.length - imLernen.length;
  const fallig = imLernen.filter((x) => x.faellig).length;
  const summe = imLernen.filter((x) => !x.faellig).reduce((a, x) => a + x.w, 0);
  zeige(`
    ${umschalter("lernenArt", art, [["verstehen", "👁️ Lesen"], ["hoeren", "🎧 Hören"], ["sagen", "🗣️ Sprechen"], ["schreiben", "✍️ Schreiben"]])}
    <div class="statistik"><button style="cursor:default"><b>${imLernen.length}</b><span>Karten lernst du gerade (${RICHTUNG_NAME[r]}) – davon ${fallig} fällig${sitzt ? ` · ${sitzt} sitzen fest` : ""}</span></button></div>
    <p class="leise">Was fällig ist, kommt zuerst dran (das Wackeligste vorn). Ist nichts fällig und du übst „Trotzdem“, zeigt die Prozentzahl, wie wahrscheinlich die Karte als Nächstes kommt – junge, wackelige Karten oft, fast gefestigte selten, „Sitzt“ und Aussortiertes nie. Karte antippen = Karte ansehen.</p>
    <input type="search" id="lsuche" placeholder="Suchen …" autocomplete="off" value="${esc(standSuche)}">
    <div class="liste" id="lliste"></div>`);
  const feld = document.getElementById("lsuche"), aus = document.getElementById("lliste");
  const n = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const zeichnen = () => {
    standSuche = feld.value; const q = n(feld.value.trim());
    const liste = imLernen.filter((x) => !q || n(x.k.it).includes(q) || n(x.k.de).includes(q))
      .sort((a, b) => (b.faellig - a.faellig) || (b.w - a.w) || a.k.it.localeCompare(b.k.it, "it"));
    aus.innerHTML = liste.length ? liste.map((x) => {
      const tage = Math.max(0, Math.round((x.z.faellig - jetzt) / TAG));
      const wann = x.faellig ? "fällig – kommt zuerst" : `kommt in ${tage <= 1 ? "1 Tag" : tage < 60 ? tage + " Tagen" : Math.round(tage / 30) + " Monaten"}`;
      const p = !x.faellig && summe > 0 ? Math.round((x.w / summe) * 1000) / 10 : null;
      const chance = x.faellig ? "" : p == null ? "" : x.w <= 0 ? " · bei „Trotzdem“: nie" : ` · bei „Trotzdem“: ${p.toLocaleString("de-DE", { maximumFractionDigits: 1 })} %`;
      const vorne = r === "it-de" || r === "it-de-h" ? x.k.it : x.k.de, hinten = r === "it-de" || r === "it-de-h" ? x.k.de : x.k.it, st = stufeVon(x.z);
      return `<button class="zeile" data-gehe="wort/${encodeURIComponent(x.k.id)}"><span class="mitte">${esc(vorne)}<small>${esc(hinten)} · ${punkteHtml(st)} ${STUFEN_NAMEN[st]} · ${wann}${chance}${istNuss(x.k.id) ? " · " + NUSS_ICON : ""}</small></span></button>`;
    }).join("") : `<p class="leise">${q ? "Nichts gefunden." : "Hier ist noch keine Karte im Lernen."}</p>`;
  };
  feld.oninput = zeichnen; zeichnen();
  $app.querySelectorAll("#lernenArt button").forEach((b) => (b.onclick = () => ersetzeDurch("lernen/" + b.dataset.w)));
}
// 🎧 Nur hören: Ist der Schalter an, werden 👁️-Karten, die man schon einmal gelesen verstanden hat, als 🎧 hören geübt
// (eigener Lernstand). Ist er aus, bleiben 🎧-Termine für die Hörübungen und kommen nicht in die Karteikarten-Runden.
const hoerBereit = (id) => { const z = zustand(id, "it-de"); return !!zustand(id, "it-de-h") || !!(z && z.wdh >= 1); };
// 🎧 hat einen EIGENEN Lernstand. Eine 👁️-Karte wird deshalb nur dann als 🎧 gezeigt, wenn 🎧 selbst dran ist (fällig bzw. bei „Fehler“ schwach)
// oder 🎧 noch nie begonnen wurde. Sonst käme die Karte nach jeder Antwort sofort wieder – denn bewertet wird nur 🎧, der 👁️-Termin bleibt stehen.
function hoerUmwandeln(liste, schwach = false) {
  if (!nurHoeren()) return liste.filter((x) => x.r !== "it-de-h");
  const schon = new Set(), aus = [];
  liste.forEach((x) => {
    let r = x.r;
    if (x.r === "it-de" && hoerBereit(x.k.id) && !istWeg(x.k.id, "it-de-h")) {
      const z = zustand(x.k.id, "it-de-h");
      if (z && !(schwach ? kartenSchwach(z) : z.faellig <= Date.now())) return; // 🎧 ist gerade nicht dran
      r = "it-de-h";
    }
    const s = schluessel(x.k.id, r);
    if (!schon.has(s)) { schon.add(s); aus.push(r === x.r ? x : { k: x.k, r }); }
  });
  return aus;
}
// Runde mischen und dabei die Varianten derselben Karte (👁️/🗣️/✍️) auseinanderziehen: mindestens zwei andere Karten dazwischen
function verteilen(liste) {
  const rest = mischen(liste), aus = [];
  while (rest.length) {
    const zuletzt = aus.slice(-2).map((x) => x.k.id);
    let i = rest.findIndex((x) => !zuletzt.includes(x.k.id)); if (i < 0) i = 0;
    aus.push(rest.splice(i, 1)[0]);
  }
  return aus;
}
let faelligCache = null;
function faelligeKarten() {
  // Zwischenspeicher: eine Seite fragt oft mehrmals – neu gerechnet wird erst nach einer Änderung oder nach 5 Sekunden
  const schl = datenStand + "|" + nurHoeren() + "|" + (S.einstellungen.wdhProTag || 200);
  if (faelligCache && faelligCache.schl === schl && Date.now() - faelligCache.zeit < 5000) return faelligCache.wert.slice();
  const wert = faelligeKartenBerechnen(); faelligCache = { schl, zeit: Date.now(), wert };
  return wert.slice();
}
// „Heute üben“: die fälligen Karten, ggf. mit „Nur hören“ umgewandelt
function faelligeKartenBerechnen() { return hoerUmwandeln(faelligSortiert()); }
// die fälligen Karten-Richtungen in der Reihenfolge von „Heute üben“ (auch die echten 🎧-Termine) – „Hören üben“ nimmt davon nur 🎧
function faelligSortiert() {
  const jetzt = Date.now();
  const roh = Object.entries(S.karten).filter(([key, z]) => { const [id, r] = key.split("|"); return z.faellig <= jetzt && KARTE_NACH_ID[id] && !istWeg(id, r) && richtungOk(KARTE_NACH_ID[id], r); });
  const rueckstau = roh.length > 1.5 * (S.einstellungen.wdhProTag || 200);
  const sortiert = roh
    // zuerst Karten im Lernen (nach Zeit), dann Wiederholungen: Wackeligstes zuerst (kleinste Wahrscheinlichkeit R);
    // bei großem Rückstau umgekehrt – erst das gerade noch Gewusste retten, das geht schnell
    .map(([key, z]) => [key, z, istLernstatus(fsrsBereit(z)) ? -1 : abrufR(z)])
    .sort((a, b) => (a[2] < 0 || b[2] < 0) ? (a[2] < 0 && b[2] < 0 ? a[1].faellig - b[1].faellig : a[2] < 0 ? -1 : 1) : (rueckstau ? b[2] - a[2] : a[2] - b[2]))
    .map(([key]) => { const [id, r] = key.split("|"); return { k: KARTE_NACH_ID[id], r }; });
  return sortiert;
}
function standFaellig() {
  setzeKopf("Heute wiederholen", "start");
  const liste = faelligeKarten();
  zeige(`
    <p>Diese Karten sind heute wieder dran. Wiederholen im richtigen Moment – kurz bevor man etwas vergisst – bringt am meisten.</p>
    ${liste.length ? `<button class="btn voll" id="sWdh" style="min-height:56px;font-size:18px">▶ Jetzt ${liste.length > 30 ? "30 davon" : "alle " + liste.length} wiederholen</button>` : `<div class="meldung gut">🎉 Heute ist nichts mehr zu wiederholen.</div>`}
    <div class="liste" style="margin-top:12px">${liste.map((x) => standZeile(x.k, x.r)).join("")}</div>`);
  const b = document.getElementById("sWdh");
  if (b) b.onclick = () => {
    const l = verteilen(liste.slice(0, Math.min(30, wdhHeuteUebrig())));
    kartenRunde(l, { zurueck: "start" });
  };
}
function standSerie() {
  setzeKopf("Tage am Stück", "start");
  const tag = (d) => d.toISOString().slice(0, 10);
  // Raster: 5 Wochen, beginnend mit einem Montag
  const start = new Date(); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 28);
  const zellen = [];
  for (let i = 0; i < 35; i++) {
    const t = new Date(start); t.setDate(start.getDate() + i);
    const k = tag(t), zukunft = k > heute();
    zellen.push(`<span class="ktag${S.tage[k] ? " geuebt" : ""}${k === heute() ? " heute" : ""}${zukunft ? " zukunft" : ""}" title="${k}">${t.getDate()}</span>`);
  }
  const gesamt = Object.keys(S.tage).length;
  zeige(`
    <p>Du hast <b>${serie()} Tage am Stück</b> geübt${S.tage[heute()] ? ", heute schon mit dabei" : " – heute fehlt noch"}. Insgesamt an <b>${gesamt} Tagen</b>.</p>
    <div class="kalender"><b>Mo</b><b>Di</b><b>Mi</b><b>Do</b><b>Fr</b><b>Sa</b><b>So</b>${zellen.join("")}</div>
    <p class="leise">Grün = an diesem Tag geübt. Schon ein paar Minuten am Tag zählen – lieber täglich kurz als selten lang.</p>
    ${S.tage[heute()] ? "" : `<button class="btn voll" data-gehe="heute">▶ Heute üben</button>`}`);
}

// ---------- Lernkurve: was kann ich wirklich – und wie schnell lerne ich? ----------
// Abrufwahrscheinlichkeit einer Karte (Vergessenskurve): Der Abstand ist so gewählt, dass man die Karte zum Termin
// noch zu etwa 90 % weiß. Berechnet mit der Stabilität (siehe abrufR).
function abrufW(z, zeitpunkt) {
  if (!z || !z.wdh) return 0;
  return abrufR(z, zeitpunkt);
}
// Rückblick für Tage vor der Aufzeichnung: frühere Wiederholungen grob nachbilden (Abstände wie bei „Gut“)
const STANDARD_ABSTAENDE = [1, 3, 8, 20, 50, 125, 313];
function abrufWDamals(z, zeitpunkt) {
  if (!z || !z.wdh || !z.zuletzt) return 0;
  let t = z.zuletzt, k = z.wdh, abstand = Math.max(1, z.intervall);
  while (k >= 1) {
    if (t <= zeitpunkt) return Math.pow(0.9, (zeitpunkt - t) / TAG / abstand);
    k--; if (k < 1) break;
    abstand = STANDARD_ABSTAENDE[k - 1] || 1; // Abstand nach der k-ten Wiederholung
    t -= abstand * TAG;
  }
  return 0; // damals noch nicht gelernt
}
let A1_IDS = null;
// Aussortierte Karten einer Richtung (ganz aussortiert oder nur für diese Richtung) – gelten als gewusst
function aussortiertGewusst(r) {
  const ids = new Set();
  Object.entries(S.aussortiert || {}).forEach(([key, x]) => { if (!x || !x.aus || x.bis) return; const [id, rr] = key.split("|"); if (KARTE_NACH_ID[id] && (!rr || rr === r)) ids.add(id); });
  return [...ids];
}
// A1-Stoff = Karten aller Themen (außer den Themen, die nicht zum A1-Ziel zählen)
const a1Ids = () => A1_IDS || (A1_IDS = new Set(ALLE_KARTEN.filter((k) => k.niveau === "A1").map((k) => k.id)));
// Wie viele Karten könntest du zu diesem Zeitpunkt abrufen? (Summe der Wahrscheinlichkeiten)
function wortschatzMessen(zeitpunkt = Date.now(), damals = false) {
  const f = damals ? abrufWDamals : abrufW, a1 = a1Ids(), zr = a1Richtungen();
  let itde = 0, deit = 0, inA1 = 0;
  for (const key in S.karten) {
    const [id, r] = key.split("|"); if (!KARTE_NACH_ID[id] || istWeg(id, r) || !richtungOk(KARTE_NACH_ID[id], r)) continue; // aussortierte: unten mit 100 % · lange Sätze nicht für sagen
    const p = f(S.karten[key], zeitpunkt);
    if (r === "it-de") itde += p; else if (r === "de-it") deit += p; // ✍️ schreiben zählt nicht doppelt als „sagen“
    if (a1.has(id) && zr.includes(r)) inA1 += p; // nur die Richtungen des A1-Ziels (lesen, sprechen, schreiben, hören)
  }
  // Aussortiertes weiß man – zählt voll mit (auch ohne Wiederholen), je Richtung einzeln:
  // nur für die Richtungen, für die es aussortiert ist (ganze Karte = alle), und nur wenn die Richtung zum Ziel gehört und bei der Karte möglich ist
  const aIt = aussortiertGewusst("it-de"), aDe = aussortiertGewusst("de-it");
  itde += aIt.length; deit += aDe.length;
  zr.forEach((r) => { inA1 += aussortiertGewusst(r).filter((id) => a1.has(id) && richtungOk(KARTE_NACH_ID[id], r)).length; });
  return { itde: Math.round(itde), deit: Math.round(deit), a1: Math.round(inA1) };
}
// A1 gilt als erreicht, wenn 90 % des A1-Stoffs (Karten in den geübten Richtungen) abrufbar sind
// Stand und Ziel beziehen sich auf dieselben Richtungen: die eingestellten Lernrichtungen plus 🎧 hören –
// und das Ziel zählt nur Richtungen, die bei der Karte überhaupt möglich sind (z. B. kein Sprechen bei sehr kurzen Wörtern)
const a1Richtungen = () => [...new Set([...richtungenFuer(S.einstellungen.richtung), "it-de-h"])];
const a1Ziel = () => { const zr = a1Richtungen(); let n = 0; a1Ids().forEach((id) => zr.forEach((r) => { if (richtungOk(KARTE_NACH_ID[id], r)) n++; })); return Math.round(n * 0.9); };
const tagMinus = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
// Tageswerte festhalten: heute gemessen, fehlende frühere Tage (seit dem ersten Übungstag) nachträglich geschätzt
function verlaufAktualisieren() {
  S.verlauf = S.verlauf || {};
  const vorher = JSON.stringify(S.verlauf[heute()] ? { ...S.verlauf[heute()], zeit: 0 } : null);
  const tage = Object.keys(S.tage || {}).sort();
  if (tage.length) for (let d = new Date(tage[0] + "T12:00:00"); d.toISOString().slice(0, 10) < heute(); d.setDate(d.getDate() + 1)) {
    const k = d.toISOString().slice(0, 10);
    if (!S.verlauf[k]) S.verlauf[k] = { ...wortschatzMessen(new Date(k + "T23:59:00").getTime(), true), geschaetzt: true, zeit: 0 };
  }
  S.verlauf[heute()] = { ...wortschatzMessen(), zeit: Date.now() };
  return JSON.stringify({ ...S.verlauf[heute()], zeit: 0 }) !== vorher; // true = hat sich geändert
}
function statSumme(von, bis) {
  let w = 0, wOk = 0, n = 0;
  Object.entries(S.statistik || {}).forEach(([d, geraete]) => { if (d >= von && d <= bis) Object.values(geraete).forEach((g) => { w += g.w; wOk += g.wOk; n += g.n; }); });
  return { w, wOk, n, quote: w ? Math.round((100 * wOk) / w) : null };
}
function lernAnalyse() {
  if (verlaufAktualisieren()) { try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(S)); } catch (e) {} }
  const v = S.verlauf, jetzt = v[heute()], summe = (x) => x.itde + x.deit;
  // Zuwachs pro Tag: Vergleich mit dem Stand vor (bis zu) 7 Tagen – für die Anzeige „Zuwachs pro Tag“
  const frueher = Object.keys(v).filter((d) => d < heute()).sort();
  const basis = frueher.find((d) => d >= tagMinus(7)) || frueher[0] || null;
  const spanne = basis ? Math.max(1, Math.round((Date.parse(heute()) - Date.parse(basis)) / TAG)) : 0;
  const tempo = basis ? (summe(jetzt) - summe(v[basis])) / spanne : null;
  // Prognose = Dreisatz: Stand-Zuwachs der letzten (bis zu) 14 Tage ergibt das Tempo, der Rest bis zum Ziel geteilt durch dieses Tempo die Tage.
  // 14 Tage glätten einzelne gute oder schlechte Tage; Aussortiertes zählt im Stand schon voll mit.
  const basis14 = frueher.find((d) => d >= tagMinus(14)) || frueher[0] || null;
  const spanne14 = basis14 ? Math.max(1, Math.round((Date.parse(heute()) - Date.parse(basis14)) / TAG)) : 0;
  const tempoA1 = basis14 ? (jetzt.a1 - v[basis14].a1) / spanne14 : null;
  const w7 = statSumme(tagMinus(6), heute()), wVor = statSumme(tagMinus(13), tagMinus(7));
  const ziel = a1Ziel();
  let prognose = null;
  if (jetzt.a1 >= ziel) prognose = { erreicht: true };
  else if (tempoA1 > 0.5) { const tage = (ziel - jetzt.a1) / tempoA1; prognose = { tage, datum: new Date(Date.now() + tage * TAG), spanne: spanne14 }; }
  return { jetzt, tempo, tempoA1, spanne, w7, wVor, ziel, prognose, empfehlung: lernEmpfehlung(w7, wVor) };
}
// Empfehlung: mehr oder weniger neue Karten – nach Behaltensquote, ihrem Trend und dem Rückstand an fälligen Karten
function lernEmpfehlung(w7, wVor) {
  const neu = S.einstellungen.neueProTag, faellig = anzahlFaellig();
  const aktiveTage = Object.keys(S.statistik || {}).filter((d) => d >= tagMinus(6)).length || 1;
  const wdhProTag = Math.round(w7.w / aktiveTage);
  const e = (art, wert, text) => ({ art, wert, text });
  if (w7.w < 30) return e("info", neu, `Für eine Empfehlung braucht es noch etwas mehr Wiederholungen (bisher ${w7.w} von mindestens 30 in 7 Tagen) – üb einfach weiter.`);
  if (w7.quote < 80) return e("weniger", Math.max(5, neu - 5), `Bei Wiederholungen weißt du zurzeit nur ${w7.quote} % – es kommt mehr Neues dazu, als hängen bleibt. Weniger neue Karten geben dem Gedächtnis Zeit.`);
  if (wVor.w >= 30 && w7.quote < wVor.quote - 7) return e("weniger", Math.max(5, neu - 5), `Deine Behaltensquote ist gesunken (${wVor.quote} % → ${w7.quote} %). Etwas weniger Neues hilft, das Gelernte zu festigen.`);
  if (faellig > Math.max(60, 2 * wdhProTag)) return e("weniger", Math.max(5, neu - 10), `Es sind ${faellig} Karten fällig – mehr, als du sonst an zwei Tagen wiederholst. Erst den Rückstand abbauen, dann wieder mehr Neues.`);
  if (w7.quote >= 92 && faellig <= Math.max(20, wdhProTag)) return e("mehr", Math.min(40, neu + 5), `Du weißt ${w7.quote} % der Wiederholungen und hast keinen Rückstand – du kannst mehr Neues vertragen.`);
  return e("passt", neu, `Behaltensquote ${w7.quote} % – im guten Bereich (80–92 %), kein Rückstand. ${neu} neue Karten pro Tag passen.`);
}
const prognoseText = (p) => !p ? "Für eine Prognose braucht es noch ein paar Übungstage mit Zuwachs."
  : p.erreicht ? "🎉 Du hast A1 erreicht: 90 % des A1-Stoffs sind abrufbar."
  : `Wenn du in diesem Tempo weiterlernst, erreichst du A1 voraussichtlich <b>${p.datum.toLocaleDateString("de-DE", { month: "long", year: "numeric" })}</b> (in etwa ${p.tage < 21 ? Math.round(p.tage) + " Tagen" : p.tage < 120 ? Math.round(p.tage / 7) + " Wochen" : Math.round(p.tage / 30) + " Monaten"}).`
    + ` <small>Gerechnet mit dem Zuwachs der letzten ${p.spanne} ${p.spanne === 1 ? "Tag" : "Tage"}.</small>`;

// Kleine SVG-Diagramme ohne Bibliothek. Antippen oder Überfahren eines Punktes/Balkens zeigt den Wert darunter.
const kurzDatum = (d) => d.slice(8, 10) + "." + d.slice(5, 7) + ".";
function diagramm(id, svg, legende = "") {
  return `<div class="diagramm" id="${id}">${legende}${svg}<div class="diagramm-tipp leise">Punkt oder Balken antippen für den genauen Wert.</div></div>`;
}
function achsenRaster(B, H, L, U, max, format) {
  return [0, 0.5, 1].map((f) => { const y = U - f * (U - 10); return `<line x1="${L}" x2="${B}" y1="${y}" y2="${y}" class="raster"/><text x="${L - 4}" y="${y + 4}" class="achse" text-anchor="end">${format(max * f)}</text>`; }).join("");
}
function xBeschriftung(tage, x, U) {
  const idx = tage.length <= 3 ? tage.map((_, i) => i) : [0, Math.floor((tage.length - 1) / 2), tage.length - 1];
  return [...new Set(idx)].map((i) => `<text x="${x(i)}" y="${U + 16}" class="achse" text-anchor="middle">${kurzDatum(tage[i])}</text>`).join("");
}
const schoeneGrenze = (v) => { const s = [5, 10, 20, 25, 50, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000]; return s.find((x) => x >= v) || Math.ceil(v / 1000) * 1000; };
function linienDiagramm(tage, serien) { // serien: [{name, klasse, werte:[], gestrichelt}]
  const B = 320, H = 170, L = 38, U = H - 24;
  const max = schoeneGrenze(Math.max(5, ...serien.flatMap((s) => s.werte)));
  const x = (i) => (tage.length === 1 ? (L + B) / 2 : L + 8 + (i * (B - L - 46)) / (tage.length - 1));
  const y = (v) => U - (v / max) * (U - 10);
  const linien = serien.map((s) => `<polyline class="linie ${s.klasse}" points="${s.werte.map((v, i) => `${x(i)},${y(v)}`).join(" ")}"/>`
    + s.werte.map((v, i) => `<circle class="punkt ${s.klasse}${s.geschaetzt && s.geschaetzt[i] ? " hohl" : ""}" cx="${x(i)}" cy="${y(v)}" r="4" data-tipp="${kurzDatum(tage[i])}: ${s.name} ${v}${s.geschaetzt && s.geschaetzt[i] ? " (nachträglich geschätzt)" : ""}"/>`).join("")
    + `<text x="${x(s.werte.length - 1) + 7}" y="${y(s.werte[s.werte.length - 1]) + 4}" class="direkt ${s.klasse}">${s.werte[s.werte.length - 1]}</text>`).join("");
  return `<svg viewBox="0 0 ${B} ${H}" class="chart">${achsenRaster(B - 40, H, L, U, max, (v) => Math.round(v))}${linien}${xBeschriftung(tage, x, U)}</svg>`;
}
function balkenDiagramm(tage, werte, opt = {}) { // opt: {max, ziel, einheit, tipps}
  const B = 320, H = 150, L = 38, U = H - 24;
  const hatNeg = werte.some((v) => v < 0);
  const max = opt.max || schoeneGrenze(Math.max(5, ...werte.map(Math.abs)));
  const null0 = hatNeg ? (U + 10) / 2 : U, skala = (hatNeg ? (U - 10) / 2 : U - 10) / max;
  const breite = Math.min(22, (B - L - 10) / tage.length - 2);
  const x = (i) => L + 6 + i * ((B - L - 10) / tage.length) + ((B - L - 10) / tage.length - breite) / 2;
  const balken = werte.map((v, i) => v == null ? "" : `<rect class="saeule${v < 0 ? " negativ" : ""}" x="${x(i)}" y="${v >= 0 ? null0 - v * skala : null0}" width="${breite}" height="${Math.max(1, Math.abs(v) * skala)}" rx="3" data-tipp="${(opt.tipps || [])[i] || kurzDatum(tage[i]) + ": " + v + (opt.einheit || "")}"/>`).join("");
  const ziel = opt.ziel != null ? `<line x1="${L}" x2="${B}" y1="${null0 - opt.ziel * skala}" y2="${null0 - opt.ziel * skala}" class="ziellinie"/><text x="${B}" y="${null0 - opt.ziel * skala - 4}" class="achse" text-anchor="end">Ziel ${opt.ziel}${opt.einheit || ""}</text>` : "";
  const raster = hatNeg
    ? `<line x1="${L}" x2="${B}" y1="${null0}" y2="${null0}" class="raster"/><text x="${L - 4}" y="${null0 + 4}" class="achse" text-anchor="end">0</text><text x="${L - 4}" y="14" class="achse" text-anchor="end">+${max}</text><text x="${L - 4}" y="${U + 4}" class="achse" text-anchor="end">−${max}</text>`
    : achsenRaster(B, H, L, U, max, (v) => Math.round(v) + (opt.einheit || ""));
  const xi = (i) => x(i) + breite / 2;
  return `<svg viewBox="0 0 ${B} ${H}" class="chart">${raster}${ziel}${balken}${xBeschriftung(tage, xi, U)}</svg>`;
}
function diagrammeKlickbar() {
  $app.querySelectorAll(".diagramm").forEach((d) => {
    const tipp = d.querySelector(".diagramm-tipp");
    const zeigen = (ev) => { const t = ev.target.closest("[data-tipp]"); if (!t) return; tipp.textContent = t.dataset.tipp; d.querySelectorAll(".aktiv").forEach((x) => x.classList.remove("aktiv")); t.classList.add("aktiv"); };
    d.addEventListener("click", zeigen); d.addEventListener("mouseover", zeigen);
  });
}
// ---------- Statistik: Listen hinter den Zahlen ----------
// verstehen/sagen: alle gelernten Karten mit ihrer Wahrscheinlichkeit · sicher: über 90 % (beides ohne Aussortierte)
function statKarten(art) {
  const r = { sagen: "de-it", schreiben: "de-it-s", hoeren: "it-de-h" }[art] || "it-de", aus = [];
  for (const key in S.karten) {
    const [id, rr] = key.split("|"), z = S.karten[key], k = KARTE_NACH_ID[id];
    if (rr !== r || !k || !z.wdh || istWeg(id, rr) || !richtungOk(k, rr)) continue;
    const p = abrufR(z);
    if (art === "sicher" && p < ZIELQUOTE) continue;
    aus.push({ k, r, p });
  }
  aussortiertGewusst(r).forEach((id) => aus.push({ k: KARTE_NACH_ID[id], r, p: 1, aussortiert: true }));
  return aus.sort((a, b) => b.p - a.p || a.k.it.localeCompare(b.k.it, "it"));
}
// Behaltensquote / neu gelernt: aus dem Übungsprotokoll dieses Geräts (letzte 7 Tage)
function statProtokoll(art) {
  const seit = startDesTages(Date.now()) - 6 * TAG, aus = [], schon = new Set();
  (S.protokoll || []).slice().reverse().forEach(([z, key, g, abstand, R]) => {
    if (z < seit) return;
    const [id, r] = String(key).split("|"), k = KARTE_NACH_ID[id]; if (!k) return;
    if (art === "quote" && R != null) aus.push({ k, r, z, ok: g > 1 });
    if (art === "neu" && abstand == null && !schon.has(key)) { schon.add(key); aus.push({ k, r, z }); }
  });
  return aus;
}
const statSummeP = (art) => Math.round(statKarten(art).reduce((s, x) => s + x.p, 0));
let statSuche = "";
function statistikListe(art) {
  const titel = { verstehen: "Verstehe ich gerade", sicher: "Sicher gewusst (über 90 %)", sagen: "Kann ich gerade selbst sagen", schreiben: "Kann ich gerade schreiben", hoeren: "Verstehe ich gerade beim Hören", quote: "Wiederholungen der letzten 7 Tage", neu: "Neu gelernt (letzte 7 Tage)" }[art];
  if (art === "tag") return tagesStatistik();
  if (!titel) return lernkurveSeite();
  setzeKopf("📈 " + titel, "statistik");
  const karten = ["verstehen", "sicher", "sagen", "schreiben", "hoeren"].includes(art);
  const liste = karten ? statKarten(art) : statProtokoll(art);
  const datum = (z) => new Date(z).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" });
  const erklaer = {
    verstehen: "Alle Karten, die du schon gelernt hast (👁️ lesen), mit der Wahrscheinlichkeit, dass du sie gerade weißt. Die Zahl auf der Statistik-Seite ist die Summe dieser Prozente – deshalb ist sie kleiner als die Länge der Liste.",
    sicher: "Karten (👁️ lesen), die du gerade mit über 90 % Wahrscheinlichkeit weißt.",
    sagen: "Alle Karten, die du schon selbst sagen gelernt hast (🗣️), mit der Wahrscheinlichkeit, dass du sie gerade weißt. Die Zahl auf der Statistik-Seite ist die Summe dieser Prozente.",
    schreiben: "Alle Karten, die du schon schreiben gelernt hast (✍️), mit der Wahrscheinlichkeit, dass du sie gerade weißt. Die Zahl auf der Statistik-Seite ist die Summe dieser Prozente.",
    hoeren: "Alle Karten, die du schon beim Hören gelernt hast (🎧), mit der Wahrscheinlichkeit, dass du sie gerade verstehst. Die Zahl auf der Statistik-Seite ist die Summe dieser Prozente.",
    quote: "Jede Wiederholung einer schon gelernten Karte: ✓ gewusst, ✗ nicht gewusst. Neueste zuerst.",
    neu: "Karten, die du in den letzten 7 Tagen zum ersten Mal gelernt hast. Neueste zuerst."
  }[art];
  const ok = art === "quote" ? liste.filter((x) => x.ok).length : 0;
  zeige(`
    <p>${erklaer}</p>
    ${art === "quote" && liste.length ? `<p><b>${ok} von ${liste.length}</b> gewusst (${Math.round((100 * ok) / liste.length)} %).</p>` : ""}
    ${karten ? "" : `<p class="leise">Gezählt wird, was auf diesem Gerät geübt wurde.</p>`}
    <p class="leise">${liste.length} ${liste.length === 1 ? "Eintrag" : "Einträge"} · Karte antippen = Karte ansehen.${karten ? " Aussortierte Karten zählen als gewusst (🗃️, 100 %)." : ""}</p>
    <input type="search" id="stsuche" placeholder="Suchen …" autocomplete="off" value="${esc(statSuche)}">
    <div class="liste" id="stliste"></div>`);
  const feld = document.getElementById("stsuche"), ziel = document.getElementById("stliste");
  const n = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const zeile = (x) => {
    const vorne = x.r === "it-de" || x.r === "it-de-h" ? x.k.it : x.k.de, hinten = x.r === "it-de" || x.r === "it-de-h" ? x.k.de : x.k.it;
    const links = karten ? `${Math.round(100 * x.p)} %` : art === "quote" ? (x.ok ? "✓" : "✗") : "";
    const unten = karten ? `${RICHTUNG_SYM[x.r]} ${x.aussortiert ? "🗃️ aussortiert" : STUFEN_NAMEN[stufeVon(zustand(x.k.id, x.r))] || ""}` : `${RICHTUNG_SYM[x.r] || ""} ${datum(x.z)}`;
    return `<button class="zeile" data-gehe="wort/${encodeURIComponent(x.k.id)}"><span class="stat-links${art === "quote" ? (x.ok ? " gut" : " schlecht") : ""}">${links}</span><span class="mitte">${esc(vorne)}<small>${esc(hinten)} · ${unten}</small></span><span class="pfeil">›</span></button>`;
  };
  const zeichnen = () => {
    statSuche = feld.value; const q = n(feld.value.trim());
    const l = liste.filter((x) => !q || n(x.k.it).includes(q) || n(x.k.de).includes(q));
    ziel.innerHTML = l.length ? l.slice(0, 1500).map(zeile).join("") : `<p class="leise">${q ? "Nichts gefunden." : "Noch nichts in dieser Liste."}</p>`;
  };
  feld.oninput = zeichnen; zeichnen();
}
// ---------- Tagesstatistik: Fehler je Übungsart, neu entdeckte Karten, Grammatik – für einen Tag (alle Geräte zusammen) ----------
let statTagWahl = null;
function tagesDaten(tag) {
  const aus = { r: {}, fl: [], g: 0, gF: 0, w: 0, wOk: 0, n: 0, mitDetails: false };
  RICHTUNGEN.forEach((r) => (aus.r[r] = [0, 0, 0]));
  Object.values((S.statistik || {})[tag] || {}).forEach((g) => {
    aus.w += g.w || 0; aus.wOk += g.wOk || 0; aus.n += g.n || 0; aus.g += g.g || 0; aus.gF += g.gF || 0;
    if (g.d) { aus.mitDetails = true; Object.entries(g.d).forEach(([r, z]) => { if (aus.r[r]) z.forEach((v, i) => (aus.r[r][i] += v)); }); }
    (g.fl || []).forEach((k) => aus.fl.includes(k) || aus.fl.push(k));
  });
  if (aus.g) aus.mitDetails = true;
  return aus;
}
function tagesStatistik() {
  const tag = statTagWahl || heute(), d = tagesDaten(tag), istHeute = tag === heute();
  setzeKopf("📅 Tagesstatistik", "statistik");
  const datum = new Date(tag + "T12:00:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
  const NAME = { "it-de": "👁️ lesen", "de-it": "🗣️ sprechen", "de-it-s": "✍️ schreiben", "it-de-h": "🎧 hören" };
  const pz = (ok, ges) => (ges ? Math.round((100 * ok) / ges) + " %" : "–");
  const kGeuebt = RICHTUNGEN.reduce((s, r) => s + d.r[r][0], 0), kFehler = RICHTUNGEN.reduce((s, r) => s + d.r[r][1], 0), kNeu = RICHTUNGEN.reduce((s, r) => s + d.r[r][2], 0);
  const geuebt = kGeuebt + d.g, fehler = kFehler + d.gF;
  // Vergleich: Fehlerquote der 7 Tage davor (nur Tage mit Aufzeichnung)
  let vG = 0, vF = 0;
  for (let i = 1; i <= 7; i++) { const t = new Date(new Date(tag + "T12:00:00").getTime() - i * TAG).toISOString().slice(0, 10), x = tagesDaten(t); if (!x.mitDetails) continue; RICHTUNGEN.forEach((r) => { vG += x.r[r][0]; vF += x.r[r][1]; }); vG += x.g; vF += x.gF; }
  const quote = geuebt ? Math.round((100 * (geuebt - fehler)) / geuebt) : null, vQuote = vG ? Math.round((100 * (vG - vF)) / vG) : null;
  const zeilen = RICHTUNGEN.map((r) => `<tr><td>${NAME[r]}</td><td>${d.r[r][0]}</td><td>${d.r[r][1] ? `<b>${d.r[r][1]}</b>` : 0}</td><td>${pz(d.r[r][0] - d.r[r][1], d.r[r][0])}</td><td>${d.r[r][2]}</td></tr>`).join("")
    + `<tr><td>📘 Grammatik &amp; Fragen</td><td>${d.g}</td><td>${d.gF ? `<b>${d.gF}</b>` : 0}</td><td>${pz(d.g - d.gF, d.g)}</td><td>–</td></tr>`;
  const fk = d.fl.map((key) => { const [id, r] = key.split("|"); return { k: KARTE_NACH_ID[id], r }; }).filter((x) => x.k);
  const hs = istHeute ? heuteSchritte() : null, hst = istHeute ? heuteStand() : null;
  const hFertig = hs ? hs.filter((s) => s.leer || hst.erledigt.includes(s.id)).length : 0;
  zeige(`
    <div class="reihe" style="align-items:center;justify-content:space-between">
      <button class="btn zweit" id="tagVor">‹</button><b style="text-align:center;flex:1">${datum}</b><button class="btn zweit" id="tagNach" ${istHeute ? "disabled" : ""}>›</button></div>
    ${!d.mitDetails ? `<div class="meldung info">${d.w + d.n ? `An diesem Tag gab es nur die Grundzählung: ${d.w} Wiederholungen (${d.wOk} gewusst), ${d.n} neue Karten. Die genaue Aufteilung nach Übungsart wird erst seit dem 19.12.2026 aufgezeichnet.` : "An diesem Tag ist nichts aufgezeichnet."}</div>` : `
    <div class="statistik">
      <div><b>${geuebt}</b><span>Aufgaben und Karten geübt</span></div>
      <div><b>${fehler}</b><span>davon nicht gewusst</span></div>
      <div><b>${quote == null ? "–" : quote + " %"}</b><span>richtig${vQuote != null ? ` (7 Tage davor: ${vQuote} %)` : ""}</span></div>
      <div><b>${kNeu}</b><span>neu entdeckt</span></div>
    </div>
    ${hs ? `<p>Heute üben: <b>${hFertig} von ${hs.length}</b> Schritten erledigt · ${serie()} ${serie() === 1 ? "Tag" : "Tage"} am Stück.</p>` : ""}
    <h2>Nach Übungsart</h2>
    <table class="tab"><tr><th></th><th>geübt</th><th>Fehler</th><th>richtig</th><th>neu</th></tr>${zeilen}</table>
    <p class="leise">Geübt = jede Bewertung einer Karte (auch beim Hören, im Kurs …). Neu = Karte bzw. Übungsart zum ersten Mal gelernt. Fehler bei ganz neuen Karten zählen nicht.</p>
    <h2>Karten mit Fehlern (${fk.length})</h2>
    ${fk.length ? `<div class="liste">${fk.map((x) => `<button class="zeile" data-gehe="wort/${encodeURIComponent(x.k.id)}"><span class="sym">${RICHTUNG_SYM[x.r]}</span><span class="mitte">${esc(x.k.it)}<small>${esc(x.k.de)}</small></span><span class="pfeil">›</span></button>`).join("")}</div>` : `<p class="leise">Keine – ${geuebt ? "alles gewusst! 🎉" : "an diesem Tag nichts geübt."}</p>`}`}`);
  const schieben = (n) => { const t = new Date(new Date(tag + "T12:00:00").getTime() + n * TAG).toISOString().slice(0, 10); statTagWahl = t >= heute() ? null : t; ohneSprung(tagesStatistik); };
  document.getElementById("tagVor").onclick = () => schieben(-1);
  document.getElementById("tagNach").onclick = () => schieben(1);
}
function lernkurveSeite() {
  setzeKopf("📈 Statistik", "start");
  statTagWahl = null;
  const a = lernAnalyse(), e = a.empfehlung;
  const tage = Object.keys(S.verlauf).sort().slice(-30);
  const v = tage.map((d) => S.verlauf[d]);
  // 1. Behaltensquote der letzten 14 Tage
  const tage14 = Array.from({ length: 14 }, (_, i) => tagMinus(13 - i));
  const quoten = tage14.map((d) => statSumme(d, d));
  // 3. Zuwachs pro Tag (Unterschied zum Vortag)
  const zuwachs = tage.slice(1).map((d, i) => (v[i + 1].itde + v[i + 1].deit) - (v[i].itde + v[i].deit));
  const empfFarbe = e.art === "weniger" ? "warnung" : e.art === "mehr" ? "gut" : "info";
  zeige(`
    <button class="btn voll" data-gehe="statistik/tag" style="margin-bottom:10px">📅 Tagesstatistik: Fehler je Übungsart, neu entdeckte Karten …</button>
    <button class="btn voll" data-gehe="lernen/verstehen" style="margin-bottom:10px">📚 Karten im Lernen: wann kommt welche Karte dran?</button>
    <div class="statistik">
      <button data-gehe="statistik/verstehen"><b>${a.jetzt.itde}</b><span>Wörter & Sätze verstehst du gerade (erwartet) ›</span></button>
      <button data-gehe="statistik/sicher"><b>${statKarten("sicher").length}</b><span>jetzt sicher gewusst (über 90 %) ›</span></button>
      <button data-gehe="statistik/sagen"><b>${a.jetzt.deit}</b><span>kannst du gerade selbst sagen ›</span></button>
      <button data-gehe="statistik/schreiben"><b>${statSummeP("schreiben")}</b><span>kannst du gerade schreiben ›</span></button>
      <button data-gehe="statistik/hoeren"><b>${statSummeP("hoeren")}</b><span>verstehst du gerade beim Hören ›</span></button>
      <button data-gehe="statistik/quote"><b>${a.w7.quote == null ? "–" : a.w7.quote + " %"}</b><span>Behaltensquote (7 Tage) ›</span></button>
      <button data-gehe="statistik/neu"><b>${a.tempo == null ? "–" : (a.tempo >= 0 ? "+" : "") + a.tempo.toLocaleString("de-DE", { maximumFractionDigits: 1 })}</b><span>Zuwachs pro Tag${a.spanne ? ` (${a.spanne} ${a.spanne === 1 ? "Tag" : "Tage"})` : ""} ›</span></button>
      <button data-gehe="aussortiert"><b>${aussortierteEintraege().length + aussortierteGrammatik().length}</b><span>aussortiert – musst du nicht mehr lernen ›</span></button>
    </div>
    <p class="leise" style="margin-top:-6px">Zahl antippen = Liste der Karten. Aussortierte Karten zählen als gewusst (100 %).</p>
    <div class="meldung info">🎯 ${prognoseText(a.prognose)}<br><small>A1 = 90 % des A1-Stoffs abrufbar: Ziel ${a.ziel}, jetzt ${a.jetzt.a1}.</small></div>
    <div class="meldung ${empfFarbe === "warnung" ? "schlecht" : empfFarbe}">💡 <b>Empfehlung: ${e.art === "weniger" ? "weniger neue Karten" : e.art === "mehr" ? "mehr neue Karten" : e.art === "passt" ? "weiter so" : "noch zu früh"}</b><br>${e.text}
      ${e.wert !== S.einstellungen.neueProTag ? `<br><button class="btn" id="empfJa" style="margin-top:8px">Übernehmen: ${e.wert} neue Karten pro Tag (bisher ${S.einstellungen.neueProTag})</button>` : ""}</div>

    <button class="btn zweit voll" data-gehe="fehleranalyse" style="margin:10px 0">📊 Fehleranalyse ansehen</button>
    <h2>1. Behaltensquote</h2>
    <p class="leise">Wie viel Prozent der Wiederholungen du noch wusstest – der ehrlichste Wert dafür, ob Gelerntes hängen bleibt. Gut: 80–92 %.</p>
    ${quoten.every((q) => !q.w) ? `<p class="meldung info">Die Aufzeichnung der Wiederholungen läuft ab jetzt – nach ein paar Übungstagen erscheinen hier die Balken.</p>` : diagramm("dQuote", balkenDiagramm(tage14, quoten.map((q) => q.quote), { max: 100, ziel: 85, einheit: " %", tipps: tage14.map((d, i) => quoten[i].w ? `${kurzDatum(d)}: ${quoten[i].quote} % (${quoten[i].wOk} von ${quoten[i].w} Wiederholungen gewusst)` : `${kurzDatum(d)}: keine Wiederholungen`) }))}

    <h2>2. Abrufbarer Wortschatz</h2>
    <p class="leise">Wie viele Karten du an jedem Tag wahrscheinlich abrufen konntest. Hohle Punkte: nachträglich geschätzt (vor Beginn der Aufzeichnung).</p>
    ${diagramm("dWortschatz", linienDiagramm(tage, [
      { name: "verstehen", klasse: "s1", werte: v.map((x) => x.itde), geschaetzt: v.map((x) => !!x.geschaetzt) },
      { name: "selbst sagen", klasse: "s2", werte: v.map((x) => x.deit), geschaetzt: v.map((x) => !!x.geschaetzt) }
    ]), `<div class="legende"><span class="s1">● verstehen</span><span class="s2">● selbst sagen</span></div>`)}

    <h2>3. Zuwachs pro Tag</h2>
    <p class="leise">Neu Gelerntes minus Vergessenes (beide Richtungen zusammen). Rote Balken: An dem Tag ist mehr verblasst als dazugekommen – das passiert an Tagen ohne Üben.</p>
    ${zuwachs.length ? diagramm("dZuwachs", balkenDiagramm(tage.slice(1), zuwachs, { tipps: tage.slice(1).map((d, i) => `${kurzDatum(d)}: ${zuwachs[i] >= 0 ? "+" : ""}${zuwachs[i]} Karten`) })) : `<p class="leise">Ab dem zweiten Tag zu sehen.</p>`}

    <details class="leise" style="margin-top:16px"><summary>So wird gerechnet</summary>
      <p>Für jede Karte schätzt die App, wie wahrscheinlich du sie gerade weißt: Zum Wiederholungstermin etwa 90 %, davor mehr, danach sinkt es (Vergessenskurve). Die Summe über alle Karten ist dein abrufbarer Wortschatz. Der Zuwachs pro Tag ist der Unterschied zu vor bis zu 7 Tagen, die Prognose ist ein Dreisatz: Stand-Zuwachs der letzten (bis zu) 14 Tage ergibt das Tempo, und der Rest bis zum A1-Ziel geteilt durch dieses Tempo ergibt die Tage. Am Anfang ist sie noch ungenau – sie wird mit jeder Woche verlässlicher.</p>
      <p>Behaltensquote: nur Wiederholungen von Karten, die du schon einmal konntest – Fehler bei neuen Karten zählen nicht, die gehören zum Lernen dazu.</p></details>`);
  diagrammeKlickbar();
  const ja = document.getElementById("empfJa");
  if (ja) ja.onclick = () => { S.einstellungen.neueProTag = e.wert; S.empfehlungAntwort = { datum: heute(), art: e.art }; speichern(); toast(`Gespeichert: ${e.wert} neue Karten pro Tag.`); ohneSprung(lernkurveSeite); };
}
// Hinweis auf der Startseite, wenn die Empfehlung eine Änderung ist (höchstens alle 7 Tage, wenn man „Später“ sagt)
function empfehlungHinweis(a) {
  const e = a.empfehlung;
  if (!["weniger", "mehr"].includes(e.art) || e.wert === S.einstellungen.neueProTag) return "";
  const antw = S.empfehlungAntwort;
  if (antw && antw.art === e.art && antw.datum > tagMinus(7)) return "";
  return `<div class="meldung ${e.art === "weniger" ? "schlecht" : "gut"}">📈 <b>Lern-Analyse:</b> ${e.text}
    <div class="reihe" style="margin:8px 0 0"><button class="btn" id="hEmpfJa">${e.wert} neue Karten pro Tag</button><button class="btn zweit" id="hEmpfNein">Später</button></div></div>`;
}

// ---------- 🛤️ Lernweg: Meilensteine je Strang – ist einer erreicht (80 %), schlägt die Startseite den nächsten Schritt vor ----------
// Nur Vorschläge: nichts wird gesperrt. S.lernweg = { gemeldet: { Schritt: Datum }, spaeter: { Schritt: Datum } } (wird abgeglichen)
const LERNWEG_AB = 80;
const pz = (a, b) => (b ? Math.min(100, Math.round((100 * a) / b)) : 0);
const verbeProzent = (filter) => { const vs = ALLE_VERBEN.filter(filter); return vs.length ? Math.round(vs.reduce((s, v) => s + verbStand(v).prozent, 0) / vs.length) : 0; };
// Schlüssel einer Übungsaufgabe im Lernstand: Art + UUID der Aufgabe (der Satztext darf sich ändern). Lückensätze: lk:<Übung>:<UUID>
const lkKey = (setId, x) => "lk:" + setId + ":" + x.id;
const vsKey = (x) => "vsatz:" + x.id, ceKey = (x) => "ce:" + x.id, satzKey = (x) => "satz:" + x.id, artKey = (a) => "art:" + a.id;
const lueckenProzent = (id) => (LUECKEN[id] ? gStandSumme(LUECKEN[id].saetze.map((x) => lkKey(id, x))).prozent : 0);
// große Übungen (Artikel, Fragen): Anteil der sitzenden – gemessen an mindestens „min“ geübten
const poolProzent = (prefix, min) => { const keys = Object.keys(S.grammatik).filter((k) => k.startsWith(prefix)); return pz(keys.filter((k) => gStand(k).art === "sitzt").length, Math.max(keys.length, min)); };
const verstandenZahl = () => ALLE_KARTEN.filter((k) => istGelernt(k.id, "it-de")).length;
function lernwegStraenge() {
  const istRegel = (end) => (v) => !v.unreg && v.inf.endsWith(end);
  const straenge = [
    { id: "verben", sym: "🔤", name: "Verben", schritte: [
      { id: "v_ea", name: "essere und avere", ziel: "sein und haben – alle Formen", los: "verben/essere-avere", messen: () => verbeProzent((v) => ["essere", "avere"].includes(v.inf)) },
      { id: "v_are", name: "Regelmäßige Verben auf -are", ziel: "parlare, abitare, lavorare …", los: "verben/are", messen: () => verbeProzent(istRegel("are")) },
      { id: "v_ereire", name: "Regelmäßige Verben auf -ere / -ire", ziel: "vendere, dormire, capire …", los: "verben/ereire", messen: () => verbeProzent((v) => !v.unreg && !v.inf.endsWith("are")) },
      { id: "v_unreg", name: "Unregelmäßige Verben", ziel: "andare, fare, venire, volere, potere, dovere …", los: "verben/unreg", messen: () => verbeProzent((v) => v.unreg && !["essere", "avere"].includes(v.inf)) },
      { id: "v_reflexiv", name: "Reflexive Verben", ziel: "mi chiamo, mi alzo, ti svegli …", los: "uebung/reflexiv", messen: () => lueckenProzent("reflexiv") },
      { id: "v_vergangenheit", name: "Vergangenheit (Passato prossimo)", ziel: "ho mangiato, sono andato – das Ende von A1", los: "uebung/vergangenheit", messen: () => lueckenProzent("vergangenheit") }
    ] },
    { id: "grammatik", sym: "📘", name: "Grammatik", schritte: [
      { id: "g_artikel", name: "Artikel", ziel: "il, lo, la, l', i, gli, le", los: "artikel", messen: () => poolProzent("art:", 30) },
      { id: "g_unbestimmt", name: "un / uno / una / un'", ziel: "ein, eine", los: "uebung/unbestimmt", messen: () => lueckenProzent("unbestimmt") },
      { id: "g_mehrzahl", name: "Mehrzahl", ziel: "il figlio → i figli", los: "uebung/mehrzahl", messen: () => lueckenProzent("mehrzahl") },
      { id: "g_possessiv", name: "mio / mia / miei / mie", ziel: "mein, meine", los: "uebung/possessiv", messen: () => lueckenProzent("possessiv") },
      { id: "g_ce", name: "c'è / ci sono", ziel: "es gibt", los: "cecisono", messen: () => gStandSumme(CE_CI_SONO.map(ceKey)).prozent },
      { id: "g_fragen", name: "Fragewörter", ziel: "chi, che cosa, dove, quando, come, perché …", los: "uebung/fragewoerter", messen: () => lueckenProzent("fragewoerter") },
      { id: "g_gespraech", name: "Frage & Antwort", ziel: "Fragen frei auf Italienisch beantworten", los: "gespraech", messen: () => poolProzent("dialog:", 20) }
    ] },
    ...KURSE().map((K) => ({ id: "kurs_" + K.id, sym: K.sym, name: K.titel, schritte: K.bausteine.map((B, i) => ({ id: `k_${K.id}_${B.id}`, name: `${i + 1}. ${B.name}`, ziel: K.titel, los: `kurs/${K.id}:${B.id}`, messen: () => kursStand(K, B).prozent })) })),
    { id: "themen", sym: "📚", name: "Themen (80 % der Karten kennengelernt)", schritte: THEMEN_LISTE.map((Th) => ({ id: "t_" + Th.id, name: Th.name, ziel: "alle Karten und 🧭 Thema üben", los: "thema/" + Th.id, messen: () => { const k = themaAlleKarten(Th); return pz(k.filter((x) => !istNeu(x.id, "it-de") || istAussortiert(x.id, "it-de")).length, k.length); } })) },
    { id: "wortschatz", sym: "📈", name: "Wortschatz & Sprechen", schritte: [
      { id: "w_300", name: "300 Wörter und Sätze verstehen", ziel: "weiter mit neuen Karten", los: "themen", ab: 100, messen: () => pz(verstandenZahl(), 300) },
      { id: "w_500", name: "500 Wörter und Sätze verstehen", ziel: "danach: Rollenspiele mit Claude", los: "claude", ab: 100, messen: () => pz(verstandenZahl(), 500),
        danach: { name: "Rollenspiele mit Claude", ziel: "bestellen, nach dem Weg fragen, plaudern", los: "claude" } },
      { id: "w_a1", name: "Niveau A1", ziel: "90 % des A1-Stoffs abrufbar – danach: A2", los: "statistik", ab: 100, messen: () => { const a = lernAnalyse(); return a.ziel ? pz(a.jetzt.a1, a.ziel) : 0; },
        danach: { name: "Weiter mit A2", ziel: "Futuro, Imperfetto, lo/la, Vergleiche – Claude baut den Stoff auf", los: () => { if (nachrichtSenden("🛤️ Lernweg: A1 ist erreicht – bitte den A2-Stoff aufbauen (Futuro, Imperfetto, lo/la/li, Vergleiche).")) toast("📨 An Claude geschickt – der A2-Stoff kommt mit einer der nächsten Versionen.", 4000); } } }
    ] }
  ];
  // Stand je Schritt: erreicht / jetzt dran (erster nicht erreichter) / später
  straenge.forEach((St) => {
    let dran = null;
    St.schritte.forEach((s) => { s.prozent = s.messen(); s.erreicht = s.prozent >= (s.ab || LERNWEG_AB); if (!s.erreicht && !dran) dran = s; });
    St.dran = dran;
  });
  return straenge;
}
// Vorschlag für die Startseite: ein frisch erreichter Schritt, dazu der nächste – höchstens einer auf einmal
function lernwegVorschlag() {
  const lw = S.lernweg || {}, gemeldet = lw.gemeldet || {}, spaeter = lw.spaeter || {};
  for (const St of lernwegStraenge()) {
    const i = St.dran ? St.schritte.indexOf(St.dran) : St.schritte.length;
    const fertig = St.schritte[i - 1];
    if (!fertig || !fertig.erreicht || gemeldet[fertig.id]) continue;
    if (spaeter[fertig.id] && spaeter[fertig.id] > tagMinus(3)) continue;
    return { St, fertig, naechster: fertig.danach || St.dran };
  }
  return null;
}
function lernwegMerken(art, id) { S.lernweg = S.lernweg || {}; S.lernweg[art] = S.lernweg[art] || {}; S.lernweg[art][id] = heute(); speichern(); }
const lernwegLos = (s) => (typeof s.los === "function" ? s.los() : geheZu(s.los));
function lernwegHinweis(v) {
  if (!v) return "";
  return `<div class="meldung gut">🎉 <b>${esc(v.fertig.name)}: ${v.fertig.prozent} % erreicht!</b><br>${v.naechster ? `Sinnvoll wäre jetzt: <b>${esc(v.naechster.name)}</b> – ${esc(v.naechster.ziel)}${/[.…]$/.test(v.naechster.ziel) ? "" : "."}` : `Damit ist der Bereich „${esc(v.St.name)}“ geschafft.`}
    <div class="reihe" style="margin:8px 0 0">${v.naechster ? `<button class="btn" id="lwLos">▶ Los geht's</button>` : ""}<button class="btn zweit" id="lwSpaeter">Später</button><button class="btn zweit" id="lwOk">✓ Gelesen</button></div>
    <small><a href="#lernweg">🛤️ Ganzer Lernweg ›</a></small></div>`;
}
function lernwegVerdrahten(v, neu) {
  if (!v) return;
  const k = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = fn; };
  k("lwLos", () => { lernwegMerken("gemeldet", v.fertig.id); lernwegLos(v.naechster); });
  k("lwSpaeter", () => { lernwegMerken("spaeter", v.fertig.id); toast("Kommt in ein paar Tagen wieder.", 2500); ohneSprung(neu); });
  k("lwOk", () => { lernwegMerken("gemeldet", v.fertig.id); ohneSprung(neu); });
}
function lernwegSeite() {
  setzeKopf("🛤️ Lernweg", "start");
  const straenge = lernwegStraenge();
  zeige(`
    <p>Was als Nächstes sinnvoll ist – Strang für Strang. Ein Schritt gilt als erreicht, wenn ${LERNWEG_AB} % sitzen. Das sind nur Vorschläge: Du kannst jederzeit alles öffnen.</p>
    <p class="leise">✓ erreicht · ▶ jetzt dran · ○ später – Zeile antippen = dorthin.</p>
    ${straenge.map((St) => `<h2>${St.sym} ${esc(St.name)}</h2><div class="liste">${St.schritte.map((s, i) => {
      const zeichen = s.erreicht ? "✓" : s === St.dran ? "▶" : "○";
      return `<button class="zeile${s.erreicht ? " aktiv" : ""}" data-lw="${St.id}:${i}"><span class="sym">${zeichen}</span><span class="mitte">${s === St.dran ? `<b>${esc(s.name)}</b>` : esc(s.name)}<small>${esc(s.ziel)} · ${s.prozent} %</small>${kursBalken(s.prozent)}</span><span class="pfeil">›</span></button>`;
    }).join("")}</div>`).join("")}`);
  $app.querySelectorAll("[data-lw]").forEach((b) => (b.onclick = () => { const [sid, i] = b.dataset.lw.split(":"); lernwegLos(straenge.find((x) => x.id === sid).schritte[+i]); }));
}
