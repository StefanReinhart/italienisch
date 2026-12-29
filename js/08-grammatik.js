// ---------- Grammatik ----------
// Grammatik-Lückensätze nach Thema gruppiert (statt einer langen Liste)
const GRAMMATIK_GRUPPEN = [
  ["📍 Präpositionen", ["praep_ort", "praep_laden", "praep_dida", "praep", "praep_artikel", "praep_zeit", "ortsangaben", "praep_verben", "praep_mix", "praep_conper", "praep_trafra", "praep_a_fest"], "praep"],
  ["🔨 fare, avere, essere, stare", ["fare_formen", "fare_statt", "fare_ueblich", "fare_wetter", "fare_abgrenzung", "fare_mix"], "fare"],
  ["👤 Fürwörter und Besitz", ["besitz", "pronomen", "possessiv", "possessiv2", "reflexiv", "questo", "quello"]],
  ["🔤 Verben und Zeiten", ["piacere", "infinitiv", "per_infinitiv", "vergangenheit", "aufforderung", "male"]],
  ["🏷️ Artikel, Mehrzahl, Endungen", ["unbestimmt", "mehrzahl", "adjektiv", "mengenwoerter"]],
  ["💬 Alltag", ["fragewoerter", "uhrzeit", "ordinali", "wetter", "haeufigkeit"]]
];
function grammatikGruppenHtml(hinweis) {
  const zeile = (id) => `<button class="zeile" data-gehe="uebung/${id}"><span class="sym">🧷</span><span class="mitte">${esc(LUECKEN[id].titel)}<small>Lückensätze${hinweis(gFaellig("lk:" + id + ":"))}</small>${kursBalken(lueckenProzent(id))}</span><span class="pfeil">›</span></button>`;
  const vergeben = new Set(GRAMMATIK_GRUPPEN.flatMap(([, ids]) => ids));
  const rest = Object.keys(LUECKEN).filter((id) => !vergeben.has(id));
  // drittes Feld = Regelseite zum Thema (📖 oben in der Gruppe); gibt es dazu einen Kurs, steht er ganz oben
  const regel = (id) => `<button class="zeile" data-gehe="regeln/${id}"><span class="sym">📖</span><span class="mitte">${esc(REGEL_TITEL[id] || "Regeln")}<small>Übersicht zum Nachschlagen</small></span><span class="pfeil">›</span></button>`;
  return GRAMMATIK_GRUPPEN.concat(rest.length ? [["Weitere", rest]] : []).map(([name, ids, regelId]) => {
    const da = ids.filter((id) => LUECKEN[id]);
    const K = regelId && kursZurRegel(regelId);
    const kurs = K ? `<button class="zeile" data-gehe="kurs/${K.id}"><span class="sym">${K.sym}</span><span class="mitte">${esc(K.titel)}<small>${K.bausteine.length} Bausteine nacheinander – alle Übungsarten gemischt · ${kursAktivListe(K).length} von ${K.bausteine.length} dabei</small>${kursBalken(Math.round(K.bausteine.reduce((s, B) => s + kursStand(K, B).prozent, 0) / K.bausteine.length))}</span><span class="pfeil">›</span></button>` : "";
    if (K && K.einEbene) return `<h3 class="start-gruppe">${name}</h3><div class="liste"><button class="zeile" data-gehe="kurs/${K.id}"><span class="sym">${K.sym}</span><span class="mitte">${esc(K.titel)}<small>${K.bausteine.length} Bausteine einzeln üben · ${K.bausteine.filter((b) => kursBegonnen(K, b)).length} begonnen · dazu Unterscheidungs-Übungen</small>${kursBalken(Math.round(K.bausteine.reduce((s, B) => s + kursStand(K, B).prozent, 0) / K.bausteine.length))}</span><span class="pfeil">›</span></button></div>`;
    return da.length ? `<h3 class="start-gruppe">${name}</h3><div class="liste">${kurs}${regelId ? regel(regelId) : ""}${da.map(zeile).join("")}</div>` : "";
  }).join("");
}
// ---------- 🎓 Kurse: Bausteine nacheinander – eine gemeinsame Lernlogik für alle Kurse ----------
// Die Kurse selbst sind nur Daten (KURSE_LISTE in data/grammatik-a1.js): Bausteine mit Lückensatz-Übungen (LUECKEN)
// und kurzen Wendungen (Karten), dazu die passenden Teile einer Regelseite. Alles hier gilt für jeden Kurs gleich:
// gemischte Übung mit allen Übungsarten (Lückensatz auswählen 👁️ und eintippen ✍️, Wendung lesen/hören, Diktat,
// auf Italienisch sagen 🗣️ oder schreiben ✍️), Häkchen je Baustein, Fortschritt, 85-%-Regel, eigener Schritt in „Heute üben“.
const KURS_FREI_AB = 85;
const KURSE = () => window.KURSE_LISTE || [];
const kursNach = (id) => KURSE().find((k) => k.id === id) || null;
const kursZurRegel = (regelId) => KURSE().find((k) => k.regel === regelId) || null;
const kursCache = {};
function kursKarte(K, it) { // Karte zu einem italienischen Text – zuerst aus den Karten des Themas des Kurses
  if (!kursCache[K.id]) {
    const c = (kursCache[K.id] = {});
    (THEMA_KARTEN[K.thema] || []).forEach((k) => { c[k.it] = k; });
    ALLE_KARTEN.forEach((k) => { if (!c[k.it]) c[k.it] = k; });
  }
  return kursCache[K.id][it] || null;
}
function kursTeile(K, B) {
  // eine Eintragung = ganze Satz-Gruppe (Kennung) oder { set, nr: [Nummern] } = nur diese Sätze der Gruppe
  const saetze = B.saetze.flatMap((e) => {
    const set = typeof e === "string" ? e : e.set; if (!LUECKEN[set]) return [];
    return LUECKEN[set].saetze.map((x, i) => ({ set, x, i, key: lkKey(set, x) })).filter((y) => typeof e === "string" || e.nr.includes(y.i));
  });
  const texte = B.id === "mix" ? K.bausteine.flatMap((b) => b.wendungen) : B.wendungen;
  const gesehen = new Set(), karten = [];
  texte.forEach((t) => { const k = kursKarte(K, t); if (k && !gesehen.has(k.id)) { gesehen.add(k.id); karten.push(k); } });
  return { saetze, karten };
}
// sitzt: Lückensatz zweimal hintereinander richtig (oder „Kann ich sicher“) · Wendung: in einer Richtung schon „jung“ oder aussortiert
const kursSatzSitzt = (key) => { const g = S.grammatik[key]; return !!g && g.intervall >= 3; };
const kursKarteSitzt = (k) => istAussortiert(k.id) || ["it-de", "de-it", "de-it-s"].some((r) => stufeVon(zustand(k.id, r)) >= 2);
function kursStand(K, B) {
  const { saetze, karten } = kursTeile(K, B);
  const s = saetze.filter((x) => kursSatzSitzt(x.key)).length, k = karten.filter(kursKarteSitzt).length;
  const gesamt = saetze.length + karten.length;
  return { s, sGesamt: saetze.length, k, kGesamt: karten.length, prozent: gesamt ? Math.round((100 * (s + k)) / gesamt) : 0 };
}
// Häkchen: Welche Bausteine sind in der gemischten Übung dabei? Automatisch kommt einer dazu, sobald der vorige zu 85 % sitzt.
// Gespeichert in S.grammatik (wird mit abgeglichen, der jüngere Stand gewinnt); der Präpositionen-Kurs behält seinen alten Schlüssel.
const kursAktivKey = (K) => (K.id === "praep" ? "praepkurs:aktiv" : "kurs:" + K.id + ":aktiv");
function kursAuto(K) { // Anzahl der Bausteine, die nach dem Fortschritt automatisch frei sind
  const B = K.bausteine; let n = 1;
  for (let i = 0; i < B.length - 1 && kursStand(K, B[i]).prozent >= KURS_FREI_AB; i++) n = i + 2;
  return n;
}
function kursAktiv(K) { // Menge der angehakten Baustein-Kennungen
  const B = K.bausteine, auto = kursAuto(K), h = S.grammatik[kursAktivKey(K)];
  if (h) {
    const an = new Set(h.an || []);
    for (let i = Math.max(0, h.auto || 0); i < auto; i++) an.add(B[i].id); // seitdem automatisch dazugekommen
    return an;
  }
  return new Set(B.slice(0, Math.max(1, auto)).map((b) => b.id));
}
function kursAktivSetzen(K, an) {
  S.grammatik[kursAktivKey(K)] = { an: [...an], auto: kursAuto(K), zuletzt: Date.now(), richtig: 0, falsch: 0, intervall: 0, faellig: 8.64e15 };
  speichern();
}
// Kurse mit „einEbene“ (Präpositionen) haben keine Häkchen: Ein Baustein ist „begonnen“, sobald ein Lückensatz daraus geübt wurde.
// Die gemischte Übung nimmt alle begonnenen Bausteine; Schwerpunkt = der zuletzt geübte.
const kursBegonnen = (K, B) => kursTeile(K, B).saetze.some((x) => { const g = S.grammatik[x.key]; return !!g && g.richtig + g.falsch > 0; });
const kursZuletzt = (K, B) => Math.max(0, ...kursTeile(K, B).saetze.map((x) => (S.grammatik[x.key] || {}).zuletzt || 0));
const kursAktivListe = (K) => {
  if (K.einEbene) { const b = K.bausteine.filter((x) => kursBegonnen(K, x)); return b.length ? b : K.bausteine.slice(0, 1); }
  const an = kursAktiv(K); return K.bausteine.filter((b) => an.has(b.id));
};
// Schwerpunkt = der hinterste angehakte Baustein (außer „Alles gemischt“) · ohne Häkchen: der zuletzt geübte
const kursSchwerpunkt = (K) => {
  if (K.einEbene) { const l = kursAktivListe(K); return l.slice().sort((a, b) => kursZuletzt(K, b) - kursZuletzt(K, a))[0] || null; }
  return kursAktivListe(K).filter((b) => b.id !== "mix").pop() || null;
};

// Lückensatz zum Eintippen (✍️): dieselbe Aufgabe, nur ohne Auswahl
function kursTippAufgabe(set, x) {
  const a = lueckeAufgabe(set, x);
  return { ...a, optionen: null, tippen: true, keinMikro: true, frage: a.frage.replace('<div class="leise">', '<div class="leise">✍️ Fehlendes Wort eintippen · ') };
}
// Wendung lesen (👁️): italienischer Text, deutsche Bedeutung auswählen
function kursLeseAufgabe(k, pool) {
  const a = hoerAufgabe(k, pool);
  return { ...a, beimStart: null, frage: `<div class="leise">👁️ Was bedeutet das?</div><div class="gross" style="font-size:26px">${esc(k.it)}</div>${lautBtn(k.it)}` };
}
// Das entscheidende kleine Wort einer Wendung finden (Präposition, Verb …) – laut der Verwechslungs-Liste des Kurses.
// Ergebnis: { vor, wort, nach, elidiert } oder null. Wörter aus „verwechslungZuletzt“ (z. B. der Artikel il) nur, wenn sonst nichts passt.
function kursSchluesselwort(K, k) {
  const map = K.verwechslung; if (!map) return null;
  const toks = String(k.it).split(" "), zuletzt = new Set(K.verwechslungZuletzt || []);
  const finde = (spaet) => {
    for (let i = 0; i < toks.length; i++) {
      const tok = toks[i], rein = tok.replace(/[.,!?;:]+$/, ""), low = rein.toLowerCase(), satzz = tok.slice(rein.length);
      const vor = toks.slice(0, i).join(" "), nach = (rest) => [rest + satzz, ...toks.slice(i + 1)].join(" ").trim();
      const ok = (w) => map[w] && zuletzt.has(w) === spaet && (!spaet || i === 0); // Notfall-Wörter (il) nur ganz am Anfang: il lunedì
      if (ok(low)) return { vor, wort: rein, nach: nach(""), elidiert: false };
      const ap = low.indexOf("'");
      if (ap > 0 && ap < low.length - 1 && ok(low.slice(0, ap + 1))) return { vor, wort: rein.slice(0, ap + 1), nach: nach(rein.slice(ap + 1)), elidiert: true };
    }
    return null;
  };
  return finde(false) || finde(true);
}
// Auswahl: richtiges Wort + verwechselbare Nachbarn. Gleichwertige Formen (KARTEN_ALTERNATIVEN) werden nie als falsch angeboten.
function kursWahlOptionen(K, k, s) {
  const map = K.verwechslung, low = s.wort.toLowerCase(), gross = s.wort[0] !== s.wort[0].toLowerCase();
  const form = (w) => (gross ? w.charAt(0).toUpperCase() + w.slice(1) : w);
  const satz = (w) => [s.vor, w + (s.elidiert && !w.endsWith("'") ? " " : "") + (s.elidiert ? s.nach : (s.nach ? " " + s.nach : ""))].join(" ").trim();
  const richtigeFormen = new Set([k.it, ...((window.KARTEN_ALTERNATIVEN || {})[k.id] || [])].map((x) => saeubern(x)));
  const kandidaten = [...(map[low] || []), ...(map[low] || []).flatMap((w) => map[w] || [])];
  const aus = [];
  kandidaten.forEach((w) => { const f = form(w); if (w !== low && !aus.includes(f) && aus.length < 3 && !richtigeFormen.has(saeubern(satz(w)))) aus.push(f); });
  return aus.length >= 2 ? mischen([s.wort, ...aus]) : null;
}
// 🔎 Wendung mit Lücke: das verwechselbare Wort auswählen (lesen: mit deutscher Bedeutung · hören: nur vorgesprochen)
function kursWahlAufgabe(K, k, pool, hoeren) {
  const s = kursSchluesselwort(K, k), optionen = s && kursWahlOptionen(K, k, s);
  if (!optionen) return hoeren ? hoerAufgabe(k, pool) : kursLeseAufgabe(k, pool);
  const luecke = `${esc(s.vor)} <u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>${s.elidiert || /^[.,!?;:]/.test(s.nach) ? "" : " "}${esc(s.nach)}`.trim();
  return {
    frage: hoeren
      ? `<div class="leise">🎧 Hör genau hin – welches Wort fehlt?</div><div class="mitte-zentriert" style="margin:8px 0;flex-direction:row;justify-content:center">${lautBtn(k.it)}${langsamBtn(k.it)}</div><div class="gross" style="font-size:24px">${luecke}</div>`
      : `<div class="leise">👁️ ${esc(k.de)}</div><div class="gross" style="font-size:26px">${luecke}</div>`,
    beimStart: hoeren ? () => setTimeout(() => sprich(k.it), 250) : null,
    optionen, richtig: s.wort, zwei: true, sprechen: k.it, erklaerung: `${k.it} = ${k.de}`, karte: k, nachHtml: hinweisHtml(k),
    sicher: () => bewerte(k.id, hoerR(k), 4),
    // Neue Wendung richtig → kommt in den Lernplan (wie bei „Hören“); sonst zählt es für lesen bzw. hören
    beiAntwort: (ok) => { if (ok && istNeu(k.id, "it-de")) bewerte(k.id, "it-de", 2); else { if (hoeren) hoerErgebnis(k, ok); else rueckmeldung(k.id, "it-de", ok); geuebt(); } },
    nichtGewusst: () => { if (zustand(k.id, "it-de")) rueckmeldung(k.id, "it-de", false); else bewerte(k.id, "it-de", 0); }
  };
}
// Wendung auf Italienisch sagen (🗣️) oder schreiben (✍️) – zählt für die Richtung „sprechen“ bzw. „schreiben“
function kursDeItAufgabe(k, sagen) {
  const r = sagen ? "de-it" : "de-it-s";
  const auch = (window.KARTEN_ALTERNATIVEN || {})[k.id] || [];
  return {
    // auch = gleichwertige Formen (KARTEN_ALTERNATIVEN), zählen ebenfalls als richtig
    tippen: true, keinMikro: !sagen, richtig: k.it, auch, sprechen: k.it, erklaerung: `${k.de} = ${k.it}`, karte: k, nachHtml: hinweisHtml(k),
    frage: `<div class="leise">${sagen ? "🗣️ Sag es auf Italienisch – 🎤 antippen (oder eintippen):" : "✍️ Schreib es auf Italienisch:"}</div><div class="gross" style="font-size:24px">${esc(k.de)}</div>`,
    beiAntwort: (ok) => { if (istNeu(k.id, r)) bewerte(k.id, r, ok ? 2 : 0); else rueckmeldung(k.id, r, ok); geuebt(); },
    nichtGewusst: () => { if (istNeu(k.id, r)) bewerte(k.id, r, 0); else rueckmeldung(k.id, r, false); },
    sicher: () => bewerte(k.id, r, 4)
  };
}
// Aufgaben aus den gegebenen Bausteinen ziehen; der Schwerpunkt-Baustein kommt doppelt so oft dran, Schwaches öfter
function kursAufgaben(K, bausteine, n, schwerpunkt) {
  const saetze = [], karten = [];
  bausteine.forEach((B) => {
    const t = kursTeile(K, B), f = B === schwerpunkt ? 2 : 1;
    t.saetze.forEach((x) => saetze.push({ ...x, f }));
    t.karten.forEach((k) => karten.push({ k, f }));
  });
  const kPool = karten.map((x) => x.k);
  const nAus = Math.round(n * 0.35), nTipp = Math.round(n * 0.2);
  const gezogeneS = gZiehen(saetze, (x) => x.key, Math.min(saetze.length, nAus + nTipp), (x) => x.f);
  const aufgaben = [];
  gezogeneS.forEach((x, i) => aufgaben.push(i >= nAus && !String(x.x.a).includes("…") ? kursTippAufgabe(x.set, x.x) : lueckeAufgabe(x.set, x.x)));
  // Jede Übungsart gehört zu EINER Richtung der Karte (sagen 🗣️, schreiben ✍️, hören/Diktat 🎧, lesen 👁️). „Sitzt“ und „aussortiert“
  // gelten je Richtung: Eine Karte, die z. B. nur im Hören aussortiert ist, kommt zum Sagen weiter dran.
  const arten = ["sagen", "schreiben", "hoeren", "lesen"];
  const artRichtung = (k, art) => (art === "sagen" ? "de-it" : art === "schreiben" ? "de-it-s" : art === "lesen" ? "it-de" : hoerRichtung(k, "it-de"));
  const artMoeglich = (k, art) => (art === "sagen" || art === "schreiben" ? !langerSatz(k) && richtungOk(k, artRichtung(k, art)) : true);
  const artenFuer = (k) => { const m = arten.filter((a) => artMoeglich(k, a)), f = m.filter((a) => gewicht(k.id, artRichtung(k, a)) > 0); return f.length ? f : m; };
  const kWeight = (x) => Math.max(0, ...arten.filter((a) => artMoeglich(x.k, a)).map((a) => gewicht(x.k.id, artRichtung(x.k, a)))) * x.f;
  const faelligeArten = (k) => arten.filter((a) => artMoeglich(k, a)).filter((a) => { const rr = artRichtung(k, a), z = zustand(k.id, rr); return z && z.faellig <= Date.now() && !istWeg(k.id, rr); });
  const faelligOderNeu = karten.filter((x) => istNeu(x.k.id, "it-de") ? kWeight(x) > 0 : faelligeArten(x.k).length > 0); // wie „Heute üben“: Fälliges und Neues
  const kOffen = faelligOderNeu.length ? faelligOderNeu : karten.filter((x) => kWeight(x) > 0), kPoolK = kOffen.length ? kOffen : karten.filter((x) => !istWeg(x.k.id));
  const gezogeneK = gewichtetZiehen(kPoolK.length ? kPoolK : karten, kWeight, Math.min(kPoolK.length || karten.length, n - aufgaben.length));
  // neue Wendungen erst kennenlernen (lesen/hören), bekannte in allen Übungsarten
  gezogeneK.forEach((x, i) => {
    const k = x.k;
    // immer das verwechselbare Wort abfragen (Präposition, Verb …), nicht nur die Bedeutung
    if (istNeu(k.id, "it-de")) return aufgaben.push(kursWahlAufgabe(K, k, kPool, i % 2 === 1));
    const fa = faelligeArten(k), moegl = fa.length ? fa : artenFuer(k), art = moegl[i % moegl.length] || "lesen";
    if ((art === "sagen" || art === "schreiben") && langerSatz(k)) return aufgaben.push(kursWahlAufgabe(K, k, kPool, false));
    aufgaben.push(art === "sagen" ? (SR ? kursDeItAufgabe(k, true) : kursDeItAufgabe(k, false)) : art === "schreiben" ? kursDeItAufgabe(k, false)
      : art === "hoeren" ? kursWahlAufgabe(K, k, kPool, true) : kursWahlAufgabe(K, k, kPool, false));
  });
  return mischen(aufgaben);
}
// Gemischt üben: alle angehakten Bausteine, Schwerpunkt auf dem hintersten
function kursMixAufgaben(K, n) {
  const liste = kursAktivListe(K);
  return kursAufgaben(K, liste.length ? liste : K.bausteine.slice(0, 1), n, kursSchwerpunkt(K));
}
function kursUebungStarten(K, B) {
  heuteAktiv = null;
  const n = heuteAnzahl(K.id) || 12;
  const aufgaben = B ? kursAufgaben(K, [B], n, B) : kursMixAufgaben(K, n);
  if (!aufgaben.length) return toast("Noch keine Aufgaben.", 2500);
  const ziel = "kurs/" + K.id + (B ? ":" + B.id : "");
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: ziel, titel: B ? B.sym + " " + B.name : K.sym + " " + K.mixTitel, nochmal: ziel });
}
// ---------- Präpositionen & Co.: eine Ebene – gemischt üben, Bausteine, Unterscheidungs-Übungen ----------
function kursEinEbeneSeite(K) {
  setzeKopf(K.sym + " " + K.titel, "grammatik");
  const liste = kursAktivListe(K), sp = kursSchwerpunkt(K), quer = K.quer || [];
  const begonnen = K.bausteine.filter((b) => kursBegonnen(K, b));
  zeige(`
    <p>${K.intro}</p>
    <button class="btn voll" id="pkLos" style="min-height:56px;font-size:18px">▶ ${esc(K.mixTitel)} üben (${heuteAnzahl(K.id) || 12} Aufgaben)</button>
    <p class="leise" style="text-align:center;margin-top:4px">${begonnen.length ? `Aus ${begonnen.length === 1 ? "1 begonnenem Baustein" : begonnen.length + " begonnenen Bausteinen"}${sp && begonnen.length > 1 ? `, Schwerpunkt: ${esc(sp.name)} (zuletzt geübt)` : ""}` : `Noch kein Baustein begonnen – es geht mit „${esc(liste[0].name)}“ los. Übe einen Baustein, dann kommt er hier automatisch dazu.`}</p>
    <h2>Bausteine</h2>
    ${kursListeHtml(K, false)}
    ${quer.length ? `<h2>Unterscheidungs-Übungen</h2><p class="leise" style="margin-top:-6px">Verwechslungen gezielt üben – aus Bausteinen, die du schon begonnen hast.</p>
    <div class="liste">${quer.map((q) => { const n = q.bausteine.filter((id) => kursBegonnen(K, K.bausteine.find((b) => b.id === id))).length; return `<button class="zeile${n ? "" : " gedimmt"}" data-gehe="kursquer/${K.id}:${q.id}"><span class="sym">${q.sym}</span><span class="mitte">${esc(q.name)}<small>${esc(q.text)} · ${n ? `aus ${n} von ${q.bausteine.length} Bausteinen` : "noch kein Baustein davon begonnen"}</small></span><span class="pfeil">›</span></button>`; }).join("")}</div>` : ""}
    <details class="leise" style="margin-top:12px"><summary>So funktioniert es</summary>
      <p>Jeder <b>Baustein</b> ist klein und einzeln übbar: Regeln, neue Wendungen, Lückensätze und Karteikarten. Ein Baustein gilt als <b>begonnen</b>, sobald du einen seiner Lückensätze geübt hast.</p>
      <p><b>${esc(K.mixTitel)}</b> mischt alle begonnenen Bausteine, der zuletzt geübte kommt doppelt so oft dran. Dasselbe passiert bei „Heute üben“.</p>
      <p>Die <b>Unterscheidungs-Übungen</b> greifen genau die Wörter heraus, die man verwechselt (zum Beispiel a, in oder da?).</p>
      <p>Ein <b>Lückensatz sitzt</b>, wenn du ihn zweimal hintereinander richtig hattest. Eine <b>Wendung sitzt</b>, wenn sie in einer Richtung (lesen, sprechen oder schreiben) gefestigt ist – oder aussortiert.</p></details>`);
  document.getElementById("pkLos").onclick = () => kursUebungStarten(K, null);
}
// Stand einer Karte in allen Übungsarten, z. B. „👁️ jung · 🗣️ im Lernen“
function karteStandText(k) {
  if (istAussortiert(k.id)) return "🗃️ aussortiert";
  if (istPausiert(k.id)) return "⏸️ pausiert";
  return RICHTUNGEN.filter((r) => richtungOk(k, r)).map((r) => { const z = zustand(k.id, r); return z ? `${RICHTUNG_SYM[r]} ${istAussortiert(k.id, r) ? "🗃️" : istPausiert(k.id, r) ? "⏸️" : STUFEN_NAMEN[stufeVon(z)]}` : ""; }).filter(Boolean).join(" · ") || "✨ neu";
}
// Wendungen eines Bausteins: erst die Liste mit Stand (Häkchen „sitzt“), oben die Knöpfe zum Kennenlernen und Üben
function kursWendungenSeite(arg) {
  const [kid, bid] = String(arg || "").split(":"), K = kursNach(kid), B = K && K.bausteine.find((b) => b.id === bid);
  if (!B) return geheZu("grammatik");
  const ziel = "kurs/" + K.id + ":" + B.id, { karten } = kursTeile(K, B);
  const neu = karten.filter((k) => istNeu(k.id, "it-de") && !istWeg(k.id));
  const sitzen = karten.filter(kursKarteSitzt).length, p = karten.length ? Math.round((100 * sitzen) / karten.length) : 0;
  setzeKopf("🗂️ " + B.name, ziel);
  zeige(`
    ${neu.length ? `<button class="btn voll" id="kwNeu" style="min-height:56px;font-size:18px">✨ ${Math.min(15, neu.length)} neue Wendungen kennenlernen</button>` : ""}
    <button class="btn${neu.length ? " zweit" : ""} voll" id="kwKarten" style="${neu.length ? "margin-top:8px" : "min-height:56px;font-size:18px"}">🗂️ Als Karteikarten üben</button>
    <p class="leise" style="margin-top:4px">Karteikarten: lesen, sprechen, schreiben. ✓ = sitzt (kommt erst in einem halben Jahr wieder).</p>
    <div class="fortschritt"><span>${sitzen} von ${karten.length} Wendungen sitzen · ${neu.length} noch neu</span>${kursBalken(p)}</div>
    <div class="liste">${karten.map((k) => `<button class="zeile" data-gehe="wort/${encodeURIComponent(k.id)}"><span class="mitte">${esc(k.it)}<small>${esc(k.de)} · ${karteStandText(k)}</small></span></button>`).join("")}</div>`);
  const zurueck = "kurswendungen/" + arg;
  const pn = document.getElementById("kwNeu");
  if (pn) pn.onclick = () => { heuteAktiv = null; const l = neu.slice(0, 15).map((k) => ({ k, r: "it-de" })); kartenRunde(l, { zurueck, entdecken: true, neuKeys: new Set(l.map((x) => schluessel(x.k.id, x.r))) }); };
  document.getElementById("kwKarten").onclick = () => {
    heuteAktiv = null;
    const bekannt = karten.filter((k) => !istNeu(k.id, "it-de")), basis = bekannt.length >= 5 ? bekannt : karten;
    const liste = ohneAussortierte(mischen(basis).slice(0, 15).flatMap((k) => richtungenFuerKarte(k, LERN_RICHTUNGEN).filter((r) => r === "it-de" || !istNeu(k.id, "it-de")).map((r) => ({ k, r }))));
    kartenRunde(verteilen(liste).slice(0, 20), { zurueck });
  };
}
// Lückensätze eines Bausteins: erst die Liste mit Stand (Häkchen „sitzt“, 🗃️ aussortieren), oben der Knopf zum Üben
function kursSaetzeSeite(arg) {
  const [kid, bid] = String(arg || "").split(":"), K = kursNach(kid), B = K && K.bausteine.find((b) => b.id === bid);
  if (!B) return geheZu("grammatik");
  setzeKopf("🧷 " + B.name, "kurs/" + K.id + ":" + B.id);
  const { saetze } = kursTeile(K, B), keys = saetze.map((x) => x.key), st = gStandSumme(keys);
  zeige(`
    <button class="btn voll" id="ksUeben" style="min-height:60px;font-size:19px">▶ ${Math.min(10, saetze.length)} Lückensätze üben</button>
    <p class="leise" style="margin-top:4px">Fälliges und Fehler kommen zuerst dran.</p>
    ${nurAuswaehlenSchalter()}
    <div class="fortschritt"><span>${gStandText(st, "Sätze")}</span>${kursBalken(st.prozent)}</div>
    <div class="liste">${saetze.map((x, i) => gZeile(keys[i], lueckeFett(x.x.s, x.x.a), x.x.de ? esc(x.x.de) : "")).join("")}</div>`);
  const los = () => {
    const aufgaben = gZiehen(saetze, (x) => x.key, Math.min(10, saetze.length)).map((x) => gStufe(lueckeAufgabe(x.set, x.x), x.key, "satz"));
    quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "kurssaetze/" + arg, titel: B.sym + " " + B.name, nochmal: los });
  };
  document.getElementById("ksUeben").onclick = los;
}
// Unterscheidungs-Übung: Lückensätze und Wendungen aus den schon begonnenen Bausteinen, dazu die passende Regel
function kursQuerSeite(arg) {
  const [kid, qid] = String(arg || "").split(":"), K = kursNach(kid), q = K && (K.quer || []).find((x) => x.id === qid);
  if (!q) return geheZu(K ? "kurs/" + K.id : "grammatik");
  setzeKopf(q.sym + " " + q.name, "kurs/" + K.id);
  const bs = q.bausteine.map((id) => K.bausteine.find((b) => b.id === id)).filter(Boolean), da = bs.filter((b) => kursBegonnen(K, b));
  const n = heuteAnzahl(K.id) || 12;
  zeige(`
    <p>${esc(q.text)}</p>
    <button class="btn voll" id="kqLos" style="min-height:56px;font-size:18px" ${da.length ? "" : "disabled"}>▶ ${n} Aufgaben üben</button>
    <p class="leise" style="text-align:center;margin-top:4px">${da.length ? `Aus ${da.length === 1 ? "1 Baustein" : da.length + " Bausteinen"}, die du schon begonnen hast.` : "Übe zuerst einen dieser Bausteine – dann gibt es hier Aufgaben."}</p>
    <div class="liste">${bs.map((b) => { const st = kursStand(K, b), ok = da.includes(b); return `<button class="zeile${ok ? "" : " gedimmt"}" data-gehe="kurs/${K.id}:${b.id}"><span class="sym">${ok ? "✓" : "○"}</span><span class="mitte">${esc(b.name)}<small>${ok ? st.prozent + " % sitzen" : "noch nicht begonnen"}</small></span><span class="pfeil">›</span></button>`; }).join("")}</div>
    ${(q.regeln || []).length ? `<h2>Zum Nachlesen</h2><div class="hilfe regeln">${kursRegelHtml(K, q.regeln)}</div>` : ""}`);
  const los = () => {
    heuteAktiv = null;
    const aufgaben = kursAufgaben(K, da, n, null);
    if (!aufgaben.length) return toast("Noch keine Aufgaben.", 2500);
    quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "kursquer/" + arg, titel: q.sym + " " + q.name, nochmal: los });
  };
  const b = document.getElementById("kqLos"); if (b) b.onclick = los;
}
// Regeln je Baustein: die passenden Teile der Regelseite (<h3 data-teil="…">)
function kursRegelHtml(K, teile) {
  const stuecke = String((window.GRAMMATIK_HILFE || {})[K.regel] || "").split(/(?=<h3 data-teil=")/);
  return stuecke.filter((s) => teile.some((t) => s.startsWith(`<h3 data-teil="${t}"`))).join("");
}
function kursRegelnSeite(arg) {
  const [kid, bid] = String(arg || "").split(":"), K = kursNach(kid), B = K && K.bausteine.find((b) => b.id === bid);
  if (!B) return geheZu(K ? "kurs/" + K.id : "grammatik");
  setzeKopf("📖 Regeln: " + B.name, "kurs/" + K.id + ":" + B.id);
  zeige(`<div class="hilfe regeln">${kursRegelHtml(K, B.regeln || [])}</div>
    ${K.einEbene ? "" : `<div class="liste" style="margin-top:10px">
      <button class="zeile" data-gehe="regeln/${K.regel}"><span class="sym">📖</span><span class="mitte">Alle ${esc(K.regelTitel)}<small>Die ganze Übersicht</small></span><span class="pfeil">›</span></button>
    </div>`}`);
}
const kursBalken = (p) => `<div class="balken-reihe"><div class="balken"><i style="width:${p}%"></i></div><span>${p} %</span></div>`;
// Überblick über alle Bausteine (Kurs-Seite und Regelseite): Häkchen = in der gemischten Übung dabei
function kursListeHtml(K, klein) {
  const an = kursAktiv(K);
  return `<div class="liste">${K.bausteine.map((B, i) => {
    const st = kursStand(K, B), dabei = K.einEbene ? kursBegonnen(K, B) : an.has(B.id);
    if (K.einEbene) return `<button class="zeile" data-gehe="kurs/${K.id}:${B.id}"><span class="sym">${B.sym}</span><span class="mitte">${i + 1}. ${esc(B.name)}<small>${dabei ? `${st.s}/${st.sGesamt} Sätze · ${st.k}/${st.kGesamt} Wendungen sitzen` : `noch nicht begonnen · ${st.sGesamt} Sätze, ${st.kGesamt} Wendungen`}</small>${kursBalken(st.prozent)}</span><span class="pfeil">›</span></button>`;
    return `<button class="zeile pk-zeile${dabei ? " aktiv" : ""}" data-gehe="kurs/${K.id}:${B.id}"><span class="haken haken-gross" data-kurshaken="${K.id}:${B.id}" role="checkbox" aria-checked="${dabei}" title="In der gemischten Übung dabei">${dabei ? "✓" : ""}</span><span class="sym">${B.sym}</span><span class="mitte">${i + 1}. ${esc(B.name)}<small>${st.prozent} % sitzen${klein ? "" : ` · ${st.s}/${st.sGesamt} Sätze · ${st.k}/${st.kGesamt} Wendungen`}${dabei ? "" : " · nicht dabei"}</small>${kursBalken(st.prozent)}</span><span class="pfeil">›</span></button>`;
  }).join("")}</div>`;
}
// Häkchen antippen = Baustein in die gemischte Übung aufnehmen / herausnehmen (Zeile antippen = Baustein öffnen)
function kursHakenVerdrahten(neuZeichnen) {
  $app.querySelectorAll("[data-kurshaken]").forEach((x) => (x.onclick = (ev) => {
    ev.stopPropagation();
    const [kid, id] = x.dataset.kurshaken.split(":"), K = kursNach(kid), an = kursAktiv(K), B = K.bausteine.find((b) => b.id === id);
    if (an.has(id)) { if (an.size === 1) return toast("Mindestens ein Baustein muss dabei sein.", 2500); an.delete(id); } else an.add(id);
    kursAktivSetzen(K, an);
    toast(an.has(id) ? `✓ ${B.name}: in der gemischten Übung dabei` : `${B.name}: nicht mehr dabei`, 2500);
    ohneSprung(neuZeichnen);
  }));
}
function kursSeite(arg) {
  const [kid, bid] = String(arg || "").split(":"), K = kursNach(kid);
  if (!K) return geheZu("grammatik");
  const B = bid && K.bausteine.find((b) => b.id === bid);
  if (B) return kursBausteinSeite(K, B);
  if (K.einEbene) return kursEinEbeneSeite(K);
  setzeKopf(K.sym + " " + K.titel, "grammatik");
  const liste = kursAktivListe(K), sp = kursSchwerpunkt(K), alle = K.bausteine.length;
  zeige(`
    <p>${K.intro} <b>${alle} Bausteine</b> in fester Reihenfolge. Jede Übung mischt Lückensätze, kurze Wendungen, Hören, Sprechen und Schreiben. Was du falsch hast, kommt öfter dran.</p>
    <button class="btn voll" id="pkLos" style="min-height:56px;font-size:18px">▶ ${esc(K.mixTitel)} üben (${heuteAnzahl(K.id) || 12} Aufgaben)</button>
    <p class="leise" style="text-align:center;margin-top:4px">Aus ${liste.length === 1 ? "1 Baustein" : liste.length + " Bausteinen"}${sp && liste.length > 1 ? `, Schwerpunkt auf ${K.bausteine.indexOf(sp) + 1}. ${esc(sp.name)}` : ""} · ✓ = dabei, Häkchen antippen zum Ändern</p>
    ${kursListeHtml(K, false)}
    <div class="liste" style="margin-top:10px"><button class="zeile" data-gehe="regeln/${K.regel}"><span class="sym">📖</span><span class="mitte">${esc(K.regelTitel)}<small>Alles zum Nachschlagen</small></span><span class="pfeil">›</span></button></div>
    <details class="leise" style="margin-top:12px"><summary>So funktioniert der Kurs</summary>
      <p>Mit dem <b>Häkchen</b> bestimmst du, welche Bausteine in „${esc(K.mixTitel)} üben“ (und in „Heute üben“) vorkommen. Der hinterste angehakte Baustein kommt doppelt so oft dran. Sitzt ein Baustein zu ${KURS_FREI_AB} %, wird der nächste automatisch angehakt – du kannst ihn jederzeit wieder abhaken.</p>
      <p>Ein <b>Lückensatz sitzt</b>, wenn du ihn zweimal hintereinander richtig hattest. Eine <b>Wendung sitzt</b>, wenn sie in einer Richtung (lesen, sprechen oder schreiben) gefestigt ist – oder aussortiert.</p>
      <p>Die Wendungen laufen zusätzlich im normalen Lernplan mit (Wiederholen), damit sie nicht verblassen. Die Anzahl der Aufgaben stellst du unter ⚙️ ein (0 = Schritt in „Heute üben“ aus).</p></details>`);
  document.getElementById("pkLos").onclick = () => kursUebungStarten(K, null);
  kursHakenVerdrahten(() => kursSeite(K.id));
}
function kursBausteinSeite(K, B) {
  const i = K.bausteine.indexOf(B), st = kursStand(K, B), { karten } = kursTeile(K, B), ziel = "kurs/" + K.id + ":" + B.id;
  const neu = karten.filter((k) => istNeu(k.id, "it-de") && !istWeg(k.id));
  setzeKopf(`${B.sym} ${i + 1}. ${B.name}`, "kurs/" + K.id);
  zeige(`
    <p>${esc(B.text)}</p>
    <div class="statistik">
      <div><b>${st.prozent} %</b><span>sitzen</span></div>
      <div><b>${st.s}/${st.sGesamt}</b><span>Lückensätze sitzen</span></div>
      <div><b>${st.k}/${st.kGesamt}</b><span>Wendungen sitzen</span></div>
      <div><b>${neu.length}</b><span>Wendungen noch neu</span></div>
    </div>
    <button class="btn voll" id="pbLos" style="min-height:56px;font-size:18px">▶ Diesen Baustein üben</button>
    <p class="leise" style="text-align:center;margin-top:4px">Alle Übungsarten gemischt</p>
    <h2>Einzeln üben</h2>
    <p class="leise">In dieser Reihenfolge aufgebaut: erst die Regel verstehen, dann die Wendungen kennenlernen und üben, zum Schluss die Regel in Lückensätzen anwenden.</p>
    <div class="liste">
      ${(B.regeln || []).length ? `<button class="zeile" data-gehe="kursregeln/${K.id}:${B.id}"><span class="sym">📖</span><span class="mitte">1. Regeln zu diesem Baustein<small>${K.einEbene ? "Nur die Regeln für diesen Baustein" : "Der passende Teil aus den " + esc(K.regelTitel)}</small></span><span class="pfeil">›</span></button>` : ""}
      ${karten.length ? `<button class="zeile" data-gehe="kurswendungen/${K.id}:${B.id}"><span class="sym">🗂️</span><span class="mitte">2. Wendungen<small>${karten.length} Karten${neu.length ? ` · ${neu.length} noch neu` : ""} – Liste mit Stand, dann kennenlernen und üben</small></span><span class="pfeil">›</span></button>` : ""}
      ${K.einEbene ? `<button class="zeile" data-gehe="kurssaetze/${K.id}:${B.id}"><span class="sym">🧷</span><span class="mitte">3. Lückensätze<small>${st.sGesamt} Sätze – Liste mit Stand, dann üben</small></span><span class="pfeil">›</span></button>` : B.saetze.filter((id) => LUECKEN[id]).map((id, j) => `<button class="zeile" data-gehe="uebung/${id}"><span class="sym">🧷</span><span class="mitte">3${B.saetze.length > 1 ? String.fromCharCode(97 + j) : ""}. ${esc(LUECKEN[id].titel)}<small>${LUECKEN[id].saetze.length} Lückensätze</small></span><span class="pfeil">›</span></button>`).join("")}
    </div>`);
  document.getElementById("pbLos").onclick = () => kursUebungStarten(K, B);
}
// 📖 Regelseiten (Text in data/grammatik.js → GRAMMATIK_HILFE), darunter die passenden Übungen; gibt es einen Kurs dazu: Stand je Baustein
const REGEL_TITEL = { praep: "Regeln der Präpositionen", fare: "Regeln: fare, avere, essere, stare" };
function regelnSeite(id) {
  if (!(window.GRAMMATIK_HILFE || {})[id]) return geheZu("grammatik");
  setzeKopf("📖 " + (REGEL_TITEL[id] || "Regeln"), "grammatik");
  const gruppe = GRAMMATIK_GRUPPEN.find((g) => g[2] === id);
  const uebungen = gruppe ? gruppe[1].filter((x) => LUECKEN[x]) : [];
  const K = kursZurRegel(id);
  const kurs = K ? `<div class="liste"><button class="zeile" data-gehe="kurs/${K.id}"><span class="sym">${K.sym}</span><span class="mitte">Zum ${esc(K.titel)}<small>Die Regeln Baustein für Baustein üben</small></span><span class="pfeil">›</span></button></div><h2>Dein Stand je Baustein</h2>${kursListeHtml(K, true)}<h2>Die Regeln</h2>` : "";
  zeige(`${kurs}<div class="hilfe regeln">${GRAMMATIK_HILFE[id]}</div>
    ${uebungen.length ? `<h2>Dazu üben</h2><div class="liste">${uebungen.map((x) => `<button class="zeile" data-gehe="uebung/${x}"><span class="sym">🧷</span><span class="mitte">${esc(LUECKEN[x].titel)}<small>Lückensätze</small></span><span class="pfeil">›</span></button>`).join("")}</div>` : ""}`);
  if (kurs) kursHakenVerdrahten(() => regelnSeite(id)); // Häkchen auch hier bedienbar
}
function grammatikMenue() {
  setzeKopf("Grammatik", "start");
  const fv = gFaellig("verb:"), fa = gFaellig("art:"), fs = gFaellig("satz:");
  const hinweis = (n) => (n ? ` · <b>${n} zum Wiederholen</b>` : "");
  zeige(`
    ${nurAuswaehlenSchalter()}
    <div class="liste">
      <button class="zeile" data-gehe="verben"><span class="sym">🔤</span><span class="mitte">Verben konjugieren<small>essere, avere, -are/-ere/-ire, unregelmäßige${hinweis(fv)}</small>${kursBalken(verbeProzent(() => true))}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="themen"><span class="sym">📚</span><span class="mitte">Themen<small>Zahlen, Uhrzeit, Familie, Essen … – je Thema alle Karten und 🧭 Thema üben</small>${kursBalken(gesamtGefestigt().prozent)}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="uebung/zahlen"><span class="sym">🔢</span><span class="mitte">Zahlen<small>0 bis 100 und mehr${hinweis(gFaellig("zahl:"))}</small>${kursBalken(poolProzent("zahl:", 20))}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="verbsatz"><span class="sym">✍️</span><span class="mitte">Verben im Satz (eintippen)<small>Die Verbform selbst schreiben – wirkt am stärksten${hinweis(gFaellig("vsatz:"))}</small>${kursBalken(gStandSumme(VERB_SAETZE.map(vsKey)).prozent)}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="tabellen"><span class="sym">📋</span><span class="mitte">Verbtabellen nachschlagen<small>Alle Formen zum Anhören</small></span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="artikel"><span class="sym">🏷️</span><span class="mitte">Artikel üben<small>il, lo, la, l', i, gli, le${hinweis(fa)}</small>${kursBalken(poolProzent("art:", 30))}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="satzliste"><span class="sym">🧩</span><span class="mitte">Satzbau<small>Wörter in die richtige Reihenfolge bringen${hinweis(fs)}</small>${kursBalken(gStandSumme(SAETZE_LISTE.map(satzKey)).prozent)}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="cecisono"><span class="sym">📍</span><span class="mitte">c'è / ci sono<small>„es gibt“ – Einzahl oder Mehrzahl?${hinweis(gFaellig("ce:"))}</small>${kursBalken(gStandSumme(CE_CI_SONO.map(ceKey)).prozent)}</span><span class="pfeil">›</span></button>
    </div>
    ${grammatikGruppenHtml(hinweis)}
    <p class="leise">Die App merkt sich deine Fehler: Was du falsch hattest, kommt bald wieder, was sitzt, erst zum nächsten Termin. Balken = Anteil, der sitzt.</p>
    <h2>Kurz erklärt</h2>
    <details class="hilfe"><summary>Verben im Präsens</summary>${GRAMMATIK_HILFE.verben}</details>
    <details class="hilfe" style="margin-top:8px"><summary>Artikel</summary>${GRAMMATIK_HILFE.artikel}</details>
    <details class="hilfe" style="margin-top:8px"><summary>Satzbau und Verneinung</summary>${GRAMMATIK_HILFE.satz}</details>
    <details class="hilfe" style="margin-top:8px"><summary>c'è / ci sono – „es gibt“</summary>${GRAMMATIK_HILFE.ce}</details>
    <div class="liste" style="margin-top:8px"><button class="zeile" data-gehe="regeln/fare"><span class="sym">📖</span><span class="mitte">fare, avere, essere, stare<small>Wann welches Verb – alle Regeln auf einer Seite</small></span><span class="pfeil">›</span></button></div>
  `);
}
// Übung c'è / ci sono
function ceAufgabe(x) {
  const gross = /^[A-Z]/.test(x.a);
  const optionen = gross ? ["C'è", "Ci sono"] : ["c'è", "ci sono"];
  const ganz = x.s.replace("___", x.a);
  return {
    frage: `<div class="leise">${esc(x.de)}</div><div class="gross" style="font-size:24px">${esc(x.s).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div>`,
    optionen, richtig: x.a, zwei: true, sprechen: ganz, erklaerung: ganz,
    beiAntwort: (ok) => gBewerte(ceKey(x), ok), sicher: () => gSicher(ceKey(x)), gKey: ceKey(x)
  };
}
// Übung "Verben im Satz": Verbform selbst eintippen
function vsatzAufgabe(x) {
  const v = ALLE_VERBEN.find((y) => y.inf === x.inf), richtig = konjugiere(v)[x.p], key = vsKey(x);
  const ganz = x.s.replace("___", richtig);
  return {
    frage: `<div class="leise">${esc(x.de)}</div><div class="gross" style="font-size:24px">${esc(x.s).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div><div class="leise">Verb: <b>${esc(x.inf)}</b> (${esc(v.de)})</div>`,
    tippen: true, richtig, sprechen: ganz, erklaerung: ganz,
    beiAntwort: (ok) => gBewerte(key, ok), nichtGewusst: () => gBewerte(key, false), sicher: () => gSicher(key), gKey: key
  };
}
// Satzbau, Verben im Satz, c'è / ci sono: erst die Liste der Sätze mit Stand, oben der Knopf zum Üben
// „Sinnvoll erweitern“ bei Grammatik-Übungen: ein Wunsch an Claude über das Postfach (wie bei den Kartengruppen). Mit der nächsten Version kommen 10 neue Sätze dazu.
const erweiternBitte = (titel) => `Bitte erweitere die Übung „${String(titel).replace(/^[^\p{L}\p{N}]+/u, "").trim()}“ um 10 sinnvolle Sätze.`;
const erweiternGefragt = (bitte) => (S.wuensche || []).some((w) => w.nachricht === bitte && !postEingang().some((p) => p.bezug === bitte));
const erweiternHtml = (bitte) => { const g = erweiternGefragt(bitte); return `<button class="btn zweit voll" id="gErweitern" style="margin-top:12px" ${g ? "disabled" : ""}>${g ? "✓ Erweiterung bei Claude angefragt" : "✨ Sinnvoll erweitern (10 Sätze)"}</button>
    <p class="leise">„Sinnvoll erweitern“ schickt Claude einen Wunsch: Mit der nächsten Version kommen 10 passende Sätze dazu – die Antwort steht im Postfach.</p>`; };
const erweiternVerdrahten = (bitte, neuZeichnen) => { const er = document.getElementById("gErweitern"); if (er && !erweiternGefragt(bitte)) er.onclick = () => { nachrichtSenden(bitte); ohneSprung(neuZeichnen); }; };
function satzListeSeite(titel, knopf, zeilen, keys, los, schalter) {
  setzeKopf(titel, "grammatik");
  const st = gStandSumme(keys);
  zeige(`
    <button class="btn voll" id="slUeben" style="min-height:60px;font-size:19px">${knopf}</button>
    <p class="leise" style="margin-top:4px">Fälliges und Fehler kommen zuerst dran.</p>
    ${schalter ? nurAuswaehlenSchalter() : ""}
    <div class="fortschritt"><span>${gStandText(st, "Sätze")}</span>${kursBalken(st.prozent)}</div>
    ${erweiternHtml(erweiternBitte(titel))}
    <div class="liste">${zeilen.map((z, i) => gZeile(keys[i], z.it, z.de ? esc(z.de) : "")).join("")}</div>`);
  document.getElementById("slUeben").onclick = los;
  erweiternVerdrahten(erweiternBitte(titel), () => satzListeSeite(titel, knopf, zeilen, keys, los, schalter));
}
const satzbauListe = () => satzListeSeite("🧩 Satzbau", "▶ Satzbau üben", SAETZE_LISTE.map((x) => ({ it: esc(x.it), de: x.de })), SAETZE_LISTE.map(satzKey), () => { satz = null; geheZu("satzbau"); });
const vsatzListe = () => satzListeSeite("✍️ Verben im Satz", "▶ 10 Sätze üben", VERB_SAETZE.map((x) => { const v = ALLE_VERBEN.find((y) => y.inf === x.inf); return { it: lueckeFett(x.s, v ? konjugiere(v)[x.p] : "…") + ` <span class="leise">(${esc(x.inf)})</span>`, de: x.de }; }), VERB_SAETZE.map(vsKey), vsatzStart);
const ceListe = () => satzListeSeite("📍 c'è / ci sono", "▶ 10 Sätze üben", CE_CI_SONO.map((x) => ({ it: lueckeFett(x.s, x.a), de: x.de })), CE_CI_SONO.map(ceKey), ceStart, true);
function vsatzStart() {
  const aufgaben = gZiehen(VERB_SAETZE, vsKey, 10).map(vsatzAufgabe);
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "verbsatz", titel: "Verben im Satz", nochmal: "verbsatz" });
}
function ceStart() {
  const aufgaben = gZiehen(CE_CI_SONO, ceKey, 10).map((x) => gStufe(ceAufgabe(x), ceKey(x), "satz"));
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "cecisono", titel: "c'è / ci sono", nochmal: "cecisono" });
}
function konjugiere(v) {
  if (VERBEN_UNREGELMAESSIG[v.inf]) return VERBEN_UNREGELMAESSIG[v.inf].formen;
  const stamm = v.inf.slice(0, -3), end = v.inf.slice(-3);
  if (end === "are") {
    const s = stamm, t = ["o", "i", "a", "iamo", "ate", "ano"];
    const harte = /[cg]$/.test(s) ? "h" : "";       // cercare → cerchi, pagare → paghi
    const iEnde = /i$/.test(s);                        // mangiare → mangi, mangiamo
    return t.map((e, i) => (i === 1 || i === 3) ? (iEnde ? s.slice(0, -1) + "i" + e.slice(1) : s + harte + e) : s + e);
  }
  if (end === "ere") return ["o", "i", "e", "iamo", "ete", "ono"].map((e) => stamm + e);
  if (v.isc) return ["isco", "isci", "isce", "iamo", "ite", "iscono"].map((e) => stamm + e);
  return ["o", "i", "e", "iamo", "ite", "ono"].map((e) => stamm + e);
}
const ALLE_VERBEN = Object.entries(VERBEN_UNREGELMAESSIG).map(([inf, v]) => ({ inf, de: v.de, unreg: true }))
  .concat(VERBEN_REGELMAESSIG.map((v) => ({ ...v, unreg: false })));
let quiz = null;
// ---------- Verben konjugieren: Gruppen → Liste der Verben mit Stand → einzelnes Verb (6 Formen) ----------
// Stand einer Form (verb:<inf>:<Person>): sitzt = kommt erst in 7 Tagen oder später wieder · fällig · im Lernen · noch nicht geübt
const VERB_SITZT_AB = 7;
function verbFormStand(v, p) { const s = gStand(`verb:${v.inf}:${p}`); return { ...s, text: s.art === "faellig" ? "zum Wiederholen" : s.text }; }
function verbStand(v) {
  const s = [0, 1, 2, 3, 4, 5].map((p) => verbFormStand(v, p).art), n = (a) => s.filter((x) => x === a).length;
  return { sitzt: n("sitzt") + n("aus"), faellig: n("faellig"), neu: n("neu"), prozent: Math.round((100 * (n("sitzt") + n("aus"))) / 6) };
}
const verbStandText = (st) => st.neu === 6 ? "noch nicht geübt" : `${st.sitzt} von 6 Formen sitzen${st.faellig ? ` · <b>${st.faellig} zum Wiederholen</b>` : ""}${st.neu ? ` · ${st.neu} noch nicht geübt` : ""}`;
const VERB_GRUPPEN = [
  { id: "essere-avere", sym: "⭐", name: "essere und avere", text: "sein und haben – die wichtigsten", filter: (v) => ["essere", "avere"].includes(v.inf) },
  { id: "regel", sym: "✅", name: "Regelmäßige Verben", text: "-are, -ere, -ire", filter: (v) => !v.unreg },
  { id: "are", sym: "✅", name: "Regelmäßige auf -are", text: "parlare, abitare, lavorare …", filter: (v) => !v.unreg && v.inf.endsWith("are") },
  { id: "ereire", sym: "☑️", name: "Regelmäßige auf -ere / -ire", text: "vendere, dormire, capire …", filter: (v) => !v.unreg && !v.inf.endsWith("are") },
  { id: "unreg", sym: "⚡", name: "Unregelmäßige Verben", text: "andare, fare, volere, potere …", filter: (v) => v.unreg && !["essere", "avere"].includes(v.inf) },
  { id: "alle", sym: "🎲", name: "Alles gemischt", text: "alle Verben durcheinander", filter: () => true }
];
let verbGruppeZuletzt = "alle";
function verbenUeben(verben, zurueck, titel, anzahl = 10) {
  const pool = verben.flatMap((v) => [0, 1, 2, 3, 4, 5].map((p) => ({ v, p, key: `verb:${v.inf}:${p}` })));
  const aufgaben = gZiehen(pool, (x) => x.key, Math.min(anzahl, pool.length)).map(({ v, p }) => gStufe(verbAufgabe(v, p), `verb:${v.inf}:${p}`, "wort"));
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck, titel, nochmal: () => verbenUeben(verben, zurueck, titel, anzahl) });
}
function verbenMenue(arg) {
  if (arg) return verbGruppeSeite(arg);
  setzeKopf("Verben konjugieren", "grammatik");
  zeige(`
    <p>Gruppe antippen = alle Verben mit ihrem Stand, oben der Knopf zum Üben. Formen, die du falsch hattest, kommen bevorzugt dran.</p>
    <div class="liste">${VERB_GRUPPEN.map((G) => {
      const vs = ALLE_VERBEN.filter(G.filter), st = vs.map(verbStand);
      const sitzt = st.filter((x) => x.sitzt === 6).length, f = st.reduce((s, x) => s + x.faellig, 0), p = Math.round(st.reduce((s, x) => s + x.prozent, 0) / (st.length || 1));
      return `<button class="zeile" data-gehe="verben/${G.id}"><span class="sym">${G.sym}</span><span class="mitte">${esc(G.name)}<small>${esc(G.text)} · ${sitzt} von ${vs.length} Verben sitzen ganz${f ? ` · <b>${f} Formen zum Wiederholen</b>` : ""}</small>${kursBalken(p)}</span><span class="pfeil">›</span></button>`;
    }).join("")}</div>
    <p class="leise">„Sitzt“ = die Form kommt erst in einer Woche oder später wieder dran (etwa dreimal hintereinander richtig).</p>`);
}
function verbGruppeSeite(gid) {
  const G = VERB_GRUPPEN.find((g) => g.id === gid); if (!G) return geheZu("verben");
  verbGruppeZuletzt = G.id;
  setzeKopf(`${G.sym} ${G.name}`, "verben");
  const vs = ALLE_VERBEN.filter(G.filter);
  zeige(`
    <button class="btn voll" id="vgUeben" style="min-height:60px;font-size:19px">▶ 10 Aufgaben üben</button>
    <p class="leise" style="margin-top:4px">Aus allen Verben dieser Gruppe – Schwaches und Fälliges zuerst. Verb antippen = seine 6 Formen und nur dieses Verb üben.</p>
    ${nurAuswaehlenSchalter()}
    <div class="liste">${vs.map((v) => { const st = verbStand(v); const ks = [0, 1, 2, 3, 4, 5].map((p) => `verb:${v.inf}:${p}`); return `<button class="zeile g-zeile" data-gehe="verb/${encodeURIComponent(v.inf)}">${gHaken(ks)}<span class="mitte">${esc(v.inf)} – ${esc(v.de)}${v.unreg ? " ⚡" : ""}<small>${verbStandText(st)}</small>${kursBalken(st.prozent)}</span>${gAusKnopf(ks)}<span class="pfeil">›</span></button>`; }).join("")}</div>`);
  document.getElementById("vgUeben").onclick = () => verbenUeben(vs, "verben/" + G.id, "Verben: " + G.name);
}
function verbSeite(inf) {
  const v = ALLE_VERBEN.find((x) => x.inf === decodeURIComponent(inf || "")); if (!v) return geheZu("verben");
  setzeKopf(`${v.inf} – ${v.de}`, "verben/" + verbGruppeZuletzt);
  const f = konjugiere(v), st = verbStand(v);
  zeige(`
    <button class="btn voll" id="vUeben" style="min-height:60px;font-size:19px">▶ Nur dieses Verb üben</button>
    ${nurAuswaehlenSchalter()}
    <div class="fortschritt"><span>${verbStandText(st)}</span>${kursBalken(st.prozent)}</div>
    <table class="tab">${f.map((x, p) => { const s = verbFormStand(v, p); const key = `verb:${v.inf}:${p}`; return `<tr><td>${PERSONEN[p]}</td><td><b>${esc(x)}</b></td><td style="width:50px">${lautBtn(PERSONEN[p].split("/")[0] + " " + x, true)}</td><td><span class="sitzt-zelle">${gHaken([key])}<span data-gsitzt="${esc(key)}">sitzt</span>${s.art === "faellig" ? " <b>· fällig</b>" : ""}</span></td><td style="width:40px">${gAusKnopf([key])}</td></tr>`; }).join("")}</table>
    <p class="leise">${v.unreg ? "⚡ unregelmäßig – die Formen muss man auswendig lernen." : "Regelmäßig – die Endungen gelten für alle Verben dieser Art."}</p>`);
  document.getElementById("vUeben").onclick = () => verbenUeben([v], "verb/" + encodeURIComponent(v.inf), v.inf, 6);
}
