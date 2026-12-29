"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import styles from "./match.module.css";

export type ShadeChoice = { id: string; brand: string; product: string; shade: string; hex: string };

const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}|\./gu, "").toLowerCase();
const unique = (values: string[]) => [...new Set(values)];

export default function MatchPicker({ choices, selectedId }: { choices: ShadeChoice[]; selectedId?: string }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [product, setProduct] = useState("");
  const lastViewed = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (selectedId && lastViewed.current !== selectedId) track("shade_match_viewed", { shade_id: selectedId });
    lastViewed.current = selectedId;
  }, [selectedId]);

  const byBrand = choices.filter(choice => !brand || choice.brand === brand);
  const words = normalize(query).trim().split(/\s+/);
  const results = byBrand.filter(choice => {
    const name = normalize(`${choice.brand} ${choice.product} ${choice.shade}`);
    return (!product || choice.product === product) && words.every(word => name.includes(word));
  });

  return <section aria-labelledby="choose-shade">
    <h2 id="choose-shade">Choose a shade</h2>
    <noscript><style>{`.${styles.filters}{display:none}`}</style></noscript>
    <div className={styles.filters}>
      <div className={styles.search}>
        <label htmlFor="shade-search">Search shades</label>
        <input id="shade-search" type="search" value={query} placeholder="Brand, product or shade" onChange={event => setQuery(event.target.value)} />
      </div>
      <div>
        <label htmlFor="shade-brand">Brand</label>
        <select id="shade-brand" value={brand} onChange={event => { setBrand(event.target.value); setProduct(""); }}>
          <option value="">All brands</option>
          {unique(choices.map(choice => choice.brand)).map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="shade-product">Product</label>
        <select id="shade-product" value={product} onChange={event => setProduct(event.target.value)}>
          <option value="">All products</option>
          {unique(byBrand.map(choice => choice.product)).sort().map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
    </div>
    {results.length ? <ul className={styles.choices}>
      {results.map(choice => <li key={choice.id}>
        <Link href={`/shades/match?shade=${choice.id}`} prefetch={false} aria-current={selectedId === choice.id ? "true" : undefined}>
          <span className={styles.dot} style={{ background: choice.hex }} aria-hidden="true" />
          <span><b>{choice.shade}</b><small>{choice.brand} · {choice.product}</small></span>
        </Link>
      </li>)}
    </ul> : <p role="status">No shades fit those filters.</p>}
  </section>;
}
