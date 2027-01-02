# Acquisition security audit — 2027-01-01 (US Eastern)

## Scope and outcome

- Audited the current Palevie-App source snapshot and compared its file hashes with GitHub's original tree (unchanged files preserved). Scanned tracked source, configuration, documentation, public files and the generated catalog for recognizable provider secrets, private-key blocks, JWTs, personal emails, project IDs, affiliate tags, credential URLs, analytics/verification-ID patterns and owner-specific hosts.
- Scanned all 384 commits across fetched repository refs and all 1,496 unique historical text/source blob versions using Git object inspection and commit-log scanning. Binary historic assets and arbitrary obfuscated/unknown-format secrets are not covered by the regex scan.
- Historical findings (values deliberately omitted): three distinct blob versions containing legacy Supabase **anon/publishable** JWTs, four referencing the original project host, eight with personal email matches, and sixteen with the original Amazon tracking ID. Commit messages also contain old account identifiers and emails. No recognized service-role JWT, provider secret-key format or private-key block was detected in the scanned historical text. Credential-URL matches were deliberate synthetic negative-test fixtures, not actual account credentials.
- Current sanitized source has no detected historical owner emails, hardcoded Amazon ID, Supabase project URL/key fallback, or recognized secret token. No hardcoded external analytics/verification ID was detected. Known credential-URL matches remaining in tests are deliberately fake fixtures. Public retailer product URLs and synthetic examples are retained.
- Canonical URL, support contact, affiliate tag, Supabase keys, optional AI, OAuth, admin and affiliate postback settings are isolated in `.env.example` with required/optional labels. Never put server secrets in browser-exposed variables. Blank tag produces an untagged Amazon link.
- Database starter uses the live runtime-compatible column types, RLS plus explicit least-privilege grants, a service-role-only atomic AI quota RPC, a locked analytics summary and scoped account policies. The seed is generated exclusively from the checked-in public catalog/shade data; no production records were exported. Unrelated bridge tables/functions, old subscription/usage ledger, and account-specific social index are not included.
- No production keys were rotated, no linked accounts were altered, no live tables were modified, and no production deployment was triggered.

## Recommendation

**Create a new private repository from the sanitized snapshot as a single initial commit (no old parents, tags, refs or attachments).** A normal squash merge on the original repository does not remove earlier history. Rotate or revoke any old keys and disconnect seller-controlled integrations; do not rely on file deletion to revoke already exposed credentials. The historical anon key is not inherently a server secret, but it must not point to the seller's project from a buyer's deployment.

This is a scoped source/history audit, not a guarantee against all secrets or vulnerabilities. See PRE_SALE_CHECKLIST.md for manual owner actions.

## Verification

- All 29 directly referenced environment variable names (including framework metadata and test-only overrides) are documented in `.env.example`; none are missing.
- Vercel isolated Preview for commit `cb864cb182cd8397e04dd99b698e482a7e0b0de0`: `npm run build` completed successfully, including the regression suite, pinned camera assets, Next compilation, all 223 static pages and an explicit final `npm run typecheck` (`tsc --noEmit`). Preview state READY. Existing Next edge-runtime deprecation warnings were non-blocking. No production release or promotion.
- Fresh ephemeral PostgreSQL (PGlite 0.6.4, mocked Supabase auth schema/roles): imported `schema.sql` and `seed_products.sql` twice; confirmed 754 products, 34 distinct brands, 60 shade pages, all private runtime tables empty, all public tables RLS-enabled, anon denied access to private events/AI RPC, public catalog readable, auth trigger created scoped profile, wishlist upsert and own-row permissions worked, quiz insert worked, AI quota rejected second over-limit request, and analytics RPC ran successfully.
- A real buyer-owned Supabase/Vercel deployment, external email/OAuth, affiliate approval and custom domain transfer still require the buyer's fresh accounts. Production DB and credentials were not used for integration tests.
