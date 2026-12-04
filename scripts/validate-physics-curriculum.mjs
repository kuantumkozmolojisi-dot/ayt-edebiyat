import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("src/lib/subjects/physics.ts", "utf8");
const lessons = readFileSync("src/lib/physics-lessons.ts", "utf8");
const hub = readFileSync("src/app/fizik/page.tsx", "utf8");
const topicRoute = readFileSync("src/app/fizik/[grade]/[unit]/[topic]/page.tsx", "utf8");
const readingMode = readFileSync("src/components/reading-mode.tsx", "utf8");
const header = readFileSync("src/components/site-header.tsx", "utf8");
const bottomNav = readFileSync("src/components/mobile-bottom-nav.tsx", "utf8");
const home = readFileSync("src/app/page.tsx", "utf8");
const brand = readFileSync("src/lib/brand.ts", "utf8");
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");

assert.ok(source.includes('id: "9"') && source.includes('id: "10"') && source.includes('id: "11"') && source.includes('id: "12"'), "Physics taxonomy must contain all grades 9–12.");
assert.ok(source.includes('exam: "TYT"') && source.includes('exam: "AYT"'), "Both TYT and AYT class groups must be represented.");
assert.ok(!source.includes(".replace(") && !source.includes(".replaceAll("), "Topic slugs should be declared as normalized literals.");
assert.ok(source.includes("export const physicsTopicCount"), "Physics topic count must be derived from the taxonomy.");
assert.ok(hub.includes("physicsGrades") && hub.includes("physicsLessonCount"), "Physics hub must use the topic taxonomy and lesson count.");
assert.ok(hub.includes("Özet + anlatım") && hub.includes("YKS öncelik etiketleri"), "Hub must show that lessons are ready and explain priority labels.");
assert.ok(topicRoute.includes("generateStaticParams") && topicRoute.includes("dynamicParams = false"), "Physics topic routes must be generated from the curated taxonomy.");
assert.ok(topicRoute.includes("getPhysicsLesson") && topicRoute.includes("ReadingMode") && topicRoute.includes("TopicLessonContent") && topicRoute.includes("TopicExamNotes"), "Topic pages must expose summary, details, exam notes and fullscreen reading.");
assert.ok(readingMode.includes("Tam ekran oku") && readingMode.includes('aria-modal="true"'), "The shared reading component must provide accessible fullscreen reading.");
assert.ok(lessons.includes("export const physicsLessonCount") && lessons.includes("export function getPhysicsLesson"), "Physics lessons must expose a slug lookup and count.");
const lessonSlugs = [...lessons.matchAll(/^  "([^"]+)": \{/gm)].map((match) => match[1]);
assert.equal(lessonSlugs.length, 82, "Expected 82 physics lesson records.");
assert.equal(new Set(lessonSlugs).size, lessonSlugs.length, "Physics lesson slugs must be unique.");
for (const slug of lessonSlugs) {
  assert.ok(source.includes(`{ slug: "${slug}",`) || source.includes(`{ slug: "${slug}", title:`), `Lesson ${slug} must match a curriculum topic.`);
}
assert.ok(!/\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE)\b/i.test(lessons), "Physics lessons must not alter database content.");
assert.ok(header.includes('pathname === "/fizik"') && header.includes('label: "Fizik"'), "Site header must include Physics navigation.");
assert.ok(bottomNav.includes("physicsItems") && bottomNav.includes("Fizik gezinmesi"), "Mobile bottom navigation must include Physics.");
assert.ok(home.includes('href: "/fizik"') && home.includes('title: "Fizik"'), "Home subject cards must include Physics.");
assert.ok(brand.includes("Fizik"), "Brand subject list must include Physics.");
assert.ok(sitemap.includes('"/fizik"'), "Sitemap must include the Physics learning hub.");

const unitSlugs = [...source.matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*"[^"]+Ünite/g)].map((match) => match[1]);
const topicSlugs = [...source.matchAll(/\{ slug:\s*"([^"]+)",\s*title:/g)].map((match) => match[1]);
assert.equal(topicSlugs.length, 82, "Expected 82 MEB Physics topic headings across grades 9–12.");
assert.equal(new Set(topicSlugs).size, topicSlugs.length, "Topic slugs must be globally unique.");
assert.equal(unitSlugs.length, 15, "Expected 15 Physics unit headings across grades 9–12.");
assert.equal(lessonSlugs.length, topicSlugs.length, "Every curated Physics topic must have a learning entry.");

console.log("Physics curriculum validation passed: 82 topic lessons, TYT/AYT mapping, full-screen reading, unique slugs, source-backed units and no database writes.");
