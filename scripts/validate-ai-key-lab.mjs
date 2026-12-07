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
assert.ok(client.includes('id="provider-model-select"') && client.includes('id="provider-model-manual"'), "Models must be selectable from a native dropdown or entered manually.");
assert.ok(client.includes('action: "test"') && client.includes("testSelectedModel"), "A real generation test must be available before chat.");
assert.ok(client.includes('fetch("/api/ai-laboratuvar"'), "The client must call the same-origin server proxy.");
assert.ok(client.includes('useState<Provider>("openai")'), "The existing OpenAI default must remain available.");
assert.ok(client.includes('id: "openai"') && client.includes('id: "google"') && client.includes('id: "anthropic"'), "OpenAI, Google Gemini and Anthropic must be selectable.");
assert.ok(client.includes("aistudio.google.com/app/apikey"), "Google AI Studio key creation must be linked.");
assert.ok(client.includes("AQ... veya AIza..."), "Google auth keys and standard keys must both be clearly accepted.");
assert.ok(client.includes("platform.openai.com/api-keys"), "OpenAI API key creation must remain linked.");
assert.ok(client.includes("console.anthropic.com/settings/keys"), "Anthropic key creation must be linked.");
assert.ok(client.includes('setApiKey("")') && client.includes("setMessages([])"), "Disconnect must clear the key and chat from memory.");
assert.ok(client.includes("setProvider(nextProvider)") && client.includes('setApiKey("")'), "Switching providers must clear the previous provider key.");
assert.ok(!/(?:window\.)?(?:localStorage|sessionStorage|indexedDB)\.(?:setItem|getItem|put|open)\s*\(|document\.cookie\s*=/.test(client), "API keys and chat must not be persisted in browser storage.");
assert.ok(!/console\.(?:log|info|warn|error)\s*\(/.test(client), "The AI client must not log API key or prompt data.");
assert.ok(client.includes("Anahtar varsayılan olarak gizlenir"), "The interface must explain key masking and transient storage.");
assert.ok(client.includes("API ücretleri seçtiğin sağlayıcının hesabına yazılır"), "The interface must warn that provider usage can be billed.");

for (const endpoint of [
  "https://api.openai.com/v1/models",
  "https://api.openai.com/v1/responses",
  "https://generativelanguage.googleapis.com/v1beta/models",
  "https://generativelanguage.googleapis.com/v1beta/models/",
  "https://api.anthropic.com/v1/models?limit=100",
  "https://api.anthropic.com/v1/messages"
]) {
  assert.ok(route.includes(endpoint), "The proxy is missing provider endpoint: " + endpoint);
}
assert.ok(route.includes('"x-goog-api-key": apiKey'), "Gemini requests must use the Google API key header.");
assert.ok(route.includes('Authorization: "Bearer " + apiKey'), "Claude requests must use the documented Anthropic bearer authentication.");
assert.ok(route.includes("supportedGenerationMethods") && route.includes("generateContent"), "Gemini model picker must filter for text generation support.");
assert.ok(route.includes("GOOGLE_NON_CHAT_MODEL_PATTERN") && route.includes("!GOOGLE_NON_CHAT_MODEL_PATTERN.test(modelId + \" \" + metadata)"), "Google chat model filtering must reject specialized output-only model families.");
assert.ok(route.includes("displayName?: string") && route.includes("description?: string") && route.includes("isGoogleChatModel(modelId, metadata)"), "Gemini filtering must inspect model names and metadata.");
assert.ok(route.includes("response modalities") && route.includes("yalnızca ses çıktısı üretiyor"), "Audio-only Gemini modality errors must be translated into a clear chat-model explanation.");
assert.ok(route.includes('provider === "google" && !isGoogleChatModel(model)'), "Manually entered audio-only Google models must be rejected before an upstream call.");
const googleNonChatModelPattern = /(?:^|[-_.])(?:tts|text-to-speech|embedding|embed|imagen|veo|image-generation|live|robotics|transcribe|computer-use)(?:[-_.]|$)/i;
const isGoogleTextChatModel = (id) => /^gemini-/i.test(id) && !googleNonChatModelPattern.test(id);
assert.ok(!isGoogleTextChatModel("gemini-2.5-flash-preview-tts"), "The reported Gemini TTS model must never appear as a chat model.");
assert.ok(!isGoogleTextChatModel("gemini-3.1-flash-tts-preview"), "Gemini TTS model variants must be filtered.");
assert.ok(isGoogleTextChatModel("gemini-3.8-flash"), "The current Gemini Flash chat model must remain selectable.");
assert.ok(isGoogleTextChatModel("gemini-3.5-flash-lite"), "The lightweight Gemini chat fallback must remain selectable.");
assert.ok(client.includes("gemini-3\\.8-flash") && client.includes("gemini-3\\.5-flash-lite"), "Gemini 3.8 Flash should be preferred, with 3.5 Flash-Lite as a fallback.");
assert.ok(client.includes("Ses üretimi (TTS)") && client.includes("Gerçek yanıtla test et"), "The UI must explain filtered audio models and offer a real response test.");
assert.ok(route.includes("nextPageToken") && route.includes("pageToken"), "Gemini model discovery must follow pagination.");
assert.ok(route.includes("upstreamErrorMessage") && route.includes("payload.error.message"), "Provider errors must preserve useful diagnostic details.");
assert.ok(route.includes("isRetryableGoogleOverload(response.status, error)") && route.includes("status === 503") && route.includes("UNAVAILABLE"), "Temporary Gemini 503/UNAVAILABLE responses must be recognized for safe recovery.");
assert.ok(route.includes("GOOGLE_RETRY_DELAY_MS = 900") && route.includes("await waitBeforeGoogleRetry()") && route.includes("const retryResult = await generateAnswer(\"google\", apiKey, model, messages)"), "Gemini must retry the same model exactly once after a bounded delay.");
assert.ok(route.includes("explicitRateLimit") && route.includes("hardQuota") && route.includes("per[_\\s-]?day"), "Only explicit short-window rate limits may retry; daily or billing quotas must not.");
assert.ok(route.includes("retryCount: 1") && route.includes("attempts: 2") && route.includes("attempts: 3"), "Recovery responses must expose retry and attempt metadata.");
assert.ok(route.includes("if (!retryResult.retryable)") && route.includes("selectGoogleFlashFallback"), "Fallback must run only after the same-model retry remains transiently unavailable.");
assert.ok(route.includes("selectGoogleFlashFallback") && route.includes("isGoogleChatModel(candidate)") && route.includes("normalized === \"gemini-3.5-flash-lite\""), "Automatic fallback must choose only a listed text-capable Gemini Flash model.");
assert.ok(route.includes("fallbackUsed: true") && route.includes("modelUsed: fallbackModel") && route.includes("otomatik olarak "), "A successful fallback must disclose which model produced the answer.");
assert.ok(client.includes("fallbackUsed?: boolean") && client.includes("retryUsed?: boolean") && client.includes("attempts?: number") && client.includes("setSelectedModel(result.modelUsed)") && client.includes("Otomatik kurtarma"), "The UI must disclose automatic retries/fallback and keep the active model in sync.");
assert.ok(route.includes('action === "test"') && route.includes("tested: true"), "The server must support a real generation test action.");
assert.ok(route.includes("anthropic-version") && route.includes('"2026-10-21"'), "Anthropic requests must use the current API version.");
assert.ok(route.includes("store: false"), "OpenAI responses must not be stored as provider conversations.");
assert.ok(route.includes("max_output_tokens: 1200") && route.includes("maxOutputTokens: 1200") && route.includes("max_tokens: 1200"), "All providers must apply an output token ceiling.");
assert.ok(route.includes("sameOrigin(request)"), "The proxy must reject cross-origin requests.");
assert.ok(route.includes("Array.isArray(parsedBody)"), "The proxy must reject null and array JSON bodies.");
assert.ok(route.includes("rawBody.length > 48000"), "The proxy must cap request size.");
assert.ok(route.includes('cache: "no-store"'), "Provider requests must not be cached.");
assert.ok(route.includes("AbortSignal.timeout(60000)") && route.includes("AbortSignal.timeout(20000)"), "Provider requests must have timeouts.");
assert.ok(!/console\.(?:log|info|warn|error)\s*\(/.test(route), "The proxy must not log keys, prompts or provider payloads.");
assert.ok(!/createSupabase|\.from\s*\(|\.insert\s*\(|\.upsert\s*\(/.test(route), "The proxy must not persist API keys or AI conversations.");
assert.ok(page.includes("Google AI Studio") && page.includes("Anthropic"), "Page metadata and copy must describe supported providers.");
assert.ok(header.includes('{ href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }'), "AI lab must be available in the main navigation.");
assert.ok(bottomNav.includes('href: "/ai-laboratuvar", label: "Yapay zekâ"'), "AI lab must be accessible through mobile bottom navigation.");
assert.ok(home.includes('href: "/ai-laboratuvar", title: "Yapay Zekâ Laboratuvarı"'), "AI lab must be accessible from the home tools collection.");

console.log("AI lab checks passed: OpenAI + Gemini + Claude, transient masked keys, same-origin proxy, provider-specific model/chat APIs, no persistence/logging, request caps and navigation.");
