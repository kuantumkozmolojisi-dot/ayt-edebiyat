import { readFileSync } from "node:fs";

const packs = [
  ["Tarih", "docs/question-batches/netrota-tarih-10-yeni-soru-2026-12-18.json", "f8"],
  ["Fizik", "docs/question-batches/netrota-fizik-10-yeni-soru-2026-12-18.json", "f9"],
  ["Biyoloji", "docs/question-batches/netrota-biyoloji-10-yeni-soru-2026-12-18.json", "fa"],
  ["Edebiyat", "docs/question-batches/netrota-edebiyat-10-yeni-soru-2026-12-18.json", "fb"]
];
const letters = ["A", "B", "C", "D", "E"];
const allowedTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);
const ids = new Set();
const stems = new Set();
const errors = [];

for (const [subject, path, prefix] of packs) {
  const pack = JSON.parse(readFileSync(path, "utf8"));
  const questions = pack.questions ?? [];
  if (pack.subject !== subject || pack.count !== 10 || questions.length !== 10) errors.push(subject + ": paket 10 soru içermiyor veya ders adı yanlış.");
  const difficulty = Object.fromEntries(["easy", "medium", "hard"].map(d => [d, questions.filter(q => q.difficulty === d).length]));
  if (difficulty.easy !== 2 || difficulty.medium !== 6 || difficulty.hard !== 2) errors.push(subject + ": zorluk dağılımı 2/6/2 değil: " + JSON.stringify(difficulty));
  const answerCounts = Object.fromEntries(letters.map(l => [l, questions.filter(q => q.correct_option === l).length]));
  if (Object.values(answerCounts).some(n => n !== 2)) errors.push(subject + ": cevap anahtarı A-E dengesi bozuk: " + JSON.stringify(answerCounts));

  for (const [index, q] of questions.entries()) {
    const label = subject + " soru " + (index + 1);
    if (!String(q.id ?? "").startsWith(prefix + "e00000-0000-4000-8000-") || ids.has(q.id)) errors.push(label + ": UUID biçimi hatalı veya tekrar ediyor.");
    ids.add(q.id);
    if (q.subject !== subject) errors.push(label + ": ders alanı uyuşmuyor.");
    const body = String(q.body ?? "").trim().toLocaleLowerCase("tr-TR");
    if (body.length < 35 || stems.has(body)) errors.push(label + ": soru kökü kısa veya tekrar ediyor.");
    stems.add(body);
    const options = letters.map(l => String(q["option_" + l.toLowerCase()] ?? "").trim());
    if (options.some(x => !x) || new Set(options.map(x => x.toLocaleLowerCase("tr-TR"))).size !== 5) errors.push(label + ": beş farklı seçenek bulunmuyor.");
    if (!letters.includes(q.correct_option)) errors.push(label + ": doğru seçenek geçersiz.");
    if (!String(q.explanation ?? "").trim() || !allowedTypes.has(q.question_type) || !String(q.learning_objective ?? "").trim()) errors.push(label + ": çözüm, soru türü veya kazanım eksik.");
    if (!String(q.source_title ?? "").trim() || !String(q.source_url ?? "").startsWith("https://")) errors.push(label + ": kaynak bilgisi eksik.");
    if (q.source_verified !== false || q.needs_review !== true || q.published !== false || q.reviewed_at !== null) errors.push(label + ": taslak yayın kapısı yanlış.");
    const explanations = q.option_explanations ?? {};
    if (letters.some(l => !String(explanations[l] ?? "").trim())) errors.push(label + ": A-E seçenek açıklaması eksik.");
    const marked = letters.filter(l => String(explanations[l] ?? "").trim().startsWith("Doğru:"));
    if (marked.length !== 1 || marked[0] !== q.correct_option) errors.push(label + ": doğru cevap açıklaması cevap anahtarıyla uyuşmuyor.");
  }
}
if (errors.length) {
  console.error("NetRota 40 soru doğrulaması başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}
console.log("NetRota 40 soru doğrulaması başarılı: her derste 10 soru, 2/6/2 zorluk ve dengeli A-E cevap dağılımı.");
