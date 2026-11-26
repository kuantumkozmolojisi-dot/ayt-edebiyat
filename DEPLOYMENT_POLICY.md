# Deployment policy

## Primary host: Vercel

Vercel is the production host. The project uses the verified `ayt-edebiyat.vercel.app` production domain and the linked GitHub repository `kuantumkozmolojisi-dot/ayt-edebiyat`.

- Vercel Git deployments are enabled in `vercel.json`.
- Non-production branches are preview deployments.
- Production releases must use a reviewed commit after question-bank, authentication, offline-cache, answer-key and build checks pass.
- Keep production and preview environment variables aligned for Supabase URL and publishable key. Never place a Supabase service-role key in a `NEXT_PUBLIC_` variable or browser bundle.
- Preview SSO protection remains enabled. Do not disable it merely to share a preview; use a temporary Vercel share link or the custom production domain.
- After release, verify the home chooser, Edebiyat, Tarih, quiz pages, registration/login, and protected routes; scan runtime errors.

### Vercel release procedure

1. Review the exact commit and its diff against the intended production base.
2. Confirm required Supabase migrations are applied and verify table/function privileges.
3. Create a preview deployment and test key routes.
4. Create a Production deployment from the same reviewed commit with production environment variables.
5. Confirm the production alias maps to the deployment and fetch key routes over HTTPS.
6. Check runtime logs and keep the prior production deployment available for rollback.

## Secondary host: Netlify

Netlify is retained as a legacy fallback and is not the release target for normal production changes.

The repository uses `scripts/netlify-ignore-build.cjs` as Netlify's build ignore command. It is intentionally fail-closed:

- Ordinary commits and branch pushes do not run a Netlify build.
- Pull request previews run only when the head commit message contains `[netlify-preview]`.
- Production builds run only when a commit reaches `main` with `[netlify-release]` in its commit message.
- If Netlify cannot read commit metadata, it skips the build rather than unexpectedly publishing.

Netlify's `ignore` command uses exit code 0 to skip a build and exit code 1 to continue. Deploy hooks bypass this gate; do not create or use one for a routine release.

## Release discipline

Never deploy every intermediate edit. Group related changes, review one preview, verify database changes, and publish one reviewed production release. Preserve the no-email-verification registration contract and existing quiz experience.
