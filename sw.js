// Offline-Speicher der App ("Service Worker").
// Bei jeder Änderung an der App die Versionsnummer erhöhen, damit das Handy die neuen Dateien lädt.
const VERSION = "italienisch-v288";
const DATEIEN = [
  "./",
  "./index.html",
  "./styles.css",
  "./js/01-basis.js",
  "./js/02-lernplan.js",
  "./js/03-sprache.js",
  "./js/04-bausteine.js",
  "./js/05-statistik.js",
  "./js/06-start-karten.js",
  "./js/07-grammatik.js",
  "./js/08-listen.js",
  "./js/09-runde-uebungen.js",
  "./js/10-weitere-uebungen.js",
  "./js/11-heute.js",
  "./js/12-claude-fehler.js",
  "./js/13-post-sync.js",
  "./js/14-woerterbuch.js",
  "./js/15-einstellungen.js",
  "./js/16-start.js",
  "./data/themen.js",
  "./data/karten.js",
  "./data/saetze.js",
  "./data/verbformen.js",
  "./data/grammatik.js",
  "./data/grammatik-a1.js",
  "./data/grammatik-pron.js",
  "./data/gespraech.js",
  "./data/hinweise.js",
  "./data/rueckmeldungen.js",
  "./data/postfach.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" = immer frisch vom Server holen, nicht aus dem Zwischenspeicher des Browsers
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Erst im Offline-Speicher nachsehen, sonst aus dem Internet holen
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((treffer) => treffer || fetch(e.request))
  );
});
