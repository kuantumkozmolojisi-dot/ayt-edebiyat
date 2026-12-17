import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/components/spelling-guide.tsx");
const source = readFileSync(file, "utf8");
const start = source.indexOf("const wordEntries: WordEntry[] = ");
const arrayStart = source.indexOf("[", source.indexOf("=", start));
const end = source.indexOf(";\nconst ruleEntries", arrayStart);
if (start < 0 || arrayStart < 0 || end < 0) throw new Error("Spelling word list was not found.");

const block = source.slice(arrayStart, end);
const entries = [...block.matchAll(/"correct":\s*"([^"]+)"/g)].map((match) => match[1]);
const normalize = (value) => value.toLocaleLowerCase("tr-TR").normalize("NFC").trim().replace(/\s+/g, " ");
const unique = new Set(entries.map(normalize));

if (entries.length !== 500) {
  throw new Error(`Expected exactly 500 spelling entries; found ${entries.length}.`);
}
if (unique.size !== entries.length) throw new Error("Duplicate spelling entries were found.");

const records = [...block.matchAll(/\{\s*"correct":\s*"([^"]+)"\s*,\s*"sources":\s*\[([^\]]+)\]/gs)];
if (records.length !== 500) throw new Error(`Every entry must have source metadata; found ${records.length} source records.`);

const tdkExpected = new Set([
  "aciz", "âciz", "lam", "lâm", "adına", "için", "berat", "beraat",
  "mütehassis", "mütehassıs", "muhabere", "muharebe", "kabil", "kabîl",
  "kanun", "kânun", "mahsur", "mahzur", "vakıa", "vâkıâ"
].map(normalize));
const tdkActual = new Set(records
  .filter((record) => record[2].includes("TDK – Sıkça Karıştırılan Sözler"))
  .map((record) => normalize(record[1])));
if (tdkActual.size !== 20 || [...tdkExpected].some((word) => !tdkActual.has(word))) {
  throw new Error("TDK source terms do not match its published word list.");
}

if (source.includes("commonWrong")) throw new Error("Fabricated incorrect-spelling variants must not be included.");
if (!source.includes("alphabetOrder") || !source.includes("visibleCount")) {
  throw new Error("Alphabet navigation or paginated list is missing.");
}
console.log("Spelling guide validation passed: 500 unique entries with verified source labels and 20 TDK list terms.");
