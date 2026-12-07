import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [
  explorer, literature, biology, physics, biologyMap, physicsMap,
  lessonContent, advancedLab, legacyLab, readingMode, biologyTopic,
  physicsTopic, summaryLibrary, backButton
] = await Promise.all([
  read("../src/components/subject-course-explorer.tsx"),
  read("../src/app/konular/page.tsx"),
  read("../src/app/tyt-biyoloji/page.tsx"),
  read("../src/app/fizik/page.tsx"),
  read("../src/lib/subjects/tyt-biyoloji.ts"),
  read("../src/lib/subjects/physics.ts"),
  read("../src/components/topic-lesson-content.tsx"),
  read("../src/components/physics-advanced-lab.tsx"),
  read("../src/components/physics-simulation-lab.tsx"),
  read("../src/components/reading-mode.tsx"),
  read("../src/app/tyt-biyoloji/[unit]/[topic]/page.tsx"),
  read("../src/app/fizik/[grade]/[unit]/[topic]/page.tsx"),
  read("../src/components/topic-summary-library.tsx"),
  read("../src/components/back-button.tsx")
]);

assert.ok(explorer.includes('type="search"'), "shared subject catalog must provide a real search field");
assert.ok(explorer.includes("sectionMode"), "shared catalog must support distinct period and pathway navigation");
assert.ok(explorer.includes("unit.title"), "search must include unit titles");
assert.ok(explorer.includes("Aramana uygun konu bulunamadı"), "search must have a useful empty state");
assert.ok(explorer.includes("practiceHref"), "topic-specific tests must remain accessible");
assert.ok(explorer.includes("sourceUrl"), "curriculum source links must remain accessible");
assert.ok(explorer.includes("aria-expanded"), "expandable periods and units must expose their state accessibly");

assert.ok(literature.includes("getPeriods()") && literature.includes("getTopics()"), "Literature catalog must use published period and topic data");
assert.ok(literature.includes('href: "/konular/" + topic.slug'), "Literature topic URLs must remain unchanged");
assert.ok(literature.includes("periodOf(topic)?.slug"), "Literature topics must stay grouped under their real period");
assert.ok(literature.includes('sectionMode="accordion"'), "Literature must remain organized as expandable periods");

assert.ok(biology.includes("SubjectCourseExplorer"), "Biology must use the common finder");
assert.ok(biology.includes("topicQuizSlugs[topic.slug]"), "ready Biology topic tests must remain linked");
assert.ok(biology.includes('"/tyt-biyoloji/" + unit.slug + "/" + topic.slug'), "Biology topic URLs must remain unchanged");
assert.ok((biologyMap.match(/\{ slug: "/g) ?? []).length >= 18, "Biology topic map must remain intact");

assert.ok(physics.includes("SubjectCourseExplorer"), "Physics must use the common finder");
assert.ok(physics.includes("physicsGrades"), "Physics grade and exam pathways must remain the source of the catalog");
assert.ok(physics.includes('href: "/fizik/" + grade.id + "/" + unit.slug + "/" + topic.slug'), "Physics topic URLs must remain unchanged");
assert.ok(physics.includes('initialSection="yks-2027-tyt"'), "Physics must open on a clear default learning path");
assert.ok(physics.includes('sectionMode="tabs"'), "Physics pathways must be easy to switch");
for (const id of ['"9"', '"10"', '"11"', '"12"', '"yks-2027-tyt"', '"yks-2027-ayt"']) {
  assert.ok(physicsMap.includes(id), "Physics learning path " + id + " must remain in the catalog");
}

assert.ok(!lessonContent.includes("lg:grid-cols-2"), "long lesson text must remain in one readable column");
assert.ok(lessonContent.includes("max-w-3xl"), "lesson paragraphs must keep a comfortable reading width");

assert.ok(explorer.includes("ml-[52px] mt-3 inline-flex max-w-[calc(100%-52px)]"), "mobile source link must sit below rather than beside the heading");
assert.ok(advancedLab.includes("grid min-w-0 gap-3 md:grid-cols-2 xl:grid-cols-3"), "advanced simulation controls must use a responsive horizontal grid");
assert.ok(advancedLab.includes("Maximize2") && advancedLab.includes("toggleFullscreen"), "advanced simulator must retain fullscreen mode");
assert.ok(legacyLab.includes("grid min-w-0 grid-cols-1 items-start gap-4"), "legacy simulation must use a full-width scene");
assert.ok(legacyLab.includes("Maximize2") && legacyLab.includes("Tam ekran"), "legacy embedded simulations must retain a visible fullscreen control");
assert.ok(legacyLab.includes("mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3"), "legacy parameter controls must be arranged side by side");
assert.ok(readingMode.includes("Tam ekran oku"), "shared reading mode control must remain available");
assert.ok(backButton.includes("router.replace(fallbackHref)"), "Back action must replace the closed history entry");
assert.ok(!backButton.includes("router.back()"), "Back action must not leave the closed page in the browser history");

assert.equal((biologyTopic.match(/<ReadingMode\b/g) ?? []).length, 4, "Biology summary and each lesson tab must expose full-screen reading");
assert.equal((physicsTopic.match(/<ReadingMode\b/g) ?? []).length, 4, "Physics summary and each lesson tab must expose full-screen reading");
assert.ok(summaryLibrary.includes("ReadingMode"), "Topic summary archive cards must expose full-screen reading");
assert.ok(biologyTopic.includes('href="/tyt-biyoloji" replace'), "Biology back navigation must replace the current history entry");
assert.ok(physicsTopic.includes('href="/fizik" replace'), "Physics back navigation must replace the current history entry");

console.log("Subject catalog checks passed: current expandable catalogs, all six Physics paths, full-width/fullscreen simulations, safe back navigation, and full-screen topic readers.");
