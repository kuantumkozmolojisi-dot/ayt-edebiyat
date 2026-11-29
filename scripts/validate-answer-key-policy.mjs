import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const queries = read("src/lib/queries.ts");
const panelActions = read("src/app/panel/actions.ts");
const quizEngine = read("src/components/quiz-engine.tsx");
const adminQuestions = read("src/app/admin/sorular/page.tsx");
const wrongAnswers = read("src/app/yanlislarim/page.tsx");
const periodQuestions = read("src/components/period-quick-check.tsx");
const periodActions = read("src/app/period-actions.ts");
const migration = read("supabase/migrations/20261126203000_secure_question_answer_keys.sql");

const periodQueryStart = queries.indexOf("async function query_getPeriodQuestions(");
const periodQueryEnd = queries.indexOf("async function query_getTopic(", periodQueryStart);
assert.ok(periodQueryStart >= 0 && periodQueryEnd > periodQueryStart, "Period question query must exist.");
const publicPeriodQuery = queries.slice(periodQueryStart, periodQueryEnd)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/.*$/gm, "");
assert.ok(!/correct_option|option_explanations|explanation/.test(publicPeriodQuery), "Public period queries must not fetch answer keys or explanations.");
assert.ok(
  queries.includes('supabase.from("questions").select("id", { count: "exact", head: true })'),
  "Question counts must not use SELECT * after column privileges are restricted."
);

const saveStart = panelActions.indexOf("export async function saveQuizAttempt(");
const saveEnd = panelActions.indexOf("export async function checkWrongAnswerForReview(", saveStart);
assert.ok(saveStart >= 0 && saveEnd > saveStart, "Server-side quiz submission action must exist.");
const saveAction = panelActions.slice(saveStart, saveEnd);
assert.ok(!/correct_option|option_explanations/.test(saveAction), "Quiz submission action must never fetch answer keys directly.");
assert.ok(saveAction.includes('rpc("grade_guest_quiz_attempt"'), "Guest grading must use the protected grading RPC.");
assert.ok(saveAction.includes('rpc("submit_quiz_attempt"'), "Signed-in grading must use the protected grading RPC.");
assert.ok(quizEngine.includes("questions.map((question) => [question.id, answers[question.id] ?? null])"), "Quiz UI must submit an explicit answer or blank for every question.");

assert.ok(adminQuestions.includes('rpc("admin_question_answer_keys")'), "Admin question keys must use the admin-only RPC.");
assert.ok(!/\.select\("\*"\)/.test(adminQuestions), "Admin question page must not use SELECT * on restricted columns.");

assert.ok(wrongAnswers.includes('rpc("get_wrong_answer_feedback"'), "Wrong-answer history must use the ownership-checked feedback RPC.");
const wrongAnswerSelect = wrongAnswers.match(/\.from\("answers"\)\s*\.select\(`([\s\S]*?)`\)/);
assert.ok(wrongAnswerSelect, "Wrong-answer page must load its private answer history.");
assert.ok(!/correct_option|option_explanations|explanation/.test(wrongAnswerSelect[1]), "Wrong-answer page must not select answer keys from question rows.");

const reviewStart = panelActions.indexOf("export async function checkWrongAnswerForReview(");
const reviewAction = panelActions.slice(reviewStart);
assert.ok(reviewAction.includes('rpc("get_wrong_answer_feedback"'), "Wrong-answer practice must use the ownership-checked feedback RPC.");
const reviewQuestionSelect = reviewAction.match(/\.from\("questions"\)\s*\.select\("([^"]+)"\)/);
assert.ok(reviewQuestionSelect, "Wrong-answer practice must fetch the public question choices.");
assert.ok(!/correct_option|option_explanations|explanation/.test(reviewQuestionSelect[1]), "Wrong-answer practice must not select answer keys from question rows.");

assert.ok(periodQuestions.includes("checkPeriodQuickQuestion"), "Period quick-check must request feedback after selection.");
assert.ok(periodActions.includes('rpc("check_public_period_question"'), "Period quick-check must use the post-selection grading RPC.");

assert.ok(migration.includes("revoke select on table public.questions from public, anon, authenticated"), "Question answer table-level SELECT must be revoked.");
assert.ok(migration.includes("grant select (") && migration.includes("learning_objective"), "Only safe question columns must be granted to public roles.");
assert.ok(migration.includes("v_submitted_count <> v_total"), "Saved quiz grading must reject incomplete submissions.");
assert.ok(migration.includes("private.get_wrong_answer_feedback"), "Wrong-answer key reads must be ownership checked.");
assert.ok(migration.includes("private.admin_question_answer_keys"), "Admin answer-key access must be role checked.");

// No source file may request restricted columns from the questions table, either
// directly or through a shared select list. Database functions are the only path.
const sourceFiles = readdirSync("src", { recursive: true })
  .map(String)
  .filter((file) => /\.tsx?$/.test(file));
const restricted = /\b(correct_option|option_explanations|explanation)\b/;
const selectPatterns = [
  /from\("questions"\)\s*\.select\(\s*(["'`])([\s\S]*?)\1/g,
  /questions(?:!inner)?\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,
  /selectFields\s*=\s*(["'`])([\s\S]*?)\1/g
];
for (const file of sourceFiles) {
  const source = read(`src/${file}`);
  for (const pattern of selectPatterns) {
    for (const match of source.matchAll(pattern)) {
      const columns = match[2] ?? match[1];
      assert.ok(!restricted.test(columns), `src/${file} selects a restricted questions column: ${columns.trim().slice(0, 80)}`);
      assert.ok(columns.trim() !== "*", `src/${file} must not SELECT * from the questions table.`);
    }
  }
}


const signedInSubmissionMigration = read("supabase/migrations/20261129144400_expose_signed_in_quiz_submission_rpc.sql");
assert.ok(
  signedInSubmissionMigration.includes("create or replace function public.submit_quiz_attempt("),
  "Signed-in quiz submission must have a PostgREST public-schema entry point."
);
assert.ok(
  signedInSubmissionMigration.includes("security invoker")
    && signedInSubmissionMigration.includes("grant execute on function public.submit_quiz_attempt(uuid, jsonb, integer)\n  to authenticated")
    && signedInSubmissionMigration.includes("from public, anon, authenticated"),
  "Signed-in grading RPC must be SECURITY INVOKER and authenticated-only."
);

console.log("Answer-key access checks passed: exposed queries contain no keys; grading/review uses guarded database functions.");
