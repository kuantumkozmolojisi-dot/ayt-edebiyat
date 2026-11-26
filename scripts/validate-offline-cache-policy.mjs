"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const serviceWorker = readFileSync("public/sw.js", "utf8");
const flashcardSaver = readFileSync("src/components/offline-flashcard-saver.tsx", "utf8");

const policyStart = serviceWorker.indexOf("function isPublicPage(");
const policyEnd = serviceWorker.indexOf("\n}", policyStart);
assert.ok(policyStart >= 0 && policyEnd > policyStart, "Service worker public-page allowlist must exist.");
const publicPagePolicy = serviceWorker.slice(policyStart, policyEnd);

assert.ok(serviceWorker.includes("ayt-edebiyat-public-pages-v2"), "Page-cache version must change so older cached HTML is purged.");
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

console.log("Offline privacy policy passed: personalized pages are excluded from the shared page cache.");
