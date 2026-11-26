import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const curriculum = readFileSync("src/lib/history-curriculum.ts", "utf8");
const queries = readFileSync("src/lib/history-queries.ts", "utf8");
const detail = readFileSync("src/app/tarih/konular/[slug]/page.tsx", "utf8");
const slugs = [...curriculum.matchAll(/slug: "([a-z0-9-]+)"/g)].map((match) => match[1]);
assert.equal(slugs.length, 64, "History curriculum map must describe all 64 planned topic records.");
assert.equal(new Set(slugs).size, slugs.length, "History curriculum slugs must be unique.");
for (const slug of [
  "tarim-devrimi-ve-yerlesik-hayat",
  "ilk-cag-inanc-bilim-sanat",
  "turklerde-konargocer-yasam",
  "orta-cagda-kitlesel-gocler",
  "orta-cagda-bilim-kultur-sanat"
]) assert.ok(slugs.includes(slug), "Missing newly published History topic: " + slug);

for (const field of ["published", "source_verified", "needs_review"]) {
  assert.ok(queries.includes('.eq("' + field + '"'), "History public query must retain the " + field + " gate.");
}
assert.ok(queries.includes('.eq("published", true)'), "Only published History records may be returned.");
assert.ok(queries.includes('.eq("source_verified", true)'), "Only source-verified History records may be returned.");
assert.ok(queries.includes('.eq("needs_review", false)'), "Records awaiting editorial review must remain hidden.");
assert.ok(!queries.includes("unstable_cache"), "History archive must not cache stale empty query results.");
assert.ok(queries.includes("if (error) throw new Error"), "Database failures must not be converted into empty results or 404s.");
assert.ok(detail.includes('dynamic = "force-dynamic"'), "History topic detail must always resolve fresh approved content.");
assert.ok(detail.includes("notFound()"), "A genuinely unavailable or unpublished topic must still return 404.");

console.log("History curriculum safety checks passed: 64 unique topic slugs, 5 recent lessons, strict publication gates, fresh routes.");
