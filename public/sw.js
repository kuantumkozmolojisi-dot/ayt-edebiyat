const SHELL_CACHE = "ayt-edebiyat-shell-v1";
const STATIC_CACHE = "ayt-edebiyat-static-v2";
const PAGE_CACHE = "ayt-edebiyat-public-pages-v2";
const CURRENT_CACHES = [SHELL_CACHE, STATIC_CACHE, PAGE_CACHE];
const SHELL_ASSETS = ["/offline.html", "/icon-192", "/icon-512", "/apple-icon", "/fizik-laboratuvari.html", "/fizik-horizontal-verileri.csv"];

function isPublicPage(pathname) {
  if ([
    "/konular", "/donemler", "/yazarlar", "/eserler", "/akimlar",
    "/sozluk", "/flash-kartlar", "/cevrimdisi", "/fizik/simulasyon"
  ].includes(pathname)) return true;

  return ["/konular/", "/donemler/", "/yazarlar/", "/eserler/"]
    .some((prefix) => pathname.startsWith(prefix));
}

async function cachePublicPage(pathname) {
  const url = new URL(pathname, self.location.origin);
  if (url.origin !== self.location.origin || !isPublicPage(url.pathname)) return;

  try {
    const response = await fetch(new Request(url.pathname, {
      method: "GET",
      credentials: "same-origin",
      cache: "reload",
      headers: { Accept: "text/html" }
    }));

    if (!response.ok || response.redirected || !(response.headers.get("content-type") || "").includes("text/html")) return;

    const pageCache = await caches.open(PAGE_CACHE);
    await pageCache.put(url.pathname, response.clone());

    const html = await response.text();
    const matches = [...html.matchAll(/(?:src|href)=["']([^"']*\/_next\/static\/[^"']+)["']/g)];
    const assets = [...new Set(matches.map((match) => new URL(match[1], self.location.origin).href))];
    const staticCache = await caches.open(STATIC_CACHE);

    await Promise.allSettled(assets.map(async (assetUrl) => {
      const assetResponse = await fetch(assetUrl, { credentials: "same-origin" });
      if (assetResponse.ok) await staticCache.put(assetUrl, assetResponse);
    }));
  } catch {
    // The current page remains usable; offline assets can be cached on the next visit.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shellCache = await caches.open(SHELL_CACHE);
    await Promise.allSettled(SHELL_ASSETS.map(async (asset) => {
      const response = await fetch(asset, { cache: "reload" });
      if (response.ok) await shellCache.put(asset, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("ayt-edebiyat-") && !CURRENT_CACHES.includes(key))
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "CACHE_URLS" || !Array.isArray(data.urls)) return;

  event.waitUntil(Promise.allSettled(data.urls
    .filter((item) => typeof item === "string" && item.startsWith("/"))
    .map((path) => cachePublicPage(path))));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("authorization")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/") ||
      /\.(?:html|csv|png|jpg|jpeg|svg|webp|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(STATIC_CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    })().catch(async () => {
      return (await caches.match(request)) || Response.error();
    }));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && !response.redirected && isPublicPage(url.pathname)) {
          const cache = await caches.open(PAGE_CACHE);
          await cache.put(url.pathname, response.clone());
        }
        return response;
      } catch {
        // Only truly public pages may be returned from an offline page cache.
        if (isPublicPage(url.pathname)) {
          const cachedPage = await caches.match(url.pathname);
          if (cachedPage) return cachedPage;
        }
        const offlinePage = await caches.match("/offline.html");
        return offlinePage || new Response("İnternet bağlantısı yok.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
  }
});
