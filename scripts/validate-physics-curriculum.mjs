import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("src/lib/subjects/physics.ts", "utf8");
const lessons = readFileSync("src/lib/physics-lessons.ts", "utf8");
const complements = readFileSync("src/lib/physics-yks-complements.ts", "utf8");
const hub = readFileSync("src/app/fizik/page.tsx", "utf8");
const topicRoute = readFileSync("src/app/fizik/[grade]/[unit]/[topic]/page.tsx", "utf8");
const complementRoute = readFileSync("src/app/fizik/yks/[exam]/[topic]/page.tsx", "utf8");
const readingMode = readFileSync("src/components/reading-mode.tsx", "utf8");
const header = readFileSync("src/components/site-header.tsx", "utf8");
const bottomNav = readFileSync("src/components/mobile-bottom-nav.tsx", "utf8");
const home = readFileSync("src/app/page.tsx", "utf8");
const brand = readFileSync("src/lib/brand.ts", "utf8");
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");

assert.ok(source.includes('id: "9"') && source.includes('id: "10"') && source.includes('id: "11"') && source.includes('id: "12"'), "Physics taxonomy must contain grades 9–12.");
assert.ok(source.includes('exam: "TYT"') && source.includes('exam: "AYT"'), "Both TYT and AYT groups must be represented.");
assert.ok(!source.includes(".replace(") && !source.includes(".replaceAll("), "Topic slugs should be declared as normalized literals.");
assert.ok(source.includes("export const physicsTopicCount"), "MEB topic count must be derived from the taxonomy.");
assert.ok(hub.includes("physicsLessonCount") && hub.includes("physicsYksComplementaryCount"), "Physics hub must show MEB and supplemental YKS counts.");
assert.ok(hub.includes("YKS tamamlayıcı konuları") && hub.includes("MEB Yenimahalle 2021"), "Physics hub must distinguish curriculum and historical exam coverage.");
assert.ok(topicRoute.includes("getPhysicsLesson") && topicRoute.includes("ReadingMode") && topicRoute.includes("TopicLessonContent") && topicRoute.includes("TopicExamNotes"), "MEB topic pages must expose summary, details, exam notes and fullscreen reading.");
assert.ok(complementRoute.includes("generateStaticParams") && complementRoute.includes("ReadingMode") && complementRoute.includes("TopicLessonContent") && complementRoute.includes("TopicExamNotes"), "Supplemental YKS topics must be routable and readable fullscreen.");
assert.ok(readingMode.includes("Tam ekran oku") && readingMode.includes('aria-modal="true"'), "Shared reading component must provide accessible fullscreen reading.");
assert.ok(lessons.includes("export const physicsLessonCount") && lessons.includes("export function getPhysicsLesson"), "MEB physics lessons must expose lookup and count.");
const lessonSlugs = [...lessons.matchAll(/^  "([^"]+)": \{/gm)].map((match) => match[1]);
assert.equal(lessonSlugs.length, 82, "Expected exactly 82 current MEB Physics lessons.");
assert.equal(new Set(lessonSlugs).size, lessonSlugs.length, "MEB topic slugs must be unique.");
const complementSlugs = [...complements.matchAll(/^  "([^"]+)": \{/gm)].map((match) => match[1]);
assert.equal(complementSlugs.length, 19, "Expected 19 supplemental YKS Physics lessons.");
assert.equal(new Set(complementSlugs).size, complementSlugs.length, "Supplemental topic slugs must be unique.");
assert.ok(complements.includes('exam: "TYT"') && complements.includes('exam: "AYT"'), "Supplemental topics must include TYT and AYT.");
assert.equal((complements.match(/"exam": "TYT"/g)||[]).length, 7, "Expected 7 TYT supplemental lessons.");
assert.equal((complements.match(/"exam": "AYT"/g)||[]).length, 12, "Expected 12 AYT supplemental lessons.");
for (const slug of lessonSlugs) {
  assert.ok(source.includes(`{ slug: "${slug}",`) || source.includes(`{ slug: "${slug}", title:`), `Lesson ${slug} must match a MEB curriculum topic.`);
}
for (const slug of complementSlugs) {
  assert.ok(!lessonSlugs.includes(slug), `Supplemental topic ${slug} must not duplicate a MEB topic route.`);
}
assert.ok(complements.includes("export const physicsYksSourceLinks"), "Supplemental topics must expose source links.");
assert.ok(!/\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE)\b/i.test(lessons+complements), "Physics lessons must not alter database content.");
assert.ok(header.includes('pathname === "/fizik"') && header.includes('label: "Fizik"'), "Site header must include Physics navigation.");
assert.ok(bottomNav.includes("physicsItems") && bottomNav.includes("Fizik gezinmesi"), "Mobile bottom navigation must include Physics.");
assert.ok(home.includes('href: "/fizik"') && home.includes('title: "Fizik"'), "Home subject cards must include Physics.");
assert.ok(brand.includes("Fizik"), "Brand subject list must include Physics.");
assert.ok(sitemap.includes('"/fizik"'), "Sitemap must include the Physics learning hub.");

const unitSlugs = [...source.matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*"[^"]+Ünite/g)].map((match) => match[1]);
const topicTaxonomy = [...source.matchAll(/\{ slug:\s*"([^"]+)",\s*title:/g)].map((match) => match[1]);
assert.equal(topicTaxonomy.length, 82, "Expected 82 current MEB topic headings.");
assert.equal(new Set(topicTaxonomy).size, topicTaxonomy.length, "MEB topic slugs must be globally unique.");
assert.equal(unitSlugs.length, 15, "Expected 15 MEB Physics unit headings.");
assert.equal(lessonSlugs.length, topicTaxonomy.length, "Every MEB topic must have a lesson.");
console.log("Physics audit passed: 82 MEB lessons + 19 TYT/AYT supplements, 101 unique lesson routes, fullscreen reading, historical-priority sources and no database writes.");
