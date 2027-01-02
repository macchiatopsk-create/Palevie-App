import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SkinToneSwatches from "@/components/SkinToneSwatches";
import ShadeTryOn from "./ShadeTryOn";
import ShadeBuyButton from "@/components/ShadeBuyButton";
import { shadePage, shadePages } from "@/data/shadePages";
import { GUIDE_ORIGIN, safeJsonLd } from "@/lib/colorGuides";
import { measuredShade, nearestAlternatives, shadeName, shadeHueOffset, TEMPERATURE_BAND, swatchKind, swatchSource, TRAIT_LABELS } from "@/lib/shades";
import { wishlistOffer } from "@/lib/shopEligibility";
import styles from "../shades.module.css";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return shadePages.map(page => ({ slug: page.slug })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = shadePage((await params).slug);
  if (!page) return {};
  const path = `/shades/${page.slug}`;
  // The preview image comes from opengraph-image.tsx beside this file.
  return {
    title: page.title, description: page.description, alternates: { canonical: path },
    openGraph: { title: page.title, description: page.description, url: path, type: "article" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description },
  };
}

export default async function ShadePageRoute({ params }: Params) {
  const page = shadePage((await params).slug);
  if (!page) notFound();
  const shades = page.shades.map(measuredShade);
  const alternatives = nearestAlternatives(page).map(product => {
    const written = page.alternatives.find(item => item.id === product.id)!;
    return { product, ...written, againstName: shadeName(measuredShade(written.against)) };
  });
  const buyProduct = measuredShade(page.buy.productId), offer = wishlistOffer(buyProduct)!;
  const url = `${GUIDE_ORIGIN}/shades/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: page.heading, description: page.description, mainEntityOfPage: url, datePublished: page.published, dateModified: page.published, author: { "@type": "Organization", name: "Palevie" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Palevie", item: GUIDE_ORIGIN },
        { "@type": "ListItem", position: 2, name: "Shade answers", item: `${GUIDE_ORIGIN}/shades` },
        { "@type": "ListItem", position: 3, name: page.heading, item: url },
      ] },
    ],
  };

  return <article className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Palevie</Link><span aria-hidden="true">/</span><Link href="/shades">Shade answers</Link></nav>
    <h1>{page.heading}</h1>
    <div className={styles.previewGrid}>{shades.map(shade => {
      const offset = shadeHueOffset(shade);
      const markerRange = TEMPERATURE_BAND * 5;
      const marker = offset === null ? null : Math.max(0, Math.min(100, 50 + offset * 50 / markerRange));
      const reading = offset === null ? "too sheer to call"
        : offset <= -TEMPERATURE_BAND ? "cool" : offset >= TEMPERATURE_BAND ? "warm" : "neutral";
      return <section key={shade.id} className={styles.preview} aria-labelledby={shade.id}>
        <div className={styles.chip} style={{ background: shade.colorHex }} aria-hidden="true" />
        <div className={styles.previewBody}>
          <b id={shade.id}>{shade.brand} {shadeName(shade)}</b>
          <div className={styles.temperature} role="img" aria-label={`Swatch temperature: ${reading}`}>
            {marker !== null ? <>
              <div className={styles.temperatureBar}><i style={{ left: `${marker}%` }} /></div>
              <div className={styles.temperatureLabels}><span>Cool</span><span>Warm</span></div>
            </> : <span>Too sheer to call</span>}
          </div>
          <p className={styles.swatchCaption}>How the swatch reads, not how it looks on you</p>
          <ShadeTryOn shade={shade} shades={shades} />
          <SkinToneSwatches color={shade.colorHex!} />
          <small className={styles.previewSource}>{shade.name.split(" · ")[0]} · {shade.colorHex}<br />
            <a href={swatchSource(shade)} target="_blank" rel="noopener noreferrer">Source: {swatchKind(shade)}</a>
          </small>
        </div>
      </section>;
    })}</div>
    <p className={styles.answer}>{page.answer}</p>

    <h2>{page.detailHeading}</h2>
    {page.detail.map(text => <p key={text}>{text}</p>)}

    <div className={styles.buybox}>
      <ShadeBuyButton className={styles.buy} offerId={offer.id} productId={buyProduct.id} retailer={offer.retailer} page={page.slug}
        label={offer.retailer === "amazon" ? page.buy.label : `Shop ${shadeName(buyProduct)} at the official store`} />
      <p>{page.buy.note}</p>
      {offer.retailer === "amazon" && <p data-notice>As an Amazon Associate, Palevie earns from qualifying purchases. Confirm the shade, price and stock on Amazon.</p>}
    </div>

    <h2>Who it suits</h2>
    <p>{page.suits}</p>
    <h2>Who should skip it</h2>
    <p>{page.skip}</p>

    <h2>Closest alternatives</h2>
    <ul className={styles.alts}>{alternatives.map(({ product, traits, note, againstName }) => <li key={product.id}>
      <span className={styles.dot} style={{ background: product.colorHex }} aria-hidden="true" />
      <div>
        <b>{product.brand} {shadeName(product)}</b>
        <small>{traits.length ? `${traits.map(t => TRAIT_LABELS[t]).join(", ")} than ${againstName}` : `nearly identical to ${againstName}`}</small>
        <p>{note}</p>
      </div>
    </li>)}</ul>

    <h2>How the color was read</h2>
    {page.method.map(text => <p key={text}>{text}</p>)}
    {page.sharedLimits && <p data-notice>A flat swatch cannot show finish or sheerness, how much you apply, or how the color settles on your skin. Your screen shifts it too, especially with night mode on.</p>}

    <nav className={styles.links} aria-label="Related pages">
      <Link href={`/shades/match?shade=${page.shades[0]}`}>Find more shades with close swatch colors</Link>
      <Link href="/quiz?start=questions">Take the 7-question color mood quiz →</Link>
      <Link href={`/season/${page.season.slug}`}>{page.season.name} reference palette →</Link>
      {page.related.map(slug => <Link key={slug} href={`/shades/${slug}`}>{shadePage(slug)!.heading}</Link>)}
    </nav>
  </article>;
}
