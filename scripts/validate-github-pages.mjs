import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const pagesRoot = resolve(process.cwd(), "github-pages");
const requiredModules = [
  "context.js",
  "ui.js",
  "router.js",
  "learning.js",
  "student.js",
  "social.js",
  "auth-ui.js",
  "auth.js",
  "events.js",
  "pwa.js"
];

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function fail(message) {
  console.error(`[NetRota Pages validation] ${message}`);
  process.exitCode = 1;
}

const indexPath = join(pagesRoot, "index.html");
const appPath = join(pagesRoot, "app.js");
const workerPath = join(pagesRoot, "sw.js");
if (![indexPath, appPath, workerPath].every(existsSync)) {
  throw new Error("GitHub Pages entry files are missing.");
}

const indexHtml = readFileSync(indexPath, "utf8");
const serviceWorker = readFileSync(workerPath, "utf8");
const appVersion = "20261220-mobile-ui-v4";
if (!indexHtml.includes(`type="module" src="./app.js?v=${appVersion}"`)) {
  fail("index.html does not load the expected modular application entry.");
}
if (!indexHtml.includes(`href="./styles.css?v=${appVersion}"`)) {
  fail("index.html does not load the expected versioned stylesheet.");
}
if (!serviceWorker.includes(`./styles.css?v=${appVersion}`)) {
  fail("The service worker does not precache the current versioned stylesheet.");
}
if (!serviceWorker.includes(`./app.js?v=${appVersion}`)) {
  fail("The service worker does not precache the current application entry.");
}

for (const moduleName of requiredModules) {
  const absolutePath = join(pagesRoot, "modules", moduleName);
  if (!existsSync(absolutePath)) fail(`Required module is missing: modules/${moduleName}`);
  if (!serviceWorker.includes(`"./modules/${moduleName}"`)) {
    fail(`Service worker does not precache modules/${moduleName}`);
  }
}

const javascriptFiles = walk(pagesRoot).filter((file) => file.endsWith(".js"));
const sourceByPath = new Map(javascriptFiles.map((file) => [resolve(file), readFileSync(file, "utf8")]));

function exportedNames(source) {
  const names = new Set();
  for (const match of source.matchAll(/export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z_$][\w$]*)/g)) {
    names.add(match[1]);
  }
  for (const match of source.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const entry of match[1].split(",")) {
      const original = entry.trim().split(/\s+as\s+/)[0];
      if (original) names.add(original);
    }
  }
  return names;
}

for (const file of javascriptFiles) {
  const source = sourceByPath.get(resolve(file));
  const relativeFile = file.slice(pagesRoot.length + 1);

  const syntax = spawnSync(process.execPath, ["--input-type=module", "--check"], {
    input: source,
    encoding: "utf8"
  });
  if (syntax.status !== 0) {
    fail(`JavaScript syntax error in ${relativeFile}: ${syntax.stderr || syntax.stdout}`);
  }

  for (const match of source.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']([^"']+)["']/g)) {
    const specifier = match[2];
    if (!specifier.startsWith(".")) continue;
    const importedPath = resolve(dirname(file), specifier);
    const importedSource = sourceByPath.get(importedPath);
    if (importedSource === undefined) {
      fail(`Broken local import in ${relativeFile}: ${specifier}`);
      continue;
    }
    const available = exportedNames(importedSource);
    for (const entry of match[1].split(",")) {
      const importedName = entry.trim().split(/\s+as\s+/)[0];
      if (importedName && !available.has(importedName)) {
        fail(`Missing named export "${importedName}" in ${specifier} (imported by ${relativeFile})`);
      }
    }
  }

  if (/sb_secret_[A-Za-z0-9]{20,}/.test(source) || /service_role\s*[:=]\s*["'][^"']+["']/i.test(source)) {
    fail(`A private Supabase credential pattern was found in ${relativeFile}`);
  }
}

if (process.exitCode) process.exit(process.exitCode);
console.log(`NetRota Pages validation passed: ${javascriptFiles.length} JavaScript files, ${requiredModules.length} application modules.`);
