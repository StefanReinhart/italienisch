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

// ---------- Bildschirm-Zustand, der beim Wechsel zwischen Seiten erhalten bleibt (Suchtexte, Ansichten, Entwürfe) ----------
const UI = {
  scrollBehalten: false,
  standSuche: "", statSuche: "", statTagWahl: null, // Statistik: Suchtext bleibt erhalten, wenn man von der Karte zurückkommt
  verbGruppeZuletzt: "alle",
  satzDe: null, kartenText: null, kartenAnzahl: -1, // Listen: Zwischenspeicher für die Suche
  heuteOptionenOffen: false,
  claudeWerte: { szene: "bar", frage: "" },
  faZeitraum: "30",
  postEntwurf: "", wunschStatus: "",
  letzteSuche: "", phrasenbuchSuche: "", phrasenbuchAnsicht: "az", phrasenbuchThema: "",
};
// ---------- Daten aufbereiten ----------
// Zeile: "italienisch | deutsch" (Satzbau-Sätze)
function zeilen(text) {
  return text.split("\n").map((z) => z.trim()).filter((z) => z && z.includes("|"))
    .map((z) => { const [it, de, id] = z.split("|").map((s) => s.trim()); return { it, de, kennung: id || "" }; });
}
// Karten (data/karten.js): "Kennung | Thema | Niveau | Art (W = Wort, P = Phrase) | Italienisch | Deutsch" – jede Karte gehört zu genau einem Thema
const kartenZeilen = (text) => text.split("\n").map((z) => z.trim()).filter((z) => z && !z.startsWith("#") && z.includes("|"))
  .map((z) => { const [id, thema, niveau, art, it, de] = z.split("|").map((s) => s.trim()); return { id, thema, niveau, art, it, de }; });
const THEMEN_LISTE = window.THEMEN_DATEN.map((t) => ({ id: t.id, sym: t.sym, name: t.name, auffang: !!t.auffang }));
const AUFFANG_THEMA = THEMEN_LISTE.find((t) => t.auffang) || THEMEN_LISTE[0]; // hierhin kommen Karten ohne gültiges Thema
const THEMA_NACH_ID = Object.fromEntries(THEMEN_LISTE.map((t) => [t.id, t]));
const themaFinden = (id) => THEMA_NACH_ID[id] || null;
const ALLE_KARTEN = kartenZeilen(window.KARTEN);
ALLE_KARTEN.forEach((k) => { if (!THEMA_NACH_ID[k.thema]) k.thema = AUFFANG_THEMA.id; if (k.art !== "W") k.art = "P"; if (k.niveau !== "A2") k.niveau = "A1"; }); // Tippfehler in der Datei fangen (die Prüfung beim Veröffentlichen meldet sie)
const KARTE_NACH_ID = Object.fromEntries(ALLE_KARTEN.map((k) => [k.id, k]));
const ALLE_WOERTER = ALLE_KARTEN.filter((k) => k.art === "W");
const SAETZE_LISTE = zeilen(SAETZE).map((x) => ({ it: x.it, de: x.de, id: x.kennung })); // id = UUID aus data/saetze.js (dritte Spalte)
const SATZ_NACH_ID = Object.fromEntries(SAETZE_LISTE.map((x) => [x.id, x]));
// Jedes Thema hat zwei Kartengruppen: Wörter (tw_<Thema>) und Phrasen (tp_<Thema>) – mehr Gruppen gibt es nicht.
const GRUPPE_NACH_ID = {}, THEMA_KARTEN = {};
// alle Karten eines Themas (auch aussortierte): erst die Wörter, dann die Phrasen
const themaKartenBilden = (id) => { THEMA_KARTEN[id] = GRUPPE_NACH_ID["tw_" + id].eintraege.concat(GRUPPE_NACH_ID["tp_" + id].eintraege); };
THEMEN_LISTE.forEach((Th) => {
  [["tw_", "Wörter", "W"], ["tp_", "Phrasen", "P"]].forEach(([vor, name, art]) => {
    GRUPPE_NACH_ID[vor + Th.id] = { id: vor + Th.id, name: Th.name + ": " + name, kurz: name, icon: Th.sym, liste: "", eintraege: ALLE_KARTEN.filter((k) => k.thema === Th.id && k.art === art) };
  });
  themaKartenBilden(Th.id);
});
const gruppenWoerter = () => THEMEN_LISTE.map((t) => GRUPPE_NACH_ID["tw_" + t.id]).filter((g) => g.eintraege.length);
const gruppenPhrasen = () => THEMEN_LISTE.map((t) => GRUPPE_NACH_ID["tp_" + t.id]).filter((g) => g.eintraege.length);

// ---------- Kennungen: jede Karte hat eine UUID (data/karten.js, erste Spalte) ----------
// Neue Karten bekommen eine Zufalls-UUID.
const neueUuid = () => crypto.randomUUID();
// ---------- Speichern im Handy ----------
const SPEICHER_KEY = "italienisch-app-v1";
const STANDARD = {
  version: 2,
  karten: {},          // "id|richtung" → { ease, intervall, wdh, faellig, richtig, falsch, vergessen }
  grammatik: {},       // "verb:essere:0", "art:il libro", "satz:…" → { intervall, faellig, richtig, falsch }
  aussprache: {},      // id → { versuche, bester, letzter }
  nuesse: {},          // id → { drin, seit, serie, zuletzt } – „harte Nüsse“ (von Hand markiert)
  aussortiert: {},     // id → { aus, zuletzt } – Karten, die man nicht mehr lernen möchte (wieder aufnehmbar); mit „bis“ = ⏸️ pausiert bis zu diesem Datum
  fehlerLog: {},       // falsche Antworten wörtlich (höchstens 500) – für die 📊 Fehleranalyse
  eigeneKarten: {},    // UUID → { it, de, thema, art } – per Knopf aus Claudes Vorschlägen
  postStatus: {},      // Postfach: Kennung → { status: "archiv" | "geloescht", zuletzt }
  fehlerMuster: {},    // „di→a“ → { falsch, richtig, anzahl, beispiele, … } – typische Verwechslungen
  neuThemen: {},       // Thema-Kennung → { an, zuletzt } – aus diesen Themen kommen im „Neues entdecken“ neue Karten (Häkchen auf der Themen-Seite)
  typWeg: {},          // „di→a§a§<Satz-Kennung>“ → { weg, zuletzt } – Aufgaben, die in den typischen Fehlern per ✓ Sitzt ausgeblendet sind
  wuensche: [],        // Wunschliste: Erklärungen { id, it, de, zeit, gesendet } und Antworten zur Prüfung { typ: "antwort", … }
  eigeneAntworten: {}, // Frage-Kennung → selbst als richtig markierte Antworten (vereinfachte Schreibweise)
  claudeFehler: [],    // Fehler, die Claude in Gesprächen gefunden hat: { text, zeit, genutzt }
  einstellungen: { tempo: 0.9, stimme: "", neueProTag: 10, wdhProTag: 200, fehlerVonVorn: false, nurHoeren: false, automatischVorlesen: true, richtung: "beide", sprechenModus: "zeigen", gespraechText: true, themen: ["tw_" + THEMEN_LISTE[0].id, "tp_" + THEMEN_LISTE[0].id] },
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
  s.grammatik = s.grammatik || {}; s.aussprache = s.aussprache || {}; s.nuesse = s.nuesse || {}; s.aussortiert = s.aussortiert || {}; s.fehlerLog = s.fehlerLog || {}; s.eigeneKarten = s.eigeneKarten || {}; s.postStatus = s.postStatus || {}; s.fehlerMuster = s.fehlerMuster || {}; s.typWeg = s.typWeg || {}; s.neuThemen = s.neuThemen || {}; s.wuensche = s.wuensche || [];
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

