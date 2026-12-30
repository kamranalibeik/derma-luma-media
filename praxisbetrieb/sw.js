// Nur die App-Hülle offline vorhalten. API-Antworten (Protokolle, PINs) werden nie gecacht.
const CACHE = "praxisbetrieb-v20";
const FILES = ["./", "index.html", "manifest.webmanifest", "preise.json", "logo.webp", "raum-karlsruhe.webp", "raum-rhaunen.webp", "icon-180.png", "icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // Bilder und Scanner ändern sich nur mit neuer Cache-Version, deshalb zuerst aus dem Speicher.
  if (/\.(webp|png|wasm)$/.test(u.pathname)) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return n; })));
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
