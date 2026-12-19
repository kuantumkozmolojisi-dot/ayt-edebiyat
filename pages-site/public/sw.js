const CACHE_NAME = "netrota-pwa-v1";
const APP_ROOT = new URL("./", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await fetch(APP_ROOT, { cache: "reload" });
    if (!response.ok) throw new Error("Netrota ana sayfası önbelleğe alınamadı.");
    await cache.put(APP_ROOT, response.clone());
    const html = await response.text();
    const assets = Array.from(html.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css))(?:\?[^"']*)?["']/g))
      .map((match) => new URL(match[1], APP_ROOT).href);
    const extras = [
      new URL("manifest.webmanifest", APP_ROOT).href,
      new URL("icons/netrota.svg", APP_ROOT).href,
      new URL("icons/netrota-maskable.svg", APP_ROOT).href
    ];
    await cache.addAll([...new Set([...assets, ...extras])]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("netrota-pwa-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_ROOT, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match(APP_ROOT));
      }
    })());
    return;
  }

  if (!url.pathname.startsWith(new URL(APP_ROOT).pathname)) return;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});