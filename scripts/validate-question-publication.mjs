import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const queries = readFileSync("src/lib/queries.ts", "utf8");
const panelActions = readFileSync("src/app/panel/actions.ts", "utf8");
const wrongAnswerPage = readFileSync("src/app/yanlislarim/tekrar/page.tsx", "utf8");
const wrongAnswerArchive = readFileSync("src/app/yanlislarim/page.tsx", "utf8");
const periodQuickCheck = readFileSync("src/components/period-quick-check.tsx", "utf8");
const adminActions = readFileSync("src/app/admin/actions.ts", "utf8");
const migration = readFileSync(
  "supabase/migrations/20261127130000_enforce_verified_question_publication.sql",
  "utf8"
);
const compatibilityMigration = readFileSync(
  "supabase/migrations/20261127140000_backward_compatible_question_review_timestamp.sql",
  "utf8"
);
const packageJson = JSON.parse(readFileSync("package.json", "utf8"));

const requiredQueryFilters = [
  '.eq("source_verified", true)',
  '.eq("needs_review", false)',
  '.not("reviewed_at", "is", null)',
  '.not("source_title", "is", null)',
  '.neq("source_title", "")',
  '.ilike("source_url", "https://%")'
];

for (const filter of requiredQueryFilters) {
  assert.ok(queries.includes(filter), "Public study queries are missing: " + filter);
  assert.ok(panelActions.includes(filter), "Quiz submission/review actions are missing: " + filter);
}

for (const filter of [
  '.eq("questions.source_verified", true)',
  '.eq("questions.needs_review", false)',
  '.not("questions.reviewed_at", "is", null)',
  '.not("questions.source_title", "is", null)',
  '.neq("questions.source_title", "")',
  '.ilike("questions.source_url", "https://%")'
]) {
  assert.ok(queries.includes(filter), "Public quiz query is missing nested filter: " + filter);
  assert.ok(panelActions.includes(filter), "Quiz submission is missing nested filter: " + filter);
  assert.ok(wrongAnswerPage.includes(filter), "Wrong-answer practice is missing nested filter: " + filter);
  assert.ok(wrongAnswerArchive.includes(filter), "Wrong-answer archive is missing nested filter: " + filter);
}

assert.ok(
  adminActions.includes("values.source_verified && !values.needs_review") &&
  adminActions.includes("values.reviewed_at"),
  "Updated admin publishing must record review completion and timestamp."
);
assert.ok(
  compatibilityMigration.includes("new.reviewed_at := coalesce(new.reviewed_at, now())"),
  "The database trigger must stamp the review timestamp for the existing production admin form."
);
assert.ok(
  adminActions.includes("values.published && (!values.source_verified || values.needs_review)"),
  "Admin action must reject publishing without source verification and completed review."
);

for (const required of [
  "create trigger questions_publication_gate",
  "drop policy if exists questions_select",
  "create policy questions_select",
  "drop policy if exists quiz_questions_select",
  "create policy quiz_questions_select",
  "create or replace function private.submit_quiz_attempt",
  "question.source_verified is true",
  "question.needs_review is false",
  "question.reviewed_at is not null",
  "question.source_url ~* '^https://'"
]) {
  assert.ok(migration.toLowerCase().includes(required.toLowerCase()), "Migration is missing publication control: " + required);
}

assert.ok(
  !periodQuickCheck.includes("const fallback") &&
  !periodQuickCheck.includes("const fallback:") &&
  periodQuickCheck.includes("questions.slice(0, 5)"),
  "Period quick check must use only database-backed verified questions and must not append local fallback questions."
);

assert.ok(
  packageJson.scripts.build.includes("validate:publication") &&
  packageJson.scripts["validate:publication"] === "node scripts/validate-question-publication.mjs",
  "Publication gate validator must run as part of the production build."
);

console.log("Question publication gate checks passed: admin form, public queries, wrong-answer review, RLS, trigger, and scoring RPC.");
