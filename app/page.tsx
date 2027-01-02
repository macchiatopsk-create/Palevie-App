import { Suspense } from "react";
import Link from "next/link";
import HomeClient from "@/components/HomeClient";
import { CAMERA_COMPARISON_URL } from "@/lib/drapingState";
import { pageMetadata } from "@/lib/pageMetadata";
import { shadePage } from "@/data/shadePages";
import { measuredShade } from "@/lib/shades";
import { colorGuides, guidePath } from "@/lib/colorGuides";
import guideStyles from "./guides/guides.module.css";

export const metadata = pageMetadata({
  title: "Palevie — Personal Color, Beauty & Shopping",
  description: "Search lip and blush shades, compare swatches, or start with a seven-question color quiz.",
  path: "/",
});

const shadeChips = [
  ["Rare Beauty Happy", "rare-beauty-soft-pinch-happy"],
  ["Rare Beauty Hope", "rare-beauty-soft-pinch-hope"],
  ["Maybelline Moon", "maybelline-lifter-gloss-moon"],
  ["Maybelline Topaz", "maybelline-lifter-gloss-topaz"],
  ["e.l.f. Rose Envy", "elf-lip-oil-rose-envy"],
] as const;

export default function HomePage() {
  return <div className="app-wrap narrow h2-wrap">
    <section className="home-entry" aria-labelledby="home-title">
      <span className="home-wordmark">palévie</span>
      <h1 id="home-title">Find a makeup shade</h1>
      <form action="/shades/match" method="get" role="search" className="home-search">
        <input type="search" name="q" aria-label="Search a lip or blush" placeholder="Search a lip or blush, e.g. Rare Beauty Happy" required />
        <button type="submit">Search</button>
      </form>
      <p id="home-try-one">Try one</p>
      <ul aria-labelledby="home-try-one" className="home-shade-chips">
        {shadeChips.map(([label, slug]) => <li key={slug}>
          <Link href={`/shades/${slug}`}><span aria-hidden="true" style={{ background: measuredShade(shadePage(slug)!.shades[0]).colorHex }} />{label}</Link>
        </li>)}
      </ul>
      <Link href="/quiz?start=questions" className="h2-card home-quiz">Don&apos;t know where to start? 7 quick questions <span aria-hidden="true">›</span></Link>
      <Link href={CAMERA_COMPARISON_URL} className="h2-card h2-scan">
        <span className="h2-scan-tx"><b>See colors on your face</b><small>Free, on your device. No photo uploaded.</small></span>
        <span className="h2-pill">Compare ›</span>
      </Link>
    </section>
    <Suspense fallback={null}><HomeClient/></Suspense>
    <section className={guideStyles.teaser} aria-labelledby="home-color-guides">
      <h2 id="home-color-guides">Color questions, clearer answers.</h2>
      <p>Learn how to compare colors beside your face and check makeup shades before buying. Free guidance, with the limits of digital comparison explained.</p>
      <ul>{colorGuides.map(guide=><li key={guide.slug}><Link href={guidePath(guide.slug)}>{guide.title}</Link></li>)}</ul>
      <Link href="/guides">Explore all color guides →</Link>
    </section>
  </div>;
}
