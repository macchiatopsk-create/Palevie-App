"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadProfile } from "@/lib/profile";
import { getToneProfile } from "@/lib/palettes";
import { catalogProducts } from "@/data/products";
import { scoreColor, hexToRgb } from "@/lib/color";
import { hasDocumentedSwatch } from "@/lib/colorDiscovery";
import { loadWishlist, toggleProduct, productKey, SavedItem, WISHLIST_EVENT } from "@/lib/wishlist";
import { pushWishlistItem, removeWishlistItem } from "@/lib/cloudWishlist";
import { loadMakeupPrefs } from "@/lib/beautyPrefs";
import { loadStylePrefs } from "@/lib/style";
import { loadSkinProfile } from "@/lib/skincare";
import { MEMBER_STEPS } from "@/lib/member";
import { getToneDetail } from "@/lib/toneDetail";
import { loadInterest, saveInterest, wantsColor, wantsSkincare, INTEREST_EVENT, type Interest } from "@/lib/interest";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";
import { timeOfDay, loadTod, TimeOfDay } from "@/lib/theme";
import { track } from "@/lib/analytics";
import { CAT_ICON } from "@/components/icons";
import { loadMember, MEMBER_EVENT } from "@/lib/member";
import { calendarSeason, heroLight, activeTod } from "@/lib/heroArt";

const QUIZ_POPUP_HIDE_KEY = "palevie-quiz-popup-hide-until-v1";
const QUIZ_POPUP_SESSION_KEY = "palevie-quiz-popup-session-dismissed-v1";
const DAY_MS = 24 * 60 * 60 * 1000;

const SUB: Record<TimeOfDay, string> = {
  morning: "Good morning — your colors are up early too.",
  day: "Your beauty, your colors. Palevie is here for you.",
  sunset: "Golden hour looks good on you.",
  night: "Winding down, in your colors.",
};

const ICON = {
  heart: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-6.4-4.1-8.6-8C1.9 9.3 3.3 5.9 6.4 5.3c1.9-.4 3.9.4 5 2 .3.5.6.9.6.9s.3-.4.6-.9c1.1-1.6 3.1-2.4 5-2 3.1.6 4.5 4 3 6.7-2.2 3.9-8.6 8-8.6 8z"/></svg>,
  user: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="8.6" r="3.6"/><path d="M5 20c.8-3.4 3.6-5.2 7-5.2s6.2 1.8 7 5.2"/></svg>,
  scanFace: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="11" r="3.4"/><path d="M7.5 17.4c1-1.7 2.6-2.6 4.5-2.6s3.5.9 4.5 2.6"/></svg>,
  flower: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="6.4" r="2.6" opacity=".75"/><circle cx="17.2" cy="9.4" r="2.6" opacity=".75"/><circle cx="15.4" cy="15.8" r="2.6" opacity=".75"/><circle cx="8.6" cy="15.8" r="2.6" opacity=".75"/><circle cx="6.8" cy="9.4" r="2.6" opacity=".75"/></svg>,
  doodle: <svg viewBox="0 0 24 24" width="17" height="17" fill="#F58EB0"><path d="M12 19s-5.2-3.3-7-6.4c-1.2-2.2-.1-5 2.4-5.4 1.6-.3 3.2.3 4.1 1.6l.5.8.5-.8c.9-1.3 2.5-1.9 4.1-1.6 2.5.4 3.6 3.2 2.4 5.4-1.8 3.1-7 6.4-7 6.4z"/></svg>,
};



export default function HomeClient() {
  const [ready, setReady] = useState(false);
  const [name, setName] = useState<string | null>(null);
  const [interest, setInterest] = useState<Interest | null>(null);
  const [wl, setWl] = useState<SavedItem[]>([]);
  const [tod, setTod] = useState<TimeOfDay>("day");
  const [quizPopupOpen, setQuizPopupOpen] = useState(false);
  const [quizPopupHide24h, setQuizPopupHide24h] = useState(false);

  useEffect(() => {
    document.body.classList.add("h2-clean");
    setWl(loadWishlist());
    setTod(activeTod());
    setReady(true);
    setName(loadMember()?.name ?? null);
    setInterest(loadInterest());
    const syncInterest = () => setInterest(loadInterest());
    window.addEventListener(INTEREST_EVENT, syncInterest);
    const syncMember = () => setName(loadMember()?.name ?? null);
    window.addEventListener(MEMBER_EVENT, syncMember);

    const syncWl = () => setWl(loadWishlist());
    window.addEventListener(WISHLIST_EVENT, syncWl);

    // Keep the sky honest while the app stays open; respect a pinned
    // preview from /theme.
    const tick = setInterval(() => {
      const pinned = loadTod();
      const slot = timeOfDay();
      setTod(pinned === "auto" ? slot : pinned);
      if (pinned === "auto") document.documentElement.setAttribute("data-tod", slot);
    }, 60_000);

    const supabase = getSupabaseBrowser();
    supabase?.auth.getSession().then(({ data }) => {
      const email = data.session?.user?.email;
      const hideUntil = Number(localStorage.getItem(QUIZ_POPUP_HIDE_KEY) || "0");
      const sessionDismissed = sessionStorage.getItem(QUIZ_POPUP_SESSION_KEY) === "1";
      const hasColorProfile = Boolean(loadProfile());
      if (!data.session && !hasColorProfile && !sessionDismissed && Date.now() >= hideUntil) {
        window.setTimeout(() => {
          setQuizPopupOpen(true);
          track("welcome_quiz_popup_shown", { surface: "home" });
        }, 2400);
      }
      if (email && !loadMember()?.name) {
        const first = email.split("@")[0].split(/[._\-+0-9]+/)[0];
        if (/^[a-zA-Z]{3,12}$/.test(first)) setName(first.charAt(0).toUpperCase() + first.slice(1).toLowerCase());
      }
    });

    return () => { document.body.classList.remove("h2-clean"); window.removeEventListener(WISHLIST_EVENT, syncWl); window.removeEventListener(MEMBER_EVENT, syncMember); window.removeEventListener(INTEREST_EVENT, syncInterest); clearInterval(tick); };
  }, []);

  const profile = ready ? loadProfile() : null;
  const tone = profile ? getToneProfile(profile.primaryType) : null;
  // The art tracks the real season outside the window; the user's own
  // season is what the chip below it announces.
  const heroSeason = calendarSeason();
  const makeupPrefs = ready ? loadMakeupPrefs() : null;

  const picks = useMemo(() => {
    if (!tone) return [];
    return catalogProducts
      .filter(p => p.category === "makeup" && p.colorHex && hasDocumentedSwatch(p))
      .map(p => {
        let match = scoreColor(hexToRgb(p.colorHex!), tone).colorFit;
        if (makeupPrefs?.brands?.includes(p.brand)) match = Math.min(99, match + 8);
        return { p, match };
      })
      .sort((a, b) => b.match - a.match)
      .slice(0, 6);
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

  const steps = useMemo(() => {
    if (!ready) return null;
    const done = {
      color: Boolean(profile),
      makeup: Boolean(loadMakeupPrefs()),
      style: loadStylePrefs().length > 0,
      skin: Boolean(loadSkinProfile()),
    } as Record<string, boolean>;
    const left = MEMBER_STEPS.filter(st => !done[st.id]);
    return { done, left, count: MEMBER_STEPS.length - left.length };
  }, [ready, profile]);

  const avoid = tone ? getToneDetail(profile!.primaryType).avoid.slice(0, 5) : [];

  function dismissQuizPopup(reason: "later" | "close") {
    if (quizPopupHide24h) {
      localStorage.setItem(QUIZ_POPUP_HIDE_KEY, String(Date.now() + DAY_MS));
    } else {
      sessionStorage.setItem(QUIZ_POPUP_SESSION_KEY, "1");
    }
    setQuizPopupOpen(false);
    track("welcome_quiz_popup_dismissed", { surface: "home", reason, hide24h: quizPopupHide24h });
  }

  function startQuizFromPopup() {
    localStorage.setItem(QUIZ_POPUP_HIDE_KEY, String(Date.now() + DAY_MS));
    setQuizPopupOpen(false);
    track("welcome_quiz_popup_cta", { surface: "home" });
  }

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
      {quizPopupOpen && (
        <div className="qp-backdrop" role="presentation">
          <section className="qp-modal" role="dialog" aria-modal="true" aria-labelledby="qp-title">
            <button className="qp-close" type="button" aria-label="Close" onClick={() => dismissQuizPopup("close")}>×</button>
            <div className="qp-art">
              <img src="/img/popup-hero.svg" alt="" />
            </div>
            <div className="qp-body">
              <span className="qp-kicker">7-question color quiz · Optional camera</span>
              <h2 id="qp-title">Start with your colors.</h2>
              <p>Answer seven quick questions, then compare shades with the camera or a mirror.</p>
              <Link className="qp-cta" href="/quiz" onClick={startQuizFromPopup}>Start the free quiz <b>›</b></Link>
              <button className="qp-later" type="button" onClick={() => dismissQuizPopup("later")}>Maybe later</button>
              <label className="qp-hide">
                <input type="checkbox" checked={quizPopupHide24h} onChange={e => setQuizPopupHide24h(e.target.checked)} />
                <span>Don&apos;t show again for 24 hours</span>
              </label>
            </div>
          </section>
        </div>
      )}
      {ready && !interest && (
        <section className="h2-card h2-interest">
          <b>What are you shopping for?</b>
          <p>It decides what the Shop puts first. You can change it any time.</p>
          <div className="h2-interest-row">
            {([["skincare","Skincare"],["makeup","Color makeup"],["both","Both"]] as const).map(([id,label]) => (
              <button key={id} onClick={() => { saveInterest(id); setInterest(id); }}>{label}</button>
            ))}
          </div>
        </section>
      )}
      {/* top bar */}
      <div className="h2-top">
        <span className="h2-brand">Palevie</span>
        <div className="h2-topbtns">
          <Link href="/wishlist" className="h2-ic" aria-label="My list">
            {ICON.heart}{wl.length > 0 && <em>{wl.length > 9 ? "9+" : wl.length}</em>}
          </Link>
          <Link href="/account" className="h2-ic" aria-label="Account">{ICON.user}</Link>
        </div>
      </div>

      {/* hero */}
      <section className="h2-hero" data-hero-season={heroSeason}>
        <div className="h2-hero-art" aria-hidden style={{ backgroundImage: `url('/img/hero-${heroSeason}-${heroLight(tod)}.webp')` }} />
        <div className="h2-hero-body">
          <h1>Hi{name ? `, ${name}` : " there"} <span className="h2-wave">{ICON.doodle}</span></h1>
          <p>{SUB[tod]}</p>
          {tone ? (
            <Link className="h2-season" href="/quiz">{ICON.flower} {tone.name} <b>›</b></Link>
          ) : (
            <Link className="h2-season h2-season-cta" href="/quiz">✦ Find my season <b>›</b></Link>
          )}
        </div>
      </section>

      {/* AI scan */}
      <Link href="/diagnose" className="h2-card h2-scan">
        <span className="h2-scan-ic">{ICON.scanFace}</span>
        <span className="h2-scan-tx">
          <b>AI Color Scan</b>
          <small>Discover your best colors with AI technology.</small>
        </span>
        <span className="h2-pill">Start Scan ›</span>
      </Link>

      {/* palette + list */}
      <div className="h2-duo">
        <Link href={tone ? "/quiz" : "/quiz"} className="h2-card h2-palette">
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

      {steps && steps.left.length > 0 && (
        <section className="h2-card h2-finish">
          <div className="h2-cardhead"><b>Finish your profile</b><span className="h2-finish-count">{steps.count}/{MEMBER_STEPS.length}</span></div>
          <div className="ac-prog-bar"><i style={{ width: `${(steps.count / MEMBER_STEPS.length) * 100}%` }} /></div>
          <p className="h2-finish-note">Each one sharpens what the Shop puts in front of you.</p>
          <div className="h2-finish-row">
            {steps.left.slice(0, 3).map(st => (
              <Link key={st.id} href={st.href} className="h2-finish-chip">{st.label} ›</Link>
            ))}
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
