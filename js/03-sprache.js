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

