import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const modulesDir = path.join(root, "github-pages", "modules");
const moduleNames = ["core", "ui", "learning", "profile", "messaging", "community", "notifications", "auth"];
const sources = new Map(moduleNames.map((name) => [name, fs.readFileSync(path.join(modulesDir, name + ".js"), "utf8")]));
const failures = [];
for (const [name, source] of sources) {
  for (const match of source.matchAll(/import\\s*\\{\\s*([^}]+)\\s*\\}\\s*from\\s*["']\\.\\/([^"']+)["']/g)) {
    const target = match[2].replace(/\\.js$/, "");
    const targetSource = sources.get(target);
    if (!targetSource) { failures.push(name + ": missing module " + target); continue; }
    for (const raw of match[1].split(",")) {
      const imported = raw.trim().split(/\\s+as\\s+/)[0];
      const exported = new RegExp("export\\\\s+(?:(?:async\\\\s+)?function|const|let|var|class)\\\\s+" + imported + "\\\\b");
      if (!exported.test(targetSource)) failures.push(name + ": " + target + " does not export " + imported);
    }
  }
}
const entry = fs.readFileSync(path.join(root, "github-pages", "app.js"), "utf8");
if (!/void\\s+boot\\(\\);/.test(entry)) failures.push("app.js does not start boot()");
for (const feature of ["login", "logout", "startSocialLogin", "submitQuiz", "completeLesson", "sendMessage", "addPost", "notifications"]) {
  if (![...sources.values()].some((source) => new RegExp("export\\\\s+(?:(?:async\\\\s+)?function|const|let|var)\\\\s+" + feature + "\\\\b").test(source))) failures.push("Missing required feature export: " + feature);
}
const sw = fs.readFileSync(path.join(root, "github-pages", "sw.js"), "utf8");
for (const name of moduleNames) if (!sw.includes("./modules/" + name + ".js")) failures.push("Service worker does not precache " + name + ".js");
if (failures.length) { console.error(failures.join("\\n")); process.exit(1); }
console.log("NetRota Pages module graph validated: " + moduleNames.length + " modules.");
