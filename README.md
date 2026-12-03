# KamaKshiCRM

Next.js 15 App Router + Supabase CRM starter. Includes email/password login, protected dashboard, CRUD leads, sales statuses, and public consent-based inquiry form.

## Start locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and replace `REPLACE_WITH_YOUR_PUBLISHABLE_KEY` with the Supabase publishable key from your project's API Keys page.
4. Run `supabase/schema.sql` in Supabase SQL Editor. If you have an existing leads table with a different schema, reconcile it before running this SQL; `CREATE TABLE IF NOT EXISTS` does not add missing columns.
5. In Supabase Authentication > Providers, enable Email. Configure Site URL `http://localhost:3000` and redirect allowlist `http://localhost:3000/**`.
6. For email confirmation with PKCE, use a confirmation template link like `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email` (Supabase email verification uses `type=email`); alternatively use the `/auth/callback` code exchange for supported flows.
7. Run `npm run dev`; open http://localhost:3000.
8. Sign up, confirm email if required, sign in, then create a lead at `/dashboard`.

## Public lead form
`/lead` inserts into `lead_submissions`, not `leads`. This deliberate separation prevents anonymous users from assigning owner IDs or viewing CRM records. Review submissions in Supabase Table Editor and manually transfer validated submissions to `leads` with a chosen `owner_id`. The public form is not production-abuse hardened; add CAPTCHA and rate limiting before advertising it. Do not market to contacts without consent.

## Deploy to Vercel
1. Commit to a private GitHub repo (never commit `.env.local`).
2. Import repo at https://vercel.com/new and set framework to Next.js.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel project environment variables.
4. Deploy, then set Supabase Authentication Site URL to the actual Vercel URL and add `https://YOUR-APP.vercel.app/**` as a redirect URL. Update the email template accordingly.
5. Test signup/login, logout, CRM CRUD, public form submission, and RLS with two separate users.

## Security notes
- Never expose Supabase service-role/secret keys in client code.
- The publishable key is safe to expose only when RLS policies are correctly configured.
- New users can register as CRM users if Supabase public signups are enabled. Disable open signups or restrict provisioning for a private business CRM.
- This starter is not a multi-tenant team workspace; leads belong to individual auth users.
- Supabase free tier and Vercel Hobby eligibility and limits depend on usage and terms; commercial projects may require a paid Vercel plan.

## Kids' games ₹1,250 opt-in campaign
1. Run `supabase/schema.sql` and then `supabase/kids-games-campaign.sql` in the SQL Editor of your existing Supabase project.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` and Vercel project environment variables.
3. Deploy on Vercel. The public lead form is at `https://YOUR-VERCEL-DOMAIN/lead`.
4. Adults may opt in and submit their own WhatsApp number or email address. Incoming contacts appear in Supabase Table Editor -> `lead_submissions`, source `Kids Games ₹1250`.
5. CRM dashboard uses `leads` rather than `lead_submissions`. Review submissions in Supabase and transfer only valid opted-in records to `leads` with the intended CRM user's `owner_id` (auth.users ID). Do not grant anonymous SELECT on `lead_submissions`.
6. Before advertising: add a business privacy-policy URL, CAPTCHA/Turnstile, persistent IP-based rate limiting, deletion/opt-out handling, and verify all game content, price, delivery and payment terms. Honeypot and Origin checks are not sufficient spam protection by themselves.
7. WhatsApp and mailto links open a conversation/composer only; they do not send messages automatically. Follow applicable messaging consent and platform rules.
.
