"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { catalogProducts } from "@/data/products";
import { shadePages } from "@/data/shadePages";
import { track } from "@/lib/analytics";
import { swatchDistance } from "@/lib/colorDiscovery";
import { colorMatchCard } from "@/lib/colorMatchCard";
import { colorMatchResult, type MatchColor } from "@/lib/colorMatchResult";
import { CAMERA_COMPARISON_URL, type DrapeState } from "@/lib/drapingState";
import { isMeasuredShade } from "@/lib/shades";
import { verifiedAmazonOffer } from "@/lib/shopEligibility";
import styles from "./ColorDrapingClient.module.css";

const friendPath = CAMERA_COMPARISON_URL + "&utm_source=friend&utm_medium=share&utm_campaign=color_match";

function matchingShades(references: MatchColor[]) {
  if (!references.length) return [];
  const products = new Map(catalogProducts.map(product => [product.id, product]));
  return shadePages.flatMap(page => {
    if (page.type !== "single") return [];
    const product = products.get(page.shades[0]);
    if (!product?.colorHex || !isMeasuredShade(product) || !verifiedAmazonOffer(product)) return [];
    const hex = product.colorHex;
    const distance = Math.min(...references.map(color => swatchDistance(hex, color.hex)));
    return [{ slug: page.slug, name: product.name, brand: product.brand, hex, distance }];
  }).sort((a, b) => a.distance - b.distance || a.slug.localeCompare(b.slug)).slice(0, 3);
}

function Swatches({ title, colors }: { title: string; colors: MatchColor[] }) {
  return <div>
    <h3>{title}</h3>
    {colors.length ? <ul className={styles.resultSwatches}>
      {colors.map(color => <li key={color.hex}>
        <span style={{ backgroundColor: color.hex }} aria-hidden="true"/>
        <b>{color.label}</b>
      </li>)}
    </ul> : <p>No colors marked.</p>}
  </div>;
}

export default function ColorMatchResult({session, onRestart}: {session: DrapeState; onRestart: () => void}) {
  const result = useMemo(() => colorMatchResult(session), [session]);
  const { better, worse, alternatives, headline } = result;
  const shades = useMemo(() => matchingShades(better.length ? better : alternatives), [better, alternatives]);
  const hasColors = better.length > 0 || worse.length > 0;
  const [status, setStatus] = useState("");
  const [manualLink, setManualLink] = useState("");
  const [sharing, setSharing] = useState(false);
  const viewed = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("color_match_result_viewed");
    heading.current?.focus();
  }, []);

  function download(file: File) {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    track("color_match_saved", { method: "download" });
  }

  function save() {
    try {
      download(colorMatchCard(better, worse));
      setStatus("Your color card is ready in Downloads.");
    } catch {
      setStatus("Couldn’t save your colors. Try again.");
    }
  }

  async function share() {
    setSharing(true);
    setStatus("");
    setManualLink("");
    try {
      const file = colorMatchCard(better, worse);
      const url = new URL(friendPath, window.location.origin).href;
      if (navigator.share && navigator.canShare?.({ files: [file], url })) {
        await navigator.share({ files: [file], url, title: "My Palevie colors" });
        track("color_match_shared", { method: "native_file" });
        return;
      }

      download(file);
      try {
        await navigator.clipboard.writeText(url);
        track("color_match_shared", { method: "copy_link" });
        setStatus("Color card downloaded. Link copied.");
      } catch {
        setManualLink(url);
        setStatus("Color card downloaded. Copy the link below.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setStatus("Couldn’t share your colors. Try again.");
      }
    } finally {
      setSharing(false);
    }
  }

  return <section className={styles.card} aria-label="Color comparison summary">
    <h2 ref={heading} tabIndex={-1} className={styles.resultHeadline}>{headline}</h2>
    {hasColors ? <>
      <Swatches title="Looked better on me" colors={better}/>
      <Swatches title="Looked worse on me" colors={worse}/>
      <div className={styles.resultActions}>
        <button type="button" className={styles.resultPrimary} onClick={save}>Save my colors</button>
        <button type="button" className={styles.resultSecondary} onClick={share} disabled={sharing}>Send to a friend</button>
      </div>
      <p role="status" className={styles.resultStatus}>{status}</p>
      {manualLink && <label className={styles.shareLink}>Link to send
        <input readOnly value={manualLink} onFocus={event => event.currentTarget.select()}/>
      </label>}
      {shades.length > 0 && <section className={styles.resultShades}>
        <h3>Verified shades to explore</h3>
        <p>{better.length ? "Closest documented swatches to the colors you liked."
          : "Closest documented swatches to the other colors in those pairs."}</p>
        <ul>
          {shades.map(shade => <li key={shade.slug}>
            <Link href={`/shades/${shade.slug}`} onClick={() => track("discovery_product_clicked", {surface:"drape_summary", product:shade.slug})}>
              <span style={{ backgroundColor: shade.hex }} aria-hidden="true"/>
              <span><strong>{shade.brand}</strong>{shade.name}</span>
            </Link>
          </li>)}
        </ul>
      </section>}
      <Link className={styles.resultSecondary} href="/shop" onClick={() => track("discovery_shop_clicked", {surface:"drape_summary"})}>Explore Shop</Link>
    </> : <p>None of the four pairs felt clear. Try again in soft, even light whenever you’re ready.</p>}
    <button type="button" className={styles.secondary} onClick={onRestart}>Compare again</button>
  </section>;
}
