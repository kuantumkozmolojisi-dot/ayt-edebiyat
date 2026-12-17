import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/components/spelling-guide.tsx");
const source = readFileSync(file, "utf8");
const start = source.indexOf("const wordEntries: WordEntry[] = ");
const end = source.indexOf(";\nconst ruleEntries", start);
if (start < 0 || end < 0) throw new Error("Spelling word list was not found.");

const block = source.slice(start, end);
const entries = [...block.matchAll(/"correct":\s*"([^"]+)"/g)].map((match) => match[1]);
const normalize = (value) => value.toLocaleLowerCase("tr-TR").normalize("NFC").trim().replace(/\s+/g, " ");
const unique = new Set(entries.map(normalize));

if (entries.length !== 300) {
  throw new Error(`Expected exactly 300 spelling entries; found ${entries.length}.`);
}
if (unique.size !== entries.length) {
  throw new Error("Duplicate spelling entries were found.");
}
if (!block.includes('"sources"') || !block.includes('"priority"')) {
  throw new Error("Every entry must carry source and priority metadata.");
}
if (source.includes("commonWrong")) {
  throw new Error("Do not store or display fabricated incorrect-spelling variants.");
}

console.log(`Spelling guide validation passed: ${entries.length} sourced, unique entries.`);
