# NetRota — GitHub Pages frontend

This is the static-hosting frontend for the NetRota project. GitHub Pages serves only static assets; Appwrite Cloud remains the backend for authentication and database access.

## Local development

```bash
cd pages-site
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables

Only public Appwrite configuration belongs in Vite variables. Vite embeds `VITE_*` values into browser files.

- `VITE_APPWRITE_ENDPOINT`
- `VITE_APPWRITE_PROJECT_ID`

Never put `APPWRITE_API_KEY`, admin tokens, or other secrets in this folder or in any `VITE_*` variable.

## GitHub Pages URL

The project site is built with base path `/ayt-edebiyat/` and uses HashRouter so client-side navigation does not request non-existent server routes. Expected URL:

`https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

## Appwrite setup

Add the exact GitHub Pages hostname to Appwrite Console → Project → Platforms → Add platform → Web:

`kuantumkozmolojisi-dot.github.io`

Keep public content tables read-only for guests. Student-owned rows must be protected with Appwrite row permissions. Do not expose API keys in the browser.

## Scope

This is the first static-compatible foundation: responsive shell, theme switch, Appwrite email/password registration/login, session restore/logout, and published-topic listing. It does not yet port every legacy Next.js page, server action, admin workflow, duel service, or API route. Those must be migrated feature-by-feature to browser-safe Appwrite SDK calls or Appwrite Functions before replacing the existing production site.
