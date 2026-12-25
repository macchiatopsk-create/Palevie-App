/** Palevie's own section on a creator page. The creator's products always come first. */
import type { CatalogProduct } from "./types";
import type { ColorMoodId } from "./colorDiscovery";
import { resultProductPicks, type ResultProduct } from "./resultShopping";

const plain = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Same rules as the /quiz result, minus any product the creator already recommends,
 * so our link never competes with theirs for the same item. */
export function paleviePicksFor(products: CatalogProduct[], mood: ColorMoodId, creatorPicks: readonly { brand: string; title: string }[]): ResultProduct[] {
  const taken = creatorPicks.map(p => ({ brand: plain(p.brand), title: plain(p.title) }));
  const open = products.filter(product => {
    const brand = plain(product.brand), name = ` ${plain(product.name)} `;
    return !taken.some(t => {
      if (t.brand !== brand) return false;
      const title = t.title.startsWith(`${brand} `) ? t.title.slice(brand.length + 1) : t.title;
      return name.includes(` ${title} `) || ` ${title} `.includes(` ${plain(product.name.split(" · ")[0])} `);
    });
  });
  return resultProductPicks(open, mood, { category: "all", finish: "any" });
}
