// Umgezogen nach empfang.derma-luma.de: nur noch den alten Zwischenspeicher leeren, alles kommt aus dem Netz.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("foto-assistent-")).map(k => caches.delete(k)))).then(() => self.clients.claim())));
