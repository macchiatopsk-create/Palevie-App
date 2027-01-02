import { isColorHex } from "@/lib/colorDiscovery";
import { isClearGloss, isEstimatedShade } from "@/lib/shadeEvidence";
import type { CatalogProduct } from "@/lib/types";
import styles from "./ShopClient.module.css";

function statedFinish({ name, description, tags }: CatalogProduct) {
  const title = name.split(" · ")[0];
  const details = [title, ...tags, ...Array.from(description.matchAll(/\b(glossy|matte|cream) finish\b/gi), match => match[1])].join(" ");
  if (/\bmatte\b/i.test(details)) return styles.matteSwatch;
  if (/\b(gloss|glossy)\b/i.test(details)) return styles.glossSwatch;
  if (/\bcream\b/i.test(details)) return styles.creamSwatch;
  return "";
}

export default function ShopShadeSwatch({ product }: { product: CatalogProduct }) {
  if (!isColorHex(product.colorHex)) return <span className={styles.makeupSwatch}>No digital swatch</span>;
  const clear = isClearGloss(product);
  return <span className={`${styles.makeupSwatch} ${clear ? styles.clearSwatch : statedFinish(product)}`}
    style={clear ? undefined : { backgroundColor: product.colorHex }}>
    {isEstimatedShade(product) && <span id={`estimated-${product.id}`} className={styles.estimateMark} role="img" aria-label="Estimated shade color">≈</span>}
  </span>;
}
