"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { searchShades, shadeBrowseOptions, shadeSearchEvent } from "@/lib/shadeSearch";
import { track } from "@/lib/analytics";
import styles from "./match.module.css";

export type ShadeChoice = { id: string; brand: string; product: string; shade: string; hex: string };

const unique = (values: string[]) => [...new Set(values)];

export default function MatchPicker({
  choices, selectedId, initialQuery, initialBrand, initialProduct, initialResults,
}: {
  choices: ShadeChoice[]; selectedId?: string; initialQuery: string;
  initialBrand: string; initialProduct: string; initialResults: ShadeChoice[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const [brand, setBrand] = useState(initialBrand);
  const [product, setProduct] = useState(initialProduct);
  const edited = useRef(false);
  const lastSent = useRef<string | undefined>(undefined);
  const lastViewed = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (selectedId && lastViewed.current !== selectedId) track("shade_match_viewed", { shade_id: selectedId });
    lastViewed.current = selectedId;
  }, [selectedId]);

  const byBrand = choices.filter(choice => !brand || choice.brand === brand);
  const results = query === initialQuery && brand === initialBrand && product === initialProduct
    ? initialResults
    : searchShades(byBrand, query, "", product);
  const resultCount = results.length;

  useEffect(() => {
    const event = shadeSearchEvent(query, resultCount);
    if (!event || lastSent.current === event.q) return;
    const send = () => {
      if (lastSent.current !== event.q) {
        lastSent.current = event.q;
        track("shade_search", event);
      }
    };
    if (!edited.current) {
      send();
      return;
    }
    const timer = window.setTimeout(send, 1500);
    return () => window.clearTimeout(timer);
  }, [query, resultCount]);

  const browse = results.length ? [] : shadeBrowseOptions(choices, query);

  return <section aria-labelledby="choose-shade">
    <h2 id="choose-shade">Choose a shade</h2>
    <form action="/shades/match" method="get" className={styles.filters} role="search" onSubmit={event => { event.preventDefault(); (event.currentTarget.elements.namedItem("q") as HTMLInputElement).blur(); }}>
      <div className={styles.search}>
        <label htmlFor="shade-search">Search shades</label>
        <div className={styles.searchRow}>
          <input id="shade-search" name="q" type="search" value={query} placeholder="Brand, product or shade" onChange={event => {
            edited.current = true;
            if (!event.target.value.trim()) lastSent.current = undefined;
            setQuery(event.target.value);
          }} />
          <button type="submit">Search</button>
        </div>
      </div>
      <div>
        <label htmlFor="shade-brand">Brand</label>
        <select id="shade-brand" name="brand" value={brand} onChange={event => { setBrand(event.target.value); setProduct(""); }}>
          <option value="">All brands</option>
          {unique(choices.map(choice => choice.brand)).map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="shade-product">Product</label>
        <select id="shade-product" name="product" value={product} onChange={event => setProduct(event.target.value)}>
          <option value="">All products</option>
          {unique(byBrand.map(choice => choice.product)).sort().map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
    </form>
    {results.length ? <ul className={styles.choices}>
      {results.map(choice => <li key={choice.id}>
        <Link href={`/shades/match?shade=${choice.id}`} prefetch={false} aria-current={selectedId === choice.id ? "true" : undefined}>
          <span className={styles.dot} style={{ background: choice.hex }} aria-hidden="true" />
          <span><b>{choice.shade}</b><small>{choice.brand} · {choice.product}</small></span>
        </Link>
      </li>)}
    </ul> : <p role="status">We don&apos;t have this shade yet.</p>}
    {browse.length > 0 && <div className={styles.browse}>
      <p>Browse by brand or product</p>
      <ul>{browse.map(({ brand, product }) => <li key={JSON.stringify([brand, product])}>
        <Link href={"/shades/match?" + new URLSearchParams(product ? { brand, product } : { brand }).toString()} prefetch={false}>
          {product ? brand + " · " + product : brand}
        </Link>
      </li>)}</ul>
      <Link href="/shades/match">Browse all shades</Link>
    </div>}
  </section>;
}
