/** Colour rules for the /shades pages. All values describe screen swatches, never skin. */
import { catalogProducts } from "@/data/products";
import type { ShadeTemperature, ShadeTrait, ShadePage } from "@/data/shadePages";
import { oklab, swatchDistance } from "./colorDiscovery";
import { isClearGloss, shadeEvidence } from "./shadeEvidence";
import { wishlistOffer } from "./shopEligibility";
import type { CatalogProduct } from "./types";

export function isMeasuredShade(product: CatalogProduct): boolean {
  const evidence = shadeEvidence(product);
  return (evidence === "brand-digital" || evidence === "brand-photo") && !isClearGloss(product);
}
/** Shades are compared within their own type: cheek colour, or lip gloss and oil. */
export function shadeGroup(product: CatalogProduct): "blush" | "lip" {
  return product.subcategory === "blush" ? "blush" : "lip";
}
/** Older seed records repeat a range shade; keep the range record only. */
const DUPLICATE_SEEDS = new Set(["rare-pinch-joy", "elf-lipoil-rose"]);
/** Reference set for the hand-written /shades/[slug] pages; excludes the later finder expansion so their written comparisons remain valid. */
export function measuredShades(group: "blush" | "lip"): CatalogProduct[] {
  return catalogProducts.filter(
    p =>
      isMeasuredShade(p) &&
      shadeGroup(p) === group &&
      !DUPLICATE_SEEDS.has(p.id) &&
      !p.tags.includes("shade-finder-expansion") &&
      wishlistOffer(p)
  );
}
export function measuredShade(id: string): CatalogProduct {
  const product = catalogProducts.find(p => p.id === id);
  if (!product || !isMeasuredShade(product)) throw new Error(`No measured swatch for ${id}`);
  return product;
}

/** Oklab lightness, chroma (both x100) and hue angle in degrees. */
export function swatchTone(hex: string) {
  const [L, a, b] = oklab(hex);
  return { lightness: 100 * L, chroma: 100 * Math.hypot(a, b), hue: (Math.atan2(b, a) * 180) / Math.PI };
}
/** Below this chroma a swatch is too faint for its hue to mean much. */
export const FAINT_CHROMA = 6;
/** Hue distance from the group's middle that must be reached to call a side. A product-design cutoff. */
export const TEMPERATURE_BAND = 9;
const signedDegrees = (d: number) => ((d + 540) % 360) - 180;
export function groupMiddleHue(group: "blush" | "lip"): number {
  const hues = measuredShades(group).map(p => swatchTone(p.colorHex!)).filter(t => t.chroma >= FAINT_CHROMA).map(t => t.hue).sort((a, b) => a - b);
  return (hues[(hues.length - 1) >> 1] + hues[hues.length >> 1]) / 2;
}
export function shadeHueOffset(product: CatalogProduct): number | null {
  const tone = swatchTone(product.colorHex!);
  if (tone.chroma < FAINT_CHROMA) return null;
  return signedDegrees(tone.hue - groupMiddleHue(shadeGroup(product)));
}

/**
 * cool / neutral / warm, relative to other measured shades of the same type:
 * a hue at least TEMPERATURE_BAND degrees below the median (toward blue-pink) is
 * cool, at least that far above it (toward orange) is warm, otherwise neutral.
 * Faint swatches are always neutral.
 */
export function shadeTemperature(product: CatalogProduct): ShadeTemperature {
  const offset = shadeHueOffset(product);
  if (offset === null) return "neutral";
  return offset <= -TEMPERATURE_BAND ? "cool" : offset >= TEMPERATURE_BAND ? "warm" : "neutral";
}

/** Differences large enough to describe in words. */
export function visibleTraits(shadeHex: string, againstHex: string): ShadeTrait[] {
  const a = swatchTone(shadeHex), b = swatchTone(againstHex), traits: ShadeTrait[] = [];
  const L = a.lightness - b.lightness, C = a.chroma - b.chroma, h = signedDegrees(a.hue - b.hue);
  if (L >= 2) traits.push("lighter");
  if (L <= -2) traits.push("deeper");
  if (C >= 1.5) traits.push("brighter");
  if (C <= -1.5) traits.push("softer");
  if (h <= -6) traits.push("pinker");
  if (h >= 6) traits.push("peachier");
  return traits;
}
export const TRAIT_LABELS: Record<ShadeTrait, string> = {
  lighter: "lighter", deeper: "deeper", brighter: "more vivid", softer: "more muted", pinker: "pinker", peachier: "more peach",
};

const nearestTo = (hex: string, pool: CatalogProduct[]) =>
  pool.map(product => ({ product, distance: swatchDistance(hex, product.colorHex!) }))
    .sort((a, b) => a.distance - b.distance || a.product.id.localeCompare(b.product.id));

// Distance is Euclidean Oklab × 100. Keep a tight 0.03 radius in normalized
// Oklab for side-by-side screen swatches. This is an editorial cutoff.
export const MAX_SHADE_MATCH_DISTANCE = 3;

export const matchCatalog = catalogProducts.filter(
  p =>
    isMeasuredShade(p) &&
    ["blush", "lip", "gloss"].includes(p.subcategory) &&
    !DUPLICATE_SEEDS.has(p.id) &&
    Boolean(wishlistOffer(p))
);

export function shadeMatchType(product: CatalogProduct) {
  // The catalog stores lip oils under gloss. The product name identifies them.
  return /\blip oil\b/i.test(product.name.split(" · ")[0]) ? "lip oil" : product.subcategory;
}

export function closestShadeMatches(shade: CatalogProduct): CatalogProduct[] {
  const type = shadeMatchType(shade);
  const pool = matchCatalog.filter(product => product.id !== shade.id && shadeMatchType(product) === type);
  return nearestTo(shade.colorHex!, pool)
    .filter(({ distance }) => distance <= MAX_SHADE_MATCH_DISTANCE)
    .sort((a, b) => Number(a.product.brand === shade.brand) - Number(b.product.brand === shade.brand))
    .slice(0, 5)
    .map(({ product }) => product);
}

/** Nearest shades of the same product type regardless of the close threshold, strictly ordered by Oklab distance. */
export function nearestShadeMatches(shade: CatalogProduct, limit = 3): CatalogProduct[] {
  const type = shadeMatchType(shade);
  const pool = matchCatalog.filter(product => product.id !== shade.id && shadeMatchType(product) === type);
  return nearestTo(shade.colorHex!, pool)
    .slice(0, limit)
    .map(({ product }) => product);
}
/**
 * Three nearest measured shades of the same type. On a comparison page each side
 * gets its own nearest first; remaining places go to whatever is closest to any
 * shade on the page.
 */
export function nearestAlternatives(page: Pick<ShadePage, "type" | "shades">, limit = 3): CatalogProduct[] {
  const focus = page.shades.map(measuredShade);
  const pool = measuredShades(shadeGroup(focus[0])).filter(p => !page.shades.includes(p.id));
  const picked: CatalogProduct[] = [];
  if (page.type === "versus") for (const shade of focus) {
    const next = nearestTo(shade.colorHex!, pool).find(x => !picked.includes(x.product));
    if (next) picked.push(next.product);
  }
  const rest = pool.map(product => ({ product, distance: Math.min(...focus.map(f => swatchDistance(f.colorHex!, product.colorHex!))) }))
    .sort((a, b) => a.distance - b.distance || a.product.id.localeCompare(b.product.id));
  for (const { product } of rest) if (picked.length < limit && !picked.includes(product)) picked.push(product);
  return picked;
}

export function shadeName(product: CatalogProduct): string {
  return product.name.split(" · ").at(-1)!.replace(/ \(Mini[^)]*\)/, "");
}
export function swatchSource(product: CatalogProduct): string {
  return product.tags.find(tag => tag.startsWith("shade-source:"))!.slice("shade-source:".length);
}
export function swatchKind(product: CatalogProduct): string {
  return shadeEvidence(product) === "brand-photo" ? "brand swatch photo" : "brand’s digital swatch";
}
