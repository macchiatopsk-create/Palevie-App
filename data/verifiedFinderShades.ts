import type { CatalogProduct, ProductOffer } from "@/lib/types";

/**
 * Verified brand swatch records added on 2026-12-29 for /shades/match.
 *
 * Evidence rules match verifiedShadeColors.ts and rareBeautyPixelReferences.ts:
 * - "official-css-swatch": hex read directly from the brand's own shade selector
 *   CSS on its official US product page (e.l.f., MERIT, Glossier, essence).
 * - "sampled-official-swatch-image": per-channel median of opaque pixels inside
 *   the central 34% x 34% square of Rare Beauty's official PNG swatch images
 *   (opaqueFraction >= 0.90, max channel MAD <= 15).
 *
 * No brand images, marketing copy, prices, stock flags or ASINs are copied here.
 * Screen swatches never guarantee physical pigment, finish or on-skin color.
 *
 * Clear/white/iridescent shades held out during collection:
 * - e.l.f. O Face Satin Lipstick: All Night (black)
 * - e.l.f. Lip Lacquer: Clear, Bubbles
 * - Glossier Lip Gloss: Clear, Holographic
 * - essence extreme shine volume lipgloss: 01| Crystal Clear, 101| Milky Way
 * - essence JUICY BOMB shiny lipgloss: Lovely Litchi 101
 * - essence milky GLAZED glossy lip balm: 01 Sheeriously Creamy
 * Rare Beauty Stay Vulnerable Melting Blush (MAD > 20) and Soft Pinch Lip Oil
 * Stick (central opaqueFraction 0.74 < 0.90) were also held out.
 *
 * Tagged "shade-finder-expansion" so the 60 existing hand-written /shades/[slug]
 * pages keep their original 58-shade reference baseline and prose intact.
 */
export const VERIFIED_FINDER_RECORDED_ON = "2026-12-29" as const;

export type VerifiedFinderPromotion = {
  shade: string;
  hex: string;
  source: string;
  method: "official-css-swatch" | "sampled-official-swatch-image";
  recordedOn: typeof VERIFIED_FINDER_RECORDED_ON;
  width?: number;
  height?: number;
  centralPixels?: number;
  opaqueFraction?: number;
  medianAbsoluteDeviation?: readonly [number, number, number];
  downloadBytes?: number;
};

/** Existing catalog IDs promoted from illustrative/brand-described to official CSS swatches. */
export const VERIFIED_GLOSSIER_CLOUD_PAINT_SWATCHES: Readonly<Record<string, VerifiedFinderPromotion>> = {
  "glossier-cloud-shade-01": {
    "shade": "Puff",
    "hex": "#F09491",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-05": {
    "shade": "Storm",
    "hex": "#8D3F2B",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-10": {
    "shade": "Wisp",
    "hex": "#D173A6",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-07": {
    "shade": "Dawn",
    "hex": "#E04F39",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-08": {
    "shade": "Spark",
    "hex": "#C10016",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-04": {
    "shade": "Haze",
    "hex": "#910048",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-06": {
    "shade": "Eve",
    "hex": "#6F2C3F",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-03": {
    "shade": "Dusk",
    "hex": "#C07D59",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-02": {
    "shade": "Beam",
    "hex": "#E3785E",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-09": {
    "shade": "Soar",
    "hex": "#EF426F",
    "source": "https://www.glossier.com/products/cloud-paint",
    "method": "official-css-swatch",
    "recordedOn": "2026-12-29"
  }
};

/** Existing catalog IDs promoted from illustrative tints to sampled official PNG swatches. */
export const VERIFIED_RARE_BOUNCY_SWATCHES: Readonly<Record<string, VerifiedFinderPromotion>> = {
  "rare-bouncy-01": {
    "shade": "Hope",
    "hex": "#D26D6A",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-HOPE.png?v=1738367184&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      3,
      3,
      3
    ],
    "downloadBytes": 17809
  },
  "rare-bouncy-02": {
    "shade": "Happy",
    "hex": "#EF6C73",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-HAPPY.png?v=1742429382&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      3,
      3,
      3
    ],
    "downloadBytes": 18340
  },
  "rare-bouncy-03": {
    "shade": "Spirited",
    "hex": "#AC5C86",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-SPIRITED.png?v=1768000456&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      3,
      2,
      2
    ],
    "downloadBytes": 16903
  },
  "rare-bouncy-04": {
    "shade": "Divine",
    "hex": "#BE5D68",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-DIVINE.png?v=1768000456&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      3,
      2,
      2
    ],
    "downloadBytes": 16995
  },
  "rare-bouncy-05": {
    "shade": "Worth",
    "hex": "#C36052",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-WORTH.png?v=1742429382&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      3,
      2,
      2
    ],
    "downloadBytes": 17247
  },
  "rare-bouncy-06": {
    "shade": "Alive",
    "hex": "#FE614D",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-ALIVE.png?v=1742429382&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      0,
      2,
      2
    ],
    "downloadBytes": 15908
  },
  "rare-bouncy-07": {
    "shade": "Grateful",
    "hex": "#FC4E49",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-GRATEFUL.png?v=1742429382&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      1,
      2,
      2
    ],
    "downloadBytes": 16961
  },
  "rare-bouncy-08": {
    "shade": "Thriving",
    "hex": "#E35369",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-THRIVING.png?v=1742429382&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      2,
      3,
      2
    ],
    "downloadBytes": 17181
  },
  "rare-bouncy-09": {
    "shade": "Truth",
    "hex": "#A15159",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-TRUTH.png?v=1738367184&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      2,
      2,
      2
    ],
    "downloadBytes": 16571
  },
  "rare-bouncy-10": {
    "shade": "Soulful",
    "hex": "#741C30",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-SOULFUL.png?v=1768000456&width=164",
    "method": "sampled-official-swatch-image",
    "recordedOn": "2026-12-29",
    "width": 164,
    "height": 222,
    "centralPixels": 4254,
    "opaqueFraction": 1,
    "medianAbsoluteDeviation": [
      2,
      1,
      1
    ],
    "downloadBytes": 15491
  }
};

type FinderRow = {
  id: string;
  brand: string;
  name: string;
  subcategory: "blush" | "lip" | "gloss";
  colorHex: string;
  method: "official-css-swatch" | "sampled-official-swatch-image";
  source: string;
  offerId: string;
  offerUrl: string;
  exactShade: boolean;
  recordedOn: typeof VERIFIED_FINDER_RECORDED_ON;
};

const ROWS: readonly FinderRow[] = [
  {
    "id": "elf-v-o-face-satin-lipstick-pleased",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Pleased",
    "subcategory": "lip",
    "colorHex": "#C37583",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-pleased-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Pleased+-+Muted+Rosy+-+Tinted+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-standing-ovation",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Standing Ovation",
    "subcategory": "lip",
    "colorHex": "#A65E4F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-standing-ovation-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Standing+Ovation+-+Peachy+Yellow-Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-feeling-myself",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Feeling Myself",
    "subcategory": "lip",
    "colorHex": "#DC9788",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-feeling-myself-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Feeling+Myself+-+Warm+Light+Coral",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-me-myself-and-i",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Me, Myself and I",
    "subcategory": "lip",
    "colorHex": "#833B2C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-me-myself-and-i-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Me%2C+Myself+and+I+-+Intense+Orange+Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-dirty-talk",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Dirty Talk",
    "subcategory": "lip",
    "colorHex": "#CC7F79",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-dirty-talk-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Dirty+Talk+-+Beige+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-drive",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Drive",
    "subcategory": "lip",
    "colorHex": "#8B5436",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-drive-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Drive+-+Rose+Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-effortless",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Effortless",
    "subcategory": "lip",
    "colorHex": "#985A65",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-effortless-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Effortless+-+Dusty+Mauve",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-smolder",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Smolder",
    "subcategory": "lip",
    "colorHex": "#6D2A3B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-smolder-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Smolder+-+Plum",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-no-regrets",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · No Regrets",
    "subcategory": "lip",
    "colorHex": "#923837",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-no-regrets-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=No+Regrets+-+Blue+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-vocal",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Vocal",
    "subcategory": "lip",
    "colorHex": "#AF5240",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-vocal-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Vocal+-+Terracotta+Rose",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-shameless",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Shameless",
    "subcategory": "lip",
    "colorHex": "#85474C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-shameless-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Shameless+-+Pink+Plum",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-do-not-disturb",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Do Not Disturb",
    "subcategory": "lip",
    "colorHex": "#6F2B20",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-do-not-disturb-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Do+Not+Disturb+-+Mahogany",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-no-doubt",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · No Doubt",
    "subcategory": "lip",
    "colorHex": "#BF8B76",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-no-doubt-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=No+Doubt+-+Pink+Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-limitless",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Limitless",
    "subcategory": "lip",
    "colorHex": "#AC6B55",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-limitless-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Limitless+-+Medium+Caramel+Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-untamed",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Untamed",
    "subcategory": "lip",
    "colorHex": "#7B2F49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-untamed-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Untamed+-+Deep+Maroon-Purple",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-own-it",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Own It",
    "subcategory": "lip",
    "colorHex": "#6D160D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-own-it-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Own+It+-+Cool+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-spicy",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Spicy",
    "subcategory": "lip",
    "colorHex": "#97423D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-spicy-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Spicy+-+Burnt+Deep+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-loud-af",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Loud AF",
    "subcategory": "lip",
    "colorHex": "#B0264A",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-loud-af-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Loud+AF+-+Bright+Fuchsia",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-o-face-satin-lipstick-hustle",
    "brand": "e.l.f.",
    "name": "O Face Satin Lipstick · Hustle",
    "subcategory": "lip",
    "colorHex": "#D6A383",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "offerId": "of-elf-v-o-face-satin-lipstick-hustle-official",
    "offerUrl": "https://www.elfcosmetics.com/products/o-face-satin-lipstick?Color=Hustle+-+Golden+Brown",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-basic-beige",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Basic Beige",
    "subcategory": "gloss",
    "colorHex": "#6E3738",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-basic-beige-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Basic+Beige",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-berry-queen",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Berry Queen",
    "subcategory": "gloss",
    "colorHex": "#4F0E39",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-berry-queen-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Berry+Queen",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-cinnamon-dreamz",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Cinnamon Dreamz",
    "subcategory": "gloss",
    "colorHex": "#412D22",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-cinnamon-dreamz-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Cinnamon+Dreamz",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-coral-cutie",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Coral Cutie",
    "subcategory": "gloss",
    "colorHex": "#C42F0F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-coral-cutie-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Coral+Cutie",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-fiery-red",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Fiery Red",
    "subcategory": "gloss",
    "colorHex": "#8A0021",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-fiery-red-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Fiery+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-fuchsia-fantasy",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Fuchsia Fantasy",
    "subcategory": "gloss",
    "colorHex": "#C82133",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-fuchsia-fantasy-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Fuchsia+Fantasy",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-pinkies-up",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Pinkies Up",
    "subcategory": "gloss",
    "colorHex": "#9A584C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-pinkies-up-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Pinkies+Up",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-polished-peach",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Polished Peach",
    "subcategory": "gloss",
    "colorHex": "#DD3849",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-polished-peach-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Polished+Peach",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-power-mauves",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Power Mauves",
    "subcategory": "gloss",
    "colorHex": "#742D31",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-power-mauves-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Power+Mauves",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-rose-rizzin",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Rose Rizzin'",
    "subcategory": "gloss",
    "colorHex": "#924744",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-rose-rizzin-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Rose+Rizzin%27",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glossy-lip-stain-spicy-sienna",
    "brand": "e.l.f.",
    "name": "Glossy Lip Stain · Spicy Sienna",
    "subcategory": "gloss",
    "colorHex": "#570416",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "offerId": "of-elf-v-glossy-lip-stain-spicy-sienna-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glossy-lip-stain?Color=Spicy+Sienna",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-lip-lacquer-wild-rose",
    "brand": "e.l.f.",
    "name": "Lip Lacquer · Wild Rose",
    "subcategory": "gloss",
    "colorHex": "#E16B69",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "offerId": "of-elf-v-lip-lacquer-wild-rose-official",
    "offerUrl": "https://www.elfcosmetics.com/products/lip-lacquer?Color=Wild+Rose",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-lip-lacquer-moody",
    "brand": "e.l.f.",
    "name": "Lip Lacquer · Moody",
    "subcategory": "gloss",
    "colorHex": "#AD3F30",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "offerId": "of-elf-v-lip-lacquer-moody-official",
    "offerUrl": "https://www.elfcosmetics.com/products/lip-lacquer?Color=Moody",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-lip-lacquer-cherry-bomb",
    "brand": "e.l.f.",
    "name": "Lip Lacquer · Cherry Bomb",
    "subcategory": "gloss",
    "colorHex": "#AE1B25",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "offerId": "of-elf-v-lip-lacquer-cherry-bomb-official",
    "offerUrl": "https://www.elfcosmetics.com/products/lip-lacquer?Color=Cherry+Bomb",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-lip-lacquer-whisper-pink",
    "brand": "e.l.f.",
    "name": "Lip Lacquer · Whisper Pink",
    "subcategory": "gloss",
    "colorHex": "#E1998B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "offerId": "of-elf-v-lip-lacquer-whisper-pink-official",
    "offerUrl": "https://www.elfcosmetics.com/products/lip-lacquer?Color=Whisper+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-lip-lacquer-black-cherry",
    "brand": "e.l.f.",
    "name": "Lip Lacquer · Black Cherry",
    "subcategory": "gloss",
    "colorHex": "#9D5056",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "offerId": "of-elf-v-lip-lacquer-black-cherry-official",
    "offerUrl": "https://www.elfcosmetics.com/products/lip-lacquer?Color=Black+Cherry",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-apricot-feelings",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Apricot Feelings",
    "subcategory": "gloss",
    "colorHex": "#DB9D86",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-apricot-feelings-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Apricot+Feelings+-+Peach+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-burst-bubble",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Burst Bubble",
    "subcategory": "gloss",
    "colorHex": "#E6647E",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-burst-bubble-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Burst+Bubble+-+Neutral+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-dreamsicle",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Dreamsicle",
    "subcategory": "gloss",
    "colorHex": "#F46B49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-dreamsicle-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Dreamsicle+-+Coral",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-espresso-tonic",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Espresso Tonic",
    "subcategory": "gloss",
    "colorHex": "#654747",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-espresso-tonic-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Espresso+Tonic+-+Cool+Brown+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-major-mauve",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Major Mauve",
    "subcategory": "gloss",
    "colorHex": "#9F5852",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-major-mauve-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Major+Mauve+-+Mauve",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-papayarazzi",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Papayarazzi",
    "subcategory": "gloss",
    "colorHex": "#E77B7B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-papayarazzi-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Papayarazzi+-+Warm+Pink+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-piggy-bank",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Piggy Bank",
    "subcategory": "gloss",
    "colorHex": "#E9B8B3",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-piggy-bank-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Piggy+Bank+-+Soft+Pink+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-plumping-lip-oil-ultraviolet",
    "brand": "e.l.f.",
    "name": "Glow Reviver Plumping Lip Oil · Ultraviolet",
    "subcategory": "gloss",
    "colorHex": "#CF6C8B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "offerId": "of-elf-v-glow-reviver-plumping-lip-oil-ultraviolet-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil?Color=Ultraviolet+-+Lilac",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-pink-me-energy",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Pink-Me Energy",
    "subcategory": "gloss",
    "colorHex": "#F19997",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-pink-me-energy-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Pink-Me+Energy+-+Baby+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-cara-melt",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Cara-melt",
    "subcategory": "gloss",
    "colorHex": "#C28C66",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-cara-melt-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Cara-melt+-+Light+Caramel+Beige",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-loveslick",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Loveslick",
    "subcategory": "gloss",
    "colorHex": "#D47174",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-loveslick-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Loveslick+-+Pink+Beige",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-rose-latte",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Rose Latte",
    "subcategory": "gloss",
    "colorHex": "#C57B78",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-rose-latte-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Rose+Latte+-+Soft+Rosewood",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-mauve-mentality",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Mauve Mentality",
    "subcategory": "gloss",
    "colorHex": "#B9746D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-mauve-mentality-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Mauve+Mentality+-+Mauve",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-trufflemaker",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Trufflemaker",
    "subcategory": "gloss",
    "colorHex": "#9A5630",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-trufflemaker-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Trufflemaker+-+Medium+Brown+Beige",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-cherry-on-top",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Cherry On Top",
    "subcategory": "gloss",
    "colorHex": "#F61F1F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-cherry-on-top-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Cherry+On+Top+-+True+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-jam-packed",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Jam Packed",
    "subcategory": "gloss",
    "colorHex": "#B1605D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-jam-packed-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Jam+Packed+-+Black+Cherry",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-vine-shine",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Vine & Shine",
    "subcategory": "gloss",
    "colorHex": "#B25F6F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-vine-shine-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Vine+%26+Shine+-+Berry+Mauve",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-tanger-sheen",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Tanger-sheen",
    "subcategory": "gloss",
    "colorHex": "#F6855B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-tanger-sheen-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Tanger-sheen+-+Tangerine",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-passenger-princess",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Passenger Princess",
    "subcategory": "gloss",
    "colorHex": "#F8A6B3",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-passenger-princess-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Passenger+Princess+-+Light+Pink+With+Gold+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-vanilla-vice",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Vanilla Vice",
    "subcategory": "gloss",
    "colorHex": "#A76965",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-vanilla-vice-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Vanilla+Vice+%E2%80%93+Nude+Beige+With+Silver+Pearl",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-disco-flamingo",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Disco Flamingo",
    "subcategory": "gloss",
    "colorHex": "#E28BA5",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-disco-flamingo-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Disco+Flamingo+-+Cool+Pink+With+Pink+Pearl",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-glow-reviver-lip-oil-stick-plumstruck",
    "brand": "e.l.f.",
    "name": "Glow Reviver Lip Oil Stick · Plumstruck",
    "subcategory": "gloss",
    "colorHex": "#814857",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "offerId": "of-elf-v-glow-reviver-lip-oil-stick-plumstruck-official",
    "offerUrl": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick?Color=Plumstruck+-+Plum+With+Pink+%26+Gold+Shimmer",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-bermuda",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · Bermuda",
    "subcategory": "blush",
    "colorHex": "#B66F73",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-bermuda-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=Bermuda",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-belize",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · Belize",
    "subcategory": "blush",
    "colorHex": "#AF655C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-belize-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=Belize",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-isla-del-sol",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · Isla del Sol",
    "subcategory": "blush",
    "colorHex": "#D76E59",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-isla-del-sol-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=Isla+del+Sol",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-barbados",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · Barbados",
    "subcategory": "blush",
    "colorHex": "#945745",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-barbados-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=Barbados",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-maui",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · Maui",
    "subcategory": "blush",
    "colorHex": "#C49082",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-maui-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=Maui",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-luminous-putty-blush-st-barts",
    "brand": "e.l.f.",
    "name": "Luminous Putty Blush · St. Barts",
    "subcategory": "blush",
    "colorHex": "#A04B50",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "offerId": "of-elf-v-luminous-putty-blush-st-barts-official",
    "offerUrl": "https://www.elfcosmetics.com/products/luminous-putty-blush?Color=St.+Barts",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-ruby-or-not",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Ruby or Not",
    "subcategory": "blush",
    "colorHex": "#CF1235",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-ruby-or-not-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Ruby+or+Not+-+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-berry-well",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Berry Well",
    "subcategory": "blush",
    "colorHex": "#8A1327",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-berry-well-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Berry+Well+-+Cool+Berry",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-bronze-bombshell",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Bronze Bombshell",
    "subcategory": "blush",
    "colorHex": "#82382B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-bronze-bombshell-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Bronze+Bombshell+-+Warm+Terracotta",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-copper-etiquette",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Copper Etiquette",
    "subcategory": "blush",
    "colorHex": "#C95A49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-copper-etiquette-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Copper+Etiquette+-+Rosy+Copper",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-coral-crush",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Coral Crush",
    "subcategory": "blush",
    "colorHex": "#EA5E4F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-coral-crush-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Coral+Crush+-+Bright+Coral",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-gorg-orange",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Gorg Orange",
    "subcategory": "blush",
    "colorHex": "#D4301F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-gorg-orange-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Gorg+Orange+-+Warm+Orange%2F+Red",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-pink-poppin",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Pink Poppin'",
    "subcategory": "blush",
    "colorHex": "#DA769A",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-pink-poppin-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=new+shade+-+Pink+Poppin%27+-+Bubblegum+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "elf-v-camo-liquid-blush-malibu-thing",
    "brand": "e.l.f.",
    "name": "Camo Liquid Blush · Malibu Thing",
    "subcategory": "blush",
    "colorHex": "#E46F6D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "offerId": "of-elf-v-camo-liquid-blush-malibu-thing-official",
    "offerUrl": "https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Malibu+Thing+-+Peachy+Pink",
    "exactShade": true,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-bespoke",
    "brand": "MERIT",
    "name": "Signature Lipstick · Bespoke",
    "subcategory": "lip",
    "colorHex": "#6B423C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-bespoke-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-tiger",
    "brand": "MERIT",
    "name": "Signature Lipstick · Tiger",
    "subcategory": "lip",
    "colorHex": "#98321A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-tiger-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-baby",
    "brand": "MERIT",
    "name": "Signature Lipstick · Baby",
    "subcategory": "lip",
    "colorHex": "#D98880",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-baby-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-millennial",
    "brand": "MERIT",
    "name": "Signature Lipstick · Millennial",
    "subcategory": "lip",
    "colorHex": "#E9989E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-millennial-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-lavenue",
    "brand": "MERIT",
    "name": "Signature Lipstick · L'Avenue",
    "subcategory": "lip",
    "colorHex": "#A7413E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-lavenue-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-1990",
    "brand": "MERIT",
    "name": "Signature Lipstick · 1990",
    "subcategory": "lip",
    "colorHex": "#834D3B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-1990-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-ginger",
    "brand": "MERIT",
    "name": "Signature Lipstick · Ginger",
    "subcategory": "lip",
    "colorHex": "#AF5346",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-ginger-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-power",
    "brand": "MERIT",
    "name": "Signature Lipstick · Power",
    "subcategory": "lip",
    "colorHex": "#A11633",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-power-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-vermillion",
    "brand": "MERIT",
    "name": "Signature Lipstick · Vermillion",
    "subcategory": "lip",
    "colorHex": "#B20317",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-vermillion-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-sunday",
    "brand": "MERIT",
    "name": "Signature Lipstick · Sunday",
    "subcategory": "lip",
    "colorHex": "#BF3F4E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-sunday-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-antibes",
    "brand": "MERIT",
    "name": "Signature Lipstick · Antibes",
    "subcategory": "lip",
    "colorHex": "#914334",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-antibes-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-classic",
    "brand": "MERIT",
    "name": "Signature Lipstick · Classic",
    "subcategory": "lip",
    "colorHex": "#AA5249",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-classic-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-maison",
    "brand": "MERIT",
    "name": "Signature Lipstick · Maison",
    "subcategory": "lip",
    "colorHex": "#913E43",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-maison-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-equestrian",
    "brand": "MERIT",
    "name": "Signature Lipstick · Equestrian",
    "subcategory": "lip",
    "colorHex": "#7B3128",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-equestrian-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-court",
    "brand": "MERIT",
    "name": "Signature Lipstick · Court",
    "subcategory": "lip",
    "colorHex": "#A72328",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-court-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-slip",
    "brand": "MERIT",
    "name": "Signature Lipstick · Slip",
    "subcategory": "lip",
    "colorHex": "#BB7E6A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "offerId": "of-merit-v-signature-lip-slip-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-bespoke",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Bespoke",
    "subcategory": "lip",
    "colorHex": "#6B423C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-bespoke-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-vendome",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Vendôme",
    "subcategory": "lip",
    "colorHex": "#AB5E4C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-vendome-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-andie",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Andie",
    "subcategory": "lip",
    "colorHex": "#D07177",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-andie-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-archival",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Archival",
    "subcategory": "lip",
    "colorHex": "#A14F5B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-archival-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-kitten-heel",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Kitten Heel",
    "subcategory": "lip",
    "colorHex": "#D0473F",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-kitten-heel-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-framboise",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Framboise",
    "subcategory": "lip",
    "colorHex": "#A93647",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-framboise-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-september",
    "brand": "MERIT",
    "name": "Signature Lip Blush · September",
    "subcategory": "lip",
    "colorHex": "#9F2B2B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-september-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-signature-lip-blush-gamay",
    "brand": "MERIT",
    "name": "Signature Lip Blush · Gamay",
    "subcategory": "lip",
    "colorHex": "#9D3B3A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "offerId": "of-merit-v-signature-lip-blush-gamay-official",
    "offerUrl": "https://www.meritbeauty.com/products/signature-lip-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-marrakech",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Marrakech",
    "subcategory": "gloss",
    "colorHex": "#C55D3E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-marrakech-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-pink-beet",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Pink Beet",
    "subcategory": "gloss",
    "colorHex": "#CA5158",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-pink-beet-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-rossetti",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Rossetti",
    "subcategory": "gloss",
    "colorHex": "#D86C7B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-rossetti-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-sangria",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Sangria",
    "subcategory": "gloss",
    "colorHex": "#762729",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-sangria-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-pointelle",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Pointelle",
    "subcategory": "gloss",
    "colorHex": "#DB7C81",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-pointelle-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-twin-set",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Twin Set",
    "subcategory": "gloss",
    "colorHex": "#8E4145",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-twin-set-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-sable",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Sable",
    "subcategory": "gloss",
    "colorHex": "#AC705A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-sable-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "merit-v-shade-slick-tabby",
    "brand": "MERIT",
    "name": "Shade Slick Tinted Lip Oil · Tabby",
    "subcategory": "gloss",
    "colorHex": "#502D29",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "offerId": "of-merit-v-shade-slick-tabby-official",
    "offerUrl": "https://www.meritbeauty.com/products/shade-slick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-dune",
    "brand": "Glossier",
    "name": "Cloud Paint Cheek Color · Dune",
    "subcategory": "blush",
    "colorHex": "#9A6A4F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "offerId": "of-glossier-v-cloud-paint-dune-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-float",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Float",
    "subcategory": "blush",
    "colorHex": "#B04A5A",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-float-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-storm",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Storm",
    "subcategory": "blush",
    "colorHex": "#8D3F2B",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-storm-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-bloom",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Bloom",
    "subcategory": "blush",
    "colorHex": "#F57EB6",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-bloom-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-puff",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Puff",
    "subcategory": "blush",
    "colorHex": "#F09491",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-puff-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-beam",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Beam",
    "subcategory": "blush",
    "colorHex": "#E3785E",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-beam-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-soar",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Soar",
    "subcategory": "blush",
    "colorHex": "#EF426F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-soar-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-billow",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Billow",
    "subcategory": "blush",
    "colorHex": "#DD9CDF",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-billow-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-gale",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Gale",
    "subcategory": "blush",
    "colorHex": "#B46A55",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-gale-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-burst",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Burst",
    "subcategory": "blush",
    "colorHex": "#C8102E",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-burst-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-cloud-paint-plush-blush-plume",
    "brand": "Glossier",
    "name": "Cloud Paint Plush Blush · Plume",
    "subcategory": "blush",
    "colorHex": "#8E2C48",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "offerId": "of-glossier-v-cloud-paint-plush-blush-plume-official",
    "offerUrl": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-lucite",
    "brand": "Glossier",
    "name": "Ultralip · Lucite",
    "subcategory": "lip",
    "colorHex": "#EBBBB9",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-lucite-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-pony",
    "brand": "Glossier",
    "name": "Ultralip · Pony",
    "subcategory": "lip",
    "colorHex": "#9C6169",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-pony-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-cranberry",
    "brand": "Glossier",
    "name": "Ultralip · Cranberry",
    "subcategory": "lip",
    "colorHex": "#912F46",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-cranberry-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-cachet",
    "brand": "Glossier",
    "name": "Ultralip · Cachet",
    "subcategory": "lip",
    "colorHex": "#804F46",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-cachet-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-portrait",
    "brand": "Glossier",
    "name": "Ultralip · Portrait",
    "subcategory": "lip",
    "colorHex": "#DD8384",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-portrait-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-ember",
    "brand": "Glossier",
    "name": "Ultralip · Ember",
    "subcategory": "lip",
    "colorHex": "#481416",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-ember-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-villa",
    "brand": "Glossier",
    "name": "Ultralip · Villa",
    "subcategory": "lip",
    "colorHex": "#9C564D",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-villa-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-crest",
    "brand": "Glossier",
    "name": "Ultralip · Crest",
    "subcategory": "lip",
    "colorHex": "#643335",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-crest-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-ultralip-flute",
    "brand": "Glossier",
    "name": "Ultralip · Flute",
    "subcategory": "lip",
    "colorHex": "#BA0C2F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "offerId": "of-glossier-v-ultralip-flute-official",
    "offerUrl": "https://www.glossier.com/products/ultralip",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-cake",
    "brand": "Glossier",
    "name": "Generation G · Cake",
    "subcategory": "lip",
    "colorHex": "#EA9A75",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-cake-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-like",
    "brand": "Glossier",
    "name": "Generation G · Like",
    "subcategory": "lip",
    "colorHex": "#D28BA8",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-like-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-zip",
    "brand": "Glossier",
    "name": "Generation G · Zip",
    "subcategory": "lip",
    "colorHex": "#E04E45",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-zip-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-leo",
    "brand": "Glossier",
    "name": "Generation G · Leo",
    "subcategory": "lip",
    "colorHex": "#9E5C45",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-leo-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-jam",
    "brand": "Glossier",
    "name": "Generation G · Jam",
    "subcategory": "lip",
    "colorHex": "#913469",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-jam-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-crush",
    "brand": "Glossier",
    "name": "Generation G · Crush",
    "subcategory": "lip",
    "colorHex": "#CD4464",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-crush-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-generation-g-punch",
    "brand": "Glossier",
    "name": "Generation G · Punch",
    "subcategory": "lip",
    "colorHex": "#A82239",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "offerId": "of-glossier-v-generation-g-punch-official",
    "offerUrl": "https://www.glossier.com/products/generation-g",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-lip-gloss-pink",
    "brand": "Glossier",
    "name": "Lip Gloss · Pink",
    "subcategory": "gloss",
    "colorHex": "#E48F93",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "offerId": "of-glossier-v-lip-gloss-pink-official",
    "offerUrl": "https://www.glossier.com/products/lip-gloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-lip-gloss-bronze",
    "brand": "Glossier",
    "name": "Lip Gloss · Bronze",
    "subcategory": "gloss",
    "colorHex": "#99552B",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "offerId": "of-glossier-v-lip-gloss-bronze-official",
    "offerUrl": "https://www.glossier.com/products/lip-gloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-lip-gloss-red",
    "brand": "Glossier",
    "name": "Lip Gloss · Red",
    "subcategory": "gloss",
    "colorHex": "#DE2A55",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "offerId": "of-glossier-v-lip-gloss-red-official",
    "offerUrl": "https://www.glossier.com/products/lip-gloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "glossier-v-lip-gloss-brown",
    "brand": "Glossier",
    "name": "Lip Gloss · Brown",
    "subcategory": "gloss",
    "colorHex": "#5B3427",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "offerId": "of-glossier-v-lip-gloss-brown-official",
    "offerUrl": "https://www.glossier.com/products/lip-gloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-water-dew-serum-blush-10-pinky-bloom",
    "brand": "essence",
    "name": "water DEW SERUM BLUSH · 10 Pinky Bloom",
    "subcategory": "blush",
    "colorHex": "#FF8D9A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "offerId": "of-essence-v-water-dew-serum-blush-10-pinky-bloom-official",
    "offerUrl": "https://essencemakeup.com/products/water-dew-serum-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-water-dew-serum-blush-20-juicy-melon",
    "brand": "essence",
    "name": "water DEW SERUM BLUSH · 20 Juicy Melon",
    "subcategory": "blush",
    "colorHex": "#FF3C4A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "offerId": "of-essence-v-water-dew-serum-blush-20-juicy-melon-official",
    "offerUrl": "https://essencemakeup.com/products/water-dew-serum-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-water-dew-serum-blush-30-rose-mood",
    "brand": "essence",
    "name": "water DEW SERUM BLUSH · 30 Rose Mood",
    "subcategory": "blush",
    "colorHex": "#9C463A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "offerId": "of-essence-v-water-dew-serum-blush-30-rose-mood-official",
    "offerUrl": "https://essencemakeup.com/products/water-dew-serum-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-water-dew-serum-blush-40-milky-berry",
    "brand": "essence",
    "name": "water DEW SERUM BLUSH · 40 Milky Berry",
    "subcategory": "blush",
    "colorHex": "#9D4441",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "offerId": "of-essence-v-water-dew-serum-blush-40-milky-berry-official",
    "offerUrl": "https://essencemakeup.com/products/water-dew-serum-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-water-dew-serum-blush-50-toasty-flush",
    "brand": "essence",
    "name": "water DEW SERUM BLUSH · 50 Toasty Flush",
    "subcategory": "blush",
    "colorHex": "#7F4438",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "offerId": "of-essence-v-water-dew-serum-blush-50-toasty-flush-official",
    "offerUrl": "https://essencemakeup.com/products/water-dew-serum-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-mousse-blush-10-cozy-clay",
    "brand": "essence",
    "name": "soft touch mousse blush · 10 Cozy Clay",
    "subcategory": "blush",
    "colorHex": "#DB835C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "offerId": "of-essence-v-soft-touch-mousse-blush-10-cozy-clay-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-mousse-blush-20-rustic-rouge",
    "brand": "essence",
    "name": "soft touch mousse blush · 20 Rustic Rouge",
    "subcategory": "blush",
    "colorHex": "#9D4E38",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "offerId": "of-essence-v-soft-touch-mousse-blush-20-rustic-rouge-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-mousse-blush-30-coral-crush",
    "brand": "essence",
    "name": "soft touch mousse blush · 30 Coral Crush",
    "subcategory": "blush",
    "colorHex": "#E2624C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "offerId": "of-essence-v-soft-touch-mousse-blush-30-coral-crush-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-mousse-blush-40-blushing-berry",
    "brand": "essence",
    "name": "soft touch mousse blush · 40 Blushing Berry",
    "subcategory": "blush",
    "colorHex": "#C54944",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "offerId": "of-essence-v-soft-touch-mousse-blush-40-blushing-berry-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-bouncy-blush-10-antique-bloom",
    "brand": "essence",
    "name": "soft TOUCH BOUNCY BLUSH · 10 antique bloom",
    "subcategory": "blush",
    "colorHex": "#FC6964",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "offerId": "of-essence-v-soft-touch-bouncy-blush-10-antique-bloom-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-bouncy-blush-20-electric-peony",
    "brand": "essence",
    "name": "soft TOUCH BOUNCY BLUSH · 20 electric peony",
    "subcategory": "blush",
    "colorHex": "#D43C5B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "offerId": "of-essence-v-soft-touch-bouncy-blush-20-electric-peony-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-bouncy-blush-30-exotic-daisy",
    "brand": "essence",
    "name": "soft TOUCH BOUNCY BLUSH · 30 exotic daisy",
    "subcategory": "blush",
    "colorHex": "#F44E4C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "offerId": "of-essence-v-soft-touch-bouncy-blush-30-exotic-daisy-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-soft-touch-bouncy-blush-40-roses-in-berry",
    "brand": "essence",
    "name": "soft TOUCH BOUNCY BLUSH · 40 roses in berry",
    "subcategory": "blush",
    "colorHex": "#82272F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "offerId": "of-essence-v-soft-touch-bouncy-blush-40-roses-in-berry-official",
    "offerUrl": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-baby-got-blush-liquid-blush-10-pinkalicious",
    "brand": "essence",
    "name": "BABY GOT BLUSH Liquid Blush · 10 Pinkalicious",
    "subcategory": "blush",
    "colorHex": "#F3707B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "offerId": "of-essence-v-baby-got-blush-liquid-blush-10-pinkalicious-official",
    "offerUrl": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-baby-got-blush-liquid-blush-20-blushin-berry",
    "brand": "essence",
    "name": "BABY GOT BLUSH Liquid Blush · 20 Blushin Berry",
    "subcategory": "blush",
    "colorHex": "#AC4F4A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "offerId": "of-essence-v-baby-got-blush-liquid-blush-20-blushin-berry-official",
    "offerUrl": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-baby-got-blush-liquid-blush-30-dusty-rose",
    "brand": "essence",
    "name": "BABY GOT BLUSH Liquid Blush · 30 Dusty Rose",
    "subcategory": "blush",
    "colorHex": "#E98272",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "offerId": "of-essence-v-baby-got-blush-liquid-blush-30-dusty-rose-official",
    "offerUrl": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-baby-got-blush-liquid-blush-40-coral-crush",
    "brand": "essence",
    "name": "BABY GOT BLUSH Liquid Blush · 40 Coral Crush",
    "subcategory": "blush",
    "colorHex": "#FD856A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "offerId": "of-essence-v-baby-got-blush-liquid-blush-40-coral-crush-official",
    "offerUrl": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-fiery-red-09",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Fiery Red 09",
    "subcategory": "lip",
    "colorHex": "#D43642",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-fiery-red-09-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-silky-hazelnut-02",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Silky Hazelnut 02",
    "subcategory": "lip",
    "colorHex": "#914D45",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-silky-hazelnut-02-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-soft-beige-03",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Soft Beige 03",
    "subcategory": "lip",
    "colorHex": "#A95F58",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-soft-beige-03-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-pink-blush-05",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Pink Blush 05",
    "subcategory": "lip",
    "colorHex": "#A83B58",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-pink-blush-05-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-cool-mauve-06",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Cool Mauve 06",
    "subcategory": "lip",
    "colorHex": "#883F4F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-cool-mauve-06-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-classic-red-07",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Classic Red 07",
    "subcategory": "lip",
    "colorHex": "#A91230",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-classic-red-07-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-8h-matte-liquid-lipstick-dark-berry-08",
    "brand": "essence",
    "name": "8H Matte Liquid Lipstick · Dark Berry 08",
    "subcategory": "lip",
    "colorHex": "#7B2A38",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "offerId": "of-essence-v-8h-matte-liquid-lipstick-dark-berry-08-official",
    "offerUrl": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-01-deep-scroll",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 01 Deep Scroll",
    "subcategory": "lip",
    "colorHex": "#7A4436",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-01-deep-scroll-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-02-spice-filter",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 02 Spice Filter",
    "subcategory": "lip",
    "colorHex": "#8A524A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-02-spice-filter-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-03-hot-offline",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 03 Hot Offline",
    "subcategory": "lip",
    "colorHex": "#CB755D",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-03-hot-offline-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-04-main-feed",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 04 Main Feed",
    "subcategory": "lip",
    "colorHex": "#BF3140",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-04-main-feed-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-05-crush-hour",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 05 Crush Hour",
    "subcategory": "lip",
    "colorHex": "#8E4950",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-05-crush-hour-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-blur-souffle-matte-lip-cream-06-pillow-talking",
    "brand": "essence",
    "name": "BLUR soufflé matte lip cream · 06 Pillow Talking",
    "subcategory": "lip",
    "colorHex": "#C75A5F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "offerId": "of-essence-v-blur-souffle-matte-lip-cream-06-pillow-talking-official",
    "offerUrl": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-party-lip-oil-01-peach-perfect",
    "brand": "essence",
    "name": "JUICY BOMB PARTY lip oil · 01 Peach Perfect",
    "subcategory": "gloss",
    "colorHex": "#FBBABA",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "offerId": "of-essence-v-juicy-bomb-party-lip-oil-01-peach-perfect-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-party-lip-oil-02-watermelon-wonders",
    "brand": "essence",
    "name": "JUICY BOMB PARTY lip oil · 02 Watermelon Wonders",
    "subcategory": "gloss",
    "colorHex": "#F953A7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "offerId": "of-essence-v-juicy-bomb-party-lip-oil-02-watermelon-wonders-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-party-lip-oil-03-marvellous-mango",
    "brand": "essence",
    "name": "JUICY BOMB PARTY lip oil · 03 Marvellous Mango",
    "subcategory": "gloss",
    "colorHex": "#FB708B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "offerId": "of-essence-v-juicy-bomb-party-lip-oil-03-marvellous-mango-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-party-lip-oil-04-adorable-apple",
    "brand": "essence",
    "name": "JUICY BOMB PARTY lip oil · 04 Adorable Apple",
    "subcategory": "gloss",
    "colorHex": "#F5D678",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "offerId": "of-essence-v-juicy-bomb-party-lip-oil-04-adorable-apple-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-02-summer-punch",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 02 Summer Punch",
    "subcategory": "gloss",
    "colorHex": "#FFB2C7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-02-summer-punch-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-06-candy-shop",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 06 Candy Shop",
    "subcategory": "gloss",
    "colorHex": "#E1485C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-06-candy-shop-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-08-gold-dust",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 08 Gold Dust",
    "subcategory": "gloss",
    "colorHex": "#FCBA94",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-08-gold-dust-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-09-shadow-rose",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 09 Shadow Rose",
    "subcategory": "gloss",
    "colorHex": "#A04141",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-09-shadow-rose-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-102-sweet-dreams",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 102 Sweet Dreams",
    "subcategory": "gloss",
    "colorHex": "#EFB7C4",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-102-sweet-dreams-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-103-pretty-in-pink",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 103 Pretty in Pink",
    "subcategory": "gloss",
    "colorHex": "#F42972",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-103-pretty-in-pink-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-105-flower-blossom",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 105 Flower Blossom",
    "subcategory": "gloss",
    "colorHex": "#FEAEA3",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-105-flower-blossom-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-10-sparkling-purple",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 10 Sparkling Purple",
    "subcategory": "gloss",
    "colorHex": "#D59AD7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-10-sparkling-purple-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-11-power-of-nude",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 11 Power of nude",
    "subcategory": "gloss",
    "colorHex": "#D7947D",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-11-power-of-nude-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-13-glazed-berry",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 13 Glazed Berry",
    "subcategory": "gloss",
    "colorHex": "#B73E5B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-13-glazed-berry-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-extreme-shine-volume-lipgloss-14-biscuit-bliss",
    "brand": "essence",
    "name": "extreme shine volume lipgloss · 14 Biscuit Bliss",
    "subcategory": "gloss",
    "colorHex": "#754533",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "offerId": "of-essence-v-extreme-shine-volume-lipgloss-14-biscuit-bliss-official",
    "offerUrl": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-im-allergic-to-color-13",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · I'm Allergic To Color 13",
    "subcategory": "gloss",
    "colorHex": "#59584F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-im-allergic-to-color-13-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-witty-watermelon-102",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Witty Watermelon 102",
    "subcategory": "gloss",
    "colorHex": "#FF94C5",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-witty-watermelon-102-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-proud-papaya-103",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Proud Papaya 103",
    "subcategory": "gloss",
    "colorHex": "#FAACA7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-proud-papaya-103-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-poppin-pomegranate-104",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Poppin' Pomegranate 104",
    "subcategory": "gloss",
    "colorHex": "#D83A71",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-poppin-pomegranate-104-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-bouncy-bubblegum-105",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Bouncy Bubblegum 105",
    "subcategory": "gloss",
    "colorHex": "#CD81AF",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-bouncy-bubblegum-105-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-bee-mine-109",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Bee Mine 109",
    "subcategory": "gloss",
    "colorHex": "#FFBC67",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-bee-mine-109-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-crushed-berry-110",
    "brand": "essence",
    "name": "JUICY BOMB shiny lipgloss · Crushed Berry 110",
    "subcategory": "gloss",
    "colorHex": "#7A204C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "offerId": "of-essence-v-juicy-bomb-shiny-lipgloss-crushed-berry-110-official",
    "offerUrl": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-02-strawberry-whip",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 02 Strawberry Whip",
    "subcategory": "gloss",
    "colorHex": "#FBCED9",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-02-strawberry-whip-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-03-cream-of-the-crop",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 03 Cream Of The Crop",
    "subcategory": "gloss",
    "colorHex": "#C0625B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-03-cream-of-the-crop-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-04-berry-au-lait",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 04 Berry Au Lait",
    "subcategory": "gloss",
    "colorHex": "#BB636F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-04-berry-au-lait-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-05-latte-tude",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 05 Latte-tude",
    "subcategory": "gloss",
    "colorHex": "#894D42",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-05-latte-tude-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-06-cherry-on-top",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 06 Cherry on Top",
    "subcategory": "gloss",
    "colorHex": "#8C3844",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-06-cherry-on-top-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-07-oat-so-creamy",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 07 Oat So Creamy",
    "subcategory": "gloss",
    "colorHex": "#A25C49",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-07-oat-so-creamy-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "essence-v-milky-glazed-glossy-lip-balm-08-bubble-milk-tea",
    "brand": "essence",
    "name": "milky GLAZED glossy lip balm · 08 Bubble Milk Tea",
    "subcategory": "gloss",
    "colorHex": "#992C33",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "offerId": "of-essence-v-milky-glazed-glossy-lip-balm-08-bubble-milk-tea-official",
    "offerUrl": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-talented",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Talented",
    "subcategory": "lip",
    "colorHex": "#B6694D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-talented.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-talented-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-creative",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Creative",
    "subcategory": "lip",
    "colorHex": "#C17164",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-creative.png?v=1655839361&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-creative-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-fun",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Fun",
    "subcategory": "lip",
    "colorHex": "#B86250",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-fun.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-fun-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-wise",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Wise",
    "subcategory": "lip",
    "colorHex": "#834337",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-wise.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-wise-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-bold",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Bold",
    "subcategory": "lip",
    "colorHex": "#A0403D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-bold.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-bold-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-gifted",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Gifted",
    "subcategory": "lip",
    "colorHex": "#86413B",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-gifted.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-gifted-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-strong",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Strong",
    "subcategory": "lip",
    "colorHex": "#602F25",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-strong.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-strong-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-devoted",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Devoted",
    "subcategory": "lip",
    "colorHex": "#CE1D27",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-KW-MATTE-LIPSTICK-DEVOTED.png?v=1718157454&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-devoted-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-lively",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Lively",
    "subcategory": "lip",
    "colorHex": "#C35F60",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-lively.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-lively-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-worthy",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Worthy",
    "subcategory": "lip",
    "colorHex": "#B56C62",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-worthy.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-worthy-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-kind-words-matte-lipstick-humble",
    "brand": "Rare Beauty",
    "name": "Kind Words Matte Lipstick · Humble",
    "subcategory": "lip",
    "colorHex": "#BC6561",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-humble.png?v=1655839360&width=164",
    "offerId": "of-rare-v-kind-words-matte-lipstick-humble-official",
    "offerUrl": "https://www.rarebeauty.com/products/kind-words-matte-lipstick",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-ascend",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Ascend",
    "subcategory": "lip",
    "colorHex": "#D30B73",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-ascend.png?v=1613736896&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-ascend-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-brave",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Brave",
    "subcategory": "lip",
    "colorHex": "#B95A3D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-brave.png?v=1613736896&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-brave-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-courage",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Courage",
    "subcategory": "lip",
    "colorHex": "#B36C64",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-courage.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-courage-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-energize",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Energize",
    "subcategory": "lip",
    "colorHex": "#F16B8B",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-energize.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-energize-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-fearless",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Fearless",
    "subcategory": "lip",
    "colorHex": "#9D5451",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-fearless.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-fearless-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-inspire",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Inspire",
    "subcategory": "lip",
    "colorHex": "#CA1414",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-inspire.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-inspire-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-motivate",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Motivate",
    "subcategory": "lip",
    "colorHex": "#ED4D73",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-motivate.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-motivate-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-thrilling",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Thrilling",
    "subcategory": "lip",
    "colorHex": "#6E4437",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-thrilling.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-thrilling-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-daring",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Daring",
    "subcategory": "lip",
    "colorHex": "#AB6F89",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-daring.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-daring-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-heroic",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Heroic",
    "subcategory": "lip",
    "colorHex": "#AE104E",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-heroic.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-heroic-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  },
  {
    "id": "rare-v-lip-souffle-matte-lip-cream-transform",
    "brand": "Rare Beauty",
    "name": "Lip Soufflé Matte Lip Cream · Transform",
    "subcategory": "lip",
    "colorHex": "#840124",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-transform.png?v=1613736897&width=164",
    "offerId": "of-rare-v-lip-souffle-matte-lip-cream-transform-official",
    "offerUrl": "https://www.rarebeauty.com/products/lip-souffle-matte-lip-cream",
    "exactShade": false,
    "recordedOn": "2026-12-29"
  }
];

function toProduct(row: FinderRow): CatalogProduct {
  const offer: ProductOffer = {
    id: row.offerId,
    retailer: "official",
    url: row.offerUrl,
    reviewedDirect: true,
    exactShade: row.exactShade,
    affiliateReady: false,
    lastCheckedAt: row.recordedOn,
  };
  return {
    id: row.id,
    brand: row.brand,
    name: row.name,
    category: "makeup",
    subcategory: row.subcategory,
    description: "Brand digital swatch reference recorded on " + row.recordedOn + ". Screen color varies from real skin payoff.",
    colorHex: row.colorHex,
    tags: [
      "brand-digital-swatch",
      "shade-source:" + row.source,
      "shade-recorded-on:" + row.recordedOn,
      "digital-sample-method:" + (row.method === "sampled-official-swatch-image" ? "center34-opaque-rgb-median" : "official-css-swatch"),
      "shade-finder-expansion",
    ],
    offers: [offer],
  };
}

export const verifiedFinderProducts: CatalogProduct[] = ROWS.map(toProduct);

export const VERIFIED_FINDER_REFS: Readonly<Record<string, {
  id: string;
  brand: string;
  family: string;
  shade: string;
  hex: string;
  method: "official-css-swatch" | "sampled-official-swatch-image";
  source: string;
  recordedOn: typeof VERIFIED_FINDER_RECORDED_ON;
  sample?: {
    width: number;
    height: number;
    centralPixels: number;
    opaqueFraction: number;
    medianAbsoluteDeviation: readonly [number, number, number];
    downloadBytes: number;
  };
}>> = {
  "elf-v-o-face-satin-lipstick-pleased": {
    "id": "elf-v-o-face-satin-lipstick-pleased",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Pleased",
    "hex": "#C37583",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-standing-ovation": {
    "id": "elf-v-o-face-satin-lipstick-standing-ovation",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Standing Ovation",
    "hex": "#A65E4F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-feeling-myself": {
    "id": "elf-v-o-face-satin-lipstick-feeling-myself",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Feeling Myself",
    "hex": "#DC9788",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-me-myself-and-i": {
    "id": "elf-v-o-face-satin-lipstick-me-myself-and-i",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Me, Myself and I",
    "hex": "#833B2C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-dirty-talk": {
    "id": "elf-v-o-face-satin-lipstick-dirty-talk",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Dirty Talk",
    "hex": "#CC7F79",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-drive": {
    "id": "elf-v-o-face-satin-lipstick-drive",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Drive",
    "hex": "#8B5436",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-effortless": {
    "id": "elf-v-o-face-satin-lipstick-effortless",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Effortless",
    "hex": "#985A65",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-smolder": {
    "id": "elf-v-o-face-satin-lipstick-smolder",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Smolder",
    "hex": "#6D2A3B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-no-regrets": {
    "id": "elf-v-o-face-satin-lipstick-no-regrets",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "No Regrets",
    "hex": "#923837",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-vocal": {
    "id": "elf-v-o-face-satin-lipstick-vocal",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Vocal",
    "hex": "#AF5240",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-shameless": {
    "id": "elf-v-o-face-satin-lipstick-shameless",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Shameless",
    "hex": "#85474C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-do-not-disturb": {
    "id": "elf-v-o-face-satin-lipstick-do-not-disturb",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Do Not Disturb",
    "hex": "#6F2B20",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-no-doubt": {
    "id": "elf-v-o-face-satin-lipstick-no-doubt",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "No Doubt",
    "hex": "#BF8B76",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-limitless": {
    "id": "elf-v-o-face-satin-lipstick-limitless",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Limitless",
    "hex": "#AC6B55",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-untamed": {
    "id": "elf-v-o-face-satin-lipstick-untamed",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Untamed",
    "hex": "#7B2F49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-own-it": {
    "id": "elf-v-o-face-satin-lipstick-own-it",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Own It",
    "hex": "#6D160D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-spicy": {
    "id": "elf-v-o-face-satin-lipstick-spicy",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Spicy",
    "hex": "#97423D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-loud-af": {
    "id": "elf-v-o-face-satin-lipstick-loud-af",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Loud AF",
    "hex": "#B0264A",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-o-face-satin-lipstick-hustle": {
    "id": "elf-v-o-face-satin-lipstick-hustle",
    "brand": "e.l.f.",
    "family": "O Face Satin Lipstick",
    "shade": "Hustle",
    "hex": "#D6A383",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/o-face-satin-lipstick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-basic-beige": {
    "id": "elf-v-glossy-lip-stain-basic-beige",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Basic Beige",
    "hex": "#6E3738",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-berry-queen": {
    "id": "elf-v-glossy-lip-stain-berry-queen",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Berry Queen",
    "hex": "#4F0E39",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-cinnamon-dreamz": {
    "id": "elf-v-glossy-lip-stain-cinnamon-dreamz",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Cinnamon Dreamz",
    "hex": "#412D22",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-coral-cutie": {
    "id": "elf-v-glossy-lip-stain-coral-cutie",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Coral Cutie",
    "hex": "#C42F0F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-fiery-red": {
    "id": "elf-v-glossy-lip-stain-fiery-red",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Fiery Red",
    "hex": "#8A0021",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-fuchsia-fantasy": {
    "id": "elf-v-glossy-lip-stain-fuchsia-fantasy",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Fuchsia Fantasy",
    "hex": "#C82133",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-pinkies-up": {
    "id": "elf-v-glossy-lip-stain-pinkies-up",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Pinkies Up",
    "hex": "#9A584C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-polished-peach": {
    "id": "elf-v-glossy-lip-stain-polished-peach",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Polished Peach",
    "hex": "#DD3849",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-power-mauves": {
    "id": "elf-v-glossy-lip-stain-power-mauves",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Power Mauves",
    "hex": "#742D31",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-rose-rizzin": {
    "id": "elf-v-glossy-lip-stain-rose-rizzin",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Rose Rizzin'",
    "hex": "#924744",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glossy-lip-stain-spicy-sienna": {
    "id": "elf-v-glossy-lip-stain-spicy-sienna",
    "brand": "e.l.f.",
    "family": "Glossy Lip Stain",
    "shade": "Spicy Sienna",
    "hex": "#570416",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glossy-lip-stain",
    "recordedOn": "2026-12-29"
  },
  "elf-v-lip-lacquer-wild-rose": {
    "id": "elf-v-lip-lacquer-wild-rose",
    "brand": "e.l.f.",
    "family": "Lip Lacquer",
    "shade": "Wild Rose",
    "hex": "#E16B69",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "recordedOn": "2026-12-29"
  },
  "elf-v-lip-lacquer-moody": {
    "id": "elf-v-lip-lacquer-moody",
    "brand": "e.l.f.",
    "family": "Lip Lacquer",
    "shade": "Moody",
    "hex": "#AD3F30",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "recordedOn": "2026-12-29"
  },
  "elf-v-lip-lacquer-cherry-bomb": {
    "id": "elf-v-lip-lacquer-cherry-bomb",
    "brand": "e.l.f.",
    "family": "Lip Lacquer",
    "shade": "Cherry Bomb",
    "hex": "#AE1B25",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "recordedOn": "2026-12-29"
  },
  "elf-v-lip-lacquer-whisper-pink": {
    "id": "elf-v-lip-lacquer-whisper-pink",
    "brand": "e.l.f.",
    "family": "Lip Lacquer",
    "shade": "Whisper Pink",
    "hex": "#E1998B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "recordedOn": "2026-12-29"
  },
  "elf-v-lip-lacquer-black-cherry": {
    "id": "elf-v-lip-lacquer-black-cherry",
    "brand": "e.l.f.",
    "family": "Lip Lacquer",
    "shade": "Black Cherry",
    "hex": "#9D5056",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/lip-lacquer",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-apricot-feelings": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-apricot-feelings",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Apricot Feelings",
    "hex": "#DB9D86",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-burst-bubble": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-burst-bubble",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Burst Bubble",
    "hex": "#E6647E",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-dreamsicle": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-dreamsicle",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Dreamsicle",
    "hex": "#F46B49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-espresso-tonic": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-espresso-tonic",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Espresso Tonic",
    "hex": "#654747",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-major-mauve": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-major-mauve",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Major Mauve",
    "hex": "#9F5852",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-papayarazzi": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-papayarazzi",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Papayarazzi",
    "hex": "#E77B7B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-piggy-bank": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-piggy-bank",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Piggy Bank",
    "hex": "#E9B8B3",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-plumping-lip-oil-ultraviolet": {
    "id": "elf-v-glow-reviver-plumping-lip-oil-ultraviolet",
    "brand": "e.l.f.",
    "family": "Glow Reviver Plumping Lip Oil",
    "shade": "Ultraviolet",
    "hex": "#CF6C8B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-plumping-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-pink-me-energy": {
    "id": "elf-v-glow-reviver-lip-oil-stick-pink-me-energy",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Pink-Me Energy",
    "hex": "#F19997",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-cara-melt": {
    "id": "elf-v-glow-reviver-lip-oil-stick-cara-melt",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Cara-melt",
    "hex": "#C28C66",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-loveslick": {
    "id": "elf-v-glow-reviver-lip-oil-stick-loveslick",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Loveslick",
    "hex": "#D47174",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-rose-latte": {
    "id": "elf-v-glow-reviver-lip-oil-stick-rose-latte",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Rose Latte",
    "hex": "#C57B78",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-mauve-mentality": {
    "id": "elf-v-glow-reviver-lip-oil-stick-mauve-mentality",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Mauve Mentality",
    "hex": "#B9746D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-trufflemaker": {
    "id": "elf-v-glow-reviver-lip-oil-stick-trufflemaker",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Trufflemaker",
    "hex": "#9A5630",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-cherry-on-top": {
    "id": "elf-v-glow-reviver-lip-oil-stick-cherry-on-top",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Cherry On Top",
    "hex": "#F61F1F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-jam-packed": {
    "id": "elf-v-glow-reviver-lip-oil-stick-jam-packed",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Jam Packed",
    "hex": "#B1605D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-vine-shine": {
    "id": "elf-v-glow-reviver-lip-oil-stick-vine-shine",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Vine & Shine",
    "hex": "#B25F6F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-tanger-sheen": {
    "id": "elf-v-glow-reviver-lip-oil-stick-tanger-sheen",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Tanger-sheen",
    "hex": "#F6855B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-passenger-princess": {
    "id": "elf-v-glow-reviver-lip-oil-stick-passenger-princess",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Passenger Princess",
    "hex": "#F8A6B3",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-vanilla-vice": {
    "id": "elf-v-glow-reviver-lip-oil-stick-vanilla-vice",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Vanilla Vice",
    "hex": "#A76965",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-disco-flamingo": {
    "id": "elf-v-glow-reviver-lip-oil-stick-disco-flamingo",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Disco Flamingo",
    "hex": "#E28BA5",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-glow-reviver-lip-oil-stick-plumstruck": {
    "id": "elf-v-glow-reviver-lip-oil-stick-plumstruck",
    "brand": "e.l.f.",
    "family": "Glow Reviver Lip Oil Stick",
    "shade": "Plumstruck",
    "hex": "#814857",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-bermuda": {
    "id": "elf-v-luminous-putty-blush-bermuda",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "Bermuda",
    "hex": "#B66F73",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-belize": {
    "id": "elf-v-luminous-putty-blush-belize",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "Belize",
    "hex": "#AF655C",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-isla-del-sol": {
    "id": "elf-v-luminous-putty-blush-isla-del-sol",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "Isla del Sol",
    "hex": "#D76E59",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-barbados": {
    "id": "elf-v-luminous-putty-blush-barbados",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "Barbados",
    "hex": "#945745",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-maui": {
    "id": "elf-v-luminous-putty-blush-maui",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "Maui",
    "hex": "#C49082",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-luminous-putty-blush-st-barts": {
    "id": "elf-v-luminous-putty-blush-st-barts",
    "brand": "e.l.f.",
    "family": "Luminous Putty Blush",
    "shade": "St. Barts",
    "hex": "#A04B50",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/luminous-putty-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-ruby-or-not": {
    "id": "elf-v-camo-liquid-blush-ruby-or-not",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Ruby or Not",
    "hex": "#CF1235",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-berry-well": {
    "id": "elf-v-camo-liquid-blush-berry-well",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Berry Well",
    "hex": "#8A1327",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-bronze-bombshell": {
    "id": "elf-v-camo-liquid-blush-bronze-bombshell",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Bronze Bombshell",
    "hex": "#82382B",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-copper-etiquette": {
    "id": "elf-v-camo-liquid-blush-copper-etiquette",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Copper Etiquette",
    "hex": "#C95A49",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-coral-crush": {
    "id": "elf-v-camo-liquid-blush-coral-crush",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Coral Crush",
    "hex": "#EA5E4F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-gorg-orange": {
    "id": "elf-v-camo-liquid-blush-gorg-orange",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Gorg Orange",
    "hex": "#D4301F",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-pink-poppin": {
    "id": "elf-v-camo-liquid-blush-pink-poppin",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Pink Poppin'",
    "hex": "#DA769A",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "elf-v-camo-liquid-blush-malibu-thing": {
    "id": "elf-v-camo-liquid-blush-malibu-thing",
    "brand": "e.l.f.",
    "family": "Camo Liquid Blush",
    "shade": "Malibu Thing",
    "hex": "#E46F6D",
    "method": "official-css-swatch",
    "source": "https://www.elfcosmetics.com/products/camo-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-bespoke": {
    "id": "merit-v-signature-lip-bespoke",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Bespoke",
    "hex": "#6B423C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-tiger": {
    "id": "merit-v-signature-lip-tiger",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Tiger",
    "hex": "#98321A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-baby": {
    "id": "merit-v-signature-lip-baby",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Baby",
    "hex": "#D98880",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-millennial": {
    "id": "merit-v-signature-lip-millennial",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Millennial",
    "hex": "#E9989E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-lavenue": {
    "id": "merit-v-signature-lip-lavenue",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "L'Avenue",
    "hex": "#A7413E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-1990": {
    "id": "merit-v-signature-lip-1990",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "1990",
    "hex": "#834D3B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-ginger": {
    "id": "merit-v-signature-lip-ginger",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Ginger",
    "hex": "#AF5346",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-power": {
    "id": "merit-v-signature-lip-power",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Power",
    "hex": "#A11633",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-vermillion": {
    "id": "merit-v-signature-lip-vermillion",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Vermillion",
    "hex": "#B20317",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-sunday": {
    "id": "merit-v-signature-lip-sunday",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Sunday",
    "hex": "#BF3F4E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-antibes": {
    "id": "merit-v-signature-lip-antibes",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Antibes",
    "hex": "#914334",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-classic": {
    "id": "merit-v-signature-lip-classic",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Classic",
    "hex": "#AA5249",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-maison": {
    "id": "merit-v-signature-lip-maison",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Maison",
    "hex": "#913E43",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-equestrian": {
    "id": "merit-v-signature-lip-equestrian",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Equestrian",
    "hex": "#7B3128",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-court": {
    "id": "merit-v-signature-lip-court",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Court",
    "hex": "#A72328",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-slip": {
    "id": "merit-v-signature-lip-slip",
    "brand": "MERIT",
    "family": "Signature Lipstick",
    "shade": "Slip",
    "hex": "#BB7E6A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-bespoke": {
    "id": "merit-v-signature-lip-blush-bespoke",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Bespoke",
    "hex": "#6B423C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-vendome": {
    "id": "merit-v-signature-lip-blush-vendome",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Vendôme",
    "hex": "#AB5E4C",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-andie": {
    "id": "merit-v-signature-lip-blush-andie",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Andie",
    "hex": "#D07177",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-archival": {
    "id": "merit-v-signature-lip-blush-archival",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Archival",
    "hex": "#A14F5B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-kitten-heel": {
    "id": "merit-v-signature-lip-blush-kitten-heel",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Kitten Heel",
    "hex": "#D0473F",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-framboise": {
    "id": "merit-v-signature-lip-blush-framboise",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Framboise",
    "hex": "#A93647",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-september": {
    "id": "merit-v-signature-lip-blush-september",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "September",
    "hex": "#9F2B2B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-signature-lip-blush-gamay": {
    "id": "merit-v-signature-lip-blush-gamay",
    "brand": "MERIT",
    "family": "Signature Lip Blush",
    "shade": "Gamay",
    "hex": "#9D3B3A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/signature-lip-blush",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-marrakech": {
    "id": "merit-v-shade-slick-marrakech",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Marrakech",
    "hex": "#C55D3E",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-pink-beet": {
    "id": "merit-v-shade-slick-pink-beet",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Pink Beet",
    "hex": "#CA5158",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-rossetti": {
    "id": "merit-v-shade-slick-rossetti",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Rossetti",
    "hex": "#D86C7B",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-sangria": {
    "id": "merit-v-shade-slick-sangria",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Sangria",
    "hex": "#762729",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-pointelle": {
    "id": "merit-v-shade-slick-pointelle",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Pointelle",
    "hex": "#DB7C81",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-twin-set": {
    "id": "merit-v-shade-slick-twin-set",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Twin Set",
    "hex": "#8E4145",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-sable": {
    "id": "merit-v-shade-slick-sable",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Sable",
    "hex": "#AC705A",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "merit-v-shade-slick-tabby": {
    "id": "merit-v-shade-slick-tabby",
    "brand": "MERIT",
    "family": "Shade Slick Tinted Lip Oil",
    "shade": "Tabby",
    "hex": "#502D29",
    "method": "official-css-swatch",
    "source": "https://www.meritbeauty.com/products/shade-slick",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-01": {
    "id": "glossier-cloud-shade-01",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Puff",
    "hex": "#F09491",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-05": {
    "id": "glossier-cloud-shade-05",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Storm",
    "hex": "#8D3F2B",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-10": {
    "id": "glossier-cloud-shade-10",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Wisp",
    "hex": "#D173A6",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-07": {
    "id": "glossier-cloud-shade-07",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Dawn",
    "hex": "#E04F39",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-08": {
    "id": "glossier-cloud-shade-08",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Spark",
    "hex": "#C10016",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-04": {
    "id": "glossier-cloud-shade-04",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Haze",
    "hex": "#910048",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-06": {
    "id": "glossier-cloud-shade-06",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Eve",
    "hex": "#6F2C3F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-dune": {
    "id": "glossier-v-cloud-paint-dune",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Dune",
    "hex": "#9A6A4F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-03": {
    "id": "glossier-cloud-shade-03",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Dusk",
    "hex": "#C07D59",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-02": {
    "id": "glossier-cloud-shade-02",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Beam",
    "hex": "#E3785E",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-cloud-shade-09": {
    "id": "glossier-cloud-shade-09",
    "brand": "Glossier",
    "family": "Cloud Paint Cheek Color",
    "shade": "Soar",
    "hex": "#EF426F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-float": {
    "id": "glossier-v-cloud-paint-plush-blush-float",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Float",
    "hex": "#B04A5A",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-storm": {
    "id": "glossier-v-cloud-paint-plush-blush-storm",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Storm",
    "hex": "#8D3F2B",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-bloom": {
    "id": "glossier-v-cloud-paint-plush-blush-bloom",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Bloom",
    "hex": "#F57EB6",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-puff": {
    "id": "glossier-v-cloud-paint-plush-blush-puff",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Puff",
    "hex": "#F09491",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-beam": {
    "id": "glossier-v-cloud-paint-plush-blush-beam",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Beam",
    "hex": "#E3785E",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-soar": {
    "id": "glossier-v-cloud-paint-plush-blush-soar",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Soar",
    "hex": "#EF426F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-billow": {
    "id": "glossier-v-cloud-paint-plush-blush-billow",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Billow",
    "hex": "#DD9CDF",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-gale": {
    "id": "glossier-v-cloud-paint-plush-blush-gale",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Gale",
    "hex": "#B46A55",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-burst": {
    "id": "glossier-v-cloud-paint-plush-blush-burst",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Burst",
    "hex": "#C8102E",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-cloud-paint-plush-blush-plume": {
    "id": "glossier-v-cloud-paint-plush-blush-plume",
    "brand": "Glossier",
    "family": "Cloud Paint Plush Blush",
    "shade": "Plume",
    "hex": "#8E2C48",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/cloud-paint-plush-blush",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-lucite": {
    "id": "glossier-v-ultralip-lucite",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Lucite",
    "hex": "#EBBBB9",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-pony": {
    "id": "glossier-v-ultralip-pony",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Pony",
    "hex": "#9C6169",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-cranberry": {
    "id": "glossier-v-ultralip-cranberry",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Cranberry",
    "hex": "#912F46",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-cachet": {
    "id": "glossier-v-ultralip-cachet",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Cachet",
    "hex": "#804F46",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-portrait": {
    "id": "glossier-v-ultralip-portrait",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Portrait",
    "hex": "#DD8384",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-ember": {
    "id": "glossier-v-ultralip-ember",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Ember",
    "hex": "#481416",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-villa": {
    "id": "glossier-v-ultralip-villa",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Villa",
    "hex": "#9C564D",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-crest": {
    "id": "glossier-v-ultralip-crest",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Crest",
    "hex": "#643335",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-ultralip-flute": {
    "id": "glossier-v-ultralip-flute",
    "brand": "Glossier",
    "family": "Ultralip",
    "shade": "Flute",
    "hex": "#BA0C2F",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/ultralip",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-cake": {
    "id": "glossier-v-generation-g-cake",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Cake",
    "hex": "#EA9A75",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-like": {
    "id": "glossier-v-generation-g-like",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Like",
    "hex": "#D28BA8",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-zip": {
    "id": "glossier-v-generation-g-zip",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Zip",
    "hex": "#E04E45",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-leo": {
    "id": "glossier-v-generation-g-leo",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Leo",
    "hex": "#9E5C45",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-jam": {
    "id": "glossier-v-generation-g-jam",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Jam",
    "hex": "#913469",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-crush": {
    "id": "glossier-v-generation-g-crush",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Crush",
    "hex": "#CD4464",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-generation-g-punch": {
    "id": "glossier-v-generation-g-punch",
    "brand": "Glossier",
    "family": "Generation G",
    "shade": "Punch",
    "hex": "#A82239",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/generation-g",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-lip-gloss-pink": {
    "id": "glossier-v-lip-gloss-pink",
    "brand": "Glossier",
    "family": "Lip Gloss",
    "shade": "Pink",
    "hex": "#E48F93",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-lip-gloss-bronze": {
    "id": "glossier-v-lip-gloss-bronze",
    "brand": "Glossier",
    "family": "Lip Gloss",
    "shade": "Bronze",
    "hex": "#99552B",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-lip-gloss-red": {
    "id": "glossier-v-lip-gloss-red",
    "brand": "Glossier",
    "family": "Lip Gloss",
    "shade": "Red",
    "hex": "#DE2A55",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "recordedOn": "2026-12-29"
  },
  "glossier-v-lip-gloss-brown": {
    "id": "glossier-v-lip-gloss-brown",
    "brand": "Glossier",
    "family": "Lip Gloss",
    "shade": "Brown",
    "hex": "#5B3427",
    "method": "official-css-swatch",
    "source": "https://www.glossier.com/products/lip-gloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-water-dew-serum-blush-10-pinky-bloom": {
    "id": "essence-v-water-dew-serum-blush-10-pinky-bloom",
    "brand": "essence",
    "family": "water DEW SERUM BLUSH",
    "shade": "10 Pinky Bloom",
    "hex": "#FF8D9A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-water-dew-serum-blush-20-juicy-melon": {
    "id": "essence-v-water-dew-serum-blush-20-juicy-melon",
    "brand": "essence",
    "family": "water DEW SERUM BLUSH",
    "shade": "20 Juicy Melon",
    "hex": "#FF3C4A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-water-dew-serum-blush-30-rose-mood": {
    "id": "essence-v-water-dew-serum-blush-30-rose-mood",
    "brand": "essence",
    "family": "water DEW SERUM BLUSH",
    "shade": "30 Rose Mood",
    "hex": "#9C463A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-water-dew-serum-blush-40-milky-berry": {
    "id": "essence-v-water-dew-serum-blush-40-milky-berry",
    "brand": "essence",
    "family": "water DEW SERUM BLUSH",
    "shade": "40 Milky Berry",
    "hex": "#9D4441",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-water-dew-serum-blush-50-toasty-flush": {
    "id": "essence-v-water-dew-serum-blush-50-toasty-flush",
    "brand": "essence",
    "family": "water DEW SERUM BLUSH",
    "shade": "50 Toasty Flush",
    "hex": "#7F4438",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/water-dew-serum-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-mousse-blush-10-cozy-clay": {
    "id": "essence-v-soft-touch-mousse-blush-10-cozy-clay",
    "brand": "essence",
    "family": "soft touch mousse blush",
    "shade": "10 Cozy Clay",
    "hex": "#DB835C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-mousse-blush-20-rustic-rouge": {
    "id": "essence-v-soft-touch-mousse-blush-20-rustic-rouge",
    "brand": "essence",
    "family": "soft touch mousse blush",
    "shade": "20 Rustic Rouge",
    "hex": "#9D4E38",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-mousse-blush-30-coral-crush": {
    "id": "essence-v-soft-touch-mousse-blush-30-coral-crush",
    "brand": "essence",
    "family": "soft touch mousse blush",
    "shade": "30 Coral Crush",
    "hex": "#E2624C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-mousse-blush-40-blushing-berry": {
    "id": "essence-v-soft-touch-mousse-blush-40-blushing-berry",
    "brand": "essence",
    "family": "soft touch mousse blush",
    "shade": "40 Blushing Berry",
    "hex": "#C54944",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-mousse-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-bouncy-blush-10-antique-bloom": {
    "id": "essence-v-soft-touch-bouncy-blush-10-antique-bloom",
    "brand": "essence",
    "family": "soft TOUCH BOUNCY BLUSH",
    "shade": "10 antique bloom",
    "hex": "#FC6964",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-bouncy-blush-20-electric-peony": {
    "id": "essence-v-soft-touch-bouncy-blush-20-electric-peony",
    "brand": "essence",
    "family": "soft TOUCH BOUNCY BLUSH",
    "shade": "20 electric peony",
    "hex": "#D43C5B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-bouncy-blush-30-exotic-daisy": {
    "id": "essence-v-soft-touch-bouncy-blush-30-exotic-daisy",
    "brand": "essence",
    "family": "soft TOUCH BOUNCY BLUSH",
    "shade": "30 exotic daisy",
    "hex": "#F44E4C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-soft-touch-bouncy-blush-40-roses-in-berry": {
    "id": "essence-v-soft-touch-bouncy-blush-40-roses-in-berry",
    "brand": "essence",
    "family": "soft TOUCH BOUNCY BLUSH",
    "shade": "40 roses in berry",
    "hex": "#82272F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/soft-touch-bouncy-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-baby-got-blush-liquid-blush-10-pinkalicious": {
    "id": "essence-v-baby-got-blush-liquid-blush-10-pinkalicious",
    "brand": "essence",
    "family": "BABY GOT BLUSH Liquid Blush",
    "shade": "10 Pinkalicious",
    "hex": "#F3707B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-baby-got-blush-liquid-blush-20-blushin-berry": {
    "id": "essence-v-baby-got-blush-liquid-blush-20-blushin-berry",
    "brand": "essence",
    "family": "BABY GOT BLUSH Liquid Blush",
    "shade": "20 Blushin Berry",
    "hex": "#AC4F4A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-baby-got-blush-liquid-blush-30-dusty-rose": {
    "id": "essence-v-baby-got-blush-liquid-blush-30-dusty-rose",
    "brand": "essence",
    "family": "BABY GOT BLUSH Liquid Blush",
    "shade": "30 Dusty Rose",
    "hex": "#E98272",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-baby-got-blush-liquid-blush-40-coral-crush": {
    "id": "essence-v-baby-got-blush-liquid-blush-40-coral-crush",
    "brand": "essence",
    "family": "BABY GOT BLUSH Liquid Blush",
    "shade": "40 Coral Crush",
    "hex": "#FD856A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/baby-got-blush-liquid-blush",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-fiery-red-09": {
    "id": "essence-v-8h-matte-liquid-lipstick-fiery-red-09",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Fiery Red 09",
    "hex": "#D43642",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-silky-hazelnut-02": {
    "id": "essence-v-8h-matte-liquid-lipstick-silky-hazelnut-02",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Silky Hazelnut 02",
    "hex": "#914D45",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-soft-beige-03": {
    "id": "essence-v-8h-matte-liquid-lipstick-soft-beige-03",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Soft Beige 03",
    "hex": "#A95F58",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-pink-blush-05": {
    "id": "essence-v-8h-matte-liquid-lipstick-pink-blush-05",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Pink Blush 05",
    "hex": "#A83B58",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-cool-mauve-06": {
    "id": "essence-v-8h-matte-liquid-lipstick-cool-mauve-06",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Cool Mauve 06",
    "hex": "#883F4F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-classic-red-07": {
    "id": "essence-v-8h-matte-liquid-lipstick-classic-red-07",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Classic Red 07",
    "hex": "#A91230",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-8h-matte-liquid-lipstick-dark-berry-08": {
    "id": "essence-v-8h-matte-liquid-lipstick-dark-berry-08",
    "brand": "essence",
    "family": "8H Matte Liquid Lipstick",
    "shade": "Dark Berry 08",
    "hex": "#7B2A38",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/8h-matte-liquid-lipstick",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-01-deep-scroll": {
    "id": "essence-v-blur-souffle-matte-lip-cream-01-deep-scroll",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "01 Deep Scroll",
    "hex": "#7A4436",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-02-spice-filter": {
    "id": "essence-v-blur-souffle-matte-lip-cream-02-spice-filter",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "02 Spice Filter",
    "hex": "#8A524A",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-03-hot-offline": {
    "id": "essence-v-blur-souffle-matte-lip-cream-03-hot-offline",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "03 Hot Offline",
    "hex": "#CB755D",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-04-main-feed": {
    "id": "essence-v-blur-souffle-matte-lip-cream-04-main-feed",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "04 Main Feed",
    "hex": "#BF3140",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-05-crush-hour": {
    "id": "essence-v-blur-souffle-matte-lip-cream-05-crush-hour",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "05 Crush Hour",
    "hex": "#8E4950",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-blur-souffle-matte-lip-cream-06-pillow-talking": {
    "id": "essence-v-blur-souffle-matte-lip-cream-06-pillow-talking",
    "brand": "essence",
    "family": "BLUR soufflé matte lip cream",
    "shade": "06 Pillow Talking",
    "hex": "#C75A5F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/blur-souffle-matte-lip-cream",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-party-lip-oil-01-peach-perfect": {
    "id": "essence-v-juicy-bomb-party-lip-oil-01-peach-perfect",
    "brand": "essence",
    "family": "JUICY BOMB PARTY lip oil",
    "shade": "01 Peach Perfect",
    "hex": "#FBBABA",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-party-lip-oil-02-watermelon-wonders": {
    "id": "essence-v-juicy-bomb-party-lip-oil-02-watermelon-wonders",
    "brand": "essence",
    "family": "JUICY BOMB PARTY lip oil",
    "shade": "02 Watermelon Wonders",
    "hex": "#F953A7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-party-lip-oil-03-marvellous-mango": {
    "id": "essence-v-juicy-bomb-party-lip-oil-03-marvellous-mango",
    "brand": "essence",
    "family": "JUICY BOMB PARTY lip oil",
    "shade": "03 Marvellous Mango",
    "hex": "#FB708B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-party-lip-oil-04-adorable-apple": {
    "id": "essence-v-juicy-bomb-party-lip-oil-04-adorable-apple",
    "brand": "essence",
    "family": "JUICY BOMB PARTY lip oil",
    "shade": "04 Adorable Apple",
    "hex": "#F5D678",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-party-lip-oil",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-02-summer-punch": {
    "id": "essence-v-extreme-shine-volume-lipgloss-02-summer-punch",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "02 Summer Punch",
    "hex": "#FFB2C7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-06-candy-shop": {
    "id": "essence-v-extreme-shine-volume-lipgloss-06-candy-shop",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "06 Candy Shop",
    "hex": "#E1485C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-08-gold-dust": {
    "id": "essence-v-extreme-shine-volume-lipgloss-08-gold-dust",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "08 Gold Dust",
    "hex": "#FCBA94",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-09-shadow-rose": {
    "id": "essence-v-extreme-shine-volume-lipgloss-09-shadow-rose",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "09 Shadow Rose",
    "hex": "#A04141",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-102-sweet-dreams": {
    "id": "essence-v-extreme-shine-volume-lipgloss-102-sweet-dreams",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "102 Sweet Dreams",
    "hex": "#EFB7C4",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-103-pretty-in-pink": {
    "id": "essence-v-extreme-shine-volume-lipgloss-103-pretty-in-pink",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "103 Pretty in Pink",
    "hex": "#F42972",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-105-flower-blossom": {
    "id": "essence-v-extreme-shine-volume-lipgloss-105-flower-blossom",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "105 Flower Blossom",
    "hex": "#FEAEA3",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-10-sparkling-purple": {
    "id": "essence-v-extreme-shine-volume-lipgloss-10-sparkling-purple",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "10 Sparkling Purple",
    "hex": "#D59AD7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-11-power-of-nude": {
    "id": "essence-v-extreme-shine-volume-lipgloss-11-power-of-nude",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "11 Power of nude",
    "hex": "#D7947D",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-13-glazed-berry": {
    "id": "essence-v-extreme-shine-volume-lipgloss-13-glazed-berry",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "13 Glazed Berry",
    "hex": "#B73E5B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-extreme-shine-volume-lipgloss-14-biscuit-bliss": {
    "id": "essence-v-extreme-shine-volume-lipgloss-14-biscuit-bliss",
    "brand": "essence",
    "family": "extreme shine volume lipgloss",
    "shade": "14 Biscuit Bliss",
    "hex": "#754533",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/extreme-shine-volume-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-im-allergic-to-color-13": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-im-allergic-to-color-13",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "I'm Allergic To Color 13",
    "hex": "#59584F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-witty-watermelon-102": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-witty-watermelon-102",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Witty Watermelon 102",
    "hex": "#FF94C5",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-proud-papaya-103": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-proud-papaya-103",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Proud Papaya 103",
    "hex": "#FAACA7",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-poppin-pomegranate-104": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-poppin-pomegranate-104",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Poppin' Pomegranate 104",
    "hex": "#D83A71",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-bouncy-bubblegum-105": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-bouncy-bubblegum-105",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Bouncy Bubblegum 105",
    "hex": "#CD81AF",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-bee-mine-109": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-bee-mine-109",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Bee Mine 109",
    "hex": "#FFBC67",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-juicy-bomb-shiny-lipgloss-crushed-berry-110": {
    "id": "essence-v-juicy-bomb-shiny-lipgloss-crushed-berry-110",
    "brand": "essence",
    "family": "JUICY BOMB shiny lipgloss",
    "shade": "Crushed Berry 110",
    "hex": "#7A204C",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/juicy-bomb-shiny-lipgloss",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-02-strawberry-whip": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-02-strawberry-whip",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "02 Strawberry Whip",
    "hex": "#FBCED9",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-03-cream-of-the-crop": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-03-cream-of-the-crop",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "03 Cream Of The Crop",
    "hex": "#C0625B",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-04-berry-au-lait": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-04-berry-au-lait",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "04 Berry Au Lait",
    "hex": "#BB636F",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-05-latte-tude": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-05-latte-tude",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "05 Latte-tude",
    "hex": "#894D42",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-06-cherry-on-top": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-06-cherry-on-top",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "06 Cherry on Top",
    "hex": "#8C3844",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-07-oat-so-creamy": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-07-oat-so-creamy",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "07 Oat So Creamy",
    "hex": "#A25C49",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "essence-v-milky-glazed-glossy-lip-balm-08-bubble-milk-tea": {
    "id": "essence-v-milky-glazed-glossy-lip-balm-08-bubble-milk-tea",
    "brand": "essence",
    "family": "milky GLAZED glossy lip balm",
    "shade": "08 Bubble Milk Tea",
    "hex": "#992C33",
    "method": "official-css-swatch",
    "source": "https://essencemakeup.com/products/milky-glazed-glossy-lip-balm",
    "recordedOn": "2026-12-29"
  },
  "rare-v-kind-words-matte-lipstick-talented": {
    "id": "rare-v-kind-words-matte-lipstick-talented",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Talented",
    "hex": "#B6694D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-talented.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        4,
        4,
        4
      ],
      "downloadBytes": 24147
    }
  },
  "rare-v-kind-words-matte-lipstick-creative": {
    "id": "rare-v-kind-words-matte-lipstick-creative",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Creative",
    "hex": "#C17164",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-creative.png?v=1655839361&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        4,
        4
      ],
      "downloadBytes": 23890
    }
  },
  "rare-v-kind-words-matte-lipstick-fun": {
    "id": "rare-v-kind-words-matte-lipstick-fun",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Fun",
    "hex": "#B86250",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-fun.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        4,
        4,
        4
      ],
      "downloadBytes": 24004
    }
  },
  "rare-v-kind-words-matte-lipstick-wise": {
    "id": "rare-v-kind-words-matte-lipstick-wise",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Wise",
    "hex": "#834337",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-wise.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        5,
        3,
        3
      ],
      "downloadBytes": 24103
    }
  },
  "rare-v-kind-words-matte-lipstick-bold": {
    "id": "rare-v-kind-words-matte-lipstick-bold",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Bold",
    "hex": "#A0403D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-bold.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        5,
        3,
        3
      ],
      "downloadBytes": 24125
    }
  },
  "rare-v-kind-words-matte-lipstick-gifted": {
    "id": "rare-v-kind-words-matte-lipstick-gifted",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Gifted",
    "hex": "#86413B",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-gifted.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        5,
        3,
        3
      ],
      "downloadBytes": 24261
    }
  },
  "rare-v-kind-words-matte-lipstick-strong": {
    "id": "rare-v-kind-words-matte-lipstick-strong",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Strong",
    "hex": "#602F25",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-strong.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        4,
        3,
        2
      ],
      "downloadBytes": 23048
    }
  },
  "rare-v-kind-words-matte-lipstick-devoted": {
    "id": "rare-v-kind-words-matte-lipstick-devoted",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Devoted",
    "hex": "#CE1D27",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-KW-MATTE-LIPSTICK-DEVOTED.png?v=1718157454&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4255,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        4,
        2,
        2
      ],
      "downloadBytes": 21935
    }
  },
  "rare-v-kind-words-matte-lipstick-lively": {
    "id": "rare-v-kind-words-matte-lipstick-lively",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Lively",
    "hex": "#C35F60",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-lively.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        4,
        4
      ],
      "downloadBytes": 23965
    }
  },
  "rare-v-kind-words-matte-lipstick-worthy": {
    "id": "rare-v-kind-words-matte-lipstick-worthy",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Worthy",
    "hex": "#B56C62",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-worthy.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        4,
        4
      ],
      "downloadBytes": 23757
    }
  },
  "rare-v-kind-words-matte-lipstick-humble": {
    "id": "rare-v-kind-words-matte-lipstick-humble",
    "brand": "Rare Beauty",
    "family": "Kind Words Matte Lipstick",
    "shade": "Humble",
    "hex": "#BC6561",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-humble.png?v=1655839360&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 161,
      "centralPixels": 3080,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        4,
        4
      ],
      "downloadBytes": 23939
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-ascend": {
    "id": "rare-v-lip-souffle-matte-lip-cream-ascend",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Ascend",
    "hex": "#D30B73",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-ascend.png?v=1613736896&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        4,
        3,
        5
      ],
      "downloadBytes": 35888
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-brave": {
    "id": "rare-v-lip-souffle-matte-lip-cream-brave",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Brave",
    "hex": "#B95A3D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-brave.png?v=1613736896&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        4,
        4,
        4
      ],
      "downloadBytes": 34955
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-courage": {
    "id": "rare-v-lip-souffle-matte-lip-cream-courage",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Courage",
    "hex": "#B36C64",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-courage.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        6,
        4,
        4
      ],
      "downloadBytes": 34780
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-energize": {
    "id": "rare-v-lip-souffle-matte-lip-cream-energize",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Energize",
    "hex": "#F16B8B",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-energize.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        2,
        4,
        4
      ],
      "downloadBytes": 33238
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-fearless": {
    "id": "rare-v-lip-souffle-matte-lip-cream-fearless",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Fearless",
    "hex": "#9D5451",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-fearless.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        5,
        4,
        3
      ],
      "downloadBytes": 34661
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-inspire": {
    "id": "rare-v-lip-souffle-matte-lip-cream-inspire",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Inspire",
    "hex": "#CA1414",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-inspire.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        5,
        3,
        2
      ],
      "downloadBytes": 35011
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-motivate": {
    "id": "rare-v-lip-souffle-matte-lip-cream-motivate",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Motivate",
    "hex": "#ED4D73",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-motivate.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        2,
        4,
        4
      ],
      "downloadBytes": 33609
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-thrilling": {
    "id": "rare-v-lip-souffle-matte-lip-cream-thrilling",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Thrilling",
    "hex": "#6E4437",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-thrilling.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        5,
        4,
        3
      ],
      "downloadBytes": 35432
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-daring": {
    "id": "rare-v-lip-souffle-matte-lip-cream-daring",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Daring",
    "hex": "#AB6F89",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-daring.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        5,
        4,
        5
      ],
      "downloadBytes": 34821
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-heroic": {
    "id": "rare-v-lip-souffle-matte-lip-cream-heroic",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Heroic",
    "hex": "#AE104E",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-heroic.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        7,
        4,
        4
      ],
      "downloadBytes": 36819
    }
  },
  "rare-v-lip-souffle-matte-lip-cream-transform": {
    "id": "rare-v-lip-souffle-matte-lip-cream-transform",
    "brand": "Rare Beauty",
    "family": "Lip Soufflé Matte Lip Cream",
    "shade": "Transform",
    "hex": "#840124",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/swatch-transform.png?v=1613736897&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 164,
      "centralPixels": 3111,
      "opaqueFraction": 0.992,
      "medianAbsoluteDeviation": [
        6,
        1,
        3
      ],
      "downloadBytes": 36821
    }
  },
  "rare-bouncy-01": {
    "id": "rare-bouncy-01",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Hope",
    "hex": "#D26D6A",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-HOPE.png?v=1738367184&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        3,
        3
      ],
      "downloadBytes": 17809
    }
  },
  "rare-bouncy-02": {
    "id": "rare-bouncy-02",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Happy",
    "hex": "#EF6C73",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-HAPPY.png?v=1742429382&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        3,
        3
      ],
      "downloadBytes": 18340
    }
  },
  "rare-bouncy-03": {
    "id": "rare-bouncy-03",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Spirited",
    "hex": "#AC5C86",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-SPIRITED.png?v=1768000456&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        2,
        2
      ],
      "downloadBytes": 16903
    }
  },
  "rare-bouncy-04": {
    "id": "rare-bouncy-04",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Divine",
    "hex": "#BE5D68",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-DIVINE.png?v=1768000456&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        2,
        2
      ],
      "downloadBytes": 16995
    }
  },
  "rare-bouncy-05": {
    "id": "rare-bouncy-05",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Worth",
    "hex": "#C36052",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-WORTH.png?v=1742429382&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        3,
        2,
        2
      ],
      "downloadBytes": 17247
    }
  },
  "rare-bouncy-06": {
    "id": "rare-bouncy-06",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Alive",
    "hex": "#FE614D",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-ALIVE.png?v=1742429382&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        0,
        2,
        2
      ],
      "downloadBytes": 15908
    }
  },
  "rare-bouncy-07": {
    "id": "rare-bouncy-07",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Grateful",
    "hex": "#FC4E49",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-GRATEFUL.png?v=1742429382&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        1,
        2,
        2
      ],
      "downloadBytes": 16961
    }
  },
  "rare-bouncy-08": {
    "id": "rare-bouncy-08",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Thriving",
    "hex": "#E35369",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-THRIVING.png?v=1742429382&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        2,
        3,
        2
      ],
      "downloadBytes": 17181
    }
  },
  "rare-bouncy-09": {
    "id": "rare-bouncy-09",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Truth",
    "hex": "#A15159",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-TRUTH.png?v=1738367184&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        2,
        2,
        2
      ],
      "downloadBytes": 16571
    }
  },
  "rare-bouncy-10": {
    "id": "rare-bouncy-10",
    "brand": "Rare Beauty",
    "family": "Soft Pinch Matte Bouncy Blush",
    "shade": "Soulful",
    "hex": "#741C30",
    "method": "sampled-official-swatch-image",
    "source": "https://www.rarebeauty.com/cdn/shop/files/SWATCH-SP-MATTE-BOUNCY-BLUSH-SOULFUL.png?v=1768000456&width=164",
    "recordedOn": "2026-12-29",
    "sample": {
      "width": 164,
      "height": 222,
      "centralPixels": 4254,
      "opaqueFraction": 1,
      "medianAbsoluteDeviation": [
        2,
        1,
        1
      ],
      "downloadBytes": 15491
    }
  }
};
