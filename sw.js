/* vhs Fürth – Werbeplanung: Service Worker (nur bei Betrieb über http(s))
   Autor: Tobias Götz · Version 0.4.1 · Lizenz: MIT
   Hält die Programmdateien für den Offline-Start bereit. Die Daten selbst
   liegen im gewählten Datenordner und laufen nie über den Service Worker.
   Strategie „erst Netz, dann Zwischenspeicher“: Updates kommen sofort an. */
"use strict";
const CACHE = "wp-0.4.1";
const DATEIEN = [
  "Werbeanfragen.html", "Marketing-Planung.html",
  "werbeanfragen.webmanifest", "marketing-planung.webmanifest",
  "app/style.css", "app/core.js", "app/symbole.js", "app/logo.png",
  "app/icons/anfragen.svg", "app/icons/anfragen.ico", "app/icons/anfragen-192.png", "app/icons/anfragen-512.png", "app/icons/anfragen-maskable-512.png",
  "app/icons/planung.svg", "app/icons/planung.ico", "app/icons/planung-192.png", "app/icons/planung-512.png", "app/icons/planung-maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const kopie = res.clone(); caches.open(CACHE).then((c) => c.put(req, kopie)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
