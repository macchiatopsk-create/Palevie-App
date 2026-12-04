"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getVisitorId, track } from "@/lib/analytics";
import { offerMedium, outboundClickEvents } from "@/lib/offerLinks";
import { verifiedAmazonOffer } from "@/lib/shopEligibility";
import type { CatalogProduct } from "@/lib/types";
import { useProductWishlist } from "./useProductWishlist";
import styles from "./ResultProductPicks.module.css";

type Props = { products: CatalogProduct[]; paletteLabel: string; toneId?: string };

export default function NailShadePicks({ products, paletteLabel, toneId }: Props) {
  const { isSaved, toggleProduct } = useProductWishlist();
  const [visitor, setVisitor] = useState("");
  useEffect(() => setVisitor(getVisitorId()), []);
  const surface = toneId ? "season_nails" : "quick_result";
  const Heading = toneId ? "h2" : "h3";
  const ProductHeading = toneId ? "h3" : "h4";
  const params = new URLSearchParams({ utm_source: surface, utm_medium: offerMedium("amazon"), utm_campaign: "nail_shades" });
  if (visitor) params.set("v", visitor);
  if (toneId) params.set("tone", toneId);

  return <section className={styles.wrap} aria-label="Nails">
    <div className={styles.heading}><Heading>Nails</Heading>
      <p>{products.length ? `These polish colors are close to the ${paletteLabel} palette. Swatches are illustrative. Sheerness and coat count can change the finished color.` : `No polish swatches currently fall close to the ${paletteLabel} palette.`}</p>
    </div>
    {products.length > 0 && <>
      <p className={styles.disclosure}>As an Amazon Associate, Palevie earns from qualifying purchases.</p>
      <div className={styles.products}>{products.map(product => {
        const offer = verifiedAmazonOffer(product);
        if (!offer) return null;
        const saved = isSaved(product.id);
        const context = { surface, category: "beauty", product: product.id, offer_id: offer.id, retailer: offer.retailer };
        return <article key={product.id} className={styles.product}>
          <div className={styles.productTop}>
            <span className={styles.swatch} style={{ backgroundColor: product.colorHex }} role="img" aria-label="Illustrative polish color" />
            <div><span className={styles.brand}>{product.brand}</span><ProductHeading>{product.name}</ProductHeading></div>
          </div>
          <a className={styles.buy} href={`/go/${offer.id}?${params}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
            aria-label={`View ${product.brand} ${product.name} on Amazon`}
            onClick={() => {
              track("discovery_product_clicked", context);
              outboundClickEvents(offer.retailer).forEach(event => track(event, context));
            }}>View shade on Amazon ↗</a>
          <button type="button" className={styles.save} aria-pressed={saved} aria-label={`${saved ? "Unsave" : "Save"} ${product.name}`}
            onClick={() => track(toggleProduct(product.id) ? "wishlist_added" : "wishlist_removed", context)}>
            {saved ? "♥ Saved to your list" : "♡ Save for later"}
          </button>
        </article>;
      })}</div>
    </>}
    <div className={styles.footer}>
      <Link href="/shop?tab=nail">Browse all nail polish →</Link>
      <Link href="/wishlist">View saved picks →</Link>
    </div>
  </section>;
}
