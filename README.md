# Deploying This Project

## 1. Supabase Setup
- Create a Supabase project and grab the `Project URL` and `anon` key.
- In Supabase → Authentication → URL Configuration, set the redirect URL to match the environment you’re deploying (e.g. your Vercel preview domain).
- Update the email redirect target (either `/protected` or a dedicated callback page) if you change it later.

## 2. Configure Environment Variables
- Copy `.env.example` to `.env.local` and fill in the values.
- For production, add the same variables to your hosting platform (e.g. Vercel project → Settings → Environment Variables). Vercel supports environment-specific values for preview vs production.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=
```

## 3. Local Smoke Test
- Install dependencies: `pnpm install`
- Run the dev server: `pnpm dev`
- Verify sign-up/login flows and that `/protected` is gated behind auth.

## 4. Deploy to Vercel
- Push the repo to GitHub/GitLab/Bitbucket.
- Import the project in Vercel → “Add New Project”.
- Build command: `pnpm build` (detected automatically).
- Start command: `pnpm start` (Next.js defaults).
- Add the environment variables from step 2.
- Trigger a deploy, then test the preview URL.

## 5. Post-Deploy Checks
- Update Supabase site URL to the production domain once you promote the deploy.
- Run through sign-up/login to confirm sessions and middleware behave as expected.
- Add a custom domain in Vercel if needed.

