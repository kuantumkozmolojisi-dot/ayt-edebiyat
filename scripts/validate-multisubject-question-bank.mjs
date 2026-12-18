import { readFileSync } from "node:fs";

const files = [
  {
    subject: "Tarih",
    path: "docs/question-batches/tarih-ozgun-sorular-2026-12-17.json",
    prefix: "f2",
    expectedCount: 20,
    expectedDifficulty: { easy: 4, medium: 12, hard: 4 },
    expectedAnswersPerLetter: 4,
    sourceVerified: false
  },
  {
    subject: "Fizik",
    path: "docs/question-batches/fizik-ozgun-sorular-2026-12-17.json",
    prefix: "f3",
    expectedCount: 20,
    expectedDifficulty: { easy: 4, medium: 12, hard: 4 },
    expectedAnswersPerLetter: 4,
    sourceVerified: false
  },
  {
    subject: "TYT Türkçe",
    path: "docs/question-batches/tyt-turkce-dil-bilgisi-2026-12-18.json",
    prefix: "f6",
    expectedCount: 20,
    expectedDifficulty: { easy: 4, medium: 12, hard: 4 },
    expectedAnswersPerLetter: 4,
    sourceVerified: false
  },
  {
    subject: "Fiilimsiler",
    path: "docs/question-batches/fiilimsiler-ozgun-sorular-2026-12-18.json",
    prefix: "f7",
    expectedCount: 10,
    expectedDifficulty: { easy: 2, medium: 6, hard: 2 },
    expectedAnswersPerLetter: 2,
    sourceVerified: true
  },
  {
    subject: "Tarih",
    path: "docs/question-batches/netrota-tarih-10-yeni-soru-2026-12-18.json",
    prefix: "f8",
    expectedCount: 10,
    expectedDifficulty: { easy: 2, medium: 6, hard: 2 },
    expectedAnswersPerLetter: 2,
    sourceVerified: false
  },
  {
    subject: "Fizik",
    path: "docs/question-batches/netrota-fizik-10-yeni-soru-2026-12-18.json",
    prefix: "f9",
    expectedCount: 10,
    expectedDifficulty: { easy: 2, medium: 6, hard: 2 },
    expectedAnswersPerLetter: 2,
    sourceVerified: false
  },
  {
    subject: "Biyoloji",
    path: "docs/question-batches/netrota-biyoloji-10-yeni-soru-2026-12-18.json",
    prefix: "fa",
    expectedCount: 10,
    expectedDifficulty: { easy: 2, medium: 6, hard: 2 },
    expectedAnswersPerLetter: 2,
    sourceVerified: false
  },
  {
    subject: "Edebiyat",
    path: "docs/question-batches/netrota-edebiyat-10-yeni-soru-2026-12-18.json",
    prefix: "fb",
    expectedCount: 10,
    expectedDifficulty: { easy: 2, medium: 6, hard: 2 },
    expectedAnswersPerLetter: 2,
    sourceVerified: false
  }
];

const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);
const letters = ["A", "B", "C", "D", "E"];
const ids = new Set();
const stems = new Set();
const errors = [];

for (const file of files) {
  const pack = JSON.parse(readFileSync(file.path, "utf8"));
  const questions = pack.questions ?? [];
  if (pack.subject !== file.subject) errors.push(file.subject + ": paket başlığı uyuşmuyor.");
  if (questions.length !== file.expectedCount) {
    errors.push(file.subject + ": " + file.expectedCount + " soru bekleniyordu; bulunan " + questions.length + ".");
  }

  const difficulty = Object.fromEntries(["easy", "medium", "hard"].map((d) => [d, questions.filter((q) => q.difficulty === d).length]));
  if (["easy", "medium", "hard"].some((d) => difficulty[d] !== file.expectedDifficulty[d])) {
    errors.push(file.subject + ": zorluk dağılımı beklenen değerlerle uyuşmuyor: " + JSON.stringify(difficulty));
  }

  const answerDistribution = Object.fromEntries(letters.map((letter) => [letter, questions.filter((q) => q.correct_option === letter).length]));
  if (Object.values(answerDistribution).some((count) => count !== file.expectedAnswersPerLetter)) {
    errors.push(file.subject + ": cevap anahtarı A-E dağılımı dengeli değil: " + JSON.stringify(answerDistribution));
  }

  for (const [index, q] of questions.entries()) {
    const label = file.subject + " soru " + (index + 1) + " (" + (q.id ?? "ID yok") + ")";
    if (!String(q.id ?? "").startsWith(file.prefix + "e00000-0000-4000-8000-") || ids.has(q.id)) errors.push(label + ": UUID biçimi hatalı veya tekrar ediyor.");
    ids.add(q.id);
    if (q.subject !== file.subject) errors.push(label + ": ders bilgisi yanlış.");

    const body = String(q.body ?? "").trim();
    if (body.length < 35) errors.push(label + ": soru kökü çok kısa.");
    const normalizedBody = body.toLocaleLowerCase("tr-TR").replaceAll("  ", " ");
    if (stems.has(normalizedBody)) errors.push(label + ": yinelenen soru kökü.");
    stems.add(normalizedBody);

    const options = letters.map((l) => String(q["option_" + l.toLowerCase()] ?? "").trim());
    const normalizedOptions = options.map((x) => x.toLocaleLowerCase("tr-TR").replaceAll("  ", " "));
    if (options.some((x) => !x) || new Set(normalizedOptions).size !== 5) errors.push(label + ": beş seçenek eksik veya tekrarlı.");
    if (!letters.includes(q.correct_option)) errors.push(label + ": doğru seçenek A-E aralığında değil.");
    if (!String(q.explanation ?? "").trim()) errors.push(label + ": genel çözüm eksik.");
    if (!allowedTypes.has(q.question_type)) errors.push(label + ": soru türü standartta tanımlı değil.");
    if (!String(q.learning_objective ?? "").trim()) errors.push(label + ": ölçülen kazanım eksik.");
    if (!["easy", "medium", "hard"].includes(q.difficulty)) errors.push(label + ": zorluk seviyesi geçersiz.");
    if (!String(q.source_url ?? "").startsWith("https://") || !String(q.source_title ?? "").trim()) errors.push(label + ": kaynak başlığı veya HTTPS adresi eksik.");

    const explanations = q.option_explanations ?? {};
    if (letters.some((l) => !String(explanations[l] ?? "").trim())) errors.push(label + ": A-E seçenek açıklamaları eksik.");
    if (letters.some((l) => /bu seçenek doğru cevabın yerine geçmez|ölçülen kazanım:/i.test(String(explanations[l] ?? "")))) {
      errors.push(label + ": genel/geçiştirme seçenek açıklaması kullanılmış.");
    }
    const marked = letters.filter((l) => String(explanations[l] ?? "").trim().startsWith("Doğru:"));
    if (marked.length !== 1 || marked[0] !== q.correct_option) errors.push(label + ": Doğru: açıklaması cevap anahtarıyla uyuşmuyor.");

    if (q.source_verified !== file.sourceVerified || q.published !== false || q.needs_review !== true || q.reviewed_at !== null) {
      errors.push(label + ": kaynak/inceleme/yayın durumu paket politikasına aykırı.");
    }
  }
}

if (errors.length) {
  console.error("Çok dersli soru bankası doğrulaması başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}
console.log("Çok dersli soru bankası doğrulaması başarılı: 20 Tarih, 20 Fizik, 20 TYT Türkçe ve 10 Fiilimsiler sorusu; dengeli cevap anahtarı, ayrıntılı A-E açıklamaları ve kaynak/yayın durumu doğrulandı.");
