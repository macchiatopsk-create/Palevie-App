"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadProfile } from "@/lib/profile";
import { getToneProfile } from "@/lib/palettes";
import { catalogProducts } from "@/data/products";
import { homeMatchPicks } from "@/lib/homePicks";
import { loadWishlist, toggleProduct, productKey, SavedItem, WISHLIST_EVENT } from "@/lib/wishlist";
import { pushWishlistItem, removeWishlistItem } from "@/lib/cloudWishlist";
import { loadMakeupPrefs } from "@/lib/beautyPrefs";
import { getToneDetail } from "@/lib/toneDetail";
import { loadInterest, wantsColor, INTEREST_EVENT, type Interest } from "@/lib/interest";
import { track } from "@/lib/analytics";
import { CAT_ICON } from "@/components/icons";

export default function HomeClient() {
  const [ready, setReady] = useState(false);
  const [interest, setInterest] = useState<Interest | null>(null);
  const [wl, setWl] = useState<SavedItem[]>([]);

  useEffect(() => {
    document.body.classList.add("h2-clean");
    setWl(loadWishlist());
    setReady(true);
    setInterest(loadInterest());
    const syncInterest = () => setInterest(loadInterest());
    window.addEventListener(INTEREST_EVENT, syncInterest);

    const syncWl = () => setWl(loadWishlist());
    window.addEventListener(WISHLIST_EVENT, syncWl);

    return () => {
      document.body.classList.remove("h2-clean");
      window.removeEventListener(WISHLIST_EVENT, syncWl);
      window.removeEventListener(INTEREST_EVENT, syncInterest);
    };
  }, []);

  const profile = ready ? loadProfile() : null;
  const tone = profile ? getToneProfile(profile.primaryType) : null;
  const makeupPrefs = ready ? loadMakeupPrefs() : null;

  const picks = useMemo(() => {
    if (!tone) return [];
    return homeMatchPicks(catalogProducts, tone, makeupPrefs?.brands);
  }, [tone, makeupPrefs]);

  /** One shade a day, chosen from the person's own palette — same for everyone
   *  on the same date, no AI, and a reason to open the app tomorrow. */
  const daily = useMemo(() => {
    if (!tone || picks.length === 0) return null;
    const d = new Date();
    const seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    const hex = tone.colors[seed % tone.colors.length];
    const match = picks[seed % picks.length];
    return { hex, ...match };
  }, [tone, picks]);

  const avoid = tone ? getToneDetail(profile!.primaryType).avoid.slice(0, 5) : [];

  function heart(id: string, label: string) {
    const { items, saved } = toggleProduct(id);
    const key = productKey(id);
    if (saved) { const item = items.find(i => i.id === key); if (item) void pushWishlistItem(item); }
    else void removeWishlistItem(key);
    setWl(items);
    track(saved ? "wishlist_added" : "wishlist_removed", { label, surface: "home" });
  }

  return (
    <div className="h2">
      {/* palette + list */}
      <div className="h2-duo">
        <Link href="/quiz" className="h2-card h2-palette">
          <div className="h2-cardhead"><b>My Palette</b><small>{tone ? "View All ›" : ""}</small></div>
          {tone ? (
            <>
              <span className="h2-tonechip">● {tone.name}</span>
              <div className="h2-sw">{tone.colors.slice(0, 7).map(c => <i key={c} style={{ background: c }} />)}</div>
            </>
          ) : (
            <p className="h2-empty">Take the two-minute quiz and your palette appears here. ✦</p>
          )}
        </Link>
        <Link href="/wishlist" className="h2-card h2-listcard">
          <b>My List</b>
          <small className="h2-listdesc">{wl.length === 0 ? "Save shades and pieces you love." : `${wl.length} saved item${wl.length === 1 ? "" : "s"} in your shades.`}</small>
          <span className="h2-link">{wl.length === 0 ? "Start saving" : "Compare prices"} ›</span>
        </Link>
      </div>

      {/* recommended */}
      <section className="h2-card h2-reco">
        <div className="h2-cardhead">
          <b>Recommended for You</b>
          <Link href="/shop" className="h2-viewall">View All ›</Link>
        </div>
        {tone ? (
          <div className="h2-reco-row">
            {picks.map(({ p, match }, i) => {
              const saved = wl.some(w => w.id === productKey(p.id));
              return (
                <div className="h2-prod" key={p.id}>
                  {i === 0 && <span className="h2-best">Best</span>}
                  <button className={`h2-heart${saved ? " on" : ""}`} aria-label={`Save ${p.name}`} onClick={() => heart(p.id, p.name)}>{saved ? "♥" : "♡"}</button>
                  <span className="h2-prodart"><span className="h2-dot" style={{ background: p.colorHex }} /></span>
                  <b>{p.brand}</b>
                  <small>{p.name}</small>
                  <em>{match}% match</em>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="h2-empty">Your season decides these — <Link href="/quiz" style={{ textDecoration: "underline" }}>take the color quiz</Link> and picks appear here.</p>
        )}
      </section>

      {/* shop my colors */}
      <section className="h2-card">
        <div className="h2-cardhead">
          <b>Shop My Colors</b>
          <Link href="/shop" className="h2-viewall">View All ›</Link>
        </div>
        <div className="h2-cats">
          {([
            [CAT_ICON.lip, "Lip", "/shop?tab=lip"],
            [CAT_ICON.cheek, "Cheek", "/shop?tab=blush"],
            [CAT_ICON.eye, "Eye", "/shop?tab=eyeshadow"],
            [CAT_ICON.skin, "Skin", "/shop?tab=skincare"],
            [CAT_ICON.clothes, "Clothes", "/shop?tab=clothes"],
            [CAT_ICON.list, "List", "/wishlist"],
          ] as const).map(([ic, label, href]) => (
            <Link key={label} href={href} className="h2-cat">
              <span>{ic}</span><small>{label}</small>
            </Link>
          ))}
        </div>
      </section>

      {daily && wantsColor(interest) && (
        <section className="h2-card h2-daily">
          <div className="h2-cardhead"><b>Today&apos;s shade</b><Link href="/shop" className="h2-viewall">Shop ›</Link></div>
          <div className="h2-daily-row">
            <span className="h2-daily-sw" style={{ background: daily.hex }} />
            <div className="h2-daily-tx">
              <b>{daily.p.brand}</b>
              <small>{daily.p.name}</small>
              <em>{daily.match}% match</em>
            </div>
            <button className={`h2-daily-save${wl.some(w => w.id === productKey(daily.p.id)) ? " on" : ""}`}
              onClick={() => heart(daily.p.id, daily.p.name)}>
              {wl.some(w => w.id === productKey(daily.p.id)) ? "Saved" : "+ Add"}
            </button>
          </div>
        </section>
      )}

      {avoid.length > 0 && wantsColor(interest) && (
        <Link href="/quiz" className="h2-card h2-avoid">
          <div className="h2-cardhead"><b>Colors to skip</b><span className="h2-viewall">Why ›</span></div>
          <div className="h2-avoid-row">
            {avoid.map(c => (
              <span key={c.hex}><i style={{ background: c.hex }} /><small>{c.name}</small></span>
            ))}
          </div>
        </Link>
      )}
    </div>
  );
}
