import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [explorer, literature, biology, physics, biologyMap, physicsMap, lessonContent] = await Promise.all([
  read("../src/components/subject-course-explorer.tsx"),
  read("../src/app/konular/page.tsx"),
  read("../src/app/tyt-biyoloji/page.tsx"),
  read("../src/app/fizik/page.tsx"),
  read("../src/lib/subjects/tyt-biyoloji.ts"),
  read("../src/lib/subjects/physics.ts"),
  read("../src/components/topic-lesson-content.tsx")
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
assert.ok(physics.includes('"/fizik/" + grade.id + "/" + unit.slug + "/" + topic.slug'), "Physics topic URLs must remain unchanged");
assert.ok(physics.includes('initialSection="yks-2027-tyt"'), "Physics must open on a clear default learning path");
assert.ok(physics.includes('sectionMode="tabs"'), "Physics pathways must be easy to switch");
for (const id of ['"9"', '"10"', '"11"', '"12"', '"yks-2027-tyt"', '"yks-2027-ayt"']) {
  assert.ok(physicsMap.includes(id), "Physics learning path " + id + " must remain in the catalog");
}

assert.ok(!lessonContent.includes("lg:grid-cols-2"), "long lesson text must remain in one readable column");
assert.ok(lessonContent.includes("max-w-3xl"), "lesson paragraphs must keep a comfortable reading width");

console.log("Subject UI checks passed: search, expandable periods/units, Physics pathway tabs, original topic/test URLs, and single-column lesson reading.");
