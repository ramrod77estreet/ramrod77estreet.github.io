// Service worker di «Scheda di Ram Rod»: tiene tutto sul dispositivo per giocare senza rete. Versione 4b8e086288
const PRE = "ramrod-", CACHE = PRE + "4b8e086288";
const FILE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PRE) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (r.mode === "navigate"){ e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(CACHE).then(k => k.put("./index.html", c)); return x; }).catch(() => caches.match("./index.html"))); return; }
  if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(hit => { const net = fetch(r).then(x => { if (x && (x.ok || x.type === "opaque")) { const c = x.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return x; }).catch(() => hit); return hit || net; }));
  }
});
