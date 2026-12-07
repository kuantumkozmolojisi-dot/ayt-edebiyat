import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";

const ignored = new Set([
  ".git", ".next", ".vercel", "node_modules", "coverage", "dist", "build",
  "out", "playwright-report", "test-results", ".turbo"
]);
const codeExtensions = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".scss", ".sass",
  ".sql", ".sh", ".mdx"
]);
const pageFileNames = new Set(["page.ts", "page.tsx", "page.js", "page.jsx"]);
const apiFileNames = new Set(["route.ts", "route.tsx", "route.js", "route.jsx"]);
const root = process.cwd();
const appRoot = join(root, "src", "app");
const metrics = {
  sourceFiles: 0,
  sourceLines: 0,
  nonBlankSourceLines: 0,
  appPageFiles: 0,
  uniqueAppPageRoutes: 0,
  apiRouteFiles: 0,
  layoutFiles: 0
};
const pageRoutes = new Set();

function toRoute(filePath) {
  const relativePath = relative(appRoot, filePath);
  const segments = relativePath.split(sep);
  segments.pop();
  const visible = segments.filter((segment) =>
    !(segment.startsWith("(") && segment.endsWith(")")) && !segment.startsWith("@")
  );
  return visible.length ? "/" + visible.join("/") : "/";
}

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(join(directory, entry.name));
      continue;
    }
    if (!entry.isFile()) continue;

    const filePath = join(directory, entry.name);
    const extension = extname(entry.name).toLowerCase();
    if (!codeExtensions.has(extension)) continue;

    const content = readFileSync(filePath, "utf8");
    const lines = content.length === 0 ? [] : content.split(/\r?\n/);
    metrics.sourceFiles += 1;
    metrics.sourceLines += lines.length;
    metrics.nonBlankSourceLines += lines.filter((line) => line.trim().length > 0).length;

    const normalizedPath = filePath.split(sep).join("/");
    if (normalizedPath.includes("/src/app/")) {
      if (pageFileNames.has(entry.name)) {
        metrics.appPageFiles += 1;
        pageRoutes.add(toRoute(filePath));
      } else if (apiFileNames.has(entry.name)) {
        metrics.apiRouteFiles += 1;
      } else if (entry.name.startsWith("layout.")) {
        metrics.layoutFiles += 1;
      }
    }
  }
}

walk(root);
metrics.uniqueAppPageRoutes = pageRoutes.size;
console.log("PROJECT_AUDIT_METRICS " + JSON.stringify(metrics));
console.log("PROJECT_AUDIT_PAGE_ROUTES\n" + [...pageRoutes].sort().join("\n"));
