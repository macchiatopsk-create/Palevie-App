"use client";
import { useState } from "react";
import QuickQuizClient from "./QuickQuizClient";
import CreatorPicks from "./CreatorPicks";
import CopyCreatorLink from "./CopyCreatorLink";
import { track } from "@/lib/analytics";
import { COLOR_MOODS } from "@/lib/colorDiscovery";
import { MOOD_IDS, type PublicPick } from "@/lib/creators";
import styles from "./CreatorPage.module.css";

type Props = {
  slug: string; name: string; intro: string; profileUrl?: string; accent?: string;
  demo: boolean; disclosure: string; picks: PublicPick[]; fallbackPickIds?: string[];
};

export default function CreatorPage({ slug, name, intro, profileUrl, accent, demo, disclosure, picks, fallbackPickIds }: Props) {
  const [started, setStarted] = useState(false);
  // data-palevie-creator lets the early telemetry script attribute this visit (lib/browserTelemetry.ts).
  return <div className={`app-wrap narrow h2-wrap ${styles.page}`} data-palevie-creator={slug} style={accent ? { ["--creator-accent" as string]: accent } : undefined}>
    {demo && <p className={styles.demo}><strong>Example page.</strong> This creator is made up, to show how a creator page works.</p>}
    <header className={started ? `${styles.header} ${styles.compact}` : styles.header}>
      <span className={styles.avatar} aria-hidden="true">{Array.from(name)[0]}</span>
      <h1>{name}</h1>
      <p>{intro}</p>
      {profileUrl && !started && <a href={profileUrl} target="_blank" rel="nofollow noopener">Follow {name} ↗</a>}
    </header>
    {started
      ? <QuickQuizClient startQuestions resultSlot={mood => <CreatorPicks slug={slug} name={name} mood={mood} demo={demo} disclosure={disclosure} picks={picks} fallbackPickIds={fallbackPickIds} />} />
      : <section className={styles.start} aria-label="Makeup mood quiz">
          <h2>What’s your makeup mood?</h2>
          <p>Answer 7 quick questions, then see {name}’s picks for your mood. Free, no signup.</p>
          <button type="button" onClick={() => { setStarted(true); track("quiz_intro_started", { source: "creator_page", method: "questions", creator: slug }); }}>Start the quiz <span aria-hidden="true">→</span></button>
          <div className={styles.moods} aria-hidden="true">{MOOD_IDS.map(mood => <span key={mood} style={{ background: `linear-gradient(90deg, ${COLOR_MOODS[mood].colors.join(",")})` }} />)}</div>
          <small>A style starting point, not a color-season or skin-tone diagnosis.</small>
        </section>}
    <CopyCreatorLink slug={slug} />
  </div>;
}
