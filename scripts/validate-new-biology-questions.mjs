import { readFileSync } from "node:fs";

const batchPath = "docs/question-batches/tyt-biyoloji-unit-one-questions-2026-11-29.json";
const baseMigrationPath = "supabase/migrations/20261129120000_add_tyt_biology_unit_one.sql";
const batch = JSON.parse(readFileSync(batchPath, "utf8"));
const baseSql = readFileSync(baseMigrationPath, "utf8");
const baseMatch = baseSql.match(/\$questions\$([\s\S]*?)\$questions\$::jsonb/);
if (!baseMatch) throw new Error("Mevcut TYT Biyoloji soru seed bloğu bulunamadı.");
const existingQuestions = JSON.parse(baseMatch[1]);

const errors = [];
const letters = ["A", "B", "C", "D", "E"];
const types = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);
const ids = new Set(existingQuestions.map((q) => q.id));
const stems = new Set(existingQuestions.map((q) => normalize(q.body)));

function normalize(value) {
  return String(value ?? "").toLocaleLowerCase("tr-TR").replace(/[“”"'.;,!?():]/g, " ").replace(/\s+/g, " ").trim();
}

for (const [index, q] of batch.entries()) {
  const label = "Yeni TYT Biyoloji sorusu " + (index + 1) + " (" + (q.id ?? "ID yok") + ")";
  if (!q.id || ids.has(q.id)) errors.push(label + ": ID eksik veya mevcut soruyla çakışıyor.");
  ids.add(q.id);

  const body = String(q.body ?? "").trim();
  if (body.length < 35) errors.push(label + ": Soru kökü çok kısa veya boş.");
  const key = normalize(body);
  if (stems.has(key)) errors.push(label + ": Mevcut biyoloji bankasında yinelenen soru kökü.");
  stems.add(key);

  const options = letters.map((letter) => String(q["option_" + letter.toLowerCase()] ?? "").trim());
  if (options.some((option) => !option)) errors.push(label + ": Beş seçenekten biri eksik.");
  if (new Set(options.map(normalize)).size !== 5) errors.push(label + ": Seçenekler tekrarlı.");
  if (!letters.includes(q.correct_option)) errors.push(label + ": Doğru cevap A-E aralığında değil.");
  if (!String(q.explanation ?? "").trim()) errors.push(label + ": Genel çözüm eksik.");
  if (!types.has(q.question_type)) errors.push(label + ": Beceri türü geçersiz.");
  if (!String(q.learning_objective ?? "").trim()) errors.push(label + ": Kazanım eksik.");
  if (!["easy", "medium", "hard"].includes(q.difficulty)) errors.push(label + ": Zorluk seviyesi geçersiz.");
  if (!/^https:\/\//.test(q.source_url ?? "") || !String(q.source_title ?? "").trim()) errors.push(label + ": Kaynak başlığı veya HTTPS adresi eksik.");

  if (q.subject !== "tyt_biyoloji" || q.source_verified !== true || q.needs_review !== false || q.published !== true) {
    errors.push(label + ": Ders, kaynak doğrulama veya yayın alanları eksik.");
  }

  const explanations = q.option_explanations ?? {};
  if (letters.some((letter) => !String(explanations[letter] ?? "").trim())) errors.push(label + ": A-E seçenek açıklamalarının tümü bulunmalı.");
  const markedCorrect = letters.filter((letter) => String(explanations[letter] ?? "").startsWith("Doğru:"));
  if (markedCorrect.length !== 1 || markedCorrect[0] !== q.correct_option) errors.push(label + ": Doğru seçeneğin açıklaması cevap anahtarıyla eşleşmiyor.");
}

if (batch.length !== 20) errors.push("Beklenen 20 yeni soru, bulunan " + batch.length + ".");

const answerDistribution = Object.fromEntries(letters.map((letter) => [letter, batch.filter((q) => q.correct_option === letter).length]));
if (letters.some((letter) => answerDistribution[letter] !== 4)) errors.push("Yeni soru paketinde A-E cevap dağılımı dörder soru olmalı.");

if (errors.length) {
  console.error("Yeni TYT Biyoloji soru paketi doğrulaması başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}
console.log("Yeni TYT Biyoloji soru paketi başarılı: " + batch.length + " özgün soru; A-E dağılımı:", answerDistribution);
