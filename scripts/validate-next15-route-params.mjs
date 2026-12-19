import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const appDirectory = path.resolve("src/app");
const dynamicSegment = /(^|\/)\[[^/]+\](?=\/|$)/;
const legacyParams = /\bparams\s*:\s*\{/;
const legacySearchParams = /\bsearchParams\s*\??\s*:\s*\{/;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath));
    } else if (entry.isFile() && entry.name === "page.tsx") {
      files.push(fullPath);
    }
  }
  return files;
}

const pageFiles = await walk(appDirectory);
const errors = [];

for (const file of pageFiles) {
  const routePath = path.relative(appDirectory, path.dirname(file)).split(path.sep).join("/");
  const isDynamicRoute = dynamicSegment.test(routePath);
  const source = await readFile(file, "utf8");
  if (isDynamicRoute && legacyParams.test(source)) {
    errors.push(path.relative(process.cwd(), file) + ": params must use Promise<> in Next.js 15.");
  }
  if (legacySearchParams.test(source)) {
    errors.push(path.relative(process.cwd(), file) + ": searchParams must use Promise<> in Next.js 15.");
  }
}

if (errors.length > 0) {
  console.error("Next.js 15 dynamic route parameter validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log("Next.js 15 route parameter validation passed: " + pageFiles.length + " page files scanned.");
