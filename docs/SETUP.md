# Set up Palevie

## 1. Run locally

Install Node.js 24 with npm. From a fresh clone, copy `.env.example` to `.env.local` and leave the values empty for the local smoke check. Run `npm ci`, `npm run typecheck`, and `npm run build`. The build runs the regression suite and downloads checksum-pinned camera assets. For development, run `npm run dev` and open http://localhost:3000. Use localhost or HTTPS for camera access.

## 2. Create and configure Supabase

Create a Supabase project. In its SQL Editor, run these files separately in order and confirm each succeeds.

1. [`supabase/schema.sql`](../supabase/schema.sql)
2. [`20261017124119_free_service_security_history_and_atomic_ai_quota.sql`](../supabase/migrations/20261017124119_free_service_security_history_and_atomic_ai_quota.sql)
3. [`20261204000000_add_outbound_click_tone_id.sql`](../supabase/migrations/20261204000000_add_outbound_click_tone_id.sql)

In **Authentication → URL Configuration**, set **Site URL** to the intended production origin. Add exact redirect URLs ending in `/account`, `/account/reset`, and `/auth/callback` for each origin you use, including `http://localhost:3000` and the HTTPS deployment origin. For Google or Apple, enable the provider in Supabase, register the Supabase provider callback (`https://<project-ref>.supabase.co/auth/v1/callback`) with that provider, and set the matching app flag. [Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)

## 3. Set environment variables

Use the same variable names in `.env.local` and Vercel. Keep server credentials out of Git and away from `NEXT_PUBLIC_*` variables.

| Variable | Requirement and purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Required for connected features. Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Required for accounts. Supabase public anon key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Required for the full backend. Server-only service role key for privileged operations, analytics, and optional AI quota enforcement. |
| `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH`, `NEXT_PUBLIC_ENABLE_APPLE_AUTH` | Optional. Set the matching flag to `true` after configuring the provider. |
| `AMAZON_ASSOCIATE_TAG` | Optional. Approved Amazon Associates tag for Palevie product and search redirects. Leave empty for untagged redirects. Creator destinations come from `data/creators.ts`. |
| `PALEVIE_ADMIN_KEY` | Optional. Server-only key enabling the admin sign-in. |
| `PALEVIE_AFFILIATE_POSTBACK_SECRET` | Optional. Server-only secret authenticating affiliate conversion callbacks. |
| `PALEVIE_AI_ENABLED`, `PALEVIE_AI_EXPLANATIONS_ENABLED` | Optional. Enable the external AI endpoints and, separately, explanations with `true`. Leave empty for normal local use. |
| `OPENAI_API_KEY` | Required only for enabled external AI. Server-only provider key. |
| `OPENAI_VISION_MODEL`, `OPENAI_EXPLAIN_MODEL` | Optional. Override the default scan and explanation model IDs. |
| `PALEVIE_AI_QUOTA_SALT` | Optional server-only salt for quota identities. Defaults to the service role key. |
| `PALEVIE_AI_USER_DAILY_CALL_CAP` | Optional per-user daily call limit. Defaults to 2. |
| `PALEVIE_AI_MONTHLY_CALL_CAP`, `PALEVIE_AI_MONTHLY_BUDGET_USD` | Both must be positive to permit external AI calls. Cap monthly calls and estimated spend. |
| `PALEVIE_AI_ESTIMATED_COST_PER_SCAN_USD` | Optional estimate used by the app's quota guard. Defaults to 0.01 USD. |
| `NODE_ENV`, `VERCEL`, `VERCEL_ENV`, `VERCEL_GIT_COMMIT_SHA` | Supplied by the runtime or Vercel. The app uses these for environment checks, request handling, and version reporting. |
| `BASE_URL`, `DRAPE_FIXTURE_PATH`, `DRAPE_SCREENSHOT_PATH`, `PLAYWRIGHT_MODULE`, `PV_ROOT` | Test-only overrides for the browser test origin, camera fixture and screenshot paths, Playwright module, and shopping test root. The camera browser test needs a fixture. |

## 4. Connect Vercel and check the deployment

Import the Git repository as a new Next.js project on Vercel. Select the production branch and Node.js 24, keep the default Next.js build settings, and add the variables for the environments you intend to use. Add the chosen domain under **Settings → Domains** and apply the DNS records Vercel provides. Update Supabase's Site URL and allowed redirects to match. Canonical URLs and the creator destination guard currently refer to `palevie.com` in code. For a different permanent domain, review those references before launch. [Vercel environment variables](https://vercel.com/docs/environment-variables) · [Vercel domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

First open the HTTPS home page, finish the quiz, try guided draping with camera permission, and open a catalog link. Check the Amazon redirect for the configured tag or its absence. Then sign up with a test address, follow the confirmation link, sign in, and verify a signed-in color check saves. For any enabled provider, try its login and confirm it returns to `/account`.

## Third-party material

- Direct npm dependencies use MIT (Next.js, React, React DOM, Supabase JS, PostCSS, Node and React types) or Apache-2.0 (TypeScript, sharp, MediaPipe Tasks Vision). [`package-lock.json`](../package-lock.json) lists the installed versions and license metadata for transitive and platform dependencies.
- Playfair Display and Poppins load from Google Fonts under SIL Open Font License 1.1. [Playfair Display license](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/OFL.txt) · [Poppins license](https://github.com/google/fonts/blob/main/ofl/poppins/OFL.txt)
- The camera guide prepares MediaPipe Tasks Vision JS and WASM from jsDelivr and includes the MediaPipe Apache-2.0 notice. The float16 Face Landmarker model is downloaded from Google's MediaPipe model bucket. The exact source and version are pinned in [`scripts/prepare-drape-guide.mjs`](../scripts/prepare-drape-guide.mjs).
- Official brand selector values and photo-derived swatch references identify their sources in `data/*.ts`. The source images used for those measurements are not redistributed as part of the catalog.
- Source and license are unknown for the checked-in imagery under `public/bg/`, `public/img/`, and `public/share/`, the icons and SVG illustrations under `public/`, and `reference/visual_direction_reference.png`. The reference image is a design reference outside the served assets.
