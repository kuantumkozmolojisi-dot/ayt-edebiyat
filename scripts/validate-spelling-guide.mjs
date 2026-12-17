import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/components/spelling-guide.tsx");
const source = readFileSync(file, "utf8");
const start = source.indexOf("const wordEntries: WordEntry[] = ");
const arrayStart = source.indexOf("[", source.indexOf("=", start));
const end = source.indexOf("\n];\nconst ruleEntries", arrayStart);
if (start < 0 || arrayStart < 0 || end < 0) throw new Error("Spelling word list was not found.");

const block = source.slice(arrayStart, end + 2);
const entries = [...block.matchAll(/"correct":\s*"([^"]+)"/g)].map((match) => match[1]);
const normalize = (value) => value.toLocaleLowerCase("tr-TR").normalize("NFC").trim().replace(/\s+/g, " ");
const unique = new Set(entries.map(normalize));

if (entries.length !== 500) {
  throw new Error(`Expected exactly 500 spelling entries; found ${entries.length}.`);
}
if (unique.size !== entries.length) {
  throw new Error("Duplicate spelling entries were found.");
}
const sourceRecords = [...block.matchAll(/"sources":\s*\[([^\]]+)\]/g)];
if (sourceRecords.length !== 500) {
  throw new Error(`Every entry must have source metadata; found ${sourceRecords.length} source records.`);
}
if (source.includes("commonWrong")) {
  throw new Error("Do not store or display fabricated incorrect-spelling variants.");
}
for (const label of ["MEB 2026", "Eğitim derlemesi 2020", "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi", "TDK – Sıkça Karıştırılan Sözler"]) {
  if (!source.includes(label)) throw new Error(`Expected source label not found: ${label}`);
}
if (!source.includes("alphabetOrder") || !source.includes("visibleCount")) {
  throw new Error("Alphabet navigation or paginated list is missing.");
}
console.log(`Spelling guide validation passed: ${entries.length} sourced, unique entries.`);
