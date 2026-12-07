import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const page = read("src/app/ai-laboratuvar/page.tsx");
const client = read("src/components/ai-key-lab.tsx");
const route = read("src/app/api/ai-laboratuvar/route.ts");
const header = read("src/components/site-header.tsx");
const bottomNav = read("src/components/mobile-bottom-nav.tsx");
const home = read("src/app/page.tsx");

assert.ok(page.includes("AiKeyLab"), "AI laboratory page must render the key lab.");
assert.ok(client.includes('type={showKey ? "text" : "password"}'), "API key input must be masked by default.");
assert.ok(client.includes('fetch("/api/ai-laboratuvar"'), "The client must call the same-origin server proxy.");
assert.ok(client.includes("setApiKey(\"\")") && client.includes("setMessages([])"), "Disconnect must clear the key and chat from memory.");
assert.ok(!/(?:window\.)?(?:localStorage|sessionStorage|indexedDB)\.(?:setItem|getItem|put|open)\s*\(|document\.cookie\s*=/.test(client), "API keys and chat must not be persisted in browser storage.");
assert.ok(!/console\.(?:log|info|warn|error)\s*\(/.test(client), "The AI client must not log API key or prompt data.");
assert.ok(client.includes("API anahtarı"), "The interface must explain API key usage.");
assert.ok(client.includes("API kullanımı OpenAI hesabına yazılır"), "The interface must warn that provider usage can be billed.");
assert.ok(client.includes("OpenAI Platform'dan API anahtarı oluştur") || client.includes("platform.openai.com/api-keys"), "The interface must link to OpenAI API key management.");

assert.ok(route.includes("https://api.openai.com/v1/models"), "The proxy must validate keys using the fixed OpenAI model endpoint.");
assert.ok(route.includes("https://api.openai.com/v1/responses"), "The proxy must use the OpenAI Responses API.");
assert.ok(route.includes("store: false"), "Responses must not be stored as provider conversations.");
assert.ok(route.includes("max_output_tokens: 1200"), "The proxy must apply an output token ceiling.");
assert.ok(route.includes("sameOrigin(request)"), "The proxy must reject cross-origin requests.");
assert.ok(route.includes("Array.isArray(parsedBody)"), "The proxy must reject null and array JSON bodies.");
assert.ok(route.includes("rawBody.length > 48000"), "The proxy must cap request size.");
assert.ok(route.includes("cache: \"no-store\""), "Provider responses must not be cached.");
assert.ok(!/console\.(?:log|info|warn|error)\s*\(/.test(route), "The proxy must not log keys, prompts or provider payloads.");
assert.ok(!/createSupabase|\.from\s*\(|\.insert\s*\(|\.upsert\s*\(/.test(route), "The proxy must not persist API keys or AI conversations.");
assert.ok(header.includes('{ href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }'), "AI lab must be available in the main navigation.");
assert.ok(bottomNav.includes('href: "/ai-laboratuvar", label: "Yapay zekâ"'), "AI lab must be accessible through mobile bottom navigation.");
assert.ok(home.includes('href: "/ai-laboratuvar", title: "Yapay Zekâ Laboratuvarı"'), "AI lab must be accessible from the home tools collection.");

console.log("AI key lab checks passed: masked transient key, same-origin server proxy, OpenAI Responses API, no persistence/logging, usage notice, and desktop/mobile navigation.");
