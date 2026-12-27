"use strict";
/* Italienisch lernen – die ganze App in einer Datei.
   Aufbau: Hilfsfunktionen → Daten → Speichern → Lernplan → Sprachausgabe → Spracherkennung → Bildschirme → Start */

// ---------- Hilfsfunktionen ----------
const $app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mischen = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TAG = 24 * 60 * 60 * 1000;
const heute = () => new Date().toISOString().slice(0, 10);

function toast(text, ms = 2500) {
  const t = document.getElementById("toast");
  t.textContent = text; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), ms);
}
// Zieht n Einträge; Einträge mit höherem Gewicht kommen eher dran (wie Lose in einer Lostrommel)
function gewichtetZiehen(liste, gewichtFn, n) {
  // Gewicht 0 („Sitzt“, aussortiert) heißt: nie – es sei denn, es gibt gar nichts anderes
  const roh = liste.map((x) => ({ x, g: gewichtFn(x) })), positiv = roh.filter((p) => p.g > 0);
  const pool = (positiv.length ? positiv : roh).map((p) => ({ x: p.x, g: Math.max(0.05, p.g) }));
  const aus = [];
  while (aus.length < n && pool.length) {
    let r = Math.random() * pool.reduce((s, p) => s + p.g, 0), i = 0;
    for (; i < pool.length - 1; i++) { r -= pool[i].g; if (r <= 0) break; }
    aus.push(pool.splice(i, 1)[0].x);
  }
  return aus;
}

// ---------- Daten aufbereiten ----------
// Zeile: "italienisch | deutsch | kennung" – die Kennung bleibt fest, auch wenn sich der Text ändert
function zeilen(text) {
  return text.split("\n").map((z) => z.trim()).filter((z) => z && z.includes("|"))
    .map((z) => { const [it, de, id] = z.split("|").map((s) => s.trim()); return { it, de, kennung: id || "" }; });
}
const mitKennung = (t) => (e) => ({ it: e.it, de: e.de, id: e.kennung || t.id + ":" + e.it, thema: t.id });
const THEMEN = WORTSCHATZ.map((t) => ({ ...t, eintraege: zeilen(t.liste).map(mitKennung(t)) }));
// Namen der Themen, die aus den früheren Lektionen entstanden sind (sonst gilt der Lektionstitel)
const THEMA_NAMEN = { l3: "Im Café & Restaurant", l2: "Zahlen", l4: "Familie & Personen", l6: "Einkaufen & Kleidung", l7: "Stadt & Weg", l9: "Unterwegs & Reisen", l12: "Körper & Gesundheit" };
const GRUPPEN_NAME = { l3: "Im Café", l5: "Im Restaurant: Bestellen & Gespräch" }; // Namen der Kartengruppen (das Thema Café + Restaurant heißt anders)
const lektionName = (L) => THEMA_NAMEN[L.id] || L.titel;
// Eigene Wörter und Sätze jeder Lektion (aus lektionen-a1.js) – als eigene Gruppen, auch zum freien Üben
const LEKTION_GRUPPEN = (window.LEKTIONEN || []).filter((l) => l.neu).map((l, i) => {
  const g = { id: "lk_" + l.id, name: GRUPPEN_NAME[l.id] || THEMA_NAMEN[l.id] || l.titel, icon: l.icon };
  return { ...g, eintraege: zeilen(l.neu).map(mitKennung(g)) };
});
const PHRASEN_GRUPPEN = PHRASEN.map((t) => ({ ...t, eintraege: zeilen(t.liste).map(mitKennung(t)) })).concat(LEKTION_GRUPPEN);
// Wörter aus data/woerterbuch.js (Grundformen aus Phrasen und Sätzen) sind ebenfalls Karteikarten – Kennung "wb:<italienisch>".
// Was es schon als Karte gibt (gleicher italienischer Text), wird nicht doppelt aufgenommen.
const WB_GRUPPE = (() => {
  const schon = new Set(THEMEN.flatMap((t) => t.eintraege).concat(LEKTION_GRUPPEN.flatMap((g) => g.eintraege)).map((e) => e.it.toLowerCase().trim()));
  const g = { id: "wb", name: "Wörter aus Phrasen & Sätzen", icon: "📖" };
  return { ...g, liste: "", eintraege: zeilen(window.WOERTERBUCH || "").filter((e) => !schon.has(e.it.toLowerCase().trim())).map((e) => ({ it: e.it, de: e.de, id: "wb:" + e.it, thema: "wb" })) };
})();
THEMEN.push(WB_GRUPPE);
const ALLE_WOERTER = THEMEN.flatMap((t) => t.eintraege);
const ALLE_PHRASEN = PHRASEN_GRUPPEN.flatMap((t) => t.eintraege);
const ALLE_KARTEN = ALLE_WOERTER.concat(ALLE_PHRASEN);
const KARTE_NACH_ID = Object.fromEntries(ALLE_KARTEN.map((k) => [k.id, k]));
// Verweise: Eine Kategorie kann Karten aus anderen Kategorien mit anzeigen (`verweise: ["wb:già", …]` in den Daten) –
// dieselbe Karte (gleicher Lernstand), nur an zwei Stellen einsortiert.
WORTSCHATZ.concat(PHRASEN).forEach((t) => { const g = THEMEN.concat(PHRASEN_GRUPPEN).find((x) => x.id === t.id); if (g) (t.verweise || []).forEach((id) => { const k = KARTE_NACH_ID[id]; if (k && !g.eintraege.includes(k)) g.eintraege.push(k); }); });
const SAETZE_LISTE = zeilen(SAETZE);
const GRUPPE_NACH_ID = Object.fromEntries(THEMEN.concat(PHRASEN_GRUPPEN).map((g) => [g.id, g]));
// Aufgelöste Gruppen („Erste Wörter“, „Begrüßung & Vorstellen“): alte Kennungen führen zur Gruppe „Begrüßen & Vorstellen“ (eigene Karten, Vorschläge)
GRUPPE_NACH_ID.grundwoerter = GRUPPE_NACH_ID.p_begruessung = GRUPPE_NACH_ID.lk_l1;

// ---------- Speichern im Handy ----------
const SPEICHER_KEY = "italienisch-app-v1";
const STANDARD = {
  version: 2,
  karten: {},          // "id|richtung" → { ease, intervall, wdh, faellig, richtig, falsch, vergessen }
  grammatik: {},       // "verb:essere:0", "art:il libro", "satz:…" → { intervall, faellig, richtig, falsch }
  aussprache: {},      // id → { versuche, bester, letzter }
  nuesse: {},          // id → { drin, seit, serie, zuletzt } – „harte Nüsse“ (von Hand markiert)
  aussortiert: {},     // id → { aus, zuletzt } – Karten, die man nicht mehr lernen möchte (wieder aufnehmbar)
  fehlerLog: {},       // falsche Antworten wörtlich (höchstens 500) – für die 📊 Fehleranalyse
  eigeneKarten: {},    // „eigen:<it>“ → { it, de, gruppe, lektion } – per Knopf aus Claudes Vorschlägen
  postStatus: {},      // Postfach: Kennung → { status: "archiv" | "geloescht", zuletzt }
  fehlerMuster: {},    // „di→a“ → { falsch, richtig, anzahl, beispiele, … } – typische Verwechslungen
  neuThemen: {},       // Thema-Kennung → { an, zuletzt } – aus diesen Themen kommen im „Neues entdecken“ neue Karten (Häkchen auf der Themen-Seite)
  typWeg: {},          // „di→a§a§<Satz-Kennung>“ → { weg, zuletzt } – Aufgaben, die in den typischen Fehlern per ✓ Sitzt ausgeblendet sind
  lektionen: {},       // Lektions-ID → { schritte }  (alte Stände: bestanden = früherer Abschluss-Check)
  wuensche: [],        // Wunschliste: Erklärungen { id, it, de, zeit, gesendet } und Antworten zur Prüfung { typ: "antwort", … }
  eigeneAntworten: {}, // Frage-Kennung → selbst als richtig markierte Antworten (vereinfachte Schreibweise)
  claudeFehler: [],    // Fehler, die Claude in Gesprächen gefunden hat: { text, zeit, genutzt }
  einstellungen: { tempo: 0.9, stimme: "", neueProTag: 10, wdhProTag: 200, fehlerVonVorn: false, nurHoeren: false, automatischVorlesen: true, richtung: "beide", sprechenModus: "zeigen", gespraechText: true, themen: ["grundwoerter"] },
  tage: {},            // Datum → Anzahl geübter Aufgaben
  neueHeute: { datum: "", anzahl: 0 }
};
let S = laden();
function laden() {
  try {
    const roh = JSON.parse(localStorage.getItem(SPEICHER_KEY) || "null");
    if (roh) return umstellen(roh);
  } catch (e) { /* kaputter Speicher → neu anfangen */ }
  return JSON.parse(JSON.stringify(STANDARD));
}
// Lernstand aus Version 1 (Karteikasten mit Fächern) übernehmen
function umstellen(roh) {
  const s = { ...JSON.parse(JSON.stringify(STANDARD)), ...roh, einstellungen: { ...STANDARD.einstellungen, ...(roh.einstellungen || {}) } };
  if (!roh.version) {
    const alteAbstaende = [0, 1, 2, 4, 8, 16, 35, 75, 150];
    const richtung = roh.einstellungen && roh.einstellungen.richtung === "de-it" ? "de-it" : "it-de";
    s.karten = {};
    Object.entries(roh.karten || {}).forEach(([id, k]) => {
      s.karten[id + "|" + richtung] = { ease: 2.5, intervall: alteAbstaende[k.box] || 0, wdh: k.box || 0, faellig: k.faellig || 0, richtig: k.richtig || 0, falsch: k.falsch || 0, vergessen: 0 };
    });
    s.einstellungen.richtung = "beide"; // neu: beide Richtungen üben
    s.version = 2;
  }
  s.grammatik = s.grammatik || {}; s.aussprache = s.aussprache || {}; s.nuesse = s.nuesse || {}; s.aussortiert = s.aussortiert || {}; s.fehlerLog = s.fehlerLog || {}; s.eigeneKarten = s.eigeneKarten || {}; s.postStatus = s.postStatus || {}; s.fehlerMuster = s.fehlerMuster || {}; s.typWeg = s.typWeg || {}; s.neuThemen = s.neuThemen || {}; s.lektionen = s.lektionen || {}; s.wuensche = s.wuensche || [];
  if (!s.einstellungen.sprechenModus) s.einstellungen.sprechenModus = s.einstellungen.sprechenVerdeckt ? "gedaechtnis" : "zeigen";
  // 25.11.2026: neuer Richtwert 25 neue Karten pro Tag (vorher 10) – einmalig umstellen, falls noch der alte Wert eingestellt ist
  // 16.12.2026: neuer Lernalgorithmus (FSRS) – vorher einmalig eine Sicherung des alten Lernstands auf diesem Gerät ablegen
  if (!s.fsrsUmstellung) { try { localStorage.setItem("italienisch-app-v1-vor-fsrs", JSON.stringify(roh)); } catch (e) {} s.fsrsUmstellung = Date.now(); }
  if (!s.einstellungen.neu25) { if (s.einstellungen.neueProTag === 10) s.einstellungen.neueProTag = 25; s.einstellungen.neu25 = true; }
  // 25.12.2026: „Neue Karten pro Tag“ zählt jetzt ganze Karten (alle Richtungen zusammen) – Richtwert 15, einmalig umstellen
  if (!s.einstellungen.neu15) { if (s.einstellungen.neueProTag === 25) s.einstellungen.neueProTag = 15; s.einstellungen.neu15 = true; }
  // „Sitzt“ und „Aussortieren“ zählen nicht mit – darum reichen 10 neue Karten pro Tag (einmalig umstellen, falls noch 15 eingestellt sind)
  if (!s.einstellungen.neu10) { if (s.einstellungen.neueProTag === 15) s.einstellungen.neueProTag = 10; s.einstellungen.neu10 = true; }
  return s;
}
let datenStand = 0; // zählt jede Speicherung – Zwischenspeicher (z. B. fällige Karten) werden dann neu berechnet
function speichern() {
  datenStand++;
  try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(S)); } catch (e) { toast("Speichern hat nicht geklappt."); }
  if (typeof syncVormerken === "function") syncVormerken(); // Lernstand in ~1 Minute online sichern (falls GitHub-Schlüssel da)
}
function geuebt() {
  S.tage[heute()] = (S.tage[heute()] || 0) + 1;
  speichern();
}
function serie() { // wie viele Tage am Stück geübt
  let n = 0; const d = new Date();
  if (!S.tage[heute()]) d.setDate(d.getDate() - 1);
  while (S.tage[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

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
const ausAn = (key) => !!(S.aussortiert && S.aussortiert[key] && S.aussortiert[key].aus);
const istAussortiert = (id, r) => ausAn(id) || (!!r && ausAn(id + "|" + r));
const ohneAussortierte = (liste) => liste.filter((x) => !istAussortiert((x.k || x).id, x.r));
const aussortKnopf = (id, r) => (KARTE_NACH_ID[id] ? `<button class="btn zweit voll b-aussort" data-aussort="${esc(id)}${r ? "|" + r : ""}">🗃️ Aussortieren<small>${r ? "nur " + RICHTUNG_SYM[r] + " " + RICHTUNG_KURZ[r] : "muss ich nicht mehr lernen"}</small></button>` : "");
function aussortierenSetzen(id, aus, r) {
  S.aussortiert = S.aussortiert || {};
  S.aussortiert[r ? id + "|" + r : id] = { aus, zuletzt: Date.now() };
  speichern();
  const was = r ? `für ${RICHTUNG_SYM[r]} ${RICHTUNG_KURZ[r]}` : "ganz";
  toast(aus ? `🗃️ Aussortiert (${was}) – bei der Karte kannst du es wieder aufnehmen.` : `↩️ Wieder aufgenommen (${was}).`, 3500);
}
const aussortierteEintraege = () => Object.keys(S.aussortiert || {}).filter(ausAn).map((key) => { const [id, r] = key.split("|"); return { key, id, r: r || null }; }).filter((x) => KARTE_NACH_ID[x.id]);
// Zentral: Aktionsleiste nach einer Antwort – überall gleich (Karteikarten, Hören/Diktat/Quiz, Sprechen)
// oben nebeneinander „✓ Sitzt“ und „🗃️ Aussortieren“, darunter klein 🌰 Harte Nuss · 📊 Fehleranalyse · ⁉️ War richtig · ✉️ Frage
// pruefen = eigene (als falsch bewertete) Antwort → Knopf „War meine Antwort richtig?“ schickt sie zur Prüfung an Claude
function aktionsLeiste({ sicher = "", id = null, r, fehlerKey = null, aussort = true, pruefen = null, nochmal = null, immer = false, bereit = true, pruefenAus = false, paarHtml = null, weiss = "aus", weissText = null, pruefenKlick = null } = {}) {
  // nochmal = Kennung (id) des „🔁 Nochmal“-Knopfs (dieselbe Aufgabe noch einmal) – steht als Symbol neben der harten Nuss
  const karte = id && KARTE_NACH_ID[id];
  if (immer) { // Übungskarte: ✓ Sitzt · 🗃️ Aussortieren · 🌰 Harte Nuss · 🔁 Nochmal · ⁉️ War richtig · ✉️ Frage – immer sichtbar, nicht Passendes ausgegraut
    const ziel = id && wunschZiel(id); // Karte, Wörterbuch-Eintrag oder Grammatik-Aufgabe
    const paarI = paarHtml || [bereit && sicher ? sicher : `<button class="btn zweit b-sicher" disabled>☐ Sitzt<small>nach richtiger Antwort</small></button>`,
      karte ? aussortKnopf(id, r) : `<button class="btn zweit voll b-aussort" disabled>🗃️ Aussortieren<small>muss ich nicht mehr lernen</small></button>`].join("");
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
  return { neu: !z, aus: istAussortiert(id, r), sicher: !!z && stufeVon(z) === 4, faellig: !!z && z.faellig <= Date.now(), intervall: z ? z.intervall || 0 : 0, falsch: z ? z.falsch : 0, richtig: z ? z.richtig : 0, nuss: istNuss(id) };
}
function grammatikStand(key) {
  const g = S.grammatik[key];
  return { neu: !g, aus: ausAn(key), sicher: !!g && gStand(key).art === "sitzt", faellig: !!g && g.faellig <= Date.now(), intervall: g ? g.intervall || 0 : 0, falsch: g ? g.falsch : 0, richtig: g ? g.richtig : 0, nuss: istNuss(key) };
}
// Für die freien Übungen (Hören, Diktat, Sprechen, Kurse …): nur Karten, die überhaupt dran sein können. Bleibt nichts übrig, nimmt man alle nicht aussortierten.
const hoerRichtung = (k, r) => (r === "it-de" ? hoerR(k) : r); // 🎧 überall gleich: Auswahl und Speichern nutzen dieselbe Richtung
// ---------- Freies Üben = derselbe Plan wie „Heute üben“, nur auf EINE Richtung beschränkt ----------
// Was in dieser Richtung fällig ist, kommt zuerst (Wackeligstes vorn, Karten im Lernen vor allem anderen).
function faelligInRichtung(karten, richtungFn) {
  const jetzt = Date.now();
  return karten.map((k) => { const r = richtungFn(k); return { k, r, z: zustand(k.id, r) }; })
    .filter(({ k, r, z }) => z && z.faellig <= jetzt && !istAussortiert(k.id, r) && richtungOk(k, r))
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
  liste = liste.filter((k) => !istAussortiert(k.id, r === "it-de" ? hoerR(k) : r));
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
    if (istAussortiert(k.id, r)) return; // nur dieser Lernstand aussortiert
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
  const mitHoeren = nurHoeren() ? hoerUmwandeln(faellige.concat(ohneAussortierte(karten).filter((k) => istFaellig(k.id, "it-de-h") && !istAussortiert(k.id, "it-de-h")).map((k) => ({ k, r: "it-de-h" })))) : faellige;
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
const gFaellig = (praefix) => Object.entries(S.grammatik).filter(([k, g]) => k.startsWith(praefix) && g.faellig <= Date.now() && !ausAn(k)).length;

// ---------- Sprachausgabe (Vorlesen) ----------
const TTS = "speechSynthesis" in window;
let stimmen = [];
function stimmenLaden() { if (TTS) stimmen = speechSynthesis.getVoices().filter((v) => /^it/i.test(v.lang)); }
if (TTS) { stimmenLaden(); speechSynthesis.onvoiceschanged = stimmenLaden; }
function sprich(text, langsam = false) {
  if (!TTS) { toast("Dieses Gerät kann nicht vorlesen."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "it-IT";
  const gewaehlt = stimmen.find((v) => v.name === S.einstellungen.stimme) || stimmen.find((v) => v.lang === "it-IT") || stimmen[0];
  if (gewaehlt) u.voice = gewaehlt;
  u.rate = langsam ? 0.6 : S.einstellungen.tempo;
  speechSynthesis.speak(u);
}

// ---------- Spracherkennung ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let erkennung = null;
// lang: true = für lange Sätze – das Mikrofon hört weiter zu (auch über kurze Pausen), bis man auf „⏹ Fertig“ tippt
// oder etwa 8 Sekunden nichts mehr sagt. Das Gesagte erscheint laufend über zwischen(text).
let aufnahme = null; // { gestoppt } der laufenden langen Aufnahme
function zuhoerenFertig() { if (aufnahme) { aufnahme.gestoppt = true; if (erkennung) try { erkennung.stop(); } catch (e) {} } }
const hoertGerade = () => !!(aufnahme && !aufnahme.gestoppt && erkennung);
function zuhoeren({ start, ergebnis, fehler, ende, sprache, lang, zwischen }) {
  if (!SR) { fehler("Dieses Gerät oder dieser Browser unterstützt keine Spracherkennung. Bitte Chrome verwenden."); return; }
  if (erkennung) { const alt = erkennung; erkennung = null; try { alt.abort(); } catch (e) {} }
  // Geduld: Das Handy hört nach ein paar Sekunden Stille von selbst auf. Hat man noch gar nicht angefangen zu
  // sprechen, startet die App das Zuhören still neu – insgesamt bis zu WARTE_SEKUNDEN lang.
  const beginn = Date.now();
  const auf = lang ? { gestoppt: false, fest: "", letzteAlt: [], vorher: "", zuletztGesprochen: 0 } : null;
  aufnahme = auf;
  let gestartet = false;
  const fertigMelden = () => {
    erkennung = null; if (aufnahme === auf) aufnahme = null;
    const text = auf.fest.trim();
    if (text) ergebnis([text, ...auf.letzteAlt.map((a) => (auf.vorher + " " + a).trim()).filter((t) => t !== text)]);
    else if (!auf.fehlerGemeldet) fehler("Ich habe nichts verstanden. Bitte noch einmal tippen und sprechen.");
    ende && ende();
  };
  const versuch = () => {
  const r = new SR();
  erkennung = r;
  r.lang = sprache || "it-IT"; r.interimResults = !!lang; r.maxAlternatives = 5; r.continuous = !!lang;
  let bekommen = false;
  r.onstart = () => { if (!gestartet) { gestartet = true; start && start(); } };
  r.onresult = (e) => {
    bekommen = true;
    if (lang) {
      let vorlaeufig = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) {
          auf.vorher = auf.fest.trim();
          auf.letzteAlt = []; for (let j = 0; j < res.length; j++) auf.letzteAlt.push(sprachZahlen(res[j].transcript.trim()));
          auf.fest = (auf.fest + " " + sprachZahlen(res[0].transcript)).replace(/\s+/g, " ");
        } else vorlaeufig += sprachZahlen(res[0].transcript);
      }
      auf.zuletztGesprochen = Date.now();
      zwischen && zwischen((auf.fest + " " + vorlaeufig).replace(/\s+/g, " ").trim());
      return;
    }
    const alt = []; for (let i = 0; i < e.results[0].length; i++) alt.push(sprachZahlen(e.results[0][i].transcript));
    ergebnis(alt);
  };
  r.onerror = (e) => {
    if (e.error === "no-speech" && (lang ? !auf.gestoppt : Date.now() - beginn < WARTE_SEKUNDEN * 1000) && erkennung === r) return; // noch nichts gesagt → gleich weiter zuhören
    if (lang && e.error === "aborted" && auf.gestoppt) return;
    bekommen = true;
    if (lang) auf.gestoppt = true;
    const texte = {
      "not-allowed": "Das Mikrofon ist nicht erlaubt. Bitte in Chrome beim Schloss-Symbol bzw. in den App-Einstellungen das Mikrofon erlauben.",
      "service-not-allowed": "Die Spracherkennung ist auf diesem Gerät nicht freigegeben.",
      "network": "Keine Internetverbindung. Die Spracherkennung braucht auf Android meist Internet.",
      "no-speech": "Ich habe nichts gehört. Bitte noch einmal tippen und deutlich sprechen.",
      "audio-capture": "Kein Mikrofon gefunden.",
      "aborted": "Abgebrochen.",
      "language-not-supported": "Italienisch wird von der Spracherkennung hier nicht unterstützt."
    };
    if (lang && auf.fest.trim()) return; // es gibt schon Text → beim Ende auswerten
    if (lang) auf.fehlerGemeldet = true;
    fehler(texte[e.error] || "Fehler bei der Spracherkennung: " + e.error);
  };
  r.onend = () => {
    if (erkennung !== r) return; // inzwischen abgebrochen (z. B. neue Karte)
    if (lang) {
      const still = auf.fest.trim() && Date.now() - auf.zuletztGesprochen > 8000; // nach dem Sprechen 8 s Ruhe → fertig
      const zuLange = Date.now() - beginn > 120000;
      if (!auf.gestoppt && !still && !zuLange) { try { return versuch(); } catch (e) {} }
      return fertigMelden();
    }
    if (!bekommen && Date.now() - beginn < WARTE_SEKUNDEN * 1000) { try { return versuch(); } catch (e) {} }
    erkennung = null; if (!bekommen) fehler("Ich habe nichts verstanden. Bitte noch einmal tippen und sprechen."); ende && ende();
  };
  try { r.start(); } catch (e) { fehler("Spracherkennung konnte nicht starten."); }
  };
  versuch();
}
const WARTE_SEKUNDEN = 15; // so lange wartet das Mikrofon, bis man anfängt zu sprechen
// Laufende Aufnahme verwerfen (ohne Ergebnis) – z. B. wenn man stattdessen ins Textfeld tippt
function zuhoerenAbbrechen() { const a = erkennung; erkennung = null; aufnahme = null; if (a) try { a.abort(); } catch (e) {} }

// ---------- Mikrofon: EIN gemeinsames Teil für alle Übungen ----------
// Jede Übung verdrahtet ihren Mikrofon-Knopf nur noch damit – Aussehen, Texte und Ablauf sind überall gleich:
//   antippen = Aufnahme startet · nochmal antippen (⏹) = fertig · Knopf pulsiert, solange er zuhört.
// o.knopf   der Knopf (🎤 groß, klein neben dem Feld oder mit Beschriftung)
// o.status  Zeile für die Statusmeldung (optional)
// o.lang    true = lange Sätze: hört weiter zu, bis man ⏹ antippt oder 8 Sekunden Ruhe ist · false = ein Wort/kurze Antwort: endet von selbst
// o.feld    Eingabefeld (optional): dann kommt der erkannte Text INS FELD, bleibt dort änderbar und wird erst mit „Prüfen“ gewertet;
//           tippt man ins Feld, während das Mikrofon noch zuhört, stoppt es – dein Text wird nie überschrieben
// o.wert(alt)  (mit Feld) wählt aus den Erkennungs-Vorschlägen den Text fürs Feld (Standard: der erste)
// o.nachFeld(alt) (mit Feld) wird danach aufgerufen · o.ergebnis(alt) (ohne Feld) wertet den Text selbst aus
// o.hoertText / o.hoertStatus / o.nachher / o.fehler: Feinheiten (Beschriftung beim Zuhören, eigener Text, Knopftext danach)
function mikrofonVerdrahten(o) {
  const { knopf, status, feld } = o, lang = !!o.lang;
  if (!knopf) return;
  const leer = knopf.innerHTML;
  const sag = (t) => { if (status) status.textContent = t; };
  let laeuft = false;
  const zurueck = () => { laeuft = false; knopf.classList.remove("hoert"); knopf.innerHTML = o.nachher || leer; };
  if (feld) feld.addEventListener("focus", () => {
    if (!laeuft) return;
    if (hoertGerade()) return zuhoerenFertig(); // lange Aufnahme: bisher Gesagtes übernehmen, dann ist das Feld frei
    zuhoerenAbbrechen(); zurueck(); sag("Du schreibst selbst – tippe das Mikrofon an, wenn du lieber sprechen möchtest.");
  });
  knopf.onclick = () => {
    if (hoertGerade()) return zuhoerenFertig(); // zweites Antippen = fertig gesprochen
    if (TTS) speechSynthesis.cancel();
    laeuft = true;
    zuhoeren({
      sprache: o.sprache || "it-IT", lang,
      zwischen: (t) => { if (feld) feld.value = t; sag(`„${t}“ – fertig? Dann ⏹ antippen.`); },
      start: () => {
        knopf.classList.add("hoert"); knopf.innerHTML = o.hoertText || (lang ? "⏹" : "🎤 …");
        sag(o.hoertStatus || (lang ? "Ich höre zu … jetzt sprechen! Wenn du fertig bist: ⏹ antippen." : "Ich höre zu … jetzt sprechen!"));
      },
      ergebnis: (alt) => {
        laeuft = false;
        if (feld) {
          feld.value = o.wert ? o.wert(alt) : alt[0];
          feld.focus();
          sag("✏️ Passt der Text? Bei Bedarf ändern, dann „Prüfen“ antippen.");
          if (o.nachFeld) o.nachFeld(alt);
        } else if (o.ergebnis) o.ergebnis(alt);
      },
      fehler: (text) => { sag(text); zurueck(); if (o.fehler) o.fehler(text); },
      ende: zurueck
    });
  };
}

// ---------- Vergleich: Gesagtes ↔ Zielsatz ----------
// Ziffern → italienisches Zahlwort (die Spracherkennung schreibt Zahlen oft als Ziffern, z. B. "54")
const EINER = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici",
  "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const ZEHNER = ["", "", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
function zahlwort(n) {
  if (n < 20) return EINER[n];
  if (n < 100) { const z = ZEHNER[Math.floor(n / 10)], e = n % 10; if (!e) return z; return (e === 1 || e === 8 ? z.slice(0, -1) : z) + EINER[e]; } // ventuno, ventotto
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100, vorn = h === 1 ? "cento" : EINER[h] + "cento"; if (!r) return vorn; return (r >= 80 && r < 90 ? vorn.slice(0, -1) : vorn) + zahlwort(r); } // centottanta
  if (n < 10000) { const t = Math.floor(n / 1000), r = n % 1000, vorn = t === 1 ? "mille" : EINER[t] + "mila"; return r ? vorn + zahlwort(r) : vorn; }
  return String(n);
}
// wie zahlwort, aber mit Akzent am Ende (ventitré), damit es nicht als Akzentfehler gilt
const zahlMitAkzent = (n) => { const w = zahlwort(n); return n > 20 && /tre$/.test(w) ? w.slice(0, -1) + "é" : w; };
// Deutsche Zahlwörter (für Antworten auf Deutsch: das Handy schreibt „50“ statt „fünfzig“)
const EINER_DE = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn",
  "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const ZEHNER_DE = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
function zahlwortDe(n) {
  if (n < 20) return EINER_DE[n];
  if (n < 100) { const e = n % 10, z = ZEHNER_DE[Math.floor(n / 10)]; return e ? (e === 1 ? "ein" : EINER_DE[e]) + "und" + z : z; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? "" : EINER_DE[h]) + "hundert" + (r ? zahlwortDe(r) : ""); }
  if (n < 10000) { const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? "" : EINER_DE[t]) + "tausend" + (r ? zahlwortDe(r) : ""); }
  return String(n);
}
// Ersetzt alle Ziffern in einem Text durch Zahlwörter ("Ho 54 anni" → "Ho cinquantaquattro anni"); 1.000 → 1000
function zahlenAlsWorte(text, deutsch) {
  return String(text).replace(/(\d)[.'’ ](?=\d{3}\b)/g, "$1").replace(/\d+/g, (z) => (deutsch ? zahlwortDe(+z) : zahlMitAkzent(+z)));
}
function normWort(w) {
  let s = w.replace(/>/g, "i").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  if (/^\d+$/.test(s)) s = zahlwort(+s);
  return s;
}
// Zerlegt einen Satz in Wörter; "l'acqua" → "l'" + "acqua"
function woerterVon(text) {
  const teile = [];
  zahlenAusschreiben(text.replace(/[’`´]/g, "'").replace(/(\d)\.(?=\d{3}\b)/g, "$1").replace(/(\d)[:.,](\d)/g, "$1 $2")).split(/\s+/).forEach((w) => {
    const m = w.match(/^([^']+')(.+)$/);
    (m ? [m[1], m[2]] : [w]).forEach((x) => { const n = normWort(x); if (n) teile.push({ zeigen: x.replace(/^[¿¡«"(]+|[.,!?;:»")]+$/g, ""), n }); });
  });
  return teile;
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const aehnlich = (a, b) => (a === b ? 1 : 1 - lev(a, b) / Math.max(a.length, b.length, 1));
// Ordnet die gesagten Wörter den Zielwörtern zu (wie ein Rechtschreibvergleich, nur wortweise)
function vergleiche(ziel, gesagt) {
  const Z = woerterVon(ziel), G = woerterVon(gesagt);
  const m = Z.length, n = G.length;
  const D = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) D[i][0] = i;
  for (let j = 0; j <= n; j++) D[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (1 - aehnlich(Z[i - 1].n, G[j - 1].n)) * 1.2);
  const ergebnis = []; const extra = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && Math.abs(D[i][j] - (D[i - 1][j - 1] + (1 - aehnlich(Z[i - 1].n, G[j - 1].n)) * 1.2)) < 1e-9) {
      const s = aehnlich(Z[i - 1].n, G[j - 1].n);
      ergebnis.unshift({ wort: Z[i - 1].zeigen, art: s === 1 ? "ok" : s >= 0.67 ? "fast" : "falsch", gehoert: G[j - 1].zeigen });
      i--; j--;
    } else if (i > 0 && (j === 0 || Math.abs(D[i][j] - (D[i - 1][j] + 1)) < 1e-9)) {
      ergebnis.unshift({ wort: Z[i - 1].zeigen, art: "fehlt" }); i--;
    } else { extra.unshift(G[j - 1].zeigen); j--; }
  }
  const a = Z.map((x) => x.n).join(" "), b = G.map((x) => x.n).join(" ");
  // Note aus zwei Teilen: Buchstaben-Ähnlichkeit und Anteil richtiger Wörter (ein "fast" zählt halb)
  const wortQuote = ergebnis.reduce((s, w) => s + (w.art === "ok" ? 1 : w.art === "fast" ? 0.5 : 0), 0) / Math.max(1, ergebnis.length + extra.length);
  const prozent = Math.round(((Math.max(0, aehnlich(a, b)) + wortQuote) / 2) * 100);
  return { woerter: ergebnis, extra, prozent };
}

// ---------- Markierte Lösung: zeigt im richtigen Satz, was an der eigenen Antwort falsch war ----------
// grün = richtig ergänzt/korrigiert · rot durchgestrichen = deine falschen/zusätzlichen Wörter · orange = einzelne Buchstaben · lila = Wortstellung
function buchstabenDiff(ein, ziel) { // markiert in beiden Wörtern die Buchstaben, die nicht zusammenpassen (längste gemeinsame Folge)
  const a = ein.toLowerCase(), b = ziel.toLowerCase(), m = a.length, n = b.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const okA = new Set(), okB = new Set();
  for (let i = 0, j = 0; i < m && j < n;) { if (a[i] === b[j]) { okA.add(i); okB.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const mal = (s, ok, cls) => [...s].map((c, i) => (ok.has(i) ? esc(c) : `<mark class="${cls}">${esc(c)}</mark>`)).join("");
  return { ein: mal(ein, okA, "am-rot"), ziel: mal(ziel, okB, "am-gruen") };
}
function antwortMarkiertHtml(ziel, eingabe) {
  const Z = woerterVon(ziel), G = woerterVon(eingabe || "");
  if (!G.length) return `<div class="am-satz">${esc(ziel)}</div>`;
  // Nur die Reihenfolge falsch?
  const zs = Z.map((x) => x.n), gs = G.map((x) => x.n);
  if (zs.length === gs.length && zs.join(" ") !== gs.join(" ") && zs.slice().sort().join(" ") === gs.slice().sort().join(" ")) {
    return `<div class="am-hinweis">🔀 Wörter richtig, aber die <b>Wortstellung</b> stimmt nicht:</div>
      <div class="am-satz">${Z.map((w, i) => (w.n === gs[i] ? esc(w.zeigen) : `<span class="am-w am-stellung">${esc(w.zeigen)}</span>`)).join(" ")}</div>
      <div class="am-dein">deine Reihenfolge: ${G.map((w, i) => (w.n === zs[i] ? esc(w.zeigen) : `<s>${esc(w.zeigen)}</s>`)).join(" ")}</div>`;
  }
  // Wort für Wort ausrichten (wie beim Sprechen), zusätzliche Wörter an ihrer Stelle behalten
  const m = Z.length, n = G.length, kosten = (i, j) => (1 - aehnlich(Z[i].n, G[j].n)) * 1.2;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + kosten(i - 1, j - 1));
  const teile = []; let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && Math.abs(D[i][j] - (D[i - 1][j - 1] + kosten(i - 1, j - 1))) < 1e-9) { teile.unshift({ z: Z[i - 1], g: G[j - 1] }); i--; j--; }
    else if (i > 0 && (j === 0 || Math.abs(D[i][j] - (D[i - 1][j] + 1)) < 1e-9)) { teile.unshift({ z: Z[i - 1] }); i--; }
    else { teile.unshift({ g: G[j - 1] }); j--; }
  }
  const html = teile.map(({ z, g }) => {
    if (z && g) {
      if (z.n === g.n) return esc(z.zeigen); // gleich (Akzente/Großschreibung zählen nicht)
      // nur Buchstaben daneben (und kein anderes echtes Wort): einzelne Buchstaben markieren
      if (aehnlich(z.n, g.n) >= 0.6 && !bekannteWoerter().has(g.n)) { const d = buchstabenDiff(g.zeigen, z.zeigen); return `<span class="am-w am-tipp" title="Buchstaben"><span>${d.ziel}</span><small>${d.ein}</small></span>`; }
      return `<span class="am-w am-falsch"><span>${esc(z.zeigen)}</span><small><s>${esc(g.zeigen)}</s></small></span>`;
    }
    if (z) return `<span class="am-w am-fehlt"><span>${esc(z.zeigen)}</span><small>fehlte</small></span>`;
    return `<span class="am-w am-zuviel"><span><s>${esc(g.zeigen)}</s></span><small>zu viel</small></span>`;
  }).join(" ");
  return `<div class="am-satz">${html}</div>`;
}
// ---------- Eingetippte Antwort prüfen (Deutsch → Italienisch) ----------
const ohneAkzente = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
// Zahlen: Das Mikrofon schreibt „70 anni“, die Karte sagt „settant'anni“ – beides wird zu „settanta anni“ (ebenso vent'anni = venti anni, ventun anni = ventuno anni)
// Was das Mikrofon als Ziffern schreibt („99“, „10:30“), wird gleich ausgeschrieben („novantanove“, „dieci e trenta“) – so steht im Feld und im Ergebnis ein Wort
function sprachZahlen(t) {
  return zahlenAlsWorte(String(t).replace(/(\d{1,2})[:.](\d{2})\b/g, (m, h, mi) => (mi === "00" ? zahlMitAkzent(+h) : zahlMitAkzent(+h) + " e " + zahlMitAkzent(+mi))));
}
function zahlenAusschreiben(t) {
  return zahlenAlsWorte(t)
    .replace(/\b(vent|trent|quarant|cinquant|sessant|settant|ottant|novant|cent)['’]\s*(?=[aeiouàèéìòùh])/gi, (m, p) => (/^vent$/i.test(p) ? p + "i " : /^cent$/i.test(p) ? p + "o " : p + "a "))
    .replace(/\b((?:vent|trent|quarant|cinquant|sessant|settant|ottant|novant)un)(?=\s)/gi, "$1o")
    .replace(/\bd['’]\s*(?=[aeiouàèéìòùh])/gi, "di "); // d'italiano = di italiano
}
const saeubern = (s) => zahlenAusschreiben(String(s).replace(/>/g, "ì")).toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:¿¡"«»„“”()…]/g, " ").replace(/'\s*/g, "'").replace(/\s+/g, " ").trim();
const ARTIKEL_RE = /^(il |lo |la |i |gli |le |l')/;
// „Was?“ gibt es dreimal: che cosa / cosa / che (Cos'è = Che cos'è). Steht auf einer Seite cosa oder che cosa am Anfang,
// gelten alle drei Formen als gleich. Nur dann – sonst könnte „che“ auch „welche“ heißen (Che ore sono?).
const WAS_RE = /^(che cosa |cosa |che cos'|cos')/;
const wasNorm = (s) => s.replace(/^che cos'/, "cos'").replace(/^(che cosa|cosa|che) /, "§ ");
const wasGleich = (a, b) => (WAS_RE.test(a) || WAS_RE.test(b)) && wasNorm(a) === wasNorm(b);
// Alle italienischen Einträge mit derselben deutschen Bedeutung zählen als richtig (z. B. Che cosa significa? = Che cosa vuol dire?)
// … plus die von Claude bestätigten weiteren Antworten (data/hinweise.js). Die Karte selbst steht vorn.
function gleicheZiele(karte) {
  const roh = [karte.it].concat(ALLE_KARTEN.filter((k) => k.de === karte.de).map((k) => k.it), (window.KARTEN_ALTERNATIVEN || {})[karte.id] || []);
  const alle = roh.concat(roh.flatMap((t) => wasVarianten(t, karte)));
  const gesehen = new Set();
  return alle.filter((t) => { const n = t.toLowerCase(); return !gesehen.has(n) && gesehen.add(n); });
}
// „Was …?“-Fragen gibt es dreimal: cosa (am häufigsten) · che cosa (vollständig) · che (locker).
// „Che …“ allein nur, wenn die deutsche Seite mit „Was“ anfängt – sonst kann che auch „welche“ heißen (Che ore sono?).
function wasVarianten(t, karte) {
  const m = t.match(/^(che cosa |cosa |che cos'|cos'|che )(.*)$/i);
  if (!m) return [];
  const vor = m[1].toLowerCase(), rest = m[2];
  if (vor === "che " && !/^was\b/i.test(karte.de)) return [];
  if (!rest.trim() || /^cos/i.test(rest) || /^was für\b/i.test(karte.de)) return []; // „che cosa“ allein, „Che bella giornata!“ (= Was für …)
  const gross = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const passt = (s) => (/^[A-ZÀ-Ý]/.test(t) ? gross(s) : s);
  if (vor === "che cos'" || vor === "cos'") return ["cos'" + rest, "che cos'" + rest].map(passt);
  return ["cosa " + rest, "che cosa " + rest, "che " + rest].map(passt);
}
// „tuo / tua“: auch ohne Schrägstrich („tuo tua“, „tuo, tua“) und jede Form allein („tuo“) gilt als richtig
// Deutsche Wörter in „ “ (z. B. „Brot“ si dice il pane) kann die italienische Spracherkennung nicht verstehen – beim Sprechen darf das Wort fehlen
function zielFormen(z) {
  const ohneDe = /„[^“]+“/.test(z) ? z.replace(/\s*„[^“]+“/g, "").replace(/\s+/g, " ").replace(/\s+([.!?,])/g, "$1").trim() : "";
  const basis = (() => {
    if (!z.includes("/")) return [z];
    const teile = z.split("/").map((t) => t.trim()).filter(Boolean);
    return [z, teile.join(" "), ...teile];
  })();
  return ohneDe && ohneDe !== z ? [...basis, ohneDe] : basis;
}
function pruefeEingabe(eingabe, karte) {
  const e = saeubern(eingabe);
  if (!e) return { stufe: "falsch", text: "Keine Antwort eingegeben." };
  const ziele = gleicheZiele(karte).flatMap(zielFormen);
  let best = { stufe: "falsch", wert: 0 };
  ziele.forEach((z) => {
    const zs = saeubern(z);
    let r;
    // Platzhalter „…“ (z. B. „Sono di …“): dort darf alles stehen – der eigene Ort, gar nichts oder „...“
    const platz = String(z).includes("…") && new RegExp("^" + saeubern(String(z).replace(/…/g, " platzhalterxyz ")).split("platzhalterxyz").map((t) => t.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*?") + "$");
    if (e === zs || (platz && (platz.test(e) || platz.test(ohneAkzente(e))))) r = { stufe: "richtig", wert: 4 };
    else if (wasGleich(e, zs)) r = { stufe: "richtig", wert: 4 };
    else if (ohneAkzente(e) === ohneAkzente(zs)) r = { stufe: "akzent", wert: 3 };
    else if (wasGleich(ohneAkzente(e), ohneAkzente(zs))) r = { stufe: "akzent", wert: 3 };
    else if (ARTIKEL_RE.test(zs) && ohneAkzente(e) === ohneAkzente(zs.replace(ARTIKEL_RE, ""))) r = { stufe: "artikel", wert: 2 };
    else {
      let a = ohneAkzente(e), b = ohneAkzente(zs);
      if (WAS_RE.test(a) || WAS_RE.test(b)) { a = wasNorm(a); b = wasNorm(b); } // Tippfehler bei „cosa fai …“ = fast richtig
      const s = aehnlich(a, b);
      r = s >= 0.8 ? { stufe: "fast", wert: 1 + s } : { stufe: "falsch", wert: s };
    }
    if (r.wert > best.wert) best = { ...r, ziel: z };
  });
  const texte = {
    richtig: "✅ Richtig!",
    akzent: "✅ Richtig – achte noch auf die Akzente.",
    artikel: "🟠 Fast – der Artikel fehlt.",
    fast: "🟠 Fast richtig – die Abweichungen sind unten markiert.",
    falsch: "❌ Leider falsch."
  };
  return { stufe: best.stufe, text: texte[best.stufe], ziel: best.ziel || karte.it };
}
const VORSCHLAG = { richtig: 2, akzent: 2, artikel: 1, fast: 1, falsch: 0 };

// Gesprochene deutsche Antwort prüfen (Italienisch → Deutsch): tolerant bei Artikeln, Klammern und „/“-Varianten
function pruefeDeutsch(gesagt, karte) {
  const norm = (s) => ohneAkzente(zahlenAlsWorte(s, true).toLowerCase()).replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9ß ]/g, " ")
    .replace(/\b(der|die|das|den|dem|ein|eine|einen|einem)\b/g, " ").replace(/\s+/g, " ").trim();
  const g = norm(gesagt);
  if (!g) return { stufe: "falsch", text: "Nichts verstanden." };
  const varianten = [karte.de].concat(karte.de.split(/\/|,|;| oder /), (window.KARTEN_ALTERNATIVEN_DE || {})[karte.id] || []).map(norm).filter(Boolean);
  if (varianten.includes(g)) return { stufe: "richtig", text: "✅ Richtig!" };
  const best = Math.max(...varianten.map((v) => aehnlich(v, g)));
  const enthalten = varianten.some((v) => v.length > 3 && (g.includes(v) || v.includes(g)) && g.length > 2);
  if (best >= 0.8 || enthalten) return { stufe: "fast", text: "🟠 Fast – vergleiche genau mit der Lösung." };
  return { stufe: "falsch", text: "❌ Leider falsch." };
}
// Aus mehreren Erkennungs-Vorschlägen den besten nehmen
function besteSprachAntwort(alternativen, karte, itDe) {
  const rang = { richtig: 4, akzent: 3, artikel: 2, fast: 1, falsch: 0 };
  return alternativen.map((t) => ({ t, r: itDe ? pruefeDeutsch(t, karte) : pruefeEingabe(t, karte) }))
    .sort((a, b) => rang[b.r.stufe] - rang[a.r.stufe])[0];
}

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
// 🙈 Nur hören: italienische Sätze erst einmal nur vorlesen, Text auf Wunsch einblenden (👁️ Karten, Sprechen, Hör-Dialoge)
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
    aussortierenSetzen(id, !ausAn(id + "|" + r), r); ohneSprung(route);
    return;
  }
  const ab = e.target.closest("[data-aussort]");
  if (ab) {
    e.stopPropagation();
    const [id, nurR] = ab.dataset.aussort.split("|"); // nurR: nur dieser Lernstand
    aussortierenSetzen(id, true, nurR);
    if (sitzung && location.hash === "#karte") {
      // die jetzige Karte bleibt für „‹ Zurück“ sichtbar (nur fürs weitere Üben ist sie ausgeschlossen)
      const aktuell = sitzung.liste[sitzung.pos];
      sitzung.liste = sitzung.liste.filter((x, i) => i <= sitzung.pos || x.k.id !== id || (nurR && x.r !== nurR));
      if (aktuell && aktuell.k.id === id && (!nurR || aktuell.r === nurR)) {
        (sitzung.verlauf = sitzung.verlauf || []).push({ k: aktuell.k, r: aktuell.r, n: null, aussortiert: true, eingabe: null, vorher: null });
        sitzung.fertig++; sitzung.pos++;
      }
      sitzung.gesamt = sitzung.liste.length; sitzung.aufgedeckt = false; sitzung.eingabe = null; karteZeigen();
    }
    if (quiz && location.hash === "#quiz") { // Quiz: Aufgaben zu dieser Karte entfallen, weiter zur nächsten
      quiz.aufgaben = quiz.aufgaben.filter((a, i) => i <= quiz.pos || !(a.karte && a.karte.id === id));
      quiz.pos++; quizZeigen();
    }
    if (sprechen && location.hash === "#sprechen-ueben") { // Sprechen: Satz fällt aus der Runde, weiter zum nächsten
      const behalten = sprechen.liste.map((x, i) => i <= sprechen.pos || x.id !== id); // die jetzige bleibt für „Zurück“
      sprechen.liste = sprechen.liste.filter((x, i) => behalten[i]);
      if (sprechen.modi) sprechen.modi = sprechen.modi.filter((m, i) => behalten[i]);
      Object.assign(sprechen, { ergebnis: null, status: "", gezeigt: false, gewertet: false, vorgelesen: false, sicher: false, nichtGewusst: false, fehlerKey: null });
      if (sprechen.liste[sprechen.pos] && sprechen.liste[sprechen.pos].id === id) sprechen.pos++; // weiter zur nächsten Karte
      if (sprechen.pos >= sprechen.liste.length) { if (sprechen.endlich || !sprechen.liste.length) return sprechenFertig(); sprechen.pos = 0; }
      sprechenZeigen();
    }
    return;
  }
  // ➕ Vorschlag von Claude als Karte übernehmen
  const nk = e.target.closest("[data-neukarte]");
  if (e.target.closest("#startPost")) document.getElementById("post").click();
  // 🏆 im Mini-Lernstand: „kann ich“ für diese Richtung
  // ↺ Nochmal lernen (Kartenseite): diese Richtung fängt wieder an und kommt gleich bei der nächsten Wiederholung dran
  const nl = e.target.closest("[data-neulernen]");
  if (nl) {
    e.stopPropagation();
    const [id, r] = nl.dataset.neulernen.split("|"), key = schluessel(id, r), z = fsrsBereit(S.karten[key]);
    if (z) S.karten[key] = { ...z, status: "neulernen", S: Math.min(z.S, 1), intervall: 0, wdh: 0, faellig: Date.now(), sicher: undefined, vorSicher: undefined, zuletzt: Date.now() };
    speichern(); toast("↺ Die Karte kommt gleich beim Wiederholen wieder dran.", 3000); ohneSprung(route);
    return;
  }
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
    if (x.r === "it-de" && hoerBereit(x.k.id) && !istAussortiert(x.k.id, "it-de-h")) {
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
function faelligeKartenBerechnen() {
  const jetzt = Date.now();
  const roh = Object.entries(S.karten).filter(([key, z]) => { const [id, r] = key.split("|"); return z.faellig <= jetzt && KARTE_NACH_ID[id] && !istAussortiert(id, r) && richtungOk(KARTE_NACH_ID[id], r); });
  const rueckstau = roh.length > 1.5 * (S.einstellungen.wdhProTag || 200);
  const sortiert = roh
    // zuerst Karten im Lernen (nach Zeit), dann Wiederholungen: Wackeligstes zuerst (kleinste Wahrscheinlichkeit R);
    // bei großem Rückstau umgekehrt – erst das gerade noch Gewusste retten, das geht schnell
    .map(([key, z]) => [key, z, istLernstatus(fsrsBereit(z)) ? -1 : abrufR(z)])
    .sort((a, b) => (a[2] < 0 || b[2] < 0) ? (a[2] < 0 && b[2] < 0 ? a[1].faellig - b[1].faellig : a[2] < 0 ? -1 : 1) : (rueckstau ? b[2] - a[2] : a[2] - b[2]))
    .map(([key]) => { const [id, r] = key.split("|"); return { k: KARTE_NACH_ID[id], r }; });
  return hoerUmwandeln(sortiert);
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
  Object.entries(S.aussortiert || {}).forEach(([key, x]) => { if (!x || !x.aus) return; const [id, rr] = key.split("|"); if (KARTE_NACH_ID[id] && (!rr || rr === r)) ids.add(id); });
  return [...ids];
}
// A1-Stoff = Karten der Lektionen und aller Themen (auch der Themen ohne eigene Lektion)
const a1Ids = () => A1_IDS || (A1_IDS = new Set(THEMEN_LISTE.filter((t) => !t.ohneA1).flatMap(themaAlleKarten).map((k) => k.id)));
// Wie viele Karten könntest du zu diesem Zeitpunkt abrufen? (Summe der Wahrscheinlichkeiten)
function wortschatzMessen(zeitpunkt = Date.now(), damals = false) {
  const f = damals ? abrufWDamals : abrufW, a1 = a1Ids(), zr = a1Richtungen();
  let itde = 0, deit = 0, inA1 = 0;
  for (const key in S.karten) {
    const [id, r] = key.split("|"); if (!KARTE_NACH_ID[id] || istAussortiert(id, r) || !richtungOk(KARTE_NACH_ID[id], r)) continue; // aussortierte: unten mit 100 % · lange Sätze nicht für sagen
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
    if (rr !== r || !k || !z.wdh || istAussortiert(id, rr) || !richtungOk(k, rr)) continue;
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
    <p class="leise">Geübt = jede Bewertung einer Karte (auch beim Hören, Diktat, im Kurs …). Neu = Karte bzw. Übungsart zum ersten Mal gelernt. Fehler bei ganz neuen Karten zählen nicht.</p>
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
const lueckenProzent = (id) => (LUECKEN[id] ? gStandSumme(LUECKEN[id].saetze.map((x) => "lk:" + id + ":" + x.s)).prozent : 0);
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
      { id: "g_ce", name: "c'è / ci sono", ziel: "es gibt", los: "cecisono", messen: () => gStandSumme(CE_CI_SONO.map((x) => "ce:" + x.s)).prozent },
      { id: "g_fragen", name: "Fragewörter", ziel: "chi, che cosa, dove, quando, come, perché …", los: "uebung/fragewoerter", messen: () => lueckenProzent("fragewoerter") },
      { id: "g_gespraech", name: "Frage & Antwort", ziel: "Fragen frei auf Italienisch beantworten", los: "gespraech", messen: () => poolProzent("dialog:", 20) }
    ] },
    ...KURSE().map((K) => ({ id: "kurs_" + K.id, sym: K.sym, name: K.titel, schritte: K.bausteine.map((B, i) => ({ id: `k_${K.id}_${B.id}`, name: `${i + 1}. ${B.name}`, ziel: K.titel, los: `kurs/${K.id}:${B.id}`, messen: () => kursStand(K, B).prozent })) })),
    { id: "themen", sym: "📚", name: "Themen (80 % der Karten kennengelernt)", schritte: THEMEN_LISTE.map((Th) => ({ id: "t_" + Th.id, name: Th.name, ziel: "alle Karten und 🧭 Thema üben", los: "thema/" + Th.id, messen: () => { const k = themaAlleKarten(Th); return pz(k.filter((x) => !istNeu(x.id, "it-de") || istAussortiert(x.id, "it-de")).length, k.length); } })) },
    { id: "wortschatz", sym: "📈", name: "Wortschatz & Sprechen", schritte: [
      { id: "w_300", name: "300 Wörter und Sätze verstehen", ziel: "danach: Hör-Dialoge", los: "dialoge", ab: 100, messen: () => pz(verstandenZahl(), 300),
        danach: { name: "Hör-Dialoge", ziel: "kurze Gespräche verstehen", los: "dialoge" } },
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
    <h3 class="start-gruppe">Hören &amp; sprechen</h3>
    <div class="kacheln">
      <button class="kachel" data-gehe="hoeren"><span class="sym">👁️</span><b>Hören</b><small>Hören, Diktat</small></button>
      <button class="kachel" data-gehe="dialoge"><span class="sym">🎧</span><b>Hör-Dialoge</b><small>Kurze Gespräche</small></button>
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
  const bitte = `Bitte erweitere die Kategorie „${g.name}“ (${g.id}) um 20 sinnvolle, hilfreiche Karten.`;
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
    kartenRunde(liste, { antwortArt: S.einstellungen.wdhArt || "beides", zurueck });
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
    <h2>Wortschatz</h2>${themenAuswahl(THEMEN, gew)}
    <h2>Phrasen</h2>${themenAuswahl(PHRASEN_GRUPPEN, gew)}
    <h2>Aussortiert</h2>
    <div class="liste"><button class="zeile" data-gehe="aussortiert"><span class="sym">🗃️</span><span class="mitte">Aussortierte Karten<small>${(() => { const n = aussortierteEintraege().length; return n ? n + (n === 1 ? " Karte" : " Karten") + ", die du nicht mehr lernen musst – antippen zum Ansehen oder Zurückholen" : "noch keine – aussortieren geht bei jeder Karte"; })()}</small></span><span class="pfeil">›</span></button></div>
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
function kartenRunde(liste, extra = {}) {
  sitzung = { liste, pos: 0, neuKeys: new Set(), aufgedeckt: false, eingabe: null, gesamt: liste.length, fertig: 0, ...extra };
  return extra.ersetzen ? ersetzeDurch("karte") : geheZu("karte");
}
// Hilfe „Auswählen“: die richtige Übersetzung plus drei falsche – je Karte und Position immer dieselben
function wahlOptionen(k) {
  const m = (sitzung.wahlMerk = sitzung.wahlMerk || {}), id = k.id + "#" + sitzung.pos;
  if (!m[id]) {
    const quelle = sitzung.wahlPool && sitzung.wahlPool.length > 3 ? sitzung.wahlPool : ALLE_WOERTER;
    const falsche = mischen([...new Set(quelle.filter((x) => x.de !== k.de).map((x) => x.de))]).slice(0, 3);
    m[id] = mischen([k.de, ...falsche]);
  }
  return m[id];
}
function karteZeigen() {
  if (!sitzung) return abgelaufen("karten");
  setzeKopf(sitzung.titel || "Karteikarten", sitzung.zurueck || "karten");
  if (sitzung.pos >= sitzung.liste.length) {
    if (sitzung.danach) { const d = sitzung.danach; sitzung = null; return d(); } // z. B. nach den Fehler-Karten die typischen Fehler
    // „Heute üben → Wiederholen“: gleich die nächsten fälligen Karten anbieten (baut einen Rückstand schneller ab)
    const naechste = sitzung.wdhRunde && wdhHeuteUebrig() ? heuteWiederholenListe().length : 0;
    const nochRunde = naechste ? `<button class="btn voll" id="nochRunde" style="min-height:56px;font-size:18px">🔁 Noch eine Runde (${naechste} Karten · insgesamt ${anzahlFaellig()} fällig)</button>` : "";
    zeige(`<div class="karte"><div class="wort">🎉 Geschafft!</div><p>Du hast ${sitzung.entdecken && sitzung.limit ? (sitzung.gezaehlt || 0) + " neue" : sitzung.gesamt} Karten ${sitzung.entdecken && sitzung.limit ? "kennengelernt" : "geübt"}.</p></div>${nochRunde}
      ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${sitzung.zurueck || "karten"}">Zurück</button><button class="btn zweit" data-heim="1">Startseite</button></div>`}`);
    sitzung = null;
    const nr = document.getElementById("nochRunde"); if (nr) nr.onclick = () => heuteStarten("wiederholen");
    return;
  }
  if (sitzung.rueck != null) return karteRueckblick();
  const { k, r } = sitzung.liste[sitzung.pos];
  if (sitzung.startPos !== sitzung.pos) { sitzung.startPos = sitzung.pos; sitzung.start = Date.now(); } // für „schnell gewusst“ → Leicht
  const itDe = r === "it-de" || r === "it-de-h"; // 🎧 hören zeigt wie 👁️ vorne Italienisch – aber erst nur zum Anhören
  // 🙈 Nur hören: bei 👁️ lesen den italienischen Satz erst nur vorlesen – Text auf Wunsch einblenden
  const hoerVerdeckt = r === "it-de-h" && !sitzung.aufgedeckt;
  const vorne = itDe ? k.it : k.de, hinten = itDe ? k.de : k.it;
  const key = schluessel(k.id, r);
  const neu = sitzung.neuKeys.has(key) && istNeu(k.id, r);
  // ✍️ schreiben = eintippen · 🗣️ sprechen = Mikrofon (oder aufdecken) · 👁️ lesen = aufdecken (Mikro: nachsprechen)
  const schreib = r === "de-it-s";
  const diktat = sitzung.hilfe === "diktat" && r === "it-de-h"; // Diktat = 🎧-Karte, bei der man das Gehörte eintippt
  const tippen = (schreib && !sitzung.frei && !sitzung.entdecken) || diktat;
  const wahl = sitzung.hilfe === "wahl" && itDe && !sitzung.entdecken; // Hilfe: Übersetzung auswählen statt aufdecken
  const mikro = SR && !sitzung.entdecken && r === "de-it"; // Mikrofon nur, wenn Italienisch gesprochen wird (🗣️ sprechen)
  const ein = sitzung.eingabe;
  // nach einer falschen Antwort: statt „Deine Antwort“ + Lösung die Lösung mit markierten Fehlern zeigen
  const markiert = !!(ein && ein.eingabe && (!itDe || diktat) && !["richtig", "akzent"].includes(ein.stufe));
  // richtig und schnell (unter ~2,5 s + Zeit fürs Tippen) → Vorschlag „Leicht“
  const vorschlag = ein ? (ein.stufe === "richtig" && ein.dauer && ein.dauer < 2500 + 250 * k.it.length ? 3 : VORSCHLAG[ein.stufe]) : -1;
  const knopf = (n, cls, name) => ({ n, cls: cls + (n === vorschlag ? " vorschlag" : ""), name, klein: abstandText(zustand(k.id, r), n) });
  const frage = diktat ? "🎧 Diktat – schreib auf, was du hörst" : r === "it-de-h" ? "🎧 Was hörst du – was heißt das?" : itDe ? "👁️ Was heißt das?" : r === "de-it-s" ? "✍️ Wie schreibt man das auf Italienisch?" : "🗣️ Wie sagt man das auf Italienisch?";
  const haupt = hoerVerdeckt
    ? `<div class="uk-haupt" style="font-size:22px;color:var(--grau)">🎧 Hör zu …</div><div class="uk-ton">${lautBtn(k.it)}${langsamBtn(k.it)}</div>${diktat ? "" : `<button class="btn zweit" data-uk="text">👁️ Text einblenden</button>`}`
    : diktat ? `<div class="uk-haupt">${esc(k.de)}</div><div class="uk-ton">${lautBtn(k.it)}</div>`
    : `<div class="uk-haupt">${esc(vorne)}</div>${itDe ? `<div class="uk-ton">${lautBtn(k.it)}</div>` : ""}`;
  const hilfe = !sitzung.aufgedeckt && !tippen ? `<p class="leise">Überlege die Antwort, dann tippe auf „Aufdecken“${mikro ? " – oder sprich sie mit 🎤" : ""}.</p>` : "";
  const art = ein ? (ein.stufe === "falsch" ? "schlecht" : ein.stufe === "richtig" || ein.stufe === "akzent" ? "gut" : "info") : null;
  const sicherKnopf = sitzung.aufgedeckt && (!ein || ein.stufe !== "falsch") ? `<button class="btn zweit b-sicher" data-n="4" title="Für Karten, die du schon lange sicher kannst">☐ Sitzt<small>kommt in ${Math.round(naechsterAbstand(zustand(k.id, r), 4) / 30)} Monaten</small></button>` : "";
  zeige(uebungsKarte({
    fortschritt: sitzung.entdecken && sitzung.limit ? [Math.min((sitzung.gezaehlt || 0) + 1, sitzung.limit), sitzung.limit] : [Math.min(sitzung.fertig + 1, sitzung.gesamt), sitzung.gesamt],
    inhalt: `<div class="uk-kopf">${neu ? "✨ Neu · " : ""}${frage}</div>${lernstandHtml(k.id, r)}${haupt}${hilfe}`,
    geloest: !!sitzung.aufgedeckt,
    loesung: markiert ? antwortMarkiertHtml(ein.ziel || k.it, String(ein.eingabe).replace(/^🎤 /, "")) : diktat ? `${esc(k.it)} ${lautBtn(k.it)}` : `${esc(hinten)}${itDe ? "" : lautBtn(k.it)}`,
    nach: hinweisHtml(k).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""), // der Frage-Knopf steht schon in der Aktionsleiste
    meldung: ein && sitzung.aufgedeckt ? { art, ok: art === "gut", text: esc(ein.text), extra: ein.eingabe && !markiert ? `<div class="leise" style="text-align:center">Deine Antwort: <b>${esc(ein.eingabe)}</b></div>` : "" } : null,
    antwort: !sitzung.aufgedeckt
      ? (wahl ? { art: "wahl", optionen: wahlOptionen(k), richtig: k.de, gewaehlt: null } : tippen ? { art: "tippen", wert: "", zeilen: k.it.split(/\s+/).length > 3 ? 2 : 1, platzhalter: diktat ? "Was hörst du? Italienisch eintippen …" : "Italienisch eintippen …" } : { art: "aufdecken", mikro: mikro ? (itDe ? "🎤 Nachsprechen" : "🎤 Antwort sprechen") : null, mikroHaupt: r === "de-it", feld: !!mikro && !itDe })
      : sitzung.entdecken
        ? { art: "bewerten", reihe: true, knoepfe: [{ attr: "data-ent", wert: "kannte", cls: "btn zweit", name: "👍 Kannte ich schon" }, { attr: "data-ent", wert: "neu", cls: "btn", name: "✨ Neu für mich" }], fuss: "Beim ersten Mal zählt nichts als Fehler – „Neu für mich“ kommt bald zum Wiederholen." }
        : { art: "bewerten", knoepfe: [knopf(0, "b-nochmal", "✗ Nicht gewusst"), knopf(1, "b-schwer", "Schwer"), knopf(2, "b-gut", "Gut"), knopf(3, "b-leicht", "Leicht")], fuss: ein ? "Der umrandete Knopf ist der Vorschlag der App – du kannst auch anders bewerten." : null },
    aktionen: { id: k.id, r: sitzung.entdecken ? undefined : r, sicher: sicherKnopf, nochmal: "kNochmal", pruefen: ein && ein.eingabe ? ein.eingabe : null, pruefenAus: r === "it-de-h", fehlerKey: ein && ein.fehlerKey },
    nichtGewusst: true,
    nav: { zurueck: (sitzung.verlauf || []).length > 0, weiter: "Überspringen ›", primaer: false }
  }));
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  // Zurück = die zuletzt bewerteten Karten noch einmal ansehen · Überspringen = diese Karte ans Ende der Runde
  q("zurueck").onclick = () => { sitzung.rueck = sitzung.verlauf.length - 1; karteZeigen(); };
  q("navweiter").onclick = () => {
    if (sitzung.pos >= sitzung.liste.length - 1) return toast("Das ist die letzte Karte.", 2000);
    sitzung.liste.push(sitzung.liste.splice(sitzung.pos, 1)[0]);
    sitzung.aufgedeckt = false; sitzung.eingabe = null; karteZeigen();
  };
  // 🤷 Weiß nicht: noch zugedeckt → Lösung zeigen (als falsch) · schon aufgedeckt → wie „Nicht gewusst“ bzw. „Neu für mich“
  q("nichtgewusst").onclick = () => {
    if (!sitzung.aufgedeckt) { sitzung.eingabe = { stufe: "falsch", text: "Kein Problem – so heißt es:", eingabe: "" }; sitzung.aufgedeckt = true; return karteZeigen(); }
    const b = $app.querySelector(sitzung.entdecken ? '[data-ent="neu"]' : '[data-n="0"]'); if (b) b.click();
  };
  if (!sitzung.aufgedeckt && itDe && (S.einstellungen.automatischVorlesen || hoerVerdeckt) && sitzung.vorgelesenPos !== sitzung.pos) { sitzung.vorgelesenPos = sitzung.pos; sprich(k.it); }
  // Text eingeblendet → zählt nicht als 🎧 hören, sondern als 👁️ lesen
  const kt = q("text"); if (kt) kt.onclick = () => { sitzung.liste[sitzung.pos] = { k, r: "it-de" }; toast("👁️ Mit Text zählt diese Karte für 👁️ lesen.", 2500); ohneSprung(karteZeigen); };
  if (sitzung.aufgedeckt && !itDe && S.einstellungen.automatischVorlesen) sprich(k.it);
  const auf = q("aufdecken");
  if (auf) auf.onclick = () => { sitzung.aufgedeckt = true; karteZeigen(); };
  // Auswählen als Hilfe: die App prüft und schlägt die Bewertung vor – die Stufe wählst du wie immer selbst
  $app.querySelectorAll('[data-uk="option"]').forEach((b) => (b.onclick = () => {
    const gewaehlt = b.dataset.o, ok = gewaehlt === k.de;
    sitzung.eingabe = { stufe: ok ? "richtig" : "falsch", text: ok ? "✅ Richtig!" : "❌ Leider falsch.", eingabe: gewaehlt, dauer: Date.now() - (sitzung.start || Date.now()) };
    if (!ok) sitzung.eingabe.fehlerKey = fehlerLoggen({ q: r === "it-de-h" ? "hoeren" : "auswahl", id: k.id, r, ziel: `${k.it} = ${k.de}`, ein: gewaehlt });
    sitzung.aufgedeckt = true; karteZeigen();
  }));
  // Nochmal: dieselbe Karte noch einmal beantworten (bewertet wird erst mit den Knöpfen darunter); gesprochen → gleich wieder zuhören
  const kn = document.getElementById("kNochmal");
  if (kn) kn.onclick = () => { const gespr = !!(ein && String(ein.eingabe || "").startsWith("🎤")); sitzung.aufgedeckt = false; sitzung.eingabe = null; sitzung.start = Date.now(); karteZeigen(); const m = gespr && q("mikro"); if (m) m.click(); };
  const feld = q("feld");
  if (feld) {
    const pruefen = () => {
      sitzung.eingabe = { ...pruefeEingabe(feld.value, k), eingabe: feld.value.trim(), dauer: Date.now() - (sitzung.start || Date.now()) };
      if (!["richtig", "akzent"].includes(sitzung.eingabe.stufe)) { fehlerAusText(k.it, feld.value); sitzung.eingabe.fehlerKey = fehlerLoggen({ q: "karte", id: k.id, r, ziel: k.it, ein: feld.value }); } // typische Verwechslung merken + wörtlich protokollieren
      sitzung.aufgedeckt = true; karteZeigen();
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
        sitzung.eingabe = { ...b.r, eingabe: "🎤 " + b.t, dauer: Date.now() - (sitzung.start || Date.now()) };
        if (!["richtig", "akzent"].includes(b.r.stufe)) { fehlerAusText(k.it, b.t, true); sitzung.eingabe.fehlerKey = fehlerLoggen({ q: "karte", id: k.id, r, ziel: k.it, ein: b.t, gespr: true }); } // typische Verwechslung merken
        sitzung.aufgedeckt = true; karteZeigen();
      }
    };
    mikrofonVerdrahten(mo);
    if (kFeld) {
      const kPruefen = () => { if (kFeld.value.trim()) mo.ergebnis([kFeld.value]); };
      q("pruefen").onclick = kPruefen;
      kFeld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); kPruefen(); } };
    }
  }
  // „Neues entdecken“: Kannte ich schon → wie „Gut“ · Neu für mich → kommt bald zum Wiederholen, ohne als Fehler zu zählen
  const vorher = () => (S.karten[key] ? JSON.parse(JSON.stringify(S.karten[key])) : null);
  const vorherAlle = () => Object.fromEntries(RICHTUNGEN.map((rr) => [schluessel(k.id, rr), S.karten[schluessel(k.id, rr)] ? JSON.stringify(S.karten[schluessel(k.id, rr)]) : null]));
  $app.querySelectorAll("[data-ent]").forEach((b) => (b.onclick = () => {
    const v = vorher(), vAlle = vorherAlle(), kannte = b.dataset.ent === "kannte";
    karteEntdecken(k, r, kannte); // gilt für die ganze Karte – zählt als EINE neue Karte des Tages
    sitzung.gezaehlt = (sitzung.gezaehlt || 0) + 1;
    (sitzung.verlauf = sitzung.verlauf || []).push({ k, r, n: kannte ? 2 : 0, eingabe: null, vorher: v, vorherAlle: vAlle, entdeckt: true, gezaehlt: true });
    sitzung.fertig++; sitzung.pos++; sitzung.aufgedeckt = false; sitzung.eingabe = null; speichern();
    if (sitzung.limit && sitzung.gezaehlt >= sitzung.limit) sitzung.pos = sitzung.liste.length; // Tagesziel erreicht
    karteZeigen();
  }));
  $app.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => {
    const n = +b.dataset.n, v = vorher();
    if (sitzung.entdecken && n === 4) { // ✓ Sitzt im „Neues entdecken“: ganze Karte, alle Richtungen – zählt nicht zu den neuen Karten des Tages
      const vAlle = vorherAlle(); karteGanzSicher(k);
      (sitzung.verlauf = sitzung.verlauf || []).push({ k, r, n: 4, eingabe: null, vorher: v, vorherAlle: vAlle, entdeckt: true, gezaehlt: false });
      toast("✓ Sitzt – die ganze Karte kommt erst in einem halben Jahr wieder.");
      sitzung.fertig++; sitzung.pos++; sitzung.aufgedeckt = false; sitzung.eingabe = null; speichern(); return karteZeigen();
    }
    const z0 = zustand(k.id, r), nochNichtFaellig = sitzung.trotzdem && z0 && z0.faellig > Date.now();
    if (nochNichtFaellig && n !== 4) { rueckmeldung(k.id, r, n > 0); geuebt(); }
    else if (!sitzung.frei || n === 4) {
      // "Kann ich sicher" bei einer neuen Karte verbraucht keinen Platz bei den neuen Karten des Tages
      if (n !== 4 && sitzung.neuKeys.has(key) && istNeu(k.id, r)) { neueHeuteUebrig(); S.neueHeute.anzahl++; }
      bewerte(k.id, r, n);
      if (n === 4) toast("✓ Sitzt – kommt erst in einem halben Jahr wieder.");
    } else geuebt();
    (sitzung.verlauf = sitzung.verlauf || []).push({ k, r, n, eingabe: sitzung.eingabe && sitzung.eingabe.eingabe, fehlerKey: sitzung.eingabe && sitzung.eingabe.fehlerKey, vorher: v });
    if (n === 0) sitzung.liste.push({ k, r }); else sitzung.fertig++;
    sitzung.pos++; sitzung.aufgedeckt = false; sitzung.eingabe = null; karteZeigen();
  }));
}

// Schon bewertete Karte noch einmal ansehen (nur anschauen – die Bewertung bleibt, wie sie war)
function karteRueckblick() {
  const i = sitzung.rueck, eintrag = sitzung.verlauf[i], { k, r, n, eingabe } = eintrag, itDe = r === "it-de" || r === "it-de-h";
  const namen = ["✗ Nicht gewusst", "Schwer", "Gut", "Leicht", "✓ Sitzt"];
  const fort = [Math.min(sitzung.fertig + 1, sitzung.gesamt), sitzung.gesamt];
  const nav = { zurueck: i > 0, weiter: "Weiter ›", primaer: true };
  const haupt = `<div class="uk-haupt">${esc(itDe ? k.it : k.de)}</div>${itDe ? `<div class="uk-ton">${lautBtn(k.it)}</div>` : ""}`;
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  const gehe = (rueck) => { sitzung.rueckUebung = null; sitzung.rueck = rueck; karteZeigen(); };
  const verdrahten = () => {
    q("zurueck").onclick = () => gehe(i - 1);
    q("navweiter").onclick = () => gehe(i + 1 < sitzung.verlauf.length ? i + 1 : null);
  };
  if (sitzung.rueckUebung === i) { // 🔁 Nochmal: Karte wieder zudecken und selbst prüfen – zählt nicht
    zeige(uebungsKarte({ fortschritt: fort, inhalt: `<div class="uk-kopf">🔁 Nochmal – zählt nicht</div>${haupt}`, antwort: { art: "aufdecken" }, aktionen: { id: k.id, r, pruefenAus: true }, nichtGewusst: true, nichtGewusstAus: true, nav }));
    verdrahten();
    q("aufdecken").onclick = () => { sitzung.rueckUebung = null; karteZeigen(); };
    return;
  }
  if (eintrag.aussortiert) { // 🗃️ aussortiert: ansehen, aber nicht mehr bewerten
    zeige(uebungsKarte({
      fortschritt: fort,
      inhalt: `<div class="uk-kopf">Rückblick · 🗃️ aussortiert</div>${haupt}`,
      geloest: true, loesung: `${esc(itDe ? k.de : k.it)}${lautBtn(k.it)}`,
      nach: hinweisHtml(k).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""),
      meldung: { art: "info", ok: false, text: "🗃️ Diese Karte hast du aussortiert – sie kommt nicht mehr dran. Hier siehst du sie noch einmal." },
      aktionen: { id: k.id, r, pruefenAus: true },
      nichtGewusst: true, nichtGewusstAus: true,
      nav
    }));
    verdrahten();
    return;
  }
  const knopf = (m, cls, name) => ({ attr: "data-neu", wert: m, cls: cls + (m === n ? " vorschlag" : ""), name });
  zeige(uebungsKarte({
    fortschritt: fort,
    inhalt: `<div class="uk-kopf">Rückblick · bewertet mit <b>${namen[n]}</b></div>${haupt}`,
    geloest: true,
    loesung: `${esc(itDe ? k.de : k.it)}${lautBtn(k.it)}`,
    nach: hinweisHtml(k).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""),
    meldung: eingabe ? { art: "info", ok: false, text: `Deine Antwort: <b>${esc(eingabe)}</b>` } : null,
    antwort: { art: "bewerten", titel: "Anders bewerten (ersetzt die erste Bewertung):", knoepfe: [knopf(0, "b-nochmal", "✗ Nicht gewusst"), knopf(1, "b-schwer", "Schwer"), knopf(2, "b-gut", "Gut"), knopf(3, "b-leicht", "Leicht")] },
    aktionen: { id: k.id, r, fehlerKey: eintrag.fehlerKey, sicher: `<button class="btn zweit b-sicher${n === 4 ? " vorschlag" : ""}" data-neu="4">${n === 4 ? "✓" : "☐"} Sitzt</button>`, nochmal: "kRNochmal", pruefen: eingabe || null, pruefenAus: r === "it-de-h" },
    nichtGewusst: true,
    nav
  }));
  verdrahten();
  const krn = document.getElementById("kRNochmal"); if (krn) krn.onclick = () => { sitzung.rueckUebung = i; karteZeigen(); };
  // 🤷 Weiß nicht = „Nicht gewusst“ bewerten
  q("nichtgewusst").onclick = () => { if (n === 0) return toast("Schon als „Nicht gewusst“ bewertet.", 2500); const b = $app.querySelector('[data-neu="0"]'); if (b) b.click(); };
  // Neu bewerten: Stand von vor der ersten Bewertung wiederherstellen, dann neu bewerten
  $app.querySelectorAll("[data-neu]").forEach((b) => (b.onclick = () => {
    const m = +b.dataset.neu; if (m === n) return;
    const key = schluessel(k.id, r);
    if (eintrag.vorherAlle) { // „Neues entdecken“: alle Richtungen der Karte zurücksetzen und die Antwort neu anwenden
      Object.entries(eintrag.vorherAlle).forEach(([kk, vv]) => { if (vv) S.karten[kk] = JSON.parse(vv); else delete S.karten[kk]; });
      const zaehlen = !eintrag.gezaehlt; eintrag.gezaehlt = true; if (zaehlen) sitzung.gezaehlt = (sitzung.gezaehlt || 0) + 1;
      karteEntdecken(k, r, m > 0, m, zaehlen); eintrag.n = m; speichern();
      toast(`Neu bewertet: ${namen[m]}`, 2000); return karteZeigen();
    }
    if (eintrag.vorher) S.karten[key] = JSON.parse(JSON.stringify(eintrag.vorher)); else delete S.karten[key];
    bewerte(k.id, r, m);
    // „Nicht gewusst“ kommt in dieser Runde nochmal dran – beim Umbewerten entsprechend anpassen
    if (n === 0 && m !== 0) { const j = sitzung.liste.findIndex((x, idx) => idx >= sitzung.pos && x.k.id === k.id && x.r === r); if (j >= 0) sitzung.liste.splice(j, 1); sitzung.fertig++; }
    if (n !== 0 && m === 0) { sitzung.liste.push({ k, r }); sitzung.fertig = Math.max(0, sitzung.fertig - 1); }
    eintrag.n = m; speichern();
    toast(`Neu bewertet: ${namen[m]}`, 2000);
    karteZeigen();
  }));
}

// ---------- Grammatik ----------
// Grammatik-Lückensätze nach Thema gruppiert (statt einer langen Liste)
const GRAMMATIK_GRUPPEN = [
  ["📍 Präpositionen", ["praep_ort", "praep_laden", "praep_dida", "praep", "praep_artikel", "praep_zeit", "ortsangaben", "praep_verben", "praep_mix", "praep_conper", "praep_trafra", "praep_a_fest"], "praep"],
  ["🔨 fare, avere, essere, stare", ["fare_formen", "fare_statt", "fare_ueblich", "fare_wetter", "fare_abgrenzung", "fare_mix"], "fare"],
  ["👤 Fürwörter und Besitz", ["besitz", "pronomen", "possessiv", "possessiv2", "reflexiv", "questo"]],
  ["🔤 Verben und Zeiten", ["piacere", "infinitiv", "vergangenheit", "aufforderung", "male"]],
  ["🏷️ Artikel, Mehrzahl, Endungen", ["unbestimmt", "mehrzahl", "adjektiv"]],
  ["💬 Alltag", ["fragewoerter", "uhrzeit", "wetter", "haeufigkeit"]]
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
function kursKarte(K, it) { // Karte zu einem italienischen Text – zuerst aus der Kartengruppe des Kurses
  if (!kursCache[K.id]) {
    const c = (kursCache[K.id] = {});
    (GRUPPE_NACH_ID[K.gruppe] ? GRUPPE_NACH_ID[K.gruppe].eintraege : []).forEach((k) => { c[k.it] = k; });
    ALLE_KARTEN.forEach((k) => { if (!c[k.it]) c[k.it] = k; });
  }
  return kursCache[K.id][it] || null;
}
function kursTeile(K, B) {
  // eine Eintragung = ganze Satz-Gruppe (Kennung) oder { set, nr: [Nummern] } = nur diese Sätze der Gruppe
  const saetze = B.saetze.flatMap((e) => {
    const set = typeof e === "string" ? e : e.set; if (!LUECKEN[set]) return [];
    return LUECKEN[set].saetze.map((x, i) => ({ set, x, i, key: "lk:" + set + ":" + x.s })).filter((y) => typeof e === "string" || e.nr.includes(y.i));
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
  let n = auto;
  if (K.id === "praep") { // Freischaltungen aus Version 146/147
    const alt = S.grammatik["praepkurs:frei"], v146 = ((S.lektionen || {}).praepkurs || { schritte: [] }).schritte.map((x) => +String(x).replace("frei:", "") || 0);
    n = alt ? (auto > (alt.auto || 0) ? Math.max(auto, alt.frei) : alt.frei) : Math.max(auto, ...v146);
  }
  return new Set(B.slice(0, Math.max(1, n)).map((b) => b.id));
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
  const arten = ["sagen", "schreiben", "diktat", "hoeren", "lesen"];
  const artRichtung = (k, art) => (art === "sagen" ? "de-it" : art === "schreiben" ? "de-it-s" : art === "lesen" ? "it-de" : hoerRichtung(k, "it-de"));
  const artMoeglich = (k, art) => (art === "sagen" || art === "schreiben" ? !langerSatz(k) && richtungOk(k, artRichtung(k, art)) : true);
  const artenFuer = (k) => { const m = arten.filter((a) => artMoeglich(k, a)), f = m.filter((a) => gewicht(k.id, artRichtung(k, a)) > 0); return f.length ? f : m; };
  const kWeight = (x) => Math.max(0, ...arten.filter((a) => artMoeglich(x.k, a)).map((a) => gewicht(x.k.id, artRichtung(x.k, a)))) * x.f;
  const faelligeArten = (k) => arten.filter((a) => artMoeglich(k, a)).filter((a) => { const rr = artRichtung(k, a), z = zustand(k.id, rr); return z && z.faellig <= Date.now() && !istAussortiert(k.id, rr); });
  const faelligOderNeu = karten.filter((x) => istNeu(x.k.id, "it-de") ? kWeight(x) > 0 : faelligeArten(x.k).length > 0); // wie „Heute üben“: Fälliges und Neues
  const kOffen = faelligOderNeu.length ? faelligOderNeu : karten.filter((x) => kWeight(x) > 0), kPoolK = kOffen.length ? kOffen : karten.filter((x) => !istAussortiert(x.k.id));
  const gezogeneK = gewichtetZiehen(kPoolK.length ? kPoolK : karten, kWeight, Math.min(kPoolK.length || karten.length, n - aufgaben.length));
  // neue Wendungen erst kennenlernen (lesen/hören), bekannte in allen Übungsarten
  gezogeneK.forEach((x, i) => {
    const k = x.k;
    // immer das verwechselbare Wort abfragen (Präposition, Verb …), nicht nur die Bedeutung
    if (istNeu(k.id, "it-de")) return aufgaben.push(kursWahlAufgabe(K, k, kPool, i % 2 === 1));
    const fa = faelligeArten(k), moegl = fa.length ? fa : artenFuer(k), art = moegl[i % moegl.length] || "lesen";
    if ((art === "sagen" || art === "schreiben") && langerSatz(k)) return aufgaben.push(kursWahlAufgabe(K, k, kPool, false));
    aufgaben.push(art === "sagen" ? (SR ? kursDeItAufgabe(k, true) : kursDeItAufgabe(k, false)) : art === "schreiben" ? kursDeItAufgabe(k, false)
      : art === "diktat" ? diktatAufgabe(k) : art === "hoeren" ? kursWahlAufgabe(K, k, kPool, true) : kursWahlAufgabe(K, k, kPool, false));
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
  return RICHTUNGEN.filter((r) => richtungOk(k, r)).map((r) => { const z = zustand(k.id, r); return z ? `${RICHTUNG_SYM[r]} ${istAussortiert(k.id, r) ? "🗃️" : STUFEN_NAMEN[stufeVon(z)]}` : ""; }).filter(Boolean).join(" · ") || "✨ neu";
}
// Wendungen eines Bausteins: erst die Liste mit Stand (Häkchen „sitzt“), oben die Knöpfe zum Kennenlernen und Üben
function kursWendungenSeite(arg) {
  const [kid, bid] = String(arg || "").split(":"), K = kursNach(kid), B = K && K.bausteine.find((b) => b.id === bid);
  if (!B) return geheZu("grammatik");
  const ziel = "kurs/" + K.id + ":" + B.id, { karten } = kursTeile(K, B);
  const neu = karten.filter((k) => istNeu(k.id, "it-de") && !istAussortiert(k.id));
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
    <p>${K.intro} <b>${alle} Bausteine</b> in fester Reihenfolge. Jede Übung mischt Lückensätze, kurze Wendungen, Hören, Diktat, Sprechen und Schreiben. Was du falsch hast, kommt öfter dran.</p>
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
  const neu = karten.filter((k) => istNeu(k.id, "it-de") && !istAussortiert(k.id));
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
      <button class="zeile" data-gehe="verbsatz"><span class="sym">✍️</span><span class="mitte">Verben im Satz (eintippen)<small>Die Verbform selbst schreiben – wirkt am stärksten${hinweis(gFaellig("vsatz:"))}</small>${kursBalken(gStandSumme(VERB_SAETZE.map((x) => "vsatz:" + x.s)).prozent)}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="tabellen"><span class="sym">📋</span><span class="mitte">Verbtabellen nachschlagen<small>Alle Formen zum Anhören</small></span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="artikel"><span class="sym">🏷️</span><span class="mitte">Artikel üben<small>il, lo, la, l', i, gli, le${hinweis(fa)}</small>${kursBalken(poolProzent("art:", 30))}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="satzliste"><span class="sym">🧩</span><span class="mitte">Satzbau<small>Wörter in die richtige Reihenfolge bringen${hinweis(fs)}</small>${kursBalken(gStandSumme(SAETZE_LISTE.map((x) => "satz:" + x.it)).prozent)}</span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="cecisono"><span class="sym">📍</span><span class="mitte">c'è / ci sono<small>„es gibt“ – Einzahl oder Mehrzahl?${hinweis(gFaellig("ce:"))}</small>${kursBalken(gStandSumme(CE_CI_SONO.map((x) => "ce:" + x.s)).prozent)}</span><span class="pfeil">›</span></button>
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
    beiAntwort: (ok) => gBewerte("ce:" + x.s, ok), sicher: () => gSicher("ce:" + x.s), gKey: "ce:" + x.s
  };
}
// Übung "Verben im Satz": Verbform selbst eintippen
function vsatzAufgabe(x) {
  const v = ALLE_VERBEN.find((y) => y.inf === x.inf), richtig = konjugiere(v)[x.p], key = "vsatz:" + x.s;
  const ganz = x.s.replace("___", richtig);
  return {
    frage: `<div class="leise">${esc(x.de)}</div><div class="gross" style="font-size:24px">${esc(x.s).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div><div class="leise">Verb: <b>${esc(x.inf)}</b> (${esc(v.de)})</div>`,
    tippen: true, richtig, sprechen: ganz, erklaerung: ganz,
    beiAntwort: (ok) => gBewerte(key, ok), nichtGewusst: () => gBewerte(key, false), sicher: () => gSicher(key), gKey: key
  };
}
// Satzbau, Verben im Satz, c'è / ci sono: erst die Liste der Sätze mit Stand, oben der Knopf zum Üben
function satzListeSeite(titel, knopf, zeilen, keys, los, schalter) {
  setzeKopf(titel, "grammatik");
  const st = gStandSumme(keys);
  zeige(`
    <button class="btn voll" id="slUeben" style="min-height:60px;font-size:19px">${knopf}</button>
    <p class="leise" style="margin-top:4px">Fälliges und Fehler kommen zuerst dran.</p>
    ${schalter ? nurAuswaehlenSchalter() : ""}
    <div class="fortschritt"><span>${gStandText(st, "Sätze")}</span>${kursBalken(st.prozent)}</div>
    <div class="liste">${zeilen.map((z, i) => gZeile(keys[i], z.it, z.de ? esc(z.de) : "")).join("")}</div>`);
  document.getElementById("slUeben").onclick = los;
}
const satzbauListe = () => satzListeSeite("🧩 Satzbau", "▶ Satzbau üben", SAETZE_LISTE.map((x) => ({ it: esc(x.it), de: x.de })), SAETZE_LISTE.map((x) => "satz:" + x.it), () => { satz = null; geheZu("satzbau"); });
const vsatzListe = () => satzListeSeite("✍️ Verben im Satz", "▶ 10 Sätze üben", VERB_SAETZE.map((x) => { const v = ALLE_VERBEN.find((y) => y.inf === x.inf); return { it: lueckeFett(x.s, v ? konjugiere(v)[x.p] : "…") + ` <span class="leise">(${esc(x.inf)})</span>`, de: x.de }; }), VERB_SAETZE.map((x) => "vsatz:" + x.s), vsatzStart);
const ceListe = () => satzListeSeite("📍 c'è / ci sono", "▶ 10 Sätze üben", CE_CI_SONO.map((x) => ({ it: lueckeFett(x.s, x.a), de: x.de })), CE_CI_SONO.map((x) => "ce:" + x.s), ceStart, true);
function vsatzStart() {
  const aufgaben = gZiehen(VERB_SAETZE, (x) => "vsatz:" + x.s, 10).map(vsatzAufgabe);
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "verbsatz", titel: "Verben im Satz", nochmal: "verbsatz" });
}
function ceStart() {
  const aufgaben = gZiehen(CE_CI_SONO, (x) => "ce:" + x.s, 10).map((x) => gStufe(ceAufgabe(x), "ce:" + x.s, "satz"));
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
// ---------- Übersichtslisten: erst die Liste mit Stand, oben der Knopf zum Üben ----------
// Stand einer Grammatik-Aufgabe/Frage (S.grammatik[key]): sitzt = kommt erst in 7 Tagen oder später wieder
function gStand(key) {
  const g = S.grammatik[key];
  if (ausAn(key)) return { art: "aus", text: "🗃️ aussortiert" };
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
    Object.entries(window.LUECKEN || {}).forEach(([id, set]) => (set.saetze || []).forEach((x) => { try { satzDe.set("lk:" + id + ":" + x.s, lueckeFuellen(x.s, x.a)); } catch (e) {} }));
    (window.CE_CI_SONO || []).forEach((x) => { try { satzDe.set("ce:" + x.s, lueckeFuellen(x.s, x.a)); } catch (e) {} });
  }
  const text = satzDe.get(key) || (String(key).startsWith("satz:") ? String(key).slice(5) : null);
  if (!text) return false;
  const k = kartenText.get(text.toLowerCase().trim());
  return !!k && !RICHTUNGEN.some((r) => zustand(k.id, r));
}
function gNurOffen(liste, keyFn) {
  const gesehen = liste.filter((x) => !ungesehen(keyFn(x))), basis = gesehen.length ? gesehen : liste; // nie leer
  // wie bei den Karten: erst das Fällige und Neue; nur wenn es das nicht gibt, kommen junge Aufgaben nach Gewicht dran
  const fn = basis.filter((x) => { const g = S.grammatik[keyFn(x)]; return gGewicht(keyFn(x)) > 0 && (!g || g.faellig <= Date.now()); });
  const o = fn.length ? fn : basis.filter((x) => gGewicht(keyFn(x)) > 0);
  return o.length ? o : basis.filter((x) => !ausAn(keyFn(x)));
}

const gZiehen = (liste, keyFn, n, faktor) => gewichtetZiehen(gNurOffen(liste, keyFn), (x) => gGewicht(keyFn(x)) * (faktor ? faktor(x) : 1) || 0.3, n);
// ✓ sitzt (Häkchen): an = „kann ich“ (120 Tage, beim nächsten Mal 1 Jahr) · aus = gleich wieder normal üben
// „sitzt“ und „aussortiert“ schließen sich aus: Häkchen setzen holt Aussortiertes zurück (und umgekehrt)
const gSitztEcht = (k) => !ausAn(k) && gStand(k).art === "sitzt";
function gSitztUmschalten(keys) {
  const an = keys.every(gSitztEcht);
  keys.forEach((k) => {
    if (an) { const g = S.grammatik[k]; if (g) { g.intervall = 0; g.faellig = Date.now(); g.zuletzt = Date.now(); } return; }
    if (ausAn(k)) { S.aussortiert[k] = { aus: false, zuletzt: Date.now() }; }
    if (!gSitztEcht(k)) gSicher(k);
  });
  speichern(); toast(an ? "Haken weg – wird wieder normal geübt." : "✓ Sitzt – kommt erst in 120 Tagen zur Kontrolle wieder.", 2800);
}
// 🗃️ Aussortieren: kommt nie wieder (nochmal antippen = wieder aufnehmen)
function gAusUmschalten(keys) {
  const aus = !keys.every(ausAn);
  S.aussortiert = S.aussortiert || {};
  keys.forEach((k) => (S.aussortiert[k] = { aus, zuletzt: Date.now() }));
  speichern(); toast(aus ? "🗃️ Aussortiert – kommt nicht mehr dran. Nochmal 🗃️ antippen = wieder aufnehmen." : "Wieder aufgenommen.", 3000);
}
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
  if (istAussortiert(id)) S.aussortiert[id] = { aus: false, zuletzt: Date.now() }; // Häkchen holt eine aussortierte Karte zurück
  const an = !karteSitzt(k);
  karteRichtungen(k).forEach((r) => richtungSicherSetzen(id, r, an));
  speichern(); toast(an ? "✓ Sitzt – kommt erst in einem halben Jahr wieder." : "Haken weg – die Karte wird wieder normal geübt.", 2800);
}
// Lückensatz mit fett eingesetzter Lösung (jede Lücke an ihrer Stelle)
function lueckeFett(s, a) { const teile = String(a).split(" … "); let i = 0; return String(s).split("___").map((t) => esc(t)).reduce((aus, t, j) => (j ? aus + "<b>" + esc(teile[Math.min(i++, teile.length - 1)]) + "</b>" + t : t), ""); }
// Lückensätze einer Übung (uebung/<Satz-Set>)
function lueckenSeite(setId) {
  const set = LUECKEN[setId]; if (!set) return geheZu("grammatik");
  setzeKopf("🧷 " + set.titel, "grammatik");
  const keys = set.saetze.map((x) => "lk:" + setId + ":" + x.s), st = gStandSumme(keys);
  zeige(`
    <button class="btn voll" id="lkUeben" style="min-height:60px;font-size:19px">▶ 10 Lückensätze üben</button>
    <p class="leise" style="margin-top:4px">Fälliges und Fehler kommen zuerst dran.</p>
    ${nurAuswaehlenSchalter()}
    <div class="fortschritt"><span>${gStandText(st, "Sätze")}</span>${kursBalken(st.prozent)}</div>
    <div class="liste">${set.saetze.map((x, i) => gZeile(keys[i], lueckeFett(x.s, x.a), x.de ? esc(x.de) : "")).join("")}</div>`);
  document.getElementById("lkUeben").onclick = () => uebungStarten(set.titel, [{ luecke: setId }], "uebung/" + setId, () => uebungStarten(set.titel, [{ luecke: setId }], "uebung/" + setId));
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
  document.getElementById("gtUeben").onclick = () => { gespraech = { liste: gZiehen(t.fragen, (q) => q.key, t.fragen.length), pos: 0 }; neueFrage(); geheZu("gespraech-ueben"); };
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
  return m ? { artikel: m[1], nomen: m[2], de: w.de, ganz: w.it, thema: w.thema } : null;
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
  erklaerung: `${a.ganz} = ${a.de}`, zwei: true, beiAntwort: (ok) => gBewerte("art:" + a.ganz, ok), sicher: () => gSicher("art:" + a.ganz), gKey: "art:" + a.ganz
});
function artikelStart() {
  const aufgaben = gZiehen(ARTIKEL_NOMEN, (a) => "art:" + a.ganz, 10).map((a) => gStufe(artikelAufgabe(a), "art:" + a.ganz, "wort"));
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "grammatik", titel: "Artikel üben", nochmal: "artikel" });
}

// Allgemeines Quiz (Verben, Artikel, Hören)
function quizStarten(q) {
  quiz = q;
  if (location.hash === "#quiz") quizZeigen();
  else if (["#artikel"].includes(location.hash) || location.hash === "#uebung/zahlen" || location.hash.startsWith("#themaueben/")) ersetzeDurch("quiz"); // sonst startet "Zurück" sofort ein neues Quiz
  else geheZu("quiz");
}
function quizZeigen() {
  if (!quiz) return abgelaufen("start");
  setzeKopf(quiz.titel, quiz.zurueck);
  if (quiz.pos >= quiz.aufgaben.length) {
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
    return;
  }
  const a = quiz.aufgaben[quiz.pos];
  const rueckblick = !!a._erg;
  if (a.beimStart && !rueckblick) a.beimStart();
  // beantwortet: schon beantwortet (auch nach „Zurück“) – weitere Antworten sind dann Übung und zählen nicht noch einmal
  let beantwortet = rueckblick, richtigGezaehlt = !!(a._erg && a._erg.ok && !a._erg.ng);
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  const feldWert = () => { const f = q("feld"); return f ? f.value : null; };
  // Ergebnis festhalten (bei Übung: Sitzt/Nicht-gewusst-Stand der ersten Antwort bleibt erhalten) und neu zeichnen
  const aufloesen = (ok, text, wahl, still) => {
    if (a.sprechen && !still) sprich(a.sprechen);
    if (!still) a._erg = { ...(a._uebung && a._erg ? a._erg : {}), ok, text, wahl: wahl || null, eingabe: feldWert() };
    ohneSprung(zeichnen);
  };
  // Eine Antwort entgegennehmen: erste Antwort zählt, jede weitere ist Übung
  const nochmalAntwort = () => { if (beantwortet) a._uebung = true; beantwortet = true; };
  const zeichnen = () => {
    const e = a._erg, ok = !!(e && e.ok);
    const id = (a.karte && a.karte.id) || a.gKey || null;
    // ✓ Sitzt bei Karten-Aufgaben: nur nach richtiger Antwort; bei Grammatik gibt es ein fertiges Paar (Sitzt + Aussortieren)
    // Typische Fehler (a.typId): ✓ Sitzt blendet nur diese Aufgabe aus – auch bei Lückensätzen mit Grammatik-Kennung
    const sicherKnopf = a.typId
      ? (e && ok && !e.ng ? (e.sicher ? `<button class="btn zweit b-sicher an" data-uk="sitzt">✓ Sitzt<small>ausgeblendet – antippen = wieder zeigen</small></button>` : `<button class="btn zweit b-sicher" data-uk="sitzt">☐ Sitzt<small>blendet diese Aufgabe aus</small></button>`) : `<button class="btn zweit b-sicher" disabled>☐ Sitzt<small>nach richtiger Antwort</small></button>`)
      : e && ok && a.sicher && !e.ng && !a.gKey
      ? (e.sicher ? `<button class="btn zweit b-sicher an" data-uk="sitzt">✓ Sitzt<small>antippen = wieder normal üben</small></button>` : `<button class="btn zweit b-sicher" data-uk="sitzt">☐ Sitzt<small>kommt erst in Monaten wieder</small></button>`)
      : "";
    const nichtGewusst = a.nichtGewusst || (a.gKey ? () => gBewerte(a.gKey, false) : null);
    zeige(uebungsKarte({
      fortschritt: [quiz.pos + 1, quiz.aufgaben.length],
      inhalt: a.frage,
      geloest: !!e,
      nach: (a.nachHtml || "").replace(/<button class="wunsch[^>]*>.*?<\/button>/g, ""), // der Frage-Knopf steht schon in der Aktionsleiste
      meldung: e ? { ok, text: `${e.text} <b>${esc(a.erklaerung)}</b>`, extra: a.tippen && !ok && e.eingabe ? `<div class="loesung loesung-markiert">${antwortMarkiertHtml(a.richtig, e.eingabe)}</div>` : "" } : null,
      antwort: a.tippen ? { art: "tippen", wert: e ? e.eingabe || "" : "", zeilen: String(a.richtig || "").split(/\s+/).length > 3 ? 2 : 1, mikro: !!SR && !a.keinMikro } : { art: "wahl", optionen: a.optionen, zwei: a.zwei, gewaehlt: e && e.wahl, richtig: a.richtig },
      aktionen: { id, r: a.karte && (a.deutsch || a.tippen) ? hoerR(a.karte) : undefined, sicher: sicherKnopf, paarHtml: a.gKey ? gQuizKnoepfe(a.gKey, a.typId ? sicherKnopf : null) : null, nochmal: "qNochmal",
        pruefen: e ? (e.eingabe || e.wahl || null) : null, pruefenAus: !!a.deutsch, fehlerKey: e && !ok ? a._fk : null },
      nichtGewusst: !!nichtGewusst,
      nichtGewusstAus: !!(e && !ok && !e.ng), // falsch beantwortet: Fehler ist schon gezählt
      nichtGewusstText: e && e.ng ? "✓ Gemerkt" : null,
      nav: { zurueck: quiz.pos > 0, weiter: e ? "Weiter ›" : "Überspringen ›" }
    }));
    // ‹ Zurück = vorige Aufgabe ansehen · Überspringen = Aufgabe ans Ende · Weiter = nächste Aufgabe
    q("zurueck").onclick = () => { quiz.pos--; quizZeigen(); };
    q("navweiter").onclick = () => {
      if (!a._erg) { if (quiz.pos >= quiz.aufgaben.length - 1) return toast("Das ist die letzte Aufgabe.", 2000); quiz.aufgaben.push(quiz.aufgaben.splice(quiz.pos, 1)[0]); } else quiz.pos++;
      quizZeigen();
    };
    // 🔁 Nochmal: dieselbe Aufgabe noch einmal lösen – als Übung, zählt nicht noch einmal
    const nm = document.getElementById("qNochmal");
    if (nm) nm.onclick = () => { a._uebung = true; a._erg = null; a._gesprochen = false; quizZeigen(); };
    // Grammatik: ✓ Sitzt und 🗃️ Aussortieren als Schalter
    $app.querySelectorAll("[data-qgsitzt],[data-qgaus]").forEach((b) => (b.onclick = () => {
      if (b.dataset.qgsitzt) gSitztUmschalten([a.gKey]); else gAusUmschalten([a.gKey]);
      ohneSprung(zeichnen);
    }));
    // Karten-Aufgaben: ✓ Sitzt (nochmal antippen = zurücknehmen, Stand von vorher kommt zurück)
    const qs = q("sitzt");
    if (qs) qs.onclick = () => {
      if (a.typId) { // nur diese Aufgabe in den typischen Fehlern aus- bzw. wieder einblenden
        const an = !a._erg.sicher;
        typWegSetzen(a.typId, an); a._erg.sicher = an; speichern();
        toast(an ? "✓ Sitzt – diese Aufgabe kommt bei den typischen Fehlern nicht mehr vor." : "Wieder eingeblendet – die Aufgabe kommt wieder vor.", 2800);
        if (an) { quiz.pos++; return quizZeigen(); }
        return ohneSprung(zeichnen);
      }
      if (a._erg.sicher) {
        (a._erg.snap || []).forEach(([key, v]) => { if (v === "null") delete S.karten[key]; else S.karten[key] = JSON.parse(v); });
        a._erg.sicher = false; speichern(); toast("Haken weg – wird wieder normal geübt.", 2500);
        return ohneSprung(zeichnen);
      }
      a._erg.snap = a.karte ? RICHTUNGEN.map((r) => { const key = schluessel(a.karte.id, r); return [key, JSON.stringify(S.karten[key] || null)]; }) : null;
      a.sicher(); a._erg.sicher = true; speichern(); toast("✓ Sitzt – kommt erst in ein paar Monaten wieder."); quiz.pos++; quizZeigen();
    };
    // Auswahl
    $app.querySelectorAll('[data-uk="option"]').forEach((b) => (b.onclick = () => {
      nochmalAntwort();
      const wahl = b.dataset.o, ok = wahl === a.richtig;
      if (a._uebung) return aufloesen(ok, (ok ? "✅ Richtig!" : "❌ Leider falsch.") + " <small>(Übung – zählt nicht)</small>", wahl);
      if (!ok && !a.deutsch) { fehlerMerken(wahl, a.richtig, a.erklaerung); speichern(); } // typische Verwechslung merken
      if (!ok) a._fk = fehlerLoggen({ q: a.deutsch ? "hoeren" : "auswahl", id: a.karte && a.karte.id, r: a.deutsch ? "it-de-h" : undefined, ziel: a.erklaerung, ein: wahl, wahl: { falsch: wahl, richtig: a.richtig } }); // für „📊 Zur Fehleranalyse“
      if (ok) { quiz.punkte++; richtigGezaehlt = true; }
      if (a.beiAntwort) a.beiAntwort(ok); else geuebt();
      aufloesen(ok, ok ? "✅ Richtig!" : "❌ Leider falsch.", wahl);
    }));
    // Eintippen: tolerant bei Groß-/Kleinschreibung; fehlender Akzent zählt als richtig, mit Hinweis
    const feld = q("feld");
    if (feld) {
      if (!e) feld.focus();
      const pruefen = () => {
        if (!feld.value.trim()) return;
        nochmalAntwort();
        // „tuo / tua“ gilt auch als „tuo tua“ oder „tuo“; bei Was-Fragen zählen che / cosa / che cosa gleich
        const eing = saeubern(feld.value), formen = zielFormen(a.richtig).concat(a.auch || []).map(saeubern);
        const genau = formen.some((z) => z === eing || wasGleich(eing, z));
        const ok = genau || formen.some((z) => ohneAkzente(eing) === ohneAkzente(z) || wasGleich(ohneAkzente(eing), ohneAkzente(z)));
        const z = genau ? eing : formen[0];
        if (a._uebung) return aufloesen(ok, (ok ? "✅ Richtig!" : `❌ Leider falsch (du: „${esc(feld.value.trim())}“). Richtig:`) + " <small>(Übung – zählt nicht)</small>");
        if (!ok && !a.deutsch) { if (a.richtig.split(" ").length <= 3) fehlerMerken(feld.value, a.richtig, a.erklaerung); else fehlerAusText(a.richtig, feld.value); a._fk = fehlerLoggen({ q: "tippen", id: a.karte && a.karte.id, ziel: a.richtig, ein: feld.value }); }
        if (ok) { quiz.punkte++; richtigGezaehlt = true; }
        if (a.beiAntwort) a.beiAntwort(ok); else geuebt();
        aufloesen(ok, ok ? (eing === z ? "✅ Richtig!" : "✅ Richtig – achte noch auf den Akzent:") : `❌ Leider falsch (du: „${esc(feld.value.trim())}“). Richtig:`);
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
    // 🙈 Nicht gewusst (zählt nur einmal)
    const ng = q("nichtgewusst");
    if (ng) ng.onclick = () => {
      if (a._erg && a._erg.ng) return toast("Schon gemerkt – die Aufgabe kommt öfter wieder.", 2500);
      if (!beantwortet || richtigGezaehlt) weissNichtMorgen(a, nichtGewusst); // falsche Antwort ist schon als Fehler gezählt – Wiederholung in einem Tag
      if (!beantwortet) { beantwortet = true; aufloesen(false, "🤷 Kein Problem – so ist es richtig:"); }
      if (a._erg) a._erg.ng = true;
      if (richtigGezaehlt) { quiz.punkte--; richtigGezaehlt = false; } // geraten zählt nicht als gewusst – der Punkt der Runde geht zurück
      toast("Gemerkt – kommt öfter wieder.");
      ohneSprung(zeichnen);
    };
  };
  zeichnen();
}

// Satzbau
let satz = null;
// Satzbau: Das erste Wort steht klein, wenn es mitten im Satz auch klein geschrieben würde – sonst verrät der Großbuchstabe den Anfang.
// Namen und Länder (die irgendwo mitten im Satz groß vorkommen, z. B. Anna, Roma, Italia, Lei) bleiben groß.
let GROSS_MITTEN = null;
function kleinAnfang(w) {
  if (!GROSS_MITTEN) {
    GROSS_MITTEN = new Set();
    ALLE_KARTEN.forEach((k) => k.it.split(/\s+/).slice(1).forEach((t) => { const x = t.replace(/^[«"'(]+|[.,;:?!»")]+$/g, ""); if (/^[A-ZÀ-Ý]/.test(x)) GROSS_MITTEN.add(x); }));
  }
  const nackt = w.replace(/[.,;:?!]+$/, "");
  return GROSS_MITTEN.has(nackt) ? w : w.charAt(0).toLowerCase() + w.slice(1);
}
function satzbauStart(pool, verlauf) {
  pool = pool && pool.length ? pool : SAETZE_LISTE;
  const s = gZiehen(pool, (x) => "satz:" + x.it, 1)[0];
  const woerter = s.it.replace(/[.?!]$/, "").split(" ");
  woerter[0] = kleinAnfang(woerter[0]);
  let gemischt = mischen(woerter.map((w, i) => ({ w, i })));
  if (gemischt.every((x, i) => x.i === i)) gemischt = gemischt.reverse();
  satz = { s, woerter, gemischt, gewaehlt: [], geprueft: false, pool, verlauf: verlauf || [], rueck: null };
  satzbauZeigen();
}
// Nächster Satz: der jetzige kommt in den Verlauf (für „Zurück“)
function satzbauWeiter() {
  const fertig = satz.geprueft && !satz.ausRueckblick;
  const verlauf = fertig ? satz.verlauf.concat({ s: satz.s, richtig: satz.richtig, fehlerKey: satz.fehlerKey }) : satz.verlauf;
  satzbauStart(satz.pool === SAETZE_LISTE ? null : schwacheSaetze(), verlauf);
}
function satzbauZeigen() {
  setzeKopf("Satzbau", "grammatik");
  if (!satz) return satzbauStart();
  if (satz.rueck != null) return satzbauRueckblick();
  const { s, gemischt, gewaehlt, geprueft } = satz;
  const key = "satz:" + s.it;
  const fertig = gewaehlt.length === gemischt.length;
  const eingabe = gewaehlt.map((k) => gemischt[k].w).join(" ");
  const richtig = fertig && eingabe === satz.woerter.join(" ");
  zeige(uebungsKarte({
    kopf: "🧩 Bilde den Satz:", haupt: esc(s.de),
    geloest: geprueft, loesung: esc(s.it), ton: geprueft ? s.it : null,
    meldung: geprueft ? { art: satz.richtig || (satz.uebung && richtig) ? "gut" : "schlecht", ok: !!(satz.richtig || (satz.uebung && richtig)), text: satz.nichtGewusst ? "🤷 Gemerkt – der Satz kommt morgen wieder. Richtig ist:" : (richtig ? "✅ Richtig!" : "❌ Nicht ganz. Richtig ist:") } : null,
    antwort: { art: "ordnen", woerter: gemischt.map((x) => x.w), gewaehlt: gewaehlt.map((k) => gemischt[k].w), benutzt: gewaehlt, geprueft, pruefenAus: !fertig },
    aktionen: { id: key, paarHtml: gQuizKnoepfe(key), nochmal: geprueft ? "sbNochmal" : null, pruefen: geprueft && !richtig && eingabe ? eingabe : null, fehlerKey: geprueft && !richtig ? satz.fehlerKey : null },
    nichtGewusst: true, nichtGewusstText: satz.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { zurueck: satz.verlauf.length > 0, weiter: geprueft ? "Weiter ›" : "Überspringen ›", primaer: geprueft }
  }));
  const uk = (n) => $app.querySelector(`[data-uk="${n}"]`);
  $app.querySelectorAll('[data-uk="wort"]').forEach((b) => (b.onclick = () => { if (satz.geprueft) return; satz.gewaehlt.push(+b.dataset.k); satzbauZeigen(); }));
  $app.querySelectorAll('[data-uk="weg"]').forEach((b) => (b.onclick = () => { if (satz.geprueft) return; satz.gewaehlt.splice(+b.dataset.weg, 1); satzbauZeigen(); }));
  const sbn = document.getElementById("sbNochmal"); if (sbn) sbn.onclick = () => { satz.geprueft = false; satz.gewaehlt = []; satz.uebung = true; satz.nichtGewusst = false; satzbauZeigen(); };
  const p = uk("pruefen"); if (p) p.onclick = () => {
    if (!fertig) return;
    if (satz.uebung) { satz.geprueft = true; satzbauZeigen(); sprich(s.it); return; }
    satz.geprueft = true; satz.richtig = richtig; gBewerte(key, richtig);
    if (!richtig) satz.fehlerKey = fehlerLoggen({ q: "satzbau", id: key, ziel: s.it, ein: eingabe });
    satzbauZeigen(); sprich(s.it);
  };
  const l = uk("leeren"); if (l) l.onclick = () => { satz.gewaehlt = []; satzbauZeigen(); };
  uk("navweiter").onclick = satzbauWeiter;
  uk("zurueck").onclick = () => { satz.rueck = satz.verlauf.length - 1; satzbauZeigen(); };
  // ✓ Sitzt / 🗃️ Aussortieren
  $app.querySelectorAll("[data-qgsitzt],[data-qgaus]").forEach((b) => (b.onclick = () => { if (b.dataset.qgsitzt) gSitztUmschalten([key]); else gAusUmschalten([key]); satzbauZeigen(); }));
  // 🤷 Weiß nicht: Lösung zeigen, zählt als falsch, nächste Wiederholung in einem Tag
  uk("nichtgewusst").onclick = () => {
    if (satz.nichtGewusst) return toast("Schon gemerkt – der Satz kommt morgen wieder.", 2500);
    satz.nichtGewusst = true;
    if (!satz.geprueft) {
      satz.geprueft = true; satz.richtig = false;
      if (!satz.uebung) gBewerte(key, false);
    } else if (satz.richtig && !satz.uebung) { // schon als richtig gezählt → zurücknehmen
      const st = S.grammatik[key];
      if (st) { st.richtig = Math.max(0, st.richtig - 1); st.falsch++; speichern(); }
      satz.richtig = false;
    }
    weissNichtMorgen({ gKey: key }, () => {});
    toast("Gemerkt – der Satz kommt morgen wieder.", 2500);
    satzbauZeigen(); sprich(s.it);
  };
}
// Schon gelöste Sätze noch einmal ansehen
function satzbauRueckblick() {
  const i = satz.rueck, v = satz.verlauf[i], key = "satz:" + v.s.it;
  zeige(uebungsKarte({
    kopf: "Schon gelöst:", haupt: esc(v.s.de),
    geloest: true, loesung: esc(v.s.it), ton: v.s.it,
    meldung: { art: v.richtig ? "gut" : "schlecht", ok: !!v.richtig, text: v.richtig ? "✅ Richtig" : "❌ Nicht ganz" },
    aktionen: { id: key, paarHtml: gQuizKnoepfe(key), nochmal: "sbNochmal", fehlerKey: v.richtig ? null : v.fehlerKey },
    nichtGewusst: true,
    nav: { zurueck: i > 0, weiter: "Weiter ›", primaer: true }
  }));
  const uk = (n) => $app.querySelector(`[data-uk="${n}"]`);
  uk("zurueck").onclick = () => { satz.rueck = i - 1; satzbauZeigen(); };
  uk("navweiter").onclick = () => { satz.rueck = i + 1 < satz.verlauf.length ? i + 1 : null; satzbauZeigen(); };
  $app.querySelectorAll("[data-qgsitzt],[data-qgaus]").forEach((b) => (b.onclick = () => { if (b.dataset.qgsitzt) gSitztUmschalten([key]); else gAusUmschalten([key]); satzbauZeigen(); }));
  // 🔁 Nochmal: diesen Satz erneut bauen (zählt nicht für den Lernstand); der aktuelle Satz bleibt unverändert vorgemerkt
  document.getElementById("sbNochmal").onclick = () => {
    const woerter = v.s.it.replace(/[.?!]$/, "").split(" ");
    let gemischt = mischen(woerter.map((w, n) => ({ w, i: n })));
    if (gemischt.every((x, n) => x.i === n)) gemischt = gemischt.reverse();
    satz = { ...satz, s: v.s, woerter, gemischt, gewaehlt: [], geprueft: false, richtig: undefined, uebung: true, nichtGewusst: false, fehlerKey: null, rueck: null, ausRueckblick: true };
    satzbauZeigen();
  };
  // 🤷 im Rückblick: nur merken (nächste Wiederholung in einem Tag)
  uk("nichtgewusst").onclick = () => { weissNichtMorgen({ gKey: key }, () => {}); toast("Gemerkt – der Satz kommt morgen wieder.", 2500); };
}

// ---------- Hören ----------
function hoerenMenue() {
  setzeKopf("Hören", "start");
  zeige(`
    <p>Das sind die Karteikarten aus „Heute üben“ – nur in der Richtung 🎧 Hören: Du hörst ein Wort oder einen Satz, deckst auf und bewertest dich wie immer. Tipp: 🐢 spielt es langsam ab.</p>
    <p class="leise">Es kommt dran, was in 🎧 fällig ist (das Wackeligste zuerst). Ist nichts fällig, fragt die App, ob du trotzdem üben willst. Alles zählt für denselben Lernstand wie in „Heute üben“.</p>
    <div class="leise" style="margin:8px 0 4px">Antworten per:</div>${umschalter("hoerHilfe", S.einstellungen.hoerHilfe === "wahl" ? "wahl" : "aufdecken", [["aufdecken", "Aufdecken"], ["wahl", "Übersetzung auswählen"]])}
    <button class="btn voll" id="los" style="margin-top:8px" ${kartenDerThemen(S.einstellungen.themen).length ? "" : "disabled"}>▶ 🎧 Hören üben</button>
    <button class="btn zweit voll" id="diktat" style="margin-top:8px" ${kartenDerThemen(S.einstellungen.themen).length ? "" : "disabled"}>✍️ Diktat: hören und eintippen</button>
    <p class="leise">Beim Diktat hörst du Italienisch und schreibst es auf – deutlich schwerer, aber es schult Hören und Rechtschreibung zugleich. Akzente dürfen fehlen. Die App prüft und schlägt die Bewertung vor.</p>
    <h2>Themen</h2>
    <p class="leise">Kästchen ☐ antippen = auswählen (dieselbe Auswahl wie bei den Karteikarten) · Zeile antippen = Karten ansehen.</p>
    ${themenAuswahl(THEMEN, S.einstellungen.themen)}
    <h2>Phrasen</h2>${themenAuswahl(PHRASEN_GRUPPEN, S.einstellungen.themen)}`);
  themenKlickbar(hoerenMenue);
  $app.querySelectorAll("#hoerHilfe button").forEach((b) => (b.onclick = () => { S.einstellungen.hoerHilfe = b.dataset.w; speichern(); ohneSprung(hoerenMenue); }));
  document.getElementById("los").onclick = hoerenStart;
  document.getElementById("diktat").onclick = diktatStart;
}
// Hören und Diktat sind Karteikarten in der Richtung 🎧 – derselbe Plan wie „Heute üben“: Fälliges zuerst, sonst „Trotzdem üben“
function hoerRunde(art, trotzdem) {
  const diktat = art === "diktat", titel = diktat ? "Diktat" : "Hören", sym = diktat ? "✍️" : "🎧";
  const pool = kartenDerThemen(S.einstellungen.themen).filter((k) => hoerBereit(k.id) && !istAussortiert(k.id, "it-de-h"));
  if (!pool.length) {
    setzeKopf(titel, "hoeren");
    return zeige(`<div class="karte"><div class="wort">${sym} Noch nichts zum Hören</div><p>Hören üben kannst du mit Karten, die du auf der Karteikarte schon einmal gesehen hast. Wähle andere Themen oder übe erst ein paar Karteikarten.</p></div><button class="btn zweit voll" data-zurueck="hoeren">Zurück</button>`);
  }
  let karten;
  if (trotzdem === true) karten = gewichtetZiehen(nebenPool(pool), (k) => (diktat && istNeu(k.id, "it-de") ? 0.3 : hoerGewicht(k)), 10);
  else {
    const f = faelligInRichtung(pool, () => "it-de-h");
    if (!f.length) return nichtsFaelligSeite(titel, sym, () => hoerRunde(art, true), "hoeren");
    karten = f.slice(0, 10);
  }
  kartenRunde(karten.map((k) => ({ k, r: "it-de-h" })), { titel, zurueck: "hoeren", trotzdem: trotzdem === true, wahlPool: pool, hilfe: diktat ? "diktat" : S.einstellungen.hoerHilfe === "wahl" ? "wahl" : null });
}
function hoerenStart() { hoerRunde("hoeren"); }
function diktatStart() { hoerRunde("diktat"); }
// Diktat: hören und auf Italienisch eintippen (Akzente dürfen fehlen)
// Hörübungen (Hören, Diktat, Grammatik & Hören, Thema üben) zählen für 🎧 hören – sobald die Karte einmal gelesen verstanden wurde.
// Vorher (ganz neue Phrase) wie bisher für 👁️ lesen.
const hoerR = (k) => (hoerBereit(k.id) ? "it-de-h" : "it-de");
const hoerGewicht = (k) => gewicht(k.id, hoerR(k));
function hoerErgebnis(k, ok) {
  const r = hoerR(k);
  if (r === "it-de-h" && istNeu(k.id, r)) bewerte(k.id, r, ok ? 2 : 0); // erstes Mal gehört → 🎧 beginnt
  else rueckmeldung(k.id, r, ok);
}
function diktatAufgabe(k) {
  return {
    tippen: true, keinMikro: true, richtig: k.it, erklaerung: `${k.it} = ${k.de}`,
    frage: `<div class="leise">Hör zu und schreib auf Italienisch:</div>
      <div class="mitte-zentriert" style="margin:8px 0;flex-direction:row;justify-content:center">${lautBtn(k.it)}${langsamBtn(k.it)}</div>`,
    beimStart: () => setTimeout(() => sprich(k.it), 250),
    sicher: () => bewerte(k.id, hoerR(k), 4), karte: k, nachHtml: hinweisHtml(k), // Erklärung der Karte nach der Antwort
    // Diktat = hören und eintippen: zählt für 🎧 hören (vorher 👁️) und – wenn schon begonnen – für ✍️ schreiben
    beiAntwort: (ok) => { if (zustand(k.id, "it-de")) hoerErgebnis(k, ok); if (zustand(k.id, "de-it-s")) rueckmeldung(k.id, "de-it-s", ok); geuebt(); },
    nichtGewusst: () => { if (zustand(k.id, "it-de")) hoerErgebnis(k, false); }
  };
}
function hoerAufgabe(k, pool) {
  const falsche = mischen([...new Set(pool.filter((x) => x.de !== k.de).map((x) => x.de))]).slice(0, 3);
  return {
    frage: `<div class="leise">Was bedeutet das?</div>
      <div class="mitte-zentriert" style="margin:8px 0;flex-direction:row;justify-content:center">${lautBtn(k.it)}${langsamBtn(k.it)}</div>`,
    deutsch: true, optionen: mischen([k.de, ...falsche]), richtig: k.de, erklaerung: `${k.it} = ${k.de}`,
    beimStart: () => setTimeout(() => sprich(k.it), 250),
    // Neue Phrase richtig erkannt → als Karteikarte aufnehmen (wie "Gut": kommt in 2 Tagen wieder)
    sicher: () => bewerte(k.id, hoerR(k), 4), karte: k, nachHtml: hinweisHtml(k), // Erklärung der Karte nach der Antwort
    beiAntwort: (ok) => { if (ok && istNeu(k.id, "it-de")) bewerte(k.id, "it-de", 2); else { hoerErgebnis(k, ok); geuebt(); } },
    nichtGewusst: () => { if (zustand(k.id, "it-de")) hoerErgebnis(k, false); else bewerte(k.id, "it-de", 0); }
  };
}

// ---------- Sprechen ----------
let sprechen = null;
function sprechGewicht(k) {
  const a = S.aussprache[k.id];
  const g = gewicht(k.id, "de-it");
  return g > 0 ? g + (a && a.letzter < 70 ? 3 : 0) + (a ? 0 : 0.5) : 0; // „Sitzt“ / aussortiert bleibt 0
}
// opt.fest: Reihenfolge übernehmen · opt.modusFuer(k): Modus je Satz · opt.endlich: mit Abschluss statt endlos
// opt.danach: wird am Ende aufgerufen (z. B. Fragen im Lektionsschritt) · opt.zurueck: Ziel des Zurück-Knopfs
function sprechenStarten(eintraege, opt = {}) {
  let liste;
  if (opt.fest) liste = eintraege;
  else if (S.einstellungen.sprechenModus === "gedaechtnis" && !opt.trotzdem) { // aus dem Gedächtnis sagen = Lernstand 🗣️: Fälliges zuerst
    const f = faelligInRichtung(eintraege, () => "de-it");
    if (!f.length) return nichtsFaelligSeite("Sprechen", "🗣️", () => sprechenStarten(eintraege, { ...opt, trotzdem: true }), opt.zurueck || "sprechen");
    if (!opt.modusFuer && !opt.endlich && !opt.danach) return kartenRunde(f.slice(0, 12).map((k) => ({ k, r: "de-it" })), { titel: opt.titel || "Sprechen", zurueck: opt.zurueck || "sprechen" }); // dieselbe Karte wie in „Heute üben“
    liste = f;
  } else liste = (() => { const p = nebenPool(eintraege, "de-it"); return gewichtetZiehen(p, sprechGewicht, p.length); })();
  if (!opt.fest && !opt.modusFuer && !opt.endlich && !opt.danach && opt.trotzdem && S.einstellungen.sprechenModus === "gedaechtnis") { // „Trotzdem üben“: junge Karten nach Gewicht, nicht fällige zählen schwach
    return kartenRunde(liste.slice(0, 12).map((k) => ({ k, r: "de-it" })), { titel: opt.titel || "Sprechen", zurueck: opt.zurueck || "sprechen", trotzdem: true });
  }
  sprechen = { liste, pos: 0, ergebnis: null, status: "", gezeigt: false, modi: opt.modusFuer ? liste.map(opt.modusFuer) : null,
    endlich: !!opt.endlich, danach: opt.danach || null, zurueck: opt.zurueck || null, titel: opt.titel || "Sprechen", gewusst: 0, gefragt: 0, wieder: {}, verfehlt: [] };
  geheZu("sprechen-ueben");
}
// Ergebnis aus dem Gedächtnis merken: nicht gewusst → kommt in dieser Runde nochmal und in die Liste „nicht gewusste Sätze“;
// zweimal hintereinander richtig → fällt aus dieser Liste wieder heraus
function sprechMerken(k, ok) {
  const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
  if (ok) { a.serie = (a.serie || 0) + 1; if (a.serie >= 2) a.offen = false; }
  else { a.serie = 0; a.offen = true; }
  S.aussprache[k.id] = a;
  if (!ok && sprechen) { sprechen.nichtOk = true; if (!sprechen.verfehlt.includes(k)) sprechen.verfehlt.push(k); }
}
// Sätze, die zuletzt nicht geklappt haben (ältere Stände ohne „offen“: schwache Aussprache oder oft falsch)
function offeneSprechSaetze() {
  return ALLE_KARTEN.filter((k) => {
    if (!istSatz(k)) return false;
    const a = S.aussprache[k.id];
    if (a && a.offen !== undefined) return a.offen;
    return (a && a.versuche > 0 && a.letzter < 70) || kartenSchwach(zustand(k.id, "de-it"));
  });
}
const nochmalSprechen = (liste, zurueck, titel) =>
  sprechenStarten(liste, { modusFuer: () => "gedaechtnis", endlich: true, zurueck, titel });
// ---------- Sätze sprechen (für „Heute üben“ und den Lektionsschritt „Sprechen“) ----------
const istSatz = (k) => k.it.trim().split(/\s+/).length >= 3;
const LEKTION_SAETZE = 8;
// Schon bekannte Sätze aus dem Gedächtnis sagen; ganz neue erst anhören und nachsprechen
const satzModus = (k) => (istNeu(k.id, "it-de") && istNeu(k.id, "de-it") ? "hoeren" : langerSatz(k) ? "zeigen" : "gedaechtnis");
function saetzeAuswaehlen(karten, n, vorrang) {
  const saetze = [...new Map(karten.filter(istSatz).map((k) => [k.id, k])).values()];
  const bekannt = saetze.filter((k) => satzModus(k) === "gedaechtnis");
  const gew = (k) => sprechGewicht(k) * (istFaellig(k.id, "de-it") ? 3 : 1) * (vorrang && vorrang.has(k.id) ? 1.5 : 1);
  const liste = gewichtetZiehen(bekannt, gew, n);
  // zu wenig bekannte Sätze: mit neuen aus den Vorrang-Karten auffüllen (die werden erst angehört)
  if (liste.length < n) liste.push(...saetze.filter((k) => !liste.includes(k) && (!vorrang || vorrang.has(k.id))).slice(0, n - liste.length));
  return liste;
}
function sprechenFertig() {
  const d = sprechen.danach, n = new Set(sprechen.liste).size, g = sprechen.gewusst, f = sprechen.gefragt;
  const verfehlt = sprechen.verfehlt, zurueck = sprechen.zurueck || "sprechen";
  if (d) { toast(`🎤 ${n} Sätze geübt – jetzt noch die Fragen.`, 2500); return d(); }
  setzeKopf(sprechen.titel, sprechen.zurueck || "sprechen");
  zeige(`<div class="ergebnis">
      <div class="gross">🎤</div>
      <h2>${n} Sätze geübt!</h2>
      ${f ? `<p>Aus dem Gedächtnis richtig: <b>${g} von ${f}</b></p>` : ""}
      <p class="leise">Was nicht geklappt hat, kommt bald wieder dran.</p>
    </div>
    ${verfehlt.length ? `<button class="btn voll zweit" id="sNochmal">🔁 ${verfehlt.length === 1 ? "Den nicht gewussten Satz" : `Die ${verfehlt.length} nicht gewussten`} nochmal</button>` : ""}
    ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${zurueck}">Zurück</button></div>`}`);
  const b = document.getElementById("sNochmal");
  if (b) b.onclick = () => nochmalSprechen(mischen(verfehlt.slice()), zurueck, "Nicht gewusste Sätze");
}
// Auswahl fürs Sprechen: die gewählten Themen – standardmäßig nur ganze Sätze (ab 3 Wörtern)
const sprechKarten = () => kartenDerThemen(S.einstellungen.themen).filter((k) => !kurzesWort(k) && (S.einstellungen.nurSaetze === false || istSatz(k)));
function sprechenMenue() {
  setzeKopf("Sprechen", "start");
  const offen = offeneSprechSaetze();
  zeige(`
    ${offen.length ? `<button class="btn voll" id="sOffen" style="margin-bottom:12px">🎯 Nicht gewusste Sätze wiederholen (${offen.length})</button>
    <p class="leise" style="margin-top:-6px">Sätze, die zuletzt nicht geklappt haben – aus dem Gedächtnis. Zweimal hintereinander richtig, dann fällt der Satz aus der Liste.</p>` : ""}
    <div class="meldung info">ℹ️ Gut zu wissen: Die Spracherkennung schreibt auf, was sie verstanden hat, und vergleicht es mit dem Zielsatz. Das ist <b>keine echte Bewertung deiner Aussprache</b>, aber ein guter Hinweis: Wenn das Handy dich versteht, verstehen dich meist auch Menschen. Auf Android braucht die Erkennung meist <b>Internet</b>.</div>
    ${SR ? "" : `<div class="meldung schlecht">Dieser Browser hat keine Spracherkennung. Bitte die App in Chrome öffnen.</div>`}
    <h2>Wie möchtest du üben?</h2>
    ${umschalter("smodus", S.einstellungen.sprechenModus, [["zeigen", "Lesen + hören"], ["hoeren", "Nur hören"], ["gedaechtnis", "Gedächtnis"]])}
    <p class="leise">${{
      zeigen: "Du siehst und hörst den italienischen Satz und sprichst ihn nach – gut für die Aussprache.",
      hoeren: "Du siehst nur den deutschen Satz und hörst den italienischen vorgelesen. Den italienischen Text zeigt die App erst, wenn du auf „Text zeigen“ tippst oder gesprochen hast.",
      gedaechtnis: "Du siehst nur den deutschen Satz und sagst ihn ohne Hilfe auf Italienisch. Das Ergebnis zählt für den Lernstand „selbst sagen“."
    }[S.einstellungen.sprechenModus]} Was dir schwerfällt, kommt bevorzugt dran.</p>
    ${umschalter("snur", S.einstellungen.nurSaetze === false ? "alle" : "saetze", [["saetze", "Nur Sätze"], ["alle", "Wörter und Sätze"]])}
    ${S.einstellungen.sprechenModus === "gedaechtnis" ? "" : nurHoerenSchalter()}
    <button class="btn voll" id="sLos" ${sprechKarten().length ? "" : "disabled"}>🎤 Sprechen starten (${sprechKarten().length} ${S.einstellungen.nurSaetze === false ? "Einträge" : "Sätze"})</button>
    <h2>Was möchtest du sprechen?</h2>
    <p class="leise">Kästchen ☐ antippen = auswählen (mehrere möglich, dieselbe Auswahl wie bei den Karteikarten) · Zeile antippen = Karten ansehen.</p>
    <h2>Phrasen</h2>${themenAuswahl(PHRASEN_GRUPPEN, S.einstellungen.themen)}
    <h2>Wortschatz</h2>${themenAuswahl(THEMEN, S.einstellungen.themen)}`);
  $app.querySelectorAll("#smodus button").forEach((b) => (b.onclick = () => { S.einstellungen.sprechenModus = b.dataset.w; speichern(); ohneSprung(sprechenMenue); }));
  themenKlickbar(sprechenMenue);
  $app.querySelectorAll("#snur button").forEach((b) => (b.onclick = () => { S.einstellungen.nurSaetze = b.dataset.w === "saetze"; speichern(); ohneSprung(sprechenMenue); }));
  nurHoerenVerdrahten(sprechenMenue);
  document.getElementById("sLos").onclick = () => sprechenStarten(sprechKarten());
  const so = document.getElementById("sOffen");
  if (so) so.onclick = () => nochmalSprechen(gewichtetZiehen(offen, sprechGewicht, 20), "sprechen", "Nicht gewusste Sätze");
}
function sprechenZeigen() {
  if (!sprechen) return abgelaufen("sprechen");
  setzeKopf(sprechen.titel || "Sprechen", sprechen.zurueck || "sprechen");
  const k = sprechen.liste[sprechen.pos];
  const e = sprechen.ergebnis;
  let modus = sprechen.modi ? sprechen.modi[sprechen.pos] : S.einstellungen.sprechenModus;
  if (modus === "gedaechtnis" && langerSatz(k)) modus = "zeigen"; // lange Sätze: mit Text nachsprechen statt aus dem Gedächtnis
  // nicht gewusst → kommt am Ende der Runde nochmal (höchstens zweimal zusätzlich)
  const nochmal = sprechen.endlich && sprechen.nichtOk && (sprechen.wieder[k.id] || 0) < 2;
  const erstes = !sprechen.wieder || !sprechen.wieder[k.id]; // nur das erste Mal zählt für „aus dem Gedächtnis richtig“
  const letzter = sprechen.endlich && sprechen.pos === sprechen.liste.length - 1 && !nochmal;
  const verdeckt = modus === "gedaechtnis";
  // 🙈 Nur hören: auch bei „Lesen + hören“ den Text (italienisch und deutsch) erst auf Wunsch zeigen
  const hoerVerdeckt = !verdeckt && nurHoeren() && !sprechen.gezeigt && !e;
  const zeigeItalienisch = (modus === "zeigen" && !hoerVerdeckt) || sprechen.gezeigt || !!e;
  const zeigeLautsprecher = !verdeckt || zeigeItalienisch;
  let ergebnisHtml = "";
  if (e) {
    const urteil = e.prozent >= 90 ? "🌟 Super!" : e.prozent >= 70 ? "👍 Gut, fast richtig!" : e.prozent >= 40 ? "🙂 Teilweise richtig" : "🔁 Nochmal versuchen";
    ergebnisHtml = `<div class="frage">
      <div class="punkte" style="color:${e.prozent >= 70 ? "var(--gruen)" : e.prozent >= 40 ? "var(--orange)" : "var(--rot)"}">${e.prozent} %</div>
      <div><b>${urteil}</b></div>
      <div class="woerter">${e.woerter.map((w) => `<span class="w-${w.art}">${esc(w.wort)}${(w.art === "fast" || w.art === "falsch") ? `<small>gehört: ${esc(w.gehoert)}</small>` : ""}</span>`).join("")}</div>
      ${e.extra.length ? `<p class="leise">Zusätzlich gehört: ${esc(e.extra.join(" "))}</p>` : ""}
      ${e.ziel && e.ziel !== k.it && e.prozent >= 80 ? `<p class="meldung gut" style="margin:6px 0">✅ Auch richtig – du hast eine andere Variante gesagt: <b>${esc(e.ziel)}</b></p>` : ""}
      <p class="leise">Verstanden wurde: „${esc(e.text)}“</p>
      <div class="legende"><span class="l-ok">richtig</span><span class="l-fast">fast</span><span class="l-falsch">falsch</span><span class="l-fehlt">fehlt</span></div>
    </div>`;
  }
  const hinweisS = zeigeItalienisch && (verdeckt || e) ? (verdeckt ? hinweisHtml(k) : hinweisHtmlOhne(k)).replace(/<button class="wunsch[^>]*>.*?<\/button>/g, "") : ""; // der Frage-Knopf steht schon in der Aktionsleiste
  zeige(uebungsKarte({
    fortschritt: [sprechen.pos + 1, sprechen.liste.length],
    inhalt: `<div class="uk-kopf">${erstes ? "" : "🔁 Noch einmal – "}${hoerVerdeckt ? "🎧 Hör zu und sprich nach:" : "Sag auf Italienisch:"}</div>
      ${hoerVerdeckt ? "" : `<div class="uk-haupt">${esc(k.de)}</div>`}
      ${zeigeItalienisch ? `<div class="uk-trenner"></div><div class="uk-loesung">${esc(k.it)}</div>` : ""}
      ${zeigeLautsprecher ? `<div class="uk-ton">${lautBtn(k.it)}${langsamBtn(k.it)}</div>` : ""}
      ${zeigeItalienisch ? "" : `<button class="btn zweit" data-uk="zeigen">${verdeckt ? "Lösung zeigen" : "👁️ Text einblenden"}</button>`}`,
    geloest: !!(e || sprechen.gezeigt),
    nach: hinweisS,
    antwort: { art: "sprechen", wert: e ? e.text : "", status: sprechen.status || (verdeckt && !zeigeItalienisch ? "Tippe aufs Mikrofon und sag den Satz auf Italienisch." : "Erst anhören, dann aufs Mikrofon tippen und nachsprechen.") },
    unter: ergebnisHtml,
    aktionen: { id: k.id, r: "de-it", fehlerKey: sprechen.fehlerKey, pruefen: e ? e.text : null, nochmal: e ? "nochmalS" : null,
      sicher: verdeckt && e && e.prozent >= 80 && !sprechen.nichtGewusst ? `<button class="btn zweit b-sicher${sprechen.sicher ? " an" : ""}" data-uk="sitzt">${sprechen.sicher ? "✓" : "☐"} Sitzt<small>${sprechen.sicher ? "antippen = wieder normal üben" : "kommt in einem halben Jahr"}</small></button>` : "" },
    nichtGewusst: true, nichtGewusstText: sprechen.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { zurueck: sprechen.pos > 0, weiter: letzter ? "Fertig ✓" : "Weiter ›", primaer: true }
  }));
  const q = (name) => $app.querySelector(`[data-uk="${name}"]`);
  // ✓ Sitzt (nochmal antippen = zurücknehmen)
  const ssk = q("sitzt");
  if (ssk) ssk.onclick = () => { const an = !sprechen.sicher; richtungSicherSetzen(k.id, "de-it", an); sprechen.sicher = an; speichern(); toast(an ? "✓ Sitzt – kommt erst in einem halben Jahr wieder." : "Haken weg – wird wieder normal geübt.", 2500); sprechenZeigen(); };
  // Nochmal sprechen: Ergebnis wegräumen und gleich wieder zuhören (zählt nicht noch einmal für den Lernstand)
  const ns = document.getElementById("nochmalS");
  if (ns) ns.onclick = () => { sprechen.ergebnis = null; sprechen.status = ""; sprechenZeigen(); q("mikro").click(); };
  const zeigen = q("zeigen");
  if (zeigen) zeigen.onclick = () => {
    sprechen.gezeigt = true;
    // nachgeschaut: zählt in der Runde als nicht gewusst, ändert aber den Termin der Karte nicht (nur „Nicht gewusst“ tut das)
    if (verdeckt && !sprechen.gewertet) { sprechen.gewertet = true; if (erstes) sprechen.gefragt++; sprechMerken(k, false); speichern(); }
    sprechenZeigen(); if (verdeckt) sprich(k.it);
  };
  // "Nur hören": Satz beim Erscheinen automatisch vorlesen
  if ((modus === "hoeren" || hoerVerdeckt) && !e && !sprechen.vorgelesen) { sprechen.vorgelesen = true; setTimeout(() => sprich(k.it), 300); }
  const auswerten = (alternativen) => {
        // die Variante nehmen, die dem Zielsatz am nächsten kommt – aus dem Gedächtnis zählen auch gleichbedeutende Sätze
        // (z. B. „Che cosa vuol dire?“ statt „Che cosa significa?“); bei Gleichstand gewinnt der Satz der Karte
        const ziele = verdeckt ? gleicheZiele(k).flatMap(zielFormen) : zielFormen(k.it);
        const beste = alternativen.flatMap((t) => ziele.map((z) => ({ t, z, v: vergleiche(z, t) }))).sort((a, b) => b.v.prozent - a.v.prozent)[0];
        sprechen.ergebnis = { ...beste.v, text: beste.t, ziel: beste.z };
        if (verdeckt && beste.v.prozent < 100) fehlerAusText(beste.z, beste.t, true);
        if (beste.v.prozent < 100) sprechen.fehlerKey = fehlerLoggen({ q: "sprechen", id: k.id, r: "de-it", ziel: beste.z, ein: beste.t, gespr: true }); // für „📊 Zur Fehleranalyse“ (alle Modi) // z. B. „vicino di“ statt „vicino a“ merken
        sprechen.status = beste.v.prozent >= 90 ? "Sehr gut! Noch einmal oder weiter." : "Hör dir die richtige Aussprache an und versuch es noch einmal.";
        const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
        a.versuche++; a.letzter = beste.v.prozent; a.bester = Math.max(a.bester, beste.v.prozent);
        S.aussprache[k.id] = a;
        // aus dem Gedächtnis gesprochen → zählt für "selbst sagen" (nur der erste Versuch je Karte)
        if (verdeckt && !sprechen.gezeigt && !sprechen.gewertet) {
          sprechen.gewertet = true;
          const ok = beste.v.prozent >= 80;
          if (erstes) { sprechen.gefragt++; if (ok) sprechen.gewusst++; }
          sprechMerken(k, ok);
          // neue Phrase richtig aus dem Gedächtnis gesagt → als Karteikarte "selbst sagen" aufnehmen (wie "Gut": in 2 Tagen)
          // unter 50 % hat das Mikrofon wahrscheinlich falsch verstanden → Termin bleibt unverändert
          if (ok && istNeu(k.id, "de-it")) bewerte(k.id, "de-it", 2); else if (ok || beste.v.prozent >= 50) rueckmeldung(k.id, "de-it", ok);
        }
        geuebt();
        sprechenZeigen();
        setTimeout(() => sprich(k.it), 500); // nach dem Sprechen immer die richtige Aussprache vorlesen – auch wenn es richtig war
  };
  // Das Mikrofon schreibt den erkannten Text INS FELD (änderbar); gewertet wird erst mit „Prüfen“ – oder man tippt den Satz selbst
  const sFeld = q("feld");
  mikrofonVerdrahten({ knopf: q("mikro"), status: q("status"), feld: sFeld, lang: true, fehler: () => { sprechen.status = ""; } });
  const sPruefen = () => { if (sFeld && sFeld.value.trim()) auswerten([sFeld.value]); };
  q("pruefen").onclick = sPruefen;
  if (sFeld) sFeld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); sPruefen(); } };
  // Vor und zurück: der Stand jeder Karte (Ergebnis, Fehleranalyse …) wird gemerkt und beim Zurückkommen wieder angezeigt
  const SFELDER = ["ergebnis", "status", "gezeigt", "gewertet", "fehlerKey", "vorgelesen", "nichtGewusst", "nichtOk", "sicher"];
  const wechsel = (pos) => {
    sprechen.staende = sprechen.staende || {};
    sprechen.staende[sprechen.pos] = Object.fromEntries(SFELDER.map((f) => [f, sprechen[f]]));
    sprechen.pos = pos;
    Object.assign(sprechen, { ergebnis: null, status: "", gezeigt: false, gewertet: false, fehlerKey: null, vorgelesen: false, nichtGewusst: false, nichtOk: false, sicher: false });
    if (sprechen.staende[pos]) Object.assign(sprechen, sprechen.staende[pos], { vorgelesen: true });
    sprechenZeigen();
  };
  // Von Hand als "nicht gewusst" markieren: zählt als Fehler für "selbst sagen" und für die Auswahl beim Sprechen
  const ng = q("nichtgewusst");
  if (ng) ng.onclick = () => {
    if (sprechen.nichtGewusst) return toast("Schon gemerkt – der Satz kommt öfter wieder.", 2500);
    if (verdeckt && !sprechen.gewertet && erstes) sprechen.gefragt++;
    if (sprechen.gewertet && verdeckt && erstes && !sprechen.gezeigt && sprechen.ergebnis && sprechen.ergebnis.prozent >= 80) sprechen.gewusst--; // doch nicht gewusst
    sprechen.nichtGewusst = true; sprechen.gewertet = true;
    sprechMerken(k, false);
    weissNichtMorgen({ karte: k }, () => { // 🤷: nächste Wiederholung in einem Tag
      if (zustand(k.id, "de-it")) rueckmeldung(k.id, "de-it", false);
      else bewerte(k.id, "de-it", 0); // noch nie gelernt: als Karteikarte aufnehmen
    });
    const a = S.aussprache[k.id] || { versuche: 0, bester: 0, letzter: 0 };
    a.letzter = 0; S.aussprache[k.id] = a; speichern();
    toast("Gemerkt – der Satz kommt öfter wieder.");
    sprechenZeigen();
  };
  q("navweiter").onclick = () => {
    if (letzter) return sprechenFertig();
    if (nochmal) {
      sprechen.wieder[k.id] = (sprechen.wieder[k.id] || 0) + 1;
      sprechen.liste.push(k); if (sprechen.modi) sprechen.modi.push("gedaechtnis");
    }
    wechsel((sprechen.pos + 1) % sprechen.liste.length);
  };
  q("zurueck").onclick = () => wechsel(Math.max(0, sprechen.pos - 1));
}

// ---------- Frage-Antwort-Übung (Gespräch) ----------
// Antwortmuster in Bausteine zerlegen (Schreibweise siehe data/gespraech.js)
function musterBauen(text) {
  return (text.match(/\[[^\]]+\]|\{\w+\}|\S+/g) || []).map((tok) => {
    const frei = tok.match(/^\{(\w+)\}$/);
    if (frei) return { frei: true, art: frei[1], min: frei[1] === "rest" ? 0 : 1, max: frei[1] === "zahl" || frei[1] === "name" ? 3 : frei[1] === "rest" ? 8 : 4 }; // {rest} wird auf echtes Italienisch geprüft, darf daher länger sein
    const opt = /^\[.*\]$/.test(tok), inner = opt ? tok.slice(1, -1) : tok;
    const seq = inner.includes("|") ? [inner.split("|").map(normWort).filter(Boolean)] : woerterVon(inner).map((t) => [t.n]);
    return { opt, seq };
  }).filter((m) => m.frei || m.seq.length);
}
// Alle italienischen Wörter, die die App kennt (aus Karten, Sätzen, Antworten, Wörterbuch, Verbformen) – für die
// Prüfung freier Stellen: {rest} muss Italienisch sein (nicht Deutsch oder Unsinn), {zahl} muss eine Zahl sein.
let BEKANNTE_WOERTER = null, ZAHL_WOERTER = null;
function bekannteWoerter() {
  if (BEKANNTE_WOERTER) return BEKANNTE_WOERTER;
  const s = new Set(), add = (t) => t && woerterVon(String(t)).forEach((w) => s.add(w.n));
  ALLE_KARTEN.forEach((k) => add(k.it)); SAETZE_LISTE.forEach((x) => add(x.it));
  GESPRAECH.forEach((t) => t.fragen.forEach((q) => { add(q.f); add(q.b); q.m.forEach((m) => add(m.replace(/[\[\]{}|]/g, " "))); }));
  woerterbuchListe().forEach((e) => { add(e.it); const vf = verbFormen(e); if (vf) vf.formen.forEach(add); });
  ALLE_VERBEN.forEach((v) => konjugiere(v).forEach(add));
  DIALOGE.forEach((d) => add(String(d.text).split("\n").map((z) => z.split("|")[1] || "").join(" ")));
  Object.values(LUECKEN).forEach((set) => set.saetze.forEach((x) => add(lueckeFuellen(x.s, x.a))));
  return (BEKANNTE_WOERTER = s);
}
function istZahlwort(w) {
  if (!ZAHL_WOERTER) { ZAHL_WOERTER = new Set(); for (let n = 0; n <= 2100; n++) ZAHL_WOERTER.add(normWort(zahlwort(n))); }
  return ZAHL_WOERTER.has(w);
}
function freiOk(m, woerter) {
  if (m.art === "zahl") return woerter.every((w) => istZahlwort(w) || w === "anni" || w === "e");
  if (m.art === "rest") {
    const unbekannt = woerter.filter((w) => !bekannteWoerter().has(w) && !istZahlwort(w)).length;
    return unbekannt === 0 || (woerter.length >= 3 && unbekannt === 1); // ein unbekanntes Wort (z. B. ein Name) in längeren Antworten ist ok
  }
  return true; // {x} und {name}: Namen, Orte usw. – alles erlaubt
}
function musterPasst(M, T, i = 0, j = 0) {
  if (i === M.length) return j === T.length;
  const m = M[i];
  if (m.frei) {
    for (let n = m.min; n <= m.max && j + n <= T.length; n++) if (freiOk(m, T.slice(j, j + n)) && musterPasst(M, T, i + 1, j + n)) return true;
    return false;
  }
  if (m.opt && musterPasst(M, T, i + 1, j)) return true;
  const ok = m.seq.every((alts, k) => j + k < T.length && alts.includes(T[j + k]));
  return ok && musterPasst(M, T, i + 1, j + m.seq.length);
}
const GESPRAECH_THEMEN = GESPRAECH.map((t, ti) => ({ ...t, id: "g" + ti, fragen: t.fragen.map((q) => ({ ...q, key: "dialog:" + (q.id || q.f), muster: q.m.map(musterBauen) })) }));
const ALLE_FRAGEN = GESPRAECH_THEMEN.flatMap((t) => t.fragen);
// Antworten, die man selbst als richtig markiert hat (auf diesem Gerät), in vereinfachter Schreibweise
const antwortNorm = (t) => woerterVon(t).map((x) => x.n).join(" ");
function eigeneAntworten(key) {
  const abgelehnt = ((window.ABGELEHNTE_ANTWORTEN || {})[key] || []).map(antwortNorm);
  return ((S.eigeneAntworten || {})[key] || []).filter((a) => !abgelehnt.includes(a));
}
function pruefeAntwort(q, texte) {
  for (const t of texte) {
    const T = woerterVon(t).map((x) => x.n);
    if (T.length && q.muster.some((M) => musterPasst(M, T))) return { stufe: "richtig", text: t };
    if (T.length && eigeneAntworten(q.key).includes(T.join(" "))) return { stufe: "richtig", text: t, eigene: true };
  }
  const beste = texte.map((t) => ({ t, v: vergleiche(q.b, t) })).sort((a, b) => b.v.prozent - a.v.prozent)[0];
  return { stufe: beste.v.prozent >= 70 ? "fast" : "falsch", text: beste.t, vergleich: beste.v };
}

let gespraech = null;
function gespraechMenue() {
  setzeKopf("Frage & Antwort", "start");
  const f = (fragen) => fragen.filter((q) => { const g = S.grammatik[q.key]; return g && g.faellig <= Date.now(); }).length;
  const z = (n) => (n ? ` · <b>${n} zum Wiederholen</b>` : "");
  zeige(`
    <p>Die App stellt eine Frage auf Italienisch – du antwortest auf Italienisch, gesprochen 🎤 oder getippt.</p>
    <div class="meldung info">ℹ️ Die App kennt für jede Frage typische Antworten (z. B. „Mi chiamo …“ mit beliebigem Namen). Eine ungewöhnliche, aber richtige Antwort erkennt sie vielleicht nicht – dann tippst du auf „❓ War meine Antwort richtig?“. Die Antwort wird geprüft, die Rückmeldung kommt ins 💬 Postfach.</div>
    ${umschalter("gtext", S.einstellungen.gespraechText ? "ja" : "nein", [["ja", "Frage lesen + hören"], ["nein", "Frage nur hören"]])}
    <button class="btn zweit voll" data-gehe="rueckmeldungen" style="margin-bottom:10px">📬 Postfach – Rückmeldungen von Claude${neueNachrichten() ? ` – <b>${neueNachrichten()} neu</b>` : ""}</button>
    <button class="btn voll" id="alle">🎲 10 Fragen aus allen Themen</button>
    <h2>Themen</h2>
    <div class="liste">${GESPRAECH_THEMEN.map((t) => `<button class="zeile" data-gehe="gespraech/${t.id}"><span class="sym">💬</span><span class="mitte">${esc(t.thema)}<small>${t.fragen.length} Fragen${z(f(t.fragen))}</small></span><span class="pfeil">›</span></button>`).join("")}</div>`);
  $app.querySelectorAll("#gtext button").forEach((b) => (b.onclick = () => { S.einstellungen.gespraechText = b.dataset.w === "ja"; speichern(); ohneSprung(gespraechMenue); }));
  const starten = (fragen, n) => {
    gespraech = { liste: gZiehen(fragen, (q) => q.key, n), pos: 0 };
    neueFrage(); geheZu("gespraech-ueben");
  };
  document.getElementById("alle").onclick = () => starten(ALLE_FRAGEN, 10);
  $app.querySelectorAll("[data-gthema]").forEach((b) => (b.onclick = () => { const t = GESPRAECH_THEMEN.find((x) => x.id === b.dataset.gthema); starten(t.fragen, t.fragen.length); }));
}
function neueFrage() { Object.assign(gespraech, { vorbelegt: "", ergebnis: null, gewertet: false, korrigiert: false, gesendet: "", textGezeigt: false, deGezeigt: false, tippGezeigt: false, vorgelesen: false, status: "", nichtGewusst: false, alsRichtigGezaehlt: false, sicher: false }); }
function gespraechZeigen() {
  if (!gespraech) return abgelaufen("gespraech");
  setzeKopf("Frage & Antwort", "gespraech");
  if (gespraech.pos >= gespraech.liste.length) {
    zeige(`<div class="karte"><div class="wort">🎉 Bravo!</div><p>Du hast ${gespraech.liste.length} Fragen beantwortet.</p></div>
      ${schrittFertig() ? heuteWeiterKnopf() : `<div class="reihe"><button class="btn" data-zurueck="${gespraech.zurueck || "gespraech"}">${gespraech.zurueck ? "Zurück" : "Zurück zu den Themen"}</button><button class="btn zweit" data-heim="1">Startseite</button></div>`}`);
    gespraech = null; return;
  }
  const q = gespraech.liste[gespraech.pos], g = gespraech, e = g.ergebnis;
  const frageSichtbar = S.einstellungen.gespraechText || g.textGezeigt || !!e;
  const uk = (name) => $app.querySelector(`[data-uk="${name}"]`);
  const art = e ? (e.stufe === "richtig" ? "gut" : e.stufe === "fast" ? "info" : "schlecht") : null;
  const kopfText = e ? (e.stufe === "richtig" ? (e.eigene ? "✅ Richtig – diese Antwort hast du als richtig markiert." : "✅ Richtig – gute Antwort!") : e.stufe === "fast" ? "🟠 Fast – vergleiche mit der Beispielantwort." : "❌ Das passt noch nicht.") : "";
  const woerter = e && e.stufe === "fast" && e.vergleich ? `<div class="woerter">${e.vergleich.woerter.map((w) => `<span class="w-${w.art}">${esc(w.wort)}${(w.art === "fast" || w.art === "falsch") ? `<small>du: ${esc(w.gehoert)}</small>` : ""}</span>`).join("")}</div>` : "";
  zeige(uebungsKarte({
    fortschritt: [g.pos + 1, g.liste.length],
    inhalt: `<div class="uk-kopf">🗣️ Die Frage:</div>
      ${frageSichtbar ? `<div class="uk-haupt">${esc(q.f)}</div>` : `<div class="leise">(nur hören)</div>`}
      <div class="uk-ton">${lautBtn(q.f)}${langsamBtn(q.f)}</div>
      <div class="reihe" style="justify-content:center;margin:0">${frageSichtbar ? "" : `<button class="btn zweit" data-uk="textzeigen">Text zeigen</button>`}${g.deGezeigt ? `<div class="leise" style="align-self:center">🇩🇪 ${esc(q.de)}</div>` : `<button class="btn zweit" data-uk="dezeigen">🇩🇪 Übersetzung</button>`}</div>
      ${!e ? (g.tippGezeigt ? `<div class="uk-hinweis">💡 Zum Beispiel: <b>${esc(q.b)}</b><br><span class="leise">${esc(q.bde)}</span></div>` : `<button class="btn zweit" data-uk="tipp">💡 Beispielantwort zeigen</button>`) : ""}`,
    geloest: !!e,
    loesung: e ? `<div class="leise" style="font-size:15px;font-weight:400">${e.stufe === "richtig" ? "Eine weitere mögliche Antwort:" : "Beispielantwort:"}</div>${esc(q.b)}<div class="leise" style="font-size:16px;font-weight:400">${esc(q.bde)}</div><div class="uk-ton" style="margin-top:4px">${lautBtn(q.b)}${langsamBtn(q.b)}</div>` : null,
    nach: e ? `${rueckmeldungenZu(q.key).slice(0, 1).map(rueckmeldungHtml).join("")}` : "",
    meldung: e ? { art, ok: art === "gut", text: `<b>${kopfText}</b>`, extra: `<p class="leise" style="text-align:center;margin-bottom:2px">Deine Antwort – du kannst sie ändern:</p><div class="reihe uk-tippen"><textarea rows="2" data-uk="korrektur" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${esc(e.text)}</textarea><button class="btn zweit" data-uk="neupruefen">Neu prüfen</button></div>${woerter}` } : null,
    antwort: e ? null : { art: "tippen", wert: g.vorbelegt || "", zeilen: 2, mikro: !!SR, platzhalter: "Antwort eintippen …" },
    aktionen: { id: q.key, paarHtml: gQuizKnoepfe(q.key), nochmal: e ? "nochmalAntworten" : null, pruefen: e ? e.text : null, pruefenKlick: "warrichtig", fehlerKey: e && e.fehlerKey },
    nichtGewusst: true, nichtGewusstText: g.nichtGewusst ? "✓ Gemerkt" : null,
    nav: { zurueck: g.pos > 0, weiter: e ? "Weiter ›" : "Überspringen ›", primaer: !!e }
  }));
  if (!g.vorgelesen) { g.vorgelesen = true; setTimeout(() => sprich(q.f), 300); }
  const auswerten = (texte) => {
    const r = pruefeAntwort(q, texte);
    g.ergebnis = r;
    antwortProtokollieren(q, r);
    if (r.stufe !== "richtig") { fehlerAusText(q.b, r.text, true); r.fehlerKey = fehlerLoggen({ q: "gespraech", id: q.key, ziel: q.b, frage: q.f, ein: r.text }); } // z. B. „Abito vicino di Monaco“ → „di statt a“
    if (!g.gewertet) { g.gewertet = true; g.alsRichtigGezaehlt = r.stufe === "richtig"; gBewerte(q.key, g.alsRichtigGezaehlt); } else geuebt();
    gespraechZeigen();
    setTimeout(() => sprich(r.stufe === "richtig" ? "Bravo!" : q.b), 400);
  };
  const klick = (name, fn) => { const el = uk(name) || document.getElementById(name); if (el) el.onclick = fn; };
  klick("textzeigen", () => { g.textGezeigt = true; gespraechZeigen(); });
  klick("dezeigen", () => { g.deGezeigt = true; gespraechZeigen(); });
  klick("tipp", () => { g.tippGezeigt = true; gespraechZeigen(); sprich(q.b); });
  // Vor und zurück: der Stand jeder Frage (Antwort, Ergebnis …) wird gemerkt und beim Zurückkommen wieder angezeigt
  const FELDER = ["vorbelegt", "ergebnis", "gewertet", "korrigiert", "gesendet", "textGezeigt", "deGezeigt", "tippGezeigt", "vorgelesen", "status", "nichtGewusst", "alsRichtigGezaehlt", "sicher"];
  const wechseln = (neu) => {
    g.staende = g.staende || {};
    g.staende[g.pos] = Object.fromEntries(FELDER.map((f) => [f, g[f]]));
    g.pos = neu; neueFrage();
    if (g.staende[neu]) Object.assign(g, g.staende[neu], { vorgelesen: true });
    gespraechZeigen();
  };
  klick("navweiter", () => wechseln(g.pos + 1));
  klick("zurueck", () => wechseln(g.pos - 1));
  // ✓ Sitzt und 🗃️ Aussortieren (Schalter, wie bei den Grammatik-Aufgaben)
  $app.querySelectorAll("[data-qgsitzt],[data-qgaus]").forEach((b) => (b.onclick = () => { if (b.dataset.qgsitzt) gSitztUmschalten([q.key]); else gAusUmschalten([q.key]); gespraechZeigen(); }));
  klick("nichtgewusst", () => {
    if (g.nichtGewusst) return toast("Schon gemerkt – die Frage kommt öfter wieder.", 2500);
    g.nichtGewusst = true;
    if (!g.gewertet) { g.gewertet = true; gBewerte(q.key, false); }
    else if (g.alsRichtigGezaehlt) { // schon als richtig gezählt → zurücknehmen
      const st = S.grammatik[q.key];
      if (st) { st.richtig = Math.max(0, st.richtig - 1); st.falsch++; st.intervall = 0; st.faellig = Date.now(); speichern(); }
    }
    g.alsRichtigGezaehlt = false;
    weissNichtMorgen({ gKey: q.key }, () => {}); // 🤷: nächste Wiederholung in einem Tag
    if (!g.ergebnis) g.tippGezeigt = true; // Beispielantwort zeigen
    toast("Gemerkt – die Frage kommt öfter wieder.");
    gespraechZeigen();
    if (!g.ergebnis) sprich(q.b);
  });
  klick("nochmalAntworten", () => { g.vorbelegt = g.ergebnis ? g.ergebnis.text : ""; g.ergebnis = null; g.status = ""; gespraechZeigen(); });
  klick("neupruefen", () => { const t = (uk("korrektur") || {}).value || ""; if (t.trim()) auswerten([t]); });
  klick("warrichtig", () => {
    // Nicht sofort als richtig zählen – die Antwort geht zur Prüfung ins Postfach; ist sie richtig, erkennt die App sie ab der nächsten Version
    const text = (g.ergebnis.text || "").trim();
    if (text && g.gesendet === text) return toast("Diese Antwort ist schon zur Prüfung geschickt – die Rückmeldung kommt ins 💬 Postfach.", 3000);
    g.korrigiert = true; g.gesendet = text; // der Knopf bleibt immer da – auch bei „richtig“ und nach einer geänderten Antwort
    if (text) antwortZurPruefung(q, text);
    g.ergebnis = { ...g.ergebnis, gefragt: true }; gespraechZeigen();
  });
  const feld = uk("feld");
  if (feld) {
    const pruefen = () => { if (feld.value.trim()) auswerten([feld.value]); };
    feld.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); pruefen(); } };
    klick("pruefen", pruefen);
  }
  mikrofonVerdrahten({ knopf: uk("mikro"), status: uk("status"), feld, lang: true, ergebnis: auswerten });
}

// ---------- Hör-Dialoge ----------
const DIALOG_LISTE = DIALOGE.map((d) => {
  const zeilen = String(d.text).split("\n").map((z) => z.trim()).filter((z) => z.includes("|"))
    .map((z) => { const [wer, it, de] = z.split("|").map((s) => s.trim()); return { wer, it, de }; });
  const sprecher = [...new Set(zeilen.map((z) => z.wer))];
  return { ...d, zeilen, sprecher, key: "dlg:" + d.id };
});
const dialogGemacht = (d) => !!S.grammatik[d.key];
let dialogAnsicht = { text: false, de: false, offen: new Set(), langsam: false, laeuft: false };
function dialogeMenue() {
  setzeKopf("Hör-Dialoge", "start");
  zeige(`
    <p>Kurze Alltagsgespräche zum Anhören. Erst <b>nur hören</b> und verstehen versuchen, dann den Text aufdecken, zum Schluss drei Fragen beantworten.</p>
    <div class="liste">${DIALOG_LISTE.map((d) => {
      const g = S.grammatik[d.key];
      const stand = !g ? "neu" : g.faellig <= Date.now() ? "<b>zum Wiederholen</b>" : "✓ gemacht";
      return `<button class="zeile" data-gehe="dialog/${d.id}"><span class="sym">${d.icon}</span><span class="mitte">${esc(d.titel)}<small>${esc(d.situation)} · ${stand}</small></span><span class="pfeil">›</span></button>`;
    }).join("")}</div>`);
}
function dialogStimme(d, wer) {
  const i = d.sprecher.indexOf(wer);
  const it = stimmen.filter((v) => v.lang === "it-IT");
  const auswahl = it.length >= 2 ? it : stimmen;
  return { voice: auswahl.length ? auswahl[i % auswahl.length] : null, pitch: auswahl.length >= 2 ? 1 : (i % 2 ? 0.8 : 1.15) };
}
function dialogAbspielen(d, ab, nurEine) {
  if (!TTS) return toast("Dieses Gerät kann nicht vorlesen.");
  const meinLauf = (dialogAnsicht.lauf = (dialogAnsicht.lauf || 0) + 1); // ältere Abläufe stoppen sich dann selbst
  speechSynthesis.cancel();
  dialogAnsicht.laeuft = true;
  let i = ab;
  const markieren = (n) => document.querySelectorAll("[data-zeile]").forEach((el) => el.classList.toggle("aktiv", +el.dataset.zeile === n));
  const naechste = () => {
    if (dialogAnsicht.lauf !== meinLauf) return;
    if (!dialogAnsicht.laeuft || i >= d.zeilen.length || (nurEine && i > ab)) { dialogAnsicht.laeuft = false; markieren(-1); knopfAktualisieren(); return; }
    const z = d.zeilen[i], st = dialogStimme(d, z.wer);
    const u = new SpeechSynthesisUtterance(z.it);
    u.lang = "it-IT"; if (st.voice) u.voice = st.voice; u.pitch = st.pitch;
    u.rate = dialogAnsicht.langsam ? 0.65 : S.einstellungen.tempo;
    markieren(i);
    u.onend = u.onerror = () => { i++; setTimeout(naechste, nurEine ? 0 : 450); };
    speechSynthesis.speak(u);
  };
  const knopfAktualisieren = () => { const k = document.getElementById("abspielen"); if (k) k.textContent = dialogAnsicht.laeuft ? "⏹ Stopp" : "▶ Ganzen Dialog abspielen"; };
  knopfAktualisieren();
  naechste();
}
function dialogZeigen(id) {
  const d = DIALOG_LISTE.find((x) => x.id === id);
  if (!d) return geheZu("dialoge");
  if (dialogAnsicht.id !== id) dialogAnsicht = { id, text: false, de: false, offen: new Set(), langsam: false, laeuft: false };
  const A = dialogAnsicht;
  setzeKopf(d.titel, "dialoge");
  zeige(`
    <div class="frage" style="text-align:left"><div class="leise">${d.icon} Situation</div><div>${esc(d.situation)}</div></div>
    <div class="reihe">
      <button class="btn" id="abspielen">${A.laeuft ? "⏹ Stopp" : "▶ Ganzen Dialog abspielen"}</button>
    </div>
    ${umschalter("tempo", A.langsam ? "langsam" : "normal", [["normal", "Normal"], ["langsam", "🐢 Langsam"]])}
    ${umschalter("anzeige", A.de ? "de" : A.text ? "it" : "nichts", [["nichts", "Nur hören"], ["it", "Italienisch"], ["de", "+ Deutsch"]])}
    <p class="leise">Tipp: Erst ein- oder zweimal nur hören. Eine Zeile antippen spielt sie einzeln ab${A.text ? "" : nurHoeren() ? " – 👁️ zeigt ihren Text" : " und deckt sie auf"}.</p>
    ${nurHoerenSchalter()}
    <div class="liste">${d.zeilen.map((z, i) => {
      const zeigeIt = A.text || A.offen.has(i);
      return `<div class="eintrag dialogzeile" data-zeile="${i}" style="cursor:pointer;align-items:flex-start">
        <div class="mitte"><div class="leise" style="font-size:14px">${esc(z.wer)}</div>
        <div class="it">${zeigeIt ? esc(z.it) : nurHoeren() ? `<span class="leise">• • • (antippen = hören)</span> <button class="btn zweit klein-btn" data-zeigezeile="${i}">👁️ Text</button>` : `<span class="leise">• • • (antippen)</span>`}</div>
        ${A.de && zeigeIt ? `<div class="de">${esc(z.de)}</div>` : ""}</div></div>`;
    }).join("")}</div>
    <button class="btn voll" id="fragen" style="margin-top:14px">❓ Fragen zum Dialog beantworten</button>`);
  document.getElementById("abspielen").onclick = () => {
    if (A.laeuft) { A.laeuft = false; speechSynthesis.cancel(); ohneSprung(() => dialogZeigen(id)); } else dialogAbspielen(d, 0);
  };
  $app.querySelectorAll("#tempo button").forEach((b) => (b.onclick = () => { A.langsam = b.dataset.w === "langsam"; ohneSprung(() => dialogZeigen(id)); }));
  nurHoerenVerdrahten(() => dialogZeigen(id));
  $app.querySelectorAll("#anzeige button").forEach((b) => (b.onclick = () => { A.text = b.dataset.w !== "nichts"; A.de = b.dataset.w === "de"; ohneSprung(() => dialogZeigen(id)); }));
  $app.querySelectorAll("[data-zeigezeile]").forEach((b) => (b.onclick = (ev) => { ev.stopPropagation(); A.offen.add(+b.dataset.zeigezeile); ohneSprung(() => dialogZeigen(id)); }));
  $app.querySelectorAll("[data-zeile]").forEach((el) => (el.onclick = () => {
    const i = +el.dataset.zeile;
    if (!A.offen.has(i) && !nurHoeren()) { A.offen.add(i); ohneSprung(() => dialogZeigen(id)); } // bei 🙈 Nur hören: antippen spielt nur ab
    A.laeuft = false; dialogAbspielen(d, i, true);
  }));
  document.getElementById("fragen").onclick = () => {
    A.laeuft = false; if (TTS) speechSynthesis.cancel();
    const aufgaben = d.fragen.map((f) => ({
      frage: `<div class="leise">${d.icon} ${esc(d.titel)}</div><div style="font-size:21px;font-weight:600">${esc(f.f)}</div>`,
      optionen: mischen(f.o), richtig: f.o[f.r], erklaerung: f.o[f.r]
    }));
    quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: heuteAktiv === "dialog" ? "heute" : "dialoge", titel: d.titel, nochmal: "dialog/" + d.id,
      beimEnde: (p, n) => gBewerte(d.key, p === n) });
  };
}

// ---------- Weitere Grammatik-Übungen: Lückensätze und Zahlen ----------
// Setzt die Antwort in die Lücke(n): „a … in“ füllt zwei Lücken nacheinander, ein einzelnes Wort alle Lücken
function lueckeFuellen(s, a) {
  const teile = String(a).split(" … "); let i = 0;
  return s.replace(/___/g, () => teile[Math.min(i++, teile.length - 1)]);
}
function lueckeAufgabe(setId, x) {
  const set = LUECKEN[setId], key = "lk:" + setId + ":" + x.s;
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
// Übungs-Topf einer Lektion (oder einer einzelnen Übung): Liste von { key, bau }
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
  const st = gStand(key).art, sitzt = st === "sitzt", aus = st === "aus";
  return (sitztErsatz || `<button class="btn zweit b-sicher${sitzt ? " an" : ""}" data-qgsitzt="${esc(key)}">${sitzt ? "✓ Sitzt" : "☐ Sitzt"}<small>${sitzt ? "antippen = wieder normal üben" : "kommt erst in 120 Tagen wieder"}</small></button>`) + `<button class="btn zweit b-aussort${aus ? " an" : ""}" data-qgaus="${esc(key)}">🗃️ ${aus ? "Aussortiert" : "Aussortieren"}<small>${aus ? "antippen = wieder aufnehmen" : "kommt nie wieder"}</small></button>`;
}
function grammatikTopf(specs, themen) {
  const topf = [];
  specs.forEach((sp, gi) => {
    if (sp.verben) sp.verben.forEach((inf) => {
      const v = ALLE_VERBEN.find((x) => x.inf === inf); if (!v) return;
      [0, 1, 2, 3, 4, 5].forEach((p) => topf.push({ gruppe: gi, key: `verb:${inf}:${p}`, bau: () => gStufe(verbAufgabe(v, p), `verb:${inf}:${p}`, "wort") }));
      VERB_SAETZE.filter((x) => x.inf === inf).forEach((x) => topf.push({ gruppe: gi, key: "vsatz:" + x.s, bau: () => vsatzAufgabe(x) }));
    });
    if (sp.artikel) {
      let liste = themen ? ARTIKEL_NOMEN.filter((a) => themen.includes(a.thema)) : ARTIKEL_NOMEN;
      if (liste.length < 6) liste = ARTIKEL_NOMEN;
      liste.forEach((a) => topf.push({ gruppe: gi, key: "art:" + a.ganz, bau: () => gStufe(artikelAufgabe(a), "art:" + a.ganz, "wort") }));
    }
    if (sp.ce) CE_CI_SONO.forEach((x) => topf.push({ gruppe: gi, key: "ce:" + x.s, bau: () => gStufe(ceAufgabe(x), "ce:" + x.s, "satz") }));
    if (sp.zahlen) ZAHLEN_POOL.forEach((n) => topf.push({ gruppe: gi, key: "zahl:" + n, bau: () => zahlAufgabe(n) }));
    if (sp.luecke && LUECKEN[sp.luecke]) LUECKEN[sp.luecke].saetze.forEach((x) => topf.push({ gruppe: gi, key: "lk:" + sp.luecke + ":" + x.s, bau: () => gStufe(lueckeAufgabe(sp.luecke, x), "lk:" + sp.luecke + ":" + x.s, "satz") }));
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
const THEMEN_UEBEN = [
  { id: "zahlen", sym: "🔢", name: "Zahlen", gruppen: ["zahlen", "p_zahlen"] },
  { id: "mengen", sym: "⚖️", name: "Mengen, Grad & Maße", gruppen: ["menge", "p_mengen"] },
  { id: "uhrzeit", sym: "🕐", name: "Uhrzeit", gruppen: ["zeit"], filter: /\b(ora|ore|orario|mezzo|mezza|quarto|mezzogiorno|mezzanotte|minut\w*|presto|tardi)\b/i },
  { id: "tage", sym: "📅", name: "Tage, Monate & Zeitangaben", gruppen: ["zeit", "p_zeit_mal"] },
  { id: "wetter", sym: "🌦️", name: "Wetter & Natur", gruppen: ["wetter"] },
  { id: "farben", sym: "🎨", name: "Farben & Eigenschaften", gruppen: ["farben"] },
  { id: "familie", sym: "👨‍👩‍👧", name: "Familie & Personen", gruppen: ["personen"] },
  { id: "fragen", sym: "❓", name: "Fragewörter & Verbindungswörter", gruppen: ["fragen", "verbindung"] },
  { id: "essen", sym: "🍝", name: "Essen & Restaurant", gruppen: ["restaurant", "p_restaurant"] },
  { id: "nahrung", sym: "🥖", name: "Grundnahrungsmittel", gruppen: ["grundnahrung"] },
  { id: "essentrinken", sym: "🍎", name: "Essen & Trinken", gruppen: ["essen", "trinken", "p_essen_trinken"] },
  { id: "einkaufen", sym: "🛍️", name: "Einkaufen & Kleidung", gruppen: ["einkaufen", "kleidung", "p_einkaufen"] },
  { id: "weg", sym: "🗺️", name: "Orte & Weg", gruppen: ["stadt", "weg", "wo", "p_weg", "p_aufforderung"] },
  { id: "hoeflich", sym: "🙏", name: "Höflichkeit & Verständigung", gruppen: ["p_hoeflichkeit", "p_verstaendigung"] },
  { id: "reaktionen", sym: "💬", name: "Im Gespräch reagieren", gruppen: ["p_reaktionen"] },
  { id: "reisen", sym: "🧳", name: "Reisen & Hotel", gruppen: ["verkehr", "p_reisen"] },
  { id: "gesundheit", sym: "🩺", name: "Körper & Gesundheit", gruppen: ["koerper", "p_alltag"] },
  { id: "verben", sym: "🔤", name: "Wichtige Verben", gruppen: ["verben"] }
];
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
  return kartenRunde(liste, { antwortArt: S.einstellungen.wdhArt || "beides", zurueck, ersetzen: true });
}

// ---------- Lektionen: aufbauender Lernpfad ----------
const LEKTION_LISTE = LEKTIONEN.map((l, i) => ({ ...l, nr: i + 1 }));
const LEKTION_NACH_ID = Object.fromEntries(LEKTION_LISTE.map((l) => [l.id, l]));

// ---------- Themen: die 12 Lektionen + die früheren „Thema üben“-Themen in einer Liste ----------
// Jedes Thema: alle zugehörigen Karten, „🧭 Thema üben“ (nur dieses Thema, auch neue Karten – zählen zum Tageslimit)
// „✨ Neues entdecken“ bei „Heute üben“ nimmt neue Karten automatisch aus den zuletzt geübten Themen.
const THEMA_ZU_LEKTION = { zahlen: "l2", familie: "l4", essen: "l3", einkaufen: "l6", weg: "l7", uhrzeit: "l8", reisen: "l9", wetter: "l11", gesundheit: "l12" };
const THEMA_DANACH = { l1: ["hoeflich", "reaktionen"], l2: ["mengen", "fragen"], l3: ["nahrung", "essentrinken"], l6: ["farben"], l8: ["tage", "verben"] }; // Themen ohne eigene Lektion: hinter der passenden Lektion
const THEMEN_LISTE = (() => {
  const tNach = Object.fromEntries(THEMEN_UEBEN.map((t) => [t.id, t]));
  const zuL = Object.fromEntries(Object.entries(THEMA_ZU_LEKTION).map(([t, l]) => [l, tNach[t]]));
  const aus = [];
  LEKTION_LISTE.forEach((L) => {
    if (L.id === "l5") return; // „Essen & Restaurant“ ist mit „Im Café“ zu einem Thema zusammengelegt
    let Lm = L;
    if (L.id === "l3") { // Café + Restaurant: Karten, Aufgaben, Fragen und Erklärung beider Lektionen
      const L5 = LEKTION_NACH_ID.l5;
      Lm = { ...L, kern: (L.kern || []).concat(L5.kern || []), themen: [...new Set(L.themen.concat(["lk_l5"], L5.themen))], dialog2: L5.dialog, mitLektionen: ["l5"] };
    }
    aus.push({ id: L.id, sym: L.id === "l7" ? "🗺️" : L.icon, name: THEMA_NAMEN[L.id] || L.titel, L: Lm, T: zuL[L.id] || null });
    (THEMA_DANACH[L.id] || []).forEach((t) => tNach[t] && aus.push({ id: t, sym: tNach[t].sym, name: tNach[t].name, L: null, T: tNach[t] }));
  });
  return aus;
})();
// Themen ohne Lektion: Sammlungen, die sonst in keinem Thema stünden, und „Sonstiges“ für alles, was nicht eindeutig passt
[{ id: "praep", sym: "🔗", name: "Präpositionen & feste Wendungen" }, { id: "fare", sym: "🧩", name: "fare, avere, stare" }, { id: "pron", sym: "👤", name: "Pronomen" },
  { id: "sonstiges", sym: "🧺", name: "Sonstiges" }, { id: "a2", sym: "⏳", name: "Vergangenheit (A2)", ohneA1: true }]
  .forEach((t) => THEMEN_LISTE.push({ id: t.id, sym: t.sym, name: t.name, L: null, T: null, ohneA1: !!t.ohneA1 }));
const THEMA_NACH_ID = Object.fromEntries(THEMEN_LISTE.map((t) => [t.id, t]));
THEMA_NACH_ID.l5 = THEMA_NACH_ID.l3; // alte Kennung „Essen & Restaurant“ führt zum zusammengelegten Thema
// alte „Thema üben“-Kennungen (zahlen, essen …) → Thema
const themaFinden = (id) => THEMA_NACH_ID[id] || (THEMA_ZU_LEKTION[id] && THEMA_NACH_ID[THEMA_ZU_LEKTION[id]]) || null;
// ---------- Jede Karte gehört zu GENAU EINEM Thema ----------
// Das Thema bestimmt sich nach der Gruppe, aus der die Karte stammt (Karte.thema). Wörter aus Phrasen (Gruppe „wb“) kommen in das Thema der
// Phrase, in der sie am häufigsten vorkommen. Was nicht eindeutig passt, landet in „Sonstiges“. Jedes Thema hat zwei Kartengruppen: Wörter und Phrasen.
const GRUPPE_THEMA = {
  verbindung: "fragen", fragen: "fragen", wo: "l7", zahlen_zusatz: "l2", zahlen: "l2", p_zahlen: "l2", menge: "mengen", p_mengen: "mengen",
  personen: "l4", zeit: "tage", p_zeit_mal: "tage", farben: "farben", essen: "essentrinken", trinken: "essentrinken", p_essen_trinken: "essentrinken",
  grundnahrung: "nahrung", restaurant: "l3", p_restaurant: "l3", einkaufen: "l6", kleidung: "l6", p_einkaufen: "l6", stadt: "l7", weg: "l7", p_weg: "l7",
  p_esgibt: "l7", verkehr: "l9", p_reisen: "l9", haus: "l10", koerper: "l12", wetter: "l11", freizeit: "l11", verben: "verben",
  p_verstaendigung: "hoeflich", p_hoeflichkeit: "hoeflich", p_reaktionen: "reaktionen", p_praep: "praep", p_fare: "fare", p_pron: "pron", p_a2_vergangenheit: "a2",
  lk_l1: "l1", grundwoerter: "l1", p_begruessung: "l1", lk_l2: "l2", lk_l3: "l3", lk_l5: "l3", lk_l4: "l4", lk_l6: "l6", lk_l7: "l7", lk_l8: "l8", lk_l9: "l9", lk_l10: "l10", lk_l11: "l11", lk_l12: "l12"
};
// „Alltag & Notfall“ ist gemischt: Uhrzeit, Wetter, Befinden/Notfall und Höfliches gehören in verschiedene Themen
const ALLTAG_THEMA = { "Ho fame.": "l12", "Ho sete.": "l12", "Sono stanco.": "l12", "Aiuto!": "l12", "Chiami un medico!": "l12", "Mi sento male.": "l12", "Mi fa male la testa.": "l12", "Che ore sono?": "l8", "Sono le tre.": "l8", "Che tempo fa?": "l11", "Fa caldo.": "l11", "Fa freddo.": "l11", "Non c'è problema.": "reaktionen", "Va bene, grazie.": "reaktionen", "Mi piace molto.": "reaktionen" };
const WB_SONDER = { "il papà": "l4", "la sorellina": "l4", "il dito": "l12", "fare male": "l12", "farsi male": "l12" }; // Wörter aus Phrasen, die in keinem Satz vorkommen
function themaFuerKarte(k) {
  if (k.thema === "p_alltag") return ALLTAG_THEMA[k.it] || (k.lektion && GRUPPE_THEMA["lk_" + k.lektion]) || "sonstiges"; // gemischte Gruppe: bekannte Karten fest, eigene nach ihrer Lektion
  if (k.thema === "p_aufforderung") return /destra|sinistra|dritto|strada|vada|giri|gira\b|prend|va'/i.test(k.it) ? "l7" : "hoeflich"; // Wegbeschreibung oder Einladung
  if (GRUPPE_THEMA[k.thema]) return GRUPPE_THEMA[k.thema];
  if (k.thema === "eigen" && k.lektion && GRUPPE_THEMA["lk_" + k.lektion]) return GRUPPE_THEMA["lk_" + k.lektion]; // eigene Karte ohne Gruppe: Thema der Lektion
  return k.thema === "wb" ? null : "sonstiges";
}
let THEMA_KARTEN = null, THEMA_KARTEN_N = -1, WORT_IDS = null, THEMA_VON = null;
function themenZuordnen() {
  if (THEMA_KARTEN && THEMA_KARTEN_N === ALLE_KARTEN.length) return;
  const thema = new Map(), offen = [];
  ALLE_KARTEN.forEach((k) => { const t = themaFuerKarte(k); if (t && THEMA_NACH_ID[t]) thema.set(k.id, t); else offen.push(k); });
  const norm = (s) => s.toLowerCase().replace(/[’`´]/g, "'");
  const saetze = ALLE_KARTEN.filter((k) => thema.has(k.id)).map((k) => ({ t: thema.get(k.id), s: " " + norm(k.it).replace(/[.,;:!?«»"()]/g, " ").replace(/\s+/g, " ") + " " }));
  offen.forEach((k) => {
    const formen = norm(k.it).split("/").map((f) => f.trim()).filter(Boolean);
    let t = "sonstiges";
    if (k.thema === "wb") {
      if (formen.length && formen.every((f) => PRAEP_WOERTER.has(f))) t = "praep";
      else if (formen.length && formen.every((f) => PRONOMEN_WOERTER.has(f))) t = "pron";
      else {
        // Suchwörter: Wortstämme ohne Artikel (la mamma → „mamm“ passt zu „mamma“ und „mamme“); es müssen alle Stämme im Satz vorkommen
        const stimmen = {}, artikel = new Set(["il", "lo", "la", "l'", "i", "gli", "le", "un", "uno", "una", "un'", "di", "a", "da", "in", "per", "con"]);
        formen.forEach((f) => {
          const stamm = f.replace(/[.,;:!?]/g, " ").split(/\s+/).map((w) => w.replace(/^(l'|un'|d')/, "")).filter((w) => w && !artikel.has(w)).map((w) => (w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w)).filter((w) => w.length >= 3);
          if (!stamm.length) return;
          const res = stamm.map((w) => new RegExp("(^|[^\\p{L}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "u"));
          saetze.forEach((x) => { if (res.every((re) => re.test(x.s))) stimmen[x.t] = (stimmen[x.t] || 0) + 1; });
        });
        t = Object.keys(stimmen).sort((a, b) => stimmen[b] - stimmen[a])[0] || WB_SONDER[k.it] || (/^\p{L}+(are|ere|ire|arsi|ersi|irsi)$/u.test(k.it.trim()) ? "verben" : "sonstiges"); // sonst: einzelne Verben → Verben, der Rest → Sonstiges
      }
    }
    thema.set(k.id, t);
  });
  // Wort oder Phrase: Ein „Wort“ ist, was auf Deutsch ein Wort ist (fare la spesa = einkaufen, il numero di telefono = die Telefonnummer),
  // ein einzelnes italienisches Wort oder Artikel + Nomen (il caffè macchiato). Sätze und Fragen (mit . ? !) sind immer Phrasen.
  const artikelDe = /^(der|die|das|ein|eine|einen|einem|einer|dem|den|des)\s+/i;
  const deEinWort = (de) => { const alt = de.replace(/\([^)]*\)/g, "").split(/[\/,;]/).map((s) => s.trim().replace(artikelDe, "").replace(/^(sich|zu)\s+/i, "")).filter(Boolean); return alt.length > 0 && alt.every((a) => !/\s/.test(a)); };
  const itWoerter = (it) => it.trim().replace(/\b(l'|un'|d')/gi, "").split(/\s+/).filter((w) => !/^(il|lo|la|i|gli|le|un|uno|una)$/i.test(w));
  const WORT_SONDER = new Set(["né … né", "di nuovo", "al / alla / ai / alle", "dal / dalla", "nel / nella", "sul / sulla"]); // Randfälle, die als Wort gelten
  const istWort = (k) => {
    const it = k.it.trim();
    if (WORT_SONDER.has(it)) return true;
    if (/[.?!…]$/.test(it)) return false;
    return deEinWort(k.de) || itWoerter(it).length === 1 || (/^(il|lo|la|l'|i|gli|le|un|uno|una|un')/i.test(it) && it.split(/\s+/).length <= 3);
  };
  WORT_IDS = new Set(ALLE_KARTEN.filter(istWort).map((k) => k.id)); THEMA_VON = thema; // für Wörterbuch und Phrasenbuch
  THEMA_KARTEN = {};
  THEMEN_LISTE.forEach((Th) => {
    const alle = ALLE_KARTEN.filter((k) => thema.get(k.id) === Th.id), w = alle.filter(istWort), p = alle.filter((k) => !istWort(k));
    THEMA_KARTEN[Th.id] = w.concat(p);
    [["tw_", "Wörter", w], ["tp_", "Phrasen", p]].forEach(([vor, name, ks]) => { GRUPPE_NACH_ID[vor + Th.id] = { id: vor + Th.id, name: Th.name + ": " + name, kurz: name, icon: Th.sym, liste: "", eintraege: ks }; });
  });
  THEMA_KARTEN_N = ALLE_KARTEN.length;
}
// alle Karten eines Themas (auch aussortierte – fürs Üben werden sie herausgefiltert): erst die Wörter, dann die Phrasen
function themaAlleKarten(Th) { themenZuordnen(); return THEMA_KARTEN[Th.id] || []; }
// Thema und Art (Wort oder Phrase) einer Karte – daraus bauen sich Wörterbuch und Phrasenbuch von selbst
const themaVonKarte = (k) => { themenZuordnen(); return THEMA_NACH_ID[THEMA_VON.get(k.id)] || null; };
const istWortKarte = (k) => { themenZuordnen(); return WORT_IDS.has(k.id); };
const themaWahlHtml = (id, wert) => `<select id="${id}" class="themawahl" aria-label="Thema"><option value="">Alle Themen</option>${THEMEN_LISTE.map((t) => `<option value="${t.id}"${t.id === wert ? " selected" : ""}>${t.sym} ${esc(t.name)}</option>`).join("")}</select>`;
function themaStand(Th) {
  const karten = themaAlleKarten(Th);
  const g = lektionGefestigt({ _karten: karten });
  return { gesamt: karten.length, kennen: karten.filter((k) => !istNeu(k.id, "it-de") || istAussortiert(k.id, "it-de")).length, prozent: g.prozent };
}
// Zuletzt geübte Themen: S.themenGeuebt = { Thema: Zeitpunkt } (wird abgeglichen). „✨ Neues entdecken“ bei „Heute üben“
// nimmt neue Karten aus den zuletzt geübten Themen (höchstens 3). Noch nie ein Thema geübt → die ersten Themen der Liste.
const NEU_THEMEN_MAX = 3;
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
    S.neuThemen[Th.id] = { an: !Th.ohneA1 && themaStand(Th).kennen > 0 && ohneAussortierte(themaAlleKarten(Th)).some(ganzNeu), zuletzt: 1 }; neu = true;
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
    <p>Thema antippen = alle Karten des Themas, <b>🧭 Thema üben</b> und <b>✨ neue Karten entdecken</b>. Mit dem <b>Häkchen</b> vorn bestimmst du, aus welchen Themen „Heute üben → Neues entdecken“ neue Karten nimmt (abwechselnd aus allen angehakten Themen).</p>
    <div class="liste">${THEMEN_LISTE.map((Th) => {
      const st = themaStand(Th), f = themaAlleKarten(Th).filter((k) => faellig.has(k.id)).length, g = geuebtText(Th.id);
      return `<button class="zeile g-zeile" data-gehe="thema/${Th.id}"><span class="haken haken-gross" data-neuthema="${Th.id}" role="checkbox" aria-checked="${neuThemaAn(Th.id)}" title="Aus diesem Thema neue Karten bei „Neues entdecken“">${neuThemaAn(Th.id) ? "✓" : ""}</span><span class="sym">${Th.sym}</span><span class="mitte">${esc(Th.name)}<small>${st.kennen} von ${st.gesamt} Karten kennengelernt · ${st.prozent} % sitzen fest${f ? ` · <b>${f} fällig</b>` : ""}${g ? ` · ${g}` : ""}</small>${kursBalken(st.prozent)}</span><span class="pfeil">›</span></button>`;
    }).join("")}</div>
    <p class="leise">Karten, die du bei „Neues entdecken“ oder im Thema kennenlernst, kommen ins Lernen und werden bei „Heute üben“ wie alle anderen wiederholt.</p>
    <h2>Aussortiert</h2>
    <div class="liste"><button class="zeile" data-gehe="aussortiert"><span class="sym">🗃️</span><span class="mitte">Aussortierte Karten<small>${(() => { const n = aussortierteEintraege().length + aussortierteGrammatik().length; return n ? n + (n === 1 ? " Eintrag" : " Einträge") + ", die du nicht mehr lernen musst – ansehen oder zurückholen" : "aktuell keine"; })()}</small></span><span class="pfeil">›</span></button></div>`);
}
// Kartengruppen eines Themas (Lektions-Gruppe, Wortschatz- und Phrasen-Gruppen) – antippen = Gruppe ansehen, „✨ Sinnvoll erweitern“
const themaGruppenIds = (Th) => { themenZuordnen(); return ["tw_", "tp_"].map((v) => v + Th.id).filter((id) => GRUPPE_NACH_ID[id] && GRUPPE_NACH_ID[id].eintraege.length); };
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
    return RICHTUNGEN.filter((r) => richtungOk(k, r)).map((r) => { const z = zustand(k.id, r); return z ? `${RICHTUNG_SYM[r]} ${istAussortiert(k.id, r) ? "🗃️" : STUFEN_NAMEN[stufeVon(z)]}` : ""; }).filter(Boolean).join(" · ") || "✨ neu";
  };
  zeige(`
    <button class="btn voll" id="thUeben" style="min-height:60px;font-size:19px">🧭 Thema üben</button>
    <p class="leise" style="margin-top:4px">Wiederholt die fälligen Karten dieses Themas – genau wie „Heute üben → Wiederholen“. Welche Karte dran ist, entscheidet nur ihr Lernstand.</p>
    ${neueKarten ? `<button class="btn zweit voll" id="thNeu" style="margin-top:8px">✨ Neue Karten entdecken (${neueKarten} neu im Thema)</button><p class="leise" style="margin-top:4px">Bis zu ${EXTRA_NEUE} Karten, jede nur einmal – sie kommen dann ins Lernen. Sie zählen zu deinen neuen Karten des Tages, aber ohne Sperre.</p>` : ""}
    <div class="fortschritt"><span>${st.kennen} von ${st.gesamt} Karten kennengelernt · ${st.prozent} % sitzen fest</span>${kursBalken(st.prozent)}</div>
    ${Th.L && Th.L.dialog ? `<div class="liste" style="margin-top:8px">${[Th.L.dialog, Th.L.dialog2].filter(Boolean).map((did) => { const dd = DIALOG_LISTE.find((x) => x.id === did); return `<button class="zeile" data-gehe="dialog/${did}"><span class="sym">🎧</span><span class="mitte">Hör-Dialog${Th.L.dialog2 && dd ? ": " + esc(dd.titel) : ""}<small>Ein kurzes Gespräch zum Thema</small></span><span class="pfeil">›</span></button>`; }).join("")}</div>` : ""}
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
// Karten einer Lektion = Kernwortschatz (vorhandene Wörter/Sätze, über den italienischen Text gefunden) + eigene Lektions-Gruppe
const KARTE_NACH_TEXT = {};
ALLE_KARTEN.forEach((k) => { if (!k.thema.startsWith("lk_") && !KARTE_NACH_TEXT[k.it]) KARTE_NACH_TEXT[k.it] = k; });
// ---------- Eigene Karten: aus Claudes Vorschlägen per Knopf hinzugefügt ----------
// S.eigeneKarten["eigen:<it>"] = { it, de, gruppe (z. B. p_restaurant), lektion (z. B. l5), zuletzt, geloescht }
// Sie werden beim Start in die passende Phrasen-Gruppe und Lektion einsortiert und kommen sofort zum Üben dran.
const EIGEN_GRUPPE = { id: "eigen", name: "Meine Karten (von Claude vorgeschlagen)", icon: "⭐", liste: "", eintraege: [] };
function eigeneKartenEinbauen() {
  if (!GRUPPE_NACH_ID.eigen) { PHRASEN_GRUPPEN.push(EIGEN_GRUPPE); GRUPPE_NACH_ID.eigen = EIGEN_GRUPPE; }
  Object.entries(S.eigeneKarten || {}).forEach(([id, e]) => {
    if (e.geloescht || KARTE_NACH_ID[id]) return;
    const gruppe = GRUPPE_NACH_ID[e.gruppe] ? e.gruppe : "eigen";
    const k = { it: e.it, de: e.de, id, thema: gruppe, lektion: e.lektion };
    ALLE_KARTEN.push(k); ALLE_PHRASEN.push(k); KARTE_NACH_ID[id] = k;
    if (!KARTE_NACH_TEXT[k.it]) KARTE_NACH_TEXT[k.it] = k;
    GRUPPE_NACH_ID[gruppe].eintraege.push(k);
    if (gruppe !== "eigen") EIGEN_GRUPPE.eintraege.push(k);
    const lg = e.lektion && GRUPPE_NACH_ID["lk_" + e.lektion];
    if (lg && lg !== GRUPPE_NACH_ID[gruppe] && !lg.eintraege.includes(k)) lg.eintraege.push(k); // gehört damit auch zu dieser Lektion (nie doppelt)
  });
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
  const id = "eigen:" + v.it;
  S.eigeneKarten = S.eigeneKarten || {};
  S.eigeneKarten[id] = { it: v.it, de: v.de, gruppe: v.gruppe || "", lektion: v.lektion || "", zuletzt: Date.now() };
  eigeneKartenEinbauen(); karteEinplanen(id); speichern();
  const g = GRUPPE_NACH_ID[KARTE_NACH_ID[id].thema];
  if (v.still) return;
  toast(`➕ Als Karte aufgenommen${g ? " – bei „" + g.name + "“" : ""}. Sie kommt gleich beim Üben dran.`, 3500);
}
// Knopf „Als Karte üben“ – zeigt „✓ ist dabei“, wenn es die Karte schon gibt
function karteKnopf(v, text) {
  const k = karteMitText(v.it), ti = satzTeile(v.it);
  if (k && RICHTUNGEN.some((r) => zustand(k.id, r))) return `<span class="leise rm-dabei">✓ als Karte dabei</span>`;
  if (ti.length > 1 && ti.every((t) => { const x = karteMitText(t); return x && RICHTUNGEN.some((r) => zustand(x.id, r)); })) return `<span class="leise rm-dabei">✓ als Karten dabei</span>`;
  return `<button class="btn zweit rm-karte" data-neukarte="${esc(JSON.stringify({ it: v.it, de: v.de, gruppe: v.gruppe || "", lektion: v.lektion || "" }))}">➕ ${text || "Als Karte üben"}</button>`;
}
function lektionKarten(L) {
  if (!L.kern && !L.neu) return kartenDerThemen(L.themen);
  // über die feste Kennung (bleibt beim Bearbeiten gleich); alte Einträge mit reinem Text gehen zur Sicherheit auch
  const kern = (L.kern || []).map((t) => KARTE_NACH_ID[t] || KARTE_NACH_TEXT[t]).filter(Boolean);
  const eigene = GRUPPE_NACH_ID["lk_" + L.id] ? GRUPPE_NACH_ID["lk_" + L.id].eintraege : [];
  return [...new Map(kern.concat(eigene, wbFuerLektion(L.id), (L.mitLektionen || []).flatMap(wbFuerLektion)).map((k) => [k.id, k])).values()];
}
// Wörterbuch-Karten der ersten Lektion zuordnen, in deren Wörtern/Sätzen sie (oder eine Verbform davon) vorkommen
let WB_ZUORDNUNG = null;
// Kleine Wörter ohne eigenes Thema (Präpositionen und Pronomen kommen mit der Grammatik) und Wörter, die in einem anderen Thema stehen (verweise), werden keiner Lektion zugeordnet
const WB_NICHT_ZUORDNEN = new Set(["qualcosa", "nessuno", "troppo", "basta", "costare", "tuo / tua", "la fretta", "la ragione", "a", "di", "da", "in", "per", "nel / nella", "mi", "ti", "ci", "vi", "si", "te", "mio / mia", "miei / mie", "tuoi / tue", "tutto", "niente", "più", "solo", "così", "abbastanza", "piano", "lentamente", "significare", "la volta", "la giornata", "la serata", "il maschio", "la femmina", "fare male", "farsi male", "la vacanza", "libero", "la pensione", "conoscere", "presentare"]);
function wbFuerLektion(lid) {
  if (!WB_ZUORDNUNG) {
    WB_ZUORDNUNG = {};
    const woerterDer = LEKTION_LISTE.map((L) => {
      const kern = (L.kern || []).map((t) => KARTE_NACH_ID[t] || KARTE_NACH_TEXT[t]).filter(Boolean);
      const eigene = GRUPPE_NACH_ID["lk_" + L.id] ? GRUPPE_NACH_ID["lk_" + L.id].eintraege : [];
      const s = new Set(); kern.concat(eigene, eigene.length ? [] : kartenDerThemen(L.themen || [])).forEach((k) => woerterVon(k.it).forEach((w) => s.add(w.n))); // Lektion ohne eigene Gruppe (z. B. Café/Restaurant): ihre Themengruppen zählen
      return { id: L.id, s };
    });
    WB_GRUPPE.eintraege.forEach((e) => {
      if (WB_NICHT_ZUORDNEN.has(e.it)) return;
      const vf = verbFormen(e);
      const suche = vf ? vf.formen.map((f) => normWort(f.split(" ").pop())) : woerterVon(e.it.split(" / ")[0]).map((w) => w.n).slice(-1);
      const treffer = woerterDer.find((l) => suche.some((w) => l.s.has(w)));
      if (treffer) (WB_ZUORDNUNG[treffer.id] = WB_ZUORDNUNG[treffer.id] || []).push(e);
    });
  }
  return WB_ZUORDNUNG[lid] || [];
}
// Wie viel eines Themas sitzt wirklich? Anteil der Karten (in den eingestellten Richtungen), die erst in einem halben Jahr oder später
// wiederkommen. Dazu „im Lernen“: schon einmal gewusst, aber noch nicht fest.
function festTeil(eintraege, istFest, istLernen) {
  let fest = 0, lernen = 0;
  eintraege.forEach((x) => { if (istFest(x)) fest++; else if (istLernen(x)) lernen++; });
  return { gesamt: eintraege.length, fest, lernen };
}
function lektionGefestigt(L) { // L._karten = Karten des Themas (oder aller Themen)
  const richt = richtungenFuer(S.einstellungen.richtung);
  const paare = (L._karten || lektionKarten(L)).flatMap((k) => richt.map((r) => zustand(k.id, r)));
  const karten = festTeil(paare, (z) => stufeVon(z) === 4, (z) => z && z.wdh > 0);
  const anteil = (feld) => (karten.gesamt ? Math.floor((100 * karten[feld]) / karten.gesamt) : 0);
  return { karten, gesamt: karten.gesamt, fest: karten.fest, prozent: anteil("fest"), lernenProzent: anteil("lernen") };
}
// über alle Themen (jede Karte nur einmal gezählt)
function gesamtGefestigt() {
  return lektionGefestigt({ _karten: [...new Map(THEMEN_LISTE.flatMap(themaAlleKarten).map((k) => [k.id, k])).values()] });
}
const festBalken = (g) => `<div class="balken" title="${g.prozent} % sitzen fest"><i style="width:${g.prozent}%"></i><i class="lernen" style="width:${g.lernenProzent}%"></i></div>`;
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
// 3. Neues entdecken: neue Karten aus den aktiven Lektionen (älteste zuerst), zuerst in Richtung „verstehen“
function heuteWiederholenListe(nurIds) { // nurIds: nur Karten mit diesen Kennungen (z. B. ein Thema) – sonst alle
  // Schreiben = 👁️ + ✍️ · Sprechen = 👁️ + 🗣️ · Beides = alle drei
  const art = S.einstellungen.wdhArt || "beides";
  const richt = richtungenFuer(S.einstellungen.richtung).filter((r) => !(art === "schreiben" && r === "de-it") && !(art === "sprechen" && r === "de-it-s"));
  return verteilen(faelligeKarten().filter((x) => (!nurIds || nurIds.has(x.k.id)) && (richt.includes(x.r) || x.r === "it-de-h")).slice(0, Math.min(heuteAnzahl("wdh"), wdhHeuteUebrig())));
}
// „Neues entdecken“: jede Karte wird nur EINMAL gezeigt – bevorzugt Deutsch → Italienisch (wer es sagen kann, versteht es auch).
// Deine Antwort gilt für die ganze Karte (siehe karteEntdecken). puffer: so viele Kandidaten mehr, weil „Sitzt“ und „Aussortieren“
// nicht zu den neuen Karten des Tages zählen.
const lernRichtungenKarte = (k) => richtungenFuerKarte(k, richtungenFuer(S.einstellungen.richtung)).filter((r) => !istAussortiert(k.id, r));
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
// Lebt eine Karte unter neuer Kennung weiter (z. B. ein Wörterbuch-Eintrag wurde zur richtigen Karte), zieht ihr Lernstand mit um.
// Nichts wird überschrieben: Hat die neue Karte schon einen Stand, bleibt er, der alte Eintrag verschwindet. Läuft bei jedem Start, ohne Schaden.
const KARTEN_UMZUG = { "wb:studiare": "verben:studiare", "wb:quante": "fragen:quante", "lk_l1:Salve!": "lk_l1:salve" };
function kartenUmziehen() {
  let geaendert = false;
  Object.entries(KARTEN_UMZUG).forEach(([alt, neu]) => {
    if (!KARTE_NACH_ID[neu]) return;
    Object.keys(S.karten).filter((k) => k.startsWith(alt + "|")).forEach((k) => {
      const nk = schluessel(neu, k.split("|")[1]);
      if (!S.karten[nk]) S.karten[nk] = { ...S.karten[k], zuletzt: Date.now() };
      delete S.karten[k]; geaendert = true;
    });
    Object.keys(S.aussortiert).filter((k) => k === alt || k.startsWith(alt + "|")).forEach((k) => {
      const nk = neu + k.slice(alt.length);
      if (!S.aussortiert[nk]) S.aussortiert[nk] = { ...S.aussortiert[k], zuletzt: Date.now() };
      delete S.aussortiert[k]; geaendert = true;
    });
    if (S.nuesse[alt]) { if (!S.nuesse[neu]) S.nuesse[neu] = { ...S.nuesse[alt], zuletzt: Date.now() }; delete S.nuesse[alt]; geaendert = true; }
  });
  if (geaendert) speichern();
}
// Einmalig: Karten, bei denen 👁️ lesen schon läuft, 🗣️ sprechen / ✍️ schreiben aber noch ganz neu sind, werden gestaffelt eingeplant
// (je Tag ein paar Karten) – sie tauchen im „Neues entdecken“ nicht mehr auf, sondern kommen von selbst beim Wiederholen dran.
const EINPLAN_PRO_TAG = 8;
function richtungenEinplanenEinmalig() {
  if (S.einstellungen.richtungenGeplant) return;
  const kandidaten = ALLE_KARTEN.filter((k) => zustand(k.id, "it-de") && !istAussortiert(k.id) && lernRichtungenKarte(k).some((r) => r !== "it-de" && istNeu(k.id, r)))
    .sort((a, b) => (zustand(a.id, "it-de").zuletzt || 0) - (zustand(b.id, "it-de").zuletzt || 0));
  kandidaten.forEach((k, i) => { const tag = 1 + Math.floor(i / EINPLAN_PRO_TAG), alle = lernRichtungenKarte(k); if (alle.includes("de-it") && istNeu(k.id, "de-it")) richtungEinplanen(k.id, "de-it", tag); if (alle.includes("de-it-s") && istNeu(k.id, "de-it-s")) richtungEinplanen(k.id, "de-it-s", tag + 2); });
  S.einstellungen.richtungenGeplant = true;
  speichern();
}
// Lektion weiter: nächster offener Schritt (Erklärung, Grammatik, Hör-Dialog, Sprechen) der vordersten aktiven Lektion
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
function schrittFertig() { // am Ende einer Übung aufrufen; true = kam aus "Heute üben" oder einer Lektion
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
    return karten(liste, { antwortArt: S.einstellungen.wdhArt || "beides", wdhRunde: true });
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
    gespraech = { liste: gZiehen(ALLE_FRAGEN, (q) => q.key, heuteAnzahl("fragen")), pos: 0 };
    neueFrage(); return geheZu("gespraech-ueben");
  }
}

// ---------- Mit Claude üben: fertige Anweisungen für die Claude-App (über das eigene Abo, ohne Zusatzkosten) ----------
const SZENEN = [
  { id: "bar", name: "☕ Im Café / an der Bar", du: "einen freundlichen Barista in einer Bar in Rom", ich: "einen Gast, der etwas bestellt und bezahlt" },
  { id: "ristorante", name: "🍝 Im Restaurant", du: "einen Kellner in einer Trattoria", ich: "einen Gast, der einen Tisch möchte, bestellt und am Ende die Rechnung verlangt" },
  { id: "hotel", name: "🏨 Im Hotel", du: "die Person an der Hotelrezeption", ich: "einen Gast, der einchecken möchte und Fragen zum Zimmer und Frühstück hat" },
  { id: "bahnhof", name: "🚆 Am Bahnhof", du: "die Person am Fahrkartenschalter", ich: "einen Reisenden, der eine Fahrkarte kauft und nach Abfahrt und Gleis fragt" },
  { id: "markt", name: "🍅 Auf dem Markt", du: "einen Obst- und Gemüsehändler auf dem Markt", ich: "einen Kunden, der einkauft und nach Preisen fragt" },
  { id: "weg", name: "🧭 Nach dem Weg fragen", du: "eine hilfsbereite Passantin in einer italienischen Stadt", ich: "einen Touristen, der den Weg zu einem Museum, Bahnhof oder einer Apotheke sucht" },
  { id: "arzt", name: "💊 In der Apotheke", du: "eine Apothekerin", ich: "einen Kunden mit leichten Beschwerden (z. B. Kopfschmerzen, Erkältung)" },
  { id: "kennenlernen", name: "🤝 Kennenlernen", du: "eine Italienerin namens Giulia, die ich im Urlaub kennenlerne", ich: "einen deutschen Urlauber, der sich vorstellt und Smalltalk macht" },
  { id: "nachbar", name: "🏡 Smalltalk mit dem Nachbarn", du: "einen netten italienischen Nachbarn namens Paolo", ich: "einen neuen Nachbarn, der über Wetter, Familie, Arbeit und Freizeit plaudert" }
];
// Sprach-Niveau für die Gespräche mit Claude (in „Mit Claude üben“ wählbar)
const CLAUDE_NIVEAUS = {
  einfach: { name: "Ganz einfach", grenzen: "höchstens 6 Wörter pro Satz; nur Gegenwart (Präsens); nur die häufigsten Grundwörter; sprich langsam und deutlich; wiederhole wichtige Wörter ruhig" },
  a1: { name: "Normal (A1)", grenzen: "höchstens 10 Wörter pro Satz; nur Gegenwart (Präsens); nur Wortschatz von Niveau A1; keine Nebensätze" },
  schwerer: { name: "Etwas schwerer", grenzen: "höchstens 15 Wörter pro Satz; Gegenwart und ab und zu die einfache Vergangenheit (passato prossimo); Wortschatz A1 bis A2" }
};
const STUFEN = ["einfach", "a1", "schwerer"];
function regeln(niveau) {
  const n = CLAUDE_NIVEAUS[niveau] || CLAUDE_NIVEAUS.a1;
  return `Das soll ein echtes Gespräch sein, kein Unterricht.

Niveau – sehr wichtig:
- Feste Grenzen: ${n.grenzen}.
- Bleib das GANZE Gespräch auf genau diesem Niveau, auch wenn ich gut antworte. Steigere dich nie von selbst – auch nicht nach vielen Wechseln.
- Wenn ich „più semplice“ sage: ab sofort noch einfacher (kürzere Sätze, leichtere Wörter).
- Wenn ich „più difficile“ sage: ab sofort eine Stufe schwerer – aber nur dann.

` + REGELN_REST;
}
const REGELN_REST = `Sprache und Aussprache:
- Sprich im Gespräch ausschließlich Italienisch – mit natürlicher italienischer Aussprache wie ein Muttersprachler aus Italien, nicht mit deutschem Akzent.
- Im laufenden Gespräch kein einziges deutsches Wort, auch nicht in der Korrektur. Deutsch nur, wenn ich „aiuto“ oder „basta“ sage.

Jede deiner Antworten hat genau diese Form – nichts anderes:
1. Nur wenn ich einen Fehler gemacht habe: ein kurzer Satz auf Italienisch mit der richtigen Fassung, z. B. „Si dice: Ho cinquantaquattro anni.“ Ohne Fehler fällt dieser Satz weg.
2. Eine natürliche, passende Reaktion auf das, was ich gesagt habe – 1–2 kurze, einfache Sätze.
3. Eine Frage an mich, damit das Gespräch weitergeht.

Wichtig:
- Keine Erklärungen, Listen, Überschriften, Übersetzungen oder Lob-Absätze. Halte jede Antwort kurz (höchstens 3 Sätze), wie in einem echten Gespräch.
- Wenn ich „aiuto“ sage oder Deutsch spreche: Sag mir kurz auf Deutsch, was ich auf Italienisch sagen könnte, und stell dann die Frage noch einmal auf Italienisch.
- Erst wenn ich „basta“ sage: kurze Zusammenfassung auf Deutsch, welche Fehler ich am häufigsten gemacht habe und warum. Danach – damit ich sie in meine Lern-App übernehmen kann – genau in diesem Format, ohne weiteren Text dazwischen:
FEHLERLISTE
- falsch: … → richtig: … (Erklärung in wenigen Wörtern)
(eine Zeile pro Fehler, höchstens 8)`;

// ---------- Deine Fehler für Claude: aus der App + aus früheren Gesprächen ----------
// Beschreibt die aktuellen Schwachstellen in einfachen Worten, damit Claude sie im Gespräch üben lässt.
function fehlerFuerClaude() {
  const zeilen = [];
  // Wörter und Sätze, die oft falsch waren
  fehlerWoerter().slice(0, 6).forEach((k) => zeilen.push(`Wort: ${k.it} (= ${k.de})`));
  // Grammatik, die oft falsch war
  Object.entries(S.grammatik).filter(([, g]) => gSchwach(g)).sort((a, b) => schwaecheWert(b[1]) - schwaecheWert(a[1])).slice(0, 6).forEach(([key]) => {
    const [art, ...rest] = key.split(":"), wert = rest.join(":");
    if (art === "verb") { const inf = rest.slice(0, -1).join(":"), p = +rest[rest.length - 1], v = ALLE_VERBEN.find((x) => x.inf === inf); if (v) zeilen.push(`Verbform: ${PERSONEN[p].split("/")[0]} ${konjugiere(v)[p]} (von ${inf})`); }
    else if (art === "art") zeilen.push(`Artikel: ${wert}`);
    else if (art === "ce") { const x = CE_CI_SONO.find((c) => c.s === wert); if (x) zeilen.push(`c'è / ci sono: ${x.s.replace("___", x.a)}`); }
    else if (art === "vsatz") { const x = VERB_SAETZE.find((c) => c.s === wert); if (x) zeilen.push(`Verb im Satz: ${x.s.replace("___", konjugiere(ALLE_VERBEN.find((v) => v.inf === x.inf))[x.p])}`); }
    else if (art === "lk") { const set = LUECKEN[rest[0]], s = rest.slice(1).join(":"), x = set && set.saetze.find((c) => c.s === s); if (x) zeilen.push(`${set.titel}: ${lueckeFuellen(x.s, x.a).replace(" → ", " = ")}`); }
    else if (art === "zahl") zeilen.push(`Zahl: ${wert} = ${zahlMitAkzent(+wert)}`);
    else if (art === "uhr") zeilen.push(`Uhrzeit: ${rest[0]}:${String(rest[1]).padStart(2, "0")} = ${uhrText(+rest[0], +rest[1])}`);
    else if (art === "satz") zeilen.push(`Satzbau: ${wert}`);
    else if (art === "dialog") { const q = ALLE_FRAGEN.find((x) => x.key === key); if (q) zeilen.push(`Antworten auf „${q.f}“ (z. B. ${q.b})`); }
  });
  // Fehler, die Claude in früheren Gesprächen gefunden hat (über „Fehler aus dem Gespräch übernehmen“)
  (S.claudeFehler || []).slice(-8).forEach((f) => zeilen.push(`Aus einem früheren Gespräch: ${f.text}`));
  return zeilen;
}
function fehlerBlock() {
  const zeilen = fehlerFuerClaude();
  if (!zeilen.length) return "";
  return `\n\nMeine typischen Fehler zurzeit (aus meiner Lern-App):\n${zeilen.map((z) => "- " + z).join("\n")}\n` +
    `Lenke das Gespräch nach und nach so, dass ich genau diese Dinge benutzen muss: Stell mir passende Fragen und bring Situationen ins Spiel, in denen sie natürlich vorkommen – nicht alle auf einmal, verteilt über das Gespräch. Wenn ich so etwas richtig benutze, sag kurz „Bravo!“. Erwähne diese Liste nicht ausdrücklich.`;
}
// Fehlerliste aus einem Claude-Gespräch übernehmen (Zeilen nach „FEHLERLISTE“ bzw. Zeilen mit „→“)
function claudeFehlerUebernehmen(text) {
  const ab = text.indexOf("FEHLERLISTE");
  const teil = ab >= 0 ? text.slice(ab + 11) : text;
  const neue = teil.split("\n").map((z) => z.replace(/^[\s\-•*\d.)]+/, "").replace(/\*\*/g, "").trim())
    .filter((z) => z.length > 3 && z.includes("→")).slice(0, 12);
  S.claudeFehler = S.claudeFehler || [];
  let n = 0;
  neue.forEach((t) => { if (!S.claudeFehler.some((f) => f.text === t)) { S.claudeFehler.push({ text: t, zeit: heute(), genutzt: 0 }); n++; } });
  speichern();
  return n;
}
// Nach 5 Gesprächen, in die ein übernommener Fehler eingeflossen ist, fällt er heraus
function claudeFehlerGenutzt() {
  (S.claudeFehler || []).slice(-8).forEach((f) => (f.genutzt = (f.genutzt || 0) + 1));
  S.claudeFehler = (S.claudeFehler || []).filter((f) => f.genutzt < 5);
  speichern();
}
function woerterListe(liste) { return liste.map((k) => `${k.it} = ${k.de}`).join("; "); }
function fehlerWoerter() {
  const gesehen = new Set();
  return schwacheKarten().map((x) => x.k).filter((k) => !gesehen.has(k.id) && gesehen.add(k.id)).slice(0, 15);
}
function gelernteWoerter() {
  return Object.entries(S.karten).filter(([key, k]) => k.richtig > 0 && KARTE_NACH_ID[key.split("|")[0]])
    .sort((a, b) => (b[1].zuletzt || 0) - (a[1].zuletzt || 0)).map(([key]) => KARTE_NACH_ID[key.split("|")[0]])
    .filter((k, i, arr) => arr.findIndex((x) => x.id === k.id) === i).slice(0, 30);
}
function claudeAnweisungen(werte) {
  const sz = SZENEN.find((s) => s.id === werte.szene) || SZENEN[0];
  const fehler = fehlerWoerter(), gelernt = gelernteWoerter();
  const uebungsWoerter = fehler.length ? fehler : gelernt.length ? gelernt : kartenDerThemen(S.einstellungen.themen).slice(0, 20);
  const fb = fehlerBlock();
  return [
    { id: "rolle", sym: "🎭", titel: "Rollenspiel", text: "Claude spielt eine Person in einer Alltagssituation, du antwortest auf Italienisch – mit Korrektur.",
      feld: `<select id="szene">${SZENEN.map((s) => `<option value="${s.id}" ${s.id === sz.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select>`,
      prompt: `Ich lerne Italienisch. Lass uns ein Rollenspiel machen. Du spielst ${sz.du}, ich spiele ${sz.ich}.\n\n${regeln(werte.niveau)}${fb}\n\nSchalte jetzt auf Italienisch um – auch bei der Aussprache, wie ein Italiener – und beginne direkt mit deinem ersten Satz in der Rolle, ohne Einleitung und ohne diese Regeln zu wiederholen.` },
    { id: "frei", sym: "💬", titel: "Freies Gespräch über mich", text: "Claude stellt dir einfache Fragen über dich (Familie, Arbeit, Hobbys, Urlaub) und plaudert mit dir.",
      prompt: `Ich lerne Italienisch. Unterhalte dich mit mir wie ein freundlicher italienischer Gesprächspartner. Stell mir einfache Fragen über mich – Familie, Wohnort, Arbeit, Hobbys, Essen, Urlaub – und erzähl auch kurz etwas von dir.\n\n${regeln(werte.niveau)}${fb}\n\nSchalte jetzt auf Italienisch um – auch bei der Aussprache, wie ein Italiener – und beginne direkt mit einer kurzen Begrüßung und deiner ersten Frage, ohne Einleitung und ohne diese Regeln zu wiederholen.` },
    { id: "korrektur", sym: "✏️", titel: "Meine Sätze korrigieren", text: "Du schreibst oder sprichst eigene italienische Sätze, Claude korrigiert und erklärt.",
      prompt: `Ich lerne Italienisch (Anfänger, Niveau A1). Ich schreibe dir gleich eigene italienische Sätze.\nFür jeden Satz:\n1. Ist er richtig? Wenn nicht, schreib die korrigierte Fassung.\n2. Erkläre jeden Fehler kurz und einfach auf Deutsch.\n3. Gib mir eine natürlichere Variante, wie ein Italiener es sagen würde.\nHalte die Antworten kurz. Antworte jetzt nur mit "Pronto! Scrivi una frase." und warte auf meinen ersten Satz.` },
    { id: "grammatik", sym: "📘", titel: "Grammatikfrage stellen", text: "Claude erklärt eine Grammatikfrage einfach, mit Beispielen und einer Mini-Übung.",
      feld: `<input type="text" id="gfrage" placeholder="z. B. Wann sage ich c'è und wann ci sono?" value="${esc(werte.frage || "")}">`,
      prompt: `Ich lerne Italienisch (Anfänger, Niveau A1) und bin kein Sprachexperte. Erkläre mir bitte ganz einfach auf Deutsch, ohne Fachbegriffe (oder mit Erklärung der Fachbegriffe):\n\n${werte.frage || "[hier deine Frage]"}\n\nGib 3 kurze Beispielsätze mit deutscher Übersetzung und am Ende 3 kleine Übungsaufgaben. Die Lösungen zeigst du erst, wenn ich geantwortet habe.` },
    { id: "geschichte", sym: "📖", titel: fehler.length ? "Geschichte mit meinen Fehler-Wörtern" : "Geschichte mit meinen Wörtern", text: fehler.length ? `Eine kurze Geschichte mit ${fehler.length} Wörtern, die du oft falsch hattest.` : "Eine kurze Geschichte mit Wörtern, die du schon gelernt hast.",
      prompt: `Ich lerne Italienisch. Schreib mir eine kurze, einfache Geschichte auf Italienisch (8–10 Sätze; ${(CLAUDE_NIVEAUS[werte.niveau] || CLAUDE_NIVEAUS.a1).grenzen}), in der möglichst viele dieser Wörter vorkommen:\n${woerterListe(uebungsWoerter)}\n\nDanach:\n1. Die Geschichte noch einmal Satz für Satz mit deutscher Übersetzung.\n2. 4 Verständnisfragen auf Italienisch. Ich antworte auf Italienisch, du korrigierst meine Antworten.` },
    { id: "uebersetzen", sym: "🔁", titel: "Übersetzungs-Training", text: "Claude gibt dir deutsche Sätze, du übersetzt ins Italienische – mit deinen Wörtern.",
      prompt: `Ich lerne Italienisch. Gib mir nacheinander 10 kurze, alltägliche deutsche Sätze zum Übersetzen ins Italienische (die italienische Lösung soll diese Grenzen einhalten: ${(CLAUDE_NIVEAUS[werte.niveau] || CLAUDE_NIVEAUS.a1).grenzen}). Verwende dabei möglichst diese Wörter:\n${woerterListe(uebungsWoerter)}\n\nImmer nur ein Satz, dann wartest du auf meine Übersetzung. Danach: richtig/falsch, die korrekte Fassung und eine kurze Erklärung auf Deutsch.${fb ? " Baue in die Sätze auch die folgenden Schwachstellen von mir ein." + fb.replace("Lenke das Gespräch", "Lenke die Sätze") : ""}\n\nZum Schluss eine kurze Auswertung und danach genau in diesem Format:\nFEHLERLISTE\n- falsch: … → richtig: … (Erklärung in wenigen Wörtern)\n(eine Zeile pro Fehler, höchstens 8)` }
  ];
}
let claudeWerte = { szene: "bar", frage: "" };
function claudeMenue() {
  setzeKopf("Mit Claude üben", "start");
  claudeWerte.niveau = S.einstellungen.claudeNiveau || "a1";
  const liste = claudeAnweisungen(claudeWerte);
  zeige(`
    <div class="meldung info">💡 Das läuft über <b>dein Claude-Abo</b> in der Claude-App – ohne Zusatzkosten.
      Tippe auf eine Übung: Die Anweisung wird <b>kopiert</b> und Claude geöffnet. Dort lange ins Eingabefeld drücken → <b>Einfügen</b> → senden.
      <br>🎤 Zum <b>Sprechen</b>: erst die Anweisung senden, dann im selben Chat den Sprachmodus starten.</div>
    <h2 style="margin-top:6px">Wie schwer soll Claude sprechen?</h2>
    ${umschalter("cniveau", claudeWerte.niveau, STUFEN.map((s) => [s, CLAUDE_NIVEAUS[s].name]))}
    <p class="leise">Gilt für Rollenspiel, Gespräch, Geschichte und Übersetzen. <b>Im Gespräch</b> kannst du jederzeit sagen:
      <b>„più semplice“</b> (einfacher) · <b>„più difficile“</b> (schwerer) · <b>„aiuto“</b> (Hilfe) · <b>„basta“</b> (Schluss mit Fehler-Zusammenfassung).
      Wird es trotzdem langsam schwerer: einfach einen neuen Chat beginnen (etwa alle 15–20 Wechsel).</p>
    <h2>🎯 Deine Fehler – Claude übt sie mit dir</h2>
    ${(() => {
      const zeilen = fehlerFuerClaude(), cf = S.claudeFehler || [];
      return `<div class="einstellung">
        <p style="margin-top:0">${zeilen.length ? `Claude bekommt im Rollenspiel, im Gespräch und beim Übersetzen <b>${zeilen.length} deiner Schwachstellen</b> mit und baut sie nach und nach ein.` : "Noch keine Fehler gesammelt – sobald dir in der App etwas öfter schwerfällt, übt Claude es automatisch mit."}</p>
        ${zeilen.length ? `<details><summary class="leise">Liste ansehen</summary><p class="leise">${zeilen.map(esc).join("<br>")}</p></details>` : ""}
        <label style="margin-top:10px">Fehler aus dem Gespräch übernehmen</label>
        <p class="leise" style="margin-top:0">Am Ende des Gesprächs „basta“ sagen. Claude schreibt dann eine <b>FEHLERLISTE</b>. Die kopieren (oder gleich die ganze Antwort) und hier einfügen:</p>
        <textarea id="cfText" placeholder="FEHLERLISTE&#10;- falsch: … → richtig: …" style="width:100%;min-height:90px;font:inherit;font-size:15px;padding:10px;border-radius:12px;border:1px solid var(--rand);background:var(--karte);color:var(--text)"></textarea>
        <button class="btn voll" id="cfUebernehmen" style="margin-top:8px">➕ Übernehmen</button>
        ${cf.length ? `<p class="leise" style="margin-bottom:4px">Aus Gesprächen übernommen (fallen nach 5 weiteren Gesprächen von selbst heraus):</p>
          <div class="liste">${cf.map((f, i) => `<div class="eintrag" style="padding:6px 10px"><div class="mitte" style="font-size:15px">${esc(f.text)}</div><button class="mini" data-cfweg="${i}" title="Entfernen" style="border:0;background:none;font-size:18px;cursor:pointer">🗑</button></div>`).join("")}</div>` : ""}
      </div>`;
    })()}
    ${liste.map((a) => `<div class="einstellung">
      <label>${a.sym} ${esc(a.titel)}</label>
      <p class="leise" style="margin-top:0">${esc(a.text)}</p>
      ${a.feld || ""}
      <button class="btn voll" data-claude="${a.id}">📋 Kopieren und Claude öffnen</button>
      <details style="margin-top:8px"><summary class="leise">Anweisung ansehen</summary><pre style="white-space:pre-wrap;font-size:14px;font-family:inherit">${esc(a.prompt)}</pre></details>
    </div>`).join("")}
    <div id="kopierFeld"></div>`);
  $app.querySelectorAll("#cniveau button").forEach((b) => (b.onclick = () => { S.einstellungen.claudeNiveau = b.dataset.w; speichern(); ohneSprung(claudeMenue); }));
  document.getElementById("cfUebernehmen").onclick = () => {
    const t = document.getElementById("cfText").value;
    if (!t.trim()) return toast("Bitte erst die Fehlerliste von Claude einfügen.");
    const n = claudeFehlerUebernehmen(t);
    toast(n ? `${n} Fehler übernommen ✓ – Claude übt sie ab dem nächsten Gespräch mit dir.` : "Keine neuen Fehler gefunden. Es braucht Zeilen mit „→“ (falsch → richtig).", 5000);
    if (n) ohneSprung(claudeMenue);
  };
  $app.querySelectorAll("[data-cfweg]").forEach((b) => (b.onclick = () => { S.claudeFehler.splice(+b.dataset.cfweg, 1); speichern(); ohneSprung(claudeMenue); }));
  const sz = document.getElementById("szene");
  if (sz) sz.onchange = () => { claudeWerte.szene = sz.value; ohneSprung(claudeMenue); };
  const gf = document.getElementById("gfrage");
  if (gf) gf.onchange = () => { claudeWerte.frage = gf.value.trim(); ohneSprung(claudeMenue); };
  $app.querySelectorAll("[data-claude]").forEach((b) => (b.onclick = async () => {
    if (gf) claudeWerte.frage = gf.value.trim();
    const a = claudeAnweisungen(claudeWerte).find((x) => x.id === b.dataset.claude);
    if (a.id === "grammatik" && !claudeWerte.frage) { toast("Bitte erst deine Grammatikfrage eintippen."); gf && gf.focus(); return; }
    let kopiert = false;
    try { await navigator.clipboard.writeText(a.prompt); kopiert = true; } catch (e) {}
    if (a.prompt.includes("Meine typischen Fehler zurzeit")) claudeFehlerGenutzt();
    if (kopiert) {
      toast("Kopiert! In Claude: lange ins Eingabefeld drücken → Einfügen → senden.", 6000);
      window.open("https://claude.ai/new", "_blank");
    } else {
      // Falls das Kopieren nicht erlaubt ist: Text zum selbst Markieren anzeigen
      document.getElementById("kopierFeld").innerHTML = `<div class="meldung info">Automatisches Kopieren ging nicht. Bitte den Text markieren (lange drücken → Alles auswählen → Kopieren), dann <a href="https://claude.ai/new" target="_blank" rel="noopener">Claude öffnen</a>.</div>
        <textarea readonly style="width:100%;min-height:220px;font:inherit;font-size:15px">${esc(a.prompt)}</textarea>`;
      document.querySelector("#kopierFeld textarea").select();
      document.getElementById("kopierFeld").scrollIntoView({ behavior: "smooth" });
    }
  }));
}

// ---------- Fehler wiederholen: nur was oft falsch war ----------
// "schwach" = mindestens einmal falsch und (Fehler ≥ halb so viele wie Treffer oder Karte fällt schwer).
// Sobald man es oft genug richtig hat, verschwindet es von selbst aus dieser Liste.
// Schwach = kürzlich falsch (14 Tage) oder kurzer Abstand mit vielen Fehlern – Karten mit langem Abstand nie
const kartenSchwach = (k) => !!k && k.falsch > 0 && (k.intervall || 0) < 21 && ((k.letzterFehler && Date.now() - k.letzterFehler < 14 * TAG) || ((k.intervall || 0) < 7 && (k.falsch * 2 >= k.richtig || k.ease <= 2.2)));
const gSchwach = (g) => !!g && g.falsch > 0 && g.falsch * 2 >= g.richtig;
const schwaecheWert = (st) => st.falsch * 2 - st.richtig + (st.vergessen || 0) * 2;
function schwacheKarten() {
  return hoerUmwandeln(Object.entries(S.karten).filter(([key, k]) => kartenSchwach(k) && KARTE_NACH_ID[key.split("|")[0]] && !istAussortiert(key.split("|")[0], key.split("|")[1]) && richtungOk(KARTE_NACH_ID[key.split("|")[0]], key.split("|")[1]))
    .sort((a, b) => schwaecheWert(b[1]) - schwaecheWert(a[1]))
    .map(([key]) => { const [id, r] = key.split("|"); return { k: KARTE_NACH_ID[id], r }; }), true);
}
function schwacheGrammatik() {
  const aufgaben = [];
  Object.entries(S.grammatik).filter(([key, g]) => gSchwach(g)).sort((a, b) => schwaecheWert(b[1]) - schwaecheWert(a[1])).forEach(([key]) => {
    const [art, ...rest] = key.split(":"), wert = rest.join(":");
    if (art === "verb") { const [inf, p] = [rest.slice(0, -1).join(":"), +rest[rest.length - 1]]; const v = ALLE_VERBEN.find((x) => x.inf === inf); if (v) aufgaben.push(verbAufgabe(v, p)); }
    if (art === "art") { const a = ARTIKEL_NOMEN.find((x) => x.ganz === wert); if (a) aufgaben.push(artikelAufgabe(a)); }
    if (art === "ce") { const x = CE_CI_SONO.find((c) => c.s === wert); if (x) aufgaben.push(ceAufgabe(x)); }
    if (art === "vsatz") { const x = VERB_SAETZE.find((c) => c.s === wert); if (x) aufgaben.push(vsatzAufgabe(x)); }
    if (art === "zahl") aufgaben.push(zahlAufgabe(+wert));
    if (art === "uhr") aufgaben.push(uhrAufgabe(+rest[0], +rest[1]));
    if (art === "lk") { const setId = rest[0], s = rest.slice(1).join(":"); const x = LUECKEN[setId] && LUECKEN[setId].saetze.find((c) => c.s === s); if (x) aufgaben.push(lueckeAufgabe(setId, x)); }
  });
  return aufgaben;
}
const schwacheSaetze = () => {
  const liste = SAETZE_LISTE.filter((s) => gSchwach(S.grammatik["satz:" + s.it])), bekannt = new Set(SAETZE_LISTE.map((s) => s.it));
  Object.keys(S.grammatik).filter((k) => k.startsWith("satz:") && !bekannt.has(k.slice(5)) && gSchwach(S.grammatik[k])).forEach((k) => { const c = karteMitText(k.slice(5)); if (c) liste.push({ it: c.it, de: c.de }); });
  return liste;
};
const schwacheFragen = () => ALLE_FRAGEN.filter((q) => gSchwach(S.grammatik[q.key]));
function schwachesSprechen() {
  return ALLE_KARTEN.filter((k) => { if (kurzesWort(k)) return false; const a = S.aussprache[k.id]; return (a && a.versuche > 0 && a.letzter < 70) || kartenSchwach(zustand(k.id, "de-it")); });
}
function anzahlFehler() {
  return schwacheKarten().length + schwacheGrammatik().length + schwacheSaetze().length + schwacheFragen().length;
}
function fehlerMenue() {
  setzeKopf("Fehler wiederholen", "start");
  const karten = schwacheKarten(), gram = schwacheGrammatik(), saetze = schwacheSaetze(), fragen = schwacheFragen(), sprechenListe = schwachesSprechen();
  const zeile = (id, sym, name, n, text) => `<button class="zeile" id="${id}" ${n ? "" : "disabled style='opacity:.5'"}><span class="sym">${sym}</span><span class="mitte">${name}<small>${n ? `<b>${n}</b> ${text}` : "nichts – sehr gut!"}</small></span><span class="pfeil">›</span></button>`;
  zeige(`
    <p>Hier übst du <b>nur</b> das, was du oft falsch hattest oder als „nicht gewusst“ markiert hast. Was du ein paar Mal richtig hast, verschwindet von selbst aus der Liste.</p>
    <button class="btn zweit voll" data-gehe="fehleranalyse" style="margin-bottom:10px">📊 Fehleranalyse – welche Fehler mache ich?</button>
    ${karten.length + gram.length + saetze.length + fragen.length + sprechenListe.length === 0 ? `<div class="meldung gut">🎉 Im Moment gibt es keine Fehler zu wiederholen. Üb erst ein bisschen – Fehler sammeln sich hier automatisch.</div>` : ""}
    <div class="liste">
      ${zeile("fKarten", "🗂️", "Vokabeln & Phrasen", karten.length, "Karten (beide Richtungen)")}
      <button class="zeile" data-gehe="nuesse"><span class="sym">${NUSS_ICON}</span><span class="mitte">Harte Nüsse<small>${nussListe().length ? `<b>${nussListe().length}</b> Karten, die du selbst markiert hast` : "aktuell keine"}</small></span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="typfehler"><span class="sym">🔀</span><span class="mitte">Typische Fehler<small>${fehlerMusterListe().length ? `<b>${fehlerMusterListe().length}</b> Verwechslungen, z. B. ${esc(fehlerMusterListe()[0].falsch)} statt ${esc(fehlerMusterListe()[0].richtig)} – gezielt üben` : "was du verwechselst, z. B. di statt a – sammelt sich von selbst"}</small></span><span class="pfeil">›</span></button>
      <button class="zeile" data-gehe="schwierig"><span class="sym">😬</span><span class="mitte">Schwierigste Karten<small>Was am häufigsten falsch war – zum Ansehen</small></span><span class="pfeil">›</span></button>
      ${zeile("fGram", "📘", "Grammatik", gram.length, "Verbformen, Artikel, c'è / ci sono")}
      ${zeile("fSatz", "🧩", "Satzbau", saetze.length, "Sätze")}
      ${zeile("fSprechen", "🎤", "Sprechen", sprechenListe.length, "Wörter und Sätze")}
      ${zeile("fFragen", "🗣️", "Frage & Antwort", fragen.length, "Fragen")}
    </div>`);
  const klick = (id, fn) => { const el = document.getElementById(id); if (el && !el.disabled) el.onclick = fn; };
  klick("fKarten", () => geheZu("fehlerkarten")); // erst die Liste, dort oben der Üben-Knopf
  // überall dasselbe: erst die Liste mit Stand, oben der Knopf zum Üben
  klick("fGram", () => geheZu("fehlerliste/gram"));
  klick("fSatz", () => geheZu("fehlerliste/satz"));
  klick("fSprechen", () => geheZu("fehlerliste/sprechen"));
  klick("fFragen", () => geheZu("fehlerliste/fragen"));
}
// Grammatik, Satzbau, Sprechen, Frage & Antwort mit Fehlern: erst die Liste mit Stand, oben der Üben-Knopf
function fehlerListeSeite(art) {
  const gStandText = (g) => (g ? `${g.falsch || 0} × falsch · ${g.richtig || 0} × richtig` : "");
  const sicht = {
    gram: () => { const l = schwacheGrammatik(); return { titel: "Grammatik", einheit: ["Aufgabe", "Aufgaben"], n: l.length, text: "Diese Aufgaben hattest du oft falsch – oben die wackeligsten.",
      zeilen: l.map((a) => ({ t: a.erklaerung, s: gStandText(S.grammatik[a.gKey]) })),
      start: () => quizStarten({ aufgaben: mischen(l.slice(0, 15)), pos: 0, punkte: 0, zurueck: "fehlerliste/gram", titel: "Grammatik-Fehler", nochmal: "fehlerliste/gram" }) }; },
    satz: () => { const l = schwacheSaetze(); return { titel: "Satzbau", einheit: ["Satz", "Sätze"], n: l.length, text: "Diese Sätze hast du beim Zusammensetzen oft falsch gehabt.",
      zeilen: l.map((s) => ({ t: s.it, d: s.de, s: gStandText(S.grammatik["satz:" + s.it]) })),
      start: () => { satz = null; geheZu("satzbau-fehler"); } }; },
    sprechen: () => { const l = schwachesSprechen(); return { titel: "Sprechen", einheit: ["Wort oder Satz", "Wörter und Sätze"], n: l.length, text: "Diese Wörter und Sätze hat die Spracherkennung zuletzt nicht gut verstanden, oder du hattest sie beim Sagen oft falsch.",
      zeilen: l.map((k) => { const a = S.aussprache[k.id], z = zustand(k.id, "de-it"); return { t: k.it, d: k.de, id: k.id, s: [a && a.versuche ? `🎤 zuletzt ${Math.round(a.letzter)} %` : "", z && z.falsch ? `🗣️ ${z.falsch} × falsch` : ""].filter(Boolean).join(" · ") }; }),
      start: () => sprechenStarten(l, { trotzdem: true, zurueck: "fehlerliste/sprechen" }) }; }, // schwache Sätze, unabhängig vom Termin
    fragen: () => { const l = schwacheFragen(); return { titel: "Frage & Antwort", einheit: ["Frage", "Fragen"], n: l.length, text: "Diese Fragen hast du oft falsch beantwortet.",
      zeilen: l.map((q) => ({ t: q.f, d: q.de, s: gStandText(S.grammatik[q.key]) })),
      start: () => { gespraech = { liste: mischen(l), pos: 0 }; neueFrage(); geheZu("gespraech-ueben"); } }; }
  };
  if (!sicht[art]) return geheZu("fehler");
  const c = sicht[art]();
  setzeKopf(c.titel, "fehler");
  zeige(`
    <p>${c.text} Üben startest du mit dem Knopf oben.</p>
    ${c.n ? `<button class="btn voll" id="flUeben">▶ ${c.n} ${c.n === 1 ? c.einheit[0] : c.einheit[1]} üben</button>` : ""}
    <div class="liste" style="margin-top:12px">${c.zeilen.length ? c.zeilen.map((z) => z.id
      ? `<button class="zeile" data-gehe="wort/${encodeURIComponent(z.id)}"><span class="mitte">${esc(z.t)}<small>${esc(z.d || "")}${z.s ? `<br>${esc(z.s)}` : ""}</small></span><span class="pfeil">›</span></button>`
      : `<div class="eintrag"><div class="mitte"><div class="it">${esc(z.t)}</div>${z.d ? `<div class="de">${esc(z.d)}</div>` : ""}${z.s ? `<div class="ministand">${esc(z.s)}</div>` : ""}</div></div>`).join("")
      : `<p class="leise">Aktuell keine – sehr gut!</p>`}</div>`);
  const u = document.getElementById("flUeben"); if (u) u.onclick = c.start;
}

// Vokabeln & Phrasen mit Fehlern: erst die Liste mit Stand, oben der Knopf zum Üben
function fehlerKartenSeite() {
  setzeKopf("Vokabeln & Phrasen", "fehler");
  const karten = schwacheKarten(), nach = new Map();
  karten.forEach(({ k, r }) => { if (!nach.has(k.id)) nach.set(k.id, { k, rs: [] }); nach.get(k.id).rs.push(r); });
  const eintraege = [...nach.values()];
  const stand = (id, r) => { const z = zustand(id, r) || {}; return `${RICHTUNG_SYM[r]} ${z.falsch || 0} × falsch · ${z.richtig || 0} × richtig`; };
  zeige(`
    <p>Diese Karten hattest du <b>oft falsch</b> oder als „nicht gewusst“ markiert – oben die wackeligsten. Geübt wird nur in den Richtungen, in denen es Fehler gab. Antippen zeigt die Karte mit Erklärung.</p>
    ${karten.length ? `<button class="btn voll" id="fkUeben">▶ ${eintraege.length} ${eintraege.length === 1 ? "Karte" : "Karten"} üben${karten.length > 20 ? " (die ersten 20 Aufgaben)" : karten.length !== eintraege.length ? ` (${karten.length} Aufgaben)` : ""}</button>` : ""}
    <div class="liste" style="margin-top:12px">${eintraege.length ? eintraege.map(({ k, rs }) => `
      <button class="zeile" data-gehe="wort/${encodeURIComponent(k.id)}"><span class="mitte">${esc(k.it)}<small>${esc(k.de)}<br>${rs.map((r) => stand(k.id, r)).join("<br>")}</small></span><span class="pfeil">›</span></button>`).join("")
      : `<p class="leise">Aktuell keine – sehr gut!</p>`}</div>`);
  const u = document.getElementById("fkUeben");
  if (u) u.onclick = () => kartenRunde(verteilen(karten.slice(0, 20)), { zurueck: "fehlerkarten" });
}

// ---------- Harte Nüsse: von Hand markierte Karten ----------
// Symbol der harten Nüsse: eine Kastanie
const NUSS_ICON = "🌰";
// Rein: die Kastanie auf einer Karte antippen. Raus: nur von Hand (Haken in der Liste wegnehmen oder auf der Karte nochmal antippen).
const istNuss = (id) => !!(S.nuesse[id] && S.nuesse[id].drin);
const nussListe = () => Object.keys(S.nuesse).filter((id) => istNuss(id) && KARTE_NACH_ID[id] && !istAussortiert(id)).map((id) => KARTE_NACH_ID[id]);
// Eine harte Nuss wird nur in den Richtungen geübt, in denen es Fehler gab (und die noch nicht „Sitzt“ sind).
// Ohne jeden Fehler (von Hand markiert) bleiben es alle Richtungen.
function nussRichtungen(k, richt) {
  const alle = richtungenFuerKarte(k, richt).filter((r) => !istSicher(k.id, r));
  const mitFehler = alle.filter((r) => ((zustand(k.id, r) || {}).falsch || 0) > 0);
  const hatFehler = richtungenFuerKarte(k, richt).some((r) => ((zustand(k.id, r) || {}).falsch || 0) > 0);
  return hatFehler ? mitFehler : alle;
}
function nussBtn(id) {
  if (!KARTE_NACH_ID[id]) return "";
  const an = istNuss(id);
  return `<button class="nuss${an ? " an" : ""}" data-nuss="${esc(id)}" aria-pressed="${an}" title="${an ? "Ist bei den harten Nüssen – antippen zum Herausnehmen" : "Zu den harten Nüssen legen"}">${NUSS_ICON}</button>`;
}
function nussSetzen(id, drin) {
  const alt = S.nuesse[id] || {};
  S.nuesse[id] = { ...alt, drin, serie: 0, zuletzt: Date.now(), seit: drin ? Date.now() : alt.seit };
  speichern();
}
function nussUmschalten(id) {
  const an = !istNuss(id);
  nussSetzen(id, an);
  document.querySelectorAll("[data-nuss]").forEach((x) => { if (x.dataset.nuss === id) { x.classList.toggle("an", an); x.setAttribute("aria-pressed", an); } });
  toast(an ? "🌰 Zu den harten Nüssen gelegt." : "Aus den harten Nüssen genommen.", 2500);
}
// Jede Antwort zählt mit (nur zur Info: „zuletzt 3 × hintereinander richtig“) – ausgetragen wird nur von Hand
function nussLernen(id, ok) {
  const n = S.nuesse[id]; if (!n || !n.drin) return;
  n.zuletzt = Date.now();
  if (!ok) { n.serie = 0; return; }
  n.serie = (n.serie || 0) + 1;
}
function nuesseSeite() {
  setzeKopf("Harte Nüsse", "fehler");
  const ids = nussListe().map((k) => k.id);
  const liste = ids.map((id) => KARTE_NACH_ID[id]).filter(Boolean)
    .sort((a, b) => (istNuss(b.id) - istNuss(a.id)) || a.it.localeCompare(b.it, "it"));
  const anzahl = nussListe().length;
  const fehlerText = (id) => { const f = RICHTUNGEN.reduce((s, r) => s + ((zustand(id, r) || {}).falsch || 0), 0); return f ? ` · ${f} × falsch` : ""; };
  zeige(`
    <p>Deine <b>harten Nüsse</b>: Karten, die du selbst mit ${NUSS_ICON} markiert hast. Hier übst du nur sie – und zwar in den Richtungen, in denen du Fehler hattest (ohne Fehler in allen Richtungen).</p>
    <div class="meldung info">ℹ️ <b>Rein:</b> auf einer Karte (beim Üben oder im Wörterbuch) auf ${NUSS_ICON} tippen.<br>
    <b>Raus:</b> nur von Hand – Karte antippen und dort ${NUSS_ICON} ausschalten.</div>
    <button class="btn voll" id="nLos" ${anzahl ? "" : "disabled"}>${NUSS_ICON} Harte Nüsse üben (${anzahl})</button>
    <div class="liste" style="margin-top:12px">${liste.length ? liste.map((k) => {
      const an = istNuss(k.id), n = S.nuesse[k.id] || {};
      const noch = an ? (n.serie ? `zuletzt ${n.serie} × hintereinander richtig` : "noch nicht richtig seit dem Markieren") : "herausgenommen";
      return `<button class="zeile${an ? " aktiv" : ""}" data-gehe="wort/${encodeURIComponent(k.id)}"><span class="mitte">${esc(k.it)}<small>${esc(k.de)} · ${noch}${fehlerText(k.id)}</small></span><span class="pfeil">›</span></button>`;
    }).join("") : `<p class="leise">Noch keine harten Nüsse. Tipp beim Üben auf ${NUSS_ICON}, wenn eine Karte einfach nicht sitzen will – oder schau in die Liste der schwierigsten Karten.</p>`}</div>
    ${(() => { const gk = Object.keys(S.nuesse).filter((id) => istNuss(id) && !KARTE_NACH_ID[id] && grammatikZiel(id)); return gk.length ? `<h2>Grammatik-Aufgaben</h2><p class="leise" style="margin-top:-6px">Diese Aufgaben kommen beim Üben öfter dran. ${NUSS_ICON} antippen = wieder herausnehmen.</p><div class="liste">${gk.map((id) => { const z = grammatikZiel(id); return `<div class="zeile aktiv" style="cursor:default"><span class="mitte">${esc(z.it)}<small>${esc(z.de)}</small></span><button class="nuss an" data-nuss="${esc(id)}" aria-pressed="true" title="Aus den harten Nüssen nehmen">${NUSS_ICON}</button></div>`; }).join("")}</div>` : ""; })()}
    <button class="btn zweit voll" data-gehe="schwierig" style="margin-top:10px">😬 Schwierigste Karten ansehen</button>`);
  const los = document.getElementById("nLos");
  if (los) los.onclick = () => {
    const richt = richtungenFuer(S.einstellungen.richtung);
    const liste = verteilen(nussListe().flatMap((k) => nussRichtungen(k, richt).map((r) => ({ k, r })))).slice(0, 30);
    kartenRunde(liste, { zurueck: "nuesse" });
  };
}
// Die Karten, die am häufigsten falsch waren (beide Richtungen zusammen)
function schwierigsteKarten(n = 50) {
  const summe = {};
  Object.entries(S.karten).forEach(([key, z]) => {
    const [id, r] = key.split("|"); if (!KARTE_NACH_ID[id] || !z.falsch) return;
    const s = summe[id] || (summe[id] = { k: KARTE_NACH_ID[id], falsch: 0, richtig: 0, r: {} });
    s.falsch += z.falsch; s.richtig += z.richtig || 0; s.r[r] = z;
  });
  return Object.values(summe).sort((a, b) => b.falsch - a.falsch || a.richtig - b.richtig).slice(0, n);
}
function schwierigSeite() {
  setzeKopf("Schwierigste Karten", "fehler");
  const liste = schwierigsteKarten();
  const rText = (z, name) => (z ? `${name} ${z.falsch} × falsch · ${z.richtig || 0} × richtig` : "");
  zeige(`
    <p>Die Karten, die du <b>am häufigsten falsch</b> hattest – oben die schwierigsten. Antippen zeigt die Erklärung, ${NUSS_ICON} legt sie zu den harten Nüssen.</p>
    <div class="liste">${liste.length ? liste.map((s, i) => `<div class="eintrag kachel-wort" data-wort="${encodeURIComponent(s.k.id)}" role="button" tabindex="0">
      <div class="rang leise">${i + 1}.</div>
      <div class="mitte"><div class="it">${esc(s.k.it)}</div><div class="de">${esc(s.k.de)}</div>
        <div class="ministand">${[rText(s.r["it-de"], "👁️"), rText(s.r["de-it"], "🗣️"), rText(s.r["de-it-s"], "✍️")].filter(Boolean).join("<br>")}</div></div>
      ${nussBtn(s.k.id)}</div>`).join("") : `<p class="leise">Noch keine Fehler – sehr gut!</p>`}</div>`);
}

// ---------- Typische Fehler: Verwechslungen wie „di statt a“ automatisch sammeln ----------
// S.fehlerMuster["di→a"] = { falsch, richtig, anzahl, beispiele: [...], zuletzt, geloescht, serie }
// Gesammelt wird bei Auswahl-Aufgaben (falsche Option) und beim Eintippen (Wort für Wort verglichen) – nicht beim Sprechen,
// weil die Spracherkennung selbst oft danebenliegt.
const PRAEP_WOERTER = new Set("a in di da su con per tra fra al allo alla all' ai agli alle del dello della dell' dei degli delle dal dallo dalla dall' dai dagli dalle nel nello nella nell' nei negli nelle sul sullo sulla sull' sui sugli sulle ad".split(" "));
const ARTIKEL_WOERTER = new Set("il lo la l' i gli le un uno una un'".split(" "));
// Fürwörter: ich/du/er …, dieser/jener, mein/dein …, mir/dich … – z. B. „Lui è mio marito“ statt „Questo è mio marito“
const PRONOMEN_WOERTER = new Set(("io tu lui lei noi voi loro questo questa questi queste quello quella quelli quelle quel " +
  "mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra nostri nostre vostro vostra vostri vostre " +
  "mi ti si ci vi me te ne lo li").split(" "));
const FRAGE_WOERTER = new Set("che cosa chi come dove quando quanto quanta quanti quante quale quali perché".split(" "));
function musterArt(f, r) {
  if (PRONOMEN_WOERTER.has(f) && PRONOMEN_WOERTER.has(r) && !(ARTIKEL_WOERTER.has(f) && ARTIKEL_WOERTER.has(r))) return "Fürwort";
  if (FRAGE_WOERTER.has(f) && FRAGE_WOERTER.has(r)) return "Fragewort";
  // ein Wort zu viel oder zu wenig: „il mio“ statt „mio“, „vicino Monaco“ statt „vicino a Monaco“
  const [lang, kurz] = f.split(" ").length > r.split(" ").length ? [f, r] : [r, f];
  if (lang !== kurz && lang.endsWith(" " + kurz)) {
    const extra = lang.slice(0, -kurz.length - 1);
    if (ARTIKEL_WOERTER.has(extra)) return lang === f ? "Artikel zu viel" : "Artikel fehlt";
    if (PRAEP_WOERTER.has(extra)) return lang === f ? "Präposition zu viel" : "Präposition fehlt";
  }
  if (PRAEP_WOERTER.has(f) && PRAEP_WOERTER.has(r)) return "Präposition";
  if (ARTIKEL_WOERTER.has(f) && ARTIKEL_WOERTER.has(r)) return "Artikel";
  if (f.slice(0, 3) === r.slice(0, 3) && f.length > 2 && r.length > 2) return "Endung / Form";
  if (verbFormenSet().has(normWort(f)) && verbFormenSet().has(normWort(r))) return "Verb"; // z. B. „è caldo“ statt „fa caldo“
  return "Wort";
}
// Alle Formen der bekannten Verben (Präsens + Grundform) – damit auch Verwechslungen wie è / fa erkannt werden
function verbFormenSet() {
  if (!verbFormenSet.s) {
    const s = new Set();
    ALLE_VERBEN.forEach((v) => { s.add(normWort(v.inf)); try { konjugiere(v).forEach((x) => x.split(/\s+/).forEach((w) => s.add(normWort(w)))); } catch (e) {} });
    ["c'è", "ci sono", "ho", "hai", "ha", "è"].forEach((w) => s.add(normWort(w)));
    PRONOMEN_WOERTER.forEach((w) => s.delete(w)); // „mi chiamo“ → nur das Verb zählt
    verbFormenSet.s = s;
  }
  return verbFormenSet.s;
}
const musterNorm = (s) => String(s || "").toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:¿¡"«»()]/g, "").replace(/\s+/g, " ").trim();
// Typische Fehler entstehen nur noch von Hand: aus Fehlern, die man mit „📊 Zur Fehleranalyse“ aufnimmt, oder direkt eingetragen.
// Die automatischen Aufrufe beim Antworten bleiben stehen, werden aber übergangen, solange musterVonHand nicht gesetzt ist.
let musterVonHand = false;
const musterAusEintrag = (e) => { musterVonHand = true; try { if (e.wahl) { if (e.q !== "hoeren") fehlerMerken(e.wahl.falsch, e.wahl.richtig, e.ziel); } else fehlerAusText(e.ziel, e.ein, !!e.gespr); } finally { musterVonHand = false; } };
function fehlerMerken(falsch, richtig, beispiel) {
  if (!musterVonHand) return;
  // zwei Lücken („a … in“ statt „in … a“): jede Lücke einzeln
  if (String(falsch).includes(" … ") && String(richtig).includes(" … ")) {
    const fs = String(falsch).split(" … "), rs = String(richtig).split(" … ");
    return fs.forEach((x, i) => rs[i] && fehlerMerken(x, rs[i], beispiel));
  }
  const f = musterNorm(falsch), r = musterNorm(richtig);
  if (!f || !r || f === r || ohneAkzente(f) === ohneAkzente(r)) return; // gleich oder nur Akzent
  if (f.split(" ").length > 3 || r.split(" ").length > 3) return;       // nur einzelne Wörter / kurze Wendungen
  // Kein Tippfehler-Filter: Es kommen nur Fehler hierher, die man selbst per „📊 Zur Fehleranalyse“ aufgenommen hat –
  // Tippfehler und echte Fehler lassen sich nicht sicher unterscheiden, das entscheidet man selbst.
  const key = f + "→" + r, alt = S.fehlerMuster[key];
  const m = alt && !alt.geloescht ? alt : { falsch: f, richtig: r, anzahl: 0, beispiele: [], serie: 0 };
  m.anzahl++; m.zuletzt = Date.now(); m.geloescht = false; m.serie = 0;
  if (beispiel && !m.beispiele.includes(beispiel)) m.beispiele = [beispiel].concat(m.beispiele).slice(0, 5);
  S.fehlerMuster[key] = m;
}
// Eingetippten Satz mit der Lösung vergleichen und die verwechselten Wörter merken
// nurGrammatik: beim Sprechen und bei freien Antworten nur Präpositionen, Artikel und Endungen merken –
// andere Wörter können sich das Handy verhört oder man frei anders gewählt haben (Mi chiamo Stefan statt Marco)
function fehlerAusText(loesung, eingabe, nurGrammatik) {
  if (!eingabe || !loesung) return;
  // Ein kleines Wort (Artikel/Präposition) zu viel oder vergessen? z. B. „Questo è il mio marito“ → „il mio“ statt „mio“
  const Z = woerterVon(loesung), G = woerterVon(eingabe), klein = (w) => ARTIKEL_WOERTER.has(w) || PRAEP_WOERTER.has(w);
  const ohne = (L, i) => L.filter((_, j) => j !== i).map((x) => x.n).join(" ");
  if (G.length === Z.length + 1) {
    const zs = Z.map((x) => x.n).join(" ");
    for (let j = 0; j < G.length - 1; j++) if (klein(G[j].n) && ohne(G, j) === zs) return fehlerMerken(G[j].zeigen + " " + G[j + 1].zeigen, G[j + 1].zeigen, loesung);
  }
  if (Z.length === G.length + 1) {
    const gs = G.map((x) => x.n).join(" ");
    for (let i = 0; i < Z.length - 1; i++) if (klein(Z[i].n) && ohne(Z, i) === gs) return fehlerMerken(Z[i + 1].zeigen, Z[i].zeigen + " " + Z[i + 1].zeigen, loesung);
  }
  const v = vergleiche(loesung, eingabe);
  // kaum etwas passt → kein verlässlicher Vergleich (fehlende Wörter wie „oggi“ sind egal, aber mind. ein Wort muss stimmen)
  if (nurGrammatik && (!v.woerter.some((w) => w.art === "ok") || v.extra.length > 2)) return;
  const falsche = v.woerter.filter((w) => (w.art === "falsch" || w.art === "fast") && w.gehoert);
  if (falsche.length > 2) return; // ganz anderer Satz – keine einzelne Verwechslung
  falsche.forEach((w) => {
    if (nurGrammatik && musterArt(musterNorm(w.gehoert), musterNorm(w.wort)) === "Wort") return;
    fehlerMerken(w.gehoert, w.wort, loesung);
  });
}
const fehlerMusterListe = () => Object.entries(S.fehlerMuster).filter(([, m]) => !m.geloescht).map(([key, m]) => ({ key, ...m }))
  .sort((a, b) => b.anzahl - a.anzahl || b.zuletzt - a.zuletzt);
// ---------- Fehlerprotokoll für die 📊 Fehleranalyse – nur von Hand ----------
// Nach einer falschen Antwort wird der Fehler nur VORGEMERKT; erst der Knopf „📊 Zur Fehleranalyse“ speichert ihn.
// S.fehlerLog[schlüssel] = { z (Zeit), q (Quelle: karte, auswahl, tippen, satzbau, gespraech, sprechen), id, r, ziel, ein,
//   wahl ({ falsch, richtig } bei Auswahl-Aufgaben), gespr (gesprochen), weg (wieder entfernt), zuletzt } – höchstens 500, auf allen Geräten
const FEHLERLOG_MAX = 500;
const fehlerKandidaten = {}; // vorgemerkte Fehler dieser Sitzung (noch nicht gespeichert)
function fehlerLoggen(e) {
  if (!e || !e.ein || !String(e.ein).trim()) return null;
  const z = Date.now(), key = z + "|" + (e.id || e.q) + "|" + Math.random().toString(36).slice(2, 6);
  fehlerKandidaten[key] = { ...e, ein: String(e.ein).trim(), z, zuletzt: z };
  return key;
}
const fehlerGespeichert = (key) => !!(S.fehlerLog && S.fehlerLog[key] && !S.fehlerLog[key].weg);
// Wortstellungs-Fehler bei einem ganzen Satz (z. B. „mi molto piace“ statt „mi piace molto“), den du in die Fehleranalyse aufgenommen hast:
// Der Satz zählt dann auch bei „Satzbau“ als schwach und kommt dort zum Üben dran – bis du ihn ein paar Mal richtig gelegt hast.
function satzFehlerMerken(key) {
  const e = S.fehlerLog && S.fehlerLog[key]; if (!e || e.weg || e.satzDa) return;
  const k = e.id && KARTE_NACH_ID[e.id];
  const wortzahl = k ? k.it.split(/\s+/).length : 0; // zum Legen nur Sätze mit 3 bis 12 Wörtern
  if (k && wortzahl >= 3 && wortzahl <= 12 && fehlerArten(e).includes("Satzbau (Wortstellung)")) {
    const sk = "satz:" + k.it, g = S.grammatik[sk] || { intervall: 0, faellig: 0, richtig: 0, falsch: 0 };
    g.falsch++; g.intervall = 0; g.faellig = Date.now(); g.zuletzt = Date.now();
    S.grammatik[sk] = g;
  }
  e.satzDa = true; e.zuletzt = Date.now();
}
function satzFehlerNachholen() { // einmal je Eintrag: auch schon aufgenommene Fehler
  Object.keys(S.fehlerLog || {}).forEach((key) => satzFehlerMerken(key));
  speichern();
}
function fehlerAufnehmen(key, an) {
  S.fehlerLog = S.fehlerLog || {};
  const e = S.fehlerLog[key] || fehlerKandidaten[key]; if (!e) return;
  S.fehlerLog[key] = { ...e, weg: !an, zuletzt: Date.now() }; // „weg“ statt löschen – damit der Abgleich es nicht zurückholt
  if (an && !e.musterDa) { musterAusEintrag(e); S.fehlerLog[key].musterDa = true; } // daraus auch die „Typischen Fehler“
  if (an) satzFehlerMerken(key); // Wortstellungs-Fehler bei einem ganzen Satz → auch zum Üben bei „Satzbau“
  const keys = Object.keys(S.fehlerLog);
  if (keys.length > FEHLERLOG_MAX) keys.sort((a, b) => S.fehlerLog[a].z - S.fehlerLog[b].z).slice(0, keys.length - FEHLERLOG_MAX).forEach((k) => delete S.fehlerLog[k]);
  speichern();
}
const fehlerKnopf = (key) => (key && (fehlerKandidaten[key] || (S.fehlerLog && S.fehlerLog[key]))
  ? `<button class="btn zweit klein-btn${fehlerGespeichert(key) ? " an" : ""}" data-flog="${esc(key)}" title="Diesen Fehler in die Fehleranalyse aufnehmen (nochmal antippen = wieder heraus)">${fehlerGespeichert(key) ? "✓ In der Fehleranalyse" : "📊 Zur Fehleranalyse"}</button>` : "");
// Fehlerart bestimmen (alle von Hand aufgenommenen Fehler zählen – es wird nichts als „nur Tippfehler“ aussortiert): Rechtschreibung, Satzbau, Präposition, Artikel, Verb, Endung, fehlendes/zusätzliches Wort …
function fehlerArten(e) {
  if (e.vertippt) return ["Rechtschreibung"];
  if (e.q === "hoeren") return ["Hörverstehen"];
  if (e.wahl) return [musterArt(musterNorm(e.wahl.falsch), musterNorm(e.wahl.richtig))];
  if (e.q === "satzbau") return ["Satzbau (Wortstellung)"];
  const Z = woerterVon(e.ziel || "").map((x) => x.n), G = woerterVon(e.ein).map((x) => x.n);
  if (!Z.length || !G.length) return ["Wort"];
  if (Z.join(" ") === G.join(" ")) return ["Akzente / Satzzeichen"]; // nur Akzente/Satzzeichen anders
  if (Z.length === G.length && Z.slice().sort().join(" ") === G.slice().sort().join(" ")) return ["Satzbau (Wortstellung)"];
  // Rechtschreibung: gleich viele Wörter, jedes abweichende Wort nur 1–2 Buchstaben daneben und kein echtes italienisches Wort
  if (Z.length === G.length) {
    const diff = Z.map((w, i) => [w, G[i]]).filter(([a, b]) => a !== b);
    const bekannt = bekannteWoerter();
    if (diff.length && diff.every(([a, b]) => lev(a, b) <= (a.length <= 4 ? 1 : 2) && !bekannt.has(b))) return ["Rechtschreibung"];
  }
  const arten = [];
  // genau ein kleines Wort zu viel oder zu wenig: Artikel / Präposition benennen
  const einWort = (L, K) => { for (let i = 0; i < L.length; i++) if (L.filter((_, j) => j !== i).join(" ") === K.join(" ")) return L[i]; return null; };
  const extra = G.length === Z.length + 1 ? einWort(G, Z) : null, fehlt = Z.length === G.length + 1 ? einWort(Z, G) : null;
  if (extra) return [ARTIKEL_WOERTER.has(extra) ? "Artikel zu viel" : PRAEP_WOERTER.has(extra) ? "Präposition zu viel" : "Wort zu viel"];
  if (fehlt) return [ARTIKEL_WOERTER.has(fehlt) ? "Artikel fehlt" : PRAEP_WOERTER.has(fehlt) ? "Präposition fehlt" : "Wort fehlt"];
  if (G.length < Z.length) arten.push("Wort fehlt");
  if (G.length > Z.length) arten.push("Wort zu viel");
  // gleiche Wörter, aber umgestellt (bei unterschiedlicher Länge): Reihenfolge der gemeinsamen Wörter vergleichen
  const gemeinsamZ = Z.filter((w) => G.includes(w)), gemeinsamG = G.filter((w) => Z.includes(w));
  if (gemeinsamZ.length >= 3 && gemeinsamZ.join(" ") !== gemeinsamG.join(" ")) arten.push("Satzbau (Wortstellung)");
  try {
    const v = vergleiche(e.ziel, e.ein);
    v.woerter.filter((w) => (w.art === "falsch" || w.art === "fast") && w.gehoert).forEach((w) => {
      const a = musterArt(musterNorm(w.gehoert), musterNorm(w.wort));
      arten.push(a === "Wort" && lev(normWort(w.gehoert), normWort(w.wort)) <= 1 ? "Rechtschreibung" : a);
    });
  } catch (x) {}
  return arten.length ? [...new Set(arten)] : ["Wort"];
}
const fehlerLogListe = () => Object.entries(S.fehlerLog || {}).filter(([, e]) => !e.weg).map(([key, e]) => ({ key, ...e })).sort((a, b) => b.z - a.z);
// ---------- 📊 Fehleranalyse: alle falschen Antworten ausgewertet ----------
let faZeitraum = "30";
function fehleranalyseSeite() {
  setzeKopf("📊 Fehleranalyse", "fehler");
  const seit = faZeitraum === "alle" ? 0 : Date.now() - (+faZeitraum) * TAG;
  const alle = fehlerLogListe().filter((e) => e.z >= seit);
  const frei = alle.filter((e) => e.q === "gespraech");
  const auswert = alle.filter((e) => e.q !== "gespraech").map((e) => ({ ...e, arten: fehlerArten(e) }));
  const echt = auswert; // von Hand aufgenommen = zählt immer
  // 1. Fehlerarten
  const zaehl = {}; echt.forEach((e) => e.arten.forEach((a) => (zaehl[a] = (zaehl[a] || 0) + 1)));
  const arten = Object.entries(zaehl).sort((a, b) => b[1] - a[1]), summe = arten.reduce((s, [, n]) => s + n, 0) || 1;
  const balken = (liste, gesamt) => liste.map(([name, n]) => `<div class="fa-zeile"><span>${esc(name)}</span><div class="fa-balken"><i style="width:${Math.round((100 * n) / gesamt)}%"></i></div><b>${n}</b><small>${Math.round((100 * n) / gesamt)} %</small></div>`).join("");
  // 2. Verlauf: Fehler pro 100 Übungen je Woche (letzte 8 Wochen)
  const wochen = Array.from({ length: 8 }, (_, i) => 7 - i).map((w) => {
    const bis = startDesTages(Date.now()) + TAG - w * 7 * TAG, von = bis - 7 * TAG;
    const fehler = fehlerLogListe().filter((e) => e.q !== "gespraech" && e.z >= von && e.z < bis).length;
    let geuebt = 0; Object.entries(S.tage || {}).forEach(([d, n]) => { const t = Date.parse(d + "T12:00:00"); if (t >= von && t < bis) geuebt += n; });
    return { label: new Date(von).toLocaleDateString("de-DE", { day: "numeric", month: "numeric" }), quote: geuebt ? Math.round((100 * fehler) / geuebt) : null, fehler };
  });
  const maxQ = Math.max(1, ...wochen.map((w) => w.quote || 0));
  // 3. je Lernstand / Übungsart
  const artName = (e) => e.q === "hoeren" ? "🎧 Hören" : e.q === "sprechen" ? "🗣️ Sprechen" : e.q === "karte" ? `${RICHTUNG_SYM[e.r] || ""} Karten ${RICHTUNG_KURZ[e.r] || ""}` : e.q === "satzbau" ? "🧩 Satzbau-Übung" : e.q === "tippen" ? "⌨️ Diktat / Eintippen" : "🧷 Auswahl-Übungen";
  const jeArt = {}; echt.forEach((e) => (jeArt[artName(e)] = (jeArt[artName(e)] || 0) + 1));
  // 4. je Thema (jede Karte gehört zu genau einem Thema)
  if (!fehleranalyseSeite.lek || fehleranalyseSeite.lekStand !== ALLE_KARTEN.length) { const m = {}; THEMEN_LISTE.forEach((Th) => themaAlleKarten(Th).forEach((k) => { m[k.id] = Th.name; })); fehleranalyseSeite.lek = m; fehleranalyseSeite.lekStand = ALLE_KARTEN.length; }
  const jeLek = {}; echt.forEach((e) => { const nm = e.id && fehleranalyseSeite.lek[e.id]; if (nm) jeLek[nm] = (jeLek[nm] || 0) + 1; });
  const satzbau = echt.filter((e) => e.arten.includes("Satzbau (Wortstellung)")).slice(0, 8);
  const zeile = (e) => `<div class="fa-fehler">
      <div><small class="leise">${new Date(e.z).toLocaleDateString("de-DE")} · ${esc((e.arten || fehlerArten(e)).join(", "))}${e.gespr ? " · 🎤 gesprochen" : ""}</small></div>
      <div>✗ <b>${esc(e.ein)}</b></div><div>✓ ${esc(e.wahl ? e.wahl.richtig + " – " + (e.ziel || "") : e.ziel || "")}</div>
      <button class="btn zweit klein-btn" data-flog="${esc(e.key)}">🗑 Entfernen</button></div>`;
  zeige(`
    <p>Hier siehst du, <b>welche Arten von Fehlern</b> du machst – ausgewertet werden nur die Fehler, die du selbst mit <b>„📊 Zur Fehleranalyse“</b> aufgenommen hast. Den Knopf gibt es nach jeder falschen Antwort (Karteikarten, Auswahl-Übungen, Diktat, Satzbau, Sprechen, Frage &amp; Antwort).</p>
    ${umschalter("faZeit", faZeitraum, [["7", "7 Tage"], ["30", "30 Tage"], ["alle", "Alle"]])}
    <div class="statistik">
      <div><b>${echt.length}</b><span>Fehler ausgewertet</span></div>
      <div><b>${frei.length}</b><span>freie Antworten (Frage &amp; Antwort)</span></div>
    </div>
    ${echt.length ? `
    <h2>Deine häufigsten Fehlerarten</h2>${balken(arten.slice(0, 10), summe)}
    <h2>Verlauf: Fehler pro 100 Übungen</h2>
    <div class="fa-verlauf">${wochen.map((w) => `<div><i style="height:${w.quote == null ? 0 : Math.max(4, Math.round((80 * w.quote) / maxQ))}px"></i><b>${w.quote == null ? "–" : w.quote}</b><small>${w.label}</small></div>`).join("")}</div>
    <p class="leise">Je Woche (ab dem genannten Tag). Wird die Zahl kleiner, lernst du aus deinen Fehlern.</p>
    <h2>Wo passieren die Fehler?</h2>${balken(Object.entries(jeArt).sort((a, b) => b[1] - a[1]), echt.length)}
    ${Object.keys(jeLek).length ? `<h2>Je Thema</h2>${balken(Object.entries(jeLek).sort((a, b) => b[1] - a[1]).slice(0, 8), echt.length)}` : ""}
    ${satzbau.length ? `<h2>Satzbau-Beispiele</h2>${satzbau.map(zeile).join("")}` : ""}
    <h2>Häufigste Verwechslungen</h2>
    ${fehlerMusterListe().slice(0, 10).map((m) => `<div class="fa-zeile"><span>${esc(m.falsch)} statt <b>${esc(m.richtig)}</b></span><b>${m.anzahl}×</b></div>`).join("") || `<p class="leise">Noch keine.</p>`}
    <button class="btn zweit voll" data-gehe="typfehler" style="margin-top:8px">🎯 Typische Fehler üben</button>` : `<p class="meldung info">Im gewählten Zeitraum hast du noch keinen Fehler aufgenommen. Tippe nach einer falschen Antwort auf „📊 Zur Fehleranalyse“ – dann erscheint er hier.</p>`}
    <button class="btn voll" id="faSenden" style="margin-top:14px" ${alle.length ? "" : "disabled"}>📨 An Claude zur Auswertung schicken</button>
    <p class="leise">Schickt eine Zusammenfassung mit Beispielen (auch deine freien Antworten) ins Postfach. Du bekommst eine persönliche Auswertung und passende Übungen.</p>
    <h2>Letzte Fehler</h2>
    ${alle.slice(0, 40).map((e) => zeile(auswert.find((x) => x.key === e.key) || e)).join("") || `<p class="leise">Noch keine.</p>`}`);
  $app.querySelectorAll("#faZeit button").forEach((b) => (b.onclick = () => { faZeitraum = b.dataset.w; ohneSprung(fehleranalyseSeite); }));
  const fs = document.getElementById("faSenden");
  if (fs) fs.onclick = () => {
    const text = `📊 Bitte meine Fehler auswerten (${faZeitraum === "alle" ? "alle" : "letzte " + faZeitraum + " Tage"}): ${echt.length} Fehler.\n` +
      `Fehlerarten: ${arten.slice(0, 8).map(([a, n]) => a + " " + n).join(", ")}.\n` +
      `Verwechslungen: ${fehlerMusterListe().slice(0, 8).map((m) => m.falsch + "→" + m.richtig + " (" + m.anzahl + ")").join(", ")}.\n` +
      `Beispiele (falsch → richtig):\n` + echt.slice(0, 30).map((e) => `- ${e.ein} → ${e.wahl ? e.wahl.richtig : e.ziel} [${e.arten.join(", ")}]`).join("\n") +
      (frei.length ? `\nFreie Antworten (Frage & Antwort):\n` + frei.slice(0, 15).map((e) => `- ${e.frage || ""}: ${e.ein}`).join("\n") : "");
    if (nachrichtSenden(text)) { fs.disabled = true; fs.textContent = "📨 Gesendet – die Auswertung kommt ins Postfach"; }
  };
}
// Gezielte Übung zu einem Fehler: Sätze mit BEIDEN Wörtern gemischt – mal ist „a“ richtig, mal „di“ –,
// damit man den Unterschied lernt und nicht einfach immer das eine Wort nimmt
function musterAufgaben(m, n = 12) {
  const hin = mischen(musterBausteine(m, m.richtig, m.falsch)), her = mischen(musterBausteine(m, m.falsch, m.richtig));
  const aus = [];
  // abwechselnd aus beiden Richtungen; reicht eine nicht, füllt die andere auf
  for (let i = 0; aus.length < n && (hin.length || her.length); i++) {
    const quelle = (i % 2 === 0 && hin.length) || !her.length ? hin : her;
    aus.push(quelle.shift());
  }
  return mischen(aus).map((bau) => bau());
}
// Aufgaben, bei denen „r“ die richtige Lösung ist und „f“ zur Auswahl steht
function musterBausteine(m, r, f) {
  const aufgaben = [];
  const gross = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  Object.entries(LUECKEN).forEach(([setId, set]) => set.saetze.forEach((x) => {
    const opt = (x.o || set.optionen || []).map(musterNorm);
    const tid = typId(m, r, "lk:" + setId + ":" + x.s);
    if (musterNorm(x.a) === r && opt.includes(f) && !typWeg(tid)) aufgaben.push(() => musterWerten(lueckeAufgabe(setId, x), m, tid));
  }));
  const wortRe = new RegExp("(^|[\\s'’])(" + r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=[\\s.,!?;:]|$)", "i");
  // Bei „il mio“ statt „mio“: Sätze mit „mio“ nur, wenn davor NICHT schon „il“ steht (sonst wäre „il mio“ die Lösung)
  const vorwort = f.endsWith(" " + r) ? f.slice(0, -r.length - 1).toLowerCase() : null;
  const passt = (k) => {
    if (k.it.split(/\s+/).length < 2 || k.it.split(/\s+/).length > 12 || k.it.includes("/")) return false;
    const t = k.it.match(wortRe); if (!t) return false;
    return !vorwort || !k.it.slice(0, t.index + t[1].length).toLowerCase().trimEnd().endsWith(vorwort);
  };
  ALLE_KARTEN.filter((k) => passt(k) && !typWeg(typId(m, r, k.id))).forEach((k) => aufgaben.push(() => {
    const treffer = k.it.match(wortRe), start = treffer.index + treffer[1].length;
    const satz = k.it.slice(0, start) + "___" + k.it.slice(start + treffer[2].length);
    const amAnfang = start === 0;
    const opts = mischen([r, f]).map((o) => (amAnfang ? gross(o) : o));
    const richtig = amAnfang ? gross(r) : r;
    return musterWerten({
      frage: `<div class="leise">${esc(k.de)}</div><div class="gross" style="font-size:24px">${esc(satz).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div>`,
      optionen: opts, richtig, zwei: true, sprechen: k.it, erklaerung: k.it, karte: k,
      beiAntwort: (ok) => { if (zustand(k.id, "de-it")) rueckmeldung(k.id, "de-it", ok); geuebt(); }
    }, m, typId(m, r, k.id));
  }));
  return aufgaben;
}
// In der gezielten Übung mitzählen, wie oft hintereinander richtig
// ✓ Sitzt blendet in den typischen Fehlern nur DIESE Aufgabe aus (für immer, bis man sie auf der Seite des Fehlers zurückholt) –
// Karte, Grammatik-Stand und der Fehler selbst bleiben unberührt. Kennung: Fehler § gesuchtes Wort § Satz (Karte bzw. Lückensatz)
const typId = (m, r, satz) => m.key + "§" + r + "§" + satz;
const typWeg = (id) => !!(S.typWeg[id] && S.typWeg[id].weg);
function typWegSetzen(id, weg) { S.typWeg[id] = { weg, zuletzt: Date.now() }; }
const typWegAnzahl = (key) => Object.keys(S.typWeg).filter((id) => id.startsWith(key + "§") && typWeg(id)).length;
function musterWerten(a, m, tid) {
  const bA = a.beiAntwort, key = m.falsch + "→" + m.richtig;
  // Nach der Antwort: Erklärung zum typischen Fehler – oder, wenn es noch keine gibt, der Knopf, um eine anzufordern
  a = { ...a, nachHtml: `<div class="tf-erkl">${hinweisHtml({ id: fehlerId(m) })}</div>`, typId: tid };
  return { ...a, beiAntwort: (ok) => {
    const x = S.fehlerMuster[key];
    if (x) { x.serie = ok ? (x.serie || 0) + 1 : 0; x.zuletzt = Date.now(); }
    if (bA) bA(ok); else geuebt();
  } };
}
function typFehlerSeite(arg) {
  if (arg) return typFehlerDetail(decodeURIComponent(arg));
  setzeKopf("Typische Fehler", "fehler");
  const liste = fehlerMusterListe();
  zeige(`
    <p>Hier sammelt die App <b>automatisch</b>, welche Wörter du verwechselst – z. B. <b>di</b> statt <b>a</b>. Antippen zeigt Beispiele und Erklärung.</p>
    ${liste.length ? `<button class="btn voll" id="tfAlle">🎯 Alle typischen Fehler üben</button>` : ""}
    <div class="liste" style="margin-top:12px">${liste.length ? liste.map((m) => `
      <button class="zeile" data-gehe="typfehler/${encodeURIComponent(m.key)}"><span class="mitte"><span class="tf-falsch">${esc(m.falsch)}</span> statt <b>${esc(m.richtig)}</b>
        <small>${musterArt(m.falsch, m.richtig)} · ${m.anzahl} ×${hinweisZu(fehlerId(m)) ? " · 💡" : ""}</small></span><span class="pfeil">›</span></button>`).join("")
      : `<p class="leise">Noch keine typischen Fehler gesammelt. Sie erscheinen hier, sobald du etwas verwechselst.</p>`}</div>
    <details class="hilfe" style="margin-top:12px"><summary>Wie kommt ein Fehler hierher?</summary>
    <p>Gesammelt wird bei Auswahl-Aufgaben, beim Eintippen und beim Sprechen ganzer Sätze (z. B. „Abito vicino <b>di</b> Monaco“ → di statt a). Beim Sprechen und bei Frage &amp; Antwort nur Präpositionen, Artikel, Fürwörter (lui, questo, mio …), Fragewörter, Verbformen (è / fa …) und Endungen – bei anderen Wörtern verhört sich das Handy zu oft. Herausnehmen kannst du einen Fehler auf seiner Seite.</p></details>
    <h2>Selbst eintragen</h2>
    <div class="reihe" style="flex-wrap:nowrap;align-items:center"><input id="tfF" lang="it" placeholder="falsch, z. B. di" autocomplete="off" autocapitalize="off" style="margin:0;flex:1;min-width:0"><span>statt</span><input id="tfR" lang="it" placeholder="richtig, z. B. a" autocomplete="off" autocapitalize="off" style="margin:0;flex:1;min-width:0"></div>
    <button class="btn zweit voll" id="tfDazu">➕ Eintragen</button>`);
  const alle = document.getElementById("tfAlle"); if (alle) alle.onclick = () => musterUeben(liste.slice(0, 8), "Typische Fehler");
  document.getElementById("tfDazu").onclick = () => {
    const f = document.getElementById("tfF").value, r = document.getElementById("tfR").value;
    if (!musterNorm(f) || !musterNorm(r) || musterNorm(f) === musterNorm(r)) return toast("Bitte beide Felder ausfüllen (falsch und richtig).");
    musterVonHand = true; fehlerMerken(f, r, ""); musterVonHand = false; speichern(); toast("Eingetragen."); ohneSprung(() => typFehlerSeite());
  };
}
// Ein paar Aufgaben zu den häufigsten typischen Fehlern – zum Einstreuen in „Gemischt“
function typFehlerEinstreuen(n) {
  const ms = mischen(fehlerMusterListe().slice(0, 5));
  const aus = [];
  for (const m of ms) { if (aus.length >= n) break; aus.push(...musterAufgaben(m, 1)); }
  // nur wenige typische Fehler: mehrere Aufgaben zum selben Fehler (andere Sätze)
  if (aus.length < n && ms.length) musterAufgaben(ms[0], n).forEach((a) => { if (aus.length < n && !aus.some((x) => x.erklaerung === a.erklaerung)) aus.push(a); });
  return aus.slice(0, n);
}
function musterUeben(ms, titel) {
  const aufgaben = mischen(ms.flatMap((m) => musterAufgaben(m, ms.length > 1 ? 4 : 12))).slice(0, 15);
  if (!aufgaben.length) return toast(ms.some((m) => typWegAnzahl(m.key)) ? "Alle Aufgaben dazu sind ausgeblendet – auf der Seite des Fehlers kannst du sie wieder zeigen." : "Dazu gibt es noch keine passenden Übungssätze.", 4000);
  quizStarten({ aufgaben, pos: 0, punkte: 0, zurueck: "typfehler", titel, nochmal: "typfehler" });
}
// Ein typischer Fehler im Detail: Beispiele, Erklärung, Üben, Herausnehmen
function typFehlerDetail(key) {
  const roh = S.fehlerMuster[key];
  if (!roh || roh.geloescht) return ersetzeDurch("typfehler");
  const m = { key, ...roh };
  setzeKopf("Typischer Fehler", "typfehler");
  zeige(`
    <div class="karte" style="min-height:auto">
      <div class="wort" style="font-size:28px"><span class="tf-falsch">${esc(m.falsch)}</span> statt ${esc(m.richtig)}</div>
      <div class="leise">${musterArt(m.falsch, m.richtig)} · ${m.anzahl} × passiert${m.serie ? ` · zuletzt ${m.serie} × hintereinander richtig` : ""}</div>
    </div>
    ${m.beispiele.length ? `<h2>Beispiele</h2><div class="liste">${m.beispiele.map((b) => `<div class="eintrag">${lautBtn(b, true)}<div class="mitte"><div class="it">${esc(b)}</div></div></div>`).join("")}</div>` : ""}
    <h2>Erklärung</h2>
    <div class="tf-erkl">${hinweisHtml({ id: fehlerId(m) })}</div>
    <button class="btn voll" id="tfUeben" style="margin-top:14px">🎯 Üben – Sätze mit ${esc(m.richtig)} und mit ${esc(m.falsch)}</button>
    ${typWegAnzahl(key) ? `<p class="leise" style="margin-top:10px">✓ ${typWegAnzahl(key)} ${typWegAnzahl(key) === 1 ? "Aufgabe ist" : "Aufgaben sind"} per „Sitzt“ ausgeblendet und ${typWegAnzahl(key) === 1 ? "kommt" : "kommen"} hier nicht mehr vor.</p><button class="btn zweit voll" id="tfZurueck">↩️ Ausgeblendete Aufgaben wieder zeigen</button>` : ""}
    <button class="btn zweit voll" id="tfWeg" style="margin-top:8px">✕ Kein typischer Fehler – herausnehmen</button>`);
  document.getElementById("tfUeben").onclick = () => musterUeben([m], `${m.falsch} statt ${m.richtig}`);
  const tz = document.getElementById("tfZurueck");
  if (tz) tz.onclick = () => {
    Object.keys(S.typWeg).filter((id) => id.startsWith(key + "§") && typWeg(id)).forEach((id) => typWegSetzen(id, false));
    speichern(); toast("Die Aufgaben sind wieder da."); ohneSprung(() => typFehlerDetail(key));
  };
  document.getElementById("tfWeg").onclick = () => {
    roh.geloescht = true; roh.zuletzt = Date.now(); speichern();
    toast(`„${m.falsch} statt ${m.richtig}“ herausgenommen.`); ersetzeDurch("typfehler");
  };
}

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
  if (art === "lk") { const i = rest.indexOf(":"), x = LUECKEN[rest.slice(0, i)] && LUECKEN[rest.slice(0, i)].saetze.find((y) => y.s === rest.slice(i + 1)); return x ? { id: key, it: lueckeFuellen(x.s, x.a).replace(/\s*\([^)]*\)/g, ""), de: x.de || "" } : null; }
  if (art === "vsatz") { const x = VERB_SAETZE.find((y) => y.s === rest), v = x && ALLE_VERBEN.find((y) => y.inf === x.inf); return x && v ? { id: key, it: x.s.replace("___", konjugiere(v)[x.p]), de: x.de } : null; }
  if (art === "ce") { const x = CE_CI_SONO.find((y) => y.s === rest); return x ? { id: key, it: x.s.replace("___", x.a), de: x.de } : null; }
  if (art === "verb") { const j = rest.lastIndexOf(":"), v = ALLE_VERBEN.find((y) => y.inf === rest.slice(0, j)), p = +rest.slice(j + 1); return v ? { id: key, it: PERSONEN[p].split("/")[0] + " " + konjugiere(v)[p], de: v.inf + " = " + v.de } : null; }
  if (art === "art") return { id: key, it: rest, de: "Artikel" };
  if (art === "dialog") { const x = ALLE_FRAGEN.find((y) => y.key === key); return x ? { id: key, it: x.f, de: x.de || "" } : null; }
  if (art === "satz") { const x = SAETZE_LISTE.find((y) => y.it === rest); return x ? { id: key, it: x.it, de: x.de } : null; }
  if (art === "zahl") return { id: key, it: zahlMitAkzent(+rest), de: rest };
  if (art === "uhr") { const [h, mi] = rest.split(":").map(Number); return { id: key, it: uhrText(h, mi), de: h + ":" + String(mi).padStart(2, "0") }; }
  return null;
}
function wunschZiel(id) {
  const k = KARTE_NACH_ID[id] || WB_NACH_ID[id]; if (k) return k;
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
      ${karteKnopf({ it: r.besser, de: r.besserDe || "", gruppe: r.gruppe, lektion: r.lektion })}</div>` : ""}
    ${(r.karten || []).length ? `<div class="rm-teile"><div class="leise">Daraus lohnt sich auch:</div>${r.karten.map((v) => `<div class="rm-teil">
      <span><b>${esc(v.it)}</b> ${lautBtn(v.it, true)}<br><span class="leise">${esc(v.de)}</span></span>${karteKnopf({ gruppe: r.gruppe, lektion: r.lektion, ...v }, "Karte")}</div>`).join("")}</div>` : ""}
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
      claude: h ? `<div class="hinweis">💡 ${esc(h)}</div>${KARTE_NACH_ID[w.id] || WB_NACH_ID[w.id] ? `<button class="btn zweit rm-karte" data-wort="${encodeURIComponent(w.id)}">Zur Karte ›</button>` : ""}` : null });
  });
  aus.sort((a, b) => String(b.zeit || "").localeCompare(String(a.zeit || "")));
  return { aus, offeneAntworten };
}
// Claudes Antwort auf eine Nachricht, ggf. mit Karten-Vorschlägen zum Übernehmen
function postAntwortHtml(p) {
  return `<div>${esc(p.text).replace(/\n/g, "<br>")}</div>
    ${(p.karten || []).length ? `<div class="rm-teile">${p.karten.map((v) => `<div class="rm-teil">
      <span><b>${esc(v.it)}</b> ${lautBtn(v.it, true)}<br><span class="leise">${esc(v.de)}</span></span>${karteKnopf({ gruppe: p.gruppe, lektion: p.lektion, ...v }, "Karte")}</div>`).join("")}</div>` : ""}`;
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
  const kAkt = sitzung && sitzung.liste && sitzung.liste[sitzung.pos], ein = sitzung && sitzung.eingabe;
  if (antwort) w.antwort = String(antwort);
  else if (kAkt && kAkt.k.id === id && ein && ein.eingabe) w.antwort = String(ein.eingabe).replace(/^🎤 /, "");
  else if (sprechen && sprechen.liste && sprechen.liste[sprechen.pos] && sprechen.liste[sprechen.pos].id === id && sprechen.ergebnis) w.antwort = sprechen.ergebnis.text;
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
// pro Karte/Aufgabe gilt der zuletzt geübte Stand, Tage und Lektionsschritte werden vereinigt.
const SYNC_API = "https://api.github.com/repos/StefanReinhart/italienisch", SYNC_ZWEIG = "lernstand", SYNC_DATEI = "lernstand.json";
let syncSha = null, syncTimer = null, syncLaeuft = false, syncLetzterInhalt = null, syncStatus = "";
const SYNC_FELDER = ["karten", "grammatik", "aussprache", "nuesse", "aussortiert", "fehlerLog", "eigeneKarten", "postStatus", "fehlerMuster", "typWeg", "neuThemen", "rueckGesehen", "lektionen", "eigeneAntworten", "claudeFehler", "tage", "neueHeute", "heute", "statistik", "verlauf", "themenGeuebt", "lernweg"];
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
  lokal.lektionen = mische(lokal.lektionen, fern.lektionen, (a, b) => ({ ...a, ...b, schritte: [...new Set([...(a.schritte || []), ...(b.schritte || [])])], bestanden: a.bestanden || b.bestanden }));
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
    if (geaendert && (!location.hash || location.hash === "#start" || location.hash === "#heute" || location.hash === "#lektionen")) ohneSprung(route);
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
// Verdeckt: nur Deutsch sichtbar, Italienisch erst nach Antippen
const eintragVerdecktHtml = (e, i) => `<div class="eintrag" data-auf="${i}" style="cursor:pointer">${lautBtn(e.it, true)}<div class="mitte">
  <div class="it">${esc(e.de)}</div><div class="de verdeckt-it" data-it="${esc(e.it)}">👆 antippen zum Aufdecken</div></div></div>`;
function phrasenGruppe(id) {
  const g = GRUPPE_NACH_ID[id]; if (!g) return geheZu("phrasen");
  setzeKopf(g.name, "phrasen");
  const verdeckt = !!S.einstellungen.phrasenVerdeckt;
  zeige(`${umschalter("pverdeckt", verdeckt ? "ja" : "nein", [["nein", "Alles zeigen"], ["ja", "Italienisch verdecken"]])}
    <p class="leise">${verdeckt ? "Du siehst nur den deutschen Satz. Hör ihn dir mit 🔊 an oder überleg selbst – antippen zeigt das Italienische." : "🔊 zum Anhören · Satz antippen für Erklärung und Lernstand."}</p>
    <div class="liste">${g.eintraege.map((e, i) => (verdeckt ? eintragVerdecktHtml(e, i) : kachelHtml(e))).join("")}</div>
    <div class="reihe"><button class="btn" id="ueben">🎤 Diese Sätze sprechen üben</button></div>`);
  $app.querySelectorAll("#pverdeckt button").forEach((b) => (b.onclick = () => { S.einstellungen.phrasenVerdeckt = b.dataset.w === "ja"; speichern(); ohneSprung(() => phrasenGruppe(id)); }));
  $app.querySelectorAll("[data-auf]").forEach((z) => (z.onclick = (ev) => {
    if (ev.target.closest("[data-sprich]")) return;
    const feld = z.querySelector("[data-it]");
    if (feld.classList.contains("verdeckt-it")) { feld.textContent = feld.dataset.it; feld.classList.remove("verdeckt-it"); feld.style.color = "var(--gruen)"; feld.style.fontWeight = "650"; }
  }));
  document.getElementById("ueben").onclick = () => sprechenStarten(g.eintraege);
}
// ---------- Wörterbuch: nur Wörter (keine Sätze), Verben mit ihren Formen ----------
// Quellen: Wortschatz-Themen, einzelne Wörter aus den Lektionen und data/woerterbuch.js (Grundformen aus Phrasen/Sätzen).
const istEinzelwort = (e) => !/[.?!…]$/.test(e.it.trim()) && e.it.trim().split(/\s+/).length <= 4;
const WB_NACH_ID = {}; // nur noch ein Rückfall für alte Verweise auf Zusatzwörter, die es inzwischen als Karte gibt
zeilen(window.WOERTERBUCH || "").forEach((e) => { const id = "wb:" + e.it; WB_NACH_ID[id] = { it: e.it, de: e.de, id, nurWb: true }; });
// Das Wörterbuch ist eine Ansicht: alle Karten, die ein Wort sind (wächst mit jeder neuen Karte von selbst), alphabetisch ohne Artikel
let WB_LISTE = null, WB_LISTE_N = -1;
function woerterbuchListe() {
  themenZuordnen();
  if (WB_LISTE && WB_LISTE_N === ALLE_KARTEN.length) return WB_LISTE;
  const gesehen = new Set(), aus = [];
  ALLE_KARTEN.filter((k) => WORT_IDS.has(k.id)).forEach((e) => { const t = e.it.toLowerCase().trim(); if (gesehen.has(t)) return; gesehen.add(t); aus.push(e); });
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
    const punkte = ausAn(id + "|" + r) ? `<span class="leise" title="für diesen Lernstand aussortiert">🗃️</span>` : sicher ? `<b class="ms-fest">sitzt</b>` : !z ? `<span class="leise">neu</span>` : `<span title="${STUFEN_NAMEN[st]}">${"●".repeat(n)}<span class="ms-leer">${"○".repeat(3 - n)}</span></span>`;
    return `<div class="ms-zeile">${sym} ${punkte}</div>`;
  };
  if (istAussortiert(id)) return `<div class="ministufen"><span class="aussortiert-hinweis">🗃️ aussortiert</span></div>`;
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
function lernstandZeile(id, r) {
  const z = zustand(id, r), name = { "it-de": "👁️ lesen", "de-it": "🗣️ sprechen", "de-it-s": "✍️ schreiben", "it-de-h": "🎧 hören" }[r];
  const sicher = istSicher(id, r);
  const ausR = ausAn(id + "|" + r);
  const knoepfe = `<div class="ls-knoepfe"><button class="btn zweit klein-btn${ausR ? " an" : ""}" data-austoggle="${esc(id)}|${r}">${ausR ? "🗃️ aussortiert ✓" : "🗃️ Aussortieren"}</button><button class="btn zweit klein-btn${sicher ? " an" : ""}" data-sicher="${esc(id)}|${r}" role="checkbox" aria-checked="${sicher}">${sicher ? "✓" : "☐"} Sitzt</button>${z && (z.wdh || z.S) && !istLernstatus(fsrsBereit(z)) ? `<button class="btn zweit klein-btn" data-neulernen="${esc(id)}|${r}">↺ Nochmal lernen</button>` : ""}</div>`;
  if (!z || !z.wdh) return `<tr><td>${name}</td><td colspan="2" class="leise">${z ? "noch nicht gewusst" : "noch nicht gelernt"}${knoepfe}</td></tr>`;
  const tage = Math.round((z.faellig - Date.now()) / TAG);
  const wann = tage <= 0 ? "heute dran" : tage === 1 ? "morgen wieder" : `in ${tage < 60 ? tage + " Tagen" : Math.round(tage / 30) + " Monaten"} wieder`;
  return `<tr><td>${name}</td><td>${lernstandHtml(id, r)}</td><td class="leise">${wann}<br>${z.richtig} × richtig · ${z.falsch} × falsch${knoepfe}</td></tr>`;
}
// Liste der aussortierten Karten – antippen öffnet die Karte, dort „↩️ Wieder aufnehmen“
// Aussortierte Grammatik-Aufgaben (Verbformen, Zahlen, Artikel …): keine Karten, nur Kennungen wie „verb:avere:0“ ohne „|“
const aussortierteGrammatik = () => Object.keys(S.aussortiert || {}).filter((k) => ausAn(k) && !k.includes("|") && !KARTE_NACH_ID[k]).map((k) => grammatikZiel(k)).filter(Boolean);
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
  const id = decodeURIComponent(arg || ""), e = KARTE_NACH_ID[id] || WB_NACH_ID[id];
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
      ${istAussortiert(id) ? `<p class="meldung info" style="margin-top:10px">🗃️ Diese Karte ist aussortiert und kommt nicht mehr dran.</p><button class="btn voll" id="wAussort">↩️ Wieder aufnehmen</button>` : `<button class="btn zweit voll" id="wAussort" style="margin-top:10px">🗃️ Ganz aussortieren (alle Lernstände)</button><p class="leise">Nur einen Lernstand aussortieren: oben in der Tabelle beim jeweiligen Lernstand.</p>`}`
      : `<p class="leise">Für diesen Eintrag gibt es keine eigene Karteikarte.</p>`}`);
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
  themenZuordnen();
  const gesehen = new Set(), aus = [];
  ALLE_KARTEN.forEach((k) => { const t = k.it.toLowerCase().trim(); if (gesehen.has(t) || WORT_IDS.has(k.id)) return; gesehen.add(t); aus.push(k); }); // Wörter stehen im Wörterbuch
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
// ---------- Einstellungen ----------
function einstellungen(arg) {
  setzeKopf("Einstellungen", arg === "heute" ? "heute" : "start");
  const E = S.einstellungen;
  const H = E.heute || {};
  zeige(`
    <h2 id="einstHeute" style="margin-top:4px">📅 Heute üben – Anzahl je Schritt</h2>
    <div class="einstellung">
      ${HEUTE_REGLER.map(([k, name, was, max, schritt]) => `<label for="ha_${k}">${name}: <span id="haw_${k}">${heuteAnzahl(k) ? heuteAnzahl(k) + " " + was : "aus"}</span></label>
      <input type="range" id="ha_${k}" data-ha="${k}" data-was="${was}" min="0" max="${max}" step="${schritt}" value="${heuteAnzahl(k)}">`).join("")}
      <p class="leise">0 = Schritt ausschalten. Wie viele neue Karten „Neues entdecken“ bringt, steht unten bei „Neue Karten pro Tag“. Die harten Nüsse sind ein Teil der Karten bei „Fehler wiederholen“.</p>
      ${Object.keys(H).length ? `<button class="btn zweit voll" id="haStandard">↺ Zurück auf die üblichen Werte</button>` : ""}
    </div>
    <h2>🔊 Vorlesen &amp; Lernen</h2>
    <div class="einstellung"><label>Stimme</label>
      ${stimmen.length ? `<select id="stimme"><option value="">Automatisch</option>${stimmen.map((v) => `<option ${v.name === E.stimme ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select>`
        : `<p class="leise">Keine italienische Stimme gefunden. Auf Android: Einstellungen → „Sprachausgabe“ (Text-in-Sprache) → Google-Sprachausgabe → Sprachdaten installieren → Italienisch.</p>`}
      <button class="btn zweit voll" id="test">🔊 Probe hören</button></div>
    <div class="einstellung"><label>Sprechtempo: <span id="tempoWert">${Math.round(E.tempo * 100)} %</span></label>
      <input type="range" id="tempo" min="0.5" max="1.2" step="0.05" value="${E.tempo}"></div>
    <div class="einstellung"><label>Neue Karten pro Tag: <span id="neuWert">${E.neueProTag}</span></label>
      <input type="range" id="neu" min="5" max="40" step="5" value="${E.neueProTag}">
      <p class="leise">Die eine Zahl für alles Neue: „Neues entdecken“, „Neue kennenlernen“ in den Themen und gemischte Runden zählen zusammen. Ist sie erreicht, fragt die App, ob du trotzdem 10 weitere möchtest – keine harte Sperre. Im „Neues entdecken“ zählt jede Karte einmal – deine Antwort gilt dort für alle Richtungen (lesen, sprechen, schreiben). Die Zahl stellst du hier selbst ein.</p></div>
    <div class="einstellung"><label>Selbst sagen und schreiben bis: <span id="maxAWert">${maxAktivWoerter() ? maxAktivWoerter() + " Wörter" : "keine Grenze"}</span></label>
      <input type="range" id="maxA" min="0" max="15" step="1" value="${maxAktivWoerter()}">
      <p class="leise">Längere Sätze kommen nur noch zum 👁️ Lesen und 🎧 Hören dran, nicht zum 🗣️ Sprechen und ✍️ Schreiben – kurze Wendungen lassen sich aktiv viel besser lernen. 0 = keine Grenze. Dein Lernstand bleibt erhalten.</p></div>
    <div class="einstellung"><label>Wiederholungen pro Tag höchstens: <span id="wdhPTWert">${E.wdhProTag || 200}</span></label>
      <input type="range" id="wdhPT" min="50" max="500" step="25" value="${E.wdhProTag || 200}">
      <p class="leise">Danach ist für heute Schluss mit Wiederholen. Gilt für alle Karteikarten-Runden zusammen.</p></div>
    <div class="einstellung schalter"><span><b>Nach einem Fehler ganz von vorn</b><br><small class="leise">Aus (empfohlen): Eine vergessene Karte verliert einen Teil ihres Abstands und kommt bald wieder. An: Sie fängt wie eine neue Karte von vorn an.</small></span><input type="checkbox" id="vonVorn" ${E.fehlerVonVorn ? "checked" : ""}></div>
    <div class="einstellung schalter"><span><b>Automatisch vorlesen</b><br><small class="leise">bei Karteikarten</small></span><input type="checkbox" id="auto" ${E.automatischVorlesen ? "checked" : ""}></div>
    <div class="einstellung schalter"><span><b>🎧 Nur hören</b><br><small class="leise">Bekannte Karten werden gehört statt gelesen und zählen für den eigenen Lernstand 🎧 hören. Auch bei Sprechen und Hör-Dialogen erst nur vorlesen – Text mit „👁️ Text einblenden“.</small></span><input type="checkbox" id="nurHoerenE" ${E.nurHoeren ? "checked" : ""}></div>
    <div class="einstellung"><span><b>Vier Lernstände je Karte</b><br><small class="leise">👁️ lesen (aufdecken) · 🎧 hören (Text hören und verstehen – kommt dazu, sobald du die Karte einmal gelesen hast) · 🗣️ sprechen (mit dem Mikrofon antworten) · ✍️ schreiben (eintippen). Jeder hat eigene Wiederholungen. Bei „Heute üben → Wiederholen“ wählst du Schreiben, Sprechen oder Beides.</small></span></div>
    <h2>☁️ Lernstand sichern &amp; abgleichen</h2>
    ${githubSchluessel()
      ? `<p class="leise">Mit deinem GitHub-Schlüssel wird der Lernstand <b>automatisch online gesichert</b> und zwischen Handy und PC <b>abgeglichen</b> – beim Öffnen der App und etwa eine Minute nach dem Üben. Pro Karte gilt der zuletzt geübte Stand.<br>${esc(syncStatus || (S.letzteSicherung ? "Zuletzt gesichert: " + new Date(S.letzteSicherung).toLocaleString("de-DE") : "Noch nicht abgeglichen."))}</p>
         <button class="btn voll" id="syncJetzt">🔄 Jetzt abgleichen</button>`
      : `<p class="leise">Dein Lernstand liegt <b>nur auf diesem Gerät</b>. Trage unten den GitHub-Schlüssel ein – dann wird er automatisch gesichert und zwischen Handy und PC abgeglichen. Ohne Schlüssel: mit „Sichern“ eine Datei speichern (z. B. in Google Drive).${S.letzteSicherung ? " Zuletzt gesichert: " + new Date(S.letzteSicherung).toLocaleDateString("de-DE") + "." : ""}</p>`}
    <div class="reihe"><button class="btn zweit" id="export">💾 Als Datei sichern</button><button class="btn zweit" id="import">📂 Datei einlesen</button></div>
    <input type="file" id="datei" accept=".json,application/json" hidden>
    <button class="btn rot voll" id="reset" style="margin-top:20px">Lernstand löschen</button>
    <h2>✉️ Fragen &amp; Wünsche an Claude</h2>
    ${(() => {
      const alle = S.wuensche || [], offen = alle.filter((w) => !w.gesendet);
      return `<div class="einstellung">
        <button class="btn voll" data-gehe="postfach" style="margin-bottom:10px">✉️ Zum Postfach – Nachrichten schreiben und Antworten lesen</button>
        <p class="leise">Zu einzelnen Karten fragst du am besten direkt bei der Karte: „❓ Erklärung wünschen / Frage stellen“ bzw. „✉️ Frage an Claude“.</p>
        <p style="margin-top:0">${alle.length ? `Auf der Liste: <b>${alle.length}</b>${offen.length ? ` – davon <b>${offen.length} noch nicht gesendet</b>` : " – alle an GitHub gesendet"}.` : "Noch nichts auf der Liste."}</p>
        ${alle.length ? `<details><summary class="leise">Liste ansehen</summary><p class="leise">${alle.map((w) => esc(wunschText(w)) + (w.gesendet ? " ✓" : "")).join("<br>")}</p></details>` : ""}
        ${wunschStatus ? `<p class="leise">${esc(wunschStatus)}</p>` : ""}
        <p class="leise">Gesendete Wünsche liest Claude bei der nächsten Bearbeitung der App aus und schreibt die Erklärungen dazu. Damit die Wünsche automatisch ankommen, braucht dieses Gerät einmalig den <b>GitHub-Schlüssel</b> (derselbe wie für die Bearbeiten-Seite): ${!githubSchluessel() ? "<b>fehlt noch</b>" : (S.schluesselInfo || {}).ungueltig ? "<b style='color:var(--rot)'>✗ gilt nicht mehr</b>" : "<b>✓ vorhanden</b>"}</p>
        ${schluesselWarnung()}
        <details${(S.schluesselInfo || {}).ungueltig ? " open" : ""}><summary class="leise">Schlüssel abgelaufen? So erneuerst du ihn</summary>
          <p class="leise">Auf github.com (als StefanReinhart angemeldet): Profilbild → <b>Settings</b> → ganz unten <b>Developer settings</b> → <b>Personal access tokens</b> → <b>Fine-grained tokens</b> → deinen Schlüssel antippen → <b>Regenerate token</b>. Den neuen Schlüssel kopieren und hier unten einfügen – auf jedem Gerät (Handy, beide PCs).
          Ist keiner mehr da: <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">neuen anlegen</a> – nur Projekt <b>italienisch</b>, Recht <b>Contents: Read and write</b>.</p></details>
        <input type="password" id="ghSchluessel" placeholder="github_pat_… einfügen" autocomplete="off" style="font-family:monospace">
        <label for="ghAblauf" class="leise" style="font-weight:400">Läuft ab am (steht bei GitHub beim Schlüssel – für eine Erinnerung 14 Tage vorher):</label>
        <input type="date" id="ghAblauf" value="${(S.schluesselInfo || {}).ablauf ? new Date(S.schluesselInfo.ablauf).toISOString().slice(0, 10) : ""}">
        <div class="reihe" style="margin-bottom:0"><button class="btn zweit" id="ghSpeichern">Schlüssel speichern</button>${offen.length ? `<button class="btn" id="wSenden">Jetzt senden</button>` : ""}${alle.length ? `<button class="btn zweit" id="wKopieren">📋 Liste kopieren</button>` : ""}</div>
      </div>`;
    })()}
    <h2>🎨 Aussehen</h2>
    <button class="btn zweit voll" data-gehe="galerie">🎨 Übungs-Galerie – so sehen die Übungen aus</button>
    <h2>Inhalte</h2>
    <a class="btn zweit voll" href="bearbeiten.html" style="text-decoration:none">✏️ Wörter, Phrasen und Fragen bearbeiten (am PC)</a>
    <p class="leise" style="margin-top:20px"><span id="versionText">Version ?</span> · Vorlesen: ${TTS ? "ja" : "nein"} · Spracherkennung: ${SR ? "ja" : "nein"}</p>`);
  // Versionsnummer aus dem Offline-Speicher lesen (wird beim Veröffentlichen automatisch erhöht)
  if (window.caches) caches.keys().then((k) => { const v = k.map((x) => (x.match(/italienisch-v(\d+)/) || [])[1]).filter(Boolean).sort((a, b) => b - a)[0]; const el = document.getElementById("versionText"); if (v && el) el.textContent = "Version " + v; }).catch(() => {});
  const sel = document.getElementById("stimme");
  if (sel) sel.onchange = () => { E.stimme = sel.value; speichern(); sprich("Ciao, come stai?"); };
  document.getElementById("test").onclick = () => sprich("Ciao! Benvenuto. Impariamo l'italiano insieme.");
  document.getElementById("tempo").oninput = (e) => { E.tempo = +e.target.value; document.getElementById("tempoWert").textContent = Math.round(E.tempo * 100) + " %"; speichern(); };
  document.getElementById("tempo").onchange = () => sprich("Buongiorno, come sta?");
  document.getElementById("neu").oninput = (e) => { E.neueProTag = +e.target.value; document.getElementById("neuWert").textContent = E.neueProTag; speichern(); };
  document.getElementById("maxA").oninput = (e) => { E.maxAktivWoerter = +e.target.value; document.getElementById("maxAWert").textContent = E.maxAktivWoerter ? E.maxAktivWoerter + " Wörter" : "keine Grenze"; speichern(); };
  document.getElementById("wdhPT").oninput = (e) => { E.wdhProTag = +e.target.value; document.getElementById("wdhPTWert").textContent = E.wdhProTag; speichern(); };
  document.getElementById("vonVorn").onchange = (e) => { E.fehlerVonVorn = e.target.checked; speichern(); };
  document.getElementById("auto").onchange = (e) => { E.automatischVorlesen = e.target.checked; speichern(); };
  document.getElementById("nurHoerenE").onchange = (e) => { E.nurHoeren = e.target.checked; speichern(); };
  $app.querySelectorAll("[data-ha]").forEach((r) => (r.oninput = () => {
    const k = r.dataset.ha, v = +r.value;
    E.heute = { ...(E.heute || {}), [k]: v }; speichern();
    document.getElementById("haw_" + k).textContent = v ? v + " " + r.dataset.was : "aus";
  }));
  const haS = document.getElementById("haStandard"); if (haS) haS.onclick = () => { delete E.heute; speichern(); ohneSprung(einstellungen); toast("Übliche Werte eingestellt ✓"); };
  if (arg === "heute") { const h = document.getElementById("einstHeute"); if (h) h.scrollIntoView(); }
  document.getElementById("ghSpeichern").onclick = () => {
    const roh = document.getElementById("ghSchluessel").value.replace(/[^\x21-\x7E]/g, ""), m = roh.match(/(?:github_pat_|gh[pousr]_)[A-Za-z0-9_\-]+/), s = m ? m[0] : roh;
    if (s.length < 30) return toast("Das ist zu kurz für einen GitHub-Schlüssel – bitte vollständig kopieren.", 4000);
    try { localStorage.setItem("italienisch-github-schluessel", s); } catch (e) {}
    const datum = document.getElementById("ghAblauf").value;
    S.schluesselInfo = datum ? { ablauf: Date.parse(datum + "T12:00:00") } : {}; speichern(); // neuer Schlüssel: alten Stand vergessen
    toast("Schlüssel gespeichert ✓"); schluesselPruefen(true).then(wuenscheSenden).then(() => abgleichen()).then(() => ohneSprung(einstellungen));
  };
  document.getElementById("ghAblauf").onchange = (e) => {
    const d = e.target.value;
    S.schluesselInfo = { ...(S.schluesselInfo || {}) };
    if (d) S.schluesselInfo.ablauf = Date.parse(d + "T12:00:00"); else delete S.schluesselInfo.ablauf;
    speichern(); toast(d ? "Ablaufdatum gemerkt – 14 Tage vorher kommt eine Erinnerung." : "Ablaufdatum entfernt.");
  };
  const ws = document.getElementById("wSenden");
  if (ws) ws.onclick = async () => { ws.disabled = true; ws.textContent = "Sende …"; await wuenscheSenden(); ohneSprung(einstellungen); };
  const wk = document.getElementById("wKopieren");
  if (wk) wk.onclick = async () => {
    const text = "Fragen und Wünsche zur Italienisch-App:\n" + (S.wuensche || []).map((w) => `${w.id} – ${wunschText(w)}`).join("\n");
    try { await navigator.clipboard.writeText(text); toast("Liste kopiert ✓"); } catch (e) { toast("Kopieren ging nicht."); }
  };
  const sj = document.getElementById("syncJetzt");
  if (sj) sj.onclick = async () => { sj.disabled = true; sj.textContent = "Gleiche ab …"; await abgleichen(false); ohneSprung(einstellungen); };
  document.getElementById("export").onclick = () => {
    S.letzteSicherung = Date.now(); speichern();
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `italienisch-lernstand-${heute()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const datei = document.getElementById("datei");
  document.getElementById("import").onclick = () => datei.click();
  datei.onchange = async () => {
    try {
      const d = JSON.parse(await datei.files[0].text());
      if (!d.karten) throw new Error();
      if (!confirm("Den aktuellen Lernstand durch die Datei ersetzen?")) return;
      localStorage.setItem(SPEICHER_KEY, JSON.stringify(d)); S = laden(); speichern(); toast("Lernstand eingelesen ✓"); einstellungen();
    } catch (e) { toast("Die Datei konnte nicht gelesen werden."); }
  };
  document.getElementById("reset").onclick = () => {
    if (confirm("Wirklich den gesamten Lernstand löschen? Das kann nicht rückgängig gemacht werden.")) {
      S = JSON.parse(JSON.stringify(STANDARD)); speichern(); toast("Lernstand gelöscht."); einstellungen();
    }
  };
}

// ---------- 🃏 Übungskarte: EIN gemeinsames Gerüst für ALLE Übungen ----------
// REGEL: Jede Übung (Karteikarte, Quiz, Sprechen, Frage & Antwort, Satzbau, Dialog …) zeichnet sich NUR über uebungsKarte().
// Eine Übungsart liefert Daten und schaltet Teile an oder aus – sie baut nie ein eigenes Aussehen. Neue Knöpfe oder ein neues
// Aussehen kommen hierher und wirken damit überall. Ansehen: ⚙️ Einstellungen → 🎨 Übungs-Galerie (zeigt jede Übungsart einmal).
//   uebungsKarte({
//     fortschritt: [Nr, Gesamt],      Fortschrittsleiste
//     kopf: "👁️ Was heißt das?",      kleine Anweisung über dem Haupttext
//     haupt: "in Italia",             Haupttext (HTML)
//     neben: "Ich wohne in Rom.",     zweite Zeile (HTML), optional
//     ton: "in Italia",               🔊 und 🐢 zum Vorlesen, optional
//     geloest: true,                  Aufgabe beantwortet/aufgedeckt → Lösung und Hinweis erscheinen
//     loesung: "…", hinweis: "…",     (HTML) erscheinen in der Karte, sobald geloest
//     meldung: { ok, text },          Ergebnisband (✅ / ❌), optional
//     antwort: { art: "wahl" | "tippen" | "sprechen" | "aufdecken" | "bewerten" | "ordnen", … },
//     aktionen: { id, r, sicher, nochmal, pruefen, pruefenAus, fehlerKey }   immer sichtbar: ✓ Sitzt · 🗃️ Aussortieren · 🌰 Harte Nuss · 🔁 Nochmal ·
//                                      ⁉️ War richtig · ✉️ Frage (nicht Passendes ausgegraut; „pruefenAus“ z. B. beim Hören)
//     nichtGewusst: true,             Knopf „🤷 Weiß nicht“ im Knopfband (nichtGewusstAus: ausgegraut, z. B. nach falscher Antwort · nichtGewusstText: Text nach dem Antippen)
//     inhalt: "<html>",               statt kopf/haupt/neben: fertiger Inhalt der Karte (für bestehende Aufgaben)  ·  nach: Zusatz-Block in der Karte nach der Antwort
//     nav: { zurueck: true, weiter: "Überspringen ›" }   unten fest: ‹ Zurück | Weiter ›
//   }) → HTML. Alle Knöpfe tragen data-uk="…" zum Verdrahten. Nichts wird gesperrt, auch nicht nach „Zurück“.
function uebungsKarte(c) {
  const a = c.antwort || null, fertig = !!c.geloest;
  const antwort = !a ? "" : a.art === "wahl"
    ? `<div class="optionen${a.zwei ? " zwei" : ""}">${a.optionen.map((o) => { const k = fertig && o === a.richtig ? "richtig" : a.gewaehlt === o ? "falsch" : ""; return `<button data-uk="option" data-o="${esc(o)}"${k ? ` class="${k}"` : ""}>${esc(o)}</button>`; }).join("")}</div>`
    : a.art === "tippen"
    ? `<div class="reihe uk-tippen">${a.zeilen > 1 ? `<textarea rows="${a.zeilen}" data-uk="feld" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(a.platzhalter || "Antwort eintippen …")}">${esc(a.wert || "")}</textarea>` : `<input type="text" data-uk="feld" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(a.platzhalter || "Antwort eintippen …")}" value="${esc(a.wert || "")}">`}${a.mikro ? `<button class="btn zweit" data-uk="mikro" title="Antwort sprechen">🎤</button>` : ""}<button class="btn" data-uk="pruefen">Prüfen</button></div><div class="leise" data-uk="status"></div>`
    : a.art === "sprechen"
    ? `<div class="mitte-zentriert"><button class="mikro" data-uk="mikro" aria-label="Sprechen">🎤</button><div class="leise" data-uk="status">${esc(a.status || "Tippe aufs Mikrofon und sprich.")}</div></div><div class="reihe uk-tippen"><textarea rows="2" data-uk="feld" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Erkannter Text – hier änderbar, oder selbst tippen">${esc(a.wert || "")}</textarea><button class="btn" data-uk="pruefen">Prüfen</button></div>`
    : a.art === "aufdecken"
    ? `<div class="reihe"><button class="btn" data-uk="aufdecken">Aufdecken</button>${a.mikro ? `<button class="btn${a.mikroHaupt ? "" : " zweit"}" data-uk="mikro">${a.mikro}</button>` : ""}</div>${a.mikro ? `<div class="leise" data-uk="status" style="min-height:1.2em;text-align:center"></div>` : ""}${a.feld ? `<div class="reihe uk-tippen"><textarea rows="2" data-uk="feld" lang="it" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Erkannter Text – hier änderbar, oder selbst tippen"></textarea><button class="btn" data-uk="pruefen">Prüfen</button></div>` : ""}`
    : a.art === "bewerten"
    ? `${a.titel ? `<p class="leise" style="text-align:center;margin:6px 0 2px">${a.titel}</p>` : ""}<div class="${a.reihe ? "reihe" : "bewertung"}">${a.knoepfe.map((k) => `<button class="${k.cls}" data-uk="bewerten" ${k.attr || "data-n"}="${k.wert != null ? k.wert : k.n}">${k.name}${k.klein ? `<small>${k.klein}</small>` : ""}</button>`).join("")}</div>${a.fuss ? `<p class="leise" style="text-align:center">${a.fuss}</p>` : ""}`
    : a.art === "ordnen"
    ? `<div class="antwortfeld">${(a.gewaehlt || []).map((w, i) => `<button class="baustein" data-uk="weg" data-weg="${i}">${esc(w)}</button>`).join("") || `<span class="leise">Tippe die Wörter unten in der richtigen Reihenfolge an.</span>`}</div><div class="bausteine">${a.woerter.map((w, k) => `<button class="baustein${(a.benutzt || []).includes(k) ? " weg" : ""}" data-uk="wort" data-k="${k}">${esc(w)}</button>`).join("")}</div>${a.geprueft ? "" : `<div class="reihe"><button class="btn" data-uk="pruefen"${a.pruefenAus ? " disabled" : ""}>Prüfen</button><button class="btn zweit" data-uk="leeren">Zurücksetzen</button></div>`}`
    : "";
  return `${c.fortschritt ? fortschrittsLeiste(c.fortschritt[0], c.fortschritt[1]) : ""}
    <div class="uk-karte">
      ${c.inhalt != null ? c.inhalt : `${c.kopf ? `<div class="uk-kopf">${c.kopf}</div>` : ""}<div class="uk-haupt">${c.haupt}</div>${c.neben ? `<div class="uk-neben">${c.neben}</div>` : ""}`}
      ${c.ton ? `<div class="uk-ton">${lautBtn(c.ton)}${langsamBtn(c.ton)}</div>` : ""}
      ${fertig && c.loesung ? `<div class="uk-trenner"></div><div class="uk-loesung">${c.loesung}</div>` : ""}
      ${fertig && c.hinweis ? `<div class="uk-hinweis">💡 ${c.hinweis}</div>` : ""}
      ${fertig && c.nach ? c.nach : ""}
    </div>
    ${c.meldung ? `<div class="meldung ${c.meldung.art || (c.meldung.ok ? "gut" : "schlecht")}">${c.meldung.text}</div>${c.meldung.extra || ""}` : ""}
    ${antwort}
    ${c.unter || ""}
    ${aktionsLeiste({ immer: true, bereit: fertig, weiss: c.nichtGewusst ? (c.nichtGewusstAus ? "aus" : c.nichtGewusstText ? "gemerkt" : "ok") : "aus", weissText: c.nichtGewusstText, ...(c.aktionen || {}) })}
    ${c.nav ? `<div class="reihe sprechleiste"><button class="btn zweit" data-uk="zurueck"${c.nav.zurueck ? "" : " disabled"}>‹ Zurück</button><button class="btn${(c.nav.primaer != null ? c.nav.primaer : fertig) ? "" : " zweit"}" data-uk="navweiter">${c.nav.weiter || (fertig ? "Weiter ›" : "Überspringen ›")}</button></div>` : ""}`;
}
// 🎨 Übungs-Galerie: jede Übungsart einmal in der einheitlichen Übungskarte (nur Muster, die Knöpfe tun nichts)
function galerieSeite() {
  setzeKopf("🎨 Übungs-Galerie", "einstellungen");
  const sitzt = `<button class="btn zweit b-sicher" data-uk="sitzt">☐ Sitzt<small>kommt in 6 Monaten</small></button>`;
  const akt = { sicher: sitzt, id: "p_praep:aroma", r: "it-de", nochmal: "galNochmal", pruefen: "meine Antwort" };
  const bew = [{ n: 0, cls: "b-nochmal", name: "✗ Nicht gewusst", klein: "1 Min" }, { n: 1, cls: "b-schwer", name: "Schwer", klein: "10 Min" }, { n: 2, cls: "b-gut", name: "Gut", klein: "3 Tage" }, { n: 3, cls: "b-leicht", name: "Leicht", klein: "8 Tage" }];
  const bsp = [
    ["1. Karteikarte – Frage", { fortschritt: [1, 12], kopf: "👁️ Was heißt das?", haupt: "in Italia", ton: "in Italia", antwort: { art: "aufdecken" }, aktionen: { id: "p_praep:aroma", r: "it-de" }, nav: { zurueck: false } }],
    ["2. Karteikarte – aufgedeckt, bewerten", { fortschritt: [1, 12], kopf: "👁️ Was heißt das?", haupt: "in Italia", ton: "in Italia", geloest: true, loesung: "in Italien / nach Italien", hinweis: "Länder → in. Beispiele: Sono in Italia. · Vado in Italia in estate.", antwort: { art: "bewerten", knoepfe: bew }, aktionen: akt, nav: { zurueck: true, weiter: "Überspringen ›" } }],
    ["3. Quiz: Auswahl – offen (Lückensatz)", { fortschritt: [3, 10], kopf: "👁️ Welches Wort fehlt?", neben: "Ich wohne in Rom.", haupt: "Abito <u>&nbsp;&nbsp;?&nbsp;&nbsp;</u> Roma.", antwort: { art: "wahl", zwei: true, optionen: ["a", "ad", "alla", "in"] }, aktionen: { id: "p_praep:aroma", r: "it-de" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["4. Quiz: Auswahl – richtig beantwortet", { fortschritt: [3, 10], kopf: "👁️ Welches Wort fehlt?", neben: "Ich wohne in Rom.", haupt: "Abito <u>&nbsp;&nbsp;a&nbsp;&nbsp;</u> Roma.", geloest: true, hinweis: "Städte → a: a Roma, a Milano.", meldung: { ok: true, text: "✅ Richtig! <b>Abito a Roma.</b>" }, antwort: { art: "wahl", zwei: true, optionen: ["a", "ad", "alla", "in"], gewaehlt: "a", richtig: "a" }, aktionen: akt, nichtGewusst: true, nav: { zurueck: true } }],
    ["5. Eintippen – falsch beantwortet", { fortschritt: [4, 10], kopf: "✍️ Fehlendes Wort eintippen", neben: "Ich fahre nach Mailand.", haupt: "Vado <u>&nbsp;&nbsp;?&nbsp;&nbsp;</u> Milano.", geloest: true, hinweis: "Städte → a: a Roma, a Milano.", meldung: { ok: false, text: "❌ Leider falsch (du: „in“). Richtig: <b>Vado a Milano.</b>" }, antwort: { art: "tippen", wert: "in", mikro: true }, aktionen: { ...akt, pruefen: "in" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["6. Hören", { fortschritt: [2, 10], kopf: "🎧 Hör genau hin", haupt: "Was bedeutet das?", ton: "in Italia", antwort: { art: "wahl", optionen: ["in Italien", "in der Stadt", "im Büro", "zu Hause"], gewaehlt: "in Italien", richtig: "in Italien" }, geloest: true, meldung: { ok: true, text: "✅ Richtig! <b>in Italia = in Italien</b>" }, aktionen: { ...akt, pruefen: null, pruefenAus: true }, nichtGewusst: true, nav: { zurueck: true } }],
    ["7. Sprechen", { fortschritt: [5, 15], kopf: "🗣️ Sag auf Italienisch", haupt: "Ich wohne in Rom.", antwort: { art: "sprechen", status: "Tippe aufs Mikrofon und sag den Satz." }, aktionen: { id: "p_praep:aroma", r: "de-it", nochmal: "galNochmal" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["8. Frage & Antwort", { fortschritt: [2, 5], kopf: "🗣️ Beantworte die Frage", haupt: "Dove abiti?", neben: "Wo wohnst du?", ton: "Dove abiti?", antwort: { art: "tippen", mikro: true }, aktionen: { id: "p_praep:aroma", r: "de-it" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["9. Satzbau", { fortschritt: [1, 8], kopf: "🧩 Bilde den Satz", haupt: "Ich wohne in Rom.", antwort: { art: "ordnen", woerter: ["Roma", "a", "Abito"], gewaehlt: ["Abito"], benutzt: [2] }, aktionen: { id: "p_praep:aroma", r: "de-it" }, nichtGewusst: true, nav: { zurueck: true } }]
  ];
  zeige(`
    <p>So sollen künftig <b>alle</b> Übungen aussehen: Karteikarten, Quiz, Hören, Sprechen, Frage &amp; Antwort und Satzbau. Es gibt <b>ein</b> Gerüst; jede Übungsart schaltet nur die Teile an oder aus, die sie braucht. Ändert man etwas am Gerüst, gilt es überall.</p>
    <p class="leise">Hier siehst du jede Übungsart einmal als Muster – die Knöpfe tun nichts.</p>
    ${bsp.map(([titel, c]) => `<h2>${titel}</h2><div class="uk-muster">${uebungsKarte(c)}</div>`).join("")}`);
}

// ---------- Navigation ----------
function route(zurueck) {
  if (TTS) speechSynthesis.cancel();
  dialogAnsicht.laeuft = false;
  if (erkennung) { const alt = erkennung; erkennung = null; try { alt.abort(); } catch (e) {} }
  const h = location.hash.replace(/^#/, "") || "start";
  const [teil, arg] = h.split("/");
  const seiten = {
    start: startseite, karten: kartenMenue, karte: karteZeigen, grammatik: grammatikMenue, verben: () => verbenMenue(arg),
    tabellen: verbTabellen, verb: () => verbSeite(arg), regeln: () => regelnSeite(arg), kurs: () => kursSeite(arg), kursregeln: () => kursRegelnSeite(arg), kurssaetze: () => kursSaetzeSeite(arg), kurswendungen: () => kursWendungenSeite(arg), kursquer: () => kursQuerSeite(arg), praepkurs: () => kursSeite("praep" + (arg ? ":" + arg : "")), praepregeln: () => kursRegelnSeite("praep:" + arg), artikel: artikelStart, cecisono: ceListe, verbsatz: vsatzListe, satzliste: satzbauListe,
    heute: heuteMenue, dialoge: dialogeMenue, dialog: () => dialogZeigen(arg), claude: claudeMenue,
    lektionen: () => ersetzeDurch("themen"), lektion: () => ersetzeDurch(arg ? "thema/" + arg : "themen"), themen: themenSeite, thema: () => themaSeite(arg), lerkl: () => lektionErklaerung(arg),
    uebung: () => (arg === "zahlen" ? uebungStarten("Zahlen", [{ zahlen: true }], "grammatik", "uebung/zahlen") : LUECKEN[arg] ? lueckenSeite(arg) : geheZu("grammatik")), satzbau: () => { satz = null; satzbauZeigen(); }, quiz: quizZeigen,
    hoeren: hoerenMenue, sprechen: sprechenMenue, "sprechen-ueben": sprechenZeigen,
    gespraech: () => (arg ? gespraechThemaSeite(arg) : gespraechMenue()), "gespraech-ueben": gespraechZeigen,
    rueckmeldungen: postfachSeite, postfach: postfachSeite, kategorie: () => kategorieSeite(arg), postarchiv: postArchivSeite, fehler: fehlerMenue, fehlerkarten: fehlerKartenSeite, fehlerliste: () => fehlerListeSeite(arg), typfehler: () => typFehlerSeite(arg), nuesse: nuesseSeite, schwierig: schwierigSeite, "satzbau-fehler": () => { satz = null; satzbauStart(schwacheSaetze()); },
    phrasen: () => (arg ? phrasenGruppe(arg) : phrasenbuchSeite()), nachschlagen, aussortiert: aussortiertSeite, fehleranalyse: fehleranalyseSeite, themaueben: () => themaUebenSeite(arg), einstellungen: () => einstellungen(arg), stand: () => standSeite(arg), lernen: () => lernenSeite(arg), phrasenbuch: phrasenbuchSeite, wort: () => wortSeite(arg), lernkurve: lernkurveSeite, statistik: () => (arg ? statistikListe(arg) : lernkurveSeite()), lernweg: lernwegSeite, galerie: galerieSeite
  };
  (seiten[teil] || startseite)();
  const y = zurueck === true && history.state && history.state.scroll; if (y) window.scrollTo(0, y); // beim Zurückkommen an dieselbe Stelle
}
eigeneKartenEinbauen(); // eigene Karten (per Knopf hinzugefügt) einsortieren, bevor die erste Seite erscheint
window.addEventListener("hashchange", () => route(true)); // Zurück/Vor im Verlauf
kartenUmziehen(); // Lernstand alter Kennungen zur neuen Karte umziehen
richtungenEinplanenEinmalig(); // einmalig: 🗣️ / ✍️ schon begonnener Karten gestaffelt einplanen (speichert selbst)
neuThemenVorbelegen(); // einmalig: Themen mit begonnenen Karten für „Neues entdecken“ vorab anhaken
satzFehlerNachholen(); // Wortstellungs-Fehler aus der Fehleranalyse auch bei „Satzbau“ vormerken (je Eintrag einmal)
speichern(); // übernommenen Lernstand (Version 1 → 2) gleich sichern
route();
setTimeout(() => { schluesselPruefen(); wuenscheSenden(); abgleichen(); }, 3000); // Schlüssel prüfen, Wünsche nachsenden, Lernstand abgleichen
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") { schluesselPruefen(); abgleichen(); } // anderes Gerät hat vielleicht geübt
  else if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; abgleichen(); } // beim Verlassen noch schnell sichern
});

// ---------- Offline-Funktion ----------
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  const hatteSteuerung = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hatteSteuerung) return;
    // Neue Version ist da: auf der Startseite sofort neu laden, sonst nicht mitten in der Übung stören
    const h = location.hash.replace("#", "");
    if (!h || h === "start" || h === "einstellungen") location.reload();
    else toast("Neue Version geladen – sie ist beim nächsten Öffnen der Startseite da.", 5000);
  });
  // Beim Zurückkehren zur Startseite eine bereits geladene neue Version aktivieren
  window.addEventListener("hashchange", () => {
    if ((location.hash === "#start" || !location.hash) && navigator.serviceWorker.controller && window.__neueVersion) location.reload();
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => { window.__neueVersion = true; });
  // Beim Öffnen der App (auch aus dem Hintergrund) nach einer neuen Version schauen
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then((r) => r && r.update()).catch(() => {});
  });
}
