import { verifiedNailShades } from "@/data/verifiedSingleShades";
import { nearbyPaletteColor } from "./colorDiscovery";
import { verifiedAmazonOffer } from "./shopEligibility";

export function nailShadePicks(palette: readonly string[]) {
  return verifiedNailShades.flatMap(product => {
    if (!product.colorHex || !verifiedAmazonOffer(product)) return [];
    const match = nearbyPaletteColor(product.colorHex, palette);
    return match ? [{ product, distance: match.distance }] : [];
  }).sort((a, b) => a.distance - b.distance || a.product.id.localeCompare(b.product.id))
    .map(({ product }) => product);
}
