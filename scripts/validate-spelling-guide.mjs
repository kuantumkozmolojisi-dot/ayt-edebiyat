import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (path) => readFileSync(resolve(process.cwd(), path), "utf8");
const normalize = (value) => value.toLocaleLowerCase("tr-TR").normalize("NFC").trim().replace(/\s+/g, " ");

const wordsSource = read("src/components/spelling-data.ts");
const wordsMatch = wordsSource.match(/export const spellingEntries = (\[[\s\S]*\]);/);
if (!wordsMatch) throw new Error("Spelling entries data not found.");
const entries = JSON.parse(wordsMatch[1]);
const uniqueWords = new Set(entries.map((entry) => normalize(entry.correct)));

if (entries.length !== 800) throw new Error(\`Expected exactly 800 spelling entries; found \${entries.length}.\`);
if (uniqueWords.size !== 800) throw new Error("Duplicate spelling entries were found.");
if (entries.some((entry) => !entry.correct || !Array.isArray(entry.sources) || entry.sources.length === 0)) {
  throw new Error("Every spelling entry must have a correct form and at least one source.");
}
if (entries.some((entry) => typeof entry.priority !== "boolean")) throw new Error("Every entry needs an explicit priority flag.");

const tdkExpected = [
  "aciz", "âciz", "lam", "lâm", "adına", "için", "berat", "beraat",
  "mütehassis", "mütehassıs", "muhabere", "muharebe", "kabil", "kabîl",
  "kanun", "kânun", "mahsur", "mahzur", "vakıa", "vâkıâ"
].map(normalize);
const tdkActual = new Set(entries.filter((entry) => entry.sources.includes("TDK – Sıkça Karıştırılan Sözler")).map((entry) => normalize(entry.correct)));
if (tdkExpected.some((word) => !tdkActual.has(word))) throw new Error("One or more of the 20 TDK list terms are missing.");

for (const obsolete of ["müsevvede", "kalemtraş", "ıstırap", "unvan"]) {
  if (uniqueWords.has(normalize(obsolete))) throw new Error(\`Outdated or incorrect spelling remains in the main list: \${obsolete}\`);
}
for (const corrected of ["müsvedde", "kalemtıraş", "ızdırap", "ünvan"]) {
  if (!uniqueWords.has(normalize(corrected))) throw new Error(\`Current spelling is missing: \${corrected}\`);
}

const confusionSource = read("src/components/spelling-confusions.ts");
const confusionMatch = confusionSource.match(/export const confusionEntries = (\[[\s\S]*\]);/);
if (!confusionMatch) throw new Error("Confusion data not found.");
const confusions = JSON.parse(confusionMatch[1]);
if (confusions.length < 100) throw new Error(\`Expected at least 100 source-backed confusion records; found \${confusions.length}.\`);
if (confusions.some((entry) => !entry.id || !entry.sourceTitle || !entry.sourceUrl?.startsWith("https://"))) {
  throw new Error("Every confusion record must have a source title and HTTPS source URL.");
}
if (confusions.some((entry) => entry.category === "Yazım" && (!entry.wrongForms?.length || !entry.correctForm))) {
  throw new Error("A spelling-confusion record is missing a documented wrong/correct form.");
}
if (confusions.some((entry) => entry.category === "Anlam" && (!entry.relatedTerms || entry.relatedTerms.length < 2))) {
  throw new Error("An interpretation record must contain at least two separately valid terms.");
}
const research = confusions.filter((entry) => entry.id.startsWith("meb18-"));
if (research.length !== 8 || research.some((entry) => entry.sampleSize !== 48)) {
  throw new Error("MEB research sample counts are incomplete or misrepresented.");
}

const component = read("src/components/spelling-guide.tsx");
if (!component.includes("alphabetOrder") || !component.includes("visibleCount")) throw new Error("Alphabet navigation or word pagination is missing.");
if (!component.includes('type ViewMode = "words" | "confusions" | "rules";')) throw new Error("The three-section view is missing.");
if (component.includes("commonWrong")) throw new Error("Fabricated incorrect spelling variants must not be included.");
console.log(\`Spelling validation passed: \${entries.length} unique sourced entries, \${confusions.length} cited confusion records, and 8 sample-backed MEB research rows.\`);
