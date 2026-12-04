import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NailShadePicks from "@/components/NailShadePicks";
import { seasonNailShadePicks } from "@/lib/nailPicks";
import { seasonPageData, seasonSlugs, toneIdFromSlug } from "@/lib/seasonPages";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seasonSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const id = toneIdFromSlug(slug);
  if (!id) return {};
  const { tone } = seasonPageData(id);
  const title = `${tone.name} Nail Polish Shades | Palevie`;
  const description = `Explore single-shade nail polishes matched to the ${tone.name} palette. Compare swatches, save favorites, and find the exact shade on Amazon US.`;
  const url = `/season/${slug}/nails`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article" },
  };
}

export default async function SeasonNailsPage({ params }: PageProps) {
  const { slug } = await params;
  const id = toneIdFromSlug(slug);
  if (!id) notFound();
  const { tone } = seasonPageData(id);
  const products = seasonNailShadePicks(tone);

  return <div className="app-wrap narrow h2-wrap sea">
    <div className="h2-top"><Link href="/" className="h2-brand">Palevie</Link></div>
    <header className="sea-head">
      <h1>{tone.name} nail polish</h1>
      <p>Explore polishes that echo the colors in the <Link href={`/season/${slug}`}>{tone.name} palette</Link>.</p>
    </header>
    <NailShadePicks products={products} paletteLabel={tone.name} toneId={id} />
  </div>;
}
