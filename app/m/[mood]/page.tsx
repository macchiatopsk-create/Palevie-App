import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FriendLanding from "@/components/FriendLanding";
import { COLOR_MOODS, isColorMood } from "@/lib/colorDiscovery";
import { isCompareId } from "@/lib/friendCompare";
import styles from "./page.module.css";

type Props = { params: Promise<{ mood: string }>; searchParams: Promise<{ c?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { mood } = await params;
  if (!isColorMood(mood)) return { title: "Palevie", robots: { index: false, follow: false } };
  const title = `Your friend's makeup mood is ${COLOR_MOODS[mood].label}. What is yours?`;
  const description = "Take the 7-question makeup mood quiz and see both moods side by side. Free, no signup.";
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function FriendPage({ params, searchParams }: Props) {
  const { mood } = await params;
  if (!isColorMood(mood)) notFound();
  const { c } = await searchParams;
  const palette = COLOR_MOODS[mood];
  return <div className="app-wrap narrow">
    <section className={styles.card}>
      <p className={styles.eyebrow}>PALEVIE · MAKEUP MOOD</p>
      <h1>Your friend&apos;s makeup mood is <em>{palette.label}.</em> What is yours?</h1>
      <div className={styles.swatches} aria-label={`${palette.label} palette`}>{palette.colors.map(hex => <span key={hex} style={{ backgroundColor: hex }} />)}</div>
      <p>{palette.description}</p>
      <FriendLanding mood={mood} id={isCompareId(c) ? c : null} className={styles.button} />
      <small>7 quick questions · Free · No signup. A style mood from your answers, not a color-season diagnosis.</small>
    </section>
  </div>;
}
