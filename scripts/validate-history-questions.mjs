import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const bank = readFileSync("src/lib/history-question-bank.ts", "utf8");
const historyPage = readFileSync("src/app/tarih/konular/[slug]/page.tsx", "utf8");
const historyPractice = readFileSync("src/components/history-topic-practice.tsx", "utf8");
const literaturePage = readFileSync("src/app/konular/[slug]/page.tsx", "utf8");

const slugs = ["islamiyetin-dogusu-yayilisi", "turklerin-islamiyeti-kabulu", "karahanlilar-gazneliler", "tarim-devrimi-ve-yerlesik-hayat", "ilk-cag-inanc-bilim-sanat"];
let total = 0;
for (const slug of slugs) {
  const marker = '"' + slug + '": [';
  const start = bank.indexOf(marker);
  assert.ok(start >= 0, "Missing History question set: " + slug);
  const end = bank.indexOf("\n  ]", start);
  assert.ok(end > start, "Malformed History question set: " + slug);
  const section = bank.slice(start, end);
  const count = (section.match(/prompt:/g) ?? []).length;
  assert.equal(count, 10, slug + " must contain exactly 10 questions.");
  total += count;

  const rows = [...section.matchAll(/options:\s*\[([^\]]+)\],\s*answer:\s*(\d),\s*explanation:\s*"([^"]+)"/g)];
  assert.equal(rows.length, 10, slug + " must have ten complete question records.");
  for (const row of rows) {
    const options = row[1].match(/"(?:[^"\\]|\\.)*"/g) ?? [];
    assert.equal(options.length, 5, "Every History question must have five options.");
    assert.ok(Number(row[2]) >= 0 && Number(row[2]) <= 4, "Correct option must be A–E.");
    assert.ok(row[3].trim().length >= 20, "Question explanation must be meaningful.");
  }
}

assert.equal(total, 50, "This release must contain 50 verified History practice questions.");
assert.ok(historyPage.includes("HistoryTopicPractice"), "History topic detail must render the separate practice component.");
assert.ok(historyPage.includes("HISTORY_QUESTION_BANK[topic.slug]"), "Only matching topic question packs should render.");
assert.ok(historyPage.includes("ReadingMode"), "History topics must provide immersive reading.");
assert.ok(literaturePage.includes("ReadingMode"), "Literature topics must provide immersive reading.");
assert.ok(historyPractice.includes("setFinished(true)"), "History practice must show a final score.");
console.log("History practice checks passed: " + total + " questions across " + slugs.length + " topics.");
