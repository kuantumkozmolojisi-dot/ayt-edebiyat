import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const taxonomy = await import("../src/lib/subjects/physics.ts").catch(() => null);
const source = readFileSync("src/lib/subjects/physics.ts", "utf8");
const hub = readFileSync("src/app/fizik/page.tsx", "utf8");
const topicRoute = readFileSync("src/app/fizik/[grade]/[unit]/[topic]/page.tsx", "utf8");
const header = readFileSync("src/components/site-header.tsx", "utf8");
const bottomNav = readFileSync("src/components/mobile-bottom-nav.tsx", "utf8");
const home = readFileSync("src/app/page.tsx", "utf8");
const brand = readFileSync("src/lib/brand.ts", "utf8");
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");

assert.ok(source.includes('id: "9"') && source.includes('id: "10"') && source.includes('id: "11"') && source.includes('id: "12"'), "Physics taxonomy must contain all grades 9–12.");
assert.ok(source.includes('exam: "TYT"') && source.includes('exam: "AYT"'), "Both TYT and AYT class groups must be represented.");
assert.ok(!source.includes(".replace(") && !source.includes(".replaceAll("), "Topic slugs should be declared as normalized literals.");
assert.ok(source.includes("export const physicsTopicCount"), "Physics topic count must be derived from the taxonomy.");
assert.ok(hub.includes("physicsGrades") && hub.includes("physicsTopicCount"), "Physics hub must use the source taxonomy.");
assert.ok(hub.includes("Başlık eklendi") && hub.includes("anlatımları ve testler ayrı aşamalarda"), "Hub must distinguish topic labels from unfinished lesson/test content.");
assert.ok(topicRoute.includes("generateStaticParams") && topicRoute.includes("dynamicParams = false"), "Physics topic routes must be generated from the curated taxonomy.");
assert.ok(topicRoute.includes("Konu anlatımı hazırlanıyor"), "Topic landing pages must not imply unpublished lessons are ready.");
assert.ok(header.includes('pathname === "/fizik"') && header.includes('label: "Fizik"'), "Site header must include Physics navigation.");
assert.ok(bottomNav.includes("physicsItems") && bottomNav.includes("Fizik gezinmesi"), "Mobile bottom navigation must include Physics.");
assert.ok(home.includes('href: "/fizik"') && home.includes('title: "Fizik"'), "Home subject cards must include Physics.");
assert.ok(brand.includes("Fizik"), "Brand subject list must include Physics.");
assert.ok(sitemap.includes('"/fizik"'), "Sitemap must include the Physics learning hub.");
assert.ok(!/\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE)\b/i.test(source), "Physics topic map must not change database content.");

const unitSlugs = [...source.matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*"[^"]+Ünite/g)].map((m) => m[1]);
const topicSlugs = [...source.matchAll(/\{ slug:\s*"([^"]+)",\s*title:/g)].map((m) => m[1]);
assert.ok(topicSlugs.length >= 45, "The initial Physics topic map should cover the four school grades.");
assert.equal(new Set(topicSlugs).size, topicSlugs.length, "Topic slugs must be globally unique.");
assert.ok(unitSlugs.length >= 12, "Expected grade-level Physics unit headings.");

console.log("Physics curriculum validation passed: grades 9–12, TYT/AYT mapping, source-backed units, unique topic slugs, hub/detail navigation and no database migrations.");
