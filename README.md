# Technical Welfare — real app (Phase 1)

Next.js 14 + TypeScript + Tailwind + Supabase. Installable PWA.

**Phase 1 includes:** Place / Village setup, sign-up (full registration form), login by Account ID / mobile / email,
profile, home screen, settings (language, theme, text size). Every member belongs to one place.

## Run on your computer (optional)
1. Install Node.js 20 LTS.
2. `npm install`
3. Copy `.env.example` to `.env.local`
4. `npm run dev` and open http://localhost:3000

## Deploy on GitHub Pages (no other account needed)
1. Upload this folder to a **public** GitHub repository (include the `.github` folder; never upload `node_modules`, `.next`, `out` or `.env.local`).
2. In the repository open **Settings -> Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. The workflow "Deploy to GitHub Pages" runs by itself after each upload (about 2 minutes).
4. Your app is at `https://<your-username>.github.io/<repository-name>/`.

The workflow file is `.github/workflows/deploy.yml`. It contains only the public Supabase URL and public key.

## Supabase
Run `supabase/001_phase1_places_members.sql` once in the Supabase SQL Editor, and turn **off** "Confirm email"
(Authentication → Sign In / Providers → Email).

## Security
Only the public (publishable) key is used. Never add the `service_role` key to this project.
