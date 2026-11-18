# Deployment policy

## Primary host: Netlify

Netlify is the production host until a deliberate Vercel migration is completed.

### Netlify build gate

The repository uses `scripts/netlify-ignore-build.cjs` as Netlify's build ignore command. It is intentionally fail-closed:

- Ordinary commits and branch pushes do not run a Netlify build.
- Pull request previews run only when the head commit message contains `[netlify-preview]`.
- Production builds run only when a commit reaches `main` with `[netlify-release]` in its commit message.
- If Netlify cannot read the commit metadata, it skips the build rather than unexpectedly publishing.

To request a review preview, put `[netlify-preview]` in the latest PR head commit message. To publish a verified release, merge/squash to `main` with `[netlify-release]` in the resulting commit message.

Netlify's `ignore` command uses exit code 0 to skip a build and exit code 1 to continue. Deploy hooks bypass this gate, so do not create or use a deploy hook unless intentionally releasing.

## Secondary host: Vercel

Automatic Git deployments are disabled in `vercel.json` with `git.deploymentEnabled: false`. The Vercel project is retained for a later migration, but is not a production host now.

Before migrating:
1. Confirm Netlify is still healthy and a rollback plan exists.
2. Review Vercel project domains and environment variables.
3. Restore Vercel Git deployments intentionally and create one production deployment.
4. Verify auth redirects, server-side routes, assets and Supabase connectivity on Vercel.
5. Only then change the public production domain.

Never deploy every intermediate edit. Group related changes, preview once when ready, then publish one reviewed release.
