# Deployment policy

## Current production host: Vercel

Vercel is the current Production host for `ayt-edebiyat`. The active Production deployment is attached to the `fix/production-privacy-cache-20261126` branch and serves the verified project domain `https://ayt-edebiyat.vercel.app`.

The Vercel Git integration is enabled for the connected repository. Feature branches and pull requests must be reviewed through Preview deployments; only reviewed changes merged into the active Production branch may be published. Do not deploy every intermediate edit.

## Release gate

Before publishing a change:

1. Work in a dedicated feature branch; never edit Production directly.
2. Read `docs/PRODUCT_RULES.md`, `docs/HISTORY_CONTENT_STANDARD.md`, and the affected feature's standards.
3. Keep the production build checks enabled: question-bank integrity, auth contract, offline/privacy cache contract, answer-key exposure policy, History publication/content integrity, and the Next.js build.
4. Review the Vercel Preview deployment and its build output.
5. Verify the target routes are present in the build manifest, the deployment uses the expected Supabase public environment configuration, and the RLS publication gates remain intact.
6. Merge only after the Preview build is READY and the change set has been reviewed.
7. Confirm the resulting Production deployment is READY and tied to the intended commit before reporting release completion.

A successful compilation alone is not proof that logged-in or user-specific flows have been tested. Do not claim such testing without a valid authenticated test session.

## Netlify fallback

The existing Netlify site is retained as a healthy fallback/rollback reference. Do not rename it, change its primary URL, trigger deploy hooks, or make it the active Production host as part of ordinary Vercel releases. Any host migration or public-domain switch requires a separate explicit plan and verification.

## Security and continuity

- Never disable Supabase RLS or weaken publication policies to make content appear.
- Never expose or log service-role keys, passwords, access tokens, or private user data.
- Preserve signup's immediate session behavior; no email verification or OTP step is introduced.
- Preserve existing Literature questions, quizzes, scoring, timed test engine, attempts, history, and wrong-answer review.
- Preserve user progress, private records, PWA/offline privacy controls, and existing auth protections.
- History content remains in its dedicated `history_*` tables. Only records satisfying `published=true`, `source_verified=true`, and `needs_review=false` may be public.
- No History tests/questions are introduced unless the product owner explicitly changes the scope and the separate assessment standard is reviewed.
- Do not alter Production domains, deployment protection, or SSO settings as a shortcut to testing.

## Rollback

Keep the previous READY Production deployment available. If a release fails route, auth, or data checks, do not promote it. Restore the previous known-good Production deployment using Vercel's deployment rollback flow and document the failed commit. Netlify remains a separate fallback, not a silent substitute.
