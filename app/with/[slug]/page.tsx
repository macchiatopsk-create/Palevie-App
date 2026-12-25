import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CreatorPage from "@/components/CreatorPage";
import { CREATORS } from "@/data/creators";
import { assertValidCreators, creatorDisclosure, findActiveCreator } from "@/lib/creators";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  // Fails the build with a readable list if an entry is wrong.
  assertValidCreators(CREATORS, process.env.AMAZON_ASSOCIATE_TAG || undefined);
  return CREATORS.filter(c => c.active).map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const creator = findActiveCreator(CREATORS, (await params).slug);
  if (!creator) return { title: "Palevie" };
  const title = `${creator.name}${creator.demo ? " (example)" : ""} · makeup mood quiz & picks — Palevie`;
  const description = creator.intro, path = `/with/${creator.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    ...(creator.demo ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function WithCreatorPage({ params }: Params) {
  const creator = findActiveCreator(CREATORS, (await params).slug);
  if (!creator) notFound();
  return <CreatorPage
    slug={creator.slug} name={creator.name} intro={creator.intro} profileUrl={creator.profileUrl}
    accent={creator.accent} demo={creator.demo} disclosure={creatorDisclosure(creator)}
    fallbackPickIds={creator.fallbackPickIds}
    picks={creator.picks.map(({ url: _url, ...pick }) => pick)}
  />;
}
