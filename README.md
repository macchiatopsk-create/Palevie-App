# Palevie

Palevie is a free color and beauty explorer. Take the color quiz, compare colors beside your face with guided camera draping, check makeup shades, and browse products by color mood or season. The quiz and on-device guide work without an account. Accounts support features such as saved color checks.

| Routes | What they do |
| --- | --- |
| `/`, `/quiz`, `/camera-guide` | Home, color quiz, and camera guidance |
| `/diagnose`, `/analyze`, `/skin` | Color and skincare tools |
| `/shop`, `/shades`, `/shades/match`, `/shades/[slug]` | Catalog, shade comparison, and shade details |
| `/season/[slug]`, `/season/[slug]/[category]`, `/season/[slug]/nails` | Seasonal palettes and shopping guides |
| `/guides`, `/guides/[slug]`, `/m/[mood]`, `/with/[slug]`, `/s/[toneId]` | Guides, mood pages, creator collections, and share pages |
| `/wishlist`, `/account`, `/dashboard` | Wishlist, account management, and dashboard |

The app uses Next.js App Router, React, TypeScript, Supabase, and MediaPipe. Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The first dev run and production build prepare pinned MediaPipe assets and need internet access. See [setup](docs/SETUP.md) for environment variables, deployment steps, and asset sources.

Run `npm run typecheck` for TypeScript and `npm run build` for the regression suite and production build. Run individual groups with scripts such as `npm run test:quiz`, `npm run test:skin`, and `npm run test:shopping-paths`.

## Catalog and color references

The catalog lives in [`data/*.ts`](data/), outside Supabase. `data/products.ts` and the other catalog modules define products, shades, and retailer destinations. Supabase supports accounts, saved analyses, events, and server-side tools.

Official selector HEX values and sampled brand images are digital references. `data/verifiedShadeColors.ts` records the method per shade. Pixel measurements include selected Rare Beauty and e.l.f. swatches and separate MERIT photo examples in `data/meritPhotoSwatches.ts`. Brand-description colors in `data/brandDescribedHues.ts`, illustrative try-on colors, and seasonal palettes are estimates or editorial choices. None are physical pigment measurements or guarantees of on-skin color.
