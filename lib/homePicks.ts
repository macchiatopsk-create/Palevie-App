import type { CatalogProduct, ToneProfile } from "./types";
import { scoreColor, hexToRgb } from "./color";
import { hasDocumentedSwatch } from "./colorDiscovery";
import { isClearGloss } from "./shadeEvidence";
import { amazonAsin } from "./shopEligibility";

/** Home "matched for you" picks: documented, pigmented shades only (clear glosses
 * carry a UI-only hex), ranked by fit, one card per Amazon ASIN. */
export function homeMatchPicks(products: CatalogProduct[], tone: ToneProfile, brands: string[] | undefined, count = 6): { p: CatalogProduct; match: number }[] {
  const ranked = products
    .filter(p => p.category === "makeup" && p.colorHex && hasDocumentedSwatch(p) && !isClearGloss(p))
    .map(p => {
      let match = scoreColor(hexToRgb(p.colorHex!), tone).colorFit;
      if (brands?.includes(p.brand)) match = Math.min(99, match + 8);
      return { p, match };
    })
    .sort((a, b) => b.match - a.match);
  const limit = Math.floor(count);
  const seen = new Set<string>(), out: { p: CatalogProduct; match: number }[] = [];
  if (!(limit > 0)) return out;
  for (const item of ranked) {
    const asins = item.p.offers.map(amazonAsin).filter((a): a is string => !!a);
    if (asins.some(a => seen.has(a))) continue;
    asins.forEach(a => seen.add(a));
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}
