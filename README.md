# Palevie

Palevie is a free, mobile-first beauty and color-exploration app: a makeup-mood/color quiz, guided camera and mirror draping, local product-color comparison and virtual makeup previews, skincare preference matching, and curated makeup shopping.

**Business model:** free access + affiliate links. Products are purchased from external retailers. There is no checkout, subscription, credit system, or paid upgrade on Palevie. `/pricing` redirects to home; legacy payment endpoints return 410 and never contact payment processors.

## Deploy

See [HANDOFF.md](HANDOFF.md) for the fresh Supabase and Vercel setup. For local development (Node 22+ recommended):

```sh
npm ci
cp .env.example .env.local
# Fill the required settings in .env.local.
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` and `npm run build` to verify a production build. The build runs the repository's regression suite and prepares checksum-verified, pinned camera-guide assets.

## Architecture

- Next.js App Router, React, TypeScript, Supabase Auth/Postgres.
- Quiz, color comparison, ranking, and guided camera/mirror paths work without a model call; account/cloud features are optional for visitors.
- The current source catalog (`data/products.ts` and its supporting `data/` modules) includes **34 brands, 754 product/variant records**, plus **60 public shade pages**. It includes newer public shade-finder additions; counts are from the current source, not an old listing.
- `supabase/schema.sql` is a clean, idempotent fresh-project bootstrap. It defines blank account, analysis, wishlist, quiz, analytics, affiliate and AI ledgers, optional social-ops tables, and the public catalog mirror, with explicit grants and RLS.
- `supabase/seed_products.sql` is a generated, idempotent mirror of public catalog/shade data, not a production database dump. It contains no real user records, log rows, social account records, or private credentials. The live app intentionally continues reading the checked-in TypeScript data, so importing the mirror does not change UI or behavior. Regenerate it with `node scripts/export-public-catalog.cjs` after changing source catalog data.
- Amazon outbound redirects use only the buyer's `AMAZON_ASSOCIATE_TAG`. Unset means untagged links. Reviewed official retailer URLs remain referrals; use approved affiliate links for any new partner. Demo creator picks are explicitly example-only. No affiliate approval/revenue is guaranteed.
- Browser telemetry and server-side event/outbound logging use the buyer's Supabase project, not an external tracking account. Optional AI is disabled by default and needs explicit server-only credentials and budget limits. Admin routes are locked if their key is unset.

## Key routes

`/`, `/quiz`, `/camera-guide`, `/analyze`, `/shop`, `/skin`, `/shades`, `/shades/match`, `/guides`, `/season/[slug]`, `/wishlist`, `/dashboard`, `/account`, `/privacy`, `/terms`.

`/diagnose` is the optional external AI suggestion path; the standard quiz and on-device comparisons remain free. Internal `/admin/growth` and `/admin/finance` require the buyer's configured admin key.

## Maintenance

- [Design system](DESIGN_SYSTEM.md)
- [Analytics measurement](docs/analytics/measurement-v2.md)
- [Creator pages](docs/creator-pages.md)
- [Marketing offline tools](marketing-team/README.md) — synthetic fixtures only; no social credentials or automation transfer.

Before public launch, confirm rights to included content, affiliate approval and disclosure, current product links, legal/privacy wording, and buyer-controlled support contact. This is a starter asset transfer, not a revenue guarantee.
