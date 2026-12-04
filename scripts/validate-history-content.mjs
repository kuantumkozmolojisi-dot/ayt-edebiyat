import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const curriculum = readFileSync("src/lib/history-curriculum.ts", "utf8");
const queries = readFileSync("src/lib/history-queries.ts", "utf8");
const detail = readFileSync("src/app/tarih/konular/[slug]/page.tsx", "utf8");
const queriesSource = readFileSync("src/lib/history-queries.ts", "utf8");

function readExportedJson(file, name) {
  const source = readFileSync(file, "utf8");
  const match = source.match(new RegExp("export const " + name + " = ([\\s\\S]*?) as const;"));
  assert.ok(match, "Missing exported lesson dataset: " + name);
  return JSON.parse(match[1]);
}

const previewLessons = [
  ...readExportedJson("src/lib/history-preview-lessons-part-1.ts", "HISTORY_PREVIEW_LESSONS_PART_1"),
  ...readExportedJson("src/lib/history-preview-lessons-part-2.ts", "HISTORY_PREVIEW_LESSONS_PART_2")
];
const slugs = [...curriculum.matchAll(/slug: "([a-z0-9-]+)"/g)].map((match) => match[1]);
assert.equal(slugs.length, 64, "History curriculum map must describe all 64 planned topic records.");
assert.equal(new Set(slugs).size, slugs.length, "History curriculum slugs must be unique.");
assert.equal(previewLessons.length, 64, "Preview lesson catalogue must cover all 64 planned History topics.");
assert.equal(new Set(previewLessons.map((lesson) => lesson.slug)).size, 64, "Preview lesson slugs must be unique.");
assert.deepEqual(
  [...previewLessons.map((lesson) => lesson.slug)].sort(),
  [...slugs].sort(),
  "Every planned topic must have exactly one preview lesson."
);
assert.equal(new Set(previewLessons.map((lesson) => lesson.period_slug)).size, 19, "All 19 History units must be represented.");
for (const lesson of previewLessons) {
  assert.ok(lesson.summary.trim().length >= 100, "Summary is too short: " + lesson.slug);
  assert.ok(lesson.lesson_content.trim().length >= 650, "Full lesson is too short: " + lesson.slug);
  assert.ok(lesson.lesson_content.includes("## TYT ·"), "Missing TYT explanation: " + lesson.slug);
  assert.ok(lesson.lesson_content.includes("## AYT ·"), "Missing AYT explanation: " + lesson.slug);
  assert.ok(lesson.exam_notes.trim().length >= 80, "Exam notes are too short: " + lesson.slug);
  assert.ok(Array.isArray(lesson.sources) && lesson.sources.length >= 2, "At least two sources are required: " + lesson.slug);
  assert.ok(lesson.sources.every((source) => source.url.startsWith("https://")), "Invalid source URL: " + lesson.slug);
}
assert.ok(queriesSource.includes('process.env.VERCEL_ENV === "preview"'), "Preview catalogue must be isolated from Production.");
assert.ok(detail.includes("is_preview_draft"), "Preview draft notice must be visible on each lesson.");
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

console.log("History curriculum checks passed: 64 complete preview lessons across 19 units, separate TYT/AYT explanations, source links, preview-only overlay and strict database publication gates.");
