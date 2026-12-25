"use client";
import { useEffect, useState } from "react";
import { getVisitorId, track } from "@/lib/analytics";
import { loadAttribution } from "@/lib/attribution";
import { COLOR_MOODS, type ColorMoodId } from "@/lib/colorDiscovery";
import { picksForMood, type PublicPick } from "@/lib/creators";
import PaleviePicks from "./PaleviePicks";
import styles from "./CreatorPage.module.css";

export default function CreatorPicks({ slug, name, mood, demo, disclosure, picks, fallbackPickIds }: {
  slug: string; name: string; mood: ColorMoodId; demo: boolean; disclosure: string; picks: PublicPick[]; fallbackPickIds?: string[];
}) {
  // Visit context for our own click log. It stays on /go/with/ and is never sent to the creator's URL.
  const [query, setQuery] = useState("");
  useEffect(() => {
    const latest = loadAttribution().latest, q = new URLSearchParams();
    q.set("v", getVisitorId());
    for (const [key, value] of [["utm_source", latest?.source], ["utm_medium", latest?.medium], ["utm_campaign", latest?.campaign], ["utm_content", latest?.content], ["ref", latest?.ref]] as const) if (value) q.set(key, value);
    setQuery(`?${q}`);
  }, []);
  const shown = picksForMood(picks, mood, fallbackPickIds);
  const label = COLOR_MOODS[mood].label;
  return <><section className={styles.picks} aria-label={`${name}’s picks`}>
    <h3>{shown.fallback ? `${name}’s picks` : `${name}’s picks for ${label}`}</h3>
    {shown.fallback && <p className={styles.fallback}>No pick made just for {label} yet. Here are some favorites.</p>}
    <p className={styles.disclosure}>{disclosure}</p>
    <ul>{shown.picks.map(pick => <li key={pick.id}>
      <span className={styles.meta}>{pick.brand} · {pick.category}</span>
      <h4>{pick.title}</h4>
      <p>{pick.note}</p>
      <a href={`/go/with/${slug}/${pick.id}${query}`} target="_blank" rel="sponsored nofollow noopener"
        onClick={() => track(demo ? "retailer_outbound_click" : "affiliate_outbound_click", { surface: "creator_page", creator: slug, product: pick.id, offer_id: `creator:${slug}:${pick.id}`, mood })}>
        View at {pick.networkLabel} <span aria-hidden="true">↗</span>
      </a>
    </li>)}</ul>
  </section>
    <PaleviePicks slug={slug} name={name} mood={mood} query={query} creatorPicks={picks} />
  </>;
}
