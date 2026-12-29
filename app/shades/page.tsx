import Link from "next/link";
import { shadePages } from "@/data/shadePages";
import { pageMetadata } from "@/lib/pageMetadata";
import { measuredShade } from "@/lib/shades";
import styles from "./shades.module.css";

export const metadata = pageMetadata({
  title: "Makeup Shade Answers: Cool, Warm and Side by Side | Palevie",
  description: "Straight answers about single blush and gloss shades, based on brand swatches: cool or warm, how two compare, and close alternatives.",
  path: "/shades",
});

export default function ShadesIndex() {
  return <div className={styles.page}>
    <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Palevie</Link><span aria-hidden="true">/</span><span>Shade answers</span></nav>
    <h1>Makeup shade answers</h1>
    <p><Link href="/shades/match">Find shades with close swatch colors</Link></p>
    <p>One question per page, answered from a brand’s own swatch. “Cool” and “warm” are relative: a shade’s hue is compared with the middle of the measured shades of the same type, and anything close to the middle is called neutral. A swatch cannot show finish, how a shade looks on your skin, or what your screen changes.</p>
    <ul className={styles.list}>{shadePages.map(page => <li key={page.slug}>
      <Link href={`/shades/${page.slug}`}>
        <span className={styles.dots} aria-hidden="true">{page.shades.map(id => <i key={id} style={{ background: measuredShade(id).colorHex }} />)}</span>
        <b>{page.heading}</b><span>{page.teaser}</span>
      </Link>
    </li>)}</ul>
  </div>;
}
