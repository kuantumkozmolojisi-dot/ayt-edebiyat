# Deployment policy

## Primary production target

NetRota's current Appwrite-backed production target is the Vercel project `netrota-appwrite`.

- Canonical Appwrite-backed URL: `https://netrota-appwrite.vercel.app`.
- GitHub source: `kuantumkozmolojisi-dot/ayt-edebiyat`.
- Release branch: `feature/netrota-appwrite-rebuild-20261219`.
- Appwrite project: `NETROTA` (`6b26554600320944d90a`, region `fra`).
- Appwrite database: `netrota-main`.
- Vercel project environment must set `NEXT_PUBLIC_APPWRITE_ENDPOINT`, `NEXT_PUBLIC_APPWRITE_PROJECT_ID` and `NEXT_PUBLIC_SITE_URL`.

The older `netrota` Vercel project still owns `netrota.vercel.app` and `ayt-edebiyat.vercel.app`. It is a separate Vercel project, even though its current deployment records also reference the Appwrite migration branch. Do not assume those aliases are the same deployment as `netrota-appwrite.vercel.app`.

## Appwrite origin and server key

- Appwrite web platforms include `netrota-appwrite.vercel.app` and the legacy `netrota.vercel.app`.
- `APPWRITE_API_KEY` is a required server-only Vercel variable for admin/member management, study-group invitation flows and privacy-aware visit analytics.
- Use a least-privilege Appwrite key with `users.read`, `users.write`, `databases.read`, `tables.read`, `tables.write`, `rows.read`, and `rows.write` scopes. Never expose it as a `NEXT_PUBLIC_*` variable.
- Without `APPWRITE_API_KEY`, the public content catalogue can still read Appwrite using the project ID, but API-backed admin, group-invite and analytics operations fail. Treat the release as partially configured until the key is installed in Vercel Production and Preview environments.

## Release gate

1. Keep changes on a dedicated branch until checks pass.
2. Run the spelling-data validator, question-bank validators, TypeScript, lint and Next.js production build.
3. Verify the build reaches `READY` on the `netrota-appwrite` project.
4. Smoke-test the homepage, topic/article/test routes, Appwrite registration/login origin, search API and TDK lookup API.
5. Test student-authenticated and admin-only screens with real accounts; report unavailable test accounts honestly.
6. Assign public production aliases only to the reviewed deployment.
7. Record the deployed commit and preserve the same code tree when later merging release work into `main`.

## Data and account safety

- Do not place Appwrite API keys, session secrets or passwords in Git, logs, public responses or client bundles.
- Keep Appwrite row security enabled for personal student tables. Personal rows must be scoped to their owner.
- Do not import old user records unless source identity, permissions and privacy requirements can be verified.
- GitHub seed/question-batch files are not proof that every old Supabase production row has been migrated.
- Keep Netlify configuration as a legacy/standby setup; do not publish an independent Netlify production release unless rollback is deliberately chosen.
