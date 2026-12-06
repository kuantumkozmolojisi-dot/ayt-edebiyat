import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const curriculum = readFileSync("src/lib/history-curriculum.ts", "utf8");
const queries = readFileSync("src/lib/history-queries.ts", "utf8");
const detail = readFileSync("src/app/tarih/konular/[slug]/page.tsx", "utf8");
const conceptsPage = readFileSync("src/app/tarih/kavramlar/page.tsx", "utf8");
const conceptsUi = readFileSync("src/components/history-concept-explorer.tsx", "utf8");
const queriesSource = readFileSync("src/lib/history-queries.ts", "utf8");
const rulersUi = readFileSync("src/components/history-ruler-explorer.tsx", "utf8");
const rulersPage = readFileSync("src/app/tarih/hukumdarlar/page.tsx", "utf8");
const rulersHome = readFileSync("src/app/tarih/page.tsx", "utf8");
const rulersSource = readFileSync("src/lib/history-rulers.ts", "utf8");
const rulersAdmin = readFileSync("src/app/admin/tarih/hukumdarlar/page.tsx", "utf8");
const historyAdmin = readFileSync("src/app/admin/tarih/page.tsx", "utf8");
const adminHome = readFileSync("src/app/admin/page.tsx", "utf8");
const courseUi = readFileSync("src/components/history-course-explorer.tsx", "utf8");
const leaderUi = readFileSync("src/components/history-leader-explorer.tsx", "utf8");
const leaderSource = readFileSync("src/lib/history-leaders.ts", "utf8");
const leaderPage = readFileSync("src/app/tarih/liderler/page.tsx", "utf8");
const leaderDetail = readFileSync("src/app/tarih/liderler/[slug]/page.tsx", "utf8");
const leaderAdmin = readFileSync("src/app/admin/tarih/liderler/page.tsx", "utf8");
const topicsPage = readFileSync("src/app/tarih/konular/page.tsx", "utf8");

function readExportedJson(file, name) {
  const source = readFileSync(file, "utf8");
  const match = source.match(new RegExp("export const " + name + " = ([\\s\\S]*?) as const(?: satisfies [^;]+)?;"));
  assert.ok(match, "Missing exported lesson dataset: " + name);
  return JSON.parse(match[1]);
}

const previewLessons = [
  ...readExportedJson("src/lib/history-preview-lessons-part-1.ts", "HISTORY_PREVIEW_LESSONS_PART_1"),
  ...readExportedJson("src/lib/history-preview-lessons-part-2.ts", "HISTORY_PREVIEW_LESSONS_PART_2")
];
const previewConcepts = readExportedJson("src/lib/history-preview-concepts.ts", "HISTORY_PREVIEW_CONCEPTS");
const rulerGroups = readExportedJson("src/lib/history-rulers.ts", "HISTORY_RULER_DATA");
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
assert.equal(previewConcepts.length, 90, "Preview History glossary must contain 90 concepts.");
assert.equal(new Set(previewConcepts.map((item) => item.slug)).size, previewConcepts.length, "History concept slugs must be unique.");
assert.equal(new Set(previewConcepts.map((item) => item.category)).size, 8, "History glossary must cover eight clear concept groups.");
assert.equal(new Set(previewConcepts.map((item) => item.period_slug)).size, 13, "History glossary must expose all 13 linked curriculum periods.");
for (const concept of previewConcepts) {
  assert.ok(concept.term.trim().length >= 2, "Concept term is too short: " + concept.slug);
  assert.ok(concept.definition.trim().length >= 80, "Concept definition is too short: " + concept.slug);
  assert.ok(concept.context_note.trim().length >= 80, "Historical context is too short: " + concept.slug);
  assert.ok(Array.isArray(concept.sources) && concept.sources.length >= 2, "Concept needs at least two sources: " + concept.slug);
  assert.ok(concept.sources.every((source) => source.url.startsWith("https://")), "Invalid concept source: " + concept.slug);
  assert.ok(Array.isArray(concept.alternate_terms), "Alternate terms must be an array: " + concept.slug);
  assert.ok(Array.isArray(concept.related_topic_slugs), "Related topic references must be an array: " + concept.slug);
  assert.ok(concept.related_topic_slugs.every((slug) => slugs.includes(slug)), "Related topic link is missing from the curriculum: " + concept.slug);
}
assert.ok(queriesSource.includes("HISTORY_PREVIEW_CONCEPTS"), "Preview glossary must be merged from the local catalogue.");
assert.ok(queriesSource.includes('process.env.VERCEL_ENV === "preview"'), "Glossary additions must remain preview-only.");
assert.ok(conceptsPage.includes("HistoryConceptExplorer"), "History concept page must use the searchable explorer.");
for (const feature of ["type=", "Tarihsel bağlam", "related_topic_slugs", "Başvurulan kaynaklar", "Alfabetik"]) {
  assert.ok(conceptsUi.includes(feature), "History glossary UI is missing: " + feature);
}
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

assert.ok(conceptsUi.includes("selectedPeriods"), "History glossary must hold multiple selected period slugs.");
assert.ok(conceptsUi.includes("conceptPeriodSlug(concept)"), "Period filtering must use linked curriculum periods, not display categories.");
assert.ok(conceptsUi.includes("current.includes(slug)"), "Toggling one period must preserve every other selected period.");
assert.ok(conceptsUi.includes("current.filter((selected) => selected !== slug)"), "Removing a period must not clear other selections.");
assert.ok(conceptsUi.includes("selectedPeriods.includes(slug)"), "Every selected period must expose its active state.");
assert.ok(conceptsUi.includes("Birden fazla dönem seçebilirsin"), "Multi-period affordance must be visible.");

assert.ok(rulerGroups.length >= 10, "Ruler explorer should cover at least ten Turkish state/period groups.");
const rulerRows = rulerGroups.flatMap((group) => group[6].map((ruler) => ({ ruler, group })));
assert.ok(rulerRows.length >= 135, "Ruler dataset should contain at least 135 ruler/interregnum records.");
const rulerSlugs = rulerRows.map(({ ruler }) => ruler[0]);
assert.equal(new Set(rulerSlugs).size, rulerSlugs.length, "Ruler entry slugs must be unique.");
const gazneliGroup = rulerGroups.find((group) => group[0] === "gazneli");
assert.ok(gazneliGroup && gazneliGroup[6].length === 22, "The complete 22-name TDV Gazneli ruler list must be represented.");
assert.ok(gazneliGroup[6].some((ruler) => ruler[0] === "gazneli-mahmud" && ruler[3][0][0] === 998), "Gazneli Mahmud's TDV-listed accession year must be 998.");
const karahanliGroup = rulerGroups.find((group) => group[0] === "karahanli");
assert.ok(karahanliGroup && karahanliGroup[6].length >= 14, "Karahanli coverage must include major rulers from the early, eastern and western branches.");
assert.ok(karahanliGroup[4].includes("Doğu/Batı"), "Karahanli branch overlap must be explained to prevent a false single succession.");
const harzemGroup = rulerGroups.find((group) => group[0] === "harzemshah");
assert.ok(harzemGroup && harzemGroup[6].length === 7, "Harzemshah coverage must include the main dynasty and rival branch.");
const ottomanGroup = rulerGroups.find((group) => group[0] === "osmanli");
assert.ok(ottomanGroup, "Ottoman ruler group is required.");
assert.equal(ottomanGroup[6].filter((ruler) => ruler[5] !== "period").length, 36, "All 36 Ottoman sultans must be represented.");
const fatih = ottomanGroup[6].find((ruler) => ruler[0] === "mehmed-ii");
assert.ok(fatih && fatih[3].some(([from, to]) => 1453 >= from && 1453 <= to), "1453 must resolve to Mehmed II (Fatih).");
const yavuz = ottomanGroup[6].find((ruler) => ruler[0] === "selim-i");
assert.ok(yavuz && yavuz[3].some(([from, to]) => 1517 >= from && 1517 <= to), "1517 must resolve to Selim I (Yavuz).");
const muradIi = ottomanGroup[6].find((ruler) => ruler[0] === "murad-ii");
assert.ok(muradIi && muradIi[3].length === 2 && muradIi[3][0][1] === 1444 && muradIi[3][1][0] === 1446, "Murad II's two separate reigns must remain distinct.");
for (const group of rulerGroups) {
  assert.ok(group[1] && group[2], "Each ruler group needs a state name and date span.");
  assert.ok(Array.isArray(group[5]) && group[5].length >= 2, "Each ruler group needs at least two sources: " + group[0]);
  assert.ok(group[5].every((source) => source[1].startsWith("https://")), "Ruler source URL must be HTTPS: " + group[0]);
  for (const ruler of group[6]) {
    assert.ok(ruler[0] && ruler[1] && ruler[2], "Ruler entry needs a slug, name and title: " + ruler[0]);
    assert.ok(Array.isArray(ruler[3]) && ruler[3].length > 0, "Ruler entry needs at least one reign interval: " + ruler[0]);
    for (const period of ruler[3]) {
      assert.ok(Number.isInteger(period[0]) && Number.isInteger(period[1]), "Ruler years must be integers: " + ruler[0]);
      assert.ok(period[0] <= period[1], "Ruler interval is reversed: " + ruler[0]);
      assert.ok(period[2], "Ruler interval needs a display label: " + ruler[0]);
    }
  }
}
assert.ok(rulersSource.includes("HISTORY_RULER_GROUPS"), "Ruler dataset export is missing.");
assert.ok(rulersSource.includes("HISTORY_RULER_SPOTLIGHTS"), "Featured ruler and peak period metadata is required.");
assert.ok(rulersUi.includes("Öne çıkan hükümdar"), "Public ruler explorer must show the featured ruler before the chronology.");
assert.ok(rulersUi.includes("Devletin zirve dönemi"), "Public ruler explorer must explain each state's peak period.");
assert.ok(rulersAdmin.includes('profile?.role !== "admin"'), "Hükümdar admin route must enforce server-side admin role.");
assert.ok(rulersAdmin.includes("HISTORY_RULER_GROUPS"), "Admin must display the same versioned ruler data as the public explorer.");
assert.ok(historyAdmin.includes("/admin/tarih/hukumdarlar"), "History content studio must link to the ruler admin page.");
assert.ok(adminHome.includes("/admin/tarih/hukumdarlar"), "Main admin dashboard must link directly to the ruler catalogue.");
assert.ok(rulersUi.includes("selectedYear"), "Ruler explorer must support year lookup.");
assert.ok(rulersUi.includes("MÖ") && rulersUi.includes("MS"), "Ruler explorer must distinguish BCE and CE.");
assert.ok(rulersUi.includes("Fetret kayıtları"), "Ruler explorer must explain interregnum entries.");
assert.ok(rulersPage.includes("HistoryRulerExplorer"), "Ruler route must render the explorer.");
assert.ok(rulersHome.includes("/tarih/hukumdarlar"), "History home must link to the ruler explorer.");

assert.ok(courseUi.includes("aria-expanded"), "History lessons must expose accessible expandable units.");
assert.ok(courseUi.includes("selectedPeriod") && courseUi.includes("setSelectedPeriod"), "History lesson catalogue must filter by unit.");
assert.ok(courseUi.includes("practiceSlugs"), "Course catalogue may only label topics with real History practice packages.");
assert.ok(courseUi.includes('"/tarih/konular/" + topic.slug'), "Course catalogue must route to existing lesson details.");
assert.ok(topicsPage.includes("HistoryCourseExplorer"), "History topics page must render the unit and topic explorer.");
assert.ok(topicsPage.includes("HistoryLevelSwitch"), "History topics page must preserve TYT/AYT navigation.");
assert.ok(topicsPage.includes("HistoryCurriculumMap"), "Unpublished curriculum placeholders must remain separate from available lessons.");

const leaderSlugs = [...leaderSource.matchAll(/^\s{4}slug: "([^"]+)",?$/gm)].map((match) => match[1]);
assert.equal(leaderSlugs.length, 13, "Historical leader archive must contain the reviewed 13-profile starter set.");
assert.equal(new Set(leaderSlugs).size, leaderSlugs.length, "Historical leader slugs must be unique.");
const leaderUrls = [...leaderSource.matchAll(/url: "(https:\/\/[^"]+)"/g)].map((match) => match[1]);
assert.ok(leaderUrls.length >= 18, "Each historical leader should have one or more verifiable source links.");
assert.ok(leaderUrls.every((url) => /^https:\/\//.test(url)), "Historical leader sources must use HTTPS.");
for (const required of ["Teoman", "Mete Han", "Bumin Kağan", "Bilge Kağan", "Bilge Tonyukuk", "Tuğrul Bey", "Alp Arslan", "Nizâmülmülk", "Selâhaddîn-i Eyyûbî", "Fatih Sultan Mehmed", "Kanûnî Sultan Süleyman", "Mustafa Kemal Atatürk"]) {
  assert.ok(leaderSource.includes(required), "Historical leader profile is missing: " + required);
}
assert.ok(leaderUi.includes("HISTORY_LEADERS") && leaderUi.includes("category") && leaderUi.includes("role"), "Leader archive must support historical area and role filters.");
assert.ok(leaderUi.includes("FEATURED_LEADER_SLUGS") && leaderUi.includes("Öne çıkan tarihî liderler"), "Leader archive must present a curated featured profile row.");
assert.ok(leaderUi.includes("Lider arşivi") && leaderUi.includes("Profili incele"), "Leader archive must separate featured profiles from the full profile catalogue.");
assert.ok(courseUi.includes("Ders çalışma adımları") && courseUi.includes("Üniteyi seç") && courseUi.includes("Kendini dene"), "History course catalogue must explain the student learning flow.");
assert.ok(courseUi.includes("<ol") && courseUi.includes("<li") && courseUi.includes("</ol>"), "History lesson list must preserve accessible ordered lesson markup.");
assert.ok(leaderPage.includes("HistoryLeaderExplorer"), "Public leaders route must render the searchable archive.");
assert.ok(leaderDetail.includes("generateStaticParams") && leaderDetail.includes("notFound()"), "Individual leader profiles must have explicit static routes and reject unknown slugs.");
assert.ok(rulersUi.includes("HISTORY_LEADER_RULER_LINKS"), "Ruler records must link to matching leader profile pages where available.");
assert.ok(rulersUi.includes('"/tarih/liderler/" + leaderSlug'), "Ruler to leader profile links must target the public archive.");
assert.ok(rulersHome.includes('href: "/tarih/liderler"'), "History learning hub must expose the leader archive.");
assert.ok(leaderAdmin.includes('profile?.role !== "admin"'), "Leader admin route must enforce the server-side admin role.");
assert.ok(leaderAdmin.includes("HISTORY_LEADERS"), "Leader admin view must display the same versioned profiles.");
assert.ok(historyAdmin.includes("/admin/tarih/liderler"), "History content studio must link to the leader catalogue.");
assert.ok(adminHome.includes("/admin/tarih/liderler"), "Main admin dashboard must link to the leader catalogue.");
assert.ok(conceptsUi.includes("selectedCategory") && conceptsUi.includes("categoryOptions"), "History glossary must provide a historical field/category filter.");
assert.ok(conceptsUi.includes("selectedPeriods"), "Adding a concept category filter must preserve multiple period selection.");


console.log("History checks passed: 64 complete TYT/AYT lessons + 90 concepts with multi-period filters + " + rulerRows.length + " ruler/interregnum records across " + rulerGroups.length + " state groups; featured rulers, peak periods, admin catalogue, source links and strict publication gates.");
