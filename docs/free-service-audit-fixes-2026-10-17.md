# Free-service security invariants

The application is free. No subscriptions, payment, paid upgrades or monthly local-product-check quota exist. Retired billing endpoints respond with HTTP 410 without external requests or mutations; the legacy pricing path permanently redirects to home.

The fresh-project schema is `supabase/schema.sql` (with `seed_products.sql` for public catalog data). It reflects the current runtime columns/types, atomic optional AI budget RPC, account-owned RLS, explicit grants and no legacy billing columns. Do not apply it wholesale to an existing production database. The buyer starts with a new project.

The app validates consent, bounds AI usage and uses server-only credentials. See README.md and HANDOFF.md for configuration.
