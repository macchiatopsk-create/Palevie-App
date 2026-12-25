"use client";
import { useMemo } from "react";
import Link from "next/link";
import { catalogProducts } from "@/data/products";
import { track } from "@/lib/analytics";
import { COLOR_MOODS, type ColorMoodId } from "@/lib/colorDiscovery";
import { paleviePicksFor } from "@/lib/creatorShopping";
import type { PublicPick } from "@/lib/creators";
import { verifiedAmazonOffer } from "@/lib/shopEligibility";
import styles from "./CreatorPage.module.css";

/** Our own links, below and visibly separate from the creator's. */
export default function PaleviePicks({ slug, name, mood, query, creatorPicks }: {
  slug: string; name: string; mood: ColorMoodId; query: string; creatorPicks: PublicPick[];
}) {
  const picks = useMemo(() => paleviePicksFor(catalogProducts, mood, creatorPicks), [mood, creatorPicks]);
  const params = new URLSearchParams(query);
  params.set("creator", slug);
  return <section className={`${styles.picks} ${styles.palevie}`} aria-label="Palevie’s picks">
    <h3>More from Palevie</h3>
    {picks.length > 0 && <><p className={styles.disclosure}>Chosen by Palevie, not by {name}. As an Amazon Associate, Palevie earns from qualifying purchases.</p>
    <ul>{picks.map(({ product, details }) => {
      const offer = verifiedAmazonOffer(product)!;
      return <li key={product.id}>
        <span className={styles.meta}>{product.brand} · {details.format}</span>
        <h4><span className={styles.swatch} style={{ backgroundColor: product.colorHex }} aria-hidden="true" />{product.name}</h4>
        <p>A documented digital shade near your {COLOR_MOODS[mood].label.toLowerCase()} palette.</p>
        <a href={`/go/${offer.id}?${params}`} target="_blank" rel="sponsored nofollow noopener noreferrer" aria-label={`Check ${product.brand} ${product.name} on Amazon`}
          onClick={() => track("affiliate_outbound_click", { surface: "creator_page_palevie", creator: slug, product: product.id, offer_id: offer.id, mood, retailer: "amazon" })}>
          Check shade &amp; price on Amazon <span aria-hidden="true">↗</span>
        </a>
      </li>;
    })}</ul></>}
    <Link className={styles.browse} href="/shades" onClick={() => track("discovery_shop_clicked", { surface: "creator_page_palevie", creator: slug, mood })}>See if a shade is warm or cool on Palevie <span aria-hidden="true">→</span></Link>
  </section>;
}
