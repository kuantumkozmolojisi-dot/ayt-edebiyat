import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const preview = JSON.parse(readFileSync("src/lib/biology-cell-division-preview.json", "utf8"));
const firstPackSql = readFileSync("supabase/migrations/20261129120000_add_tyt_biology_unit_one.sql", "utf8");
const laterPackSql = readFileSync("supabase/migrations/20261130193000_add_20_each_literature_biology_questions.sql", "utf8");
const previewRoute = readFileSync("src/app/tyt-biyoloji/testler/[slug]/page.tsx", "utf8");
const previewAction = readFileSync("src/app/tyt-biyoloji/testler/actions.ts", "utf8");
const quizEngine = readFileSync("src/components/quiz-engine.tsx", "utf8");
const letters = ["A", "B", "C", "D", "E"];
const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);

function readJsonTag(sql, tag) {
  const match = sql.match(new RegExp("\\$" + tag + "\\$([\\s\\S]*?)\\$" + tag + "\\$::jsonb"));
  assert.ok(match, "Existing question JSON block missing: " + tag);
  return JSON.parse(match[1]);
}
function normalize(value) {
  return String(value ?? "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[“”"'.,;:!?()\[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const existing = [
  ...readJsonTag(firstPackSql, "questions"),
  ...readJsonTag(laterPackSql, "new_questions").filter((q) => q.subject === "tyt_biyoloji")
];
const existingIds = new Set(existing.map((q) => q.id));
const existingStems = new Set(existing.map((q) => normalize(q.body)));
const ids = new Set();
const stems = new Set();

assert.equal(preview.length, 20, "Exactly 20 preview questions are required.");

for (const [index, q] of preview.entries()) {
  const label = "Question " + (index + 1) + " (" + (q.id ?? "missing ID") + ")";
  assert.ok(q.id && !ids.has(q.id) && !existingIds.has(q.id), label + ": UUID missing or already used.");
  ids.add(q.id);
  assert.equal(q.subject, "tyt_biyoloji", label + ": incorrect subject.");
  assert.equal(q.topic_slug, "hucre-bolunmeleri", label + ": incorrect topic.");
  assert.ok(typeof q.body === "string" && q.body.trim().length >= 45, label + ": question stem is too short.");

  const stem = normalize(q.body);
  assert.ok(!stems.has(stem), label + ": repeated stem in this pack.");
  assert.ok(!existingStems.has(stem), label + ": exact duplicate of an existing Biology question.");
  stems.add(stem);

  const options = letters.map((letter) => String(q["option_" + letter.toLowerCase()] ?? "").trim());
  assert.ok(options.every(Boolean), label + ": all five options are required.");
  assert.equal(new Set(options.map(normalize)).size, 5, label + ": options must be unique.");
  assert.ok(letters.includes(q.correct_option), label + ": answer key must be A–E.");
  assert.ok(String(q.explanation ?? "").trim().length >= 30, label + ": general explanation is missing.");
  assert.ok(allowedTypes.has(q.question_type), label + ": unsupported question type.");
  assert.ok(String(q.learning_objective ?? "").trim(), label + ": learning objective missing.");
  assert.ok(["easy", "medium", "hard"].includes(q.difficulty), label + ": invalid difficulty.");
  assert.ok(String(q.source_title ?? "").trim(), label + ": source title missing.");
  assert.ok(/^https:\/\//.test(q.source_url ?? ""), label + ": official HTTPS source missing.");

  const explanations = q.option_explanations ?? {};
  assert.ok(letters.every((letter) => String(explanations[letter] ?? "").trim()), label + ": all A–E option explanations are required.");
  assert.deepEqual(
    letters.filter((letter) => String(explanations[letter]).startsWith("Doğru:")),
    [q.correct_option],
    label + ": exactly one explanation must match the answer key."
  );

  assert.equal(q.source_verified, true, label + ": source must be checked.");
  assert.equal(q.reviewed_at, null, label + ": draft must not claim editorial review.");
  assert.equal(q.needs_review, true, label + ": draft must await editorial review.");
  assert.equal(q.published, false, label + ": preview questions must remain unpublished.");
}

const answerDistribution = Object.fromEntries(letters.map((letter) => [
  letter, preview.filter((q) => q.correct_option === letter).length
]));
for (const letter of letters) assert.equal(answerDistribution[letter], 4, "A–E answers must be balanced.");

const difficulty = Object.fromEntries(["easy", "medium", "hard"].map((level) => [
  level, preview.filter((q) => q.difficulty === level).length
]));
assert.deepEqual(difficulty, { easy: 4, medium: 12, hard: 4 });
assert.ok(preview.every((q) => q.source_url.startsWith("https://ogmmateryal.eba.gov.tr/")), "Every question must cite the official OGM Biology 10 materials.");
assert.ok(!previewRoute.includes("correct_option") && !previewRoute.includes("option_explanations"), "Preview route must not send answer keys or explanations to the browser.");
assert.ok(previewRoute.includes("previewOnly"), "Preview route must use the preview-only quiz mode.");
assert.ok(previewAction.includes('"use server"') && previewAction.includes("gradeCellDivisionPreview"), "Preview grading must run in a server action.");
assert.ok(!previewAction.includes("saveQuizAttempt") && !previewAction.includes("createClient") && !previewAction.includes(".from("), "Preview grading must not write to the database.");
assert.ok(quizEngine.includes("gradeCellDivisionPreview") && quizEngine.includes("saveQuizAttempt"), "The shared quiz engine must keep regular attempt saving and use the local-preview grading branch.");

console.log("NetRota cell division preview checks passed: 20 questions, 4 easy / 12 medium / 4 hard, A–E balanced, no exact duplicates, official OGM sources, keys hidden before submission, no attempt-history writes, unpublished and awaiting review.");
