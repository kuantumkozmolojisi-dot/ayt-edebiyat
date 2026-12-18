import { readFileSync } from "node:fs";

const files = [
  "src/lib/glossary/terms-01.json",
  "src/lib/glossary/terms-02.json",
  "src/lib/glossary/terms-03.json",
  "src/lib/glossary/terms-04.json",
  "src/lib/glossary/terms-05.json"
];

const rows = files.flatMap((file) => JSON.parse(readFileSync(file, "utf8")));
const normalize = (value) => String(value).normalize("NFC").toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim();
const errors = [];
const seen = new Set();
const categories = new Set();

for (const [index, item] of rows.entries()) {
  const label = "Sözlük kaydı " + (index + 1);
  const key = normalize(item.term ?? "");
  if (!key) errors.push(label + ": Terim boş.");
  else if (seen.has(key)) errors.push(label + ": Yinelenen terim " + item.term);
  seen.add(key);

  if (String(item.definition ?? "").trim().length < 20) errors.push(label + ": Tanım eksik veya çok kısa.");
  if (!String(item.category ?? "").trim()) errors.push(label + ": Kategori eksik.");
  else categories.add(item.category);
  if (item.example !== null && typeof item.example !== "string") errors.push(label + ": Örnek metin türü geçersiz.");
}

if (rows.length !== 500) errors.push("Beklenen 500 yeni kavram, bulunan " + rows.length + ".");
if (categories.size !== 10) errors.push("Beklenen 10 kategori, bulunan " + categories.size + ".");

if (errors.length) {
  console.error("Sözlük kalite kontrolü başarısız: " + errors.length + " hata.");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log("Sözlük kalite kontrolü başarılı: " + rows.length + " benzersiz kavram, " + categories.size + " kategori.");
