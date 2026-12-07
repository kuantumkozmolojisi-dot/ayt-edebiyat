import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [explorer, literature, biology, physics, biologyMap, physicsMap, biologyTopic, physicsTopic, summaryLibrary] = await Promise.all([
  read("../src/components/subject-course-explorer.tsx"),
  read("../src/app/konular/page.tsx"),
  read("../src/app/tyt-biyoloji/page.tsx"),
  read("../src/app/fizik/page.tsx"),
  read("../src/lib/subjects/tyt-biyoloji.ts"),
  read("../src/lib/subjects/physics.ts"),
  read("../src/app/tyt-biyoloji/[unit]/[topic]/page.tsx"),
  read("../src/app/fizik/[grade]/[unit]/[topic]/page.tsx"),
  read("../src/components/topic-summary-library.tsx")
]);

assert.ok(explorer.includes('type="search"'), "shared subject catalog must provide a real search field");
assert.ok(explorer.includes("selectedSection"), "shared catalog must filter by level/section");
assert.ok(explorer.includes("selectedUnit"), "shared catalog must filter by unit");
assert.ok(explorer.includes("Aramana uygun konu bulunamadı"), "search must have a useful empty state");
assert.ok(explorer.includes("practiceHref"), "topic-specific tests must remain accessible");
assert.ok(explorer.includes("sourceUrl"), "curriculum source links must remain accessible");

assert.ok(literature.includes("getPeriods()") && literature.includes("getTopics()"), "Literature catalog must use published period and topic data");
assert.ok(literature.includes('href: "/konular/" + topic.slug'), "Literature topic URLs must remain unchanged");
assert.ok(literature.includes("periodOf(topic)?.slug"), "Literature topics must stay grouped under their real period");

assert.ok(biology.includes("SubjectCourseExplorer"), "Biology must use the common finder");
assert.ok(biology.includes("topicQuizSlugs[topic.slug]"), "ready Biology topic tests must remain linked");
assert.ok(biology.includes('"/tyt-biyoloji/" + unit.slug + "/" + topic.slug'), "Biology topic URLs must remain unchanged");
assert.ok((biologyMap.match(/\{ slug: "/g) ?? []).length >= 18, "Biology topic map must remain intact");
assert.equal((biologyTopic.match(/<ReadingMode\b/g) ?? []).length, 4, "Biology summary, lesson and exam notes must all be readable in full screen");
assert.ok(biologyTopic.includes("ReadingMode"), "Biology topic page must use the shared reader");
assert.ok(summaryLibrary.includes("ReadingMode"), "Topic summary archive cards must expose full-screen reading");

assert.ok(physics.includes("SubjectCourseExplorer"), "Physics must use the common finder");
assert.ok(physics.includes("physicsGrades"), "Physics grade and exam pathways must remain the source of the catalog");
assert.ok(physics.includes('href: "/fizik/" + grade.id + "/" + unit.slug + "/" + topic.slug'), "Physics topic URLs must remain unchanged");
assert.equal((physicsTopic.match(/<ReadingMode\b/g) ?? []).length, 4, "Physics summary, lesson, exam notes and summary banner must all be readable in full screen");
for (const id of ['"9"', '"10"', '"11"', '"12"', '"yks-2027-tyt"', '"yks-2027-ayt"']) {
  assert.ok(physicsMap.includes(id), "Physics learning path " + id + " must remain in the catalog");
}

console.log("Subject catalog checks passed: shared topic search, level/unit filters, Literature period grouping, Biology test links, and all six Physics paths.");
