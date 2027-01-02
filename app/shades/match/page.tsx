import Link from "next/link";
import ShadeBuyButton from "@/components/ShadeBuyButton";
import { shadePages } from "@/data/shadePages";
import { pageMetadata } from "@/lib/pageMetadata";
import { closestShadeMatches, matchCatalog, nearestShadeMatches, shadeName, visibleTraits, TRAIT_LABELS } from "@/lib/shades";
import { searchShades } from "@/lib/shadeSearch";
import { wishlistOffer } from "@/lib/shopEligibility";
import MatchPicker, { type ShadeChoice } from "./MatchPicker";
import shadeStyles from "../shades.module.css";
import styles from "./match.module.css";

const matchPath = "/shades/match";
export const metadata = pageMetadata({
  title: "Makeup Shade Finder | Palevie",
  description: "Choose a makeup shade and compare nearby colors side by side using verified brand swatches.",
  path: matchPath,
});

const choices: ShadeChoice[] = matchCatalog
  .map(shade => ({
    id: shade.id,
    brand: shade.brand,
    product: shade.name.split(" · ")[0],
    shade: shadeName(shade),
    hex: shade.colorHex!,
  }))
  .sort((a, b) => a.brand.localeCompare(b.brand) || a.product.localeCompare(b.product) || a.shade.localeCompare(b.shade));

const colorPages = new Map<string, string>();
for (const page of shadePages) {
  for (const id of page.shades) {
    if (page.type === "single" || !colorPages.has(id)) colorPages.set(id, page.slug);
  }
}

export default async function ShadeMatchPage({ searchParams }: { searchParams: Promise<{ shade?: string | string[]; q?: string | string[]; brand?: string; product?: string }> }) {
  const { shade: id, q, brand, product } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const initialBrand = choices.some(choice => choice.brand === brand) ? brand! : "";
  const initialProduct = choices.some(choice => choice.product === product && (!initialBrand || choice.brand === initialBrand)) ? product! : "";
  const initialResults = searchShades(choices, query, initialBrand, initialProduct);
  const picked = matchCatalog.find(shade => shade.id === id);
  const matches = picked ? closestShadeMatches(picked) : [];
  const nearest = picked && matches.length === 0 ? nearestShadeMatches(picked, 3) : [];
  const displayed = matches.length ? matches : nearest;
  const firstAffiliateId = displayed.find(match => wishlistOffer(match)?.retailer === "amazon")?.id;

  const renderCards = (items: typeof displayed, isFallback: boolean) => <ul className={styles.matches}>
    {items.map(match => {
      const labels = visibleTraits(match.colorHex!, picked!.colorHex!).map(trait => TRAIT_LABELS[trait]);
      const colorPage = colorPages.get(match.id);
      const offer = wishlistOffer(match)!;
      const diffText = labels.length
        ? `Looks ${labels.join(", ")} than your shade.`
        : isFallback
          ? "Noticeably different shade on screen."
          : "Very subtle color difference on screen.";
      return <li key={match.id} className={styles.card}>
        <div className={styles.pair}>
          <figure><span style={{ background: picked!.colorHex }} aria-hidden="true" /><figcaption>Your shade<br /><b>{shadeName(picked!)}</b></figcaption></figure>
          <figure><span style={{ background: match.colorHex }} aria-hidden="true" /><figcaption>{match.brand}<br /><b>{shadeName(match)}</b></figcaption></figure>
        </div>
        <div className={styles.details}>
          <b>{match.name.split(" · ")[0]}</b>
          <p>{diffText}</p>
          {colorPage && <Link href={`/shades/${colorPage}`}>Read about {shadeName(match)}</Link>}
          {match.id === firstAffiliateId && <p className={styles.notice}>As an Amazon Associate, Palevie earns from qualifying purchases. Confirm the shade, price and stock on Amazon.</p>}
          <ShadeBuyButton className={styles.buy} offerId={offer.id} productId={match.id} retailer={offer.retailer} page="match"
            label={offer.retailer === "amazon" ? `Choose ${shadeName(match)} on Amazon` : `Shop ${shadeName(match)} at the official store`} />
        </div>
      </li>;
    })}
  </ul>;

  return <article className={`${shadeStyles.page} ${styles.matchPage}`}>
    <nav className={shadeStyles.crumbs} aria-label="Breadcrumb"><Link href="/shades">Shade answers</Link><span aria-hidden="true">/</span><span>Shade finder</span></nav>
    <h1>Makeup shade finder</h1>
    <p className={shadeStyles.answer}>Find colors that look close on the brands' swatches. We did not test or wear the products.</p>
    {picked && <section aria-labelledby="picked-shade">
      <div className={styles.heading}>
        <h2 id="picked-shade">Your shade</h2>
        <a href="#choose-shade">Choose another shade</a>
      </div>
      <figure className={shadeStyles.swatch}>
        <span className={styles.heroChip} style={{ background: picked.colorHex }} aria-hidden="true" />
        <figcaption><b>{shadeName(picked)}</b><span>{picked.brand} · {picked.name.split(" · ")[0]}</span></figcaption>
      </figure>
      {matches.length ? <>
        <h2>Closest shades</h2>
        {renderCards(matches, false)}
      </> : <>
        <p>No close match in our list yet.</p>
        <h2>Nearest in our list, but you can see the difference</h2>
        {renderCards(nearest, true)}
      </>}
    </section>}
    {id !== undefined && !picked && <p>That shade is unavailable. Choose a shade from the list below.</p>}
    <MatchPicker key={JSON.stringify([query, initialBrand, initialProduct, picked?.id])}
      choices={choices} selectedId={picked?.id} initialQuery={query} initialBrand={initialBrand}
      initialProduct={initialProduct} initialResults={initialResults} />
  </article>;
}
