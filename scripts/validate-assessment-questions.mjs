import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const banks = [
  {
    subject: "History",
    path: "src/lib/history-assessment-20.ts",
    idPattern: /id: "(history-ayt-20-\d{2})"/g,
    allowedSource: "ogmmateryal.eba.gov.tr|islamansiklopedisi.org.tr",
  },
  {
    subject: "Physics",
    path: "src/lib/physics-assessment-20.ts",
    idPattern: /id: "(physics-ayt-20-\d{2})"/g,
    allowedSource: "ogmmateryal.eba.gov.tr",
  },
];

for (const bank of banks) {
  const source = read(bank.path);
  const ids = [...source.matchAll(bank.idPattern)].map((match) => match[1]);
  assert.equal(ids.length, 20, bank.subject + " must contain exactly 20 questions.");
  assert.equal(new Set(ids).size, 20, bank.subject + " question IDs must be unique.");

  const fields = [
    ["five-choice option sets", /options:\s*\[/g],
    ["correct answers", /correctOption:\s*"[A-E]"/g],
    ["general explanations", /explanation:\s*"/g],
    ["distractor explanations", /distractorExplanations:\s*\{/g],
    ["difficulty labels", /difficulty:\s*"(?:easy|medium|hard)"/g],
    ["question skill labels", /questionType:\s*"/g],
    ["learning objectives", /learningObjective:\s*"/g],
    ["source titles", /sourceTitle:\s*/g],
    ["source URLs", /sourceUrl:\s*/g],
  ];
  for (const [label, pattern] of fields) {
    assert.equal([...source.matchAll(pattern)].length, 20, bank.subject + " requires 20 " + label + ".");
  }

  const optionBlocks = [...source.matchAll(/options:\s*\[([\s\S]*?)\]/g)];
  assert.equal(optionBlocks.length, 20, bank.subject + " must contain twenty option arrays.");
  for (const block of optionBlocks) {
    const options = [...block[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((match) => match[1]);
    assert.equal(options.length, 5, bank.subject + " questions must have five options.");
    assert.equal(new Set(options).size, 5, bank.subject + " options must be distinct.");
    assert.ok(options.every((option) => option.trim().length > 0), "Options cannot be blank.");
  }

  const sourceUrlCount = [...source.matchAll(/sourceUrl:\s*/g)].length;
  assert.equal(sourceUrlCount, 20, bank.subject + " must include 20 source links.");
  const sourceUrls = [...source.matchAll(/sourceUrl:\s*"(https:\/\/[^"]+)"/g)].map((match) => match[1]);
  const baseSources = [...source.matchAll(/const\s+\w+\s*=\s*"(https:\/\/[^"]+)"/g)].map((match) => match[1]);
  for (const url of [...sourceUrls, ...baseSources]) {
    assert.ok(new RegExp(bank.allowedSource).test(new URL(url).hostname), "Untrusted source host: " + url);
  }
  assert.ok(sourceUrls.length + baseSources.length > 0, bank.subject + " source URL declarations are missing.");

  const difficultyCounts = {
    easy: (source.match(/difficulty: "easy"/g) ?? []).length,
    medium: (source.match(/difficulty: "medium"/g) ?? []).length,
    hard: (source.match(/difficulty: "hard"/g) ?? []).length,
  };
  assert.deepEqual(difficultyCounts, { easy: 4, medium: 12, hard: 4 }, bank.subject + " difficulty balance is incorrect.");

  const answerCounts = Object.fromEntries(["A", "B", "C", "D", "E"].map((letter) => [
    letter,
    (source.match(new RegExp('correctOption: "' + letter + '"', "g")) ?? []).length,
  ]));
  assert.deepEqual(answerCounts, { A: 4, B: 4, C: 4, D: 4, E: 4 }, bank.subject + " answer keys must be evenly distributed.");
}

const physicsQuestion3 = read("src/lib/physics-assessment-20.ts");
assert.ok(physicsQuestion3.includes("ikinci yasasını kullanarak net kuvvet ve kütleden ivmeyi hesaplar."), "Physics question 3 objective must match its acceleration problem.");

const helper = read("src/lib/assessment-question.ts");
assert.ok(helper.includes("five distinct options") && helper.includes("Missing ") && helper.includes("https://"), "Assessment question runtime validation is missing.");
assert.ok(helper.includes("source_verified: true") && helper.includes('reviewed_at: "2026-12-04T17:00:00+03:00"') && helper.includes("needs_review: false") && helper.includes("published: true"), "Published question metadata must be verified and reviewed.");
assert.ok(helper.includes("isAssessmentQuestionBankPublished"), "Published assessment gate function is missing.");
const grader = read("src/lib/assessment-grading.ts");
assert.ok(grader.includes("wrong / 4") && grader.includes("saved: false"), "Preview grading must preserve the four-wrong-one-correct rule and avoid persistence.");

for (const path of ["src/app/tarih/testler/actions.ts", "src/app/fizik/testler/actions.ts"]) {
  const action = read(path);
  assert.ok(action.startsWith('"use server"'), path + " must only expose server actions.");
  assert.ok(action.includes("gradeAssessmentPreview"), path + " must use the safe preview grader.");
  assert.ok(action.includes("isAssessmentQuestionBankPublished"), path + " must refuse unpublished grading in production.");
  assert.ok(!/\.from\s*\(|saveQuizAttempt|submit_quiz_attempt|grade_guest_quiz_attempt/.test(action), path + " must not persist preview attempts.");
}
for (const path of ["src/app/tarih/testler/[slug]/page.tsx", "src/app/fizik/testler/[slug]/page.tsx"]) {
  const route = read(path);
  assert.ok(route.includes("previewOnly") && route.includes("previewGrader"), path + " must use the existing preview quiz flow.");
  assert.ok(route.includes("option_a") && route.includes("option_e"), path + " must map all five public options.");
  assert.ok(!route.includes("correctOption") && !route.includes("optionExplanations"), path + " must not send answer keys to the browser.");
  assert.ok(route.includes("isAssessmentQuestionBankPublished"), path + " must only expose unpublished assessments in preview.");
}

const historyBank = read("src/lib/history-question-bank.ts");
assert.ok(historyBank.includes('export { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-assessment-20";'), "History assessment must be exported without replacing the existing topic bank.");
const testsPage = read("src/app/testler/page.tsx");
for (const token of ["edebiyat", "biyoloji", "tarih", "fizik", "HISTORY_EXAM_PREVIEW_20", "PHYSICS_EXAM_PREVIEW_20"]) {
  assert.ok(testsPage.includes(token), "The Testler page is missing: " + token);
}
assert.ok(testsPage.includes("grid-cols-2") && testsPage.includes("sm:grid-cols-4"), "Subject tabs must remain mobile-friendly.");
assert.ok(testsPage.includes("canShowHistoryExam") && testsPage.includes("canShowPhysicsExam"), "Unreviewed test cards and Physics tabs must be preview-only.");
assert.ok(read("src/app/tarih/testler/page.tsx").includes("/tarih/testler/ayt-tarih-20-soru"), "History tests catalogue must link to the new exam.");
assert.ok(read("src/app/fizik/page.tsx").includes("/fizik/testler"), "Physics hub must link to Physics tests.");
assert.ok(read("src/app/tarih/testler/page.tsx").includes("isAssessmentQuestionBankPublished"), "History catalogue must gate the unpublished test.");
assert.ok(read("src/app/fizik/page.tsx").includes("isAssessmentQuestionBankPublished"), "Physics hub must gate the unpublished tests.");
assert.ok(read("src/app/fizik/testler/page.tsx").includes("isAssessmentQuestionBankPublished"), "Physics catalogue route must be preview-only.");
assert.ok(read("src/components/quiz-engine.tsx").includes('quiz.subject === "ayt_tarih"') && read("src/components/quiz-engine.tsx").includes('quiz.subject === "ayt_fizik"'), "Shared quiz engine must label the new subjects.");
const packageJson = JSON.parse(read("package.json"));
assert.ok(packageJson.scripts.build.includes("validate:assessment-questions"), "Production build must run the new question checks.");

console.log("Assessment checks passed: 20 History + 20 Physics questions, five distinct options, A–E keys/explanations, source links, balanced difficulty, separate server grading, and four Testler subjects.");
