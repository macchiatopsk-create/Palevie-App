# Buyer handoff — fresh installation

Target: ~15 minutes of hands-on setup once the buyer has GitHub, Supabase and Vercel accounts. Build/download time, email/OAuth provider approval, domain transfer and DNS propagation are external and may take longer. Do not use the seller's deployed project or credentials.

## 1. Database (minutes 0–4)

1. In your own Supabase account, create a **new** project.
2. Open SQL Editor and run the entire `supabase/schema.sql`, then `supabase/seed_products.sql`. Both can be re-run in the new project without duplicating catalog rows. They are not upgrade scripts for an existing production DB.
3. Verify:

```sql
select count(*) as products, count(distinct brand) as brands from public.catalog_products;
select count(*) as shade_pages from public.catalog_shades;
select count(*) as users from auth.users;
```

Expected on fresh import: 754 products, 34 brands, 60 shade pages, 0 users. The expanded source catalog includes recent shade additions. All private runtime tables start empty. The app reads the bundled TypeScript catalog; SQL is a portable public-data mirror, not a new runtime dependency.

## 2. Vercel (minutes 4–9)

1. Create a **new private** GitHub repository from the sanitized source snapshot (without the old Git history), then import it into Vercel as a Next.js project. Select Node 22 or a supported newer LTS; use the repository lockfile.
2. In Vercel > Project > Settings > Environment Variables, set the required entries from `.env.example` for Production and any authorized Preview environments:

| Variable | Your value |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Canonical HTTPS origin, initially your new Vercel URL |
| NEXT_PUBLIC_SUPPORT_EMAIL | Your monitored public contact |
| NEXT_PUBLIC_SUPABASE_URL | Fresh project's API URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Fresh project's publishable (or legacy anon) key |
| SUPABASE_SERVICE_ROLE_KEY | Fresh project's **server-only** secret/service-role key |

3. For optional admin access, generate a long random `PALEVIE_ADMIN_KEY`. Do not put any server key in a `NEXT_PUBLIC_` variable. Keep external AI disabled and postback secret unset until separately configured.
4. Deploy. The standard build command is `npm run build` (regression tests + pinned camera assets + Next build). On first deployment the build downloads checksum-verified model assets. A cached later build is faster.

## 3. Monetization + auth (minutes 9–12)

1. Add your approved Amazon Associates tracking ID as `AMAZON_ASSOCIATE_TAG` in Vercel. Without it, product links work untagged; never use the seller's tag. Redeploy.
2. In Supabase Auth > URL Configuration, set Site URL to your deployment's canonical origin. Add the exact `/account`, `/account/reset`, `/account/setup`, `/auth/callback` URLs on that origin; only include localhost when needed. Configure an SMTP provider for production confirmation/reset mail.
3. Keep Google/Apple sign-in disabled unless you have configured your own OAuth credentials and enabled the corresponding `NEXT_PUBLIC_ENABLE_*_AUTH=1` variable. Optional OpenAI features, if wanted, require your own server key/model, consent and explicit cost limits (see .env.example).

## 4. Domain + smoke test (minutes 12–15)

1. Add the intended domain under Vercel > Domains and follow the displayed DNS records. Once ownership/DNS are verified, replace `NEXT_PUBLIC_SITE_URL` with the final HTTPS origin, update Supabase Auth URL Configuration, and redeploy.
2. Open the home page, quiz, Shop, shade finder, privacy/terms, and `/pricing` (should redirect home). Try a product link: the Amazon URL should carry only your tag. Use a new test account to verify sign-in, profile and wishlist sync, reset flow and deletion.
3. Verify only your Vercel project receives requests and only your Supabase project receives events/clicks. Keep social credentials, private analytics exports and customer data outside Git.

## Scope and security

This source snapshot includes the free website, public catalog and schema. No production accounts, personal records, social credentials, API credentials or historical analytics are included. It does not transfer a registrar, Vercel/Supabase project, affiliate account, social account or monetization approval. See PRE_SALE_CHECKLIST.md for owner actions, and SECURITY_AUDIT.md for the audit result.
