"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const serviceWorker = readFileSync("public/sw.js", "utf8");
const flashcardSaver = readFileSync("src/components/offline-flashcard-saver.tsx", "utf8");

const publicPagePolicy = serviceWorker.match(/function isPublicPage\\(pathname\\) \\{[\\s\\S]*?\\n\\}/)?.[0];
assert.ok(publicPagePolicy, "Service worker public-page allowlist must exist.");

assert.match(serviceWorker, /ayt-edebiyat-public-pages-v2/, "Page-cache version must change so older cached HTML is purged.");
assert.doesNotMatch(publicPagePolicy, /["']\\/["']/, "The personalized homepage must never be cached as a public page.");
assert.doesNotMatch(publicPagePolicy, /["']\\/notlarim["']/, "The personal notes route must never be cached as a public page.");
assert.match(
  serviceWorker,
  /if \\(isPublicPage\\(url\\.pathname\\)\\)\\s*\\{\\s*const cachedPage = await caches\\.match\\(url\\.pathname\\);/,
  "Offline fallback must only return cached pages from the public-page allowlist."
);

const cacheUrls = flashcardSaver.match(/urls:\\s*\\[([^\\]]*)\\]/)?.[1];
assert.ok(cacheUrls, "Flashcard saver must declare its offline cache URL list.");
assert.doesNotMatch(cacheUrls, /["']\\/["']/, "Flashcard saving must not request the personalized homepage for caching.");
assert.doesNotMatch(cacheUrls, /["']\\/notlarim["']/, "Flashcard saving must not request the personal notes page for caching.");

console.log("Offline privacy policy passed: personalized pages are excluded from the shared page cache.");
