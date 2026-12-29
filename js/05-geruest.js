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
//     nav: { zurueck: true, weiter: "Weiter ›" }   unten fest: ‹ Zurück | Weiter ›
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
    ${c.nav ? `<div class="reihe sprechleiste"><button class="btn zweit" data-uk="zurueck"${c.nav.zurueck ? "" : " disabled"}>‹ Zurück</button><button class="btn${(c.nav.primaer != null ? c.nav.primaer : fertig) ? "" : " zweit"}" data-uk="navweiter">${c.nav.weiter || "Weiter ›"}</button></div>` : ""}`;
}
// 🎨 Übungs-Galerie: jede Übungsart einmal in der einheitlichen Übungskarte (nur Muster, die Knöpfe tun nichts)
function galerieSeite() {
  setzeKopf("🎨 Übungs-Galerie", "einstellungen");
  const sitzt = sitztSchalter(false, 'data-uk="sitzt"');
  const akt = { sicher: sitzt, id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "it-de", nochmal: "galNochmal", pruefen: "meine Antwort" };
  const bew = [{ n: 0, cls: "b-nochmal", name: "✗ Nicht gewusst", klein: "1 Min" }, { n: 1, cls: "b-schwer", name: "Schwer", klein: "10 Min" }, { n: 2, cls: "b-gut", name: "Gut", klein: "3 Tage" }, { n: 3, cls: "b-leicht", name: "Leicht", klein: "8 Tage" }];
  const bsp = [
    ["1. Karteikarte – Frage", { fortschritt: [1, 12], kopf: "👁️ Was heißt das?", haupt: "in Italia", ton: "in Italia", antwort: { art: "aufdecken" }, aktionen: { id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "it-de" }, nav: { zurueck: false } }],
    ["2. Karteikarte – aufgedeckt, bewerten", { fortschritt: [1, 12], kopf: "👁️ Was heißt das?", haupt: "in Italia", ton: "in Italia", geloest: true, loesung: "in Italien / nach Italien", hinweis: "Länder → in. Beispiele: Sono in Italia. · Vado in Italia in estate.", antwort: { art: "bewerten", knoepfe: bew }, aktionen: akt, nav: { zurueck: true, weiter: "Weiter ›" } }],
    ["3. Quiz: Auswahl – offen (Lückensatz)", { fortschritt: [3, 10], kopf: "👁️ Welches Wort fehlt?", neben: "Ich wohne in Rom.", haupt: "Abito <u>&nbsp;&nbsp;?&nbsp;&nbsp;</u> Roma.", antwort: { art: "wahl", zwei: true, optionen: ["a", "ad", "alla", "in"] }, aktionen: { id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "it-de" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["4. Quiz: Auswahl – richtig beantwortet", { fortschritt: [3, 10], kopf: "👁️ Welches Wort fehlt?", neben: "Ich wohne in Rom.", haupt: "Abito <u>&nbsp;&nbsp;a&nbsp;&nbsp;</u> Roma.", geloest: true, hinweis: "Städte → a: a Roma, a Milano.", meldung: { ok: true, text: "✅ Richtig! <b>Abito a Roma.</b>" }, antwort: { art: "wahl", zwei: true, optionen: ["a", "ad", "alla", "in"], gewaehlt: "a", richtig: "a" }, aktionen: akt, nichtGewusst: true, nav: { zurueck: true } }],
    ["5. Eintippen – falsch beantwortet", { fortschritt: [4, 10], kopf: "✍️ Fehlendes Wort eintippen", neben: "Ich fahre nach Mailand.", haupt: "Vado <u>&nbsp;&nbsp;?&nbsp;&nbsp;</u> Milano.", geloest: true, hinweis: "Städte → a: a Roma, a Milano.", meldung: { ok: false, text: "❌ Leider falsch (du: „in“). Richtig: <b>Vado a Milano.</b>" }, antwort: { art: "tippen", wert: "in", mikro: true }, aktionen: { ...akt, pruefen: "in" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["6. Hören", { fortschritt: [2, 10], kopf: "🎧 Hör genau hin", haupt: "Was bedeutet das?", ton: "in Italia", antwort: { art: "wahl", optionen: ["in Italien", "in der Stadt", "im Büro", "zu Hause"], gewaehlt: "in Italien", richtig: "in Italien" }, geloest: true, meldung: { ok: true, text: "✅ Richtig! <b>in Italia = in Italien</b>" }, aktionen: { ...akt, pruefen: null, pruefenAus: true }, nichtGewusst: true, nav: { zurueck: true } }],
    ["7. Sprechen", { fortschritt: [5, 15], kopf: "🗣️ Sag auf Italienisch", haupt: "Ich wohne in Rom.", antwort: { art: "sprechen", status: "Tippe aufs Mikrofon und sag den Satz." }, aktionen: { id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "de-it", nochmal: "galNochmal" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["8. Frage & Antwort", { fortschritt: [2, 5], kopf: "🗣️ Beantworte die Frage", haupt: "Dove abiti?", neben: "Wo wohnst du?", ton: "Dove abiti?", antwort: { art: "tippen", mikro: true }, aktionen: { id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "de-it" }, nichtGewusst: true, nav: { zurueck: true } }],
    ["9. Satzbau", { fortschritt: [1, 8], kopf: "🧩 Bilde den Satz", haupt: "Ich wohne in Rom.", antwort: { art: "ordnen", woerter: ["Roma", "a", "Abito"], gewaehlt: ["Abito"], benutzt: [2] }, aktionen: { id: "5be6ddc5-e667-56e1-8b05-4bc52b482546", r: "de-it" }, nichtGewusst: true, nav: { zurueck: true } }]
  ];
  zeige(`
    <p>So sollen künftig <b>alle</b> Übungen aussehen: Karteikarten, Quiz, Hören, Sprechen, Frage &amp; Antwort und Satzbau. Es gibt <b>ein</b> Gerüst; jede Übungsart schaltet nur die Teile an oder aus, die sie braucht. Ändert man etwas am Gerüst, gilt es überall.</p>
    <p class="leise">Hier siehst du jede Übungsart einmal als Muster – die Knöpfe tun nichts.</p>
    ${bsp.map(([titel, c]) => `<h2>${titel}</h2><div class="uk-muster">${uebungsKarte(c)}</div>`).join("")}`);
}

// ---------- Gemeinsame Runden-Steuerung (siehe UMBAU-RUNDE.md) ----------
// Eine Runde R = { aktuell, verlauf, rueck, naechste, zeichnen, ende?, verlassen? }
//   aktuell  = Zustand der jetzigen Aufgabe (ein Objekt, das die Übung selbst festlegt)
//   verlauf  = frühere Aufgaben MIT ihrem Zustand – „‹ Zurück“ zeigt sie wieder als echte Aufgabe
//   rueck    = Stelle im Verlauf, wenn man gerade zurückgeblättert hat, sonst null
//   naechste = () => Zustand der nächsten Aufgabe (null = Rundenende) · zeichnen = () => Bildschirm neu zeichnen · ende = () => Rundenende
//   verlassen(aufgabe) = wird aufgerufen, bevor die jetzige Aufgabe in den Verlauf kommt (z. B. Stand für den Rückblick merken)
// Weiter, Zurück und die Schalter (Sitzt · Aussortiert · Pausiert) gibt es hier genau einmal.
const rundeNeu = (opt) => ({ aktuell: null, verlauf: [], rueck: null, ...opt });
const rundeAufgabe = (R) => (R.rueck != null ? R.verlauf[R.rueck] : R.aktuell); // die gezeigte Aufgabe
const rundeNavigation = (R) => ({ zurueck: R.rueck != null ? R.rueck > 0 : R.verlauf.length > 0, weiter: "Weiter ›" });
function rundeWeiter(R) {
  if (R.rueck != null) { R.rueck = R.rueck + 1 < R.verlauf.length ? R.rueck + 1 : null; return R.zeichnen(); } // in der Vergangenheit: eins weiter, zuletzt zur jetzigen Aufgabe
  if (R.verlassen) R.verlassen(R.aktuell);
  const jetzt = R.aktuell; R.verlauf.push(jetzt);
  const neu = R.naechste();
  if (!neu) { R.verlauf.pop(); return R.ende ? R.ende() : R.zeichnen(); }
  R.aktuell = neu; R.zeichnen();
}
function rundeZurueck(R) { R.rueck = R.rueck != null ? R.rueck - 1 : R.verlauf.length - 1; R.zeichnen(); }
const rundeSchalter = (R, an) => (an ? rundeWeiter(R) : R.zeichnen()); // angeklickt → weiter · weggeklickt → bleibt
// Weiter und Zurück an die Knöpfe der Übungskarte hängen (uk = Suchfunktion für [data-uk="…"])
function rundeVerdrahten(R, uk) { uk("navweiter").onclick = () => rundeWeiter(R); uk("zurueck").onclick = () => rundeZurueck(R); }
// ✓ Sitzt / 🗃️ Aussortiert / ⏸️ Pausiert für die Aufgabe mit diesen Schlüsseln
function rundeSchalterVerdrahten(R, keys) {
  $app.querySelectorAll("[data-qgsitzt],[data-qgaus],[data-qgpause]").forEach((b) => (b.onclick = () => rundeSchalter(R, qgKlick(b, keys))));
}
