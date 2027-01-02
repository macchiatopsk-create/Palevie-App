"use client";
import { SITE_URL } from "@/lib/siteConfig";
import { useState } from "react";
import { track } from "@/lib/analytics";
import styles from "./CreatorPage.module.css";

export default function CopyCreatorLink({ slug }: { slug: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const link = `${SITE_URL}/with/${slug}`;
  async function copy() {
    try { await navigator.clipboard.writeText(link); setStatus("copied"); track("result_shared", { surface: "creator_page", method: "copy_link", creator: slug }); }
    catch { setStatus("manual"); } // Some in-app browsers block the clipboard.
  }
  return <div className={styles.share}>
    <button type="button" onClick={copy}>{status === "copied" ? "✓ Link copied" : "Copy my link"}</button>
    <span role="status">{status === "manual" ? <>Press and hold to copy: <b>{link}</b></> : ""}</span>
  </div>;
}
