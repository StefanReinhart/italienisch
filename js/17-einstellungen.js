// ---------- Einstellungen ----------
function einstellungen(arg) {
  setzeKopf("Einstellungen", arg === "heute" ? "heute" : "start");
  zeige(einstellungenHtml());
  einstellungenReglerVerdrahten(arg);
  einstellungenGithubVerdrahten();
  einstellungenSicherungVerdrahten();
}
// Der Bildschirm: Heute üben · Vorlesen und Lernen · Sichern · Wünsche an Claude · Aussehen
function einstellungenHtml() {
  const E = S.einstellungen;
  const H = E.heute || {};
  return `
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
        ${UI.wunschStatus ? `<p class="leise">${esc(UI.wunschStatus)}</p>` : ""}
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
    <p class="leise" style="margin-top:20px"><span id="versionText">Version ?</span> · Vorlesen: ${TTS ? "ja" : "nein"} · Spracherkennung: ${SR ? "ja" : "nein"}</p>`;
}
// Regler und Schalter (Heute üben, Stimme, Tempo, Neue Karten, Wiederholungen …)
function einstellungenReglerVerdrahten(arg) {
  const E = S.einstellungen;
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
}
// GitHub-Schlüssel und Wünsche an Claude
function einstellungenGithubVerdrahten() {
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
}
// Sichern: abgleichen, als Datei sichern, einlesen, Lernstand löschen
function einstellungenSicherungVerdrahten() {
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

