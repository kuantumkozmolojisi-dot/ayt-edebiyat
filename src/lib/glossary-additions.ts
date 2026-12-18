import section01 from "./glossary/terms-01.json";
import section02 from "./glossary/terms-02.json";
import section03 from "./glossary/terms-03.json";
import section04 from "./glossary/terms-04.json";
import section05 from "./glossary/terms-05.json";

export type GlossaryAddition = {
  id: string;
  term: string;
  category: string;
  definition: string;
  example: string | null;
};

const rows = [
  ...section01,
  ...section02,
  ...section03,
  ...section04,
  ...section05
];

export const glossaryAdditions: GlossaryAddition[] = rows.map((item, index) => ({
  ...item,
  id: "static-glossary-" + String(index + 1).padStart(3, "0")
}));
