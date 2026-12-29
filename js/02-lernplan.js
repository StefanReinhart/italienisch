// ---------- Lernplan für Karteikarten (nach dem SM-2-Prinzip) ----------
// Jede Karte hat je Richtung ihren eigenen Stand:
//  - intervall: nach wie vielen Tagen sie wiederkommt
//  - ease: wie leicht sie dir fällt (1,3 = sehr schwer … 3,0 = sehr leicht); damit wird der Abstand jedes Mal malgenommen
// Drei Lernstände je Karte: 👁️ lesen (it-de) · 🗣️ sprechen (de-it) · ✍️ schreiben (de-it-s)
const RICHTUNGEN = ["it-de", "de-it", "de-it-s", "it-de-h"]; // 👁️ lesen · 🗣️ sprechen · ✍️ schreiben · 🎧 hören
const LERN_RICHTUNGEN = ["it-de", "de-it", "de-it-s"]; // für Runden; 🎧 kommt über den Schalter „Nur hören“ und die Hörübungen dazu
const RICHTUNG_NAME = { "it-de": "Italienisch → Deutsch (lesen)", "de-it": "Deutsch → Italienisch (sprechen)", "de-it-s": "Deutsch → Italienisch (schreiben)", "it-de-h": "Italienisch hören → Deutsch" };
const RICHTUNG_SYM = { "it-de": "👁️", "de-it": "🗣️", "de-it-s": "✍️", "it-de-h": "🎧" };
const RICHTUNG_KURZ = { "it-de": "lesen", "de-it": "sprechen", "de-it-s": "schreiben", "it-de-h": "hören" };
// Sehr kurze Einzelwörter (höchstens 3 Buchstaben, z. B. lì, qui, sì, già) erkennt die Spracherkennung allein kaum –
// für sie gibt es kein 🗣️ sprechen, nur 👁️ lesen und ✍️ schreiben.
const kurzesWort = (k) => { const t = String(k.it).replace(/[!?.,;:…'’"«»¿¡()]/g, "").trim(); return !/\s/.test(t) && t.length <= 3; };
// Lange Sätze nur verstehen (👁️ lesen, 🎧 hören) – selbst sagen (🗣️) und schreiben (✍️) nur bis zu einer Wortzahl.
// Kurze Wendungen lassen sich aktiv viel besser lernen; bei langen Sätzen macht ein Fehler die ganze Karte falsch.
// Einstellbar unter ⚙️ (0 = keine Grenze). Der Lernstand der langen Sätze bleibt erhalten.
const MAX_AKTIV_STANDARD = 6;
const maxAktivWoerter = () => { const v = ((S && S.einstellungen) || {}).maxAktivWoerter; return Number.isFinite(v) ? v : MAX_AKTIV_STANDARD; };
const wortZahl = (t) => String(t).replace(/[!?.,;:…"«»¿¡()]/g, " ").trim().split(/\s+/).filter(Boolean).length;
// Eine Karte mit mehreren Sätzen („Das ist zu teuer. Haben Sie etwas Günstigeres?“) gibt es nur zum Hören und Sehen – fürs Schreiben und Sprechen wird sie in Einzelsätze geteilt
const satzTeile = (t) => String(t).split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý¿¡„"«])/).map((x) => x.trim()).filter(Boolean);
const mehrSaetze = (k) => !!k && satzTeile(k.it).length > 1;
const langerSatz = (k) => !!k && (mehrSaetze(k) || (maxAktivWoerter() > 0 && wortZahl(k.it) > maxAktivWoerter()));
const richtungOk = (k, r) => !k || !((r === "de-it" && kurzesWort(k)) || ((r === "de-it" || r === "de-it-s") && langerSatz(k)));
const sprechenMoeglich = (id) => richtungOk(KARTE_NACH_ID[id], "de-it");
const schreibenMoeglich = (id) => richtungOk(KARTE_NACH_ID[id], "de-it-s");
const richtungenFuerKarte = (k, richt) => richt.filter((r) => richtungOk(k, r));
const schluessel = (id, r) => id + "|" + r;
const zustand = (id, r) => S.karten[schluessel(id, r)];
const istFaellig = (id, r) => { const k = zustand(id, r); return !!k && k.faellig <= Date.now(); };
const istNeu = (id, r) => !zustand(id, r);
const istGelernt = (id, r) => { const k = zustand(id, r); return !!k && !istLernstatus(fsrsBereit(k)) && k.S >= 3; };
function startDesTages(ms) { const d = new Date(ms); d.setHours(3, 0, 0, 0); return d.getTime(); }
const tageText = (t) => (t === 0 ? "gleich wieder" : t === 1 ? "1 Tag" : t < 60 ? t + " Tage" : Math.round(t / 30) + " Monate");

const SICHER_TAGE = 180; // "Kann ich sicher": direkt auf etwa ein halbes Jahr
// ======================================================================================================
// Lernalgorithmus (nach FSRS): Jede Karte hat je Richtung eine Stabilität S (Tage, bis die Wahrscheinlichkeit, sie noch
// zu wissen, auf 90 % gefallen ist) und eine Schwierigkeit D (1 leicht … 10 schwer). Status: lernen · wdh · neulernen.
// Für ältere Programmteile werden intervall (geplanter Abstand), wdh (Wiederholungen in Folge) und ease weiter gepflegt.
// ======================================================================================================
const ZIELQUOTE = 0.9;
const FSRS_START_S = [0.4, 1.2, 3, 8];          // Stabilität einer neuen Karte je erster Bewertung (Nochmal · Schwer · Gut · Leicht)
const PROBLEM_FEHLER = 8;                         // ab so vielen Fehlern (Nochmal) automatisch 🌰 harte Nuss
const begrenzt = (x, a, b) => Math.min(b, Math.max(a, x));
const istLernstatus = (k) => k && (k.status === "lernen" || k.status === "neulernen");
// alter Lernstand (Abstand × Leichtigkeit) → Stabilität und Schwierigkeit; einmalig je Karte, beim ersten Zugriff
function fsrsBereit(k) {
  if (!k || k.S != null) return k;
  const iv = k.intervall || 0;
  if (!k.wdh || !iv) { k.status = "lernen"; k.S = 1; }
  else { k.status = "wdh"; k.S = Math.max(1, iv); }
  k.D = begrenzt(5 + (2.5 - (k.ease || 2.5)) * 4, 1, 10);
  const geplant = (k.faellig || 0) - iv * TAG;
  k.letzte = iv && geplant > 0 && geplant <= Date.now() ? geplant : (k.zuletzt || Date.now());
  k.fehler = k.vergessen || 0;
  return k;
}
// Wahrscheinlichkeit, die Karte jetzt noch zu wissen (1 = sicher, 0,9 = am Termin)
function abrufR(k, jetzt = Date.now()) {
  if (!k) return 0; fsrsBereit(k);
  const t = Math.max(0, (jetzt - (k.letzte || jetzt)) / TAG);
  return Math.pow(1 + 0.235 * t / Math.max(0.1, k.S), -0.5);
}
const abstandFuer = (s) => s / 0.235 * (Math.pow(ZIELQUOTE, -2) - 1); // bei 90 % genau S Tage
// Nächsten Termin wählen: Abstand ±5 %, davon der Tag mit den wenigsten schon geplanten Karten (glättet volle Tage)
function terminPlanen(s, jetzt = Date.now()) {
  const iv = begrenzt(Math.round(abstandFuer(s)), 1, 1095);
  const von = Math.max(1, Math.round(iv * 0.95)), bis = Math.max(von, Math.round(iv * 1.05));
  let tag = iv;
  if (bis > von) {
    const heute0 = startDesTages(jetzt), zahl = {};
    for (const key in S.karten) { const f = S.karten[key].faellig; if (f > heute0) { const d = Math.round((f - heute0) / TAG); if (d >= von && d <= bis) zahl[d] = (zahl[d] || 0) + 1; } }
    let best = Infinity;
    for (let d = von; d <= bis; d++) { const n = zahl[d] || 0; if (n < best || (n === best && Math.abs(d - iv) < Math.abs(tag - iv))) { best = n; tag = d; } }
  }
  return { tage: tag, faellig: startDesTages(jetzt + tag * TAG) };
}
const schwierigkeitNeu = (d, g) => begrenzt(0.95 * (d - 0.9 * (g - 3)) + 0.05 * 5, 1, 10); // leicht Richtung 5 zurückziehen
const easeAus = (d) => begrenzt(2.5 - (d - 5) / 4, 1.3, 3.0); // für ältere Anzeigen
function protokoll(key, g, k, R) {
  S.protokoll = S.protokoll || [];
  S.protokoll.push([Date.now(), key, g, k && k.letzte ? Math.round((Date.now() - k.letzte) / TAG * 10) / 10 : null, R == null ? null : Math.round(R * 1000) / 1000]);
  if (S.protokoll.length > 5000) S.protokoll.splice(0, S.protokoll.length - 5000);
}
// Wiederholungen heute (für die Höchstzahl pro Tag)
function wdhHeuteUebrig() {
  if (!S.wdhHeute || S.wdhHeute.datum !== heute()) S.wdhHeute = { datum: heute(), anzahl: 0 };
  return Math.max(0, (S.einstellungen.wdhProTag || 200) - S.wdhHeute.anzahl);
}
// note: 0 Nochmal · 1 Schwer · 2 Gut · 3 Leicht · 4 Kann ich sicher
function bewerte(id, r, note) {
  nussLernen(id, note > 0);
  const key = schluessel(id, r), jetzt = Date.now();
  // ganz neu: noch nie bewertet (auch: nur eingeplant über „➕ Zum Lernen hinzufügen“)
  const alt0 = S.karten[key], alt = alt0 && !(alt0.S == null && !alt0.wdh && !alt0.richtig && !alt0.falsch) ? alt0 : null;
  const k = alt ? fsrsBereit(alt) : { richtig: 0, falsch: 0, vergessen: 0, fehler: 0, wdh: 0, intervall: 0, ...(alt0 || {}), S: null };
  const g = Math.min(note, 3) + 1; // 1 Nochmal … 4 Leicht
  const R = alt && k.status === "wdh" ? abrufR(k, jetzt) : null;
  // Für die Lernkurve: neue Karte oder echte Wiederholung (Karte war schon einmal gekonnt)?
  if (!alt) statZaehlen("neu"); else if (alt.wdh > 0) statZaehlen("wdh", note > 0);
  tagesZaehlen(key, alt ? "wdh" : "neu", note > 0);
  if (alt && k.status === "wdh") { wdhHeuteUebrig(); S.wdhHeute.anzahl++; }
  protokoll(key, note === 4 ? 5 : g, alt ? k : null, R);
  let wiederholen = null; // Minuten bis zum nächsten Lernschritt (Karte bleibt im Lernen)
  if (!alt) { // ganz neue Karte
    k.S = FSRS_START_S[g - 1]; k.D = begrenzt(5 - 0.9 * (g - 3), 1, 10);
    if (g === 1) wiederholen = 1; else if (g === 2) wiederholen = 10;
    k.status = wiederholen ? "lernen" : "wdh";
  } else if (istLernstatus(k)) { // Lernschritte: kurzfristige Stabilität anpassen
    k.S = Math.max(0.1, k.S * Math.exp(0.5 * (g - 3 + 0.2)));
    k.D = schwierigkeitNeu(k.D, g);
    if (g === 1) wiederholen = 1; else if (g === 2) wiederholen = 10; else k.status = "wdh";
  } else if (g >= 2) { // Wiederholung gewusst: je wackeliger vorher (kleines R), desto mehr Zuwachs
    let zuwachs = Math.exp(1.5) * (11 - k.D) * Math.pow(k.S, -0.14) * (Math.exp(0.94 * (1 - R)) - 1);
    if (g === 2) zuwachs *= 0.3; if (g === 4) zuwachs *= 2.6;
    k.S = k.S * (1 + zuwachs);
    k.D = schwierigkeitNeu(k.D, g);
  } else { // Wiederholung vergessen
    const sNeu = 2.2 * Math.pow(k.D, -0.05) * (Math.pow(k.S + 1, 0.34) - 1) * Math.exp(1.26 * (1 - R));
    k.S = S.einstellungen.fehlerVonVorn ? FSRS_START_S[0] : Math.max(0.1, Math.min(k.S, sNeu));
    k.D = schwierigkeitNeu(k.D, g);
    k.status = "neulernen"; wiederholen = 10;
  }
  if (note === 4) { k.S = Math.max(k.S, SICHER_TAGE); k.status = "wdh"; wiederholen = null; k.sicher = true; } // ✓ Sitzt
  if (g === 1) {
    if (alt && alt.wdh > 0) k.vergessen = (k.vergessen || 0) + 1;
    k.fehler = (k.fehler || 0) + 1; k.falsch = (k.falsch || 0) + 1; k.wdh = 0; delete k.sicher; k.letzterFehler = jetzt;
    if (k.fehler >= PROBLEM_FEHLER && KARTE_NACH_ID[id] && !istNuss(id)) { nussSetzen(id, true); toast(`${NUSS_ICON} Diese Karte war schon ${k.fehler}-mal falsch – sie ist jetzt eine harte Nuss.`, 3500); }
  } else { k.richtig = (k.richtig || 0) + 1; k.wdh = (k.wdh || 0) + 1; }
  if (wiederholen) { k.intervall = 0; k.faellig = jetzt + wiederholen * 60 * 1000; }
  else { const t = terminPlanen(k.S, jetzt); k.intervall = t.tage; k.faellig = t.faellig; }
  k.ease = easeAus(k.D); k.letzte = jetzt; k.zuletzt = jetzt;
  S.karten[key] = k; geuebt();
  if (note === 4) nussFreigebenWennSitzt(id);
}
// Sitzt eine harte Nuss in allen begonnenen Richtungen, ist sie keine Nuss mehr
function nussFreigebenWennSitzt(id) {
  const k = KARTE_NACH_ID[id]; if (!k || !istNuss(id)) return;
  const begonnen = karteRichtungen(k).filter((r) => zustand(id, r)); const betroffen = begonnen.filter((r) => (zustand(id, r).falsch || 0) > 0), pruef = betroffen.length ? betroffen : begonnen;
  if (pruef.length && pruef.every((r) => istSicher(id, r) || istAussortiert(id, r))) { nussSetzen(id, false); toast(`${NUSS_ICON} Die Fehler-Richtungen sitzen – keine harte Nuss mehr.`, 3000); }
}
// Vorschau für die Bewertungsknöpfe: in wie vielen Tagen käme die Karte wieder? (0 = gleich wieder / in Minuten)
function naechsterAbstand(k0, note) {
  if (note === 0) return 0;
  const g = Math.min(note, 3) + 1;
  const tage = (s) => begrenzt(Math.round(abstandFuer(s)), 1, 1095);
  const neu = !k0 || (k0.S == null && !k0.wdh && !k0.richtig && !k0.falsch);
  if (note === 4) return Math.max(SICHER_TAGE, neu ? 0 : tage(fsrsBereit(k0).S));
  if (neu) return g >= 3 ? tage(FSRS_START_S[g - 1]) : 0;
  const k = fsrsBereit(k0);
  if (istLernstatus(k)) return g >= 3 ? tage(k.S * Math.exp(0.5 * (g - 3 + 0.2))) : 0;
  const R = abrufR(k);
  let zuwachs = Math.exp(1.5) * (11 - k.D) * Math.pow(k.S, -0.14) * (Math.exp(0.94 * (1 - R)) - 1);
  if (g === 2) zuwachs *= 0.3; if (g === 4) zuwachs *= 2.6;
  return tage(k.S * (1 + zuwachs));
}
// Text für die Bewertungsknöpfe: echte Zeit – Minuten bei Lernschritten, sonst Tage/Monate
function abstandText(k0, note) {
  const t = naechsterAbstand(k0, note);
  if (t > 0) return tageText(t);
  const neu = !k0 || (k0.S == null && !k0.wdh && !k0.richtig && !k0.falsch);
  const lernt = neu || istLernstatus(fsrsBereit(k0));
  return note === 0 ? (lernt ? "1 Min" : "10 Min") : "10 Min"; // so wie bewerte() die Lernschritte plant
}
// Lernstufen aus der Stabilität: neu · im Lernen · jung (unter 3 Wochen) · gefestigt (unter 3 Monaten) · 🏆 sicher
const STUFEN_NAMEN = ["neu", "im Lernen", "jung", "gefestigt", "sitzt"];
function stufeVon(z) {
  if (!z) return 0; fsrsBereit(z);
  if (z.sicher || (z.status === "wdh" && z.S >= 90)) return 4;
  if (istLernstatus(z) || !z.wdh) return 1;
  return z.S < 21 ? 2 : 3;
}
const punkteHtml = (st) => "●".repeat(Math.min(3, st)) + `<span>${"○".repeat(3 - Math.min(3, st))}</span>`;
function lernstandHtml(id, r) {
  const z = zustand(id, r); if (!z) return "";
  const st = stufeVon(z), sym = RICHTUNG_SYM[r] || "";
  if (st === 4) return `<div class="lernstand" title="sitzt – Stabilität ${Math.round(z.S)} Tage">${sym} ✓ sitzt</div>`;
  return `<div class="lernstand" title="Lernstand (${RICHTUNG_KURZ[r] || ""}): ${STUFEN_NAMEN[st]}">${sym} ${punkteHtml(st)} ${STUFEN_NAMEN[st]}</div>`;
}
// ---------- Tagesstatistik für die Lernkurve ----------
// Pro Tag und Gerät: w = Wiederholungen gekonnter Karten, wOk = davon gewusst, n = neue Karten.
// Getrennt nach Gerät, damit sich Handy und PC beim Abgleich nicht gegenseitig überschreiben.
const GERAET = (() => { try { let g = localStorage.getItem("italienisch-geraet"); if (!g) { g = Math.random().toString(36).slice(2, 8); localStorage.setItem("italienisch-geraet", g); } return g; } catch (e) { return "x"; } })();
function statZaehlen(art, ok) {
  S.statistik = S.statistik || {};
  const tag = (S.statistik[heute()] = S.statistik[heute()] || {});
  const g = (tag[GERAET] = tag[GERAET] || { w: 0, wOk: 0, n: 0 });
  if (art === "neu") g.n++; else { g.w++; if (ok) g.wOk++; }
}
// Tagesstatistik (wird abgeglichen): je Übungsart geübt / Fehler / neu, Liste der Karten mit Fehlern, Grammatik-Aufgaben
// d[r] = [geübt, Fehler, neu] · fl = Karten mit Fehler ("id|r") · g/gF = Grammatik & Fragen geübt / falsch
function tagesZaehlen(key, art, ok) {
  S.statistik = S.statistik || {};
  const tag = (S.statistik[heute()] = S.statistik[heute()] || {});
  const g = (tag[GERAET] = tag[GERAET] || { w: 0, wOk: 0, n: 0 });
  if (art === "gram") { g.g = (g.g || 0) + 1; if (!ok) g.gF = (g.gF || 0) + 1; return; }
  const r = String(key).split("|")[1]; if (!RICHTUNG_SYM[r]) return;
  g.a = (g.a || 0) + 1; // nur für den Abgleich: welcher Stand ist weiter
  const d = (g.d = g.d || {}), z = (d[r] = d[r] || [0, 0, 0]);
  if (art === "neu") z[2]++; else { z[0]++; if (!ok) { z[1]++; g.fl = g.fl || []; if (!g.fl.includes(key) && g.fl.length < 300) g.fl.push(key); } }
}
// 🤷 Weiß nicht: führt die Aufgabe als „nicht gewusst“ aus und setzt danach die nächste Wiederholung auf genau einen Tag
// (auch nach einer geratenen richtigen Antwort). Karten: alle Richtungen, die dadurch verändert wurden · Grammatik: die Aufgabe selbst.
function weissNichtMorgen(a, fn) {
  const vorher = a.karte ? RICHTUNGEN.map((r) => { const key = schluessel(a.karte.id, r); return [key, JSON.stringify(S.karten[key] || null)]; }) : [];
  fn();
  const morgen = startDesTages(Date.now() + TAG);
  vorher.forEach(([key, v]) => { const z = S.karten[key]; if (z && JSON.stringify(z) !== v) { z.faellig = morgen; z.intervall = 1; } });
  if (a.gKey) { const g = S.grammatik[a.gKey]; if (g) { g.intervall = 1; g.faellig = morgen; g.zuletzt = Date.now(); } }
  speichern();
}
// Ergebnisse aus Nebenübungen (Hören, Diktat, Sprechen …) fließen vorsichtig ein
function rueckmeldung(id, r, ok) {
  const key = schluessel(id, r), k = fsrsBereit(S.karten[key]);
  if (!k) return; // neue Wörter werden nur über die Karteikarten eingeführt
  if (ok && k.faellig <= Date.now()) { bewerte(id, r, 2); return; } // fällige Karte richtig = zählt als Wiederholung („Gut“)
  tagesZaehlen(key, "wdh", ok);
  nussLernen(id, ok);
  k.zuletzt = Date.now(); // für den Abgleich zwischen Geräten: der zuletzt geübte Stand gewinnt
  if (ok) k.richtig++;
  else {
    if (k.wdh > 0) statZaehlen("wdh", false); // gekonnte Karte beim Hören/Sprechen nicht gewusst = vergessen
    k.falsch++; delete k.sicher; k.letzterFehler = Date.now();
    protokoll(key, 0, k, k.status === "wdh" ? abrufR(k) : null); // 0 = Fehler in einer Nebenübung
    if (k.status === "wdh") { // „schwaches Nochmal“: kleinerer Rückschritt als auf der Karteikarte
      const R = abrufR(k), sNeu = 2.2 * Math.pow(k.D, -0.05) * (Math.pow(k.S + 1, 0.34) - 1) * Math.exp(1.26 * (1 - R));
      k.S = Math.max(0.1, Math.min(k.S, Math.max(sNeu, k.S * 0.3)));
      k.D = begrenzt(k.D + 0.5, 1, 10); k.ease = easeAus(k.D);
      k.intervall = Math.max(1, Math.round(abstandFuer(k.S)));
    }
    // eine noch nicht fällige Karte kommt in 2 Tagen statt sofort
    k.faellig = k.faellig <= Date.now() ? Date.now() : Math.min(k.faellig, startDesTages(Date.now() + 2 * TAG));
  }
  S.karten[key] = k; speichern();
}
// Aussortieren: ganze Karte (Schlüssel = id) oder nur ein Lernstand (Schlüssel = id|r, z. B. nur 🎧 hören).
// Aussortiertes kommt dort nicht mehr dran, bis man es bei der Karte wieder aufnimmt.
const ausAn = (key) => !!(S.aussortiert && S.aussortiert[key] && S.aussortiert[key].aus && !S.aussortiert[key].bis); // bis = Datum → das ist eine Pause, kein Aussortieren
const istAussortiert = (id, r) => ausAn(id) || (!!r && ausAn(id + "|" + r));
// ⏸️ Pausiert: in S.aussortiert mit Datum „bis“ (2–4 Wochen). Danach kommt die Karte von selbst wieder dran. Zählt nicht als gekonnt.
const pausAn = (key) => { const x = S.aussortiert && S.aussortiert[key]; return !!(x && x.aus && x.bis && x.bis > Date.now()); };
const istPausiert = (id, r) => pausAn(id) || (!!r && pausAn(id + "|" + r));
const istWeg = (id, r) => istAussortiert(id, r) || istPausiert(id, r); // fürs Auswählen: weder aussortiert noch pausiert
const pausenEnde = () => Date.now() + Math.round(14 + Math.random() * 14) * TAG;
const ohneAussortierte = (liste) => liste.filter((x) => !istWeg((x.k || x).id, x.r));
// Schalter in der Knopfleiste: ☐ Name  ↔  Symbol Name (ohne Meldung, ohne Erklärtext)
const schalter = (an, sym, name, attrs, cls) => `<button class="btn zweit ${cls}${an ? " an" : ""}" ${attrs} aria-pressed="${!!an}">${an ? sym : "☐"} ${name}</button>`;
const sitztSchalter = (an, attrs) => schalter(an, "🏆", "Sitzt", attrs, "b-sicher");
const aussortKnopf = (id, r) => (KARTE_NACH_ID[id] ? schalter(istAussortiert(id, r), "🗃️", "Aussortiert", `data-aussort="${esc(id)}${r ? "|" + r : ""}"`, "b-aussort") : "");
const pauseKnopf = (id, r) => (KARTE_NACH_ID[id] ? schalter(istPausiert(id, r), "⏸️", "Pausiert", `data-pause="${esc(id)}${r ? "|" + r : ""}"`, "b-pause") : "");
function aussortierenSetzen(id, aus, r) {
  S.aussortiert = S.aussortiert || {};
  S.aussortiert[r ? id + "|" + r : id] = { aus, zuletzt: Date.now() };
  speichern();
}
function pausierenSetzen(id, r) {
  S.aussortiert = S.aussortiert || {};
  S.aussortiert[r ? id + "|" + r : id] = { aus: true, bis: pausenEnde(), zuletzt: Date.now() };
  speichern();
}
// zurück in den Lernstapel: hebt Aussortieren oder Pause auf (ganze Karte und, falls angegeben, diesen Lernstand)
function wiederAufnehmen(id, r) {
  S.aussortiert = S.aussortiert || {};
  [id, r ? id + "|" + r : null].filter(Boolean).forEach((key) => { const x = S.aussortiert[key]; if (x && x.aus) S.aussortiert[key] = { aus: false, zuletzt: Date.now() }; });
  speichern();
}
// Welche Runde gehört zum gerade offenen Übungsbildschirm?
const RUNDEN_SEITEN = { "#karte": () => sitzung, "#quiz": () => quiz, "#sprechen-ueben": () => sprechen, "#gespraech-ueben": () => gespraech };
const aktiveRunde = () => (RUNDEN_SEITEN[location.hash] || (() => null))();
// Regel für alle Schalter (Sitzt · Aussortiert · Pausiert): angeklickt → weiter zur nächsten Karte/Aufgabe · weggeklickt → bleibt
function weiterNachSchalter() { const R = aktiveRunde(); if (R) return rundeWeiter(R); neuZeichnen(); }
// den gerade offenen Übungsbildschirm neu zeichnen (ohne die Runde neu zu starten)
function neuZeichnen() { const R = aktiveRunde(); if (R) return R.zeichnen(); ohneSprung(route); }
const pausierteEintraege = () => Object.keys(S.aussortiert || {}).filter(pausAn).map((key) => { const [id, r] = key.split("|"); return { key, id, r: r || null, bis: S.aussortiert[key].bis }; }).filter((x) => KARTE_NACH_ID[x.id]).sort((a, b) => a.bis - b.bis);
const aussortierteEintraege = () => Object.keys(S.aussortiert || {}).filter(ausAn).map((key) => { const [id, r] = key.split("|"); return { key, id, r: r || null }; }).filter((x) => KARTE_NACH_ID[x.id]);
// Zentral: Aktionsleiste nach einer Antwort – überall gleich (Karteikarten, Hören/Diktat/Quiz, Sprechen)
// oben nebeneinander „✓ Sitzt“ und „🗃️ Aussortieren“, darunter klein 🌰 Harte Nuss · 📊 Fehleranalyse · ⁉️ War richtig · ✉️ Frage
// pruefen = eigene (als falsch bewertete) Antwort → Knopf „War meine Antwort richtig?“ schickt sie zur Prüfung an Claude
function aktionsLeiste({ sicher = "", id = null, r, fehlerKey = null, aussort = true, pruefen = null, nochmal = null, immer = false, bereit = true, pruefenAus = false, paarHtml = null, weiss = "aus", weissText = null, pruefenKlick = null } = {}) {
  // nochmal = Kennung (id) des „🔁 Nochmal“-Knopfs (dieselbe Aufgabe noch einmal) – steht als Symbol neben der harten Nuss
  const karte = id && KARTE_NACH_ID[id];
  if (immer) { // Übungskarte: ✓ Sitzt · 🗃️ Aussortieren · 🌰 Harte Nuss · 🔁 Nochmal · ⁉️ War richtig · ✉️ Frage – immer sichtbar, nicht Passendes ausgegraut
    const ziel = id && wunschZiel(id); // Karte, Wörterbuch-Eintrag oder Grammatik-Aufgabe
    const aus0 = (cls, txt) => `<button class="btn zweit ${cls}" disabled>☐ ${txt}</button>`;
    const paarI = paarHtml || [sicher || aus0("b-sicher", "Sitzt"), karte ? aussortKnopf(id, r) : aus0("b-aussort", "Aussortiert"), karte ? pauseKnopf(id, r) : aus0("b-pause", "Pausiert")].join("");

    const kleinI = [
      ziel ? `<button class="al-btn nuss${istNuss(id) ? " an" : ""}" data-nuss="${esc(id)}" aria-pressed="${istNuss(id)}">${NUSS_ICON}<small>Harte Nuss</small></button>` : `<button class="al-btn nuss" disabled>${NUSS_ICON}<small>Harte Nuss</small></button>`,
      `<button class="al-btn" ${bereit && nochmal ? `id="${nochmal}"` : "disabled"}>🔁<small>Nochmal</small></button>`,
      fehlerKey && (fehlerKandidaten[fehlerKey] || (S.fehlerLog && S.fehlerLog[fehlerKey])) ? `<button class="al-btn${fehlerGespeichert(fehlerKey) ? " an" : ""}" data-flog="${esc(fehlerKey)}">📊<small>${fehlerGespeichert(fehlerKey) ? "✓ In der Analyse" : "Fehleranalyse"}</small></button>` : "",
      ziel && bereit && pruefen && !pruefenAus && pruefenKlick ? `<button class="al-btn" data-uk="${pruefenKlick}">⁉️<small>War richtig</small></button>` : ziel && bereit && pruefen && !pruefenAus ? `<button class="al-btn" data-pruefen="${esc(id)}" data-antwort="${esc(String(pruefen).replace(/^🎤 /, ""))}">⁉️<small>War richtig</small></button>` : `<button class="al-btn" disabled>⁉️<small>War richtig</small></button>`,
      `<button class="al-btn" data-uk="nichtgewusst"${weiss === "ok" || weiss === "gemerkt" ? "" : " disabled"}>🤷<small>${weiss === "gemerkt" ? (weissText || "✓ Gemerkt") : "Weiß nicht"}</small></button>`,
      ziel ? `<button class="al-btn" data-wunsch="${esc(id)}">✉️<small>Frage</small></button>` : `<button class="al-btn" disabled>✉️<small>Frage</small></button>`
    ].filter(Boolean).join("");
    return `<div class="aktionsleiste"><div class="al-paar">${paarI}</div><div class="al-klein">${kleinI}</div></div>`;
  }
  const paar = [sicher, karte && aussort ? aussortKnopf(id, r) : ""].filter(Boolean).join("");
  const klein = [
    karte ? `<button class="al-btn nuss${istNuss(id) ? " an" : ""}" data-nuss="${esc(id)}" aria-pressed="${istNuss(id)}">${NUSS_ICON}<small>Harte Nuss</small></button>` : "",
    nochmal ? `<button class="al-btn" id="${nochmal}">🔁<small>Nochmal</small></button>` : "",
    fehlerKey && (fehlerKandidaten[fehlerKey] || (S.fehlerLog && S.fehlerLog[fehlerKey])) ? `<button class="al-btn${fehlerGespeichert(fehlerKey) ? " an" : ""}" data-flog="${esc(fehlerKey)}">📊<small>${fehlerGespeichert(fehlerKey) ? "✓ In der Analyse" : "Fehleranalyse"}</small></button>` : "",
    karte && pruefen ? `<button class="al-btn" data-pruefen="${esc(id)}" data-antwort="${esc(String(pruefen).replace(/^🎤 /, ""))}">⁉️<small>War richtig</small></button>` : "",
    karte ? `<button class="al-btn" data-wunsch="${esc(id)}">✉️<small>Frage</small></button>` : ""
  ].filter(Boolean).join("");
  if (!paar && !klein) return "";
  return `<div class="aktionsleiste">${paar ? `<div class="al-paar">${paar}</div>` : ""}${klein ? `<div class="al-klein">${klein}</div>` : ""}</div>`;
}
// ---------- EINE Auswahl-Formel für alles ----------
// Wie wahrscheinlich eine Karte (in einer Richtung) oder eine Grammatik-Aufgabe drankommt – in JEDER Übung gleich:
//   aussortiert oder „Sitzt“ → nie (0) · neu → mittel · fällig → hoch (nach einem Fehler am höchsten, plus Fehlerquote)
//   noch nicht fällig → klein, nach 30 Tagen Abstand → 0 · 🌰 harte Nuss → immer +3
// Karteikarten-Runden (Wiederholen, Kartengruppe, Thema üben) nehmen davon nur das Fällige und Neue („streng“, nach Plan);
// alle anderen Übungen ziehen nach diesem Gewicht („locker“) – gewichtetZiehen lässt Gewicht 0 nie zu, solange es anderes gibt.
function lernGewicht(s) {
  if (s.aus || s.sicher) return 0;
  const nuss = s.nuss ? 3 : 0;
  if (s.neu) return 1.5 + nuss;
  const fehler = Math.min(1, (s.falsch || 0) / ((s.richtig || 0) + 1));
  if (s.faellig) return (s.intervall === 0 ? 8 : 5) + 3 * fehler + nuss;
  return Math.max(0, 1 - s.intervall / 30) * (0.8 + 0.4 * fehler) + (s.intervall < 30 ? nuss : 0);
}
function kartenStand(id, r) {
  const z = zustand(id, r);
  return { neu: !z, aus: istWeg(id, r), sicher: !!z && stufeVon(z) === 4, faellig: !!z && z.faellig <= Date.now(), intervall: z ? z.intervall || 0 : 0, falsch: z ? z.falsch : 0, richtig: z ? z.richtig : 0, nuss: istNuss(id) };
}
function grammatikStand(key) {
  const g = S.grammatik[key];
  return { neu: !g, aus: ausAn(key) || pausAn(key), sicher: !!g && gStand(key).art === "sitzt", faellig: !!g && g.faellig <= Date.now(), intervall: g ? g.intervall || 0 : 0, falsch: g ? g.falsch : 0, richtig: g ? g.richtig : 0, nuss: istNuss(key) };
}
// Für die freien Übungen (Hören, Diktat, Sprechen, Kurse …): nur Karten, die überhaupt dran sein können. Bleibt nichts übrig, nimmt man alle nicht aussortierten.
const hoerRichtung = (k, r) => (r === "it-de" ? hoerR(k) : r); // 🎧 überall gleich: Auswahl und Speichern nutzen dieselbe Richtung
// ---------- Freies Üben = derselbe Plan wie „Heute üben“, nur auf EINE Richtung beschränkt ----------
// Was in dieser Richtung fällig ist, kommt zuerst (Wackeligstes vorn, Karten im Lernen vor allem anderen).
function faelligInRichtung(karten, richtungFn) {
  const jetzt = Date.now();
  return karten.map((k) => { const r = richtungFn(k); return { k, r, z: zustand(k.id, r) }; })
    .filter(({ k, r, z }) => z && z.faellig <= jetzt && !istWeg(k.id, r) && richtungOk(k, r))
    .map((x) => ({ ...x, w: istLernstatus(fsrsBereit(x.z)) ? -1 : abrufR(x.z) }))
    .sort((a, b) => (a.w < 0 || b.w < 0) ? (a.w < 0 && b.w < 0 ? a.z.faellig - b.z.faellig : a.w < 0 ? -1 : 1) : a.w - b.w)
    .map((x) => x.k);
}
// Ist in dieser Richtung nichts fällig, fragt die Übung nach: „Trotzdem üben“ zieht dann junge (und neue) Karten nach Gewicht.
function nichtsFaelligSeite(titel, sym, trotzdem, zurueck) {
  setzeKopf(titel, zurueck);
  zeige(`<div class="karte"><div class="wort">${sym} Nichts fällig</div>
      <p>Heute ist hier nichts mehr fällig – was du in dieser Richtung gelernt hast, hat noch Zeit.</p>
      <p class="leise">Du kannst trotzdem üben: Es kommen junge und neue Karten dran, nie „Sitzt“. Richtige Antworten verschieben die Termine nicht, falsche setzen die Karte zurück.</p></div>
    <button class="btn voll" id="trotzdemUeben" style="min-height:56px;font-size:18px">Trotzdem üben</button>
    <div class="reihe"><button class="btn zweit voll" data-zurueck="${zurueck}">Zurück</button></div>`);
  document.getElementById("trotzdemUeben").onclick = trotzdem;
}
function nebenPool(liste, r = "it-de") {
  liste = liste.filter((k) => !istWeg(k.id, r === "it-de" ? hoerR(k) : r));
  const f = liste.filter((k) => gewicht(k.id, hoerRichtung(k, r)) > 0);
  return f.length ? f : liste;
}
// Wie dringend ein Wort geübt werden sollte (gilt für Hören, Diktat, Sprechen, Kurse – überall)
const gewicht = (id, r) => lernGewicht(kartenStand(id, r));
// Gemischte Runden: neue Karten nur bis zur Tagesgrenze „Neue Karten pro Tag“
const neueErlaubt = () => neueHeuteUebrig();
const EXTRA_NEUE = 10, RUECKSTAU_HINWEIS = 100;
// Bewusst gewählte neue Karten (Neues entdecken, Neue kennenlernen): bis zur Tagesgrenze – danach auf Nachfrage 10 weitere
function neueAnzahlFragen() {
  const n = neueHeuteUebrig(); if (n) return n;
  const fa = anzahlFaellig();
  return confirm(`Heute schon ${S.einstellungen.neueProTag} neue Karten gelernt (deine Tagesgrenze).${fa > RUECKSTAU_HINWEIS ? ` Außerdem sind ${fa} Wiederholungen fällig – lieber erst wiederholen?` : ""}\n\nTrotzdem ${EXTRA_NEUE} weitere neue Karten?`) ? EXTRA_NEUE : 0;
}
function neueHeuteUebrig() {
  if (S.neueHeute.datum !== heute()) S.neueHeute = { datum: heute(), anzahl: 0 };
  return Math.max(0, S.einstellungen.neueProTag - S.neueHeute.anzahl);
}
function kartenDerThemen(ids) { return ids.flatMap((id) => (GRUPPE_NACH_ID[id] ? GRUPPE_NACH_ID[id].eintraege : [])); }
// „DE → IT“ heißt jetzt: sprechen UND schreiben
function richtungenFuer(modus) { return modus === "beide" ? LERN_RICHTUNGEN : modus === "de-it" ? ["de-it", "de-it-s"] : [modus]; }
function anzahlFaellig() {
  const jetzt = Date.now();
  return faelligeKarten().length; // dieselbe Zählung wie die Runden (inkl. 🎧 je nach Schalter „Nur hören“)
}

// Stellt eine Übungsrunde zusammen: fällige Wiederholungen gemischt, neue Karten reihum aus den Themen dazwischen
function rundePlanen(karten, modus) {
  const richt = richtungenFuer(modus);
  const faellige = [], neuNachThema = {};
  ohneAussortierte(karten).forEach((k) => richtungenFuerKarte(k, richt).forEach((r) => {
    if (istWeg(k.id, r)) return; // nur dieser Lernstand aussortiert oder pausiert
    if (istFaellig(k.id, r)) faellige.push({ k, r });
    else if (istNeu(k.id, r)) {
      // Deutsch → Italienisch erst, wenn das Wort in der anderen Richtung schon einmal gekonnt wurde
      if (modus !== "it-de" && r !== "it-de") { const v = zustand(k.id, "it-de"); if (!v || v.wdh < 1) return; }
      (neuNachThema[k.thema] = neuNachThema[k.thema] || { de: [], it: [] })[r !== "it-de" ? "de" : "it"].push({ k, r });
    }
  }));
  const reihen = Object.values(neuNachThema).map((t) => t.de.concat(t.it));
  const neue = [];
  for (let i = 0; reihen.some((x) => i < x.length); i++) reihen.forEach((x) => { if (i < x.length) neue.push(x[i]); });
  // 🎧 Nur hören an: fällige 🎧-Karten dazu, bekannte 👁️-Karten als 🎧 üben
  const mitHoeren = nurHoeren() ? hoerUmwandeln(faellige.concat(ohneAussortierte(karten).filter((k) => istFaellig(k.id, "it-de-h") && !istWeg(k.id, "it-de-h")).map((k) => ({ k, r: "it-de-h" })))) : faellige;
  return { faellige: verteilen(mitHoeren).slice(0, wdhHeuteUebrig()), neue };
}

// ---------- Lernplan für Grammatik ----------
function gBewerte(key, ok) {
  tagesZaehlen(key, "gram", ok);
  const g = S.grammatik[key] || { intervall: 0, faellig: 0, richtig: 0, falsch: 0 };
  g.zuletzt = Date.now(); // für den Abgleich zwischen Geräten
  if (ok) { g.richtig++; g.intervall = g.intervall ? Math.min(365, Math.round(g.intervall * 2.5)) : 1; g.faellig = startDesTages(Date.now() + g.intervall * TAG); }
  else { g.falsch++; g.intervall = 0; g.faellig = Date.now(); }
  S.grammatik[key] = g; geuebt();
}
// „Kann ich sicher“ bei Grammatik und Fragen: sofort auf den längsten Abstand (120 Tage)
function gSicher(key) {
  const g = S.grammatik[key] || { intervall: 0, faellig: 0, richtig: 0, falsch: 0 };
  g.zuletzt = Date.now(); g.intervall = g.intervall >= 120 ? 365 : 120; g.faellig = startDesTages(Date.now() + g.intervall * TAG);
  S.grammatik[key] = g; speichern();
}
// Grammatik-Aufgaben: dieselbe Formel wie bei den Karten (lernGewicht)
const gGewicht = (key) => lernGewicht(grammatikStand(key));
const gFaellig = (praefix) => Object.entries(S.grammatik).filter(([k, g]) => k.startsWith(praefix) && g.faellig <= Date.now() && !ausAn(k) && !pausAn(k)).length;

