import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (path) => readFileSync(resolve(process.cwd(), path), "utf8");
const normalize = (value) => value.toLocaleLowerCase("tr-TR").normalize("NFC").trim().replace(/\s+/g, " ");

const wordsSource = read("src/components/spelling-data.ts");
const wordsMatch = wordsSource.match(/export const spellingEntries = (\[[\s\S]*\]);/);
if (!wordsMatch) throw new Error("Spelling entries data not found.");
const entries = JSON.parse(wordsMatch[1]);
const uniqueWords = new Set(entries.map((entry) => normalize(entry.correct)));

if (entries.length !== 2000) throw new Error("Expected exactly 2000 spelling entries; found " + entries.length + ".");
if (uniqueWords.size !== 2000) throw new Error("Duplicate spelling entries were found.");
if (entries.some((entry) => !entry.correct || !Array.isArray(entry.sources) || entry.sources.length === 0)) {
  throw new Error("Every spelling entry must have a correct form and at least one source.");
}
if (entries.some((entry) => typeof entry.priority !== "boolean")) throw new Error("Every entry needs an explicit priority flag.");

const expansionSource = "TDK Güncel Türkçe Sözlük – otomatik tamamlama dizini";
const expansionEntries = entries.filter((entry) => entry.sources.includes(expansionSource));
if (expansionEntries.length !== 500) throw new Error("Expected exactly 500 entries from the additional TDK vocabulary set; found " + expansionEntries.length + ".");
const archiveSource = "TDK GTS kelime/anlam derlemesi (CC BY-SA 4.0; TDK kaynaklı)";
const archiveEntries = entries.filter((entry) => entry.sources.includes(archiveSource));
if (archiveEntries.length !== 500) throw new Error("Expected exactly 500 additional TDK archive entries; found " + archiveEntries.length + ".");
if (archiveEntries.some((entry) => !Array.isArray(entry.meanings) || entry.meanings.length === 0 || entry.meanings.some((meaning) => !String(meaning).trim()))) {
  throw new Error("Every additional TDK archive entry must include at least one real dictionary meaning.");
}
if (archiveEntries.some((entry) => !/^[a-zçğıöşüâîû]+$/u.test(entry.correct))) {
  throw new Error("Additional TDK archive entries must be single lowercase Turkish headwords.");
}
const tdkExpected = [
  "aciz", "âciz", "lam", "lâm", "adına", "için", "berat", "beraat",
  "mütehassis", "mütehassıs", "muhabere", "muharebe", "kabil", "kabîl",
  "kanun", "kânun", "mahsur", "mahzur", "vakıa", "vâkıâ"
].map(normalize);
const tdkActual = new Set(entries.filter((entry) => entry.sources.includes("TDK – Sıkça Karıştırılan Sözler")).map((entry) => normalize(entry.correct)));
if (tdkExpected.some((word) => !tdkActual.has(word))) throw new Error("One or more of the 20 TDK list terms are missing.");

for (const obsolete of ["müsevvede", "kalemtraş", "ıstırap", "unvan", "acımtrak"]) {
  if (uniqueWords.has(normalize(obsolete))) throw new Error("Outdated spelling remains in the main list: " + obsolete);
}
if (uniqueWords.has(normalize("21 Mart Cumartesi"))) throw new Error("A date, not a dictionary headword, remains in the spelling archive.");
for (const corrected of ["müsvedde", "kalemtıraş", "ızdırap", "ünvan", "acımtırak", "furya", "abartılı"]) {
  if (!uniqueWords.has(normalize(corrected))) throw new Error("Current spelling is missing: " + corrected);
}

const confusionSource = read("src/components/spelling-confusions.ts");
const confusionMatch = confusionSource.match(/export const confusionEntries = (\[[\s\S]*\]);/);
if (!confusionMatch) throw new Error("Confusion data not found.");
const confusions = JSON.parse(confusionMatch[1]);
if (confusions.length !== 156) throw new Error("Expected 156 cited confusion records; found " + confusions.length + ".");
if (confusions.some((entry) => !entry.id || !entry.sourceTitle || !entry.sourceUrl || !entry.sourceUrl.startsWith("https://"))) {
  throw new Error("Every confusion record must have a source title and HTTPS source URL.");
}
if (confusions.some((entry) => entry.category === "Yazım" && (!entry.wrongForms || !entry.wrongForms.length || !entry.correctForm))) {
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
if (!component.includes('id="spelling-global-search"')) throw new Error("The unified cross-section search input is missing.");
if (!component.includes("normalizeSearch") || !component.includes("globalSearchResults")) throw new Error("The unified search index or Turkish search normalization is missing.");
if (!component.includes("https://sozluk.gov.tr/?ara=") || component.includes("https://sozluk.gov.tr/kelime/") || component.includes("https://sozluk.gov.tr/gts?ara=")) throw new Error("TDK cards must use the working search URL, not obsolete word-detail routes.");
if (!component.includes("/api/spelling-lookup")) throw new Error("Live TDK meaning lookup is missing.");
if (!component.includes("Kelime anlamları · TDK") || !component.includes("searchScore")) throw new Error("Meaning display or relevance ranking is missing.");
const lookupRoute = read("src/app/api/spelling-lookup/route.ts");
if (!lookupRoute.includes('new URL("https://sozluk.gov.tr/gts")') || !lookupRoute.includes('tdkUrl.searchParams.set("ara", query)') || !lookupRoute.includes("anlamlarListe")) {
  throw new Error("The TDK Güncel Türkçe Sözlük meaning API route is incomplete.");
}
if (!component.includes("TDK anlamını getir") || !component.includes("setLookupSequence")) {
  throw new Error("The manual TDK lookup and retry control are missing.");
}
if (entries.filter((entry) => entry.sources.includes("TDK Güncel Türkçe Sözlük")).length < 200) {
  throw new Error("The 200-word TDK sourced expansion is incomplete.");
}
console.log("Spelling validation passed: 2000 unique entries, 500 original TDK autocomplete entries, 500 additional TDK headwords with archived meanings, 156 cited confusion records, 8 sample-backed MEB research rows, fuzzy ranking, and live TDK meanings.");
