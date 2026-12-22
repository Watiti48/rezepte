// Macht die Seite offline nutzbar. Mit Netz kommt immer die neueste Fassung, ohne Netz oder bei sehr
// langsamem Netz die zuletzt geladene. Neue Rezepte brauchen hier keine Änderung.
const LAGER = "gut-gedeckt", KERN = ["./", "rezepte.js", "schrift/outfit.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(KERN.map(u => new Request(u, { cache: "no-cache" }))))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const schluessel = e.request.mode === "navigate" ? new URL("./", location).href : e.request.url.split("?")[0];
  const netz = fetch(schluessel, { cache: "no-cache" }).then(async a => { if (a.ok) await (await caches.open(LAGER)).put(schluessel, a.clone()); return a; });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith((async () => {
    const alt = await caches.match(schluessel);
    if (!alt) return netz;
    return Promise.race([netz.then(a => a.ok ? a : alt, () => alt), new Promise(r => setTimeout(r, 3000, alt))]);
  })());
});
