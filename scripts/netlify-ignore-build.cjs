"use strict";

const { execFileSync } = require("node:child_process");

const commitRef = process.env.COMMIT_REF;
const context = process.env.CONTEXT || "";
const isPullRequest = process.env.PULL_REQUEST === "true";

let requiredMarker = null;

if (isPullRequest || context === "deploy-preview") {
  requiredMarker = "[netlify-preview]";
} else if (context === "production" && (process.env.BRANCH || "") === "main") {
  requiredMarker = "[netlify-release]";
} else {
  console.log("Skipping Netlify build: only marked PR previews and marked main releases are enabled.");
  process.exit(0);
}

if (!commitRef) {
  console.log("Skipping Netlify build: COMMIT_REF is unavailable; failing closed.");
  process.exit(0);
}

let commitMessage;
try {
  commitMessage = execFileSync(
    "git",
    ["show", "-s", "--format=%B", commitRef],
    { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
  );
} catch {
  console.log("Skipping Netlify build: commit message could not be read; failing closed.");
  process.exit(0);
}

if (commitMessage.includes(requiredMarker)) {
  console.log("Netlify build allowed by marker: " + requiredMarker);
  process.exit(1);
}

console.log("Skipping Netlify build: missing required marker " + requiredMarker + ".");
process.exit(0);
