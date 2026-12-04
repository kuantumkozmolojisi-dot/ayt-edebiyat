import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = (path) => readFileSync(path, "utf8");
const bank = JSON.parse(root("src/lib/subject-practice-question-bank.json"));
const letters = ["A", "B", "C", "D", "E"];
const allIds = new Set();
const allPrompts = new Set();

for (const [key, subject] of [["history", "Tarih"], ["physics", "Fizik"]]) {
  const questions = bank[key];
  assert.ok(Array.isArray(questions), key + " question pack is missing.");
  assert.equal(questions.length, 20, key + " must contain exactly 20 questions.");

  const distribution = { easy: 0, medium: 0, hard: 0 };
  for (const [index, question] of questions.entries()) {
    const label = subject + " question " + (index + 1);
    assert.ok(question.id && !allIds.has(question.id), label + ": missing or duplicate ID.");
    allIds.add(question.id);
    assert.equal(question.subject, subject, label + ": subject mismatch.");

    const prompt = String(question.prompt ?? "").trim();
    assert.ok(prompt.length >= 45, label + ": question stem is too short.");
    const normalizedPrompt = prompt.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
    assert.ok(!allPrompts.has(normalizedPrompt), label + ": duplicate question stem.");
    allPrompts.add(normalizedPrompt);

    assert.ok(Array.isArray(question.options) && question.options.length === 5, label + ": exactly five options required.");
    const options = question.options.map((option) => String(option ?? "").trim());
    assert.ok(options.every(Boolean), label + ": empty option found.");
    assert.equal(new Set(options.map((option) => option.toLocaleLowerCase("tr-TR"))).size, 5, label + ": duplicate options.");
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 5, label + ": answer index outside A-E.");

    assert.ok(String(question.explanation ?? "").trim().length >= 35, label + ": overall explanation missing.");
    assert.ok(Array.isArray(question.optionExplanations) && question.optionExplanations.length === 5, label + ": five option explanations required.");
    assert.ok(question.optionExplanations.every((item) => String(item ?? "").trim().length >= 12), label + ": option explanation is too short.");
    const markedCorrect = question.optionExplanations
      .map((item, optionIndex) => String(item).startsWith("Doğru:") ? optionIndex : -1)
      .filter((optionIndex) => optionIndex >= 0);
    assert.deepEqual(markedCorrect, [question.answer], label + ": exactly the answer option must be marked Doğru:.");

    assert.ok(["easy", "medium", "hard"].includes(question.difficulty), label + ": invalid difficulty.");
    distribution[question.difficulty] += 1;
    assert.ok(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"].includes(question.questionType), label + ": invalid question type.");
    assert.ok(String(question.learningObjective ?? "").trim().length >= 20, label + ": learning objective missing.");
    assert.ok(String(question.sourceTitle ?? "").trim(), label + ": source title missing.");
    assert.match(question.sourceUrl ?? "", /^https:\/\/.+/, label + ": HTTPS source URL required.");

    assert.equal(question.sourceVerified, false, label + ": unverified source must not be marked verified.");
    assert.equal(question.needsReview, true, label + ": editorial review must remain pending.");
    assert.equal(question.published, false, label + ": question must remain unpublished.");
  }

  assert.deepEqual(distribution, { easy: 4, medium: 12, hard: 4 }, key + ": expected 4 easy, 12 medium and 4 hard questions.");
}

const catalogue = root("src/app/testler/page.tsx");
const testComponent = root("src/components/subject-practice-test.tsx");
const wrapper = root("src/lib/subject-practice-question-bank.ts");
const packageJson = JSON.parse(root("package.json"));

for (const route of ["/testler/tarih-20-soru", "/testler/fizik-20-soru"]) {
  assert.ok(catalogue.includes(route), "Tests catalogue is missing " + route + ".");
}
assert.ok(catalogue.includes('type Tab = "edebiyat" | "biyoloji" | "tarih" | "fizik"'), "All four subjects must remain selectable.");
assert.ok(catalogue.includes("groupLiteratureQuizzes"), "Existing literature grouping must remain.");
assert.ok(catalogue.includes("tyt_biyoloji"), "Existing Biology integration must remain.");
assert.ok(testComponent.includes("correct - wrong / 4"), "Net score must use the expected scoring formula.");
assert.ok(testComponent.includes("optionExplanations") && testComponent.includes("sourceUrl"), "Detailed answer review and source links must remain.");
assert.ok(testComponent.includes("kalıcı öğrenci geçmişine"), "Preview test must not write persistent student history.");
assert.ok(wrapper.includes("HISTORY_PRACTICE_TEST_QUESTIONS") && wrapper.includes("PHYSICS_PRACTICE_TEST_QUESTIONS"), "Subject question packs must be exported.");

for (const existingPath of [
  "src/app/(auth)/kayit/page.tsx",
  "src/lib/history-question-bank.ts",
  "src/lib/physics-lessons.ts",
  "src/app/admin/sorular/page.tsx"
]) root(existingPath);
assert.ok(packageJson.scripts.build.includes("validate:auth"), "Existing auth validation must remain in build.");
assert.ok(packageJson.scripts.build.includes("validate:history-questions"), "Existing History validation must remain in build.");
assert.ok(packageJson.scripts.build.includes("validate:physics"), "Existing Physics curriculum validation must remain in build.");
assert.ok(packageJson.scripts.build.includes("validate:subject-practice"), "New subject-bank validation must run during production builds.");
assert.equal(packageJson.scripts["validate:subject-practice"], "node scripts/validate-subject-practice-bank.mjs", "Subject-bank validation script must be registered.");

console.log("Subject practice validation passed: 20 History + 20 Physics questions; unique five-option items, answer explanations, source metadata, 4/12/4 difficulty balance and preview-only publication controls.");
