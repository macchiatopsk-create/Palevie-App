import Link from "next/link";
import { shadePages } from "@/data/shadePages";

/** Link block to the shade pages; pass a season slug to show only that season's. */
export default function ShadeLinks({ season, className = "h2-card" }: { season?: string; className?: string }) {
  const pages = season ? shadePages.filter(page => page.season.slug === season) : shadePages;
  if (!pages.length) return null;
  return <section className={className} aria-label="Shade questions">
    <div className="h2-cardhead"><b>Shade questions, answered</b></div>
    <ul>{pages.map(page => <li key={page.slug}><Link href={`/shades/${page.slug}`}>{page.heading}</Link></li>)}</ul>
    <p><Link href="/shades">All shade answers →</Link></p>
  </section>;
}
