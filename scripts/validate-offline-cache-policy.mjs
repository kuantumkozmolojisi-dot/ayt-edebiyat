"use strict";

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const serviceWorker = readFileSync("public/sw.js", "utf8");
const flashcardSaver = readFileSync("src/components/offline-flashcard-saver.tsx", "utf8");
const pwaFeatures = readFileSync("src/components/pwa-client-features.tsx", "utf8");

const policyStart = serviceWorker.indexOf("function isPublicPage(");
const policyEnd = serviceWorker.indexOf("\n}", policyStart);
assert.ok(policyStart >= 0 && policyEnd > policyStart, "Service worker public-page allowlist must exist.");
const publicPagePolicy = serviceWorker.slice(policyStart, policyEnd);

assert.ok(serviceWorker.includes("ayt-edebiyat-public-pages-v2"), "Page-cache version must change so older cached HTML is purged.");
assert.ok(publicPagePolicy.includes('"/fizik/simulasyon"'), "The public Physics simulation page must be eligible for safe offline caching.");
assert.ok(serviceWorker.includes('"/fizik-laboratuvari.html"') && serviceWorker.includes('"/fizik-horizontal-verileri.csv"'), "Physics lab assets must be included in the offline shell.");
assert.ok(serviceWorker.includes("(?:html|csv|png|jpg"), "Static HTML and CSV assets must be cacheable for offline simulation use.");
assert.ok(!publicPagePolicy.includes('"/"'), "The personalized homepage must never be cached as a public page.");
assert.ok(!publicPagePolicy.includes('"/notlarim"'), "The personal notes route must never be cached as a public page.");
assert.ok(
  serviceWorker.includes("if (isPublicPage(url.pathname)) {\n          const cachedPage = await caches.match(url.pathname);"),
  "Offline fallback must only return cached pages from the public-page allowlist."
);

const cacheUrlsLine = flashcardSaver.split("\n").find((line) => line.includes("urls:"));
assert.ok(cacheUrlsLine, "Flashcard saver must declare its offline cache URL list.");
assert.ok(!cacheUrlsLine.includes('"/"'), "Flashcard saving must not request the personalized homepage for caching.");
assert.ok(!cacheUrlsLine.includes('"/notlarim"'), "Flashcard saving must not request the personal notes page for caching.");

// The install CTA must not depend on the browser dispatching beforeinstallprompt.
// Supported browsers without that event should still receive manual install guidance.
assert.ok(
  pwaFeatures.includes('window.isSecureContext && "serviceWorker" in navigator') &&
    pwaFeatures.includes("const canOfferInstall = installAvailable && !installed;"),
  "PWA install action must remain visible in secure Service Worker-capable browsers until installed."
);
assert.ok(pwaFeatures.includes('window.addEventListener("beforeinstallprompt", captureInstallPrompt)'), "Native install prompt must be used when the browser provides it.");
assert.ok(pwaFeatures.includes('window.addEventListener("appinstalled", onInstalled)'), "Installed apps must hide the install action.");

console.log("Offline privacy and PWA install policy checks passed.");
