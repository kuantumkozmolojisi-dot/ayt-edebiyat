import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("src/lib/subjects/physics.ts", "utf8");
const lessonsSource = readFileSync("src/lib/physics-lessons.ts", "utf8");
const hub = readFileSync("src/app/fizik/page.tsx", "utf8");
const topicRoute = readFileSync("src/app/fizik/[grade]/[unit]/[topic]/page.tsx", "utf8");
const header = readFileSync("src/components/site-header.tsx", "utf8");
const bottomNav = readFileSync("src/components/mobile-bottom-nav.tsx", "utf8");
const home = readFileSync("src/app/page.tsx", "utf8");
const brand = readFileSync("src/lib/brand.ts", "utf8");
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");
const packageJson = JSON.parse(readFileSync("package.json", "utf8"));

const requiredIds = ["9", "10", "11", "12", "yks-2027-tyt", "yks-2027-ayt"];
for (const id of requiredIds) {
  assert.ok(source.includes(`id: "${id}"`) || source.includes(`"id": "${id}"`), `Physics path ${id} is missing.`);
}
assert.ok(source.includes('exam: "TYT"') && source.includes('exam: "AYT"'), "Both TYT and AYT paths must exist.");
assert.ok(source.includes("2018 MEB fizik programının") && source.includes("2027 YKS"), "The 2027 YKS paths must identify the previous curriculum.");
assert.ok(source.includes("2026_yks.pdf") && source.includes("#page="), "YKS unit links must point to the official TTKB exam-scope PDF.");
assert.ok(source.includes("2028+ YKS"), "The TYMM path must be distinguished from the 2027 YKS curriculum.");
assert.ok(source.includes("export const physicsTopicCount"), "Physics topic count must be derived from the taxonomy.");
assert.ok(!source.includes(".replace(") && !source.includes(".replaceAll("), "Topic slugs should be declared as normalized literals.");

const topicSlugs = [...source.matchAll(/(?:slug|"slug"):\s*"([^"]+)",\s*(?:title|"title"):\s*"[^"]+"\s*}/g)].map((m) => m[1]);
const unitSlugs = [...source.matchAll(/(?:slug|"slug"):\s*"([^"]+)",\s*(?:title|"title"):\s*"[^"]+",\s*(?:sourceUrl|"sourceUrl"):/g)].map((m) => m[1]);
assert.equal(topicSlugs.length, 100, "Expected 100 topic pages: 82 TYMM lessons and 18 complete 2027 YKS units.");
assert.equal(new Set(topicSlugs).size, topicSlugs.length, "Topic slugs must be globally unique.");
assert.equal(unitSlugs.length, 33, "Expected 15 TYMM units and 18 2018-program YKS units.");

const objectStart = lessonsSource.indexOf("{", lessonsSource.indexOf("const LESSONS"));
const objectEnd = lessonsSource.indexOf("\n};", objectStart);
assert.ok(objectStart >= 0 && objectEnd > objectStart, "Physics lesson registry could not be located.");
const lessonRegistry = JSON.parse(lessonsSource.slice(objectStart, objectEnd + 2));
const lessonSlugs = Object.keys(lessonRegistry);
assert.equal(lessonSlugs.length, 100, "Every topic must have a corresponding lesson.");
assert.equal(new Set(lessonSlugs).size, lessonSlugs.length, "Lesson slugs must be unique.");
for (const slug of topicSlugs) assert.ok(lessonRegistry[slug], `Lesson missing for topic: ${slug}`);
for (const [slug, lesson] of Object.entries(lessonRegistry)) {
  assert.ok(lesson.summary.trim().length >= 80, `${slug}: summary is too short.`);
  assert.ok(lesson.detail.trim().length >= 450, `${slug}: detailed explanation is too short.`);
  assert.equal(lesson.objectives.length, 3, `${slug}: exactly three learning objectives are required.`);
  assert.ok(lesson.exam_note.trim().length >= 100, `${slug}: exam notes are missing.`);
  if (slug.startsWith("yks-2027-")) {
    assert.ok(lesson.priorityReason.trim().length >= 80, `${slug}: study-priority rationale is too short.`);
    assert.ok(lesson.exam_note.includes(lesson.priorityReason), `${slug}: exam notes must include the study-priority rationale.`);
  }
  assert.ok(["yüksek", "orta", "temel"].includes(lesson.priority), `${slug}: invalid study priority.`);
}
const legacySlugs = topicSlugs.filter((slug) => slug.startsWith("yks-2027-"));
assert.equal(legacySlugs.length, 18, "The 2027 YKS track must cover all 18 MEB units.");
for (const slug of legacySlugs) {
  assert.ok(lessonRegistry[slug].detail.length >= 800, `${slug}: YKS unit explanation needs fuller coverage.`);
}

assert.ok(hub.includes("physicsGrades") && hub.includes("physicsLessonCount") && hub.includes("displayedGrades"), "Physics hub must use the lesson registry and show YKS paths first.");
assert.ok(hub.includes("2027 YKS") && hub.includes("2028"), "Physics hub must explain the 2027/2028 curriculum transition.");
assert.ok(hub.includes("MEB 2026 YKS kazanım belgesi"), "Physics hub must expose the official YKS source.");
assert.ok(topicRoute.includes("generateStaticParams") && topicRoute.includes("dynamicParams = false"), "Physics routes must be generated from the curated taxonomy.");
assert.ok(topicRoute.includes("ReadingMode") && topicRoute.includes("TopicLessonContent"), "Physics lessons must retain full-screen reading and structured lesson content.");
assert.ok(topicRoute.includes("isLegacyYksPath") && topicRoute.includes("2027 YKS"), "Topic pages must distinguish the 2027 YKS curriculum from TYMM.");
assert.ok(topicRoute.includes("const allTopics = grade.units.flatMap"), "Previous/next navigation must stay within one curriculum path.");
assert.ok(lessonsSource.includes("buildTopicObjectives") && lessonsSource.includes("physicsTopicTitles"), "Existing generic lesson objectives must be specialized by topic.");
assert.ok(header.includes('pathname === "/fizik"') && header.includes('label: "Fizik"'), "Site header must include Physics navigation.");
assert.ok(bottomNav.includes("physicsItems") && bottomNav.includes("Fizik gezinmesi"), "Mobile bottom navigation must include Physics.");
assert.ok(home.includes('href: "/fizik"') && home.includes('title: "Fizik"'), "Home subject cards must include Physics.");
assert.ok(brand.includes("Fizik"), "Brand subject list must include Physics.");
assert.ok(sitemap.includes('"/fizik"') && sitemap.includes("physicsTopicRoutes"), "Sitemap must include the Physics hub and every lesson route.");
assert.ok(packageJson.scripts.build.includes("validate:physics"), "Production build must run Physics validation.");
assert.ok(packageJson.scripts["validate:auth"], "Existing authentication validation must remain available.");
assert.ok(!/\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE)\b/i.test(source + lessonsSource), "Physics lessons must not change database content.");
assert.ok(!lessonsSource.includes("published: true") && !lessonsSource.includes("published = true"), "Physics lesson notes must not publish question-bank records.");

console.log("Physics validation passed: 82 TYMM lessons + 18 complete 2027 YKS units, 100 topic pages, 33 units, official source links, full-screen reading, no database or question-bank writes.");
