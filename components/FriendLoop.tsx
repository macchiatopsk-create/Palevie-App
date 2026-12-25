"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { COLOR_MOODS, type ColorMoodId } from "@/lib/colorDiscovery";
import { dismissFriend, loadFriend, pairCopy, sendToFriend } from "@/lib/friendCompare";
import styles from "./FriendLoop.module.css";

function Swatches({ mood }: { mood: ColorMoodId }) {
  return <div className={styles.swatches} aria-hidden="true">{COLOR_MOODS[mood].colors.map(hex => <span key={hex} style={{ backgroundColor: hex }} />)}</div>;
}

/** Quick-result block: compare with the friend who sent the link, and send yours. */
export default function FriendLoop({ mood }: { mood: ColorMoodId }) {
  const [friend, setFriend] = useState<ColorMoodId | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [manualUrl, setManualUrl] = useState("");
  const [story, setStory] = useState<{ mood: ColorMoodId; file: File } | null>(null);

  useEffect(() => {
    const record = loadFriend();
    setFriend(record?.phase === "done" ? record.mood : null);
  }, []);
  // Fetched ahead so the share sheet can open directly from the tap.
  useEffect(() => {
    let live = true;
    setNote(""); setManualUrl("");
    fetchStory(mood).then(file => { if (live) setStory({ mood, file }); }).catch(() => {});
    return () => { live = false; };
  }, [mood]);

  async function send() {
    setBusy(true); setNote(""); setManualUrl("");
    const result = await sendToFriend(mood, window.location.origin, navigator);
    setBusy(false);
    if (result.status === "sent") setNote(result.method === "copy" ? "Link copied ✓ Paste it to your friend." : "Sent ✓");
    else if (result.status === "failed") { setNote("Couldn't copy automatically. Copy this link:"); setManualUrl(result.url); }
  }

  async function saveStory() {
    setNote(""); setManualUrl("");
    try {
      const file = story?.mood === mood ? story.file : await fetchStory(mood);
      if (navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; }
        catch (error) { if ((error as Error).name === "AbortError") return; }
      }
      const href = URL.createObjectURL(file), a = document.createElement("a");
      a.href = href; a.download = file.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 10000);
      setNote("Picture saved ✓");
    } catch { setNote("Couldn't make the picture. Please try again."); }
  }

  const pair = friend ? pairCopy(mood, friend) : null;
  return <div className={styles.loop}>
    {friend && pair && <section className={styles.compare} aria-labelledby="friend-compare-title">
      <div className={styles.compareHead}>
        <h3 id="friend-compare-title">You and your friend</h3>
        <button type="button" className={styles.dismiss} aria-label="Dismiss friend comparison" onClick={() => { dismissFriend(); setFriend(null); }}>✕</button>
      </div>
      <div className={styles.columns}>
        {([["You", mood], ["Your friend", friend]] as const).map(([who, id]) => <div key={who}>
          <small>{who}</small><strong>{COLOR_MOODS[id].label}</strong><Swatches mood={id} />
        </div>)}
      </div>
      <p>{pair.sentence}</p>
      <p className={styles.shade}>One idea for you both: <Link href={`/shop?tab=beauty&palette=${pair.palette}`}>{pair.shade} →</Link></p>
    </section>}
    <section className={styles.send} aria-labelledby="friend-send-title">
      <h3 id="friend-send-title">{friend ? "Send yours back to your friend" : "Send to a friend and compare moods"}</h3>
      <button type="button" className={styles.primary} onClick={send} disabled={busy}>{friend ? "Send my result back" : "Send to a friend"}</button>
      <button type="button" className={styles.secondary} onClick={saveStory}>Save picture for Story</button>
      <p className={styles.note} role="status">{note}</p>
      {manualUrl && <input className={styles.url} readOnly value={manualUrl} aria-label="Link to send" onFocus={e => e.currentTarget.select()} />}
      <p className={styles.hint}>They see your mood ({COLOR_MOODS[mood].label}) and take the same quiz. Their result isn&apos;t sent to you automatically.</p>
    </section>
  </div>;
}

async function fetchStory(mood: ColorMoodId): Promise<File> {
  const res = await fetch(`/m/${mood}/story`);
  if (!res.ok) throw new Error("picture unavailable");
  return new File([await res.blob()], `palevie-${mood}-mood.png`, { type: "image/png" });
}
