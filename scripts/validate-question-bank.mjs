import { readFileSync } from "node:fs";

const literatureSeedPath = "supabase/migrations/20261123190000_seed_50_original_ayt_literature_questions.sql";
const literatureSql = readFileSync(literatureSeedPath, "utf8");
const literatureMatch = literatureSql.match(/\$questions\$([\s\S]*?)\$questions\$/);
if (!literatureMatch) throw new Error("AYT Edebiyat soru seed JSON bloğu bulunamadı.");

const literatureQuestions = JSON.parse(literatureMatch[1]);
const biologyBatchPath = "docs/question-batches/tyt-biyoloji-unit-one-questions-2026-11-29.json";
const biologyQuestions = JSON.parse(readFileSync(biologyBatchPath, "utf8"));

const batches = [
  { name: "AYT Edebiyat", questions: literatureQuestions, expected: 50 },
  { name: "TYT Biyoloji · 1. Ünite", questions: biologyQuestions, expected: 20, requirePublicationMetadata: true }
];
const errors = [];
const seenIds = new Set();
const seenBodies = new Set();
const letters = ["A", "B", "C", "D", "E"];
const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);

for (const batch of batches) {
  for (const [index, q] of batch.questions.entries()) {
    const label = batch.name + " · Soru " + (index + 1) + " (" + (q.id ?? "ID yok") + ")";
    if (!q.id || seenIds.has(q.id)) errors.push(label + ": ID eksik veya tekrar ediyor.");
    seenIds.add(q.id);

    const body = String(q.body ?? "").trim();
    if (body.length < 35) errors.push(label + ": Soru kökü çok kısa veya boş.");
    const normalizedBody = body.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
    if (seenBodies.has(normalizedBody)) errors.push(label + ": Yinelenen soru kökü.");
    seenBodies.add(normalizedBody);

    const options = letters.map((letter) => String(q["option_" + letter.toLowerCase()] ?? "").trim());
    if (options.some((option) => !option)) errors.push(label + ": Beş seçenekten biri eksik.");
    const normalizedOptions = options.map((option) => option.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "));
    if (new Set(normalizedOptions).size !== 5) errors.push(label + ": Seçenekler birbirini tekrar ediyor.");
    if (!letters.includes(q.correct_option)) errors.push(label + ": Doğru cevap A-E aralığında değil.");
    if (!String(q.explanation ?? "").trim()) errors.push(label + ": Genel çözüm eksik.");
    if (!allowedTypes.has(q.question_type)) errors.push(label + ": Soru beceri türü geçersiz.");
    if (!String(q.learning_objective ?? "").trim()) errors.push(label + ": Ölçülen kazanım eksik.");
    if (!["easy", "medium", "hard"].includes(q.difficulty)) errors.push(label + ": Zorluk seviyesi geçersiz.");
    if (!/^https:\/\//.test(q.source_url ?? "")) errors.push(label + ": HTTPS kaynak bağlantısı eksik.");
    if (!q.source_title) errors.push(label + ": Kaynak başlığı eksik.");

    const explanations = q.option_explanations ?? {};
    if (letters.some((letter) => !String(explanations[letter] ?? "").trim())) {
      errors.push(label + ": Her seçenek için açıklama bulunmalı.");
    }
    const markedCorrect = letters.filter((letter) => String(explanations[letter] ?? "").startsWith("Doğru:"));
    if (markedCorrect.length !== 1) errors.push(label + ": Tam olarak bir seçeneğin açıklaması Doğru: ile başlamalı.");
    else if (markedCorrect[0] !== q.correct_option) {
      errors.push(label + ": Cevap anahtarı " + q.correct_option + ", açıklama ise " + markedCorrect[0] + " seçeneğini doğru gösteriyor.");
    }

    if (batch.requirePublicationMetadata) {
      if (q.subject !== "tyt_biyoloji") errors.push(label + ": Ders kodu tyt_biyoloji olmalı.");
      if (q.source_verified !== true) errors.push(label + ": Kaynak doğrulama işareti eksik.");
      if (q.needs_review !== false) errors.push(label + ": Yayın öncesi inceleme tamamlanmamış.");
      if (q.published !== true) errors.push(label + ": Yayın durumu açık değil.");
    }
  }

  if (batch.questions.length !== batch.expected) {
    errors.push(batch.name + ": Beklenen " + batch.expected + " soru, bulunan " + batch.questions.length + ".");
  }
}

if (errors.length) {
  console.error("Soru bankası kalite kontrolü başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

for (const batch of batches) {
  const answerDistribution = Object.fromEntries(letters.map((letter) => [letter, batch.questions.filter((q) => q.correct_option === letter).length]));
  const difficultyDistribution = Object.fromEntries(["easy", "medium", "hard"].map((level) => [level, batch.questions.filter((q) => q.difficulty === level).length]));
  console.log(batch.name + ": " + batch.questions.length + " soru · cevap dağılımı:", answerDistribution);
  console.log(batch.name + " · zorluk dağılımı:", difficultyDistribution);
}
console.log("Soru bankası kalite kontrolü başarılı: " + batches.reduce((sum, batch) => sum + batch.questions.length, 0) + " soru.");
