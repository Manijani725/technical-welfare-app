# Technical Welfare — real app (Phase 1)

Next.js 14 + TypeScript + Tailwind + Supabase. Installable PWA.

**Phase 1 includes:** Place / Village setup, sign-up (full registration form), login by Account ID / mobile / email,
profile, home screen, settings (language, theme, text size). Every member belongs to one place.

## Run on your computer (optional)
1. Install Node.js 20 LTS.
2. `npm install`
3. Copy `.env.example` to `.env.local`
4. `npm run dev` and open http://localhost:3000

## Deploy (Vercel)
1. Upload this folder to GitHub (do **not** upload `node_modules`, `.next` or `.env.local`).
2. On vercel.com choose **Add New → Project**, import the GitHub repository.
3. Add two **Environment Variables**: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (values are in `.env.example`).
4. Press **Deploy**.

## Supabase
Run `supabase/001_phase1_places_members.sql` once in the Supabase SQL Editor, and turn **off** "Confirm email"
(Authentication → Sign In / Providers → Email).

## Security
Only the public (publishable) key is used. Never add the `service_role` key to this project.
