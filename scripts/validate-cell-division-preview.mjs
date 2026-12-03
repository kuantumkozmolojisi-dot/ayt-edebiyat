import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const previewPath = "src/lib/biology-cell-division-preview.json";
const preview = JSON.parse(readFileSync(previewPath, "utf8"));
const baseMigration = readFileSync("supabase/migrations/20261129120000_add_tyt_biology_unit_one.sql", "utf8");
const newerMigration = readFileSync("supabase/migrations/20261130193000_add_20_each_literature_biology_questions.sql", "utf8");

function extractJsonBlock(sql, startTag, endTag) {
  const match = sql.match(new RegExp("\\\\$" + startTag + "\\\\$([\\s\\S]*?)\\\\$" + endTag + "\\\\$::jsonb"));
  assert.ok(match, "Existing question payload is missing: " + startTag);
  return JSON.parse(match[1]);
}
function normalize(value) {
  return String(value ?? "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[“”"'.,;:!?()\\[\\]{}]/g, " ")
    .replace(/\\s+/g, " ")
    .trim();
}

const baseQuestions = extractJsonBlock(baseMigration, "questions", "questions");
const additionalQuestions = extractJsonBlock(newerMigration, "new_questions", "new_questions")
  .filter((question) => question.subject === "tyt_biyoloji");
const existingBodies = new Set([...baseQuestions, ...additionalQuestions].map((question) => normalize(question.body)));
const ids = new Set();
const bodies = new Set();
const letters = ["A", "B", "C", "D", "E"];
const types = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);

assert.equal(preview.length, 20, "The cell-division preview must contain exactly 20 questions.");

for (const [index, question] of preview.entries()) {
  const label = "Cell-division preview question " + (index + 1);
  assert.ok(question.id && !ids.has(question.id), label + ": missing or duplicate ID.");
  ids.add(question.id);
  assert.equal(question.subject, "tyt_biyoloji", label + ": invalid subject.");
  assert.equal(question.topic_slug, "hucre-bolunmeleri", label + ": wrong topic.");
  assert.ok(String(question.body ?? "").trim().length >= 45, label + ": question stem is too short.");

  const body = normalize(question.body);
  assert.ok(!bodies.has(body), label + ": duplicate stem inside the batch.");
  assert.ok(!existingBodies.has(body), label + ": duplicates an existing published Biology question.");
  bodies.add(body);

  const options = letters.map((letter) => String(question["option_" + letter.toLowerCase()] ?? "").trim());
  assert.ok(options.every(Boolean), label + ": all five options are required.");
  assert.equal(new Set(options.map(normalize)).size, 5, label + ": options must be distinct.");
  assert.ok(letters.includes(question.correct_option), label + ": answer must be A-E.");
  assert.ok(String(question.explanation ?? "").trim().length >= 30, label + ": general explanation is required.");
  assert.ok(types.has(question.question_type), label + ": invalid skill type.");
  assert.ok(String(question.learning_objective ?? "").trim(), label + ": learning objective is required.");
  assert.ok(["easy", "medium", "hard"].includes(question.difficulty), label + ": invalid difficulty.");
  assert.ok(String(question.source_title ?? "").trim(), label + ": source title is required.");
  assert.ok(/^https:\\/\\//.test(question.source_url ?? ""), label + ": HTTPS source is required.");
  assert.equal(question.source_verified, true, label + ": source must be checked.");
  assert.equal(question.published, false, label + ": preview questions must remain unpublished.");
  assert.equal(question.needs_review, true, label + ": editorial review must remain pending.");
  assert.equal(question.reviewed_at, null, label + ": draft must not have a review timestamp.");

  const explanations = question.option_explanations ?? {};
  assert.ok(letters.every((letter) => String(explanations[letter] ?? "").trim()), label + ": A-E explanations are required.");
  const correctNotes = letters.filter((letter) => String(explanations[letter]).startsWith("Doğru:"));
  assert.deepEqual(correctNotes, [question.correct_option], label + ": exactly the keyed option must be marked correct.");
}

const answerDistribution = Object.fromEntries(letters.map((letter) => [
  letter,
  preview.filter((question) => question.correct_option === letter).length
]));
for (const letter of letters) assert.equal(answerDistribution[letter], 4, "Answer distribution must be balanced A-E.");

const difficultyDistribution = Object.fromEntries(["easy", "medium", "hard"].map((level) => [
  level,
  preview.filter((question) => question.difficulty === level).length
]));
assert.deepEqual(difficultyDistribution, { easy: 4, medium: 12, hard: 4 });

console.log("Cell-division preview validation passed: 20 original questions; 4 easy, 12 medium, 4 hard; A-E balanced; all questions remain unpublished and awaiting review.");
