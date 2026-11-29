import fs from "node:fs";

const querySource = fs.readFileSync("src/lib/queries.ts", "utf8");
const migrationPath = "supabase/migrations/20261129110000_enforce_public_question_review_gates.sql";
const migration = fs.readFileSync(migrationPath, "utf8");

const checks = [
  ["Quiz detail filters published questions", querySource.includes('.eq("questions.published", true)')],
  ["Quiz detail filters source verification", querySource.includes('.eq("questions.source_verified", true)')],
  ["Quiz detail excludes review-required questions", querySource.includes('.eq("questions.needs_review", false)')],
  ["Period question query filters source verification", querySource.includes('.eq("source_verified", true)')],
  ["Period question query excludes review-required questions", querySource.includes('.eq("needs_review", false)')],
  ["RLS migration recreates public SELECT policy", /CREATE POLICY questions_select[\s\S]*?FOR SELECT[\s\S]*?TO anon, authenticated/i.test(migration)],
  ["RLS requires published=true", /published IS TRUE/i.test(migration)],
  ["RLS requires source_verified=true", /source_verified IS TRUE/i.test(migration)],
  ["RLS requires needs_review=false", /needs_review IS FALSE/i.test(migration)],
  ["RLS retains admin review access", /private\.is_admin\(\)/i.test(migration)]
];

let failed = false;
for (const [label, passed] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
  if (!passed) failed = true;
}
if (failed) process.exit(1);
console.log(`Validated ${checks.length} public question publication-gate checks.`);
