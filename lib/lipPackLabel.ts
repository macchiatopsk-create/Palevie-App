import type { CatalogProduct } from "./types";
/** Small text printed on the generic lip packshot; must never name a different product line. */
export function lipPackLabel(p: Pick<CatalogProduct, "brand" | "name">): string {
  if (p.brand === "NYX") {
    if (/butter gloss/i.test(p.name)) return "BUTTER GLOSS";
    if (/soft matte/i.test(p.name)) return "SOFT MATTE";
  }
  return "LIP COLOR";
}
