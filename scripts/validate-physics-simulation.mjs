import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const html = read("public/fizik-laboratuvari.html");
const csv = read("public/fizik-horizontal-verileri.csv").trimEnd().split(/\r?\n/);
const page = read("src/app/fizik/simulasyon/page.tsx");
const physicsHub = read("src/app/fizik/page.tsx");
const header = read("src/components/site-header.tsx");
const mobileNav = read("src/components/mobile-bottom-nav.tsx");
const serviceWorker = read("public/sw.js");
const offlineValidator = read("scripts/validate-offline-cache-policy.mjs");

for (const id of ["horizontal", "incline", "freefall", "projectile", "collision", "circular"]) {
  assert.ok(html.includes("id:'" + id + "'"), "Missing Physics experiment: " + id);
}
for (const control of ["playBtn", "pauseBtn", "stepBackBtn", "stepBtn", "resetBtn", "csvBtn", "pngBtn", "speedSelect", "timeRange", "controls", "metrics", "chart1", "chart2"]) {
  assert.ok(html.includes('id="' + control + '"'), "Missing interactive control: " + control);
}
assert.ok(html.includes("requestAnimationFrame") && html.includes("getContext('2d')"), "Canvas simulation loop is missing.");
assert.ok(html.includes("URL.createObjectURL") && html.includes("toDataURL('image/png')"), "CSV and PNG exports must remain functional.");
assert.equal(csv.length, 3002, "The original horizontal-motion sample must retain its header and 3,001 data rows.");
assert.equal(csv[0], "t;x;v;a;f;normal", "Unexpected sample CSV schema.");
assert.equal(csv[1], "0;0;0;3,038;-3,924;19,62", "Unexpected sample CSV first row.");
assert.equal(csv[csv.length - 1], "30;1367,1;91,14;3,038;-3,924;19,62", "Unexpected sample CSV final row.");
assert.ok(page.includes('src="/fizik-laboratuvari.html"') && page.includes('sandbox="allow-scripts allow-downloads"'), "The simulation must be embedded in an isolated frame.");
assert.ok(page.includes("/fizik-horizontal-verileri.csv"), "Sample data download link is missing.");
assert.ok(physicsHub.includes("/fizik/simulasyon"), "Physics hub link is missing.");
assert.ok(header.includes('href: "/fizik/simulasyon"'), "Desktop/mobile subject navigation is missing.");
assert.ok(mobileNav.includes('href: "/fizik/simulasyon"') && mobileNav.includes("grid-cols-4"), "Physics mobile navigation must include the lab.");
assert.ok(serviceWorker.includes('"/fizik-laboratuvari.html"') && serviceWorker.includes('"/fizik-horizontal-verileri.csv"'), "Simulation assets must be part of the offline shell.");
assert.ok(offlineValidator.includes("public Physics simulation page"), "Offline-cache policy validation must cover the lab.");
assert.ok(JSON.parse(read("package.json")).scripts.build.includes("validate:physics-simulation"), "Production build must validate the Physics simulation.");
console.log("Physics simulation checks passed: six experiments, interactive controls, CSV/PNG exports, 3,001 source rows, navigation, and offline assets.");
