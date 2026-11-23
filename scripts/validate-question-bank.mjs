import { readFileSync } from "node:fs";

const seedPath = "supabase/migrations/20261123190000_seed_50_original_ayt_literature_questions.sql";
const sql = readFileSync(seedPath, "utf8");
const match = sql.match(/\$questions\$([\s\S]*?)\$questions\$/);
if (!match) throw new Error("Soru seed JSON bloğu bulunamadı.");

const questions = JSON.parse(match[1]);
const errors = [];
const seenIds = new Set();
const seenBodies = new Set();
const letters = ["A", "B", "C", "D", "E"];
const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);

for (const [index, q] of questions.entries()) {
  const label = \`Soru \${index + 1} (\${q.id ?? "ID yok"})\`;
  if (!q.id || seenIds.has(q.id)) errors.push(\`\${label}: ID eksik veya tekrar ediyor.\`);
  seenIds.add(q.id);
  const body = String(q.body ?? "").trim();
  if (body.length < 35) errors.push(\`\${label}: Soru kökü çok kısa veya boş.\`);
  const normalizedBody = body.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
  if (seenBodies.has(normalizedBody)) errors.push(\`\${label}: Yinelenen soru kökü.\`);
  seenBodies.add(normalizedBody);

  const options = letters.map((letter) => String(q[\`option_\${letter.toLowerCase()}\`] ?? "").trim());
  if (options.some((option) => !option)) errors.push(\`\${label}: Beş seçenekten biri eksik.\`);
  const normalizedOptions = options.map((option) => option.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "));
  if (new Set(normalizedOptions).size !== 5) errors.push(\`\${label}: Seçenekler birbirini tekrar ediyor.\`);
  if (!letters.includes(q.correct_option)) errors.push(\`\${label}: Doğru cevap A-E aralığında değil.\`);
  if (!String(q.explanation ?? "").trim()) errors.push(\`\${label}: Genel çözüm eksik.\`);
  if (!allowedTypes.has(q.question_type)) errors.push(\`\${label}: Soru beceri türü geçersiz.\`);
  if (!String(q.learning_objective ?? "").trim()) errors.push(\`\${label}: Ölçülen kazanım eksik.\`);
  if (!["easy", "medium", "hard"].includes(q.difficulty)) errors.push(\`\${label}: Zorluk seviyesi geçersiz.\`);
  if (!/^https:\/\//.test(q.source_url ?? "")) errors.push(\`\${label}: HTTPS kaynak bağlantısı eksik.\`);
  if (!q.source_title) errors.push(\`\${label}: Kaynak başlığı eksik.\`);

  const explanations = q.option_explanations ?? {};
  if (letters.some((letter) => !String(explanations[letter] ?? "").trim())) {
    errors.push(\`\${label}: Her seçenek için açıklama bulunmalı.\`);
  }
  const markedCorrect = letters.filter((letter) => String(explanations[letter] ?? "").startsWith("Doğru:"));
  if (markedCorrect.length !== 1) errors.push(\`\${label}: Tam olarak bir seçeneğin açıklaması "Doğru:" ile başlamalı.\`);
  else if (markedCorrect[0] !== q.correct_option) {
    errors.push(\`\${label}: Cevap anahtarı \${q.correct_option}, açıklama ise \${markedCorrect[0]} seçeneğini doğru gösteriyor.\`);
  }
}

const answerDistribution = Object.fromEntries(letters.map((letter) => [letter, questions.filter((q) => q.correct_option === letter).length]));
const difficultyDistribution = Object.fromEntries(["easy", "medium", "hard"].map((level) => [level, questions.filter((q) => q.difficulty === level).length]));
if (questions.length !== 50) errors.push(\`Beklenen 50 soru, bulunan \${questions.length}.\`);

if (errors.length) {
  console.error(\`Soru bankası kalite kontrolü başarısız: \${errors.length} hata.\`);
  for (const error of errors) console.error(\`- \${error}\`);
  process.exit(1);
}

console.log(\`Soru bankası kalite kontrolü başarılı: \${questions.length} soru.\`);
console.log("Cevap dağılımı:", answerDistribution);
console.log("Zorluk dağılımı:", difficultyDistribution);
