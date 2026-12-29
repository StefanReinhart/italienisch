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
    else if (art === "art") zeilen.push(`Artikel: ${(KARTE_NACH_ID[wert] || {}).it || wert}`);
    else if (art === "ce") { const x = CE_CI_SONO.find((c) => c.id === wert); if (x) zeilen.push(`c'è / ci sono: ${x.s.replace("___", x.a)}`); }
    else if (art === "vsatz") { const x = VERB_SAETZE.find((c) => c.id === wert); if (x) zeilen.push(`Verb im Satz: ${x.s.replace("___", konjugiere(ALLE_VERBEN.find((v) => v.inf === x.inf))[x.p])}`); }
    else if (art === "lk") { const set = LUECKEN[rest[0]], s = rest.slice(1).join(":"), x = set && set.saetze.find((c) => c.id === s); if (x) zeilen.push(`${set.titel}: ${lueckeFuellen(x.s, x.a).replace(" → ", " = ")}`); }
    else if (art === "zahl") zeilen.push(`Zahl: ${wert} = ${zahlMitAkzent(+wert)}`);
    else if (art === "uhr") zeilen.push(`Uhrzeit: ${rest[0]}:${String(rest[1]).padStart(2, "0")} = ${uhrText(+rest[0], +rest[1])}`);
    else if (art === "satz") zeilen.push(`Satzbau: ${(SATZ_NACH_ID[wert] || KARTE_NACH_ID[wert] || {}).it || wert}`);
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
  return hoerUmwandeln(Object.entries(S.karten).filter(([key, k]) => kartenSchwach(k) && KARTE_NACH_ID[key.split("|")[0]] && !istWeg(key.split("|")[0], key.split("|")[1]) && richtungOk(KARTE_NACH_ID[key.split("|")[0]], key.split("|")[1]))
    .sort((a, b) => schwaecheWert(b[1]) - schwaecheWert(a[1]))
    .map(([key]) => { const [id, r] = key.split("|"); return { k: KARTE_NACH_ID[id], r }; }), true);
}
function schwacheGrammatik() {
  const aufgaben = [];
  Object.entries(S.grammatik).filter(([key, g]) => gSchwach(g)).sort((a, b) => schwaecheWert(b[1]) - schwaecheWert(a[1])).forEach(([key]) => {
    const [art, ...rest] = key.split(":"), wert = rest.join(":");
    if (art === "verb") { const [inf, p] = [rest.slice(0, -1).join(":"), +rest[rest.length - 1]]; const v = ALLE_VERBEN.find((x) => x.inf === inf); if (v) aufgaben.push(verbAufgabe(v, p)); }
    if (art === "art") { const a = ARTIKEL_NOMEN.find((x) => x.id === wert); if (a) aufgaben.push(artikelAufgabe(a)); }
    if (art === "ce") { const x = CE_CI_SONO.find((c) => c.id === wert); if (x) aufgaben.push(ceAufgabe(x)); }
    if (art === "vsatz") { const x = VERB_SAETZE.find((c) => c.id === wert); if (x) aufgaben.push(vsatzAufgabe(x)); }
    if (art === "zahl") aufgaben.push(zahlAufgabe(+wert));
    if (art === "uhr") aufgaben.push(uhrAufgabe(+rest[0], +rest[1]));
    if (art === "lk") { const setId = rest[0], s = rest.slice(1).join(":"); const x = LUECKEN[setId] && LUECKEN[setId].saetze.find((c) => c.id === s); if (x) aufgaben.push(lueckeAufgabe(setId, x)); }
  });
  return aufgaben;
}
const schwacheSaetze = () => {
  const liste = SAETZE_LISTE.filter((s) => gSchwach(S.grammatik[satzKey(s)])), bekannt = new Set(SAETZE_LISTE.map((s) => s.id));
  Object.keys(S.grammatik).filter((k) => k.startsWith("satz:") && !bekannt.has(k.slice(5)) && gSchwach(S.grammatik[k])).forEach((k) => { const c = KARTE_NACH_ID[k.slice(5)]; if (c) liste.push({ it: c.it, de: c.de, id: c.id }); });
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
      zeilen: l.map((s) => ({ t: s.it, d: s.de, s: gStandText(S.grammatik[satzKey(s)]) })),
      start: () => { satz = null; geheZu("satzbau-fehler"); } }; },
    sprechen: () => { const l = schwachesSprechen(); return { titel: "Sprechen", einheit: ["Wort oder Satz", "Wörter und Sätze"], n: l.length, text: "Diese Wörter und Sätze hat die Spracherkennung zuletzt nicht gut verstanden, oder du hattest sie beim Sagen oft falsch.",
      zeilen: l.map((k) => { const a = S.aussprache[k.id], z = zustand(k.id, "de-it"); return { t: k.it, d: k.de, id: k.id, s: [a && a.versuche ? `🎤 zuletzt ${Math.round(a.letzter)} %` : "", z && z.falsch ? `🗣️ ${z.falsch} × falsch` : ""].filter(Boolean).join(" · ") }; }),
      start: () => sprechenStarten(l, { trotzdem: true, zurueck: "fehlerliste/sprechen" }) }; }, // schwache Sätze, unabhängig vom Termin
    fragen: () => { const l = schwacheFragen(); return { titel: "Frage & Antwort", einheit: ["Frage", "Fragen"], n: l.length, text: "Diese Fragen hast du oft falsch beantwortet.",
      zeilen: l.map((q) => ({ t: q.f, d: q.de, s: gStandText(S.grammatik[q.key]) })),
      start: () => gespraechStart(mischen(l)) }; }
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
    const sk = satzKey(k), g = S.grammatik[sk] || { intervall: 0, faellig: 0, richtig: 0, falsch: 0 };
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
  const artName = (e) => e.q === "hoeren" ? "🎧 Hören" : e.q === "sprechen" ? "🗣️ Sprechen" : e.q === "karte" ? `${RICHTUNG_SYM[e.r] || ""} Karten ${RICHTUNG_KURZ[e.r] || ""}` : e.q === "satzbau" ? "🧩 Satzbau-Übung" : e.q === "tippen" ? "⌨️ Eintippen" : "🧷 Auswahl-Übungen";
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
    <p>Hier siehst du, <b>welche Arten von Fehlern</b> du machst – ausgewertet werden nur die Fehler, die du selbst mit <b>„📊 Zur Fehleranalyse“</b> aufgenommen hast. Den Knopf gibt es nach jeder falschen Antwort (Karteikarten, Auswahl-Übungen, Satzbau, Sprechen, Frage &amp; Antwort).</p>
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
    const tid = typId(m, r, lkKey(setId, x));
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

