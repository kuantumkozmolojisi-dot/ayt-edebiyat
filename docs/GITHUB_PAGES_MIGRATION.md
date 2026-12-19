# NetRota → GitHub Pages migration

## Decision

GitHub Pages is a static file host. It does not execute Next.js Route Handlers, Server Actions, middleware, Node.js SDK calls, or server-side session code. The existing Next.js App Router application therefore cannot be deployed unchanged to Pages.

The migration uses a separate Vite + React + TypeScript SPA in `pages-site/`. Appwrite Cloud remains the backend. The browser uses only the Appwrite Web SDK and the public endpoint/project ID. Admin operations and privileged workflows must move to Appwrite Functions; the API key must never be shipped to the browser.

## Hosting layout

- Source app: `pages-site/`
- Build output: `pages-site/dist/`
- Build/deploy: GitHub Actions workflow `.github/workflows/github-pages.yml`
- Project Pages base path: `/ayt-edebiyat/`
- Router: HashRouter, avoiding deep-link 404s on static hosting
- Auth/data: Appwrite Cloud project `6b26554600320944d90a`, database `netrota-main`

## First foundation included

- Responsive light/dark shell
- Home, topics, about, login and registration routes
- Appwrite Web SDK account registration and email/password login
- Session restoration and logout
- Public published-topic read
- GitHub Actions build and Pages deployment pipeline (deployment runs only after merge to main)

## Appwrite configuration required

Add `kuantumkozmolojisi-dot.github.io` as a Web platform in Appwrite. Ensure public read permissions only for public content tables. Student data must remain user-scoped. The Vite build embeds `VITE_*` variables in public JS; never add server keys or secrets.

## Migration backlog

1. Port the literature archive, author/work pages, periods, movements, glossary and spelling guide to typed Appwrite browser queries or static content modules.
2. Port test engine and server-side scoring to an Appwrite Function; never trust client-submitted scores or correct answers.
3. Port student dashboard, progress, attempts, notes, favorites and flashcards with per-user row permissions.
4. Rebuild duel and chat using Appwrite Realtime and server-side validation/Functions.
5. Rebuild admin UI with Appwrite Functions that verify admin role on every operation.
6. Audit all tables, indexes, permissions and Appwrite platform CORS/origin settings.
7. Run end-to-end checks on desktop and mobile, including direct refresh, sign-in, sign-out, guest test, student data isolation and admin authorization.

## Release safety

Do not replace or delete the current Vercel deployment while feature parity and data access are unverified. Keep this work on its own branch until the Pages build is green and all required flows pass. GitHub Pages is public hosting; do not publish a private repository's source or change repository visibility without an explicit decision.
