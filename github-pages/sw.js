const CACHE = "netrota-pages-shell-v7";
const BASE = new URL("./", self.registration.scope);
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js?v=20261220-modular-v1", "./config.js", "./modules/core.js", "./modules/ui.js", "./modules/learning.js", "./modules/profile.js", "./modules/messaging.js", "./modules/community.js", "./modules/notifications.js", "./modules/auth.js", "./manifest.webmanifest", "./favicon.svg", "./icons/netrota.svg", "./icons/netrota-maskable.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(async (path) => {
      const url = new URL(path, BASE);
      const response = await fetch(url, { cache: "reload" });
      if (response.ok) await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("netrota-pages-") && key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("authorization")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE.pathname)) return;

  // Never cache OAuth callbacks, auth query parameters, or Supabase API traffic.
  if (url.searchParams.has("code") || url.searchParams.has("error") || url.searchParams.has("sb_flow_id") || url.searchParams.has("type") ||
      url.hostname.endsWith("supabase.co")) return;

  const isShellAsset = /\.(?:html|js|css|svg|webmanifest)$/i.test(url.pathname);
  if (!isShellAsset) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && !url.search) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return (await caches.match(request)) || (await caches.match(new URL("./index.html", BASE))) || Response.error();
    }
  })());
});