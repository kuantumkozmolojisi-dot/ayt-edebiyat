import { readFileSync } from "node:fs";

const migrationPath = "supabase/migrations/20261129120000_add_tyt_biology_unit_one.sql";
const sql = readFileSync(migrationPath, "utf8");
const match = sql.match(/\$questions\$([\s\S]*?)\$questions\$::jsonb/);
if (!match) throw new Error("TYT Biyoloji soru seed JSON bloğu bulunamadı.");

const questions = JSON.parse(match[1]);
const errors = [];
const letters = ["A", "B", "C", "D", "E"];
const validTypes = new Set(["bilgi", "kavram", "karsilastirma", "cikarim"]);
const topicCounts = new Map();
const ids = new Set();
const bodies = new Set();

for (const [index, q] of questions.entries()) {
  const label = `Biyoloji sorusu ${index + 1} (${q.id ?? "ID yok"})`;
  if (!q.id || ids.has(q.id)) errors.push(`${label}: ID eksik veya tekrar ediyor.`);
  ids.add(q.id);

  const body = String(q.body ?? "").trim();
  if (body.length < 45) errors.push(`${label}: Soru kökü çok kısa veya boş.`);
  const normalizedBody = body.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
  if (bodies.has(normalizedBody)) errors.push(`${label}: Yinelenen soru kökü.`);
  bodies.add(normalizedBody);

  const options = letters.map((letter) => String(q[`option_${letter.toLowerCase()}`] ?? "").trim());
  if (options.some((option) => !option)) errors.push(`${label}: Beş seçenekten biri eksik.`);
  const normalizedOptions = options.map((option) => option.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "));
  if (new Set(normalizedOptions).size !== 5) errors.push(`${label}: Seçenekler birbirini tekrar ediyor.`);
  if (!letters.includes(q.correct_option)) errors.push(`${label}: Doğru cevap A-E aralığında değil.`);
  if (!String(q.explanation ?? "").trim()) errors.push(`${label}: Genel çözüm eksik.`);
  if (!validTypes.has(q.question_type)) errors.push(`${label}: Soru beceri türü geçersiz.`);
  if (!String(q.learning_objective ?? "").trim()) errors.push(`${label}: Ölçülen kazanım eksik.`);
  if (!["easy", "medium", "hard"].includes(q.difficulty)) errors.push(`${label}: Zorluk seviyesi geçersiz.`);
  if (!/^https:\/\//.test(q.source_url ?? "") || !String(q.source_title ?? "").trim()) errors.push(`${label}: Kaynak başlığı veya HTTPS bağlantısı eksik.`);
  if (q.source_verified !== true || q.published !== true || q.needs_review !== false) {
    errors.push(`${label}: Kaynak doğrulaması veya yayın durumu tamamlanmamış.`);
  }

  const explanations = q.option_explanations ?? {};
  if (letters.some((letter) => !String(explanations[letter] ?? "").trim())) {
    errors.push(`${label}: A-E seçenek açıklamalarının tümü bulunmalı.`);
  }
  const correctExplanations = letters.filter((letter) => String(explanations[letter] ?? "").startsWith("Doğru:"));
  if (correctExplanations.length !== 1 || correctExplanations[0] !== q.correct_option) {
    errors.push(`${label}: Tam olarak doğru seçenek açıklaması "Doğru:" ile başlamalı.`);
  }

  if (q.subject_topic) topicCounts.set(q.subject_topic, (topicCounts.get(q.subject_topic) ?? 0) + 1);
}

const expectedSlugs = [
  "tyt-biyoloji-yasam-bilimi-test-1",
  "tyt-biyoloji-inorganik-bilesikler-test-1",
  "tyt-biyoloji-organik-bilesikler-test-1",
  "tyt-biyoloji-enzimler-vitaminler-hormonlar-test-1",
  "tyt-biyoloji-nukleik-asitler-atp-test-1"
];
for (const slug of expectedSlugs) {
  if (!sql.includes(`'${slug}'`)) errors.push(`Test kaydı eksik: ${slug}`);
}
if (questions.length !== 30) errors.push(`Beklenen soru sayısı 30, bulunan ${questions.length}.`);

if (errors.length) {
  console.error("TYT Biyoloji soru bankası kalite kontrolü başarısız:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

const lettersDistribution = Object.fromEntries(letters.map((letter) => [
  letter, questions.filter((q) => q.correct_option === letter).length
]));
const difficultyDistribution = Object.fromEntries(["easy", "medium", "hard"].map((level) => [
  level, questions.filter((q) => q.difficulty === level).length
]));
console.log(`TYT Biyoloji 1. ünite kalite kontrolü başarılı: ${questions.length} soru, ${expectedSlugs.length} konu testi.`);
console.log("Cevap dağılımı:", lettersDistribution);
console.log("Zorluk dağılımı:", difficultyDistribution);
