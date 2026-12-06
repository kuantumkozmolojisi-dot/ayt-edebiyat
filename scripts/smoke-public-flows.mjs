// Read-only smoke test of the guest study flows against the configured Supabase
// project, using only the public key. It catches the case static checks cannot:
// application queries and database permissions drifting apart.
import assert from "node:assert/strict";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
assert.ok(url && key, "NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required.");

const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
// The same publication filters the application sends, so a missing column grant
// or a malformed filter fails here instead of in front of a learner.
const gate = (prefix = "") => [
  "published=eq.true", "source_verified=eq.true", "needs_review=eq.false",
  "reviewed_at=not.is.null", "source_title=not.is.null", "source_title=neq.",
  `source_url=ilike.${encodeURIComponent("https://%")}`
].map((filter) => prefix + filter).join("&");

async function request(path, init = {}) {
  const response = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { ...headers, ...init.headers } });
  const text = await response.text();
  return { ok: response.ok, status: response.status, body: text ? JSON.parse(text) : null };
}

async function expectOk(label, path, init) {
  const result = await request(path, init);
  assert.ok(result.ok, `${label} failed (${result.status}): ${result.body?.message ?? ""}`);
  return result.body;
}

const rpc = (label, name, args) => expectOk(label, `rpc/${name}`, { method: "POST", body: JSON.stringify(args) });

const quizzes = await expectOk("Quiz list", "quizzes?select=id,slug,quiz_questions(count)&published=eq.true");
const playable = quizzes.filter((quiz) => (quiz.quiz_questions?.[0]?.count ?? 0) > 0);
assert.ok(playable.length > 0, "At least one published test must have visible questions.");

for (const quiz of playable) {
  const links = await expectOk(
    `Questions of ${quiz.slug}`,
    `quiz_questions?select=question_id,questions!inner(id,body,option_a,option_b,option_c,option_d,option_e,source_title,source_url,question_type,learning_objective)&quiz_id=eq.${quiz.id}&${gate("questions.")}`
  );
  const blank = Object.fromEntries(links.map((link) => [link.question_id, null]));
  const result = await rpc(`Guest grading of ${quiz.slug}`, "grade_guest_quiz_attempt", {
    p_quiz_id: quiz.id, p_submitted_answers: blank, p_elapsed_seconds: 1
  });
  assert.equal(result.blank, links.length, `${quiz.slug}: every visible question must be graded.`);
}

const [question] = await expectOk(
  "Wheel and period question list",
  `questions?select=id,body,option_a,option_b,option_c,option_d,option_e,difficulty,source_title,source_url,topics(title),periods(name)&${gate()}&limit=1`
);
assert.ok(question, "A publishable question is required.");

const feedback = await rpc("Single question check", "check_public_period_question", {
  p_question_id: question.id, p_selected_option: "A"
});
assert.ok(feedback.correctOption && "optionExplanations" in feedback, "Question feedback is incomplete.");

await expectOk("Public question count", `questions?select=id&${gate()}`, { method: "HEAD", headers: { Prefer: "count=exact" } });

const leak = await request("questions?select=correct_option&limit=1");
assert.ok(!leak.ok, "Answer keys must not be readable with the public key.");

console.log(`Public flow smoke test passed: ${playable.length} tests graded as a guest; answer keys stay private.`);
