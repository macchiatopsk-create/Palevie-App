"use client";
import Link from "next/link";
import {track} from "@/lib/analytics";
import {COLOR_MOODS,type ColorMoodId} from "@/lib/colorDiscovery";
// Fashion / Beauty entry cards for the quick quiz result. Colors come from the mood the user chose; no season is implied.
export default function ResultShopPaths({mood}:{mood:ColorMoodId}){
  const palette=COLOR_MOODS[mood];
  return <section className="h2-card rs-shop-paths" aria-labelledby="rs-shop-path-title" style={{textAlign:"left",margin:"18px 0"}}>
    <div className="rs-shop-intro">
      <h2 id="rs-shop-path-title">Find your look in fashion &amp; beauty</h2>
      <p>Start with outfit ideas in your {palette.label} colors, then compare makeup shades beside them.</p>
    </div>
    <div className="rs-shop-path-grid">
      <Link href={`/shop?tab=clothes&palette=${mood}`} className="rs-shop-path rs-shop-path-fashion" onClick={()=>{track("shop_category_selected",{category:"fashion",surface:"quiz_result",mood});track("discovery_shop_clicked",{surface:"quick_result",mood,category:"fashion"});}}>
        <span className="rs-shop-path-kicker">01 / FASHION</span>
        <strong>Shop Fashion</strong>
        <span className="rs-shop-path-desc">Casual outfit ideas built around your palette colors.</span>
        <span className="rs-shop-path-swatches" aria-hidden>{palette.colors.slice(0,5).map(hex=><i key={hex} style={{background:hex}}/>)}</span>
        <span className="rs-shop-path-action">Explore outfit ideas <span aria-hidden>↗</span></span>
      </Link>
      <Link href={`/shop?tab=beauty&palette=${mood}`} className="rs-shop-path rs-shop-path-beauty" onClick={()=>{track("shop_category_selected",{category:"beauty",surface:"quiz_result",mood});track("discovery_shop_clicked",{surface:"quick_result",mood,category:"beauty"});}}>
        <span className="rs-shop-path-kicker">02 / BEAUTY</span>
        <strong>Shop Beauty</strong>
        <span className="rs-shop-path-desc">Lip, cheek and eye shades to compare with your palette.</span>
        <span className="rs-shop-path-swatches" aria-hidden>{[...palette.colors].reverse().slice(0,5).map(hex=><i key={hex} style={{background:hex}}/>)}</span>
        <span className="rs-shop-path-action">Browse verified makeup <span aria-hidden>↗</span></span>
      </Link>
    </div>
  </section>;
}
