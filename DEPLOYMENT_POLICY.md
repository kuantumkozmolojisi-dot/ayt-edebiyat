# Deployment policy

## Primary production host: Vercel

NetRota is published from the Vercel project `netrota`.

- Primary production URL: `https://netrota.vercel.app`.
- The legacy `ayt-edebiyat.vercel.app` hostname may remain as an alternate alias while links are transitioned.
- Preview deployments stay protected. The production URL is public.
- Netlify configuration is retained as a standby/legacy setup; do not publish an independent Netlify production release unless a rollback is deliberately chosen.

## Release gate

1. Keep changes on a dedicated branch until checks pass.
2. Run the spelling-data validator, question-bank validators, TypeScript, lint and Next.js production build.
3. Wait for the Vercel deployment to reach `READY`.
4. Smoke-test the homepage, key student routes, TDK lookup API, and direct TDK links.
5. Assign the public production alias only to the reviewed deployment.
6. Record the deployed commit and preserve the same code tree when later merging release work into `main`.

Do not publish intermediate edits. Group related changes into one reviewed deployment.

## Data and account safety

- Keep Supabase environment variables in the Vercel project; never place values in Git, logs or public responses.
- Do not change Supabase Auth, RLS, student records or migrations as part of a UI/content release.
- Registration must continue to create a session without mandatory email confirmation.
- Use the public anon key only in supported client configuration; never expose service-role credentials.
