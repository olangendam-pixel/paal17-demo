// Eenvoudige service worker: eerst het netwerk, bij geen verbinding de laatst bewaarde versie.
const CACHE = "paal17-team-v3";
const BESTANDEN = ["./", "index.html", "css/app.css", "js/app.js", "js/data.js", "manifest.webmanifest", "icons/icoon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const kopie = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, kopie)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match("./"))));
});
