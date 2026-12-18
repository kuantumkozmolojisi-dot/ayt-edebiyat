import { readFileSync } from "node:fs";

const seedPath = "supabase/migrations/20261123190000_seed_50_original_ayt_literature_questions.sql";
const sql = readFileSync(seedPath, "utf8");
const questionBlock = sql.match(/\$questions\$([\s\S]*?)\$questions\$/);
const linkBlock = sql.match(/\$links\$([\s\S]*?)\$links\$/);
if (!questionBlock || !linkBlock) throw new Error("Soru veya test bağlantı JSON bloğu bulunamadı.");

const questions = JSON.parse(questionBlock[1]);
const links = JSON.parse(linkBlock[1]);
const questionById = new Map(questions.map((item) => [item.id, item]));
const groups = new Map();
const linkedCounts = new Map();
const errors = [];
const allowed = ["easy", "medium", "hard"];

for (const link of links) {
  if (!questionById.has(link.question_id)) {
    errors.push("Test bağlantısında bulunamayan soru: " + link.question_id);
    continue;
  }
  const slug = String(link.slug ?? "");
  if (!slug) {
    errors.push("Test bağlantısında slug eksik: " + link.question_id);
    continue;
  }
  const items = groups.get(slug) ?? [];
  if (items.some((item) => item.id === link.question_id)) {
    errors.push(slug + ": Aynı soru testte birden fazla kez kullanılmış.");
  }
  if (items.some((item) => item.position === link.position)) {
    errors.push(slug + ": Tekrarlanan soru sırası " + link.position + ".");
  }
  items.push({ ...questionById.get(link.question_id), position: link.position });
  groups.set(slug, items);
  linkedCounts.set(link.question_id, (linkedCounts.get(link.question_id) ?? 0) + 1);
}

const mainTests = [];
for (const [slug, items] of groups) {
  const distribution = Object.fromEntries(allowed.map((level) => [level, items.filter((item) => item.difficulty === level).length]));
  if (items.some((item) => !allowed.includes(item.difficulty))) errors.push(slug + ": Geçersiz zorluk etiketi var.");
  const isMain = slug.includes("50-soru");
  if (isMain) {
    mainTests.push({ slug, items, distribution });
    if (items.length !== 50) errors.push(slug + ": Ana denemede 50 soru bekleniyordu, " + items.length + " bulundu.");
    const easyShare = distribution.easy / Math.max(items.length, 1);
    const mediumShare = distribution.medium / Math.max(items.length, 1);
    const hardShare = distribution.hard / Math.max(items.length, 1);
    if (easyShare < 0.15 || easyShare > 0.25 || mediumShare < 0.50 || mediumShare > 0.70 || hardShare < 0.15 || hardShare > 0.25) {
      errors.push(slug + ": 50 soruluk denemenin zorluk dağılımı standart aralığının dışında.");
    }
  } else {
    if (items.length !== 10) errors.push(slug + ": Konu testinde 10 soru bekleniyordu, " + items.length + " bulundu.");
    if (distribution.easy < 1 || distribution.easy > 3 || distribution.medium < 4 || distribution.medium > 8 || distribution.hard < 1 || distribution.hard > 3) {
      errors.push(slug + ": 10 soruluk testte kolay/orta/zor dağılımı denge aralığının dışında.");
    }
  }
}

if (mainTests.length !== 1) errors.push("Tam olarak bir adet 50 soruluk ana deneme bekleniyordu.");
for (const question of questions) {
  if (linkedCounts.get(question.id) !== 2) {
    errors.push(question.id + ": Bir ana deneme ve bir konu testine bağlı olmalı; bağlantı sayısı " + (linkedCounts.get(question.id) ?? 0) + ".");
  }
}

if (errors.length) {
  console.error("Test zorluk kontrolü başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log("Test zorluk kontrolü başarılı.");
for (const [slug, items] of groups) {
  const counts = Object.fromEntries(allowed.map((level) => [level, items.filter((item) => item.difficulty === level).length]));
  console.log(slug + " — kolay " + counts.easy + ", orta " + counts.medium + ", zor " + counts.hard);
}
