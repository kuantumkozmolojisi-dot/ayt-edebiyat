import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync("supabase/migrations/20261130193000_add_20_each_literature_biology_questions.sql", "utf8");
const historyBank = readFileSync("src/lib/history-question-bank.ts", "utf8");
const historyValidator = readFileSync("scripts/validate-history-questions.mjs", "utf8");
const biologyCatalogue = readFileSync("src/app/tyt-biyoloji/testler/page.tsx", "utf8");

const match = sql.match(/\$new_questions\$([\s\S]*?)\$new_questions\$::jsonb/);
assert.ok(match, "New Literature/Biology question payload is missing.");
const questions = JSON.parse(match[1]);
assert.equal(questions.length, 40, "This release must add 40 quiz-engine questions.");
const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);
const letters = ["A", "B", "C", "D", "E"];
const ids = new Set();
const bodies = new Set();

for (const [index, q] of questions.entries()) {
  const label = "Question " + (index + 1) + " (" + (q.id ?? "missing ID") + ")";
  assert.ok(q.id && !ids.has(q.id), label + ": UUID is missing or duplicated.");
  ids.add(q.id);
  assert.ok(typeof q.body === "string" && q.body.trim().length >= 45, label + ": question stem is too short.");
  const normalized = q.body.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim();
  assert.ok(!bodies.has(normalized), label + ": duplicated question stem.");
  bodies.add(normalized);

  const options = letters.map((letter) => String(q["option_" + letter.toLowerCase()] ?? "").trim());
  assert.ok(options.every(Boolean), label + ": one or more options are empty.");
  assert.equal(new Set(options.map((x) => x.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "))).size, 5, label + ": options must be distinct.");
  assert.ok(letters.includes(q.correct_option), label + ": answer must be A-E.");
  assert.ok(String(q.explanation ?? "").trim().length >= 25, label + ": general explanation is missing.");
  assert.ok(allowedTypes.has(q.question_type), label + ": invalid question type.");
  assert.ok(String(q.learning_objective ?? "").trim(), label + ": learning objective is missing.");
  assert.ok(["easy", "medium", "hard"].includes(q.difficulty), label + ": invalid difficulty.");
  assert.ok(q.source_verified === true && q.needs_review === false && q.published === true, label + ": publication gates are inconsistent.");
  assert.ok(q.reviewed_at, label + ": review timestamp is missing.");
  assert.ok(String(q.source_title ?? "").trim(), label + ": source title is missing.");
  assert.ok(/^https:\/\//.test(q.source_url ?? ""), label + ": HTTPS source URL is missing.");
  const explanations = q.option_explanations ?? {};
  assert.ok(letters.every((letter) => String(explanations[letter] ?? "").trim()), label + ": A-E explanations are required.");
  const correctExplained = letters.filter((letter) => String(explanations[letter] ?? "").startsWith("Doğru:"));
  assert.deepEqual(correctExplained, [q.correct_option], label + ": option explanations must identify exactly the answer key.");
}
assert.equal(questions.filter((q) => q.subject === "ayt_edebiyat").length, 20, "Expected 20 Literature questions.");
assert.equal(questions.filter((q) => q.subject === "tyt_biyoloji").length, 20, "Expected 20 Biology questions.");
assert.ok(questions.every((q) => q.subject === "ayt_edebiyat" || q.subject === "tyt_biyoloji"), "Unexpected subject in this quiz-engine batch.");

const mappingStart = sql.indexOf("WITH test_map(slug, question_ids) AS (");
const mappingEnd = sql.indexOf("ON CONFLICT DO NOTHING;", mappingStart);
assert.ok(mappingStart >= 0 && mappingEnd > mappingStart, "Quiz mapping CTE is missing.");
const mappingSql = sql.slice(mappingStart, mappingEnd);
const mappedIds = [...mappingSql.matchAll(/'([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})'::uuid/g)]
  .map((m) => m[1]).filter((id) => ids.has(id));
assert.equal(mappedIds.length, 40, "All 40 questions must be linked to a quiz.");
assert.equal(new Set(mappedIds).size, 40, "A new question must not be linked twice in the migration.");
for (const slug of ["ayt-edebiyat-karma-test-2-20-yeni-soru", "tyt-biyoloji-hucre-yapisi-test-1", "tyt-biyoloji-hucre-zarindan-madde-gecisleri-test-1"]) {
  assert.ok(sql.includes(slug), "Missing quiz definition or mapping: " + slug);
}
assert.ok(sql.includes("ON CONFLICT DO NOTHING"), "Question/test linking should be safely repeatable.");
assert.ok(!/\b(DROP\s+TABLE|TRUNCATE|DELETE\s+FROM)\b/i.test(sql), "Migration must not delete existing student or question data.");

const historySlugs = ["tarim-devrimi-ve-yerlesik-hayat", "ilk-cag-inanc-bilim-sanat"];
for (const slug of historySlugs) {
  const marker = '"' + slug + '": [';
  const start = historyBank.indexOf(marker);
  assert.ok(start >= 0, "Missing new History practice pack: " + slug);
  const end = historyBank.indexOf("\n  ]", start);
  assert.ok(end > start, "Malformed History practice pack: " + slug);
  const section = historyBank.slice(start, end);
  assert.equal((section.match(/prompt:/g) ?? []).length, 10, slug + " must contain ten questions.");
  const complete = [...section.matchAll(/options:\s*\[([^\]]+)\],\s*answer:\s*(\d),\s*explanation:\s*"([^"]+)"/g)];
  assert.equal(complete.length, 10, slug + " must have ten complete question records.");
  for (const row of complete) {
    const options = row[1].match(/"(?:[^"\\]|\\.)*"/g) ?? [];
    assert.equal(options.length, 5, slug + " question must have five options.");
    assert.ok(Number(row[2]) >= 0 && Number(row[2]) <= 4, slug + " answer index must be 0-4.");
    assert.ok(row[3].trim().length >= 25, slug + " explanation must be meaningful.");
  }
}
assert.ok(historyValidator.includes("total, 50"), "History validator must expect 50 questions after this release.");
assert.ok(biologyCatalogue.includes("ÜNİTE 1–2"), "Biology test catalogue must advertise Units 1 and 2.");

console.log("Additional content checks passed: 20 Literature + 20 Biology quiz questions and 20 separate History practice questions.");
