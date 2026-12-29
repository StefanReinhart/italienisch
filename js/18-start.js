// ---------- Navigation ----------
function route(zurueck) {
  if (TTS) speechSynthesis.cancel();
  if (erkennung) { const alt = erkennung; erkennung = null; try { alt.abort(); } catch (e) {} }
  const h = location.hash.replace(/^#/, "") || "start";
  const [teil, arg] = h.split("/");
  const seiten = {
    start: startseite, karten: kartenMenue, karte: karteZeigen, grammatik: grammatikMenue, verben: () => verbenMenue(arg),
    tabellen: verbTabellen, verb: () => verbSeite(arg), regeln: () => regelnSeite(arg), kurs: () => kursSeite(arg), kursregeln: () => kursRegelnSeite(arg), kurssaetze: () => kursSaetzeSeite(arg), kurswendungen: () => kursWendungenSeite(arg), kursquer: () => kursQuerSeite(arg), praepkurs: () => kursSeite("praep" + (arg ? ":" + arg : "")), praepregeln: () => kursRegelnSeite("praep:" + arg), artikel: artikelStart, cecisono: ceListe, verbsatz: vsatzListe, satzliste: satzbauListe,
    heute: heuteMenue, claude: claudeMenue,
    themen: themenSeite, thema: () => themaSeite(arg),
    uebung: () => (arg === "zahlen" ? uebungStarten("Zahlen", [{ zahlen: true }], "grammatik", "uebung/zahlen") : LUECKEN[arg] ? lueckenSeite(arg) : geheZu("grammatik")), satzbau: () => { satz = null; satzbauZeigen(); }, quiz: quizZeigen,
    hoeren: hoerenMenue, schreiben: schreibenMenue, sprechen: sprechenMenue, "sprechen-ueben": sprechenZeigen,
    gespraech: () => (arg ? gespraechThemaSeite(arg) : gespraechMenue()), "gespraech-ueben": gespraechZeigen,
    rueckmeldungen: postfachSeite, postfach: postfachSeite, kategorie: () => kategorieSeite(arg), postarchiv: postArchivSeite, fehler: fehlerMenue, fehlerkarten: fehlerKartenSeite, fehlerliste: () => fehlerListeSeite(arg), typfehler: () => typFehlerSeite(arg), nuesse: nuesseSeite, schwierig: schwierigSeite, "satzbau-fehler": () => { satz = null; satzbauStart(schwacheSaetze()); },
    phrasen: phrasenbuchSeite, nachschlagen, aussortiert: aussortiertSeite, pausiert: pausiertSeite, fehleranalyse: fehleranalyseSeite, themaueben: () => themaUebenSeite(arg), einstellungen: () => einstellungen(arg), stand: () => standSeite(arg), lernen: () => lernenSeite(arg), phrasenbuch: phrasenbuchSeite, wort: () => wortSeite(arg), lernkurve: lernkurveSeite, statistik: () => (arg ? statistikListe(arg) : lernkurveSeite()), lernweg: lernwegSeite, galerie: galerieSeite
  };
  (seiten[teil] || startseite)();
  const y = zurueck === true && history.state && history.state.scroll; if (y) window.scrollTo(0, y); // beim Zurückkommen an dieselbe Stelle
}
eigeneKartenEinbauen(); // eigene Karten (per Knopf hinzugefügt) einsortieren, bevor die erste Seite erscheint
window.addEventListener("hashchange", () => route(true)); // Zurück/Vor im Verlauf
if (dialogMerkerEntfernen()) speichern(); // Merker der entfernten Hör-Dialoge aus dem Lernstand löschen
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
