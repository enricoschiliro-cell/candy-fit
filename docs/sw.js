// Tiene l'app nel telefono. PRIMA DI OGNI PUBBLICAZIONE aumenta VERSIONE: i file cambiano tutti insieme, mai mescolati.
// Niente skipWaiting: la versione nuova parte alla riapertura, così non interrompe una seduta.
const VERSIONE = 1, CACHE = "candyfit-v" + VERSIONE;
const FILE = ["./", "index.html", "app.css", "manifest.webmanifest", "icona-180.png", "icona-540.png", "font/Silkscreen-Regular.ttf",
  "js/main.js", "js/dati.js", "js/omino.js", "js/caramella.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("candyfit-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const chiave = e.request.mode === "navigate" ? "index.html" : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(chiave, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
