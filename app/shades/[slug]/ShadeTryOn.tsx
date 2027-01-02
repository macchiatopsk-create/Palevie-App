"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { CatalogProduct } from "@/lib/types";
import styles from "../shades.module.css";

const VirtualMakeupTryOn = dynamic(() => import("@/components/VirtualMakeupTryOn"), {
  ssr: false,
  loading: () => <p className={styles.tryOnLoading} role="status">Opening virtual mirror…</p>,
});

export default function ShadeTryOn({ shade, shades }: { shade: CatalogProduct; shades: CatalogProduct[] }) {
  const [open, setOpen] = useState(false);

  return <>
    <button type="button" className={styles.tryOn} aria-describedby={shade.id} onClick={() => setOpen(true)}>See it on my face</button>
    {open && <VirtualMakeupTryOn initialProduct={shade} products={shades} onClose={() => setOpen(false)} />}
  </>;
}
