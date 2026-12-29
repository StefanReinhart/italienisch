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

